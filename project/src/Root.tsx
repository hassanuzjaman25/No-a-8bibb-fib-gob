import React from 'react';
import { Composition } from 'remotion';
import { FullVideo } from './FullVideo';
import { SHOTS_FULL } from './fullData';

const lastEnd = SHOTS_FULL.length > 0 ? SHOTS_FULL[SHOTS_FULL.length - 1].end : 139.12;
const totalFrames = Math.ceil(lastEnd * 30);

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={FullVideo}
      durationInFrames={totalFrames}
      fps={30}
      width={1080}
      height={1350}
    />
  );
};
