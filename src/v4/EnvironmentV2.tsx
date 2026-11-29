import React from 'react';
import { INK_V4 } from './MaterialsV2';

/**
 * SHADO CLIPS V4 — ENVIRONMENT ENGINE V2
 * Reusable authentic Peruvian 1970–1992 architectural & environmental asset library
 * grounded directly in Villa El Salvador historical photography (Photos 1–5).
 */

export type LimaSkyMood =
  | 'ves70s'
  | 'overcast92'
  | 'marchHope'
  | 'beachSummer'
  | 'nightThreat'
  | 'funeralGray'
  | 'memorialGold';

export const LimaCoastalSkyV2: React.FC<{
  mood: LimaSkyMood;
  idPrefix: string;
  horizonY?: number;
  showHills?: boolean;
}> = ({ mood, idPrefix, horizonY = 920, showHills = true }) => {
  const palettes: Record<LimaSkyMood, [string, string, string, string, string]> = {
    // [topSky, midSky, horizonSky, farHill, nearHill]
    ves70s:       ['#d4c4a8', '#e6dac4', '#f0e4cc', '#baa788', '#a6906d'],
    overcast92:   ['#9ba4ad', '#bec4c9', '#d9d5cc', '#8f8980', '#7a746c'],
    marchHope:    ['#8bb0cc', '#c2d6e3', '#f2e6d0', '#a69c8e', '#8f8375'],
    beachSummer:  ['#4e95cc', '#8ec4e8', '#e3eff7', '#8ea8bd', '#7c93a6'],
    nightThreat:  ['#121926', '#1e283b', '#2d374a', '#1a202e', '#141924'],
    funeralGray:  ['#8d959e', '#b5bcc2', '#d6d4ce', '#8c8882', '#75716b'],
    memorialGold: ['#2c211c', '#5e3c28', '#c78c4e', '#4d3223', '#3b261b'],
  };
  const [c0, c1, c2, h1, h2] = palettes[mood];

  return (
    <g>
      <defs>
        <linearGradient id={`${idPrefix}_sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={c0} />
          <stop offset="58%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </linearGradient>
      </defs>
      <rect x={-260} y={-220} width={1600} height={horizonY + 420} fill={`url(#${idPrefix}_sky)`} />
      {/* Organic Soft Coastal Peruvian Cloud Strata (layered wisps — NEVER geometric ovals!) */}
      {mood !== 'nightThreat' && mood !== 'memorialGold' && (
        <g opacity={mood === 'overcast92' || mood === 'funeralGray' ? 0.34 : 0.48} fill="#f7f4ed">
          <path d="M -180 265 Q 20 205 210 238 Q 370 198 540 245 Q 640 265 510 292 L -180 292 Z" />
          <path d="M 460 365 Q 650 300 860 336 Q 1080 296 1320 355 L 1320 402 L 460 402 Z" opacity={0.85} />
          <path d="M -120 475 Q 180 428 480 456 Q 740 424 1020 468 L 1020 502 L -120 502 Z" opacity={0.55} />
        </g>
      )}
      {/* Iconic Sandy Coastal Hills of Villa El Salvador / Tablada de Lurín (Photo 1!) */}
      {showHills && (
        <g>
          <path
            d={`M -260 ${horizonY + 60} Q 140 ${horizonY - 220} 520 ${horizonY - 125} Q 860 ${horizonY - 260} 1360 ${horizonY - 50} L 1360 ${horizonY + 180} L -260 ${horizonY + 180} Z`}
            fill={h1}
            opacity={0.72}
          />
          <path
            d={`M -260 ${horizonY + 80} Q 260 ${horizonY - 110} 690 ${horizonY - 50} Q 1020 ${horizonY - 140} 1360 ${horizonY + 20} L 1360 ${horizonY + 180} L -260 ${horizonY + 180} Z`}
            fill={h2}
            opacity={0.85}
          />
        </g>
      )}
    </g>
  );
};

/** 1970s Villa El Salvador Woven Estera & Wooden Pole Shelter (Photo 1!) */
export const EsteraHouseV4: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  matPrefix: string;
  tentStyle?: boolean;
}> = ({ x, y, scale = 1, flip = false, matPrefix, tentStyle = false }) => (
  <g transform={`translate(${x}, ${y}) scale(${(flip ? -1 : 1) * scale}, ${scale})`}>
    <ellipse cx={12} cy={10} rx={170} ry={26} fill="rgba(42,30,18,0.28)" />
    {tentStyle ? (
      // A-frame pitched estera shelter just like Photo 1 left!
      <g>
        <polygon points="-165,4 -28,-168 158,4" fill={`url(#${matPrefix}_estera)`} stroke={INK_V4} strokeWidth={7} strokeLinejoin="round" />
        <polygon points="-165,4 -28,-168 -78,4" fill="#6b502c" opacity={0.52} />
        {/* Wooden support poles */}
        <line x1={-46} y1={-194} x2={-158} y2={8} stroke="#634525" strokeWidth={10} strokeLinecap="round" />
        <line x1={-12} y1={-190} x2={152} y2={8} stroke="#593e20" strokeWidth={10} strokeLinecap="round" />
        {/* Tied bundled poles beside hut */}
        <line x1={-190} y1={6} x2={-148} y2={-78} stroke="#6e4d29" strokeWidth={7} />
        <line x1={-176} y1={6} x2={-136} y2={-72} stroke="#5e4021" strokeWidth={7} />
      </g>
    ) : (
      // Boxy estera & wood frame dwelling with corrugated roof
      <g>
        {/* Front woven estera wall */}
        <polygon points="-145,0 -145,-185 85,-200 85,0" fill={`url(#${matPrefix}_estera)`} stroke={INK_V4} strokeWidth={7} strokeLinejoin="round" />
        {/* Oblique shaded side wall */}
        <polygon points="85,-200 170,-168 170,-8 85,0" fill="#8f6f40" stroke={INK_V4} strokeWidth={7} strokeLinejoin="round" />
        {/* Timber framing posts */}
        <line x1={-145} y1={-190} x2={-145} y2={0} stroke="#5c3e20" strokeWidth={11} />
        <line x1={-32} y1={-194} x2={-32} y2={0} stroke="#5c3e20" strokeWidth={9} />
        <line x1={85} y1={-202} x2={85} y2={0} stroke="#5c3e20" strokeWidth={11} />
        {/* Slanted calamina/estera roof overhang */}
        <polygon points="-164,-184 94,-208 184,-172 -84,-154" fill={`url(#${matPrefix}_calamina)`} stroke={INK_V4} strokeWidth={6} strokeLinejoin="round" />
        {/* Entry doorway curtain / dark opening */}
        <rect x={-108} y={-136} width={60} height={134} fill="#36281c" stroke={INK_V4} strokeWidth={6} />
        <path d="M -108 -136 Q -84 -70 -104 -4" fill="#d9ccb8" stroke={INK_V4} strokeWidth={4} />
        {/* Small window cutout */}
        <rect x={4} y={-138} width={52} height={46} fill="#3d3025" stroke="#5c3e20" strokeWidth={6} />
      </g>
    )}
  </g>
);

/**
 * 1980s–1992 Villa El Salvador Progressive Unfinished Brick House (Photo 3!)
 * Features exposed red brick, gray concrete columns, protruding rooftop steel rebar ("fierros"),
 * shuttered metal roll-up or barred doors, and oblique side face for real 3D perspective!
 */
export const BrickHouseVESV4: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  sideW?: number;
  sideDir?: 1 | -1;
  stories?: 1 | 2;
  shuttered?: boolean;
  plasteredLower?: boolean;
  matPrefix: string;
  accentColor?: string;
}> = ({
  x,
  y,
  w = 270,
  h = 340,
  sideW = 74,
  sideDir = 1,
  stories = 2,
  shuttered = false,
  plasteredLower = true,
  matPrefix,
  accentColor = '#3f6e52',
}) => {
  const sX = sideDir === 1 ? w : -sideW;
  const sTopY = -h + 24;
  const sBotY = -14;

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Protruding Rooftop Rebar Rods ("fierros de construcción" — unmistakable Lima signature!) */}
      {[22, 34, w - 34, w - 22, w * 0.5 - 6, w * 0.5 + 6].map((rx, i) => (
        <line key={i} x1={rx} y1={-h} x2={rx + (i % 2 === 0 ? -3 : 4)} y2={-h - 46 - (i % 3) * 14} stroke="#423d3a" strokeWidth={4.5} strokeLinecap="round" />
      ))}

      {/* Main Front Brick Facade */}
      <rect x={0} y={-h} width={w} height={h} fill={`url(#${matPrefix}_ladrilloVES)`} stroke={INK_V4} strokeWidth={8} />

      {/* Plastered/Painted Lower Floor (Shopfront / Cemento like Photo 3!) */}
      {plasteredLower && (
        <rect x={4} y={-h * 0.46} width={w - 8} height={h * 0.46 - 4} fill={accentColor} opacity={0.82} />
      )}

      {/* Concrete Columns & Horizontal Floor Slab Beam ("viga") */}
      <rect x={0} y={-h} width={22} height={h} fill="#9e9990" stroke={INK_V4} strokeWidth={5} />
      <rect x={w - 22} y={-h} width={22} height={h} fill="#9e9990" stroke={INK_V4} strokeWidth={5} />
      {stories === 2 && (
        <rect x={0} y={-h * 0.5} width={w} height={22} fill="#9e9990" stroke={INK_V4} strokeWidth={5} />
      )}

      {/* Oblique Shaded Perspective Side Wall */}
      <polygon
        points={
          sideDir === 1
            ? `${w},${-h} ${w + sideW},${sTopY} ${w + sideW},${sBotY} ${w},0`
            : `0,${-h} ${-sideW},${sTopY} ${-sideW},${sBotY} 0,0`
        }
        fill="#754332"
        stroke={INK_V4}
        strokeWidth={7}
        strokeLinejoin="round"
      />

      {/* Second Story Unfinished Windows (with metal frames) */}
      {stories === 2 &&
        [w * 0.2, w * 0.58].map((wx, i) => (
          <g key={i} transform={`translate(${wx}, ${-h * 0.84})`}>
            <rect x={0} y={0} width={w * 0.26} height={h * 0.24} fill="#303842" stroke={INK_V4} strokeWidth={6} />
            <line x1={w * 0.13} y1={0} x2={w * 0.13} y2={h * 0.24} stroke="#78808a" strokeWidth={4} />
            <line x1={0} y1={h * 0.12} x2={w * 0.26} y2={h * 0.12} stroke="#78808a" strokeWidth={4} />
          </g>
        ))}

      {/* Ground Floor Door / Shuttered Metal Roll-Up Storefront (for Paro Armado!) */}
      <g transform={`translate(${w * 0.18}, ${-h * 0.38})`}>
        <rect x={0} y={0} width={w * 0.42} height={h * 0.38} fill={shuttered ? '#5d656e' : '#3a2d25'} stroke={INK_V4} strokeWidth={7} />
        {shuttered ? (
          Array.from({ length: 7 }).map((_, r) => (
            <line key={r} x1={4} y1={14 + r * ((h * 0.34) / 7)} x2={w * 0.42 - 4} y2={14 + r * ((h * 0.34) / 7)} stroke="#393f47" strokeWidth={4} />
          ))
        ) : (
          <rect x={8} y={10} width={w * 0.42 - 16} height={h * 0.14} fill="#4d5c6e" stroke={INK_V4} strokeWidth={4} />
        )}
      </g>

      {/* Small Ground Window */}
      <rect x={w * 0.68} y={-h * 0.34} width={w * 0.19} height={h * 0.18} fill={shuttered ? '#2c3138' : '#4a5a6b'} stroke={INK_V4} strokeWidth={6} />
      {/* Subtle ground shadow base */}
      <rect x={-10} y={-2} width={w + 20} height={14} fill="rgba(25,18,14,0.28)" />
    </g>
  );
};

/** Iconic Peruvian Concrete Electric Pole with Dual Crossarms & Swooping Cables (Photo 3!) */
export const UtilityPoleVESV4: React.FC<{ x: number; y: number; h?: number; scale?: number }> = ({
  x,
  y,
  h = 740,
  scale = 1,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Tapered concrete pole */}
    <polygon points={`-11,0 -6,${-h} 6,${-h} 13,0`} fill="#aba8a0" stroke={INK_V4} strokeWidth={6} strokeLinejoin="round" />
    {/* Painted blue/white lower stripe & paper flyer wrapped on pole like Photo 3! */}
    <rect x={-10} y={-220} width={21} height={85} fill="#d9d5cc" stroke={INK_V4} strokeWidth={3} />
    <rect x={-9} y={-205} width={19} height={16} fill="#355b8c" opacity={0.8} />
    {/* Dual wooden/concrete crossarms ("crucetas") + insulators */}
    <rect x={-74} y={-h + 56} width={148} height={14} rx={3} fill="#6e5a47" stroke={INK_V4} strokeWidth={5} />
    <rect x={-56} y={-h + 104} width={112} height={12} rx={3} fill="#6e5a47" stroke={INK_V4} strokeWidth={5} />
    {[-62, -26, 26, 62].map((ix, i) => (
      <circle key={i} cx={ix} cy={-h + 50} r={6} fill="#cfd6de" stroke={INK_V4} strokeWidth={3.5} />
    ))}
  </g>
);

/** Iconic Peruvian Comedor Popular "Surge" Industrial Stove & Giant Steaming Pots (Photo 2!) */
export const SurgeStovePotV4: React.FC<{ x: number; y: number; scale?: number; matPrefix: string }> = ({
  x,
  y,
  scale = 1,
  matPrefix,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Industrial metal stove body in oblique 3/4 view */}
    <polygon points="-245,0 -245,-195 145,-255 145,-48" fill="#2e2d2b" stroke={INK_V4} strokeWidth={8} strokeLinejoin="round" />
    {/* Iconic white enamel "Surge" front panel (directly honoring Photo 2!) */}
    <polygon points="-235,-165 135,-222 135,-138 -235,-82" fill="#ece8df" stroke={INK_V4} strokeWidth={6} strokeLinejoin="round" />
    <text
      x={-55}
      y={-135}
      textAnchor="middle"
      fontFamily="Georgia, serif"
      fontStyle="italic"
      fontWeight={900}
      fontSize={36}
      fill="#2b2725"
      transform="skewY(-8.5)"
    >
      Surge
    </text>
    {/* Stove burner knobs */}
    <circle cx={-165} cy={-110} r={14} fill="#211e1d" stroke="#75726d" strokeWidth={3} />
    <circle cx={68} cy={-146} r={14} fill="#211e1d" stroke="#75726d" strokeWidth={3} />
    {/* Top cast-iron grate surface */}
    <polygon points="-245,-195 -125,-248 240,-298 145,-255" fill="#464543" stroke={INK_V4} strokeWidth={7} strokeLinejoin="round" />

    {/* Back Giant Sooty Aluminum Community Pot (Right/Center) */}
    <g transform="translate(32, -268)">
      <path d="M -86 -108 L -80 10 C -76 28 76 28 80 10 L 86 -108 Z" fill={`url(#${matPrefix}_metalPot)`} stroke={INK_V4} strokeWidth={8} />
      {/* Blackened soot patina near bottom of pot like Photo 2! */}
      <path d="M -82 -32 L -80 10 C -76 28 76 28 80 10 L 82 -32 Z" fill="rgba(24,18,14,0.48)" />
      <ellipse cx={0} cy={-108} rx={86} ry={22} fill="#7d838a" stroke={INK_V4} strokeWidth={7} />
      <ellipse cx={0} cy={-106} rx={72} ry={15} fill="#c49a5c" />
      {/* Side metal pot handles */}
      <path d="M -84 -78 C -106 -76 -106 -46 -82 -44" fill="none" stroke={INK_V4} strokeWidth={7} />
      <path d="M 84 -78 C 106 -76 106 -46 82 -44" fill="none" stroke={INK_V4} strokeWidth={7} />
    </g>

    {/* Front Medium Sooty Aluminum Pot (Left) */}
    <g transform="translate(-128, -225)">
      <path d="M -72 -88 L -66 12 C -62 26 62 26 66 12 L 72 -88 Z" fill={`url(#${matPrefix}_metalPot)`} stroke={INK_V4} strokeWidth={8} />
      <path d="M -68 -24 L -66 12 C -62 26 62 26 66 12 L 68 -24 Z" fill="rgba(24,18,14,0.45)" />
      <ellipse cx={0} cy={-88} rx={72} ry={18} fill="#8b9199" stroke={INK_V4} strokeWidth={7} />
      <ellipse cx={0} cy={-86} rx={58} ry={12} fill="#d9be86" />
    </g>
  </g>
);

/** Vintage 1980s–90s Peruvian Portable AM/FM Radio (Escena 02 — Paro Armado!) */
export const RetroRadio90sV4: React.FC<{ x: number; y: number; scale?: number; active?: boolean }> = ({
  x,
  y,
  scale = 1,
  active = true,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Telescoping metal antenna */}
    <line x1={-68} y1={-64} x2={-115} y2={-172} stroke="#bfc6ce" strokeWidth={6} strokeLinecap="round" />
    <circle cx={-115} cy={-172} r={7} fill="#d6dce3" stroke={INK_V4} strokeWidth={3.5} />
    {/* Carry handle */}
    <path d="M -66 -64 L -56 -96 L 56 -96 L 66 -64" fill="none" stroke="#363940" strokeWidth={10} strokeLinejoin="round" />
    {/* Dark charcoal casing */}
    <rect x={-96} y={-64} width={192} height={116} rx={14} fill="#363940" stroke={INK_V4} strokeWidth={7} />
    {/* Speaker grille left */}
    <rect x={-80} y={-44} width={86} height={78} rx={8} fill="#25272c" stroke={INK_V4} strokeWidth={4} />
    {[0, 1, 2, 3, 4].map((r) => (
      <line key={r} x1={-70} y1={-30 + r * 14} x2={-4} y2={-30 + r * 14} stroke="#525661" strokeWidth={4} />
    ))}
    {/* Illuminated AM/FM tuning dial */}
    <rect x={18} y={-42} width={64} height={36} rx={5} fill={active ? '#f5d882' : '#575c63'} stroke={INK_V4} strokeWidth={4} />
    <line x1={48} y1={-40} x2={48} y2={-8} stroke="#c9362b" strokeWidth={4} />
    {/* Tuning & volume knobs */}
    <circle cx={34} cy={18} r={12} fill="#8a9099" stroke={INK_V4} strokeWidth={4} />
    <circle cx={68} cy={18} r={12} fill="#8a9099" stroke={INK_V4} strokeWidth={4} />
  </g>
);

/** Stacked Burlap Food Sacks (Comedores Populares & Centro de Acopio) */
export const FoodSackV4: React.FC<{ x: number; y: number; scale?: number; label?: string }> = ({
  x,
  y,
  scale = 1,
  label = 'ARROZ',
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <ellipse cx={0} cy={8} rx={68} ry={16} fill="rgba(28,20,14,0.28)" />
    <path
      d="M -56 -110 C -74 -54 -72 4 -48 12 L 48 12 C 72 4 74 -54 56 -110 Z"
      fill="#c9ad7d"
      stroke={INK_V4}
      strokeWidth={7}
      strokeLinejoin="round"
    />
    <path d="M -38 -110 L -46 -134 L 46 -134 L 38 -110 Z" fill="#b89968" stroke={INK_V4} strokeWidth={6} />
    <line x1={-42} y1={-110} x2={42} y2={-110} stroke="#785630" strokeWidth={7} strokeLinecap="round" />
    <text x={0} y={-42} textAnchor="middle" fontFamily="monospace" fontWeight={900} fontSize={20} fill="#593f22" opacity={0.78}>
      {label}
    </text>
  </g>
);
