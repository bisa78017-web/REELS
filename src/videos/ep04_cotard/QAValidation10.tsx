import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import {
  Scene01CotardHook,
  Scene02Paris1880,
  Scene03JulesCotard,
  Scene04PielYHuesos,
  Scene06NoNecesitoComer,
} from './ScenesCotardAct1';
import {
  Scene08CreiaSerEterna,
  Scene10AusenciaNoGrafica,
  Scene11CotardEstudia,
  Scene12DelirioNegaciones,
  Scene14CierreCotard,
} from './ScenesCotardAct2';

/**
 * MASTER PRODUCTION SYSTEM V5 — 10 MANDATORY VALIDATION STILLS (Section 12)
 * 0: Hook — Mademoiselle X declarando que no tiene cerebro ni estómago
 * 1: París, 1880
 * 2: Consulta con Jules Cotard
 * 3: Metáfora conceptual «piel y huesos»
 * 4: Escena «no necesito comer» (plato intacto)
 * 5: Escena «creía ser eterna» (relojes suspendidos + vapor)
 * 6: Ausencia / muerte no gráfica
 * 7: Cotard escribiendo su estudio
 * 8: Tarjeta editorial «Delirio de negaciones» (1882)
 * 9: Cierre icónico «Síndrome de Cotard»
 */
export const QAValidation10: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: '#0e1014' }}>
      {frame === 0 && <Scene01CotardHook previewFrame={96} />}
      {frame === 1 && <Scene02Paris1880 previewFrame={34} />}
      {frame === 2 && <Scene03JulesCotard previewFrame={64} />}
      {frame === 3 && <Scene04PielYHuesos previewFrame={56} />}
      {frame === 4 && <Scene06NoNecesitoComer previewFrame={48} />}
      {frame === 5 && <Scene08CreiaSerEterna previewFrame={72} />}
      {frame === 6 && <Scene10AusenciaNoGrafica previewFrame={115} />}
      {frame === 7 && <Scene11CotardEstudia previewFrame={36} />}
      {frame === 8 && <Scene12DelirioNegaciones previewFrame={42} />}
      {frame >= 9 && <Scene14CierreCotard previewFrame={48} />}
    </AbsoluteFill>
  );
};
