import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { Camera2D, ParallaxLayer } from '../../components/Camera2D';
import { DocPlaqueSVG } from '../../v4/DocumentarySubtitles';
import {
  BrickHouseVESV4,
  FoodSackV4,
  LimaCoastalSkyV2,
  UtilityPoleVESV4,
} from '../../v4/EnvironmentV2';
import { DocumentaryAtmosphereL6, INK_V4, MaterialDefsV2 } from '../../v4/MaterialsV2';
import { RigV31 } from '../../v4/RigV31';

const W = 1080;
const H = 1920;

// =============================================================================
// ESCENA 10 — EL CENTRO DE DISTRIBUCIÓN (CONSECUENCIAS SIMBÓLICAS — CERO VIOLENCIA GRÁFICA)
// Frames 978..1128 (dur = 150)
// =============================================================================
export const Scene10CentroDistribucion: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <Camera2D
      keys={[
        { f: 0, x: 510, y: 970, zoom: 1.04, rot: -0.3 },
        { f: 150, x: 565, y: 930, zoom: 1.26, rot: 0.2 },
      ]}
      vignette={0.42}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <MaterialDefsV2 prefix="m10" />

        {/* L0-L1: Overcast Gray Sky peeking through damaged corrugated roof + Raw Damaged Brick Warehouse Wall */}
        <ParallaxLayer depth={0.55}>
          <LimaCoastalSkyV2 mood="overcast92" idPrefix="m10" horizonY={640} showHills={false} />
          <rect x={-260} y={360} width={1620} height={1120} fill="url(#m10_ladrilloVES)" stroke={INK_V4} strokeWidth={8} />
          {/* Symbolic Structural Cracks & Tilted Corrugated Calamina Roof Edge (NON-GRAPHIC!) */}
          <polygon points="-240,280 780,350 740,425 -240,365" fill="url(#m10_calamina)" stroke={INK_V4} strokeWidth={7} />
          <path d="M 640 410 L 680 540 L 650 675 L 705 790" fill="none" stroke="#241c18" strokeWidth={7} />
          <rect x={-260} y={1360} width={1620} height={740} fill="#70665c" stroke={INK_V4} strokeWidth={7} />

          {/* Empty Timber Warehouse Shelves on Left & Right */}
          <g transform="translate(65, 585)">
            <rect x={0} y={0} width={350} height={760} fill="none" stroke="#593d24" strokeWidth={14} />
            {[165, 345, 525].map((sy, i) => (
              <rect key={i} x={0} y={sy} width={350} height={22} fill="url(#m10_madera)" stroke={INK_V4} strokeWidth={5} />
            ))}
          </g>
        </ParallaxLayer>

        {/* L3-L4: OVERTURNED FOOD SACKS + TWO DEEPLY CONCERNED COMMUNITY MOTHERS */}
        <ParallaxLayer depth={0.98}>
          {/* Overturned & standing burlap sacks */}
          <g transform="translate(265, 1465) rotate(-68)">
            <FoodSackV4 x={0} y={0} scale={0.92} label="ARROZ" />
          </g>
          <FoodSackV4 x={880} y={1470} scale={0.92} label="AVENA" />
          {/* Spilled white rice mound on concrete floor */}
          <ellipse cx={395} cy={1495} rx={115} ry={28} fill="#ebe4d3" stroke="#9e9584" strokeWidth={4} />

          <RigV31
            role="madreAndina"
            x={495}
            y={1490}
            scale={1.22}
            view="threeQuarter"
            emotion="concern"
            action="stand"
            lookX={-2}
            lookY={3}
            idPrefix="m10ma"
            seed={101}
          />
          <RigV31
            role="dirigenteMayor"
            x={735}
            y={1480}
            scale={1.22}
            flip={true}
            view="profile"
            emotion="concern"
            action="listenActive"
            lookX={-3}
            lookY={2}
            idPrefix="m10dm"
            seed={102}
          />
        </ParallaxLayer>

        <DocumentaryAtmosphereL6 frame={frame} mode="dust" windSpeed={0.9} />
        <DocPlaqueSVG title="CENTRO DE ACOPIO · FEPOMUVES" subtitle="Abastecía a 90 comedores populares" x={78} y={175} startFrame={6} />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 12 — LA RESISTENCIA CONTINÚA (EL PARO FRACASÓ -> SOMBRA DE REPRESALIAS)
// Frames 1248..1338 (dur = 90)
// =============================================================================
export const Scene12ParoFracaso: React.FC = () => {
  const frame = useCurrentFrame();
  const shadowCreep = interpolate(frame, [42, 90], [0, 0.48], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const walkP = frame * 0.18;

  return (
    <Camera2D
      keys={[
        { f: 0, x: 500, y: 960, zoom: 1.04, rot: -0.3 },
        { f: 90, x: 575, y: 940, zoom: 1.24, rot: 0.3 },
      ]}
      vignette={0.32 + shadowCreep * 0.3}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <MaterialDefsV2 prefix="m12" />

        {/* L0-L2: Villa El Salvador Street Returning to Cautious Daily Life (Open Doors & Community Presence) */}
        <ParallaxLayer depth={0.45}>
          <LimaCoastalSkyV2 mood="marchHope" idPrefix="m12" horizonY={840} />
          <rect x={-260} y={840} width={1620} height={1220} fill="url(#m12_arena)" />
          <polygon points="340,840 440,840 1220,1640 120,1640" fill="#8f867b" stroke={INK_V4} strokeWidth={6} />
          <BrickHouseVESV4 x={-80} y={1240} w={270} h={350} sideW={72} sideDir={1} shuttered={false} matPrefix="m12" accentColor="#466e58" />
          <BrickHouseVESV4 x={755} y={1260} w={295} h={375} sideW={78} sideDir={-1} shuttered={false} matPrefix="m12" accentColor="#8c6c4d" />
          <UtilityPoleVESV4 x={610} y={1160} h={620} scale={0.9} />
        </ParallaxLayer>

        {/* L3-L4: Neighbors Walking Together With Dignity Across the Open District */}
        <ParallaxLayer depth={1.0}>
          <RigV31 role="madreJoven" x={195 + frame * 0.5} y={1455} scale={1.12} view="threeQuarter" emotion="hope" action="walkSlow" walkPhase={walkP} idPrefix="m12m1" seed={121} />
          <RigV31 role="padreVES" x={615 - frame * 0.35} y={1440} scale={1.12} flip={true} view="threeQuarter" emotion="solidarity" action="walkSlow" walkPhase={walkP + 1.5} idPrefix="m12p1" seed={122} />
          <RigV31 role="anciano" x={865 - frame * 0.4} y={1475} scale={1.14} flip={true} view="profile" emotion="serenity" action="walkSlow" walkPhase={walkP + 2.6} idPrefix="m12a1" seed={123} />
        </ParallaxLayer>

        {/* Encroaching Cool Slate Evening Shadow foreshadowing reprisals ("Y Sendero buscaba represalias") */}
        <rect x={-260} y={-200} width={1620} height={2300} fill="#121a29" opacity={shadowCreep} pointerEvents="none" />
        <DocumentaryAtmosphereL6 frame={frame} mode="dust" windSpeed={1.1} />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 13 — LAS AMENAZAS (INTERIOR NOCTURNO SOBRIO — CERO CITAS INVENTADAS)
// Frames 1338..1430 (dur = 92)
// =============================================================================
export const Scene13AmenazasNoche: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <Camera2D
      keys={[
        { f: 0, x: 540, y: 960, zoom: 1.04, rot: -0.2 },
        { f: 92, x: 485, y: 915, zoom: 1.32, rot: 0.2 },
      ]}
      vignette={0.52}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <MaterialDefsV2 prefix="m13" />

        {/* L0-L1: Quiet Dark Slate Nocturnal Interior + Dark Window overlooking silent VES rooftops */}
        <ParallaxLayer depth={0.55}>
          <rect x={-260} y={-200} width={1620} height={2300} fill="#18202e" />
          <rect x={-260} y={-200} width={1620} height={1520} fill="url(#m13_cemento)" opacity={0.14} />

          {/* Night Window on Left-Center with Moonlit Coastal Mist & Roof Silhouettes */}
          <g transform="translate(135, 345)">
            <rect x={0} y={0} width={355} height={510} fill="#1f2d42" stroke="#2d2622" strokeWidth={16} />
            {/* Dark distant VES silhouettes outside */}
            <rect x={12} y={340} width={120} height={160} fill="#121924" />
            <rect x={145} y={305} width={135} height={195} fill="#101721" />
            <line x1={178} y1={0} x2={178} y2={510} stroke="#2d2622" strokeWidth={10} />
            <line x1={0} y1={255} x2={355} y2={255} stroke="#2d2622" strokeWidth={10} />
          </g>

          {/* Silent Wall Clock past Midnight (11:45 PM) on Right */}
          <g transform="translate(825, 455)">
            <circle r={62} fill="#36322f" stroke={INK_V4} strokeWidth={7} />
            <circle r={50} fill="#d6cfc0" stroke={INK_V4} strokeWidth={4} />
            <line x1={0} y1={0} x2={-16} y2={-24} stroke={INK_V4} strokeWidth={6} strokeLinecap="round" />
            <line x1={0} y1={0} x2={-34} y2={-6} stroke={INK_V4} strokeWidth={4.5} strokeLinecap="round" />
            <circle r={5} fill="#8c2623" />
          </g>
        </ParallaxLayer>

        {/* L3-L4: MARÍA ELENA IN TRUE PROFILE SEATED QUIETLY BY WARM BEDSIDE LAMP */}
        <ParallaxLayer depth={1.0}>
          {/* Soft warm pool of bedside lamp light */}
          <circle cx={780} cy={1045} r={280} fill="rgba(245, 202, 120, 0.22)" />

          {/* María Elena (outfit="home", TRUE PROFILE!) looking quietly toward the dark window */}
          <RigV31
            role="mariaElena"
            ageStage="adult"
            outfit="home"
            x={475}
            y={1315}
            scale={1.38}
            flip={true}
            view="profile"
            emotion="concern"
            action="sitQuiet"
            behindFurniture={true}
            lookX={-3}
            lookY={-1}
            idPrefix="m13me"
            seed={131}
          />

          {/* Simple Wooden Table & Small Warm Night Lamp Foreground */}
          <g transform="translate(540, 1300)">
            <rect x={-560} y={24} width={1120} height={560} fill="#261f1c" stroke={INK_V4} strokeWidth={9} />
            <rect x={-600} y={-18} width={1200} height={48} fill="#4a3525" stroke={INK_V4} strokeWidth={8} />
            {/* Bedside Warm Lamp Right */}
            <g transform="translate(275, -18)">
              <rect x={-26} y={-16} width={52} height={18} rx={4} fill="#5c4738" stroke={INK_V4} strokeWidth={5} />
              <rect x={-8} y={-92} width={16} height={78} fill="#5c4738" stroke={INK_V4} strokeWidth={5} />
              <path d="M -68 -86 L -42 -176 L 42 -176 L 68 -86 Z" fill="#f2cf80" stroke={INK_V4} strokeWidth={6} />
            </g>
          </g>
        </ParallaxLayer>

        <DocumentaryAtmosphereL6 frame={frame} mode="night" windSpeed={0.4} />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 14 — UN MOMENTO FAMILIAR: PLAYA LIMEÑA CON SUS DOS HIJOS (15 FEB 1992 MAÑANA)
// Frames 1430..1554 (dur = 124)
// =============================================================================
export const Scene14PlayaFamilia: React.FC = () => {
  const frame = useCurrentFrame();
  const waveShift = Math.sin(frame * 0.08) * 18;

  return (
    <Camera2D
      keys={[
        { f: 0, x: 500, y: 955, zoom: 1.04, rot: -0.3 },
        { f: 124, x: 565, y: 925, zoom: 1.24, rot: 0.2 },
      ]}
      vignette={0.2}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <MaterialDefsV2 prefix="m14" />

        {/* L0: Bright Peruvian Coastal Summer Sky (Azul Costero Veraniego!) */}
        <ParallaxLayer depth={0.2}>
          <LimaCoastalSkyV2 mood="beachSummer" idPrefix="m14" horizonY={790} showHills={false} />
          <circle cx={885} cy={310} r={88} fill="rgba(255,248,205,0.65)" />
        </ParallaxLayer>

        {/* L1-L2: Rolling Pacific Ocean Surf & Warm Pale Coastal Sand */}
        <ParallaxLayer depth={0.62}>
          <rect x={-260} y={785} width={1620} height={335} fill="#367eb0" stroke={INK_V4} strokeWidth={5} />
          {/* Gentle White Foam Waves */}
          <path d={`M -260 ${895 + waveShift * 0.4} Q 180 ${865 + waveShift} 540 ${895 + waveShift * 0.4} T 1340 ${895 + waveShift * 0.4}`} fill="none" stroke="rgba(255,255,255,0.68)" strokeWidth={12} strokeLinecap="round" />
          <path d={`M -260 ${1035 - waveShift * 0.5} Q 260 ${1005 - waveShift} 640 ${1035 - waveShift * 0.5} T 1340 ${1035 - waveShift * 0.5}`} fill="none" stroke="rgba(255,255,255,0.82)" strokeWidth={16} strokeLinecap="round" />

          {/* Warm Pale Summer Sand Beach */}
          <path d="M -260 1075 Q 540 1030 1360 1085 L 1360 2080 L -260 2080 Z" fill="#ebd6ad" stroke={INK_V4} strokeWidth={6} />

          {/* Simple Striped Coastal Beach Umbrella (Left Third!) */}
          <g transform="translate(225, 1345) rotate(-6)">
            <line x1={0} y1={0} x2={0} y2={-425} stroke="#785838" strokeWidth={12} />
            <path d="M -230 -355 C -190 -465 190 -465 230 -355 Z" fill="#d96b43" stroke={INK_V4} strokeWidth={8} />
            <path d="M -110 -355 C -80 -455 80 -455 110 -355 Z" fill="#faf4e6" stroke={INK_V4} strokeWidth={6} />
          </g>
        </ParallaxLayer>

        {/* L3-L4: MARÍA ELENA SHARING A TENDER SUNNY MORNING WITH HER TWO SONS (GUSTAVO & DAVID) */}
        <ParallaxLayer depth={1.0}>
          {/* Beach Blanket */}
          <ellipse cx={585} cy={1495} rx={365} ry={58} fill="#467594" stroke={INK_V4} strokeWidth={7} />

          {/* María Elena embracing her two sons warmly (ZERO invented dialogue!) */}
          <RigV31
            role="mariaElena"
            ageStage="adult"
            outfit="beach"
            x={575}
            y={1490}
            scale={1.24}
            view="threeQuarter"
            emotion="maternal"
            action="embrace"
            lookX={1}
            idPrefix="m14me"
            seed={141}
          />
          <RigV31
            role="ninoGustavo"
            x={395}
            y={1500}
            scale={1.16}
            view="threeQuarter"
            emotion="hope"
            action="stand"
            lookX={2}
            idPrefix="m14g"
            seed={142}
          />
          <RigV31
            role="ninoDavid"
            x={755}
            y={1508}
            scale={1.14}
            flip={true}
            view="threeQuarter"
            emotion="hope"
            action="stand"
            lookX={-2}
            idPrefix="m14d"
            seed={143}
          />
        </ParallaxLayer>

        <DocumentaryAtmosphereL6 frame={frame} mode="dust" windSpeed={0.9} />
        <DocPlaqueSVG title="15 DE FEBRERO DE 1992" subtitle="Mañana en familia · Costa de Lima" x={78} y={175} startFrame={4} />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 15 — LA COMUNIDAD: ACTIVIDAD DEL VASO DE LECHE (AMBIENTE VECINAL RESPETUOSO)
// Frames 1554..1694 (dur = 140) — CERO PERPETRADORES NI ESCENIFICACIÓN DE VIOLENCIA
// =============================================================================
export const Scene15ComunidadPollada: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <Camera2D
      keys={[
        { f: 0, x: 510, y: 965, zoom: 1.04, rot: -0.3 },
        { f: 140, x: 565, y: 925, zoom: 1.24, rot: 0.2 },
      ]}
      vignette={0.34}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <MaterialDefsV2 prefix="m15" />

        {/* L0-L1: Warm Late-Afternoon Community Courtyard in Villa El Salvador */}
        <ParallaxLayer depth={0.55}>
          <LimaCoastalSkyV2 mood="ves70s" idPrefix="m15" horizonY={740} showHills={false} />
          <BrickHouseVESV4 x={-90} y={1180} w={290} h={370} sideW={70} sideDir={1} matPrefix="m15" accentColor="#8c6d4f" />
          <BrickHouseVESV4 x={800} y={1195} w={295} h={385} sideW={72} sideDir={-1} matPrefix="m15" accentColor="#546b5c" />
          <rect x={-260} y={1175} width={1620} height={920} fill="url(#m15_arena)" />

          {/* Festive Simple Paper Pennants Strung Across the Community Courtyard */}
          <path d="M 110 735 Q 540 830 970 735" fill="none" stroke={INK_V4} strokeWidth={5} />
          {[190, 290, 390, 490, 590, 690, 790, 890].map((px, i) => (
            <polygon
              key={i}
              points={`${px - 22},${760 + Math.sin((i / 7) * Math.PI) * 52} ${px + 22},${760 + Math.sin((i / 7) * Math.PI) * 52} ${px},${816 + Math.sin((i / 7) * Math.PI) * 52}`}
              fill={i % 3 === 0 ? '#e6be5c' : i % 3 === 1 ? '#faf6ee' : '#c9624b'}
              stroke={INK_V4}
              strokeWidth={4}
            />
          ))}
        </ParallaxLayer>

        {/* L3-L4: MARÍA ELENA & VASO DE LECHE MOTHERS BEHIND COMMUNITY TABLE */}
        <ParallaxLayer depth={1.0}>
          <RigV31
            role="mariaElena"
            ageStage="adult"
            outfit="beach"
            x={375}
            y={1355}
            scale={1.26}
            view="threeQuarter"
            emotion="solidarity"
            action="listenActive"
            behindFurniture={true}
            lookX={3}
            idPrefix="m15me"
            seed={151}
          />
          <RigV31
            role="madreAndina"
            x={720}
            y={1355}
            scale={1.22}
            flip={true}
            view="threeQuarter"
            emotion="hope"
            action="prepFood"
            behindFurniture={true}
            lookX={-3}
            idPrefix="m15ma"
            seed={152}
          />

          {/* Community Wooden Table with Pitchers, Plates & Warm Afternoon Shadow */}
          <g transform="translate(540, 1345)">
            <rect x={-520} y={24} width={1040} height={420} fill="url(#m15_madera)" stroke={INK_V4} strokeWidth={8} />
            <rect x={-560} y={-18} width={1120} height={46} rx={8} fill="#a37246" stroke={INK_V4} strokeWidth={8} />
            {/* Enamel Pitcher & Community Plates */}
            <rect x={-165} y={-76} width={58} height={58} rx={8} fill="#dce4eb" stroke={INK_V4} strokeWidth={5.5} />
            <ellipse cx={45} cy={-24} rx={58} ry={14} fill="#faf6ee" stroke={INK_V4} strokeWidth={5} />
            <ellipse cx={215} cy={-24} rx={58} ry={14} fill="#faf6ee" stroke={INK_V4} strokeWidth={5} />
          </g>
        </ParallaxLayer>

        <DocumentaryAtmosphereL6 frame={frame} mode="dust" windSpeed={0.6} />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 16 — EL ASESINATO (EXCLUSIVAMENTE SIMBÓLICA Y NO GRÁFICA — SILENCIO + BANDERA BLANCA)
// Frames 1694..1834 (dur = 140)
// =============================================================================
export const Scene16SilencioBandera: React.FC = () => {
  const frame = useCurrentFrame();
  // Smooth fade from warm evening dusk into deep solemn silence & motionless white peace flag
  const flagReveal = interpolate(frame, [16, 48], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const textReveal = interpolate(frame, [38, 72], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  // Flag breeze gently settles to stillness (motionless silence symbolizing absence!)
  const breezeAmp = interpolate(frame, [0, 95], [14, 1.2], { extrapolateRight: 'clamp' });
  const wv = Math.sin(frame * 0.08) * breezeAmp;

  return (
    <Camera2D
      keys={[
        { f: 0, x: 540, y: 960, zoom: 1.02, rot: 0 },
        { f: 140, x: 540, y: 930, zoom: 1.12, rot: 0 },
      ]}
      livingDrift={0.35}
      vignette={0.55}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <MaterialDefsV2 prefix="m16" />
        <defs>
          <radialGradient id="m16_softSpot" cx="50%" cy="42%" r="48%">
            <stop offset="0%" stopColor="#d4d8de" stopOpacity={0.18} />
            <stop offset="100%" stopColor="#0d0f12" stopOpacity={0} />
          </radialGradient>
        </defs>

        {/* Deep Solemn Darkness */}
        <rect x={-260} y={-200} width={1620} height={2300} fill="#0e1014" />
        <circle cx={540} cy={780} r={540} fill="url(#m16_softSpot)" opacity={flagReveal} />

        {/* Single Softly Illuminated White Peace Flag Coming Gently to Stillness */}
        <g transform="translate(460, 880)" opacity={flagReveal}>
          <line x1={0} y1={260} x2={0} y2={-360} stroke="#786b5c" strokeWidth={11} strokeLinecap="round" />
          <path
            d={`M 4 -352 Q 115 ${-360 + wv} 235 ${-334 - wv * 0.5} L 225 ${-155 - wv * 0.5} Q 110 ${-182 + wv} 4 -172 Z`}
            fill="#f2efe9"
            stroke="#36383d"
            strokeWidth={7}
            strokeLinejoin="round"
          />
          <path d={`M 36 -285 Q 115 ${-292 + wv * 0.8} 195 -270`} fill="none" stroke="rgba(140,145,152,0.45)" strokeWidth={4.5} />
        </g>

        {/* Sober Historical Memorial Inscription (Section 09 Exact Text!) */}
        <g opacity={textReveal}>
          <line x1={310} y1={1180} x2={770} y2={1180} stroke="#d9b462" strokeWidth={3.5} opacity={0.75} />
          <text x={540} y={1245} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={44} letterSpacing={2} fill="#e8c87a">
            15 de febrero de 1992
          </text>
          <text x={540} y={1315} textAnchor="middle" fontFamily='"Segoe UI", Arial, sans-serif' fontWeight={600} fontSize={32} fill="#e8e5df">
            María Elena Moyano fue asesinada
          </text>
          <text x={540} y={1358} textAnchor="middle" fontFamily='"Segoe UI", Arial, sans-serif' fontWeight={600} fontSize={32} fill="#e8e5df">
            por Sendero Luminoso.
          </text>
        </g>

        <DocumentaryAtmosphereL6 frame={frame} mode="night" windSpeed={0.25} />
      </svg>
    </Camera2D>
  );
};
