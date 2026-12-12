import React from 'react';
import {Composition} from 'remotion';
import {DURATION, FPS, H, KineticIntro, W, defaultIntroProps} from './KineticIntro';

export const Root: React.FC = () => (
  <Composition id="MaimKineticIntro" component={KineticIntro} durationInFrames={DURATION} fps={FPS} width={W} height={H} defaultProps={defaultIntroProps} />
);
