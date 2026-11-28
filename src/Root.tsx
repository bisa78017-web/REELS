import React from 'react';
import { Composition } from 'remotion';
import { CienMilVideo } from './videos/ref01_cien_mil/CienMilVideo';
import { FPS, TOTAL_FRAMES } from './videos/ref01_cien_mil/words';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Ref01CienMil"
        component={CienMilVideo}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
