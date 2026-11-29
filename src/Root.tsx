import React from 'react';
import { Composition } from 'remotion';
import { CienMilVideo } from './videos/ref01_cien_mil/CienMilVideo';
import { FPS, TOTAL_FRAMES } from './videos/ref01_cien_mil/words';
import { PILOT_FPS, PILOT_FRAMES, PilotMotoBici } from './videos/pilot_v2/PilotMotoBici';
import { RobbersCaveVideo } from './videos/ep01_robbers_cave/RobbersCaveVideo';
import { EP01_FPS, EP01_TOTAL_FRAMES } from './videos/ep01_robbers_cave/words';
import { DunningKrugerVideo } from './videos/ep02_dunning_kruger/DunningKrugerVideo';
import { EP02_FPS, EP02_TOTAL_FRAMES } from './videos/ep02_dunning_kruger/words';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Ep02DunningKruger"
        component={DunningKrugerVideo}
        durationInFrames={EP02_TOTAL_FRAMES}
        fps={EP02_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep01RobbersCave"
        component={RobbersCaveVideo}
        durationInFrames={EP01_TOTAL_FRAMES}
        fps={EP01_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="PilotMotoBici"
        component={PilotMotoBici}
        durationInFrames={PILOT_FRAMES}
        fps={PILOT_FPS}
        width={1080}
        height={1920}
      />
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
