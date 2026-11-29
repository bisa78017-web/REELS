import React from 'react';

export const INK_V4 = '#211915';

/**
 * SHADO CLIPS V4 — ENVIRONMENT ENGINE V2 MATERIALS & TEXTURES
 * Authentic Peruvian 1970–1992 materials: woven estera reed mats, unfinished Villa El Salvador
 * red brick, raw cement, corrugated calamina metal, coastal sand, Andean lliclla cloth,
 * weathered wood, sooty community pots, Lima "panza de burro" mist & deterministic film grain.
 */
export const MaterialDefsV2: React.FC<{ prefix?: string }> = ({ prefix = 'v4' }) => (
  <defs>
    {/* 1. Woven Peruvian Estera Reed Mat (VES 1970s housing — Photo 1!) */}
    <pattern id={`${prefix}_estera`} width={48} height={48} patternUnits="userSpaceOnUse">
      <rect width={48} height={48} fill="#b8945c" />
      <path d="M 0 12 L 24 0 L 48 12 L 24 24 Z" fill="#cca76e" stroke="#856536" strokeWidth={2} />
      <path d="M 0 36 L 24 24 L 48 36 L 24 48 Z" fill="#a8844d" stroke="#785a2e" strokeWidth={2} />
      <line x1={0} y1={24} x2={48} y2={24} stroke="rgba(90,64,30,0.38)" strokeWidth={2} />
      <line x1={24} y1={0} x2={24} y2={48} stroke="rgba(255,236,190,0.22)" strokeWidth={1.5} />
    </pattern>

    {/* 2. Unfinished Villa El Salvador Exposed Red Brick (Ladrillo King Kong — Photo 3!) */}
    <pattern id={`${prefix}_ladrilloVES`} width={104} height={54} patternUnits="userSpaceOnUse">
      <rect width={104} height={54} fill="#8a8178" />
      <rect x={2} y={2} width={48} height={23} rx={1.5} fill="#a85b42" />
      <rect x={54} y={2} width={48} height={23} rx={1.5} fill="#964e38" />
      <rect x={-24} y={29} width={48} height={23} rx={1.5} fill="#b5674c" />
      <rect x={28} y={29} width={48} height={23} rx={1.5} fill="#9e543d" />
      <rect x={80} y={29} width={48} height={23} rx={1.5} fill="#8f4a36" />
      {/* Subtle mortar speckles & dust */}
      <circle cx={18} cy={14} r={2} fill="rgba(230,215,195,0.16)" />
      <circle cx={72} cy={40} r={2.5} fill="rgba(45,28,20,0.18)" />
    </pattern>

    {/* 3. Raw Unfinished Peruvian Cement / Tarrajeo Wall (organic subtle patina — ZERO polka dots!) */}
    <pattern id={`${prefix}_cemento`} width={320} height={320} patternUnits="userSpaceOnUse">
      <rect width={320} height={320} fill="#bfb8ac" />
      <path d="M 0 0 L 320 0 L 320 140 Q 160 165 0 132 Z" fill="#c7c0b4" opacity={0.45} />
      <path d="M 18 72 Q 110 64 210 82" fill="none" stroke="rgba(78,72,64,0.14)" strokeWidth={3} />
      <path d="M 90 220 Q 195 235 300 212" fill="none" stroke="rgba(68,62,55,0.12)" strokeWidth={2.5} />
      <path d="M 48 160 L 62 195 L 55 228" fill="none" stroke="rgba(60,54,48,0.18)" strokeWidth={2} />
      <path d="M 245 45 L 254 88" fill="none" stroke="rgba(60,54,48,0.15)" strokeWidth={1.8} />
    </pattern>

    {/* 4. Corrugated Galvanized Metal Roof (Calamina Acanalada) */}
    <pattern id={`${prefix}_calamina`} width={28} height={60} patternUnits="userSpaceOnUse">
      <rect width={28} height={60} fill="#878d94" />
      <rect x={0} y={0} width={11} height={60} fill="#a3a9b0" />
      <rect x={14} y={0} width={7} height={60} fill="#6c7178" />
      <rect x={4} y={18} width={6} height={18} fill="rgba(148,92,58,0.22)" />
    </pattern>

    {/* 5. Weathered Community Wood Planks */}
    <pattern id={`${prefix}_madera`} width={140} height={56} patternUnits="userSpaceOnUse">
      <rect width={140} height={56} fill="#855a37" />
      <rect x={0} y={0} width={140} height={26} fill="#946741" />
      <line x1={0} y1={27} x2={140} y2={27} stroke="#4f331d" strokeWidth={3} />
      <path d="M 14 12 Q 65 8 118 15" fill="none" stroke="rgba(60,36,18,0.26)" strokeWidth={2.5} />
      <path d="M 28 42 Q 80 46 128 39" fill="none" stroke="rgba(235,198,150,0.16)" strokeWidth={2} />
    </pattern>

    {/* 6. Coastal Lima Sand & Dust Ground */}
    <pattern id={`${prefix}_arena`} width={180} height={120} patternUnits="userSpaceOnUse">
      <rect width={180} height={120} fill="#c9ae85" />
      <path d="M 0 42 Q 45 30 90 42 T 180 42" fill="none" stroke="rgba(148,118,78,0.24)" strokeWidth={6} />
      <path d="M 0 96 Q 45 86 90 96 T 180 96" fill="none" stroke="rgba(245,232,204,0.22)" strokeWidth={5} />
      <circle cx={28} cy={22} r={2.4} fill="#8c6e46" opacity={0.35} />
      <circle cx={112} cy={66} r={3} fill="#785e3c" opacity={0.3} />
      <circle cx={154} cy={18} r={2} fill="#f2e4c8" opacity={0.4} />
      <circle cx={68} cy={104} r={2.2} fill="#8a6c45" opacity={0.32} />
    </pattern>

    {/* 7. Traditional Peruvian Andean Woven Cloth (Lliclla — Photo 2!) */}
    <pattern id={`${prefix}_lliclla`} width={40} height={40} patternUnits="userSpaceOnUse">
      <rect width={40} height={40} fill="#9e2f2b" />
      <rect x={0} y={6} width={40} height={6} fill="#e6b03c" />
      <rect x={0} y={16} width={40} height={8} fill="#253b61" />
      <polygon points="8,20 14,16 20,20 14,24" fill="#f5ede0" />
      <polygon points="28,20 34,16 40,20 34,24" fill="#f5ede0" />
      <rect x={0} y={29} width={40} height={5} fill="#3d734b" />
    </pattern>

    {/* 8. María Elena Iconic March Horizontal-Striped Shirt (Photo 4!) */}
    <pattern id={`${prefix}_stripesME`} width={24} height={18} patternUnits="userSpaceOnUse">
      <rect width={24} height={18} fill="#ede6d8" />
      <rect x={0} y={0} width={24} height={8} fill="#3c3734" />
    </pattern>

    {/* 9. Sooty Aluminum Community Cooking Pot Gradient (Photo 2!) */}
    <linearGradient id={`${prefix}_metalPot`} x1="0" y1="0" x2="1" y2="0.45">
      <stop offset="0%" stopColor="#cfd4d9" />
      <stop offset="45%" stopColor="#8b9199" />
      <stop offset="82%" stopColor="#4f5257" />
      <stop offset="100%" stopColor="#262321" />
    </linearGradient>

    {/* 10. Lima Coastal Overcast Mist ("Panza de Burro") */}
    <linearGradient id={`${prefix}_fogLima`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#cfd3d6" stopOpacity={0.62} />
      <stop offset="65%" stopColor="#dcd8cf" stopOpacity={0.28} />
      <stop offset="100%" stopColor="#d6cab8" stopOpacity={0} />
    </linearGradient>

    {/* 11. Strong Directional Side Window Daylight Shaft (Comedor Popular — Photo 2!) */}
    <linearGradient id={`${prefix}_windowShaft`} x1="0" y1="0" x2="1" y2="0.65">
      <stop offset="0%" stopColor="#fff8e3" stopOpacity={0.58} />
      <stop offset="55%" stopColor="#f5e6c4" stopOpacity={0.2} />
      <stop offset="100%" stopColor="#f5e6c4" stopOpacity={0} />
    </linearGradient>

    {/* 12. Warm Golden Memorial Radiance (Escena 18 Legacy!) */}
    <radialGradient id={`${prefix}_memorialGlow`} cx="50%" cy="42%" r="58%">
      <stop offset="0%" stopColor="#f5d58c" stopOpacity={0.62} />
      <stop offset="55%" stopColor="#c97d42" stopOpacity={0.22} />
      <stop offset="100%" stopColor="#2a1e19" stopOpacity={0} />
    </radialGradient>

    {/* 13. Ground Contact Ambient Occlusion Gradient */}
    <linearGradient id={`${prefix}_aoGround`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="rgba(26,18,12,0.34)" />
      <stop offset="100%" stopColor="rgba(26,18,12,0)" />
    </linearGradient>
  </defs>
);

/** Subtle Deterministic Film Grain & Coastal Dust Layer (L6 — lightweight & organic!) */
export const DocumentaryAtmosphereL6: React.FC<{
  frame: number;
  mode?: 'dust' | 'mist' | 'steam' | 'memorial' | 'night';
  windSpeed?: number;
}> = ({ frame, mode = 'dust', windSpeed = 1.0 }) => {
  const particleColor =
    mode === 'steam'
      ? 'rgba(255,252,245,0.38)'
      : mode === 'memorial'
      ? 'rgba(255,228,150,0.48)'
      : mode === 'night'
      ? 'rgba(170,195,220,0.2)'
      : mode === 'mist'
      ? 'rgba(235,232,226,0.35)'
      : 'rgba(232,206,162,0.45)';

  return (
    <g pointerEvents="none">
      {/* Drifting coastal dust / warm memorial motes */}
      {Array.from({ length: 18 }).map((_, i) => {
        const seed = i * 97 + 13;
        const px = ((seed * 31 + frame * (0.9 + (i % 4) * 0.45) * windSpeed) % 1260) - 90;
        const py = 180 + ((seed * 23 + Math.sin(frame * 0.035 + i) * 42) % 1460);
        const r = mode === 'steam' ? 14 + (i % 4) * 8 : 2.4 + (i % 3) * 1.4;
        const op = 0.22 + 0.45 * (0.5 + 0.5 * Math.sin(frame * 0.05 + i * 1.9));
        return <circle key={i} cx={px} cy={py} r={r} fill={particleColor} opacity={op} />;
      })}
      {/* Deterministic subtle film grain speckles */}
      {Array.from({ length: 28 }).map((_, g) => {
        const gx = ((g * 317 + frame * 53) % 1080);
        const gy = ((g * 491 + frame * 79) % 1920);
        return <rect key={`g${g}`} x={gx} y={gy} width={3} height={3} fill={g % 2 === 0 ? 'rgba(255,250,240,0.08)' : 'rgba(18,14,10,0.09)'} />;
      })}
    </g>
  );
};

/** Organic Rising Steam Plumes above Comedor Popular Cooking Pots (Photo 2!) */
export const CookingSteamV4: React.FC<{ x: number; y: number; frame: number; scale?: number }> = ({
  x,
  y,
  frame,
  scale = 1,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} pointerEvents="none">
    {[0, 1, 2, 3, 4].map((i) => {
      const cycle = ((frame * 1.6 + i * 32) % 160) / 160;
      const sx = Math.sin(cycle * Math.PI * 2 + i * 1.4) * 28 + (i - 2) * 18;
      const sy = -cycle * 210;
      const r = 18 + cycle * 42;
      const op = Math.sin(cycle * Math.PI) * 0.42;
      return <circle key={i} cx={sx} cy={sy} r={r} fill="#fffdf8" opacity={op} />;
    })}
  </g>
);
