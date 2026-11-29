import React from 'react';
import { Composition } from 'remotion';
import { DepthQA5 } from './videos/ep05_juliane/DepthQA5';
import { JulianeVideo } from './videos/ep05_juliane/JulianeVideo';
import { EP05_FPS, EP05_TOTAL_FRAMES } from './videos/ep05_juliane/words';
import { Ep06TestFramesV7 } from './videos/ep06_banco_rio/Ep06TestFramesV7';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* 5 key depth validation stills (ZERO audio required — ideal for instant QA!) */}
      <Composition
        id="Ep05DepthQA5"
        component={DepthQA5}
        durationInFrames={5}
        fps={30}
        width={1080}
        height={1920}
      />
      {/* Full Ep05 composition (requires public/audio/ep05_juliane_mix.mp3 for full render) */}
      <Composition
        id="Ep05JulianeKoepcke"
        component={JulianeVideo}
        durationInFrames={EP05_TOTAL_FRAMES}
        fps={EP05_FPS}
        width={1080}
        height={1920}
      />
      {/* V7 art test (Ep06 Banco Río): frame 0 = close-up under the desk, frame 1 = wide with husband + employee */}
      <Composition id="Ep06TestV7" component={Ep06TestFramesV7} durationInFrames={2} fps={30} width={1080} height={1920} />
    </>
  );
};
