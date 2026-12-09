import path from 'node:path';
import {bundle} from '@remotion/bundler';
import {renderMedia, selectComposition} from '@remotion/renderer';
import webpack from 'webpack';

const [compositionId, startRaw, endRaw, totalRaw, concurrencyRaw, outputLocation, separateAudioTo] = process.argv.slice(2);
if (!compositionId || !startRaw || !endRaw || !totalRaw || !concurrencyRaw || !outputLocation || !separateAudioTo) {
  throw new Error('Usage: node render-chunk.mjs <composition> <start> <end> <total-frames> <concurrency> <chunk.ts> <chunk.aac>');
}
const start = Number(startRaw);
const end = Number(endRaw);
const totalFrames = Number(totalRaw);
const concurrency = Number(concurrencyRaw);
for (const [name, value] of Object.entries({start, end, totalFrames, concurrency})) {
  if (!Number.isInteger(value) || value < 0) throw new Error(`${name} must be a non-negative integer`);
}
if (end < start || end >= totalFrames || concurrency < 1) throw new Error('Invalid chunk range or concurrency');

const rootDir = process.cwd();
const video = process.env.VIDEO || '01_example';
const full = process.env.REMOTION_LOOK === 'full';
const serveUrl = await bundle({
  entryPoint: path.resolve(rootDir, 'src/index.ts'),
  rootDir,
  publicDir: path.resolve(rootDir, 'public'),
  webpackOverride: (config) => {
    const plugins = full
      ? [...(config.plugins ?? []), new webpack.NormalModuleReplacementPlugin(
          /(^|\/)chars\/(rig|charparts|faceLight)$/,
          (resource) => { resource.request = resource.request.replace(/chars\/(rig|charparts|faceLight)$/, 'chars_full/$1'); },
        )]
      : config.plugins;
    return {
      ...config,
      plugins,
      resolve: {
        ...(config.resolve ?? {}),
        alias: {
          ...(config.resolve?.alias ?? {}),
          '@story': path.resolve(rootDir, 'src/videos', video),
        },
      },
    };
  },
});
const composition = await selectComposition({serveUrl, id: compositionId, inputProps: {}});
if (composition.durationInFrames !== totalFrames) {
  throw new Error(`durationInFrames mismatch: composition=${composition.durationInFrames}, input=${totalFrames}`);
}
console.log(JSON.stringify({composition: composition.id, durationInFrames: composition.durationInFrames, fps: composition.fps, frameRange: [start, end], compositionStart: 0}));
await renderMedia({
  composition,
  serveUrl,
  codec: 'h264-ts',
  audioCodec: 'aac',
  preferLossless: false,
  outputLocation: path.resolve(outputLocation),
  separateAudioTo: path.resolve(separateAudioTo),
  frameRange: [start, end],
  compositionStart: 0,
  forSeamlessAacConcatenation: true,
  enforceAudioTrack: true,
  numberOfGifLoops: null,
  concurrency,
  timeoutInMilliseconds: 300000,
  inputProps: {},
  onProgress: ({progress}) => {
    const pct = Math.round(progress * 100);
    if (pct % 10 === 0) console.log(`Chunk ${start}-${end}: ${pct}%`);
  },
});
