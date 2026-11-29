import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { DocumentarySubtitles } from '../../v4/DocumentarySubtitles';
import { EP03_SUBTITLES } from './words';
import {
  Scene01VES1992Street,
  Scene05VES70s,
  Scene06ComedorPopular,
  Scene11MarchaPaz,
  Scene17Funeral,
  Scene18MadreCoraje,
} from './HeroScenesV4';
import {
  Scene02ParoArmado,
  Scene03DecideResistir,
  Scene04MunicipalOffice,
  Scene07VasoDeLeche,
  Scene08Fepomuves,
  Scene09ResistenciaPublica,
} from './ScenesAct1And2';
import {
  Scene10CentroDistribucion,
  Scene12ParoFracaso,
  Scene13AmenazasNoche,
  Scene14PlayaFamilia,
  Scene15ComunidadPollada,
  Scene16SilencioBandera,
} from './ScenesAct3And4';

/**
 * SHADO CLIPS V4 — EPISODIO 03: MARÍA ELENA MOYANO — MADRE CORAJE
 * Documental histórico animado en 18 escenas (2,286 frames @ 30fps = 76.20s).
 * Rig Maestro V3.1 · Environment Engine V2 (Perú 1970–1992) · CrowdEngine V1 · Documentary Engine V1.
 */
export const MariaElenaVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0e1014' }}>
      <Audio src={staticFile('audio/ep03_maria_elena_mix.mp3')} />

      {/* ACTO I: 14 DE FEBRERO DE 1992 & EL PARO ARMADO */}
      <Sequence from={0} durationInFrames={80}>
        <Scene01VES1992Street />
      </Sequence>
      <Sequence from={80} durationInFrames={182}>
        <Scene02ParoArmado />
      </Sequence>
      <Sequence from={262} durationInFrames={98}>
        <Scene03DecideResistir />
      </Sequence>
      <Sequence from={360} durationInFrames={130}>
        <Scene04MunicipalOffice />
      </Sequence>

      {/* ACTO II: VILLA EL SALVADOR AÑOS 70, COMEDORES, VASO DE LECHE Y FEPOMUVES */}
      <Sequence from={490} durationInFrames={158}>
        <Scene05VES70s />
      </Sequence>
      <Sequence from={648} durationInFrames={45}>
        <Scene06ComedorPopular />
      </Sequence>
      <Sequence from={693} durationInFrames={39}>
        <Scene07VasoDeLeche />
      </Sequence>
      <Sequence from={732} durationInFrames={100}>
        <Scene08Fepomuves />
      </Sequence>

      {/* ACTO III: RESISTENCIA PÚBLICA, CENTRO DE ACOPIO Y MARCHA POR LA PAZ */}
      <Sequence from={832} durationInFrames={146}>
        <Scene09ResistenciaPublica />
      </Sequence>
      <Sequence from={978} durationInFrames={150}>
        <Scene10CentroDistribucion />
      </Sequence>
      <Sequence from={1128} durationInFrames={120}>
        <Scene11MarchaPaz />
      </Sequence>
      <Sequence from={1248} durationInFrames={90}>
        <Scene12ParoFracaso />
      </Sequence>
      <Sequence from={1338} durationInFrames={92}>
        <Scene13AmenazasNoche />
      </Sequence>

      {/* ACTO IV: 15 DE FEBRERO — FAMILIA, COMUNIDAD Y SILENCIO SIMBÓLICO */}
      <Sequence from={1430} durationInFrames={124}>
        <Scene14PlayaFamilia />
      </Sequence>
      <Sequence from={1554} durationInFrames={140}>
        <Scene15ComunidadPollada />
      </Sequence>
      <Sequence from={1694} durationInFrames={140}>
        <Scene16SilencioBandera />
      </Sequence>

      {/* ACTO V: EL DUELO COLECTIVO Y LEGADO ETERNO — MADRE CORAJE */}
      <Sequence from={1834} durationInFrames={208}>
        <Scene17Funeral />
      </Sequence>
      <Sequence from={2042} durationInFrames={244}>
        <Scene18MadreCoraje />
      </Sequence>

      {/* SUBTÍTULOS SOBRIOS DOCUMENTALES V4 */}
      <DocumentarySubtitles chunks={EP03_SUBTITLES} defaultYPct={81} />
    </AbsoluteFill>
  );
};
