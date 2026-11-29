import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { buildNarrativeCam } from '../../components/Camera2D';
import { DepthStageV6, INK_V6 } from '../../v6/DepthStageV6';
import {
  AmazonJungleV6,
  AmazonStreamRiverV6,
  RiverCabinV6,
} from '../../v6/EnvironmentsV6';
import { RigV6 } from '../../v6/RigV6';
import { DocPlaqueSVG } from '../../v4/DocumentarySubtitles';

/**
 * SHADO CLIPS V6 — EPISODIO 05: JULIANE KOEPCKE (ACT III & IV: SCENES 09–14)
 * Respectful, non-graphic documentary portrayal of survival along the Amazon stream.
 * Every scene enforces 3 layers (BG / MG / FG) + Narrative Camera Choreography.
 */

/* S09 (2295–2595): "Cuando despertó, tenía la clavícula fracturada... Llamó a su madre. Pero nadie respondió." */
export const Scene09CallingMother: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cam = buildNarrativeCam({
    dur,
    faceX: 480,
    faceY: 1265,
    faceZoom: 1.92,
    pullZoom: 1.38,
    endX: 610,
    endY: 1220,
    endZoom: 1.14,
  });

  return (
    <DepthStageV6 idPrefix="s09" keys={cam} vignette={0.3}>
      <AmazonJungleV6 frame={f} idPrefix="s09" mood="deepHumid">
        <RigV6
          role="juliane"
          outfit="survived"
          x={475}
          y={1450}
          scale={1.14}
          view="threeQuarter"
          emotion="exhausted"
          action="callOut"
          missingSandal
          swollenEye
          armWrap
          lookX={1.8}
          lookY={-0.6}
          idPrefix="s09_jul"
          seed={71}
        />
      </AmazonJungleV6>
    </DepthStageV6>
  );
};

/* S10 (2595–2895): "Entre los restos encontró una bolsa de caramelos... Escuchaba los aviones de búsqueda..." */
export const Scene10CandyAndSearchPlane: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cam = buildNarrativeCam({
    dur,
    faceX: 525,
    faceY: 1320,
    faceZoom: 1.88,
    pullZoom: 1.38,
    midX: 540,
    midY: 1120,
    endX: 540,
    endY: 720,
    endZoom: 1.14,
  });

  return (
    <DepthStageV6 idPrefix="s10" keys={cam} vignette={0.26}>
      <AmazonJungleV6 frame={f} idPrefix="s10" mood="dayWarm" searchPlane>
        <RigV6
          role="juliane"
          outfit="survived"
          x={520}
          y={1460}
          scale={1.15}
          view="threeQuarter"
          emotion="dazed"
          action="holdCandy"
          missingSandal
          swollenEye
          armWrap
          lookY={-2.5}
          headTilt={-8}
          idPrefix="s10_jul"
          seed={73}
        />
      </AmazonJungleV6>
    </DepthStageV6>
  );
};

/* S11 (2895–3200): "Entonces recordó una enseñanza de su padre. Los arroyos desembocan en ríos..." */
export const Scene11FollowTheStream: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const walkY = interpolate(f, [0, dur], [1510, 1410], { extrapolateRight: 'clamp' });
  const badgeOp = interpolate(f, [18, 36, dur - 24, dur], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const cam = buildNarrativeCam({
    dur,
    faceX: 535,
    faceY: 1310,
    faceZoom: 1.86,
    pullZoom: 1.36,
    endX: 540,
    endY: 1210,
    endZoom: 1.10,
  });

  return (
    <DepthStageV6 idPrefix="s11" keys={cam} vignette={0.28}>
      <AmazonStreamRiverV6 frame={f} idPrefix="s11" widerRiver={false}>
        <RigV6
          role="juliane"
          outfit="survived"
          x={535}
          y={walkY}
          scale={1.1}
          view="threeQuarter"
          emotion="determination"
          action="wadeRiver"
          inWater
          missingSandal
          swollenEye
          armWrap
          idPrefix="s11_jul"
          seed={79}
        />
      </AmazonStreamRiverV6>
      {/* Sober editorial diagram of Hans's survival rule in upper sky clearing */}
      <g opacity={badgeOp} transform="translate(150, 210)">
        <rect x={0} y={0} width={780} height={82} rx={12} fill="rgba(12, 26, 24, 0.84)" stroke="rgba(182, 232, 218, 0.32)" strokeWidth={2.5} />
        <text x={390} y={51} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={800} fontSize={29} letterSpacing={2.2} fill="#e8f7f0">
          ARROYO  →  RÍO  →  COMUNIDAD
        </text>
      </g>
    </DepthStageV6>
  );
};

/* S12 (3200–3560): "Durante el recorrido descubrió restos del avión... Temió que estuviera su madre. No era ella." */
export const Scene12WreckageSolemn: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cam = buildNarrativeCam({
    dur,
    faceX: 390,
    faceY: 1280,
    faceZoom: 1.9,
    pullZoom: 1.4,
    endX: 640,
    endY: 1310,
    endZoom: 1.18,
  });

  return (
    <DepthStageV6 idPrefix="s12" keys={cam} vignette={0.34}>
      <AmazonJungleV6 frame={f} idPrefix="s12" mood="deepHumid">
        {/* Respectful, completely non-graphic metallic wing fragment partly covered by vines in midground-back */}
        <g transform="translate(720, 1410) rotate(-14)">
          <path d="M -120 40 L 180 -65 L 220 25 L -95 95 Z" fill="#6f7c85" stroke={INK_V6} strokeWidth={7} />
          <path d="M -100 54 L 188 -40 L 195 -22 L -92 70 Z" fill="#823431" opacity={0.75} />
          {/* Overgrown jungle vines draping respectfully over the metal */}
          <path d="M -40 -20 Q 20 35 60 85 M 70 -50 Q 110 10 140 60" fill="none" stroke="#244a32" strokeWidth={9} strokeLinecap="round" />
        </g>

        <RigV6
          role="juliane"
          outfit="survived"
          x={385}
          y={1465}
          scale={1.12}
          view="threeQuarter"
          emotion="serious"
          action="stand"
          missingSandal
          swollenEye
          armWrap
          lookX={2.2}
          lookY={0.8}
          idPrefix="s12_jul"
          seed={83}
        />
      </AmazonJungleV6>
    </DepthStageV6>
  );
};

/* S13 (3560–3915): "Los días pasaban... caminar se volvió cada vez más difícil... Pero mientras el agua siguiera avanzando..." */
export const Scene13EndlessDaysRiver: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const dayLabel = f < dur * 0.34 ? 'DÍA 4 · SIN ALIMENTO' : f < dur * 0.68 ? 'DÍA 7 · SELVA ADENTRO' : 'DÍA 9 · SIGUIENDO EL AGUA';
  const walkY = interpolate(f, [0, dur], [1540, 1420], { extrapolateRight: 'clamp' });

  const cam = buildNarrativeCam({
    dur,
    faceX: 540,
    faceY: 1320,
    faceZoom: 1.85,
    pullZoom: 1.36,
    endX: 540,
    endY: 1260,
    endZoom: 1.12,
  });

  return (
    <DepthStageV6 idPrefix="s13" keys={cam} vignette={0.3}>
      <AmazonStreamRiverV6 frame={f} idPrefix="s13" widerRiver>
        <RigV6
          role="juliane"
          outfit="survived"
          x={540}
          y={walkY}
          scale={1.08}
          view="threeQuarter"
          emotion={f < dur * 0.65 ? 'exhausted' : 'determination'}
          action="wadeRiver"
          inWater
          missingSandal
          swollenEye
          armWrap
          idPrefix="s13_jul"
          seed={89}
        />
      </AmazonStreamRiverV6>
      <DocPlaqueSVG title={dayLabel} subtitle="11 días en la Amazonía" y={165} startFrame={6} />
    </DepthStageV6>
  );
};

/* S14 (3915–4330): "Al décimo día encontró algo inesperado entre los árboles. Un bote y una pequeña cabaña." */
export const Scene14CabinDiscovery: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cam = buildNarrativeCam({
    dur,
    faceX: 255,
    faceY: 1125,
    faceZoom: 1.88,
    pullZoom: 1.34,
    midX: 560,
    midY: 1310,
    endX: 560,
    endY: 1100,
    endZoom: 1.08,
  });

  return (
    <DepthStageV6 idPrefix="s14" keys={cam} vignette={0.24}>
      <RiverCabinV6 frame={f} idPrefix="s14" variant="workersCabin" showBoat>
        <RigV6
          role="juliane"
          outfit="survived"
          x={245}
          y={1145}
          scale={0.78}
          view="threeQuarter"
          emotion="relief"
          action="stand"
          missingSandal
          swollenEye
          armWrap
          lookX={2.0}
          idPrefix="s14_jul"
          seed={97}
        />
      </RiverCabinV6>
      <DocPlaqueSVG title="DÍA 10 · EL REFUGIO" subtitle="Un bote y una cabaña junto al río" y={165} startFrame={16} />
    </DepthStageV6>
  );
};
