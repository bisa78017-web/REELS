import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Camera2D, ParallaxLayer } from '../../components/Camera2D';
import { DocPlaqueSVG } from '../../v4/DocumentarySubtitles';
import {
  AnatomicalChartV5,
  Carriage1880V5,
  HaussmannBuildingV5,
  HollowSilhouetteMetaphorV5,
  OilLamp1880V5,
  ParisGasLampV5,
  UntouchedMealV5,
} from '../../v5/EnvironmentV5';
import { INK_V5, MaterialDefsV5, ParisAtmosphereL6 } from '../../v5/MaterialsV5';
import { RigV5 } from '../../v5/RigV5';

const W = 1080;
const H = 1920;

// =============================================================================
// ESCENA 01 / STILL QA #1 — HOOK: MADEMOISELLE X ("NO TENGO CEREBRO...")
// Frames 0..328 (dur = 328)
// Asymmetrical 1880 consultation room, eerie serenity, fading anatomical overlays!
// =============================================================================
export const Scene01CotardHook: React.FC<{ previewFrame?: number }> = ({ previewFrame }) => {
  const rawFrame = useCurrentFrame();
  const frame = previewFrame ?? rawFrame;
  // Organs sequentially extinguish on exact words: cerebro(28), nervios(68), pecho(98), estómago(130), intestinos(150)
  const brainOp = interpolate(frame, [10, 48], [0.85, 0.12], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const chestOp = interpolate(frame, [72, 112], [0.85, 0.1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const stomOp = interpolate(frame, [118, 158], [0.85, 0.08], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <Camera2D
      keys={[
        { f: 0, x: 520, y: 955, zoom: 1.04, rot: -0.3 },
        { f: 165, x: 500, y: 920, zoom: 1.22, rot: 0.2 },
        { f: 328, x: 470, y: 895, zoom: 1.38, rot: -0.2 },
      ]}
      vignette={0.44}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <MaterialDefsV5 prefix="c1" />

        {/* L0-L1: 1880 French Clinical Consultation Room — Sage Damask Wall, Walnut Wainscot & Tall Window */}
        <ParallaxLayer depth={0.55}>
          <rect x={-260} y={-200} width={1620} height={1540} fill="url(#c1_studyWall)" />
          <rect x={-260} y={1140} width={1620} height={960} fill="url(#c1_walnut)" stroke={INK_V5} strokeWidth={8} />
          {/* Tall Parisian Arched Consultation Window on Far Left pouring soft blue-ivory light */}
          <g transform="translate(-45, 210)">
            <rect x={0} y={0} width={280} height={820} fill="#c4d1db" stroke="#36251b" strokeWidth={18} />
            <line x1={140} y1={0} x2={140} y2={820} stroke="#36251b" strokeWidth={12} />
            {[265, 535].map((wy, i) => (
              <line key={i} x1={0} y1={wy} x2={280} y2={wy} stroke="#36251b" strokeWidth={12} />
            ))}
          </g>
          {/* Vintage Framed Neurological Etchings on Wall */}
          <AnatomicalChartV5 x={685} y={285} w={235} h={305} variant="brain" />
          {/* Dark Walnut Medical Bookcase Edge on Right */}
          <rect x={950} y={240} width={220} height={920} fill="#362419" stroke={INK_V5} strokeWidth={8} />
        </ParallaxLayer>

        {/* L2: Soft Diagonal Parisian Window Light Beam */}
        <polygon points="-45,210 235,210 880,1560 120,1560" fill="url(#c1_windowLight)" opacity={0.44} />

        {/* L3-L4: MADEMOISELLE X (LEFT THIRD) SEATED IN DISTURBINGLY SERENE CALM + EXTINGUISHING ANATOMICAL PANEL (RIGHT)! */}
        <ParallaxLayer depth={1.0}>
          {/* High-back Victorian Tufted Chair behind her */}
          <path d="M 245 965 Q 375 885 505 965 L 495 1440 L 255 1440 Z" fill="#422a2e" stroke={INK_V5} strokeWidth={8} />

          <RigV5
            role="mademoiselleX"
            x={375}
            y={1355}
            scale={1.42}
            view="threeQuarter"
            emotion="eerieSerenity"
            action="sitCalmHandsLap"
            behindFurniture={true}
            lookX={2}
            lookY={0}
            idPrefix="c1mx"
            seed={11}
          />

          {/* Subtle Foreground Edge of Consultation Desk */}
          <rect x={-260} y={1360} width={1620} height={740} fill="#291d16" stroke={INK_V5} strokeWidth={9} />
          <rect x={-260} y={1335} width={1620} height={42} fill="#4a3324" stroke={INK_V5} strokeWidth={8} />

          {/* TRANSLUCENT CONCEPTUAL CLINICAL OVERLAY ON RIGHT THIRD: Organs Gently Extinguishing! (ZERO gore!) */}
          <g transform="translate(805, 965)">
            <rect x={-165} y={-325} width={330} height={635} rx={16} fill="rgba(16, 22, 32, 0.72)" stroke="rgba(210, 200, 178, 0.42)" strokeWidth={3.5} />
            {/* Minimalist Human Chalk Outline */}
            <ellipse cx={0} cy={-215} rx={52} ry={58} fill="none" stroke="rgba(220,230,240,0.45)" strokeWidth={3.5} />
            <path d="M -78 -135 L 78 -135 L 68 180 L -68 180 Z" fill="none" stroke="rgba(220,230,240,0.38)" strokeWidth={3.5} strokeDasharray="8 6" />
            {/* 1. Brain symbol dimming out */}
            <g opacity={brainOp}>
              <path d="M -28 -220 C -34 -248 -4 -260 16 -248 C 34 -240 34 -208 14 -198 C -8 -192 -28 -200 -28 -220 Z" fill="rgba(201,166,107,0.34)" stroke="#e6d6b5" strokeWidth={3.5} />
            </g>
            {/* 2. Chest / Nerves dimming out */}
            <g opacity={chestOp} stroke="#c9d9e8" strokeWidth={3.5} fill="none">
              <line x1={0} y1={-152} x2={0} y2={20} />
              <path d="M -42 -96 Q 0 -74 42 -96 M -46 -62 Q 0 -40 46 -62 M -40 -28 Q 0 -8 40 -28" />
            </g>
            {/* 3. Stomach / Intestines dimming out */}
            <g opacity={stomOp} stroke="#d6b482" strokeWidth={3.5} fill="none">
              <path d="M -18 28 C 28 24 38 78 6 92 C -26 98 -32 58 -18 28 Z" />
              <path d="M -36 116 Q 0 104 36 118 Q 0 138 -36 144 Q 0 162 34 156" />
            </g>
            <text x={0} y={266} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={23} fill="#d9cfb8" opacity={0.85}>
              «Vacío absoluto»
            </text>
          </g>
        </ParallaxLayer>

        <ParisAtmosphereL6 frame={frame} mode="clinical" />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 02 / STILL QA #2 — PARÍS, 1880 (HAUSSMANN, ADOQUINES, CARRUAJE, FAROLES)
// Frames 328..404 (dur = 76)
// =============================================================================
export const Scene02Paris1880: React.FC<{ previewFrame?: number }> = ({ previewFrame }) => {
  const rawFrame = useCurrentFrame();
  const frame = previewFrame ?? rawFrame;
  const carriageX = interpolate(frame, [0, 76], [280, 560], { extrapolateRight: 'clamp' });

  return (
    <Camera2D
      keys={[
        { f: 0, x: 495, y: 960, zoom: 1.04, rot: -0.3 },
        { f: 76, x: 570, y: 935, zoom: 1.24, rot: 0.3 },
      ]}
      vignette={0.38}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <MaterialDefsV5 prefix="c2" />
        <defs>
          <linearGradient id="c2_sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5d6e80" />
            <stop offset="58%" stopColor="#8fa0b0" />
            <stop offset="100%" stopColor="#c7cfd6" />
          </linearGradient>
        </defs>

        {/* L0: Muted Blue-Gray 1880 Parisian Morning Sky & Soft Fog */}
        <ParallaxLayer depth={0.2}>
          <rect x={-260} y={-200} width={1620} height={1180} fill="url(#c2_sky)" />
          <path d="M -220 340 Q 120 275 480 315 Q 840 270 1320 335 L 1320 420 L -220 420 Z" fill="#dbe3ea" opacity={0.42} />
        </ParallaxLayer>

        {/* L1: Distant Parisian Haussmann Boulevards & Mansard Roofs in Fog */}
        <ParallaxLayer depth={0.48}>
          <g opacity={0.62}>
            <HaussmannBuildingV5 x={245} y={1030} w={215} h={430} sideW={48} sideDir={1} matPrefix="c2" />
            <HaussmannBuildingV5 x={565} y={1020} w={230} h={450} sideW={50} sideDir={-1} matPrefix="c2" />
          </g>
          <rect x={-260} y={760} width={1620} height={340} fill="url(#c2_parisFog)" />
        </ParallaxLayer>

        {/* L2: Oblique Wet Cobblestone Avenue + Near Haussmann Facades + Glowing Gas Streetlamps */}
        <ParallaxLayer depth={0.82}>
          <rect x={-260} y={1020} width={1620} height={1060} fill="url(#c2_cobble)" stroke={INK_V5} strokeWidth={6} />
          {/* Wet cobblestone amber lamp reflections */}
          <ellipse cx={265} cy={1460} rx={125} ry={24} fill="rgba(247,214,140,0.2)" />
          <ellipse cx={845} cy={1495} rx={135} ry={26} fill="rgba(247,214,140,0.22)" />

          {/* Staggered Haussmann Limestone Buildings framing oblique street (vanishing off-center left!) */}
          <HaussmannBuildingV5 x={-125} y={1330} w={330} h={790} sideW={84} sideDir={1} matPrefix="c2" />
          <HaussmannBuildingV5 x={810} y={1360} w={345} h={820} sideW={88} sideDir={-1} matPrefix="c2" />

          {/* Period 1880s Parisian Gas Streetlamps */}
          <ParisGasLampV5 x={275} y={1365} scale={0.92} />
          <ParisGasLampV5 x={835} y={1395} scale={0.96} />
        </ParallaxLayer>

        {/* L3-L4: Horse-Drawn Fiacre Carriage & 1880s Passersby in Period Attire */}
        <ParallaxLayer depth={1.0}>
          <Carriage1880V5 x={carriageX} y={1345} scale={0.94} />
          <RigV5 role="parisianGentleman" x={190 + frame * 0.6} y={1555} scale={0.88} view="threeQuarter" emotion="solemn" action="walkParis" walkPhase={frame * 0.16} idPrefix="c2g" seed={29} />
          <RigV5 role="parisianLady" x={895 - frame * 0.55} y={1565} scale={0.88} flip={true} view="profile" emotion="solemn" action="walkParis" walkPhase={frame * 0.16 + 1.4} idPrefix="c2l" seed={22} />
        </ParallaxLayer>

        <ParisAtmosphereL6 frame={frame} mode="parisFog" />
        <DocPlaqueSVG title="PARÍS · 1880" subtitle="Clínica neurológica · Siglo XIX" x={78} y={185} startFrame={2} frameOverride={previewFrame} />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 03 / STILL QA #3 — CONSULTA CON EL NEURÓLOGO JULES COTARD
// Frames 404..560 (dur = 156)
// Over-the-shoulder / oblique medical dialogue: Cotard observing with notebook & oil lamp!
// =============================================================================
export const Scene03JulesCotard: React.FC<{ previewFrame?: number }> = ({ previewFrame }) => {
  const rawFrame = useCurrentFrame();
  const frame = previewFrame ?? rawFrame;

  return (
    <Camera2D
      keys={[
        { f: 0, x: 545, y: 960, zoom: 1.03, rot: -0.3 },
        { f: 156, x: 495, y: 925, zoom: 1.26, rot: 0.2 },
      ]}
      vignette={0.42}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <MaterialDefsV5 prefix="c3" />

        {/* L0-L1: Late 19th-Century Neurological Consultation Office */}
        <ParallaxLayer depth={0.55}>
          <rect x={-260} y={-200} width={1620} height={1540} fill="url(#c3_studyWall)" />
          <rect x={-260} y={1100} width={1620} height={1000} fill="url(#c3_walnut)" stroke={INK_V5} strokeWidth={8} />
          {/* Packed 19th-Century Medical Bookshelf on Left */}
          <g transform="translate(28, 250)">
            <rect x={0} y={0} width={360} height={830} rx={6} fill="#362419" stroke={INK_V5} strokeWidth={8} />
            {[0, 1, 2, 3].map((r) => (
              <g key={r} transform={`translate(18, ${24 + r * 196})`}>
                <rect x={0} y={0} width={324} height={172} fill="#241710" />
                {Array.from({ length: 8 }).map((__, b) => (
                  <rect
                    key={b}
                    x={8 + b * 39}
                    y={24 + ((r * 5 + b * 3) % 28)}
                    width={32}
                    height={146 - ((r * 5 + b * 3) % 28)}
                    rx={2}
                    fill={['#5c2b2b', '#2b3d52', '#3a5243', '#6b5336', '#4a3d4f'][(r * 3 + b) % 5]}
                    stroke={INK_V5}
                    strokeWidth={3.5}
                  />
                ))}
                <rect x={-6} y={172} width={336} height={16} fill="#523726" stroke={INK_V5} strokeWidth={4} />
              </g>
            ))}
          </g>
          {/* Vintage Framed Neurological & Torso Charts */}
          <AnatomicalChartV5 x={430} y={295} w={215} h={275} variant="brain" />
          <AnatomicalChartV5 x={675} y={325} w={215} h={275} variant="torso" />
        </ParallaxLayer>

        {/* L3-L4: DR. JULES COTARD SEATED BEHIND WALNUT DESK OBSERVING MADEMOISELLE X */}
        <ParallaxLayer depth={0.95}>
          <RigV5
            role="cotard"
            x={375}
            y={1285}
            scale={1.34}
            view="threeQuarter"
            emotion={frame < 85 ? 'clinicalObserve' : 'perplexed'}
            action="holdNotebook"
            behindFurniture={true}
            lookX={3}
            lookY={0}
            idPrefix="c3c"
            seed={31}
          />

          {/* Heavy French Walnut Consultation Desk + Oil Lamp + Papers */}
          <g transform="translate(540, 1275)">
            <rect x={-560} y={24} width={1120} height={600} fill="#362318" stroke={INK_V5} strokeWidth={9} />
            <rect x={-600} y={-20} width={1200} height={52} rx={6} fill="#523725" stroke={INK_V5} strokeWidth={8} />
            <OilLamp1880V5 x={-385} y={-14} scale={1.14} matPrefix="c3" />
            {/* Handwritten clinical case sheets */}
            <rect x={-95} y={-34} width={220} height={42} rx={3} fill="#ebe2ce" stroke={INK_V5} strokeWidth={4.5} transform="rotate(-4 10 -12)" />
          </g>
        </ParallaxLayer>

        {/* L5: FOREGROUND RIGHT OVER-THE-SHOULDER PROFILE OF MADEMOISELLE X (full skirt anchored cleanly below frame!) */}
        <ParallaxLayer depth={1.26}>
          <RigV5
            role="mademoiselleX"
            x={855}
            y={1840}
            scale={1.48}
            flip={true}
            view="profile"
            emotion="eerieSerenity"
            action="standSerene"
            behindFurniture={false}
            lookX={-3}
            idPrefix="c3mx"
            seed={32}
          />
        </ParallaxLayer>

        <ParisAtmosphereL6 frame={frame} mode="studyWarm" />
        <DocPlaqueSVG title="DR. JULES COTARD" subtitle="París · Caso Mademoiselle X (1880)" x={78} y={175} startFrame={4} frameOverride={previewFrame} />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 04 / STILL QA #4 — METÁFORA CONCEPTUAL: "SOLO PIEL Y HUESOS" (CERO GORE!)
// Frames 560..664 (dur = 104)
// =============================================================================
export const Scene04PielYHuesos: React.FC<{ previewFrame?: number }> = ({ previewFrame }) => {
  const rawFrame = useCurrentFrame();
  const frame = previewFrame ?? rawFrame;
  const fade = interpolate(frame, [0, 88], [0.15, 0.72], { extrapolateRight: 'clamp' });

  return (
    <Camera2D
      keys={[
        { f: 0, x: 540, y: 955, zoom: 1.02, rot: -0.2 },
        { f: 104, x: 540, y: 915, zoom: 1.24, rot: 0.2 },
      ]}
      vignette={0.5}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <MaterialDefsV5 prefix="c4" />

        {/* L0: Deep Existential Dark Slate-Indigo Space */}
        <rect x={-260} y={-200} width={1620} height={2320} fill="url(#c4_voidBg)" />
        <circle cx={540} cy={880} r={490} fill="url(#c4_hollowGlow)" />

        {/* Subtle geometric medical drafting ring behind silhouette (refined, clinical!) */}
        <g opacity={0.22} fill="none" stroke="#c9d9e8" strokeWidth={3}>
          <circle cx={540} cy={880} r={340} strokeDasharray="10 14" />
          <line x1={120} y1={880} x2={960} y2={880} />
          <line x1={540} y1={280} x2={540} y2={1540} />
        </g>

        {/* L3: SIGNATURE V5 HOLLOW SILHOUETTE METAPHOR ("SOLO PIEL Y HUESOS") */}
        <ParallaxLayer depth={1.0}>
          <HollowSilhouetteMetaphorV5
            x={540}
            y={1285}
            scale={1.48}
            frame={frame}
            fadeOrgans={fade}
            showRibs={true}
            breathVapor={false}
          />
        </ParallaxLayer>

        <ParisAtmosphereL6 frame={frame} mode="void" />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 05 — NIEGA A DIOS, NIEGA EL ALMA (ESPACIO NEGATIVO Y DISOLUCIÓN SIMBÓLICA)
// Frames 664..746 (dur = 82)
// =============================================================================
export const Scene05NiegaElAlma: React.FC = () => {
  const frame = useCurrentFrame();
  const dissolve = interpolate(frame, [0, 76], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <Camera2D
      keys={[
        { f: 0, x: 540, y: 950, zoom: 1.04, rot: 0.2 },
        { f: 82, x: 485, y: 925, zoom: 1.22, rot: -0.2 },
      ]}
      vignette={0.54}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <MaterialDefsV5 prefix="c5" />

        {/* Deep Existential Negative Space */}
        <rect x={-260} y={-200} width={1620} height={2320} fill="url(#c5_voidBg)" />

        {/* Symbolic Golden Luminous Halo / Soul Geometry Fracturing & Dissolving into Void (Left Two-Thirds Negative Space!) */}
        <g transform="translate(365, 760)" opacity={1 - dissolve * 0.78}>
          <circle r={195 + dissolve * 45} fill="none" stroke="#c9a66b" strokeWidth={4} strokeDasharray="18 14" />
          <circle r={128 + dissolve * 30} fill="none" stroke="#e6d6b5" strokeWidth={3} strokeDasharray="8 16" />
          {/* Drifting golden dust shards scattering away */}
          {Array.from({ length: 18 }).map((_, i) => {
            const ang = (i / 18) * Math.PI * 2;
            const dist = 70 + dissolve * (140 + (i % 4) * 55);
            return (
              <polygon
                key={i}
                points="0,-10 8,0 0,10 -8,0"
                fill="#d9bc82"
                transform={`translate(${Math.cos(ang) * dist}, ${Math.sin(ang) * dist}) rotate(${frame * 1.4 + i * 25})`}
                opacity={1 - dissolve * 0.85}
              />
            );
          })}
        </g>

        {/* Mademoiselle X in serene RIGHT-THIRD PROFILE looking calmly into emptiness! */}
        <ParallaxLayer depth={1.0}>
          <RigV5
            role="mademoiselleX"
            x={795}
            y={1445}
            scale={1.48}
            flip={true}
            view="profile"
            emotion="emptiness"
            action="standSerene"
            lookX={-3}
            idPrefix="c5mx"
            seed={51}
          />
        </ParallaxLayer>

        <ParisAtmosphereL6 frame={frame} mode="void" />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 06 / STILL QA #5 — "NO NECESITO COMER" (PLATO INTACTO COMO CENTRO EMOCIONAL)
// Frames 746..876 (dur = 130)
// Strong negative space, soft side light, untouched meal foreground + indifferent profile!
// =============================================================================
export const Scene06NoNecesitoComer: React.FC<{ previewFrame?: number }> = ({ previewFrame }) => {
  const rawFrame = useCurrentFrame();
  const frame = previewFrame ?? rawFrame;
  const steamOp = interpolate(frame, [0, 120], [0.55, 0.12], { extrapolateRight: 'clamp' });

  return (
    <Camera2D
      keys={[
        { f: 0, x: 540, y: 970, zoom: 1.03, rot: -0.2 },
        { f: 130, x: 485, y: 1020, zoom: 1.24, rot: 0.2 },
      ]}
      vignette={0.44}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <MaterialDefsV5 prefix="c6" />

        {/* L0-L1: Quiet Late-19th-Century Interior with Strong Melancholic Negative Space */}
        <ParallaxLayer depth={0.55}>
          <rect x={-260} y={-200} width={1620} height={1540} fill="#3d4652" />
          <rect x={-260} y={-200} width={1620} height={1540} fill="url(#c6_studyWall)" opacity={0.35} />
          <rect x={-260} y={1140} width={1620} height={960} fill="url(#c6_walnut)" stroke={INK_V5} strokeWidth={8} />
          {/* Tall side window on far left casting soft cool daylight across the untouched meal */}
          <rect x={-120} y={240} width={220} height={780} fill="#c4d1db" stroke="#2c2119" strokeWidth={14} />
          <polygon points="-120,240 100,240 680,1480 40,1480" fill="url(#c6_windowLight)" opacity={0.44} />
        </ParallaxLayer>

        {/* L3-L4: MADEMOISELLE X SEATED IN QUIET INDIFFERENCE + UNTOUCHED PLATE FOREGROUND CENTER-LEFT! */}
        <ParallaxLayer depth={1.0}>
          {/* High-back wooden chair */}
          <rect x={635} y={890} width={190} height={410} rx={12} fill="#362419" stroke={INK_V5} strokeWidth={8} />

          {/* Mademoiselle X angled calmly away from food (RIGHT THIRD!) */}
          <RigV5
            role="mademoiselleX"
            x={725}
            y={1285}
            scale={1.34}
            flip={true}
            view="profile"
            emotion="coldLogic"
            action="sitIndifferent"
            behindFurniture={true}
            lookX={-1}
            lookY={-1}
            idPrefix="c6mx"
            seed={61}
          />

          {/* Quiet Walnut Dining Table Foreground */}
          <g transform="translate(540, 1275)">
            <rect x={-560} y={24} width={1120} height={600} fill="#2e2017" stroke={INK_V5} strokeWidth={9} />
            <rect x={-600} y={-20} width={1200} height={54} rx={6} fill="#4c3424" stroke={INK_V5} strokeWidth={8} />
            {/* EMOTIONAL CENTER: Untouched 1880s Meal Resting Alone in the Pool of Side Light! */}
            <UntouchedMealV5 x={-175} y={-2} scale={1.34} steamOpacity={steamOp} frame={frame} />
          </g>
        </ParallaxLayer>

        <ParisAtmosphereL6 frame={frame} mode="clinical" />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 07 — LA LÓGICA PERFECTA DEL ERROR (PREMISA FALSA -> CADENA RACIONAL!)
// Frames 876..1348 (dur = 472)
// =============================================================================
export const Scene07LogicaDelError: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const showDiagram = frame >= 210;
  const s1 = spring({ frame: frame - 216, fps, config: { damping: 15, stiffness: 170 } });
  const s2 = spring({ frame: frame - 295, fps, config: { damping: 15, stiffness: 170 } });
  const s3 = spring({ frame: frame - 375, fps, config: { damping: 15, stiffness: 170 } });

  return (
    <Camera2D
      keys={[
        { f: 0, x: 540, y: 955, zoom: 1.04, rot: -0.3 },
        { f: 205, x: 485, y: 915, zoom: 1.32, rot: 0.2 },
        { f: 235, x: 540, y: 945, zoom: 1.04, rot: 0 },
        { f: 472, x: 540, y: 905, zoom: 1.18, rot: 0.2 },
      ]}
      vignette={0.46}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <MaterialDefsV5 prefix="c7" />

        {!showDiagram ? (
          /* BEAT A (0..210): Close Analytical Chiaroscuro Portrait of Cotard Realizing the Cold Logic! */
          <g>
            <rect x={-260} y={-200} width={1620} height={2320} fill="#1d242e" />
            <rect x={-260} y={-200} width={1620} height={1540} fill="url(#c7_studyWall)" opacity={0.34} />
            <AnatomicalChartV5 x={680} y={295} w={250} h={320} variant="brain" />
            <RigV5
              role="cotard"
              x={445}
              y={1315}
              scale={1.48}
              view="threeQuarter"
              emotion="perplexed"
              action="holdNotebook"
              behindFurniture={true}
              lookX={2}
              idPrefix="c7c"
              seed={71}
            />
            <g transform="translate(540, 1300)">
              <rect x={-560} y={24} width={1120} height={600} fill="#2e2017" stroke={INK_V5} strokeWidth={9} />
              <rect x={-600} y={-20} width={1200} height={52} fill="#4d3525" stroke={INK_V5} strokeWidth={8} />
              <OilLamp1880V5 x={320} y={-14} scale={1.15} matPrefix="c7" />
            </g>
            <ParisAtmosphereL6 frame={frame} mode="studyWarm" />
          </g>
        ) : (
          /* BEAT B (210..472): Elegant 19th-Century Clinical Logic Chain Built on a Fractured Premise! */
          <g>
            <rect x={-260} y={-200} width={1620} height={2320} fill="url(#c7_voidBg)" />
            {/* Subtle vintage drafting grid */}
            <g stroke="rgba(195,212,230,0.09)" strokeWidth={2}>
              {Array.from({ length: 14 }).map((_, i) => (
                <line key={`v${i}`} x1={i * 90} y1={-160} x2={i * 90} y2={2080} />
              ))}
              {Array.from({ length: 24 }).map((_, i) => (
                <line key={`h${i}`} x1={-160} y1={i * 90} x2={1240} y2={i * 90} />
              ))}
            </g>

            {/* Top Header */}
            <text x={540} y={255} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={40} letterSpacing={3} fill="#e6d6b5">
              LA LÓGICA DEL DELIRIO
            </text>
            <line x1={260} y1={282} x2={820} y2={282} stroke="#c9a66b" strokeWidth={3} opacity={0.7} />

            {/* NODE 1: FRACTURED FALSE PREMISE (Crimson muted accent!) */}
            <g transform={`translate(540, 445) scale(${0.82 + 0.18 * s1})`} opacity={s1}>
              <rect x={-355} y={-88} width={710} height={176} rx={14} fill="rgba(110, 34, 34, 0.34)" stroke="#b84b4b" strokeWidth={5} strokeDasharray="14 8" />
              <text x={0} y={-26} textAnchor="middle" fontFamily='"Segoe UI", Arial, sans-serif' fontWeight={800} fontSize={24} letterSpacing={3} fill="#e08080">
                PREMISA FALSA
              </text>
              <text x={0} y={32} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={40} fill="#f7f2e8">
                «Mi cuerpo ya no existe»
              </text>
            </g>

            {/* Down Arrow 1 -> 2 */}
            <path d="M 540 555 L 540 650 M 520 632 L 540 654 L 560 632" fill="none" stroke="#c9a66b" strokeWidth={5} opacity={s2} />

            {/* NODE 2: PERFECT DEDUCTION STEP 1 */}
            <g transform={`translate(540, 770) scale(${0.82 + 0.18 * s2})`} opacity={s2}>
              <rect x={-345} y={-82} width={690} height={164} rx={14} fill="rgba(26, 36, 50, 0.86)" stroke="#c9a66b" strokeWidth={4.5} />
              <text x={0} y={-14} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={36} fill="#f2ece0">
                Sin estómago → Sin hambre
              </text>
              <text x={0} y={36} textAnchor="middle" fontFamily='"Segoe UI", Arial, sans-serif' fontWeight={600} fontSize={27} fill="#b8c6d4">
                Por lo tanto, no hace falta comer
              </text>
            </g>

            {/* Down Arrow 2 -> 3 */}
            <path d="M 540 876 L 540 970 M 520 952 L 540 974 L 560 952" fill="none" stroke="#c9a66b" strokeWidth={5} opacity={s3} />

            {/* NODE 3: PERFECT DEDUCTION STEP 2 -> ETERNITY */}
            <g transform={`translate(540, 1095) scale(${0.82 + 0.18 * s3})`} opacity={s3}>
              <rect x={-345} y={-82} width={690} height={164} rx={14} fill="rgba(26, 36, 50, 0.86)" stroke="#dce6f0" strokeWidth={4.5} />
              <text x={0} y={-14} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={36} fill="#f2ece0">
                Sin cuerpo → Sin muerte
              </text>
              <text x={0} y={36} textAnchor="middle" fontFamily='"Segoe UI", Arial, sans-serif' fontWeight={600} fontSize={27} fill="#e6d6b5">
                Conclusión racional: «Soy eterna»
              </text>
            </g>

            <ParisAtmosphereL6 frame={frame} mode="void" />
          </g>
        )}
      </svg>
    </Camera2D>
  );
};
