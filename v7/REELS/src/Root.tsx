import React from 'react';
import { Composition } from 'remotion';
import { DepthQA5 } from './videos/ep05_juliane/DepthQA5';
import { JulianeVideo } from './videos/ep05_juliane/JulianeVideo';
import { EP05_FPS, EP05_TOTAL_FRAMES } from './videos/ep05_juliane/words';
import { Ep06TestFramesV7 } from './videos/ep06_banco_rio/Ep06TestFramesV7';
import { Ep06QA, QA_SHOTS } from './videos/ep06_banco_rio/Ep06QA';
import { Ep06QA2, QA2 } from './videos/ep06_banco_rio/Ep06QA2';
import { Ep07Validation, Ep07Preview } from './videos/ep07_tham_luang/ValidationV8';
import { Ep07ValB } from './videos/ep07_tham_luang/ValidationV8b';
import { Ep07ThamLuang, Ep07QA, EP07_SHOTS, Ep07Preview20, PREVIEW_FRAMES } from './videos/ep07_tham_luang/Ep07ThamLuang';
import { EP07_TOTAL_FRAMES } from './videos/ep07_tham_luang/words';
import { GrainBake, RockBake } from './v8/BakeComps';
import { RigTestV9 } from './v9/RigTestV9';
import { GalleryV9 } from './v9/GalleryV9';
import { Ep09ValV10 } from './videos/ep09_bukele/ValidationV10';
import { Ep10ValV11 } from './videos/ep10_psico/ValidationV11';
import { Ep11ValV12 } from './videos/ep11_alerta/ValidationV12';
import { Ep11Alerta, Ep11QA, EP11_SHOTS } from './videos/ep11_alerta/Ep11Alerta';
import { EP11_TOTAL_FRAMES } from './videos/ep11_alerta/words';
import './v12/SetsV12';
import './v12/RoomV12';
import './v13/SetsV13';
import { Ep13Val } from './videos/ep13_apego/ValidationEp13';
import './v14/SetsV14';
import { Ep16Nasseri, Ep16QA, EP16_N } from './videos/ep16_nasseri/Ep16Nasseri';
import { EP16_TOTAL_FRAMES } from './videos/ep16_nasseri/words';
import { Ep15Alvarenga, Ep15QA, EP15_N } from './videos/ep15_alvarenga/Ep15Alvarenga';
import { EP15_TOTAL_FRAMES } from './videos/ep15_alvarenga/words';
import { Ep14Yamaguchi, Ep14QA, EP14_SHOTS } from './videos/ep14_yamaguchi/Ep14Yamaguchi';
import { EP14_TOTAL_FRAMES } from './videos/ep14_yamaguchi/words';
import { Ep13Apego, Ep13QA, EP13_SHOTS } from './videos/ep13_apego/Ep13Apego';
import { EP13_TOTAL_FRAMES } from './videos/ep13_apego/words';
import { Ep12Val } from './videos/ep12_casa/ValidationEp12';
import { Ep12Casa, Ep12QA, EP12_SHOTS } from './videos/ep12_casa/Ep12Casa';
import { EP12_TOTAL_FRAMES } from './videos/ep12_casa/words';
import { Ep10Psico, Ep10QA, EP10_SHOTS, Ep10Preview15, PREVIEW10_FRAMES } from './videos/ep10_psico/Ep10Psico';
import { EP10_TOTAL_FRAMES } from './videos/ep10_psico/words';
import './v11/SetsV11';
import { Ep09Bukele, Ep09QA, EP09_SHOTS, Ep09Preview15, PREVIEW9_FRAMES } from './videos/ep09_bukele/Ep09Bukele';
import { EP09_TOTAL_FRAMES } from './videos/ep09_bukele/words';
import { Ep08Virus, Ep08QA, EP08_SHOTS, Ep08Preview20, PREVIEW8_FRAMES } from './videos/ep08_virus/Ep08Virus';
import { EP08_TOTAL_FRAMES } from './videos/ep08_virus/words';
import { STATIC, StaticBake } from './v9/StaticV9';
import { Ep08ValV9, Ep08PreviewV9 } from './videos/ep08_virus/ValidationV9';
import { Ep06BancoRio } from './videos/ep06_banco_rio/Ep06BancoRio';
import { EP06_TOTAL_FRAMES } from './videos/ep06_banco_rio/words';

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
      <Composition id="Ep07Validation" component={Ep07Validation} durationInFrames={4} fps={30} width={1080} height={1920} />
      <Composition id="Ep07ThamLuang" component={Ep07ThamLuang} durationInFrames={EP07_TOTAL_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="Ep07Preview20" component={Ep07Preview20} durationInFrames={PREVIEW_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="RockBake" component={RockBake as React.FC<Record<string, unknown>>} durationInFrames={1} fps={30} width={100} height={100}
        defaultProps={{ rock: { p: 'rb', id: 'rb', d: 'M0,0 L10,0 L10,10 Z', pal: { base: '#888', dark: '#444', light: '#ccc', wet: '#fff', streak: '#222' }, seed: 1, bbox: [0, 0, 10, 10] }, b: [0, 0, 10, 10] }}
        calculateMetadata={({ props }) => { const b = (props as { b: number[] }).b; return { width: b[2], height: b[3] }; }} />
      <Composition id="GrainBake" component={GrainBake} durationInFrames={1} fps={30} width={512} height={512} />
      <Composition id="StaticBake" component={StaticBake as React.FC<Record<string, unknown>>} durationInFrames={1} fps={30} width={100} height={100} defaultProps={{ k: 'ep08_city_v1' }}
        calculateMetadata={({ props }) => { const e = STATIC[(props as { k: string }).k]; return { width: e ? e.b[2] : 100, height: e ? e.b[3] : 100 }; }} />
      <Composition id="Ep08ValV9" component={Ep08ValV9} durationInFrames={4} fps={30} width={1080} height={1920} />
      <Composition id="Ep08PreviewV9" component={Ep08PreviewV9} durationInFrames={310} fps={30} width={1080} height={1920} />
      <Composition id="Ep08Virus" component={Ep08Virus} durationInFrames={EP08_TOTAL_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="Ep08QA" component={Ep08QA} durationInFrames={EP08_SHOTS.length} fps={30} width={1080} height={1920} />
      <Composition id="Ep08Preview20" component={Ep08Preview20} durationInFrames={PREVIEW8_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="Ep09Bukele" component={Ep09Bukele} durationInFrames={EP09_TOTAL_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="Ep09QA" component={Ep09QA} durationInFrames={EP09_SHOTS.length} fps={30} width={1080} height={1920} />
      <Composition id="Ep09Preview15" component={Ep09Preview15} durationInFrames={PREVIEW9_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="Ep10Psico" component={Ep10Psico} durationInFrames={EP10_TOTAL_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="Ep10QA" component={Ep10QA} durationInFrames={EP10_SHOTS.length} fps={30} width={1080} height={1920} />
      <Composition id="Ep10Preview15" component={Ep10Preview15} durationInFrames={PREVIEW10_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="Ep16Nasseri" component={Ep16Nasseri} durationInFrames={EP16_TOTAL_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="Ep16QA" component={Ep16QA} durationInFrames={EP16_N} fps={30} width={1080} height={1920} />
      <Composition id="Ep15Alvarenga" component={Ep15Alvarenga} durationInFrames={EP15_TOTAL_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="Ep15QA" component={Ep15QA} durationInFrames={EP15_N} fps={30} width={1080} height={1920} />
      <Composition id="Ep14Yamaguchi" component={Ep14Yamaguchi} durationInFrames={EP14_TOTAL_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="Ep14QA" component={Ep14QA} durationInFrames={EP14_SHOTS.length} fps={30} width={1080} height={1920} />
      <Composition id="Ep13Apego" component={Ep13Apego} durationInFrames={EP13_TOTAL_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="Ep13QA" component={Ep13QA} durationInFrames={EP13_SHOTS.length} fps={30} width={1080} height={1920} />
      <Composition id="Ep13Val" component={Ep13Val} durationInFrames={4} fps={30} width={1080} height={1920} />
      <Composition id="Ep12Casa" component={Ep12Casa} durationInFrames={EP12_TOTAL_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="Ep12QA" component={Ep12QA} durationInFrames={EP12_SHOTS.length} fps={30} width={1080} height={1920} />
      <Composition id="Ep12Val" component={Ep12Val} durationInFrames={4} fps={30} width={1080} height={1920} />
      <Composition id="Ep11Alerta" component={Ep11Alerta} durationInFrames={EP11_TOTAL_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="Ep11QA" component={Ep11QA} durationInFrames={EP11_SHOTS.length} fps={30} width={1080} height={1920} />
      <Composition id="Ep11ValV12" component={Ep11ValV12} durationInFrames={4} fps={30} width={1080} height={1920} />
      <Composition id="Ep10ValV11" component={Ep10ValV11} durationInFrames={4} fps={30} width={1080} height={1920} />
      <Composition id="Ep09ValV10" component={Ep09ValV10} durationInFrames={4} fps={30} width={1080} height={1920} />
      <Composition id="GalleryV9" component={GalleryV9} durationInFrames={40} fps={30} width={1080} height={1920} />
      <Composition id="RigTestV9" component={RigTestV9} durationInFrames={60} fps={30} width={1080} height={1920} />
      <Composition id="Ep07QA" component={Ep07QA} durationInFrames={EP07_SHOTS.length} fps={30} width={1080} height={1920} />
      <Composition id="Ep07ValB" component={Ep07ValB} durationInFrames={2} fps={30} width={1080} height={1920} />
      <Composition id="Ep07Preview" component={Ep07Preview} durationInFrames={300} fps={30} width={1080} height={1920} />
      <Composition id="Ep06QA2" component={Ep06QA2} durationInFrames={QA2.length} fps={30} width={1080} height={1920} />
      <Composition id="Ep06QA" component={Ep06QA} durationInFrames={QA_SHOTS.length} fps={30} width={1080} height={1920} />
      {/* Ep06 Banco Río — V7 (requires public/audio/ep06_robo_mix.mp3) */}
      <Composition id="Ep06BancoRio" component={Ep06BancoRio} durationInFrames={EP06_TOTAL_FRAMES} fps={30} width={1080} height={1920} />
    </>
  );
};
