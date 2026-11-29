import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { Camera2D, ParallaxLayer } from '../../components/Camera2D';
import { DocPlaqueSVG } from '../../v4/DocumentarySubtitles';
import {
  BrickHouseVESV4,
  LimaCoastalSkyV2,
  RetroRadio90sV4,
  UtilityPoleVESV4,
} from '../../v4/EnvironmentV2';
import { DocumentaryAtmosphereL6, INK_V4, MaterialDefsV2 } from '../../v4/MaterialsV2';
import { RigV31 } from '../../v4/RigV31';

const W = 1080;
const H = 1920;

// =============================================================================
// ESCENA 02 — EL PARO ARMADO (ENCUADRE A TRAVÉS DE VENTANA + RADIO ANTIGUA!)
// Frames 80..262 (dur = 182)
// =============================================================================
export const Scene02ParoArmado: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <Camera2D
      keys={[
        { f: 0, x: 560, y: 960, zoom: 1.04, rot: -0.3 },
        { f: 90, x: 530, y: 935, zoom: 1.18, rot: 0.2 },
        { f: 182, x: 515, y: 915, zoom: 1.32, rot: -0.2 },
      ]}
      vignette={0.44}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <MaterialDefsV2 prefix="m02" />

        {/* L0-L2: Silent Shuttered Villa El Salvador Street seen OUTSIDE through barred house window! */}
        <ParallaxLayer depth={0.48}>
          <LimaCoastalSkyV2 mood="overcast92" idPrefix="m02" horizonY={790} />
          <rect x={-260} y={790} width={1620} height={920} fill="#9c9388" />
          <BrickHouseVESV4 x={135} y={1080} w={250} h={310} sideW={60} sideDir={1} shuttered matPrefix="m02" accentColor="#546b5c" />
          <BrickHouseVESV4 x={495} y={1095} w={270} h={330} sideW={64} sideDir={-1} shuttered matPrefix="m02" accentColor="#82654c" />
          <UtilityPoleVESV4 x={440} y={1095} h={520} scale={0.78} />
        </ParallaxLayer>

        {/* L3-L4: Dim Interior Home Wall + Neighbor Peering Cautiously + Window Bars */}
        <ParallaxLayer depth={0.9}>
          {/* Interior concrete walls framing the barred window opening (x=140..780, y=320..1120) */}
          <path
            d="M -260 -200 L 1360 -200 L 1360 2100 L -260 2100 Z M 145 340 L 145 1090 L 795 1090 L 795 340 Z"
            fill="#322d2b"
            fillRule="evenodd"
            stroke={INK_V4}
            strokeWidth={8}
          />
          {/* Window iron security bars & half-drawn cotton curtain */}
          {[275, 405, 535, 665].map((bx, i) => (
            <line key={i} x1={bx} y1={340} x2={bx} y2={1090} stroke="#23201e" strokeWidth={8} />
          ))}
          <path d="M 145 340 L 295 340 Q 255 680 278 1090 L 145 1090 Z" fill="#c9beac" stroke={INK_V4} strokeWidth={7} opacity={0.92} />

          {/* Cautious Neighbor standing INSIDE in shadow looking out (view="profile"!) */}
          <RigV31
            role="vecinaTejida"
            x={825}
            y={1280}
            scale={1.26}
            flip={true}
            view="profile"
            emotion="concern"
            action="sitQuiet"
            behindFurniture={true}
            lookX={-3}
            idPrefix="m02v"
            seed={21}
          />
        </ParallaxLayer>

        {/* L5: FOREGROUND WOODEN WINDOWSILL + GLOWING 1990s PORTABLE AM/FM RADIO! */}
        <ParallaxLayer depth={1.22}>
          <rect x={-260} y={1145} width={1620} height={950} fill="#261f1c" stroke={INK_V4} strokeWidth={8} />
          <rect x={-260} y={1090} width={1620} height={68} fill="url(#m02_madera)" stroke={INK_V4} strokeWidth={8} />
          {/* 1990s Portable Radio glowing softly on windowsill (narrative focal prop!) */}
          <RetroRadio90sV4 x={385} y={1048} scale={1.36} active={true} />
          {/* Subtle animated radio sound waves */}
          {[0, 1, 2].map((r) => {
            const p = ((frame * 0.08 + r * 0.33) % 1);
            return (
              <path
                key={r}
                d={`M ${220 - p * 46} ${980 - p * 28} Q ${200 - p * 54} ${1020} ${220 - p * 46} ${1060 + p * 28}`}
                fill="none"
                stroke="#f2cf66"
                strokeWidth={5}
                opacity={(1 - p) * 0.65}
              />
            );
          })}
        </ParallaxLayer>

        <DocumentaryAtmosphereL6 frame={frame} mode="mist" windSpeed={0.8} />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 03 — UNA MUJER DECIDE RESISTIR (CONTRALUZ EN UMBRAL — TERCIOS!)
// Frames 262..360 (dur = 98)
// =============================================================================
export const Scene03DecideResistir: React.FC = () => {
  const frame = useCurrentFrame();
  const doorOpen = interpolate(frame, [0, 38], [0, 1], { extrapolateRight: 'clamp' });
  const stepX = interpolate(frame, [12, 98], [415, 365], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <Camera2D
      keys={[
        { f: 0, x: 540, y: 950, zoom: 1.05, rot: -0.3 },
        { f: 98, x: 465, y: 905, zoom: 1.38, rot: 0.2 },
      ]}
      vignette={0.42}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <MaterialDefsV2 prefix="m03" />

        {/* L0-L1: Muted Desaturated Street outside doorway + Warm Daylight Shaft Slicing In! */}
        <ParallaxLayer depth={0.45}>
          <LimaCoastalSkyV2 mood="overcast92" idPrefix="m03" horizonY={860} />
          <rect x={-260} y={860} width={1620} height={1160} fill="#8f8980" />
          <BrickHouseVESV4 x={560} y={1180} w={300} h={380} sideW={70} sideDir={-1} shuttered matPrefix="m03" accentColor="#54635c" />
        </ParallaxLayer>

        {/* L2-L3: Dark Threshold Framing Opening Heavy Wooden Door on Right */}
        <ParallaxLayer depth={0.82}>
          <path
            d="M -260 -200 L 1360 -200 L 1360 2100 L -260 2100 Z M 195 290 L 195 1540 L 820 1540 L 820 290 Z"
            fill="#241e1c"
            fillRule="evenodd"
            stroke={INK_V4}
            strokeWidth={8}
          />
          {/* Door swinging open outward on right */}
          <polygon
            points={`820,290 ${820 - (1 - doorOpen) * 420},340 ${820 - (1 - doorOpen) * 420},1490 820,1540`}
            fill="#5e3e26"
            stroke={INK_V4}
            strokeWidth={9}
            strokeLinejoin="round"
          />
          {/* Warm floor light wedge separating María Elena from the gray street! */}
          <polygon points="195,290 740,290 960,1740 80,1740" fill="url(#m03_windowShaft)" opacity={0.58 * doorOpen} />
        </ParallaxLayer>

        {/* L4: ASYMMETRICAL LEFT-THIRD HERO — MARÍA ELENA STEPPING FIRMLY FORWARD INTO LIGHT */}
        <ParallaxLayer depth={1.0}>
          <RigV31
            role="mariaElena"
            ageStage="adult"
            outfit="marchStripes"
            x={stepX}
            y={1535}
            scale={1.48}
            view="threeQuarter"
            emotion="determination"
            action="walkDetermined"
            walkPhase={frame * 0.16}
            lookX={2}
            lookY={-1}
            idPrefix="m03me"
            seed={31}
          />
        </ParallaxLayer>

        <DocumentaryAtmosphereL6 frame={frame} mode="dust" windSpeed={1.1} />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 04 — MARÍA ELENA MOYANO: TENIENTE ALCALDESA (OFICINA MUNICIPAL VES)
// Frames 360..490 (dur = 130)
// =============================================================================
export const Scene04MunicipalOffice: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <Camera2D
      keys={[
        { f: 0, x: 560, y: 955, zoom: 1.04, rot: -0.3 },
        { f: 130, x: 485, y: 915, zoom: 1.28, rot: 0.2 },
      ]}
      vignette={0.3}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <MaterialDefsV2 prefix="m04" />

        {/* L0-L1: Modest 1992 Municipal Office Wall, District Map of VES Sectors & Metal Filing Cabinets */}
        <ParallaxLayer depth={0.6}>
          <rect x={-260} y={-180} width={1620} height={1700} fill="url(#m04_cemento)" />
          {/* Wooden wainscoting */}
          <rect x={-260} y={1020} width={1620} height={1060} fill="url(#m04_madera)" stroke={INK_V4} strokeWidth={7} />

          {/* Framed Urban Sector Map of Villa El Salvador on Wall (authentic civic touch!) */}
          <g transform="translate(80, 345)">
            <rect x={0} y={0} width={455} height={340} rx={6} fill="#efe7d5" stroke="#593f28" strokeWidth={12} />
            <text x={228} y={54} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={26} fill="#3a2f28">
              PLANO URBANO · VES
            </text>
            {/* Geometric residential groups grid of Villa El Salvador (Grupos Residenciales!) */}
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2, 3, 4].map((c) => (
                <rect
                  key={`${r}-${c}`}
                  x={42 + c * 76}
                  y={82 + r * 54}
                  width={58}
                  height={38}
                  fill={r === 1 && c === 2 ? '#c96f4b' : '#c7bda8'}
                  stroke="#6e655c"
                  strokeWidth={3}
                />
              ))
            )}
          </g>

          {/* 1990s Steel Gray Municipal Filing Cabinet on Right */}
          <g transform="translate(765, 420)">
            <rect x={0} y={0} width={255} height={630} rx={6} fill="#6e767d" stroke={INK_V4} strokeWidth={8} />
            {[0, 1, 2, 3].map((d) => (
              <g key={d} transform={`translate(18, ${24 + d * 148})`}>
                <rect x={0} y={0} width={219} height={128} rx={4} fill="#828a91" stroke={INK_V4} strokeWidth={5} />
                <rect x={76} y={24} width={68} height={26} fill="#ede6d8" stroke={INK_V4} strokeWidth={3.5} />
                <rect x={82} y={74} width={56} height={14} rx={4} fill="#3c4045" />
              </g>
            ))}
          </g>
        </ParallaxLayer>

        {/* L3-L4: MARÍA ELENA (33 AÑOS, OUTFIT MUNICIPAL) WORKING AT OAK DESK */}
        <ParallaxLayer depth={1.0}>
          <RigV31
            role="mariaElena"
            ageStage="adult"
            outfit="municipal"
            x={420}
            y={1285}
            scale={1.34}
            view="threeQuarter"
            emotion={frame < 65 ? 'concentration' : 'firmness'}
            action="writeLedger"
            behindFurniture={true}
            lookX={2}
            lookY={2}
            idPrefix="m04me"
            seed={41}
          />

          {/* Heavy Municipal Desk with Open Ledger, Rubber Stamp & Stacked Community Folders */}
          <g transform="translate(540, 1275)">
            <rect x={-560} y={24} width={1120} height={540} fill="#5e3e26" stroke={INK_V4} strokeWidth={9} />
            <rect x={-600} y={-20} width={1200} height={54} rx={8} fill="#825634" stroke={INK_V4} strokeWidth={8} />
            {/* Open Municipal Ledger */}
            <rect x={-165} y={-34} width={265} height={44} rx={4} fill="#faf6ee" stroke={INK_V4} strokeWidth={5} />
            <line x1={-32} y1={-34} x2={-32} y2={10} stroke="#8c8378" strokeWidth={4} />
            {/* Stacked Folders Right */}
            <rect x={210} y={-50} width={190} height={30} rx={4} fill="#d9be8c" stroke={INK_V4} strokeWidth={5} />
            <rect x={225} y={-78} width={180} height={28} rx={4} fill="#b8c9d4" stroke={INK_V4} strokeWidth={5} />
          </g>
        </ParallaxLayer>

        <DocumentaryAtmosphereL6 frame={frame} mode="dust" windSpeed={0.5} />
        <DocPlaqueSVG title="MARÍA ELENA MOYANO" subtitle="Teniente Alcaldesa · Villa El Salvador (33 años)" x={78} y={175} startFrame={6} />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 07 — EL VASO DE LECHE (COMUNIDAD CÁLIDA SIRVIENDO LECHE A NIÑOS)
// Frames 718..754 (dur = 36)
// =============================================================================
export const Scene07VasoDeLeche: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <Camera2D
      keys={[
        { f: 0, x: 495, y: 960, zoom: 1.06, rot: -0.2 },
        { f: 36, x: 565, y: 940, zoom: 1.22, rot: 0.2 },
      ]}
      vignette={0.24}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <MaterialDefsV2 prefix="m07" />

        {/* L0-L1: Warm Sunlit Community Courtyard & Terracotta Brick Wall */}
        <ParallaxLayer depth={0.55}>
          <LimaCoastalSkyV2 mood="marchHope" idPrefix="m07" horizonY={720} showHills={false} />
          <rect x={-260} y={540} width={1620} height={920} fill="url(#m07_ladrilloVES)" stroke={INK_V4} strokeWidth={7} />
          <rect x={-260} y={1360} width={1620} height={740} fill="url(#m07_arena)" />
          {/* Hand-painted community mural text on brick wall */}
          <rect x={240} y={625} width={600} height={96} rx={8} fill="#faf6ee" stroke={INK_V4} strokeWidth={6} opacity={0.94} />
          <text x={540} y={688} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={40} fill="#365e4c">
            COMITÉ VASO DE LECHE
          </text>
        </ParallaxLayer>

        {/* L3-L4: MARÍA ELENA POURING MILK INTO CUPS FOR CHILDREN BEHIND WOODEN TABLE! */}
        <ParallaxLayer depth={1.0}>
          <RigV31
            role="mariaElena"
            ageStage="young"
            outfit="comedor"
            x={325}
            y={1355}
            scale={1.28}
            view="threeQuarter"
            emotion="maternal"
            action="pourMilk"
            behindFurniture={true}
            lookX={3}
            lookY={2}
            idPrefix="m07me"
            seed={71}
          />
          <RigV31
            role="ninoComedor"
            x={645}
            y={1360}
            scale={1.26}
            flip={true}
            view="threeQuarter"
            emotion="hope"
            action="stand"
            behindFurniture={true}
            lookX={-3}
            idPrefix="m07k1"
            seed={72}
          />
          <RigV31
            role="ninoDavid"
            x={855}
            y={1368}
            scale={1.22}
            flip={true}
            view="threeQuarter"
            emotion="solidarity"
            action="stand"
            behindFurniture={true}
            lookX={-3}
            idPrefix="m07k2"
            seed={73}
          />

          {/* Wooden Community Serving Table with Enamel Cups of Warm Milk */}
          <g transform="translate(540, 1345)">
            <rect x={-520} y={24} width={1040} height={420} fill="url(#m07_madera)" stroke={INK_V4} strokeWidth={8} />
            <rect x={-560} y={-18} width={1120} height={46} rx={8} fill="#a37246" stroke={INK_V4} strokeWidth={8} />
            {[-45, 70, 185].map((cx, i) => (
              <g key={i} transform={`translate(${cx}, -22)`}>
                <rect x={-26} y={-52} width={52} height={52} rx={6} fill="#e8eef2" stroke={INK_V4} strokeWidth={5.5} />
                <ellipse cx={0} cy={-48} rx={22} ry={6} fill="#fffef7" />
              </g>
            ))}
          </g>
        </ParallaxLayer>

        <DocumentaryAtmosphereL6 frame={frame} mode="dust" windSpeed={0.7} />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 08 — FEDERACIÓN POPULAR DE MUJERES (FEPOMUVES — REUNIÓN DIRIGENTES)
// Frames 754..832 (dur = 78)
// =============================================================================
export const Scene08Fepomuves: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <Camera2D
      keys={[
        { f: 0, x: 520, y: 955, zoom: 1.04, rot: -0.3 },
        { f: 78, x: 565, y: 925, zoom: 1.24, rot: 0.3 },
      ]}
      vignette={0.28}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <MaterialDefsV2 prefix="m08" />

        {/* L0-L1: Community Assembly Hall + FEPOMUVES Cloth Wall Banner */}
        <ParallaxLayer depth={0.58}>
          <rect x={-260} y={-180} width={1620} height={1700} fill="url(#m08_cemento)" />
          <rect x={-260} y={1360} width={1620} height={740} fill="#786b5e" stroke={INK_V4} strokeWidth={7} />
          {/* Cloth wall banner: FEPOMUVES */}
          <g transform="translate(540, 410)">
            <rect x={-375} y={-105} width={750} height={210} rx={8} fill="#faf6ee" stroke={INK_V4} strokeWidth={8} />
            <rect x={-360} y={-90} width={720} height={180} fill="none" stroke="#9e2f2b" strokeWidth={4} />
            <text x={0} y={-12} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={54} letterSpacing={4} fill="#8c2623">
              FEPOMUVES
            </text>
            <text x={0} y={44} textAnchor="middle" fontFamily='"Segoe UI", Arial, sans-serif' fontWeight={700} fontSize={26} fill="#3d3530">
              Federación Popular de Mujeres de Villa El Salvador
            </text>
          </g>
        </ParallaxLayer>

        {/* L3-L4: MARÍA ELENA (25 AÑOS) SPEAKING AT ASSEMBLY TABLE + ATTENTIVE LEADERS */}
        <ParallaxLayer depth={0.95}>
          <RigV31
            role="mariaElena"
            ageStage="young"
            outfit="comedor"
            x={375}
            y={1285}
            scale={1.28}
            view="threeQuarter"
            emotion="solidarity"
            action="listenActive"
            behindFurniture={true}
            lookX={3}
            idPrefix="m08me"
            seed={81}
          />
          <RigV31
            role="dirigenteMayor"
            x={730}
            y={1285}
            scale={1.2}
            flip={true}
            view="threeQuarter"
            emotion="concentration"
            action="writeLedger"
            behindFurniture={true}
            lookX={-3}
            idPrefix="m08dm"
            seed={82}
          />

          {/* Assembly Meeting Table */}
          <g transform="translate(540, 1275)">
            <rect x={-520} y={20} width={1040} height={360} fill="url(#m08_madera)" stroke={INK_V4} strokeWidth={8} />
            <rect x={-560} y={-18} width={1120} height={44} rx={6} fill="#a37246" stroke={INK_V4} strokeWidth={8} />
            <rect x={-230} y={-32} width={190} height={30} rx={4} fill="#faf6ee" stroke={INK_V4} strokeWidth={5} />
            <rect x={125} y={-32} width={190} height={30} rx={4} fill="#faf6ee" stroke={INK_V4} strokeWidth={5} />
          </g>
        </ParallaxLayer>

        {/* L5: FOREGROUND OVER-THE-SHOULDER ATTENTIVE WOMEN LEADERS SEEN FROM BEHIND (BREAKS FRONTALITY!) */}
        <ParallaxLayer depth={1.25}>
          <RigV31 role="madreAndina" x={185} y={1680} scale={1.32} view="back" emotion="solidarity" action="sitQuiet" idPrefix="m08b1" seed={83} />
          <RigV31 role="madreJoven" x={910} y={1690} scale={1.32} view="back" emotion="solidarity" action="sitQuiet" idPrefix="m08b2" seed={84} />
        </ParallaxLayer>

        <DocumentaryAtmosphereL6 frame={frame} mode="dust" windSpeed={0.4} />
        <DocPlaqueSVG title="FEPOMUVES · 25 AÑOS" subtitle="Presidenta de la Federación Popular de Mujeres" x={78} y={165} startFrame={4} />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 09 — RESISTENCIA PÚBLICA AL CONTROL TERRORISTA (ILUMINACIÓN DE GRAVEDAD)
// Frames 832..978 (dur = 146)
// =============================================================================
export const Scene09ResistenciaPublica: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <Camera2D
      keys={[
        { f: 0, x: 540, y: 955, zoom: 1.04, rot: -0.3 },
        { f: 75, x: 475, y: 920, zoom: 1.24, rot: 0.2 },
        { f: 146, x: 440, y: 895, zoom: 1.42, rot: -0.2 },
      ]}
      vignette={0.46}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <MaterialDefsV2 prefix="m09" />

        {/* L0-L1: Moody Desaturated Evening Civic Hall with Focused Warm Light on Speaker */}
        <ParallaxLayer depth={0.55}>
          <rect x={-260} y={-180} width={1620} height={2240} fill="#262b33" />
          <rect x={-260} y={-180} width={1620} height={1400} fill="url(#m09_cemento)" opacity={0.22} />
          {/* Dramatic warm overhead shaft illuminating María Elena's firm public stance */}
          <polygon points="240,-100 560,-100 760,1520 60,1520" fill="url(#m09_windowShaft)" opacity={0.46} />
        </ParallaxLayer>

        {/* L3-L4: MARÍA ELENA STANDING FIRMLY AT WOODEN LECTERN (LEFT THIRD!) */}
        <ParallaxLayer depth={1.0}>
          <RigV31
            role="mariaElena"
            ageStage="adult"
            outfit="municipal"
            x={395}
            y={1315}
            scale={1.38}
            view="threeQuarter"
            emotion="firmness"
            action="holdFlag"
            behindFurniture={true}
            lookX={3}
            idPrefix="m09me"
            seed={91}
          />
          {/* Rustic Wooden Community Lectern + Vintage Wired Microphone */}
          <g transform="translate(395, 1300)">
            <polygon points="-145,-12 145,-12 125,360 -125,360" fill="url(#m09_madera)" stroke={INK_V4} strokeWidth={8} />
            <rect x={-165} y={-32} width={330} height={30} rx={6} fill="#7d5330" stroke={INK_V4} strokeWidth={7} />
            {/* Gooseneck Mic */}
            <path d="M 62 -32 Q 72 -118 28 -142" fill="none" stroke="#2c3038" strokeWidth={8} />
            <ellipse cx={22} cy={-146} rx={18} ry={12} fill="#8c949e" stroke={INK_V4} strokeWidth={5} />
          </g>
        </ParallaxLayer>

        {/* L5: FOREGROUND SILHOUETTED AUDIENCE LISTENING ATTENTIVELY (ZERO perpetrators glorified!) */}
        <ParallaxLayer depth={1.28}>
          <RigV31 role="vecinaTejida" x={785} y={1685} scale={1.38} view="back" emotion="concern" action="sitQuiet" idPrefix="m09a1" seed={92} />
          <RigV31 role="padreVES" x={990} y={1710} scale={1.36} view="back" emotion="concern" action="sitQuiet" idPrefix="m09a2" seed={93} />
        </ParallaxLayer>

        <DocumentaryAtmosphereL6 frame={frame} mode="night" windSpeed={0.4} />
      </svg>
    </Camera2D>
  );
};
