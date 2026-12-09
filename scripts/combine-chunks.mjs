import {readdir} from 'node:fs/promises';
import path from 'node:path';
import {combineChunks} from '@remotion/renderer';

const [chunkDir, outputLocation, framesPerChunkRaw, totalFramesRaw] = process.argv.slice(2);
if (!chunkDir || !outputLocation || !framesPerChunkRaw || !totalFramesRaw) {
  throw new Error('Usage: node combine-chunks.mjs <chunk-dir> <output.mp4> <frames-per-chunk> <total-frames>');
}

const files = (await readdir(chunkDir))
  .filter((name) => /^chunk-\d+\.ts$/.test(name))
  .sort((a, b) => Number(a.match(/\d+/)[0]) - Number(b.match(/\d+/)[0]))
  .map((name) => path.resolve(chunkDir, name));
if (files.length === 0) throw new Error(`No chunk-*.ts files in ${chunkDir}`);

await combineChunks({
  outputLocation: path.resolve(outputLocation),
  codec: 'h264',
  fps: 30,
  framesPerChunk: Number(framesPerChunkRaw),
  compositionDurationInFrames: Number(totalFramesRaw),
  videoFiles: files,
  audioFiles: files,
  onProgress: ({totalProgress}) => console.log(`Combining ${Math.round(totalProgress * 100)}%`),
});
