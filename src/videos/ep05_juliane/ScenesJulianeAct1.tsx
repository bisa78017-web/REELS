import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { buildNarrativeCam } from '../../components/Camera2D';
import { DepthStageV6, INK_V6 } from '../../v6/DepthStageV6';
import {
  AirplaneCabinV6,
  AirplaneExteriorV6,
  AmazonJungleV6,
  RiverCabinV6,
} from '../../v6/EnvironmentsV6';
import { RigV6 } from '../../v6/RigV6';
import { DocPlaqueSVG } from '../../v4/DocumentarySubtitles';

/**
 * SHADO CLIPS V6 — EPISODIO 05: JULIANE KOEPCKE (ACT I & ACT II: SCENES 01–08)
 * Every scene enforces:
 *  - 3-Layer Depth Architecture (BG low-contrast haze · MG hero living inside · FG dark framing overlap)
 *  - Narrative Camera Choreography: Cut-in close-up on face -> measured pull-back -> linear frame traversal
 */

/* S01 (0–250): "Cuando Juliane abrió los ojos, estaba sola en la Amazonía..." */
export const Scene01Awakening: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cam = buildNarrativeCam({
    dur,
    faceX: 520,
    faceY: 1285,
    faceZoom: 1.92,
    pullZoom: 1.38,
    endX: 540,
    endY: 1445,
    endZoom: 1.15,
  });

  return (
    <DepthStageV6 idPrefix="s01" keys={cam} vignette={0.28}>
      <AmazonJungleV6 frame={f} idPrefix="s01" mood="dayWarm">
        <RigV6
          role="juliane"
          outfit="survived"
          x={520}
          y={1455}
          scale={1.16}
          view="threeQuarter"
          emotion="dazed"
          action="wakeUpGround"
          missingSandal
          swollenEye
          armWrap
          lookX={0.8}
          idPrefix="s01_jul"
          seed={11}
        />
      </AmazonJungleV6>
      <DocPlaqueSVG title="AMAZONÍA PERUANA" subtitle="Diciembre de 1971" y={165} startFrame={14} />
    </DepthStageV6>
  );
};

/* S02 (250–504): "...había caído desde 3.000 metros de altura. Y sobrevivir a esa caída sería apenas el comienzo." */
export const Scene02AltitudeHook: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const flash = f > 72 && f < 86 ? interpolate(f, [72, 76, 86], [0, 0.8, 0]) : 0;
  const cam = buildNarrativeCam({
    dur,
    faceX: 430,
    faceY: 790,
    faceZoom: 1.78,
    pullZoom: 1.32,
    endX: 550,
    endY: 1120,
    endZoom: 1.10,
    rotStart: -2.2,
    rotEnd: 0.8,
  });

  return (
    <DepthStageV6 idPrefix="s02" keys={cam} vignette={0.32}>
      <AirplaneExteriorV6 frame={f} idPrefix="s02" storm lightningFlash={flash} />
      <DocPlaqueSVG title="3.000 METROS DE ALTURA" subtitle="Vuelo LANSA 508 · Sobre la selva" y={165} startFrame={16} />
    </DepthStageV6>
  );
};

/* S03 (504–780): "Juliane Koepcke era hija de dos científicos alemanes... Panguana..." */
export const Scene03PanguanaStation: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cam = buildNarrativeCam({
    dur,
    faceX: 350,
    faceY: 1020,
    faceZoom: 1.82,
    pullZoom: 1.34,
    endX: 560,
    endY: 1070,
    endZoom: 1.08,
  });

  return (
    <DepthStageV6 idPrefix="s03" keys={cam} vignette={0.22}>
      <RiverCabinV6 frame={f} idPrefix="s03" variant="panguana" showBoat>
        <RigV6
          role="juliane"
          outfit="panguana"
          x={270}
          y={1135}
          scale={0.78}
          view="threeQuarter"
          emotion="curiosity"
          action="stand"
          idPrefix="s03_jul"
          seed={19}
        />
        <RigV6
          role="fatherHans"
          x={395}
          y={1122}
          scale={0.82}
          flip
          view="threeQuarter"
          emotion="gentle"
          action="teachField"
          idPrefix="s03_hans"
          seed={23}
        />
        <RigV6
          role="motherMaria"
          x={505}
          y={1128}
          scale={0.78}
          flip
          view="threeQuarter"
          emotion="gentle"
          action="stand"
          idPrefix="s03_mar"
          seed={29}
        />
      </RiverCabinV6>
      <DocPlaqueSVG title="ESTACIÓN BIOLÓGICA PANGUANA" subtitle="Fundada por Hans y Maria Koepcke" y={165} startFrame={12} />
    </DepthStageV6>
  );
};

/* S04 (780–1155): "Mientras otros adolescentes aprendían en los libros... Su padre le enseñó a sobrevivir..." */
export const Scene04FatherLessons: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cam = buildNarrativeCam({
    dur,
    faceX: 390,
    faceY: 1230,
    faceZoom: 1.85,
    pullZoom: 1.38,
    midX: 520,
    midY: 1320,
    endX: 645,
    endY: 1350,
    endZoom: 1.18,
  });

  return (
    <DepthStageV6 idPrefix="s04" keys={cam} vignette={0.24}>
      <AmazonJungleV6 frame={f} idPrefix="s04" mood="dayWarm">
        <RigV6
          role="fatherHans"
          x={385}
          y={1440}
          scale={1.15}
          view="threeQuarter"
          emotion="serious"
          action="teachField"
          lookX={1.6}
          idPrefix="s04_hans"
          seed={31}
        />
        <RigV6
          role="juliane"
          outfit="panguana"
          x={650}
          y={1460}
          scale={1.06}
          flip
          view="threeQuarter"
          emotion="curiosity"
          action="stand"
          lookX={-1.5}
          idPrefix="s04_jul"
          seed={37}
        />
      </AmazonJungleV6>
    </DepthStageV6>
  );
};

/* S05 (1155–1455): "24 de diciembre de 1971. Juliane acababa de terminar el colegio y viajaba con su madre..." */
export const Scene05ChristmasFlight: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cam = buildNarrativeCam({
    dur,
    faceX: 295,
    faceY: 1120,
    faceZoom: 1.86,
    pullZoom: 1.36,
    endX: 540,
    endY: 1090,
    endZoom: 1.12,
  });

  return (
    <DepthStageV6 idPrefix="s05" keys={cam} vignette={0.24}>
      <AirplaneCabinV6 frame={f} idPrefix="s05" storm={false}>
        <RigV6
          role="juliane"
          outfit="flight"
          x={275}
          y={1310}
          scale={1.16}
          view="threeQuarter"
          emotion="gentle"
          action="sitPlane"
          behindFurniture
          lookX={1.2}
          idPrefix="s05_jul"
          seed={41}
        />
        <RigV6
          role="motherMaria"
          x={505}
          y={1298}
          scale={1.2}
          flip
          view="threeQuarter"
          emotion="gentle"
          action="sitPlane"
          behindFurniture
          lookX={-1.2}
          idPrefix="s05_mar"
          seed={43}
        />
      </AirplaneCabinV6>
      <DocPlaqueSVG title="24 DE DICIEMBRE DE 1971" subtitle="Lima → Pucallpa · Víspera de Navidad" y={165} startFrame={12} />
    </DepthStageV6>
  );
};

/* S06 (1455–1720): "Pero durante el vuelo, el avión entró en una tormenta... el equipaje cayó..." */
export const Scene06StormTurbulence: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const flash = (f > 55 && f < 66) || (f > 165 && f < 176) ? 0.68 : 0;
  const cam = buildNarrativeCam({
    dur,
    faceX: 290,
    faceY: 1110,
    faceZoom: 1.84,
    pullZoom: 1.38,
    endX: 585,
    endY: 1040,
    endZoom: 1.14,
    rotStart: -1.8,
    rotEnd: 2.2,
  });

  return (
    <DepthStageV6
      idPrefix="s06"
      keys={cam}
      kicks={[
        { f: 42, amp: 14, dur: 16 },
        { f: 118, amp: 18, dur: 18 },
        { f: 195, amp: 15, dur: 16 },
      ]}
      vignette={0.34}
    >
      <AirplaneCabinV6 frame={f} idPrefix="s06" storm lightningFlash={flash} fallingBags>
        <RigV6
          role="juliane"
          outfit="flight"
          x={275}
          y={1310}
          scale={1.16}
          view="threeQuarter"
          emotion="fear"
          action="sitPlane"
          behindFurniture
          lookX={-1.5}
          idPrefix="s06_jul"
          seed={47}
        />
        <RigV6
          role="motherMaria"
          x={505}
          y={1298}
          scale={1.2}
          flip
          view="threeQuarter"
          emotion="fear"
          action="sitPlane"
          behindFurniture
          lookX={-1.2}
          idPrefix="s06_mar"
          seed={53}
        />
      </AirplaneCabinV6>
    </DepthStageV6>
  );
};

/* S07 (1720–1955): "Entonces, un destello iluminó el ala. Su madre le tomó la mano: «Todo se acabó»." */
export const Scene07LightningAndMother: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  // First 68 frames: dramatic exterior lightning hitting the wing!
  if (f < 68) {
    const flash = interpolate(f, [10, 16, 28, 42, 48, 62], [0, 1, 0.2, 0.85, 0.15, 0], { extrapolateRight: 'clamp' });
    const camExt = buildNarrativeCam({
      dur: 68,
      faceX: 340,
      faceY: 940,
      faceZoom: 1.75,
      pullZoom: 1.32,
      endX: 520,
      endY: 880,
      endZoom: 1.15,
    });
    return (
      <DepthStageV6 idPrefix="s07e" keys={camExt} kicks={[{ f: 14, amp: 20, dur: 18 }]} vignette={0.34}>
        <AirplaneExteriorV6 frame={f} idPrefix="s07e" storm lightningFlash={flash} />
      </DepthStageV6>
    );
  }

  // Remaining frames: Mother Maria takes Juliane's hand in quiet gravity ("Todo se acabó.")
  const lf = f - 68;
  const subDur = Math.max(40, dur - 68);
  const camCab = buildNarrativeCam({
    dur: subDur,
    faceX: 495,
    faceY: 1120,
    faceZoom: 1.88,
    pullZoom: 1.44,
    endX: 395,
    endY: 1190,
    endZoom: 1.24,
  });

  return (
    <DepthStageV6 idPrefix="s07c" keys={camCab} vignette={0.36}>
      <AirplaneCabinV6 frame={lf} idPrefix="s07c" storm lightningFlash={lf < 12 ? 0.5 : 0}>
        <RigV6
          role="juliane"
          outfit="flight"
          x={280}
          y={1310}
          scale={1.16}
          view="threeQuarter"
          emotion="fear"
          action="holdHandsPlane"
          behindFurniture
          lookX={1.8}
          idPrefix="s07_jul"
          seed={59}
        />
        <RigV6
          role="motherMaria"
          x={495}
          y={1298}
          scale={1.2}
          flip
          view="threeQuarter"
          emotion="serious"
          action="holdHandsPlane"
          behindFurniture
          lookX={-1.8}
          idPrefix="s07_mar"
          seed={61}
        />
      </AirplaneCabinV6>
    </DepthStageV6>
  );
};

/* S08 (1955–2295): "El avión se desintegró... Juliane cayó atada a una fila de tres asientos... perdió el conocimiento." */
export const Scene08FallingIntoCanopy: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const spin = -16 + Math.sin(f * 0.05) * 14;
  const dropY = interpolate(f, [0, dur], [760, 1080], { extrapolateRight: 'clamp' });
  const blackout = interpolate(f, [dur - 46, dur - 8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const cam = buildNarrativeCam({
    dur,
    faceX: 540,
    faceY: 820,
    faceZoom: 1.84,
    pullZoom: 1.32,
    endX: 540,
    endY: 1160,
    endZoom: 1.12,
  });

  return (
    <DepthStageV6 idPrefix="s08" keys={cam} vignette={0.34}>
      <AirplaneExteriorV6 frame={f} idPrefix="s08" storm fallingSeatMode>
        {/* Row of 3 detached 1971 airline seats with Juliane strapped to the left seat */}
        <g transform={`translate(540, ${dropY}) rotate(${spin}) scale(0.95)`}>
          {/* 3-seat aluminum bar & 3 backrests */}
          <rect x={-230} y={80} width={460} height={24} rx={8} fill="#46525e" stroke={INK_V6} strokeWidth={6} />
          {[-150, 0, 150].map((sx, idx) => (
            <g key={idx} transform={`translate(${sx}, 0)`}>
              <rect x={-64} y={-95} width={128} height={185} rx={28} fill={idx === 0 ? '#496678' : '#3a505e'} stroke={INK_V6} strokeWidth={7} />
            </g>
          ))}
          <RigV6
            role="juliane"
            outfit="flight"
            x={-150}
            y={42}
            scale={0.72}
            view="front"
            emotion="fear"
            action="sitPlane"
            behindFurniture
            idPrefix="s08_jul"
            seed={67}
          />
          {/* Seatbelt strap across lap */}
          <path d="M -204 52 L -96 52" stroke="#d9c698" strokeWidth={10} strokeLinecap="round" />
        </g>
      </AirplaneExteriorV6>
      {/* Gentle fade to dark blackout on "perdió el conocimiento" */}
      {blackout > 0 && <rect x={-300} y={-300} width={1680} height={2520} fill="#0a0d0c" opacity={blackout} />}
    </DepthStageV6>
  );
};
