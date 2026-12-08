// Registers the video chosen by the VIDEO env var (render.command asks). Story = src/videos/<VIDEO>/.
import {Composition} from 'remotion';
import {Video, TOTAL} from './engine/render/Video';
export const Root = () => (<>
  <Composition id="Video" component={Video} durationInFrames={TOTAL} fps={30} width={1080} height={1920} />
  <Composition id="Preview" component={Video} durationInFrames={TOTAL} fps={30} width={540} height={960} />
  {/* 720x1280 direct render (episode C) - same framing as Video (9:16, solver scales with width) */}
  <Composition id="Final720" component={Video} durationInFrames={TOTAL} fps={30} width={720} height={1280} />
</>);
