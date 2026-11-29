import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { Camera2D, ParallaxLayer } from '../../components/Camera2D';
import { FuneralCrowdV4, MarchCrowdV4 } from '../../v4/CrowdEngineV1';
import { DocPlaqueSVG } from '../../v4/DocumentarySubtitles';
import {
  BrickHouseVESV4,
  EsteraHouseV4,
  FoodSackV4,
  LimaCoastalSkyV2,
  SurgeStovePotV4,
  UtilityPoleVESV4,
} from '../../v4/EnvironmentV2';
import { CookingSteamV4, DocumentaryAtmosphereL6, INK_V4, MaterialDefsV2 } from '../../v4/MaterialsV2';
import { RigV31 } from '../../v4/RigV31';

const W = 1080;
const H = 1920;

// =============================================================================
// ESCENA 01 / QA STILL #3 — CALLE DE VILLA EL SALVADOR (14 DE FEBRERO DE 1992)
// Perspectiva oblicua asimétrica (fuga al tercio izquierdo, homenaje Foto 3!):
// casas progresivas escalonadas de 1-3 pisos con fierros, escalera exterior,
// postes con cables, puertas metálicas cerradas, tierra y ladrillos en primer plano.
// =============================================================================
export const Scene01VES1992Street: React.FC<{ previewFrame?: number }> = ({ previewFrame }) => {
  const rawFrame = useCurrentFrame();
  const frame = previewFrame ?? rawFrame;
  const paperX = ((frame * 4.5) % 1300) - 120;
  const paperY = 1320 + Math.sin(frame * 0.14) * 32;

  return (
    <Camera2D
      keys={[
        { f: 0, x: 515, y: 970, zoom: 1.04, rot: -0.4 },
        { f: 95, x: 565, y: 940, zoom: 1.24, rot: 0.3 },
      ]}
      vignette={0.34}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <MaterialDefsV2 prefix="m01" />

        {/* L0: Iconic Lima overcast coastal sky ("panza de burro") + distant sandy hills */}
        <ParallaxLayer depth={0.2}>
          <LimaCoastalSkyV2 mood="overcast92" idPrefix="m01" horizonY={840} />
        </ParallaxLayer>

        {/* L1: Distant Villa El Salvador hillside brick settlements fading into coastal mist */}
        <ParallaxLayer depth={0.45}>
          <g opacity={0.65}>
            {[
              { x: 40, y: 842, w: 96, h: 90 },
              { x: 145, y: 846, w: 112, h: 108 },
              { x: 265, y: 836, w: 84, h: 78 },
              { x: 465, y: 832, w: 104, h: 94 },
              { x: 580, y: 842, w: 124, h: 118 },
              { x: 715, y: 848, w: 112, h: 104 },
              { x: 840, y: 838, w: 130, h: 128 },
            ].map((b, i) => (
              <rect key={i} x={b.x} y={b.y - b.h} width={b.w} height={b.h} fill={i % 2 === 0 ? '#94624f' : '#857d75'} stroke={INK_V4} strokeWidth={4} />
            ))}
          </g>
          <rect x={-260} y={705} width={1620} height={240} fill="url(#m01_fogLima)" />
        </ParallaxLayer>

        {/* L2: ASYMMETRIC OBLIQUE DIAGONAL AVENUE vanishing toward LEFT THIRD (x=345, y=840 — Photo 3!) */}
        <ParallaxLayer depth={0.78}>
          <rect x={-260} y={840} width={1620} height={1240} fill="url(#m01_arena)" />
          {/* Oblique dusty avenue curving diagonally from lower-right to upper-left */}
          <polygon points="305,840 405,840 1240,1610 180,1610" fill="#8f867b" stroke={INK_V4} strokeWidth={6} />
          <polygon points="325,840 385,840 940,1610 420,1610" fill="#78726a" opacity={0.4} />

          {/* Far parked 90s Lima microbus/combi tiny along avenue (Photo 3 realism!) */}
          <g transform="translate(362, 920) scale(0.32)">
            <rect x={-64} y={-88} width={128} height={82} rx={12} fill="#e8e4dc" stroke={INK_V4} strokeWidth={7} />
            <rect x={-52} y={-74} width={104} height={34} rx={5} fill="#46586b" stroke={INK_V4} strokeWidth={5} />
            <rect x={-64} y={-34} width={128} height={14} fill="#365c8c" />
            <rect x={-52} y={-6} width={22} height={14} rx={4} fill="#211f1d" />
            <rect x={30} y={-6} width={22} height={14} rx={4} fill="#211f1d" />
          </g>

          {/* Left side staggered 3-story & 2-story unfinished brick houses (Photo 3 left staircase silhouette!) */}
          <BrickHouseVESV4 x={85} y={1020} w={175} h={220} sideW={44} sideDir={1} shuttered matPrefix="m01" accentColor="#6b655c" />
          <BrickHouseVESV4 x={-110} y={1285} w={280} h={450} sideW={78} sideDir={1} shuttered matPrefix="m01" accentColor="#8c6d4f" />
          {/* Exposed diagonal concrete exterior stair zig-zag on left house (Photo 3!) */}
          <path d="M 168 1190 L 236 1110 L 168 1030 L 236 950" fill="none" stroke="#363230" strokeWidth={8} strokeLinejoin="round" />

          {/* Right side staggered 1-story green corner shop + 2-story brick house (Photo 3 right!) */}
          <BrickHouseVESV4 x={475} y={985} w={175} h={185} sideW={44} sideDir={-1} stories={1} shuttered matPrefix="m01" accentColor="#365e4c" />
          <BrickHouseVESV4 x={635} y={1140} w={215} h={255} sideW={56} sideDir={-1} stories={2} shuttered matPrefix="m01" accentColor="#3f6e52" />
          <BrickHouseVESV4 x={805} y={1360} w={310} h={415} sideW={88} sideDir={-1} stories={2} shuttered matPrefix="m01" accentColor="#ebe6dc" />

          {/* Off-center Concrete Electric Poles & Swooping Aerial Cables (Photo 3!) */}
          <UtilityPoleVESV4 x={315} y={945} h={360} scale={0.54} />
          <UtilityPoleVESV4 x={568} y={1200} h={665} scale={0.96} />
          <g fill="none" stroke="#2c2927" strokeWidth={3.5} opacity={0.85}>
            <path d="M -220 500 Q 170 640 505 595" />
            <path d="M -220 538 Q 185 678 540 638" />
            <path d="M 505 595 Q 820 715 1280 540" />
            <path d="M 540 638 Q 845 752 1280 595" />
            <path d="M 315 765 Q 440 700 568 595" />
          </g>
        </ParallaxLayer>

        {/* L5: Sweeping Foreground Earth Embankment, Stones & Red Brick Rubble (Photo 3 foreground!) */}
        <ParallaxLayer depth={1.25}>
          <path d="M -260 1445 Q 190 1375 560 1515 T 1340 1545 L 1340 2080 L -260 2080 Z" fill="#b5946d" stroke={INK_V4} strokeWidth={8} />
          <path d="M -260 1630 Q 260 1550 740 1675 L 1340 1640 L 1340 2080 L -260 2080 Z" fill="#a3825c" opacity={0.55} />
          {/* Rubble pile of red bricks & gray stones in lower right */}
          <g transform="translate(745, 1590)">
            {[
              { x: 0, y: 0, r: -14 },
              { x: 54, y: -16, r: 9 },
              { x: 112, y: 12, r: -6 },
              { x: 28, y: 34, r: 18 },
              { x: 88, y: 38, r: -12 },
              { x: 148, y: 24, r: 11 },
              { x: -34, y: 38, r: -22 },
            ].map((br, i) => (
              <rect
                key={i}
                x={br.x}
                y={br.y}
                width={54}
                height={26}
                rx={3}
                fill={i % 3 === 0 ? '#a8563f' : i % 3 === 1 ? '#8f4632' : '#969188'}
                stroke={INK_V4}
                strokeWidth={5}
                transform={`rotate(${br.r} ${br.x + 27} ${br.y + 13})`}
              />
            ))}
          </g>
          {/* Wind-blown newspaper drifting across empty street */}
          <g transform={`translate(${paperX}, ${paperY}) rotate(${frame * 4.2})`}>
            <polygon points="-24,-14 26,-8 18,18 -20,14" fill="#ebe4d5" stroke={INK_V4} strokeWidth={4} />
            <line x1={-12} y1={-4} x2={12} y2={-2} stroke="#78726a" strokeWidth={3} />
          </g>
        </ParallaxLayer>

        {/* L6: Coastal Dust, Film Grain & Discreet Documentary Date Plaque */}
        <DocumentaryAtmosphereL6 frame={frame} mode="dust" windSpeed={1.6} />
        <DocPlaqueSVG
          title="14 DE FEBRERO DE 1992"
          subtitle="Villa El Salvador · Lima, Perú"
          x={78}
          y={205}
          startFrame={2}
          frameOverride={previewFrame}
        />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 05 / QA STILL #2 — VILLA EL SALVADOR EN LOS AÑOS SETENTA (ARENAL Y ESTERAS)
// =============================================================================
export const Scene05VES70s: React.FC<{ previewFrame?: number }> = ({ previewFrame }) => {
  const rawFrame = useCurrentFrame();
  const frame = previewFrame ?? rawFrame;
  const walkP = frame * 0.16;

  return (
    <Camera2D
      keys={[
        { f: 0, x: 485, y: 960, zoom: 1.04, rot: -0.3 },
        { f: 145, x: 595, y: 940, zoom: 1.24, rot: 0.3 },
      ]}
      vignette={0.26}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <MaterialDefsV2 prefix="m05" />

        {/* L0: Warm Diffuse Coastal Ochre Sky + Sandy Hills (Photo 1!) */}
        <ParallaxLayer depth={0.2}>
          <LimaCoastalSkyV2 mood="ves70s" idPrefix="m05" horizonY={830} />
        </ParallaxLayer>

        {/* L1: Sweeping Sand Slope Left & Vast Distant Settlement of Estera Huts */}
        <ParallaxLayer depth={0.5}>
          <path d="M -260 520 Q 115 710 435 885 L 1380 885 L 1380 2080 L -260 2080 Z" fill="url(#m05_arena)" stroke={INK_V4} strokeWidth={5} />
          {[460, 545, 630, 725, 815, 910, 995].map((hx, i) => (
            <g key={i} transform={`translate(${hx}, ${885 + (i % 3) * 14}) scale(${0.22 + (i % 2) * 0.05})`} opacity={0.74}>
              <EsteraHouseV4 x={0} y={0} matPrefix="m05" tentStyle={i % 2 === 0} />
            </g>
          ))}
          <rect x={-260} y={760} width={1620} height={190} fill="url(#m05_fogLima)" opacity={0.52} />
        </ParallaxLayer>

        {/* L2-L3: Midground Estera Homes & Families Building Together */}
        <ParallaxLayer depth={0.85}>
          <EsteraHouseV4 x={205} y={1205} scale={1.15} matPrefix="m05" tentStyle={true} />
          <EsteraHouseV4 x={910} y={1175} scale={1.06} flip={true} matPrefix="m05" />

          {/* Worker carrying rolled estera mat high on shoulder */}
          <RigV31
            role="trabajador"
            x={600 + frame * 0.65}
            y={1135}
            scale={0.56}
            view="profile"
            emotion="concentration"
            action="carryMat"
            walkPhase={walkP + 1.2}
            idPrefix="m05w1"
            seed={51}
          />

          {/* Father walking with child perched HIGH ABOVE shoulders (Photo 1 tribute — ZERO face overlap!) */}
          <g transform={`translate(${320 + frame * 0.45}, 1285)`}>
            {/* Child drawn behind father's head, perched high atop shoulders! */}
            <RigV31
              role="ninoComedor"
              x={2}
              y={-365}
              scale={0.58}
              behindFurniture={true}
              view="front"
              emotion="hope"
              action="sitQuiet"
              idPrefix="m05c1"
              seed={53}
            />
            <RigV31
              role="padreVES"
              x={0}
              y={0}
              scale={0.78}
              view="threeQuarter"
              emotion="hope"
              action="carryChild"
              walkPhase={walkP}
              idPrefix="m05p1"
              seed={52}
            />
          </g>
        </ParallaxLayer>

        {/* L4: HERO FOREGROUND — 12-YEAR-OLD MARÍA ELENA WALKING WITH HER MOTHER (CLEAN SPACING!) */}
        <ParallaxLayer depth={1.0}>
          <g transform="translate(165, 1515) rotate(-6)">
            <rect x={-110} y={-24} width={220} height={46} rx={16} fill="#bfa068" stroke={INK_V4} strokeWidth={7} />
            <line x1={-45} y1={-24} x2={-45} y2={22} stroke="#705128" strokeWidth={5} />
            <line x1={45} y1={-24} x2={45} y2={22} stroke="#705128" strokeWidth={5} />
          </g>

          <RigV31
            role="mariaElena"
            ageStage="teen"
            outfit="teenVES"
            x={555 - frame * 0.4}
            y={1530}
            scale={1.12}
            view="threeQuarter"
            emotion="hope"
            action="walkSlow"
            walkPhase={walkP + 0.5}
            lookX={-2}
            idPrefix="m05me"
            seed={54}
          />
          <RigV31
            role="dirigenteMayor"
            x={820 - frame * 0.35}
            y={1500}
            scale={1.04}
            flip={true}
            view="threeQuarter"
            emotion="maternal"
            action="walkSlow"
            walkPhase={walkP + 2.1}
            lookX={-2}
            idPrefix="m05mom"
            seed={55}
          />
        </ParallaxLayer>

        {/* L6: Warm Coastal Sand Dust + Discreet Documentary Plaque */}
        <DocumentaryAtmosphereL6 frame={frame} mode="dust" windSpeed={1.2} />
        <DocPlaqueSVG
          title="VILLA EL SALVADOR · AÑOS 70"
          subtitle="El arenal que las familias levantaron juntas"
          x={78}
          y={205}
          startFrame={2}
          frameOverride={previewFrame}
        />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 06 / QA STILL #4 — INTERIOR DEL COMEDOR POPULAR (HOMENAJE DIRECTO FOTO 2!)
// =============================================================================
export const Scene06ComedorPopular: React.FC<{ previewFrame?: number }> = ({ previewFrame }) => {
  const rawFrame = useCurrentFrame();
  const frame = previewFrame ?? rawFrame;

  return (
    <Camera2D
      keys={[
        { f: 0, x: 525, y: 970, zoom: 1.02, rot: -0.3 },
        { f: 110, x: 560, y: 930, zoom: 1.22, rot: 0.2 },
      ]}
      vignette={0.3}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <MaterialDefsV2 prefix="m06" />

        {/* L0-L1: Authentic Raw Cement Peruvian Comedor Wall, 4-Panel Window & Wooden Wall Shelf (Photo 2!) */}
        <ParallaxLayer depth={0.55}>
          <rect x={-260} y={-180} width={1620} height={1680} fill="url(#m06_cemento)" />
          <rect x={-260} y={-180} width={755} height={1680} fill="rgba(50,40,32,0.12)" />
          <line x1={495} y1={-180} x2={495} y2={1500} stroke="#6e655c" strokeWidth={8} />

          {/* 4-Panel Wooden Window pouring bright coastal daylight into kitchen (Photo 2!) */}
          <g transform="translate(175, 295)">
            <rect x={0} y={0} width={280} height={450} fill="#f7f4eb" stroke="#59402b" strokeWidth={18} />
            <line x1={140} y1={0} x2={140} y2={450} stroke="#59402b" strokeWidth={14} />
            <line x1={0} y1={225} x2={280} y2={225} stroke="#59402b" strokeWidth={14} />
            <rect x={-10} y={-10} width={300} height={470} fill="none" stroke={INK_V4} strokeWidth={7} />
          </g>

          {/* Rustic Wooden Shelf on Right Wall with Hanging Ladle, Bowls & Sacks (Photo 2!) */}
          <g transform="translate(745, 390)">
            <rect x={0} y={0} width={360} height={24} fill="url(#m06_madera)" stroke={INK_V4} strokeWidth={7} />
            <rect x={0} y={175} width={360} height={24} fill="url(#m06_madera)" stroke={INK_V4} strokeWidth={7} />
            <path d="M 42 24 L 42 128 Q 42 152 68 152 Q 86 152 86 130" fill="none" stroke="#858b94" strokeWidth={8} strokeLinecap="round" />
            <ellipse cx={168} cy={-14} rx={48} ry={18} fill="#d9cfc0" stroke={INK_V4} strokeWidth={6} />
            <rect x={238} y={-58} width={68} height={58} rx={6} fill="#c9ad7d" stroke={INK_V4} strokeWidth={6} />
          </g>

          {/* Community floor */}
          <rect x={-260} y={1420} width={1620} height={680} fill="#786b5e" stroke={INK_V4} strokeWidth={7} />
        </ParallaxLayer>

        {/* L2-L4: MARÍA ELENA (TRUE PROFILE!) CLEARLY VISIBLE ABOVE STEAMING POT + SURGE STOVE + STANDING ANDEAN MOTHER! */}
        <ParallaxLayer depth={0.95}>
          {/* María Elena (young 25y) IN TRUE SIDE PROFILE standing tall behind stove stirring steaming pot! */}
          <RigV31
            role="mariaElena"
            ageStage="young"
            outfit="comedor"
            x={585}
            y={1445}
            scale={1.24}
            flip={true}
            view="profile"
            emotion="concentration"
            action="stirPot"
            lookX={-2}
            lookY={3}
            idPrefix="m06me"
            seed={61}
          />

          {/* Iconic "Surge" Industrial Stove & Two Steaming Sooty Community Pots (Photo 2!) */}
          <SurgeStovePotV4 x={445} y={1500} scale={1.06} matPrefix="m06" />
          <CookingSteamV4 x={468} y={1105} frame={frame} scale={1.0} />
          <CookingSteamV4 x={310} y={1155} frame={frame + 40} scale={0.82} />

          {/* Burlap food sacks & washbowl of vegetables on right */}
          <FoodSackV4 x={985} y={1515} scale={0.88} label="AVENA" />
          <g transform="translate(650, 1495)">
            <ellipse cx={0} cy={-44} rx={96} ry={24} fill="#efe3c0" stroke={INK_V4} strokeWidth={6} />
            <path d="M -96 -44 C -88 30 88 30 96 -44 Z" fill="#4f4842" stroke={INK_V4} strokeWidth={8} />
          </g>

          {/* Andean Mother STANDING (prepFood -> FULL LEGS & LLICLLA!) sorting vegetables on Right (Photo 2!) */}
          <RigV31
            role="madreAndina"
            x={835}
            y={1545}
            scale={1.18}
            flip={true}
            view="threeQuarter"
            emotion="solidarity"
            action="prepFood"
            lookX={-2}
            lookY={2}
            idPrefix="m06ma"
            seed={62}
          />
        </ParallaxLayer>

        {/* L5: FOREGROUND OVER-THE-SHOULDER PARTNER SEEN FROM BEHIND (Photo 2 left! Cleanly framed on left!) */}
        <ParallaxLayer depth={1.25}>
          <RigV31
            role="vecinaTejida"
            x={135}
            y={1620}
            scale={1.36}
            view="back"
            emotion="solidarity"
            action="prepFood"
            idPrefix="m06bk"
            seed={63}
          />
        </ParallaxLayer>

        {/* L6: Strong Directional Daylight Beam pouring diagonally from 4-panel window + Steam & Grain */}
        <polygon points="175,295 455,295 960,1520 260,1520" fill="url(#m06_windowShaft)" opacity={0.44} />
        <DocumentaryAtmosphereL6 frame={frame} mode="steam" windSpeed={0.6} />
        <DocPlaqueSVG
          title="COMEDORES POPULARES"
          subtitle="Organización comunitaria · Villa El Salvador"
          x={78}
          y={165}
          startFrame={4}
          frameOverride={previewFrame}
        />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 11 / QA STILL #5 — LA MARCHA POR LA PAZ (HOMENAJE DIRECTO FOTO 4!)
// =============================================================================
export const Scene11MarchaPaz: React.FC<{ previewFrame?: number }> = ({ previewFrame }) => {
  const rawFrame = useCurrentFrame();
  const frame = previewFrame ?? rawFrame;
  const walkP = frame * 0.2;

  return (
    <Camera2D
      keys={[
        { f: 0, x: 520, y: 970, zoom: 1.04, rot: -0.4 },
        { f: 110, x: 550, y: 925, zoom: 1.24, rot: 0.3 },
      ]}
      vignette={0.26}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <MaterialDefsV2 prefix="m11" />

        {/* L0: Hopeful Luminous Lima Coastal Sky */}
        <ParallaxLayer depth={0.2}>
          <LimaCoastalSkyV2 mood="marchHope" idPrefix="m11" horizonY={840} />
        </ParallaxLayer>

        {/* L1-L2: Villa El Salvador Street Architecture + Overhead Cables + White Community Banner */}
        <ParallaxLayer depth={0.62}>
          <rect x={-260} y={840} width={1620} height={1220} fill="#9c9388" />
          <BrickHouseVESV4 x={-85} y={1100} w={250} h={320} sideW={60} sideDir={1} matPrefix="m11" accentColor="#546b5c" />
          <BrickHouseVESV4 x={845} y={1080} w={265} h={330} sideW={65} sideDir={-1} matPrefix="m11" accentColor="#8c6a4a" />
          <UtilityPoleVESV4 x={935} y={1140} h={620} scale={0.86} />

          {/* Wide Crisp White Fabric Community Banner stretched behind marchers — ZERO text overflow! */}
          <g transform={`translate(455, ${665 + Math.sin(frame * 0.1) * 5}) rotate(-2.5)`}>
            <line x1={-285} y1={-40} x2={-285} y2={300} stroke="#63462a" strokeWidth={9} />
            <line x1={285} y1={-40} x2={285} y2={300} stroke="#63462a" strokeWidth={9} />
            <path d="M -285 -30 Q 0 -16 285 -34 L 285 96 Q 0 112 -285 92 Z" fill="#faf8f2" stroke={INK_V4} strokeWidth={7} />
            <text x={0} y={46} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={36} letterSpacing={2.5} fill="#262930">
              MARCHA POR LA PAZ
            </text>
          </g>
        </ParallaxLayer>

        {/* L3: CROWD ENGINE V1 — Dense Multi-Row Marching Column with Fluttering White Peace Flags! */}
        <ParallaxLayer depth={0.85}>
          <MarchCrowdV4 frame={frame} seedBase={411} />
        </ParallaxLayer>

        {/* L4: HERO ASYMMETRICAL COMPOSITION — MARÍA ELENA (RAISED RIGHT FIST + MEGAPHONE, PHOTO 4!) */}
        <ParallaxLayer depth={1.0}>
          <RigV31
            role="dirigenteMayor"
            x={875}
            y={1525}
            scale={1.18}
            flip={true}
            view="threeQuarter"
            emotion="firmness"
            action="holdFlag"
            walkPhase={walkP + 1.1}
            lookX={-2}
            idPrefix="m11dm"
            seed={119}
          />
          <RigV31
            role="madreAndina"
            x={165}
            y={1540}
            scale={1.16}
            view="threeQuarter"
            emotion="determination"
            action="holdFlag"
            walkPhase={walkP + 2.3}
            lookX={2}
            idPrefix="m11ma"
            seed={112}
          />

          {/* HERO: MARÍA ELENA MOYANO (Iconic Photo 4 Striped Shirt + High Raised Right Fist + Megaphone!) */}
          <RigV31
            role="mariaElena"
            ageStage="adult"
            outfit="marchStripes"
            x={495}
            y={1575}
            scale={1.34}
            view="threeQuarter"
            emotion="determination"
            action="megaphoneFist"
            lookX={2}
            lookY={-2}
            idPrefix="m11me"
            seed={113}
          />
        </ParallaxLayer>

        {/* L6: Warm Sunlit Coastal Dust & Discreet Plaque */}
        <DocumentaryAtmosphereL6 frame={frame} mode="dust" windSpeed={1.3} />
        <DocPlaqueSVG
          title="MARCHA POR LA PAZ"
          subtitle="Villa El Salvador · 14 de febrero de 1992"
          x={78}
          y={175}
          startFrame={4}
          frameOverride={previewFrame}
        />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 17 / QA STILL #6 — EL DUELO COLECTIVO: FUNERAL MULTITUDINARIO (FOTO 5!)
// =============================================================================
export const Scene17Funeral: React.FC<{ previewFrame?: number }> = ({ previewFrame }) => {
  const rawFrame = useCurrentFrame();
  const frame = previewFrame ?? rawFrame;
  const coffinDrift = interpolate(frame, [0, 120], [-22, 22], { extrapolateRight: 'clamp' });

  return (
    <Camera2D
      keys={[
        { f: 0, x: 540, y: 920, zoom: 1.02, rot: -0.2 },
        { f: 110, x: 540, y: 1005, zoom: 1.18, rot: 0.2 },
      ]}
      vignette={0.38}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <MaterialDefsV2 prefix="m17" />

        {/* L0: Solemn Overcast Gray Lima Coastal Sky */}
        <ParallaxLayer depth={0.2}>
          <LimaCoastalSkyV2 mood="funeralGray" idPrefix="m17" horizonY={720} showHills={false} />
        </ParallaxLayer>

        {/* L1: High-Angle Distant Villa El Salvador Avenue Buildings (Photo 5 upper skyline!) */}
        <ParallaxLayer depth={0.48}>
          <rect x={-260} y={690} width={1620} height={1380} fill="#7d7a74" />
          <BrickHouseVESV4 x={-45} y={770} w={260} h={215} sideW={48} sideDir={1} matPrefix="m17" accentColor="#b5b0a6" />
          <BrickHouseVESV4 x={235} y={760} w={300} h={255} sideW={56} sideDir={1} matPrefix="m17" accentColor="#d6d2c9" />
          <BrickHouseVESV4 x={575} y={768} w={250} h={195} sideW={48} sideDir={-1} matPrefix="m17" accentColor="#8c7a6b" />
          <BrickHouseVESV4 x={845} y={775} w={265} h={220} sideW={52} sideDir={-1} matPrefix="m17" accentColor="#a89e92" />
          {/* Iconic 1992 Avenue Traffic Signal Post (Photo 5!) */}
          <g transform="translate(805, 920)">
            <rect x={-11} y={-520} width={22} height={520} fill="#8a8c91" stroke={INK_V4} strokeWidth={6} />
            <rect x={-52} y={-490} width={104} height={95} rx={8} fill="#6b6e73" stroke={INK_V4} strokeWidth={6} />
            <circle cx={-26} cy={-462} r={10} fill="#3d3f42" />
            <circle cx={-26} cy={-432} r={10} fill="#3d3f42" />
            <circle cx={26} cy={-462} r={10} fill="#3d3f42" />
            <circle cx={26} cy={-432} r={10} fill="#3d3f42" />
          </g>
        </ParallaxLayer>

        {/* L2-L4: DENSE WALL-TO-WALL SEA OF MOURNERS + DIAGONAL WHITE COFFIN (PHOTO 5!) */}
        <ParallaxLayer depth={0.95}>
          <FuneralCrowdV4 frame={frame} />

          {/* Diagonal White Coffin carried shoulder-high by neighbors */}
          <g transform={`translate(${505 + coffinDrift}, 1195) rotate(-14)`}>
            {[-95, -25, 45, 110].map((bx, i) => (
              <g key={i} transform={`translate(${bx}, 68)`}>
                <ellipse cx={0} cy={22} rx={36} ry={26} fill={i % 2 === 0 ? '#edeae4' : '#3a3e47'} stroke={INK_V4} strokeWidth={6} />
                <circle cx={0} cy={-8} r={24} fill="#b8825d" stroke={INK_V4} strokeWidth={6} />
                <path d="M -24 -12 C -24 -36 24 -36 24 -12 Z" fill="#1f1b1a" />
              </g>
            ))}
            <polygon points="-155,-42 145,-56 175,-8 -125,10" fill="#fbfaf7" stroke={INK_V4} strokeWidth={8} strokeLinejoin="round" />
            <polygon points="-155,-42 -125,10 -125,52 -155,4" fill="#d9d6cf" stroke={INK_V4} strokeWidth={7} strokeLinejoin="round" />
            <polygon points="-125,10 175,-8 175,36 -125,52" fill="#e8e5de" stroke={INK_V4} strokeWidth={8} strokeLinejoin="round" />
            <line x1={-60} y1={32} x2={-15} y2={29} stroke="#9ea4ad" strokeWidth={6} strokeLinecap="round" />
            <line x1={55} y1={25} x2={100} y2={22} stroke="#9ea4ad" strokeWidth={6} strokeLinecap="round" />
            <g transform="translate(8, -22)">
              <circle cx={-16} cy={0} r={12} fill="#fffdf7" stroke={INK_V4} strokeWidth={4} />
              <circle cx={6} cy={-6} r={13} fill="#f2d680" stroke={INK_V4} strokeWidth={4} />
              <circle cx={24} cy={4} r={11} fill="#fffdf7" stroke={INK_V4} strokeWidth={4} />
            </g>
          </g>

          {/* Rich Floral Tribute Wreath carried in foreground right */}
          <g transform="translate(765, 1485) rotate(-18)">
            <ellipse cx={0} cy={0} rx={104} ry={62} fill="#2e5233" stroke={INK_V4} strokeWidth={7} />
            <ellipse cx={0} cy={0} rx={84} ry={46} fill="#3f6e44" />
            {[-56, -28, 6, 44, -40, 22, -4, 58, -14].map((fx, i) => (
              <circle
                key={i}
                cx={fx}
                cy={i < 4 ? -20 + (i % 2) * 12 : 16 - (i % 3) * 10}
                r={13}
                fill={i % 3 === 0 ? '#faf8f2' : i % 3 === 1 ? '#f2d680' : '#d97a72'}
                stroke={INK_V4}
                strokeWidth={3.5}
              />
            ))}
          </g>
        </ParallaxLayer>

        {/* L6: Soft Solemn Coastal Mist + Grain + Verified Documentary Date Plaque */}
        <DocumentaryAtmosphereL6 frame={frame} mode="mist" windSpeed={0.6} />
        <DocPlaqueSVG
          title="17 DE FEBRERO DE 1992"
          subtitle="Villa El Salvador · Multitud en despedida"
          x={78}
          y={175}
          startFrame={4}
          frameOverride={previewFrame}
        />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 18 / QA STILL #7 — CIERRE CONMEMORATIVO: MARÍA ELENA MOYANO · MADRE CORAJE
// =============================================================================
export const Scene18MadreCoraje: React.FC<{ previewFrame?: number }> = ({ previewFrame }) => {
  const rawFrame = useCurrentFrame();
  const frame = previewFrame ?? rawFrame;
  const titleOp = previewFrame !== undefined ? 1 : interpolate(frame, [4, 24], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const glowScale = 0.96 + 0.04 * Math.sin(frame * 0.06);

  return (
    <Camera2D
      keys={[
        { f: 0, x: 540, y: 970, zoom: 1.02, rot: -0.2 },
        { f: 165, x: 540, y: 940, zoom: 1.12, rot: 0.1 },
      ]}
      vignette={0.42}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <MaterialDefsV2 prefix="m18" />

        {/* L0: Deep Warm Terracotta & Golden Dusk Backdrop */}
        <ParallaxLayer depth={0.2}>
          <LimaCoastalSkyV2 mood="memorialGold" idPrefix="m18" horizonY={1180} />
          <circle cx={540} cy={780} r={540 * glowScale} fill="url(#m18_memorialGlow)" />
        </ParallaxLayer>

        {/* L1-L2: Integrated Memory Silhouette behind María Elena (VES Skyline + Comedor Pot + White Peace Flags!) */}
        <ParallaxLayer depth={0.55}>
          <g fill="#422a1f" opacity={0.62} stroke="#2b1b14" strokeWidth={4}>
            <rect x={-40} y={1020} width={160} height={260} />
            <rect x={125} y={1060} width={140} height={220} />
            <rect x={815} y={1040} width={150} height={240} />
            <rect x={965} y={1010} width={160} height={270} />
          </g>
          {/* Warm translucent memory vignettes on flanks: White Peace Flags */}
          {[
            { x: 145, y: 935, dir: 1 },
            { x: 935, y: 935, dir: -1 },
          ].map((fl, i) => {
            const wv = Math.sin(frame * 0.1 + i * 2) * 12;
            return (
              <g key={i} transform={`translate(${fl.x}, ${fl.y}) scale(${fl.dir}, 1)`} opacity={0.78}>
                <line x1={0} y1={160} x2={4} y2={-165} stroke="#785334" strokeWidth={8} />
                <path
                  d={`M 4 -162 Q 72 ${-176 + wv} 142 ${-156 - wv * 0.6} L 138 ${-76 - wv * 0.6} Q 70 ${-92 + wv} 4 -82 Z`}
                  fill="#faf4e6"
                  stroke="#5e442f"
                  strokeWidth={5}
                />
              </g>
            );
          })}
          <path d="M -220 1245 Q 540 1165 1300 1245 L 1300 2080 L -220 2080 Z" fill="#241915" stroke="#593c28" strokeWidth={6} />
        </ParallaxLayer>

        {/* L3-L4: DIGNIFIED WARM COMMEMORATIVE PORTRAIT OF MARÍA ELENA MOYANO (action="portrait" -> calm shoulders!) */}
        <ParallaxLayer depth={0.95}>
          <path
            d="M 270 1185 L 270 675 A 270 270 0 0 1 810 675 L 810 1185 Z"
            fill="rgba(245, 214, 150, 0.14)"
            stroke="#e6be6c"
            strokeWidth={6}
          />
          <defs>
            <clipPath id="m18_archClip">
              <path d="M 276 1185 L 276 675 A 264 264 0 0 1 804 675 L 804 1185 Z" />
            </clipPath>
          </defs>
          <g clipPath="url(#m18_archClip)">
            <RigV31
              role="mariaElena"
              ageStage="adult"
              outfit="marchStripes"
              x={540}
              y={1360}
              scale={1.82}
              view="threeQuarter"
              emotion="hope"
              action="portrait"
              behindFurniture={true}
              lookX={1}
              lookY={-1}
              idPrefix="m18me"
              seed={181}
            />
          </g>
          <line x1={240} y1={1185} x2={840} y2={1185} stroke="#e6be6c" strokeWidth={6} strokeLinecap="round" />
        </ParallaxLayer>

        {/* L6: AUTHORITATIVE MEMORIAL TYPOGRAPHY & VERIFIED SOURCES CARD */}
        <g opacity={titleOp}>
          <text
            x={540}
            y={1285}
            textAnchor="middle"
            fontFamily="Georgia, serif"
            fontWeight={900}
            fontSize={52}
            letterSpacing={3}
            fill="#faf6ee"
          >
            MARÍA ELENA MOYANO
          </text>
          <text
            x={540}
            y={1352}
            textAnchor="middle"
            fontFamily="Georgia, serif"
            fontWeight={700}
            fontSize={40}
            letterSpacing={6}
            fill="#e6be6c"
          >
            1958 — 1992
          </text>
          <line x1={380} y1={1382} x2={700} y2={1382} stroke="#d9a84e" strokeWidth={4} />
          <text
            x={540}
            y={1445}
            textAnchor="middle"
            fontFamily="Georgia, serif"
            fontWeight={900}
            fontSize={50}
            letterSpacing={8}
            fill="#f5d58c"
          >
            MADRE CORAJE
          </text>

          {/* Verified Documentary Sources & Credits Card (Section 14!) */}
          <rect x={125} y={1685} width={830} height={116} rx={12} fill="rgba(16,12,10,0.72)" stroke="rgba(230,190,108,0.35)" strokeWidth={2.5} />
          <text x={540} y={1730} textAnchor="middle" fontFamily='"Segoe UI", Arial, sans-serif' fontWeight={700} fontSize={22} fill="#e6be6c">
            FUENTES HISTÓRICAS Y DOCUMENTACIÓN
          </text>
          <text x={540} y={1768} textAnchor="middle" fontFamily='"Segoe UI", Arial, sans-serif' fontWeight={500} fontSize={21} fill="#e8e2d8">
            CVR · LUM · Ministerio de Cultura del Perú · CMP Flora Tristán
          </text>
        </g>

        <DocumentaryAtmosphereL6 frame={frame} mode="memorial" windSpeed={0.5} />
      </svg>
    </Camera2D>
  );
};
