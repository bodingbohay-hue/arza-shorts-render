import {readdir} from 'node:fs/promises';
import path from 'node:path';
import {combineChunks} from '@remotion/renderer';

const [chunkDir, outputLocation, framesPerChunkRaw, totalFramesRaw] = process.argv.slice(2);
if (!chunkDir || !outputLocation || !framesPerChunkRaw || !totalFramesRaw) {
  throw new Error('Usage: node combine-chunks.mjs <chunk-dir> <output.mp4> <frames-per-chunk> <total-frames>');
}
const names = await readdir(chunkDir);
const collect = (ext) => names
  .filter((name) => new RegExp(`^chunk-\\d+\\.${ext}$`).test(name))
  .sort((a, b) => Number(a.match(/\d+/)[0]) - Number(b.match(/\d+/)[0]))
  .map((name) => path.resolve(chunkDir, name));
const videoFiles = collect('ts');
const audioFiles = collect('aac');
if (videoFiles.length === 0 || videoFiles.length !== audioFiles.length) {
  throw new Error(`Chunk mismatch: ${videoFiles.length} video, ${audioFiles.length} audio in ${chunkDir}`);
}
console.log(JSON.stringify({videoFiles, audioFiles}));
await combineChunks({
  outputLocation: path.resolve(outputLocation),
  codec: 'h264',
  audioCodec: 'aac',
  preferLossless: false,
  fps: 30,
  framesPerChunk: Number(framesPerChunkRaw),
  compositionDurationInFrames: Number(totalFramesRaw),
  videoFiles,
  audioFiles,
  onProgress: ({totalProgress}) => console.log(`Combining ${Math.round(totalProgress * 100)}%`),
});
