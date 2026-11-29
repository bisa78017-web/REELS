import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { DepthStageV6 } from '../../v6/DepthStageV6';
import {
  AirplaneCabinV6,
  AirplaneExteriorV6,
  AmazonJungleV6,
  AmazonStreamRiverV6,
  RiverCabinV6,
} from '../../v6/EnvironmentsV6';
import { RigV6 } from '../../v6/RigV6';
import { DocPlaqueSVG } from '../../v4/DocumentarySubtitles';

/**
 * SHADO CLIPS V6 — 5 MANDATORY KEY DEPTH VALIDATION STILLS (FG / MG / BG AUDIT)
 * Frame 0: Exterior del avión sobre la Amazonía (Ref 1)
 * Frame 1: Interior de cabina 1-punto de fuga (Ref 2)
 * Frame 2: Selva amazónica densa en 3 capas (Ref 3)
 * Frame 3: Arroyo y río en túnel vegetal (Ref 4)
 * Frame 4: Cabaña sobre pilotes y Estación Panguana (Ref 5)
 */
export const DepthQA5: React.FC = () => {
  const frame = useCurrentFrame();

  if (frame === 0) {
    return (
      <AbsoluteFill>
        <DepthStageV6
          idPrefix="qa5_plane_ext"
          keys={[{ f: 0, x: 540, y: 960, zoom: 1.06 }]}
          livingDrift={0}
          vignette={0.3}
        >
          <AirplaneExteriorV6 frame={24} idPrefix="qa5_plane_ext" storm lightningFlash={0.45} />
          <DocPlaqueSVG title="01 · AVIÓN EXTERIOR (3 CAPAS)" subtitle="BG: Selva/bruma · MG: LANSA Electra · FG: Nubes/lluvia" y={150} frameOverride={24} />
        </DepthStageV6>
      </AbsoluteFill>
    );
  }

  if (frame === 1) {
    return (
      <AbsoluteFill>
        <DepthStageV6
          idPrefix="qa5_cabin"
          keys={[{ f: 0, x: 540, y: 960, zoom: 1.04 }]}
          livingDrift={0}
          vignette={0.28}
        >
          <AirplaneCabinV6 frame={12} idPrefix="qa5_cabin" storm={false}>
            <RigV6
              role="juliane"
              outfit="flight"
              x={275}
              y={1310}
              scale={1.18}
              view="threeQuarter"
              emotion="gentle"
              action="holdHandsPlane"
              behindFurniture
              idPrefix="qa5_jul_cab"
              seed={12}
            />
            <RigV6
              role="motherMaria"
              x={515}
              y={1295}
              scale={1.22}
              flip
              view="threeQuarter"
              emotion="gentle"
              action="holdHandsPlane"
              behindFurniture
              idPrefix="qa5_mar_cab"
              seed={21}
            />
          </AirplaneCabinV6>
          <DocPlaqueSVG title="02 · CABINA AVIÓN (3 CAPAS)" subtitle="BG: Pasillo en fuga · MG: Juliane y madre · FG: Asientos" y={150} frameOverride={24} />
        </DepthStageV6>
      </AbsoluteFill>
    );
  }

  if (frame === 2) {
    return (
      <AbsoluteFill>
        <DepthStageV6
          idPrefix="qa5_jungle"
          keys={[{ f: 0, x: 540, y: 960, zoom: 1.04 }]}
          livingDrift={0}
          vignette={0.26}
        >
          <AmazonJungleV6 frame={18} idPrefix="qa5_jungle" mood="dayWarm">
            <RigV6
              role="juliane"
              outfit="survived"
              x={520}
              y={1460}
              scale={1.18}
              view="threeQuarter"
              emotion="determination"
              action="walkJungle"
              missingSandal
              swollenEye
              armWrap
              walkPhase={1.1}
              idPrefix="qa5_jul_jun"
              seed={17}
            />
          </AmazonJungleV6>
          <DocPlaqueSVG title="03 · SELVA AMAZÓNICA (3 CAPAS)" subtitle="BG: Copas en bruma · MG: Juliane en claro · FG: Troncos/hojas" y={150} frameOverride={24} />
        </DepthStageV6>
      </AbsoluteFill>
    );
  }

  if (frame === 3) {
    return (
      <AbsoluteFill>
        <DepthStageV6
          idPrefix="qa5_river"
          keys={[{ f: 0, x: 540, y: 960, zoom: 1.04 }]}
          livingDrift={0}
          vignette={0.28}
        >
          <AmazonStreamRiverV6 frame={22} idPrefix="qa5_river">
            <RigV6
              role="juliane"
              outfit="survived"
              x={535}
              y={1440}
              scale={1.12}
              view="threeQuarter"
              emotion="determination"
              action="wadeRiver"
              inWater
              missingSandal
              swollenEye
              armWrap
              walkPhase={0.9}
              idPrefix="qa5_jul_riv"
              seed={23}
            />
          </AmazonStreamRiverV6>
          <DocPlaqueSVG title="04 · ARROYO Y RÍO (3 CAPAS)" subtitle="BG: Claro luminoso · MG: Arroyo en S + Juliane · FG: Túnel" y={150} frameOverride={24} />
        </DepthStageV6>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill>
      <DepthStageV6
        idPrefix="qa5_cabin_riv"
        keys={[{ f: 0, x: 540, y: 960, zoom: 1.04 }]}
        livingDrift={0}
        vignette={0.24}
      >
        <RiverCabinV6 frame={20} idPrefix="qa5_cabin_riv" variant="panguana" showBoat>
          <RigV6
            role="juliane"
            outfit="panguana"
            x={290}
            y={1140}
            scale={0.78}
            view="threeQuarter"
            emotion="curiosity"
            action="stand"
            idPrefix="qa5_jul_pan"
            seed={31}
          />
          <RigV6
            role="fatherHans"
            x={420}
            y={1125}
            scale={0.82}
            flip
            view="threeQuarter"
            emotion="gentle"
            action="teachField"
            idPrefix="qa5_hans_pan"
            seed={37}
          />
        </RiverCabinV6>
        <DocPlaqueSVG title="05 · CABAÑA / PANGUANA (3 CAPAS)" subtitle="BG: Bosque dorado · MG: Cabaña/pilotes/bote · FG: Ramas" y={150} frameOverride={24} />
      </DepthStageV6>
    </AbsoluteFill>
  );
};
