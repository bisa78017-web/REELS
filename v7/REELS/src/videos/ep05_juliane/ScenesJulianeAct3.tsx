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
 * SHADO CLIPS V6 — EPISODIO 05: JULIANE KOEPCKE (ACT IV & V: SCENES 15–20)
 * Night refuge -> Peruvian workers rescue -> River evacuation -> Knowledge vs Luck -> Return to Panguana -> "Sigue el agua"
 */

/* S15 (4330–4512): "Exhausta, pasó la noche en aquel refugio, sin saber si alguien regresaría." */
export const Scene15NightRefuge: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cam = buildNarrativeCam({
    dur,
    faceX: 520,
    faceY: 1090,
    faceZoom: 1.88,
    pullZoom: 1.38,
    endX: 550,
    endY: 1140,
    endZoom: 1.12,
  });

  return (
    <DepthStageV6 idPrefix="s15" keys={cam} vignette={0.38}>
      <RiverCabinV6 frame={f} idPrefix="s15" variant="workersCabin" night showBoat>
        <RigV6
          role="juliane"
          outfit="survived"
          x={520}
          y={1148}
          scale={0.72}
          view="threeQuarter"
          emotion="exhausted"
          action="restCabin"
          missingSandal
          swollenEye
          armWrap
          idPrefix="s15_jul"
          seed={101}
        />
      </RiverCabinV6>
    </DepthStageV6>
  );
};

/* S16 (4512–4868): "A la mañana siguiente escuchó un sonido... Voces humanas. Eran trabajadores peruanos..." */
export const Scene16WorkersRescue: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cam = buildNarrativeCam({
    dur,
    faceX: 350,
    faceY: 1095,
    faceZoom: 1.86,
    pullZoom: 1.36,
    midX: 470,
    midY: 1120,
    endX: 580,
    endY: 1140,
    endZoom: 1.10,
  });

  return (
    <DepthStageV6 idPrefix="s16" keys={cam} vignette={0.22}>
      <RiverCabinV6 frame={f} idPrefix="s16" variant="workersCabin" showBoat>
        <RigV6
          role="juliane"
          outfit="survived"
          x={345}
          y={1145}
          scale={0.76}
          view="threeQuarter"
          emotion="relief"
          action="stand"
          missingSandal
          swollenEye
          armWrap
          lookX={1.8}
          idPrefix="s16_jul"
          seed={103}
        />
        <RigV6
          role="worker1"
          x={468}
          y={1132}
          scale={0.82}
          flip
          view="threeQuarter"
          emotion="gentle"
          action="stand"
          lookX={-1.8}
          idPrefix="s16_w1"
          seed={107}
        />
        <RigV6
          role="worker2"
          x={575}
          y={1135}
          scale={0.80}
          flip
          view="threeQuarter"
          emotion="gentle"
          action="waveHelp"
          lookX={-1.5}
          idPrefix="s16_w2"
          seed={109}
        />
      </RiverCabinV6>
      <DocPlaqueSVG title="DÍA 11 · EL RESCATE" subtitle="Trabajadores peruanos la auxilian y trasladan" y={165} startFrame={16} />
    </DepthStageV6>
  );
};

/* S17 (4868–5205): "Juliane había sobrevivido 11 días sola en la Amazonía. De las 92 personas... fue la única..." */
export const Scene17RiverEvacuation: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const boatY = interpolate(f, [0, dur], [1560, 1450], { extrapolateRight: 'clamp' });
  const boatSway = Math.sin(f * 0.08) * 6;

  const cam = buildNarrativeCam({
    dur,
    faceX: 520,
    faceY: 1380,
    faceZoom: 1.82,
    pullZoom: 1.34,
    endX: 540,
    endY: 1280,
    endZoom: 1.12,
  });

  return (
    <DepthStageV6 idPrefix="s17" keys={cam} vignette={0.26}>
      <AmazonStreamRiverV6 frame={f} idPrefix="s17" widerRiver>
        {/* Wooden rescue canoe gliding down the wide Amazonian river */}
        <g transform={`translate(${540 + boatSway}, ${boatY})`}>
          <RigV6
            role="juliane"
            outfit="survived"
            x={-48}
            y={-52}
            scale={0.88}
            view="threeQuarter"
            emotion="relief"
            action="sitPlane"
            behindFurniture
            armWrap
            idPrefix="s17_jul"
            seed={113}
          />
          <RigV6
            role="worker1"
            x={64}
            y={-56}
            scale={0.92}
            flip
            view="threeQuarter"
            emotion="gentle"
            action="paddleBoat"
            behindFurniture
            idPrefix="s17_w1"
            seed={127}
          />
          {/* Canoe hull overlapping characters so they sit INSIDE the boat! */}
          <path d="M -175 -8 Q 0 58 175 -8 L 146 38 Q 0 82 -146 38 Z" fill="#5e3f27" stroke={INK_V6} strokeWidth={7} />
          <path d="M -150 2 Q 0 42 150 2" fill="none" stroke="#855b3a" strokeWidth={5} />
          <ellipse cx={0} cy={52} rx={195} ry={16} fill="none" stroke="rgba(175,232,222,0.52)" strokeWidth={3.5} />
        </g>
      </AmazonStreamRiverV6>
      <DocPlaqueSVG title="11 DÍAS SOLA EN LA AMAZONÍA" subtitle="1 sobreviviente de 92 personas a bordo" y={165} startFrame={14} />
    </DepthStageV6>
  );
};

/* S18 (5205–5625): "Los expertos han planteado... La primera pudo depender de la suerte. La segunda, de sus conocimientos." */
export const Scene18LuckVsKnowledge: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cardOp = interpolate(f, [22, 42], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const highlightRight = f > dur * 0.55;

  const cam = buildNarrativeCam({
    dur,
    faceX: 540,
    faceY: 1275,
    faceZoom: 1.85,
    pullZoom: 1.34,
    endX: 540,
    endY: 1120,
    endZoom: 1.08,
  });

  return (
    <DepthStageV6 idPrefix="s18" keys={cam} vignette={0.26}>
      <AmazonJungleV6 frame={f} idPrefix="s18" mood="dayWarm">
        <RigV6
          role="juliane"
          outfit="survived"
          x={540}
          y={1460}
          scale={1.12}
          view="threeQuarter"
          emotion="determination"
          action="stand"
          missingSandal
          armWrap
          idPrefix="s18_jul"
          seed={131}
        />
      </AmazonJungleV6>
      {/* Restrained editorial comparison plaque floating in upper clearing */}
      <g opacity={cardOp} transform="translate(86, 200)">
        <rect
          x={0}
          y={0}
          width={436}
          height={148}
          rx={12}
          fill="rgba(16, 24, 22, 0.84)"
          stroke={highlightRight ? 'rgba(255,255,255,0.18)' : '#e6be5c'}
          strokeWidth={highlightRight ? 2 : 3.5}
        />
        <text x={218} y={54} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={27} fill="#f2ece1">
          LA CAÍDA (3.000 m)
        </text>
        <text x={218} y={98} textAnchor="middle" fontFamily='"Segoe UI", Arial, sans-serif' fontWeight={700} fontSize={23} fill="#b8cec4">
          Asientos · Tormenta · Dosel
        </text>
        <text x={218} y={130} textAnchor="middle" fontFamily='"Segoe UI", Arial, sans-serif' fontWeight={800} fontSize={22} fill="#e6be5c">
          SUERTE
        </text>

        <rect
          x={472}
          y={0}
          width={436}
          height={148}
          rx={12}
          fill="rgba(16, 24, 22, 0.88)"
          stroke={highlightRight ? '#e6be5c' : 'rgba(255,255,255,0.18)'}
          strokeWidth={highlightRight ? 3.5 : 2}
        />
        <text x={690} y={54} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={27} fill="#f2ece1">
          LA SELVA (11 días)
        </text>
        <text x={690} y={98} textAnchor="middle" fontFamily='"Segoe UI", Arial, sans-serif' fontWeight={700} fontSize={23} fill="#b8cec4">
          Seguir el agua · Disciplina
        </text>
        <text x={690} y={130} textAnchor="middle" fontFamily='"Segoe UI", Arial, sans-serif' fontWeight={800} fontSize={22} fill="#e6be5c">
          CONOCIMIENTO
        </text>
      </g>
    </DepthStageV6>
  );
};

/* S19 (5625–6120): "Años después, Juliane se convirtió en bióloga y regresó a Panguana..." */
export const Scene19ReturnBiologist: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cam = buildNarrativeCam({
    dur,
    faceX: 335,
    faceY: 1030,
    faceZoom: 1.86,
    pullZoom: 1.34,
    endX: 560,
    endY: 1080,
    endZoom: 1.06,
  });

  return (
    <DepthStageV6 idPrefix="s19" keys={cam} vignette={0.22}>
      <RiverCabinV6 frame={f} idPrefix="s19" variant="panguana" showBoat>
        <RigV6
          role="juliane"
          outfit="biologist"
          x={330}
          y={1135}
          scale={0.82}
          view="threeQuarter"
          emotion="gentle"
          action="stand"
          lookX={1.2}
          idPrefix="s19_jul"
          seed={137}
        />
      </RiverCabinV6>
      <DocPlaqueSVG title="DRA. JULIANE KOEPCKE" subtitle="Bióloga · Directora de Panguana, Perú" y={165} startFrame={14} />
    </DepthStageV6>
  );
};

/* S20 (6120–6480): "Nunca sabemos cuándo aquello que aprendemos... Para Juliane, todo comenzó con una enseñanza: sigue el agua." */
export const Scene20FollowTheWaterFinale: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const titleOp = interpolate(f, [dur - 135, dur - 100], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const cam = buildNarrativeCam({
    dur,
    faceX: 540,
    faceY: 1320,
    faceZoom: 1.78,
    pullZoom: 1.32,
    endX: 540,
    endY: 880,
    endZoom: 1.06,
  });

  return (
    <DepthStageV6 idPrefix="s20" keys={cam} vignette={0.28}>
      <AmazonStreamRiverV6 frame={f} idPrefix="s20" widerRiver>
        <RigV6
          role="juliane"
          outfit="biologist"
          x={540}
          y={1495}
          scale={1.06}
          view="back"
          emotion="gentle"
          action="stand"
          idPrefix="s20_jul"
          seed={149}
        />
      </AmazonStreamRiverV6>
      {/* Iconic poetic closing title over luminous misty clearing */}
      <g opacity={titleOp} transform="translate(540, 410)">
        <rect x={-360} y={-90} width={720} height={190} rx={16} fill="rgba(10, 22, 20, 0.78)" stroke="rgba(230, 190, 92, 0.45)" strokeWidth={2.5} />
        <text x={0} y={-10} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={54} letterSpacing={4} fill="#f8f5ec">
          SIGUE EL AGUA
        </text>
        <line x1={-160} y1={18} x2={160} y2={18} stroke="#e6be5c" strokeWidth={3} />
        <text x={0} y={64} textAnchor="middle" fontFamily='"Segoe UI", Arial, sans-serif' fontWeight={700} fontSize={25} letterSpacing={2} fill="#cbe8dc">
          JULIANE KOEPCKE · PERÚ, 1971
        </text>
      </g>
    </DepthStageV6>
  );
};
