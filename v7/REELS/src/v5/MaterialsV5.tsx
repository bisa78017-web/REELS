import React from 'react';

export const INK_V5 = '#1a181c';

/**
 * SHADO CLIPS V5 — PSYCHOLOGICAL & 19TH-CENTURY PARIS MATERIALS ENGINE
 * Refined muted palette: slate blue-gray, aged ivory parchment, dark French walnut,
 * clinical sage-slate, antique muted gold, soft obsidian, minimal crimson accent.
 * Designed for atmospheric chiaroscuro & surreal existential storytelling (ZERO gore/comedy).
 */
export const MaterialDefsV5: React.FC<{ prefix?: string }> = ({ prefix = 'v5' }) => (
  <defs>
    {/* 1. Parisian Haussmann Cream Limestone Ashlar Facade (1880) */}
    <pattern id={`${prefix}_haussmann`} width={140} height={70} patternUnits="userSpaceOnUse">
      <rect width={140} height={70} fill="#b8b2a6" />
      <rect x={1} y={1} width={68} height={33} fill="#cdc7ba" />
      <rect x={71} y={1} width={68} height={33} fill="#c4beb0" />
      <rect x={-34} y={36} width={68} height={33} fill="#c8c2b4" />
      <rect x={36} y={36} width={68} height={33} fill="#d2ccc0" />
      <rect x={106} y={36} width={68} height={33} fill="#c1bbb0" />
      <line x1={0} y1={35} x2={140} y2={35} stroke="rgba(60,58,54,0.22)" strokeWidth={1.8} />
    </pattern>

    {/* 2. Wet 19th-Century Parisian Cobblestones ("Pavés de Paris") */}
    <pattern id={`${prefix}_cobble`} width={80} height={44} patternUnits="userSpaceOnUse">
      <rect width={80} height={44} fill="#363c45" />
      <rect x={3} y={3} width={34} height={17} rx={5} fill="#4b525e" />
      <rect x={42} y={3} width={35} height={17} rx={5} fill="#434a54" />
      <rect x={-16} y={24} width={36} height={17} rx={5} fill="#464d59" />
      <rect x={24} y={24} width={34} height={17} rx={5} fill="#505866" />
      <rect x={62} y={24} width={34} height={17} rx={5} fill="#414852" />
    </pattern>

    {/* 3. Aged 1880s French Clinical Consultation Room Wallpaper (Muted Sage-Slate Stripe) */}
    <pattern id={`${prefix}_studyWall`} width={96} height={96} patternUnits="userSpaceOnUse">
      <rect width={96} height={96} fill="#505e59" />
      <rect x={0} y={0} width={48} height={96} fill="#485651" />
      <line x1={48} y1={0} x2={48} y2={96} stroke="rgba(220,214,196,0.1)" strokeWidth={2} />
      <path d="M 24 22 L 29 32 L 24 42 L 19 32 Z" fill="rgba(225,218,200,0.08)" />
      <path d="M 72 64 L 77 74 L 72 84 L 67 74 Z" fill="rgba(225,218,200,0.07)" />
    </pattern>

    {/* 4. Dark 19th-Century French Walnut Wood Panelling */}
    <pattern id={`${prefix}_walnut`} width={150} height={150} patternUnits="userSpaceOnUse">
      <rect width={150} height={150} fill="#3d2b20" />
      <rect x={14} y={14} width={122} height={122} rx={3} fill="#4a3427" stroke="#261912" strokeWidth={5} />
      <rect x={24} y={24} width={102} height={102} rx={2} fill="#422e22" stroke="rgba(165,126,90,0.22)" strokeWidth={2} />
    </pattern>

    {/* 5. Aged Ivory Medical Parchment (Archives de Neurologie · 1882) */}
    <pattern id={`${prefix}_parchment`} width={240} height={240} patternUnits="userSpaceOnUse">
      <rect width={240} height={240} fill="#e6decb" />
      <path d="M 0 60 Q 120 52 240 62" fill="none" stroke="rgba(120,104,80,0.12)" strokeWidth={2.5} />
      <path d="M 0 180 Q 120 190 240 176" fill="none" stroke="rgba(120,104,80,0.1)" strokeWidth={2} />
      <circle cx={68} cy={125} r={44} fill="rgba(145,122,90,0.06)" />
    </pattern>

    {/* 6. Existential Psychological Dark Void Backdrop */}
    <radialGradient id={`${prefix}_voidBg`} cx="50%" cy="44%" r="64%">
      <stop offset="0%" stopColor="#233042" />
      <stop offset="56%" stopColor="#141a24" />
      <stop offset="100%" stopColor="#090b10" />
    </radialGradient>

    {/* 7. Soft Melancholic Parisian Window Side-Light Beam */}
    <linearGradient id={`${prefix}_windowLight`} x1="0" y1="0" x2="1" y2="0.65">
      <stop offset="0%" stopColor="#e8eef2" stopOpacity={0.46} />
      <stop offset="55%" stopColor="#c5d1db" stopOpacity={0.16} />
      <stop offset="100%" stopColor="#c5d1db" stopOpacity={0} />
    </linearGradient>

    {/* 8. Warm 1880s Brass Study Oil Lamp Chiaroscuro Pool */}
    <radialGradient id={`${prefix}_lampWarm`} cx="50%" cy="50%" r="54%">
      <stop offset="0%" stopColor="#f7d694" stopOpacity={0.54} />
      <stop offset="52%" stopColor="#c98e42" stopOpacity={0.18} />
      <stop offset="100%" stopColor="#241912" stopOpacity={0} />
    </radialGradient>

    {/* 9. Ethereal Ivory-Slate Rim Glow for Hollow Existential Silhouettes */}
    <radialGradient id={`${prefix}_hollowGlow`} cx="50%" cy="45%" r="52%">
      <stop offset="0%" stopColor="#d9e4ee" stopOpacity={0.34} />
      <stop offset="60%" stopColor="#6f87a1" stopOpacity={0.1} />
      <stop offset="100%" stopColor="#0d1118" stopOpacity={0} />
    </radialGradient>

    {/* 10. Parisian Street Morning Mist */}
    <linearGradient id={`${prefix}_parisFog`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#c7d0d9" stopOpacity={0.55} />
      <stop offset="70%" stopColor="#b0bcc7" stopOpacity={0.22} />
      <stop offset="100%" stopColor="#3c4450" stopOpacity={0} />
    </linearGradient>
  </defs>
);

/** Subtle Atmospheric Film Grain, Floating Dust & Breath Vapor (L6 — deterministic!) */
export const ParisAtmosphereL6: React.FC<{
  frame: number;
  mode?: 'clinical' | 'parisFog' | 'void' | 'studyWarm';
}> = ({ frame, mode = 'clinical' }) => {
  const col =
    mode === 'studyWarm'
      ? 'rgba(247,220,165,0.42)'
      : mode === 'void'
      ? 'rgba(195,214,235,0.34)'
      : mode === 'parisFog'
      ? 'rgba(220,228,236,0.32)'
      : 'rgba(232,238,242,0.36)';

  return (
    <g pointerEvents="none">
      {Array.from({ length: 16 }).map((_, i) => {
        const s = i * 89 + 17;
        const px = ((s * 37 + frame * (0.42 + (i % 3) * 0.2)) % 1240) - 80;
        const py = 180 + ((s * 29 + Math.sin(frame * 0.03 + i) * 38) % 1460);
        const r = mode === 'parisFog' ? 14 + (i % 4) * 9 : 2.1 + (i % 3) * 1.2;
        const op = 0.18 + 0.42 * (0.5 + 0.5 * Math.sin(frame * 0.045 + i * 1.7));
        return <circle key={i} cx={px} cy={py} r={r} fill={col} opacity={op} />;
      })}
      {/* Deterministic subtle 19th-century archival grain */}
      {Array.from({ length: 26 }).map((_, g) => {
        const gx = (g * 331 + frame * 47) % 1080;
        const gy = (g * 503 + frame * 71) % 1920;
        return (
          <rect
            key={`gr${g}`}
            x={gx}
            y={gy}
            width={2.6}
            height={2.6}
            fill={g % 2 === 0 ? 'rgba(255,250,242,0.07)' : 'rgba(10,12,16,0.09)'}
          />
        );
      })}
    </g>
  );
};
