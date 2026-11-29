import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { DocumentarySubtitles } from '../../v4/DocumentarySubtitles';
import { EP04_SUBTITLES } from './words';
import {
  Scene01CotardHook,
  Scene02Paris1880,
  Scene03JulesCotard,
  Scene04PielYHuesos,
  Scene05NiegaElAlma,
  Scene06NoNecesitoComer,
  Scene07LogicaDelError,
} from './ScenesCotardAct1';
import {
  Scene08CreiaSerEterna,
  Scene09DejoDeComer,
  Scene10AusenciaNoGrafica,
  Scene11CotardEstudia,
  Scene12DelirioNegaciones,
  Scene13JulesSeglas,
  Scene14CierreCotard,
} from './ScenesCotardAct2';

/**
 * SHADO CLIPS V5 — EPISODIO 04: SÍNDROME DE COTARD — MADEMOISELLE X (PARÍS, 1880)
 * 14 escenas psicológicas e históricas (2,475 frames @ 30fps = 82.50s).
 */
export const CotardVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0c0e13' }}>
      <Audio src={staticFile('audio/ep04_cotard_mix.mp3')} />

      {/* ACTO I: EL INFORME CLÍNICO & PARÍS 1880 */}
      <Sequence from={0} durationInFrames={328}>
        <Scene01CotardHook />
      </Sequence>
      <Sequence from={328} durationInFrames={76}>
        <Scene02Paris1880 />
      </Sequence>
      <Sequence from={404} durationInFrames={156}>
        <Scene03JulesCotard />
      </Sequence>

      {/* ACTO II: PIEL Y HUESOS, VACÍO Y EL PLATO INTACTO */}
      <Sequence from={560} durationInFrames={104}>
        <Scene04PielYHuesos />
      </Sequence>
      <Sequence from={664} durationInFrames={82}>
        <Scene05NiegaElAlma />
      </Sequence>
      <Sequence from={746} durationInFrames={130}>
        <Scene06NoNecesitoComer />
      </Sequence>

      {/* ACTO III: LA LÓGICA PERFECTA DEL ERROR & ETERNIDAD */}
      <Sequence from={876} durationInFrames={472}>
        <Scene07LogicaDelError />
      </Sequence>
      <Sequence from={1348} durationInFrames={308}>
        <Scene08CreiaSerEterna />
      </Sequence>

      {/* ACTO IV: INANICIÓN Y AUSENCIA NO GRÁFICA */}
      <Sequence from={1656} durationInFrames={56}>
        <Scene09DejoDeComer />
      </Sequence>
      <Sequence from={1712} durationInFrames={192}>
        <Scene10AusenciaNoGrafica />
      </Sequence>

      {/* ACTO V: ESTUDIO DE COTARD (1882), JULES SÉGLAS (1897) & CIERRE ICÓNICO */}
      <Sequence from={1904} durationInFrames={66}>
        <Scene11CotardEstudia />
      </Sequence>
      <Sequence from={1970} durationInFrames={94}>
        <Scene12DelirioNegaciones />
      </Sequence>
      <Sequence from={2064} durationInFrames={158}>
        <Scene13JulesSeglas />
      </Sequence>
      <Sequence from={2222} durationInFrames={253}>
        <Scene14CierreCotard />
      </Sequence>

      {/* SUBTÍTULOS DOCUMENTALES SOBRIOS (zona segura y = 81%) */}
      <DocumentarySubtitles chunks={EP04_SUBTITLES} defaultYPct={81} />
    </AbsoluteFill>
  );
};
