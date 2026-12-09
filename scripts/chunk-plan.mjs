export function chunkPlan(totalFrames, chunks) {
  if (!Number.isInteger(totalFrames) || totalFrames <= 0) throw new Error('totalFrames must be a positive integer');
  if (!Number.isInteger(chunks) || chunks <= 0) throw new Error('chunks must be a positive integer');
  const framesPerChunk = Math.ceil(totalFrames / chunks);
  const plan = [];
  for (let index = 0, start = 0; start < totalFrames; index++, start += framesPerChunk) {
    const end = Math.min(start + framesPerChunk - 1, totalFrames - 1);
    plan.push({index, start, end, frames: end - start + 1});
  }
  return {framesPerChunk, plan};
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const totalFrames = Number(process.argv[2]);
  const chunks = Number(process.argv[3]);
  process.stdout.write(JSON.stringify(chunkPlan(totalFrames, chunks)));
}
