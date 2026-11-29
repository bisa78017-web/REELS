import React from 'react';
import { CamKey, Camera2D, ImpactKick, ParallaxLayer, ZoomPunch } from '../components/Camera2D';

export const INK_V6 = '#1f1916';

/**
 * SHADO CLIPS V6 — 3-LAYER VISUAL DEPTH ENGINE (BG / MG / FG)
 * Core principle:
 *  - Every scene has 3 unmistakable spatial planes separated by scale, overlap, tonal value & parallax:
 *      1. Background (depth ~0.35, low contrast atmospheric haze)
 *      2. Midground  (depth = 1.00, where hero characters live INSIDE the environment)
 *      3. Foreground (depth ~1.58, dark framing elements partially occluding edges/midground)
 *  - Uses Camera2D v2 with real pan + zoom parallax (zoomParallax > 0).
 */

export const DepthBG: React.FC<{ depth?: number; zoomParallax?: number; children: React.ReactNode }> = ({
  depth = 0.36,
  zoomParallax = 0.24,
  children,
}) => (
  <ParallaxLayer depth={depth} zoomParallax={zoomParallax}>
    {children}
  </ParallaxLayer>
);

export const DepthMG: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ParallaxLayer depth={1.0} zoomParallax={0}>
    {children}
  </ParallaxLayer>
);

export const DepthFG: React.FC<{ depth?: number; zoomParallax?: number; children: React.ReactNode }> = ({
  depth = 1.56,
  zoomParallax = 0.30,
  children,
}) => (
  <ParallaxLayer depth={depth} zoomParallax={zoomParallax}>
    {children}
  </ParallaxLayer>
);

export const DepthStageV6: React.FC<{
  keys: CamKey[];
  kicks?: ImpactKick[];
  punches?: ZoomPunch[];
  livingDrift?: number;
  vignette?: number;
  tint?: string;
  idPrefix: string;
  children: React.ReactNode;
}> = ({ keys, kicks, punches, livingDrift = 0.35, vignette = 0.26, tint, idPrefix, children }) => (
  <Camera2D keys={keys} kicks={kicks} punches={punches} livingDrift={livingDrift} vignette={vignette} tint={tint}>
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ display: 'block', overflow: 'visible' }}
    >
      <MaterialsV6Defs prefix={idPrefix} />
      {children}
    </svg>
  </Camera2D>
);

/** Reusable gradients & atmospheric shaders for Amazonia & 1971 Aviation (V6) */
export const MaterialsV6Defs: React.FC<{ prefix?: string }> = ({ prefix = 'v6' }) => (
  <defs>
    {/* Warm Amazonian clearing sky (Ref 3) */}
    <linearGradient id={`${prefix}_skyJungleWarm`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#f5eea8" />
      <stop offset="38%" stopColor="#d9e6b3" />
      <stop offset="76%" stopColor="#9ec2a8" />
      <stop offset="100%" stopColor="#6a9685" />
    </linearGradient>

    {/* Misty deep emerald jungle tunnel sky (Ref 4) */}
    <linearGradient id={`${prefix}_skyRiverMist`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#d9f2e6" />
      <stop offset="35%" stopColor="#88c2b0" />
      <stop offset="75%" stopColor="#356e62" />
      <stop offset="100%" stopColor="#163632" />
    </linearGradient>

    {/* Golden morning Panguana / Cabin haze (Ref 5) */}
    <linearGradient id={`${prefix}_skyGoldenHaze`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#f5eed0" />
      <stop offset="42%" stopColor="#dfe2bd" />
      <stop offset="78%" stopColor="#9eb388" />
      <stop offset="100%" stopColor="#5d7352" />
    </linearGradient>

    {/* Brooding 1971 Storm Sky (Ref 1) */}
    <linearGradient id={`${prefix}_skyStorm`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#262c34" />
      <stop offset="34%" stopColor="#46505c" />
      <stop offset="68%" stopColor="#6d7882" />
      <stop offset="100%" stopColor="#34453f" />
    </linearGradient>

    {/* Warm Christmas Departure Sky (Lima -> Pucallpa) */}
    <linearGradient id={`${prefix}_skyCabinWarm`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#fde7a4" />
      <stop offset="55%" stopColor="#e6f2de" />
      <stop offset="100%" stopColor="#a7c9b8" />
    </linearGradient>

    {/* Atmospheric mist veil (separates BG from MG!) */}
    <linearGradient id={`${prefix}_mistVeil`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#eef5dc" stopOpacity={0.58} />
      <stop offset="55%" stopColor="#b8d9c8" stopOpacity={0.28} />
      <stop offset="100%" stopColor="#3b6356" stopOpacity={0} />
    </linearGradient>

    {/* Storm fog mist veil (Ref 1) */}
    <linearGradient id={`${prefix}_stormMist`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#d8e0e6" stopOpacity={0.05} />
      <stop offset="55%" stopColor="#cfd9df" stopOpacity={0.34} />
      <stop offset="100%" stopColor="#e8eef2" stopOpacity={0.72} />
    </linearGradient>

    {/* Diagonal sunbeam shaft filtering through canopy */}
    <linearGradient id={`${prefix}_sunShaft`} x1="0" y1="0" x2="0.45" y2="1">
      <stop offset="0%" stopColor="#fff9d6" stopOpacity={0.38} />
      <stop offset="55%" stopColor="#e8f0b8" stopOpacity={0.14} />
      <stop offset="100%" stopColor="#c4d9a0" stopOpacity={0} />
    </linearGradient>

    {/* River water dark teal reflection (Ref 4) */}
    <linearGradient id={`${prefix}_riverTeal`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#63aba0" />
      <stop offset="30%" stopColor="#2c6b66" />
      <stop offset="68%" stopColor="#143d3d" />
      <stop offset="100%" stopColor="#0b2224" />
    </linearGradient>

    {/* River water warm golden reflection (Ref 5) */}
    <linearGradient id={`${prefix}_riverGolden`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#c9a56d" />
      <stop offset="32%" stopColor="#856b43" />
      <stop offset="68%" stopColor="#423d28" />
      <stop offset="100%" stopColor="#1c2118" />
    </linearGradient>

    {/* Fuselage aluminum metallic sheen (Ref 1) */}
    <linearGradient id={`${prefix}_planeMetal`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#cfd6dc" />
      <stop offset="38%" stopColor="#9aa4ad" />
      <stop offset="72%" stopColor="#5e6873" />
      <stop offset="100%" stopColor="#353c45" />
    </linearGradient>

    {/* Cabin ceiling warm strip (Ref 2) */}
    <linearGradient id={`${prefix}_cabinGlow`} x1="0" y1="0" x2="1" y2="0.3">
      <stop offset="0%" stopColor="#ffe599" />
      <stop offset="65%" stopColor="#f5c66b" />
      <stop offset="100%" stopColor="#d99a4a" />
    </linearGradient>

    {/* Thatched palm roof texture (Ref 5) */}
    <pattern id={`${prefix}_thatch`} width={24} height={28} patternUnits="userSpaceOnUse">
      <rect width={24} height={28} fill="#8a744e" />
      <line x1={3} y1={0} x2={1} y2={28} stroke="#635032" strokeWidth={2.2} />
      <line x1={10} y1={0} x2={9} y2={28} stroke="#ab946a" strokeWidth={2} />
      <line x1={17} y1={0} x2={15} y2={28} stroke="#59472b" strokeWidth={2.4} />
      <line x1={22} y1={0} x2={21} y2={28} stroke="#9e875e" strokeWidth={1.8} />
    </pattern>

    {/* Weathered tropical wood planks */}
    <pattern id={`${prefix}_wood`} width={110} height={44} patternUnits="userSpaceOnUse">
      <rect width={110} height={44} fill="#6e4b30" />
      <rect x={0} y={0} width={110} height={20} fill="#7d5638" />
      <line x1={0} y1={21} x2={110} y2={21} stroke="#3b2616" strokeWidth={2.5} />
      <path d="M 12 10 Q 55 6 98 12" fill="none" stroke="rgba(40,22,10,0.28)" strokeWidth={2} />
    </pattern>

    {/* Soft contact shadow radial gradient */}
    <radialGradient id={`${prefix}_contactShadow`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="rgba(10,18,14,0.58)" />
      <stop offset="65%" stopColor="rgba(10,18,14,0.24)" />
      <stop offset="100%" stopColor="rgba(10,18,14,0)" />
    </radialGradient>
  </defs>
);

/** Subtle jungle mist particles, raindrops or fireflies (atmospheric glue between layers!) */
export const AtmosphereParticlesV6: React.FC<{
  frame: number;
  mode: 'jungleMist' | 'stormRain' | 'riverMotes' | 'goldenHaze' | 'nightFireflies';
}> = ({ frame, mode }) => {
  if (mode === 'stormRain') {
    return (
      <g pointerEvents="none">
        {Array.from({ length: 34 }).map((_, i) => {
          const rx = ((i * 97 + frame * 26) % 1360) - 140;
          const ry = ((i * 173 + frame * 54) % 2160) - 120;
          const len = 46 + (i % 4) * 18;
          return (
            <line
              key={i}
              x1={rx}
              y1={ry}
              x2={rx - len * 0.32}
              y2={ry + len}
              stroke="rgba(220,234,245,0.44)"
              strokeWidth={i % 3 === 0 ? 3.2 : 1.8}
              strokeLinecap="round"
            />
          );
        })}
      </g>
    );
  }

  const col =
    mode === 'goldenHaze'
      ? 'rgba(255,244,196,0.52)'
      : mode === 'nightFireflies'
      ? 'rgba(224,248,140,0.68)'
      : mode === 'riverMotes'
      ? 'rgba(205,245,232,0.40)'
      : 'rgba(235,248,218,0.36)';

  return (
    <g pointerEvents="none">
      {Array.from({ length: 18 }).map((_, i) => {
        const px = ((i * 127 + frame * (0.7 + (i % 3) * 0.35)) % 1260) - 90;
        const py = 160 + ((i * 191 + Math.sin(frame * 0.035 + i * 1.4) * 38) % 1580);
        const r = mode === 'nightFireflies' ? 3.2 + (i % 3) * 1.5 : 2.6 + (i % 4) * 1.6;
        const op = 0.22 + 0.55 * (0.5 + 0.5 * Math.sin(frame * 0.055 + i * 2.1));
        return <circle key={i} cx={px} cy={py} r={r} fill={col} opacity={op} />;
      })}
    </g>
  );
};
