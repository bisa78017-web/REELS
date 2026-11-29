import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { Subtitles } from '../../components/Subtitles';
import { EP02_SUBTITLES } from './words';
import {
  Scene01BankExitHook,
  Scene02Pittsburgh1995,
  Scene03BankInterior,
  Scene04SecondBankSplit,
  Scene05Kitchen90s,
  Scene06InvisibleInk,
  Scene07PolaroidExperiment,
} from './ScenesWheeler';
import { Scene08NightTVNews, Scene09NightArrest, Scene10Interrogation } from './ScenesArrest';
import {
  Scene11CornellCampus,
  Scene12DunningOffice,
  Scene13DunningKrugerCollab,
  Scene14ExamHall,
  Scene15OverconfidentVsCareful,
  Scene16Percentiles,
  Scene17MissingSkillMetaphor,
  Scene18GrandFinale,
} from './ScenesCornell';

/**
 * SHADO CLIPS — EPISODIO 02: EL LADRÓN INVISIBLE — EFECTO DUNNING-KRUGER
 * 18 escenas cinemáticas 2D V3 (1995–1999), 2,512 frames @ 30fps (83.72s).
 * Audio mezclado en 5 actos + SFX de época + silencio dramático en «Pero si me puse el jugo».
 */
export const DunningKrugerVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#161412' }}>
      <Audio src={staticFile('audio/ep02_dunning_kruger_mix.mp3')} />

      {/* ACTO I: PITTSBURGH 1995 & LOS DOS BANCOS */}
      <Sequence from={0} durationInFrames={161}>
        <Scene01BankExitHook />
      </Sequence>
      <Sequence from={161} durationInFrames={75}>
        <Scene02Pittsburgh1995 />
      </Sequence>
      <Sequence from={236} durationInFrames={175}>
        <Scene03BankInterior />
      </Sequence>
      <Sequence from={411} durationInFrames={186}>
        <Scene04SecondBankSplit />
      </Sequence>

      {/* ACTO II: EL LIMÓN, LA TINTA INVISIBLE Y LA POLAROID */}
      <Sequence from={597} durationInFrames={102}>
        <Scene05Kitchen90s />
      </Sequence>
      <Sequence from={699} durationInFrames={180}>
        <Scene06InvisibleInk />
      </Sequence>
      <Sequence from={879} durationInFrames={311}>
        <Scene07PolaroidExperiment />
      </Sequence>

      {/* ACTO III: NOTICIERO CRT, ARRESTO Y SALA DE INTERROGATORIO */}
      <Sequence from={1190} durationInFrames={109}>
        <Scene08NightTVNews />
      </Sequence>
      <Sequence from={1299} durationInFrames={68}>
        <Scene09NightArrest />
      </Sequence>
      <Sequence from={1367} durationInFrames={124}>
        <Scene10Interrogation />
      </Sequence>

      {/* ACTO IV: CORNELL — DAVID DUNNING, JUSTIN KRUGER Y LOS EXÁMENES */}
      <Sequence from={1491} durationInFrames={84}>
        <Scene11CornellCampus />
      </Sequence>
      <Sequence from={1575} durationInFrames={216}>
        <Scene12DunningOffice />
      </Sequence>
      <Sequence from={1791} durationInFrames={80}>
        <Scene13DunningKrugerCollab />
      </Sequence>
      <Sequence from={1871} durationInFrames={103}>
        <Scene14ExamHall />
      </Sequence>
      <Sequence from={1974} durationInFrames={104}>
        <Scene15OverconfidentVsCareful />
      </Sequence>

      {/* ACTO V: INFOGRAFÍA PERCENTIL 62 vs 12, METÁFORA Y GRAN FINAL */}
      <Sequence from={2078} durationInFrames={148}>
        <Scene16Percentiles />
      </Sequence>
      <Sequence from={2226} durationInFrames={108}>
        <Scene17MissingSkillMetaphor />
      </Sequence>
      <Sequence from={2334} durationInFrames={178}>
        <Scene18GrandFinale />
      </Sequence>

      {/* SUBTÍTULOS V2: Píldora oscura de alto contraste en zona segura y = 79.5% */}
      <Subtitles chunks={EP02_SUBTITLES} defaultYPct={79.5} />
    </AbsoluteFill>
  );
};

