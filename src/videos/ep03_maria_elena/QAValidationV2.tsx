import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { MariaElenaRefSheet } from './MariaElenaRefSheet';
import {
  Scene01VES1992Street,
  Scene05VES70s,
  Scene06ComedorPopular,
  Scene11MarchaPaz,
  Scene17Funeral,
  Scene18MadreCoraje,
} from './HeroScenesV4';

/**
 * VISUAL QA V2 — 7-FRAME VALIDATION COMPOSITION (Section 15 of Master System V4)
 * Frame 0: Still #1 — Hoja de referencia de María Elena Moyano
 * Frame 1: Still #2 — Villa El Salvador años 70 (arenal y esteras)
 * Frame 2: Still #3 — Calle de Villa El Salvador en 1992 (paro armado)
 * Frame 3: Still #4 — Interior del comedor popular (encuadre diagonal + perfil + Surge)
 * Frame 4: Still #5 — Marcha por la Paz (puño en alto + megáfono + banderas)
 * Frame 5: Still #6 — Funeral multitudinario (picado elevado + CrowdEngine V1)
 * Frame 6: Still #7 — Fotograma conmemorativo final (Madre Coraje + Fuentes)
 */
export const QAValidationV2: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: '#161412' }}>
      {frame === 0 && <MariaElenaRefSheet />}
      {frame === 1 && <Scene05VES70s previewFrame={42} />}
      {frame === 2 && <Scene01VES1992Street previewFrame={38} />}
      {frame === 3 && <Scene06ComedorPopular previewFrame={44} />}
      {frame === 4 && <Scene11MarchaPaz previewFrame={40} />}
      {frame === 5 && <Scene17Funeral previewFrame={45} />}
      {frame >= 6 && <Scene18MadreCoraje previewFrame={48} />}
    </AbsoluteFill>
  );
};
