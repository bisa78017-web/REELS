import React from 'react';
import { Composition } from 'remotion';
import { CienMilVideo } from './videos/ref01_cien_mil/CienMilVideo';
import { FPS, TOTAL_FRAMES } from './videos/ref01_cien_mil/words';
import { PILOT_FPS, PILOT_FRAMES, PilotMotoBici } from './videos/pilot_v2/PilotMotoBici';
import { RobbersCaveVideo } from './videos/ep01_robbers_cave/RobbersCaveVideo';
import { EP01_FPS, EP01_TOTAL_FRAMES } from './videos/ep01_robbers_cave/words';
import { DunningKrugerVideo } from './videos/ep02_dunning_kruger/DunningKrugerVideo';
import { EP02_FPS, EP02_TOTAL_FRAMES } from './videos/ep02_dunning_kruger/words';
import { QAValidationV2 } from './videos/ep03_maria_elena/QAValidationV2';
import { MariaElenaVideo } from './videos/ep03_maria_elena/MariaElenaVideo';
import { EP03_FPS, EP03_TOTAL_FRAMES } from './videos/ep03_maria_elena/words';
import { QAValidation10 } from './videos/ep04_cotard/QAValidation10';
import { CotardVideo } from './videos/ep04_cotard/CotardVideo';
import { EP04_FPS, EP04_TOTAL_FRAMES } from './videos/ep04_cotard/words';
import { DepthQA5 } from './videos/ep05_juliane/DepthQA5';
import { JulianeVideo } from './videos/ep05_juliane/JulianeVideo';
import { EP05_FPS, EP05_TOTAL_FRAMES } from './videos/ep05_juliane/words';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Ep05JulianeKoepcke"
        component={JulianeVideo}
        durationInFrames={EP05_TOTAL_FRAMES}
        fps={EP05_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep05DepthQA5"
        component={DepthQA5}
        durationInFrames={5}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep04CotardSyndrome"
        component={CotardVideo}
        durationInFrames={EP04_TOTAL_FRAMES}
        fps={EP04_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep04QA10"
        component={QAValidation10}
        durationInFrames={10}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep03MariaElenaMoyano"
        component={MariaElenaVideo}
        durationInFrames={EP03_TOTAL_FRAMES}
        fps={EP03_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep03QAValidation"
        component={QAValidationV2}
        durationInFrames={7}
        fps={30}
        width={1080}
        height={1920}
      />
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
