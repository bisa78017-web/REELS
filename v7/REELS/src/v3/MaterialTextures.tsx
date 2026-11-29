import React from 'react';

export const INK_V3 = '#231b17';

/**
 * SHADO CLIPS — MaterialTextures & Atmospheric Patterns V1
 * Reusable SVG <defs> for 1995-1999 period interiors, stone, brick, wood, wallpaper, marble & CRT scanlines.
 */
export const MaterialDefsV3: React.FC<{ prefix?: string }> = ({ prefix = 'v3' }) => (
  <defs>
    {/* 1. Aged 90s Sage-Green Kitchen Wallpaper (striped with subtle warm fiber variation) */}
    <pattern id={`${prefix}_sageWall`} width={68} height={68} patternUnits="userSpaceOnUse">
      <rect width={68} height={68} fill="#9eb5a3" />
      <rect width={34} height={68} fill="#90a896" />
      <line x1={34} y1={0} x2={34} y2={68} stroke="rgba(255,250,235,0.16)" strokeWidth={2} />
      <circle cx={17} cy={22} r={2.2} fill="rgba(255,248,225,0.14)" />
      <circle cx={51} cy={54} r={2.2} fill="rgba(40,60,45,0.09)" />
    </pattern>

    {/* 2. Classic 90s Terracotta Urban Brick Wall with subtle color variation per brick */}
    <pattern id={`${prefix}_brickRed`} width={120} height={64} patternUnits="userSpaceOnUse">
      <rect width={120} height={64} fill="#5e3a32" />
      <rect x={2} y={2} width={56} height={28} rx={3} fill="#a85642" />
      <rect x={62} y={2} width={56} height={28} rx={3} fill="#984b39" />
      <rect x={-28} y={34} width={56} height={28} rx={3} fill="#9e503d" />
      <rect x={32} y={34} width={56} height={28} rx={3} fill="#b2604b" />
      <rect x={92} y={34} width={56} height={28} rx={3} fill="#944736" />
    </pattern>

    {/* 3. Dark Night Urban Brick (Arrest Scene) */}
    <pattern id={`${prefix}_brickNight`} width={120} height={64} patternUnits="userSpaceOnUse">
      <rect width={120} height={64} fill="#1f1b2b" />
      <rect x={2} y={2} width={56} height={28} rx={3} fill="#3d2d3b" />
      <rect x={62} y={2} width={56} height={28} rx={3} fill="#332634" />
      <rect x={-28} y={34} width={56} height={28} rx={3} fill="#382a38" />
      <rect x={32} y={34} width={56} height={28} rx={3} fill="#443242" />
      <rect x={92} y={34} width={56} height={28} rx={3} fill="#312432" />
    </pattern>

    {/* 4. Rich Mahogany / Oak Wood Panelling (Bank & Cornell Office) */}
    <pattern id={`${prefix}_woodPanel`} width={140} height={140} patternUnits="userSpaceOnUse">
      <rect width={140} height={140} fill="#7d4e2d" />
      <rect x={12} y={12} width={116} height={116} rx={4} fill="#8f5b36" stroke="#57341c" strokeWidth={5} />
      <rect x={22} y={22} width={96} height={96} rx={2} fill="#835230" stroke="#a66f46" strokeWidth={2.5} />
    </pattern>

    {/* 5. Bank Beige Limestone Blocks */}
    <pattern id={`${prefix}_stoneBank`} width={160} height={84} patternUnits="userSpaceOnUse">
      <rect width={160} height={84} fill="#c4b8a3" />
      <rect x={2} y={2} width={76} height={38} rx={2} fill="#e6dcc9" />
      <rect x={82} y={2} width={76} height={38} rx={2} fill="#ded3be" />
      <rect x={-38} y={44} width={76} height={38} rx={2} fill="#e2d7c3" />
      <rect x={42} y={44} width={76} height={38} rx={2} fill="#eae1cf" />
      <rect x={122} y={44} width={76} height={38} rx={2} fill="#dad0bc" />
    </pattern>

    {/* 6. Distressed Blue-Gray Interrogation Plaster with Subtle Grime */}
    <pattern id={`${prefix}_plasterCold`} width={180} height={180} patternUnits="userSpaceOnUse">
      <rect width={180} height={180} fill="#4b5966" />
      <rect x={0} y={0} width={180} height={90} fill="rgba(255,255,255,0.03)" />
      <path d="M 24 38 L 46 56 L 38 78" fill="none" stroke="rgba(20,28,36,0.28)" strokeWidth={2.5} />
      <circle cx={130} cy={120} r={24} fill="rgba(25,35,44,0.12)" />
    </pattern>

    {/* 7. CRT Television Scanlines Overlay */}
    <pattern id={`${prefix}_crtScan`} width={8} height={8} patternUnits="userSpaceOnUse">
      <rect width={8} height={4} fill="rgba(0,0,0,0)" />
      <rect y={4} width={8} height={4} fill="rgba(10,20,38,0.22)" />
    </pattern>

    {/* 8. Volumetric Overhead Warm Light Cone */}
    <linearGradient id={`${prefix}_warmCone`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#fff4c4" stopOpacity={0.55} />
      <stop offset="65%" stopColor="#ffe599" stopOpacity={0.18} />
      <stop offset="100%" stopColor="#ffe599" stopOpacity={0} />
    </linearGradient>

    {/* 9. Dramatic Cold Focal Spotlight Cone (Interrogation Room) */}
    <linearGradient id={`${prefix}_spotCone`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#eef7ff" stopOpacity={0.52} />
      <stop offset="70%" stopColor="#c4dcf2" stopOpacity={0.16} />
      <stop offset="100%" stopColor="#c4dcf2" stopOpacity={0} />
    </linearGradient>

    {/* 10. Window Daylight Sunbeam */}
    <linearGradient id={`${prefix}_sunShaft`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#fff9db" stopOpacity={0.44} />
      <stop offset="100%" stopColor="#fff9db" stopOpacity={0} />
    </linearGradient>

    {/* 11. Cold Blue CRT TV Ambient Glow */}
    <radialGradient id={`${prefix}_tvGlow`} cx="50%" cy="50%" r="55%">
      <stop offset="0%" stopColor="#66c2ff" stopOpacity={0.45} />
      <stop offset="100%" stopColor="#1e3c6b" stopOpacity={0} />
    </radialGradient>

    {/* 12. Floor Ambient Occlusion Shadow Gradient */}
    <linearGradient id={`${prefix}_aoDown`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="rgba(22,16,12,0.34)" />
      <stop offset="100%" stopColor="rgba(22,16,12,0)" />
    </linearGradient>
  </defs>
);

/** Floating Dust Motes / Atmospheric Particles Layer (L6 secondary life!) */
export const DustMotesL6: React.FC<{ frame: number; count?: number; color?: string; areaY?: [number, number] }> = ({
  frame,
  count = 14,
  color = 'rgba(255,248,215,0.55)',
  areaY = [320, 1380],
}) => (
  <g pointerEvents="none">
    {Array.from({ length: count }).map((_, i) => {
      const x = ((i * 197 + frame * (0.45 + (i % 3) * 0.25)) % 1240) - 80;
      const y = areaY[0] + ((i * 131 + Math.sin(frame * 0.04 + i) * 45) % (areaY[1] - areaY[0]));
      const r = 2.5 + (i % 4) * 1.4;
      const alpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(frame * 0.06 + i * 1.7));
      return <circle key={i} cx={x} cy={y} r={r} fill={color} opacity={alpha} />;
    })}
  </g>
);

