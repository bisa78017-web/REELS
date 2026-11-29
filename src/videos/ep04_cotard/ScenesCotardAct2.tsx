import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { Camera2D, ParallaxLayer } from '../../components/Camera2D';
import { DocPlaqueSVG } from '../../v4/DocumentarySubtitles';
import {
  AnatomicalChartV5,
  HollowSilhouetteMetaphorV5,
  OilLamp1880V5,
  SuspendedClockV5,
  UntouchedMealV5,
} from '../../v5/EnvironmentV5';
import { INK_V5, MaterialDefsV5, ParisAtmosphereL6 } from '../../v5/MaterialsV5';
import { RigV5 } from '../../v5/RigV5';

const W = 1080;
const H = 1920;

// =============================================================================
// ESCENA 08 / STILL QA #6 — "CREÍA SER ETERNA" (RELOJES SUSPENDIDOS + VAPOR)
// Frames 1348..1656 (dur = 308)
// =============================================================================
export const Scene08CreiaSerEterna: React.FC<{ previewFrame?: number }> = ({ previewFrame }) => {
  const rawFrame = useCurrentFrame();
  const frame = previewFrame ?? rawFrame;

  return (
    <Camera2D
      keys={[
        { f: 0, x: 540, y: 960, zoom: 1.03, rot: -0.3 },
        { f: 155, x: 540, y: 920, zoom: 1.18, rot: 0.2 },
        { f: 308, x: 540, y: 895, zoom: 1.3, rot: -0.1 },
      ]}
      vignette={0.5}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <MaterialDefsV5 prefix="c8" />

        {/* L0: Existential Midnight Slate Space with Subtle Time Rings */}
        <rect x={-260} y={-200} width={1620} height={2320} fill="url(#c8_voidBg)" />
        <circle cx={540} cy={880} r={540} fill="url(#c8_hollowGlow)" />

        {/* L1-L2: Suspended Antique Pocket Clocks & Frozen Time Arcs Drifting Weightlessly! */}
        <ParallaxLayer depth={0.55}>
          <g fill="none" stroke="rgba(201,166,107,0.18)" strokeWidth={3}>
            <circle cx={540} cy={880} r={390} strokeDasharray="16 14" />
            <circle cx={540} cy={880} r={260} strokeDasharray="8 12" />
          </g>
          <SuspendedClockV5 x={185} y={495 + Math.sin(frame * 0.04) * 14} r={78} angle={-14} opacity={0.86} />
          <SuspendedClockV5 x={885} y={445 + Math.cos(frame * 0.035) * 12} r={66} angle={18} opacity={0.82} />
          <SuspendedClockV5 x={150} y={1020 + Math.cos(frame * 0.045) * 16} r={56} angle={11} opacity={0.68} />
          <SuspendedClockV5 x={915} y={975 + Math.sin(frame * 0.04) * 14} r={86} angle={-10} opacity={0.88} />
          <SuspendedClockV5 x={540} y={325 + Math.sin(frame * 0.03) * 10} r={52} angle={4} opacity={0.65} />
        </ParallaxLayer>

        {/* L3-L4: MADEMOISELLE X STANDING SERENELY WITH FAINT LIVING BREATH VAPOR WHILE TIME HALTS! */}
        <ParallaxLayer depth={1.0}>
          <RigV5
            role="mademoiselleX"
            x={540}
            y={1440}
            scale={1.38}
            view="threeQuarter"
            emotion="eerieSerenity"
            action="standSerene"
            breathVapor={true}
            lookX={1}
            lookY={-1}
            idPrefix="c8mx"
            seed={81}
          />
        </ParallaxLayer>

        <ParisAtmosphereL6 frame={frame} mode="void" />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 09 — DEJÓ DE COMER (PASO DEL TIEMPO SOBRE PLATO INTACTO — CERO GORE)
// Frames 1656..1712 (dur = 56)
// =============================================================================
export const Scene09DejoDeComer: React.FC = () => {
  const frame = useCurrentFrame();
  // Daylight shifts smoothly from pale morning -> golden dusk -> cold slate evening over untouched cold meal
  const duskShift = interpolate(frame, [0, 56], [0, 0.56], { extrapolateRight: 'clamp' });
  const dayNum = frame < 18 ? 'DÍA 1' : frame < 38 ? 'DÍA 5' : 'DÍA 12';

  return (
    <Camera2D
      keys={[
        { f: 0, x: 540, y: 970, zoom: 1.06, rot: -0.2 },
        { f: 56, x: 515, y: 1015, zoom: 1.28, rot: 0.2 },
      ]}
      vignette={0.44 + duskShift * 0.2}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <MaterialDefsV5 prefix="c9" />

        <rect x={-260} y={-200} width={1620} height={1540} fill="#3c444f" />
        <rect x={-260} y={1140} width={1620} height={960} fill="url(#c9_walnut)" stroke={INK_V5} strokeWidth={8} />
        {/* Empty Chair Behind Table */}
        <rect x={635} y={845} width={190} height={450} rx={12} fill="#302016" stroke={INK_V5} strokeWidth={8} />

        {/* Moving Window Sunbeam Crossing the Cold Untouched Plate */}
        <polygon
          points={`${-100 + frame * 5},200 ${160 + frame * 5},200 ${680 + frame * 4},1480 ${120 + frame * 4},1480`}
          fill="url(#c9_windowLight)"
          opacity={0.42 - duskShift * 0.28}
        />

        {/* Table + Cold Untouched Meal (steamOpacity = 0!) + Clinical Day Ledger */}
        <g transform="translate(540, 1255)">
          <rect x={-560} y={24} width={1120} height={640} fill="#291d16" stroke={INK_V5} strokeWidth={9} />
          <rect x={-600} y={-22} width={1200} height={54} fill="#473123" stroke={INK_V5} strokeWidth={8} />
          <UntouchedMealV5 x={-120} y={-4} scale={1.45} steamOpacity={0} frame={frame} />
          {/* Clinical Observation Ledger Tracking Days */}
          <g transform="translate(265, -24) rotate(5)">
            <rect x={-115} y={-36} width={230} height={64} rx={6} fill="#e6decb" stroke={INK_V5} strokeWidth={5.5} />
            <text x={0} y={6} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={32} fill="#59322b">
              {dayNum}
            </text>
          </g>
        </g>

        <rect x={-260} y={-200} width={1620} height={2320} fill="#0c101a" opacity={duskShift} pointerEvents="none" />
        <ParisAtmosphereL6 frame={frame} mode="clinical" />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 10 / STILL QA #7 — AUSENCIA TRAS LA TRAGEDIA (100% NO GRÁFICA — SIN CUERPO)
// Frames 1712..1904 (dur = 192)
// Quiet softly lit 19th-century room, empty chair & bed corner, still curtain, closing notebook!
// =============================================================================
export const Scene10AusenciaNoGrafica: React.FC<{ previewFrame?: number }> = ({ previewFrame }) => {
  const rawFrame = useCurrentFrame();
  const frame = previewFrame ?? rawFrame;
  const notebookClose = interpolate(frame, [95, 160], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <Camera2D
      keys={[
        { f: 0, x: 540, y: 955, zoom: 1.03, rot: 0 },
        { f: 192, x: 515, y: 925, zoom: 1.18, rot: 0 },
      ]}
      livingDrift={0.35}
      vignette={0.48}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <MaterialDefsV5 prefix="c10" />

        {/* L0-L1: Quiet Late-19th-Century Pale Room bathed in Still Morning Daylight */}
        <ParallaxLayer depth={0.55}>
          <rect x={-260} y={-200} width={1620} height={1540} fill="#465059" />
          <rect x={-260} y={-200} width={1620} height={1540} fill="url(#c10_studyWall)" opacity={0.32} />
          <rect x={-260} y={1180} width={1620} height={920} fill="#362820" stroke={INK_V5} strokeWidth={8} />

          {/* Tall Pale Parisian Window with Motionless Sheer Ivory Curtain (Left!) */}
          <g transform="translate(88, 225)">
            <rect x={0} y={0} width={355} height={740} fill="#d6dfe6" stroke="#2d241e" strokeWidth={16} />
            <line x1={178} y1={0} x2={178} y2={740} stroke="#2d241e" strokeWidth={10} />
            <line x1={0} y1={370} x2={355} y2={370} stroke="#2d241e" strokeWidth={10} />
            {/* Still pale lace curtain draping gently */}
            <path d="M 0 0 L 145 0 Q 108 380 128 740 L 0 740 Z" fill="rgba(245,240,232,0.78)" stroke="#9e9688" strokeWidth={4} />
          </g>
          <polygon points="88,225 443,225 1040,1480 280,1480" fill="url(#c10_windowLight)" opacity={0.44} />
        </ParallaxLayer>

        {/* L2-L4: EMPTY 1880s IRON BED EDGE, STILL EMPTY CHAIR & UNTOUCHED PORCELAIN CUP (ZERO BODY!) */}
        <ParallaxLayer depth={0.95}>
          {/* Corner of Neatly Still, Empty 19th-Century Iron Bed on Right */}
          <g transform="translate(625, 1085)">
            {/* Cast-iron Victorian headboard bars */}
            <path d="M 0 -245 L 0 185 M 415 -245 L 415 185 M 0 -215 Q 208 -275 415 -215" fill="none" stroke="#242226" strokeWidth={14} strokeLinecap="round" />
            {[80, 165, 250, 335].map((bx, i) => (
              <line key={i} x1={bx} y1={-225} x2={bx} y2={45} stroke="#242226" strokeWidth={7} />
            ))}
            {/* Smooth Untouched Pale Linen Pillow & Quilt */}
            <ellipse cx={145} cy={-45} rx={115} ry={44} fill="#ebe5d8" stroke={INK_V5} strokeWidth={6} />
            <rect x={-16} y={-20} width={450} height={185} rx={14} fill="#d6cfc2" stroke={INK_V5} strokeWidth={8} />
            <rect x={-16} y={48} width={450} height={118} rx={10} fill="#5e6873" stroke={INK_V5} strokeWidth={7} />
          </g>

          {/* Still Empty Wooden Chair facing window (Left-Center) */}
          <g transform="translate(335, 1295)">
            <ellipse cx={0} cy={145} rx={115} ry={22} fill="rgba(14,14,18,0.34)" />
            <rect x={-85} y={-255} width={170} height={225} rx={8} fill="#422c1f" stroke={INK_V5} strokeWidth={8} />
            <rect x={-96} y={-32} width={192} height={32} rx={6} fill="#523726" stroke={INK_V5} strokeWidth={8} />
            <line x1={-76} y1={0} x2={-82} y2={140} stroke={INK_V5} strokeWidth={12} strokeLinecap="round" />
            <line x1={76} y1={0} x2={82} y2={140} stroke={INK_V5} strokeWidth={12} strokeLinecap="round" />
          </g>

          {/* Foreground Nightstand Edge with Untouched Porcelain Cup & Slowly Closing Leather Casebook */}
          <g transform="translate(540, 1460)">
            <rect x={-560} y={18} width={1120} height={460} fill="#261b14" stroke={INK_V5} strokeWidth={9} />
            <rect x={-600} y={-20} width={1200} height={44} fill="#422d1f" stroke={INK_V5} strokeWidth={8} />
            {/* Untouched teacup */}
            <path d="M -310 -18 C -306 16 -244 16 -240 -18 Z" fill="#ebe4d8" stroke={INK_V5} strokeWidth={5.5} />
            <ellipse cx={-275} cy={-18} rx={35} ry={8} fill="#d6cfc0" stroke={INK_V5} strokeWidth={4} />
            {/* Clinical Casebook closing quietly */}
            <g transform="translate(185, -24)">
              <rect x={-125} y={-12} width={250} height={34} rx={5} fill="#3d241c" stroke={INK_V5} strokeWidth={6} />
              <rect x={-114} y={-12 - (1 - notebookClose) * 32} width={228} height={14 + (1 - notebookClose) * 24} rx={3} fill="#e6decb" stroke={INK_V5} strokeWidth={4} />
            </g>
          </g>
        </ParallaxLayer>

        <ParisAtmosphereL6 frame={frame} mode="clinical" />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 11 / STILL QA #8 — COTARD ESTUDIA EL CASO (ESCRITORIO NOCTURNO CÁLIDO)
// Frames 1904..1970 (dur = 66)
// =============================================================================
export const Scene11CotardEstudia: React.FC<{ previewFrame?: number }> = ({ previewFrame }) => {
  const rawFrame = useCurrentFrame();
  const frame = previewFrame ?? rawFrame;

  return (
    <Camera2D
      keys={[
        { f: 0, x: 540, y: 955, zoom: 1.04, rot: -0.3 },
        { f: 66, x: 490, y: 920, zoom: 1.24, rot: 0.2 },
      ]}
      vignette={0.48}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <MaterialDefsV5 prefix="c11" />

        {/* L0-L1: Dim Warm 1880s Parisian Study Packed with Books & Anatomical Notes */}
        <ParallaxLayer depth={0.55}>
          <rect x={-260} y={-200} width={1620} height={2320} fill="#1f1a18" />
          <rect x={-260} y={-200} width={1620} height={1440} fill="url(#c11_walnut)" opacity={0.72} />
          {/* Tall Medical Bookcase Left */}
          <g transform="translate(36, 235)">
            <rect x={0} y={0} width={350} height={860} rx={6} fill="#2e1f16" stroke={INK_V5} strokeWidth={8} />
            {[0, 1, 2, 3].map((r) => (
              <g key={r} transform={`translate(18, ${24 + r * 204})`}>
                <rect x={0} y={0} width={314} height={180} fill="#1b120c" />
                {Array.from({ length: 8 }).map((__, b) => (
                  <rect key={b} x={6 + b * 38} y={24 + ((r * 3 + b * 5) % 28)} width={31} height={154 - ((r * 3 + b * 5) % 28)} rx={2} fill={['#592828', '#29394d', '#3a4d3f', '#6b5234'][(r + b) % 4]} stroke={INK_V5} strokeWidth={3.5} />
                ))}
              </g>
            ))}
          </g>
          <AnatomicalChartV5 x={685} y={265} w={255} h={330} variant="brain" />
        </ParallaxLayer>

        {/* L3-L4: DR. JULES COTARD WRITING METICULOUSLY BY WARM BRASS OIL LAMP */}
        <ParallaxLayer depth={1.0}>
          <RigV5
            role="cotard"
            x={465}
            y={1285}
            scale={1.36}
            view="threeQuarter"
            emotion="reflective"
            action="writeQuill"
            behindFurniture={true}
            lookX={2}
            lookY={3}
            idPrefix="c11c"
            seed={111}
          />
          <g transform="translate(540, 1275)">
            <rect x={-560} y={24} width={1120} height={600} fill="#2b1c14" stroke={INK_V5} strokeWidth={9} />
            <rect x={-600} y={-20} width={1200} height={54} fill="#4a3122" stroke={INK_V5} strokeWidth={8} />
            <OilLamp1880V5 x={295} y={-14} scale={1.24} matPrefix="c11" />
            {/* Inkwell & Open Manuscript Sheets */}
            <rect x={-165} y={-32} width={260} height={44} rx={3} fill="#ebe2ce" stroke={INK_V5} strokeWidth={5} />
            <rect x={-295} y={-44} width={52} height={42} rx={8} fill="#242830" stroke={INK_V5} strokeWidth={5} />
            {/* Stack of Leather Reference Books Left */}
            <rect x={-465} y={-48} width={145} height={26} rx={3} fill="#5c2b2b" stroke={INK_V5} strokeWidth={5} />
            <rect x={-455} y={-74} width={135} height={26} rx={3} fill="#2b3d52" stroke={INK_V5} strokeWidth={5} />
          </g>
        </ParallaxLayer>

        <ParisAtmosphereL6 frame={frame} mode="studyWarm" />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 12 / STILL QA #9 — 1882: TARJETA EDITORIAL "DELIRIO DE NEGACIONES"
// Frames 1970..2064 (dur = 94)
// =============================================================================
export const Scene12DelirioNegaciones: React.FC<{ previewFrame?: number }> = ({ previewFrame }) => {
  const rawFrame = useCurrentFrame();
  const frame = previewFrame ?? rawFrame;
  const rev = previewFrame !== undefined ? 1 : interpolate(frame, [4, 24], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <Camera2D
      keys={[
        { f: 0, x: 540, y: 960, zoom: 1.02, rot: -0.2 },
        { f: 94, x: 540, y: 935, zoom: 1.12, rot: 0.2 },
      ]}
      vignette={0.42}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <MaterialDefsV5 prefix="c12" />

        {/* Dark Walnut Archival Table Surface */}
        <rect x={-260} y={-200} width={1620} height={2320} fill="url(#c12_walnut)" />

        {/* Layered 1882 French Medical Parchment Folio Sheet */}
        <g transform="translate(540, 895) rotate(-1.2)">
          {/* Underlying secondary handwritten note */}
          <rect x={-435} y={-555} width={870} height={1110} rx={10} fill="#d6ccb6" stroke={INK_V5} strokeWidth={6} transform="rotate(3.5)" />
          {/* Main Aged Ivory Folio Document */}
          <rect x={-430} y={-565} width={860} height={1130} rx={8} fill="url(#c12_parchment)" stroke={INK_V5} strokeWidth={8} />
          <rect x={-392} y={-525} width={784} height={1050} fill="none" stroke="#8c7a62" strokeWidth={3.5} />
          <rect x={-382} y={-515} width={764} height={1030} fill="none" stroke="#8c7a62" strokeWidth={1.5} />

          {/* Header: Archives de Neurologie · 1882 */}
          <text x={0} y={-445} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={26} letterSpacing={5} fill="#5c4d3e">
            ARCHIVES DE NEUROLOGIE · PARÍS
          </text>
          <text x={0} y={-380} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={54} letterSpacing={6} fill="#8f2d2d">
            1882
          </text>
          <line x1={-280} y1={-346} x2={280} y2={-346} stroke="#8c7a62" strokeWidth={3} />

          {/* Symbolic Engraved Brain + Hollow Torso Vignette */}
          <g transform="translate(0, -175)" fill="none" stroke="#4a3e32" strokeWidth={3.5} opacity={0.85}>
            <circle r={116} strokeDasharray="8 8" stroke="#8c7a62" />
            <path d="M -52 6 C -64 -40 -26 -72 12 -64 C 46 -68 74 -34 64 8 C 70 40 36 56 8 46 C -26 56 -60 40 -52 6 Z" fill="rgba(165,138,105,0.22)" />
            <path d="M -32 -22 Q -4 -44 22 -24 M -24 8 Q 6 -10 34 10" />
            <line x1={-66} y1={66} x2={66} y2={-66} stroke="#8f2d2d" strokeWidth={4} opacity={0.65} />
          </g>

          {/* Authoritative Editorial Title: DELIRIO DE NEGACIONES */}
          <g opacity={rev}>
            <text x={0} y={48} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={62} letterSpacing={2} fill={INK_V5}>
              DELIRIO DE
            </text>
            <text x={0} y={122} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={64} letterSpacing={3} fill="#7d2525">
              NEGACIONES
            </text>
            <text x={0} y={182} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={30} fill="#5c4d3e">
              «Du délire des négations»
            </text>
          </g>

          {/* Subtle handwritten cursive ledger lines & Dr. Jules Cotard signature */}
          <g stroke="#786958" strokeWidth={2.5} opacity={0.65}>
            <line x1={-280} y1={258} x2={280} y2={258} />
            <line x1={-260} y1={302} x2={240} y2={302} />
            <line x1={-280} y1={346} x2={190} y2={346} />
          </g>
          <text x={260} y={448} textAnchor="end" fontFamily="Georgia, serif" fontStyle="italic" fontWeight={700} fontSize={32} fill="#362b22">
            — Dr. Jules Cotard
          </text>
        </g>

        <ParisAtmosphereL6 frame={frame} mode="studyWarm" />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 13 — 1897: JULES SÉGLAS (RELEVO HISTÓRICO -> NOMBRE DEFINITIVO)
// Frames 2064..2222 (dur = 158)
// =============================================================================
export const Scene13JulesSeglas: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <Camera2D
      keys={[
        { f: 0, x: 525, y: 955, zoom: 1.04, rot: -0.2 },
        { f: 158, x: 560, y: 920, zoom: 1.24, rot: 0.2 },
      ]}
      vignette={0.44}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <MaterialDefsV5 prefix="c13" />

        {/* Late-1890s Parisian Academic Psychiatric Library */}
        <ParallaxLayer depth={0.55}>
          <rect x={-260} y={-200} width={1620} height={1540} fill="url(#c13_walnut)" />
          <AnatomicalChartV5 x={115} y={295} w={230} h={295} variant="torso" />
          {/* Tall Archive Bookcase Right */}
          <g transform="translate(710, 235)">
            <rect x={0} y={0} width={350} height={850} rx={6} fill="#2b1d15" stroke={INK_V5} strokeWidth={8} />
            {[0, 1, 2, 3].map((r) => (
              <g key={r} transform={`translate(18, ${24 + r * 202})`}>
                <rect x={0} y={0} width={314} height={178} fill="#1a110c" />
                {Array.from({ length: 8 }).map((__, b) => (
                  <rect key={b} x={6 + b * 38} y={22 + ((r * 4 + b * 3) % 26)} width={31} height={154 - ((r * 4 + b * 3) % 26)} rx={2} fill={['#4f272d', '#2b3b4e', '#3a4c3e', '#695032'][(r + b) % 4]} stroke={INK_V5} strokeWidth={3.5} />
                ))}
              </g>
            ))}
          </g>
        </ParallaxLayer>

        {/* DR. JULES SÉGLAS (1897) HOLDING COTARD'S MONOGRAPH */}
        <ParallaxLayer depth={1.0}>
          <RigV5
            role="seglas"
            x={475}
            y={1285}
            scale={1.36}
            view="threeQuarter"
            emotion="reflective"
            action="holdNotebook"
            behindFurniture={true}
            lookX={2}
            idPrefix="c13s"
            seed={131}
          />
          <g transform="translate(540, 1275)">
            <rect x={-560} y={24} width={1120} height={600} fill="#2b1c14" stroke={INK_V5} strokeWidth={9} />
            <rect x={-600} y={-20} width={1200} height={54} fill="#4d3424" stroke={INK_V5} strokeWidth={8} />
            <OilLamp1880V5 x={-360} y={-14} scale={1.14} matPrefix="c13" />
            {/* Bound 1897 Monograph Book on Desk */}
            <g transform="translate(225, -24) rotate(-4)">
              <rect x={-130} y={-34} width={260} height={58} rx={5} fill="#59282e" stroke={INK_V5} strokeWidth={6} />
              <text x={0} y={4} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={22} fill="#e6d6b5">
                COTARD · 1897
              </text>
            </g>
          </g>
        </ParallaxLayer>

        <ParisAtmosphereL6 frame={frame} mode="studyWarm" />
        <DocPlaqueSVG title="DR. JULES SÉGLAS · 1897" subtitle="Acuña el nombre definitivo: Síndrome de Cotard" x={78} y={175} startFrame={4} />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 14 / STILL QA #10 — CIERRE ICÓNICO: "SÍNDROME DE COTARD"
// Frames 2222..2475 (dur = 253)
// Solitary human silhouette visibly BREATHING vapor while hollow & empty inside!
// =============================================================================
export const Scene14CierreCotard: React.FC<{ previewFrame?: number }> = ({ previewFrame }) => {
  const rawFrame = useCurrentFrame();
  const frame = previewFrame ?? rawFrame;
  const titleOp = previewFrame !== undefined ? 1 : interpolate(frame, [4, 24], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <Camera2D
      keys={[
        { f: 0, x: 540, y: 960, zoom: 1.02, rot: 0 },
        { f: 253, x: 540, y: 925, zoom: 1.14, rot: 0 },
      ]}
      livingDrift={0.45}
      vignette={0.54}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        <MaterialDefsV5 prefix="c14" />

        {/* Deep Midnight Existential Space */}
        <rect x={-260} y={-200} width={1620} height={2320} fill="url(#c14_voidBg)" />
        <circle cx={540} cy={920} r={520} fill="url(#c14_hollowGlow)" />

        {/* Refined Architectural Clinical Arch Framing the Hollow Breathing Figure */}
        <path
          d="M 275 1390 L 275 680 A 265 265 0 0 1 805 680 L 805 1390"
          fill="none"
          stroke="rgba(201,166,107,0.42)"
          strokeWidth={4}
        />

        {/* SIGNATURE ICONIC CLOSING METAPHOR: Alive & Breathing Vapor while Hollow Inside! */}
        <ParallaxLayer depth={1.0}>
          <HollowSilhouetteMetaphorV5
            x={540}
            y={1285}
            scale={1.38}
            frame={frame}
            fadeOrgans={0.86}
            showRibs={true}
            breathVapor={true}
          />
        </ParallaxLayer>

        {/* Authoritative Editorial Closing Typography */}
        <g opacity={titleOp}>
          <text x={540} y={258} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={28} letterSpacing={6} fill="#c9a66b">
            PARÍS · 1880 — 1897
          </text>
          <text x={540} y={335} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={62} letterSpacing={3} fill="#f7f3eb">
            SÍNDROME DE COTARD
          </text>
          <line x1={320} y1={368} x2={760} y2={368} stroke="#c9a66b" strokeWidth={3.5} opacity={0.75} />

          {/* Discreet Historical Sources Footer */}
          <rect x={145} y={1710} width={790} height={96} rx={10} fill="rgba(10,12,18,0.72)" stroke="rgba(201,166,107,0.32)" strokeWidth={2} />
          <text x={540} y={1750} textAnchor="middle" fontFamily='"Segoe UI", Arial, sans-serif' fontWeight={700} fontSize={20} fill="#c9a66b">
            REFERENCIAS HISTÓRICAS CLÍNICAS
          </text>
          <text x={540} y={1782} textAnchor="middle" fontFamily='"Segoe UI", Arial, sans-serif' fontWeight={500} fontSize={19} fill="#dcd6c8">
            Jules Cotard (1880, 1882 · Archives de Neurologie) · Jules Séglas (1897)
          </text>
        </g>

        <ParisAtmosphereL6 frame={frame} mode="void" />
      </svg>
    </Camera2D>
  );
};
