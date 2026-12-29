import { Composition } from 'remotion';
import { Nocturna } from './Nocturna';
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from './timeline';

export const Root: React.FC = () => (
  <Composition
    id="Nocturna"
    component={Nocturna}
    durationInFrames={TOTAL_FRAMES}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
  />
);
