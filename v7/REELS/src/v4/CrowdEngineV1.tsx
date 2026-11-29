import React from 'react';
import { INK_V4 } from './MaterialsV2';

/**
 * SHADO CLIPS V4 — CROWD ENGINE V1 (UPGRADED DENSE DOCUMENTARY EDITION)
 * Deterministic 3-LOD Peruvian crowd generator (ZERO Math.random(), ZERO empty grid gaps!)
 * Powers:
 *  - Escena 11 (Marcha por la Paz — multi-depth cohesive marching column + fluttering white flags)
 *  - Escena 17 (El Duelo Colectivo — dense wall-to-wall sea of mourners filling VES avenue, Photo 5!)
 */

function seeded(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

const SKIN_TONES = ['#8c573c', '#b8825d', '#cf9a74', '#dfa882', '#9e6948', '#c48d67', '#e3b996'];
const CLOTH_TONES = ['#b5523c', '#3b5c78', '#4d6b52', '#8c6945', '#d9d2c5', '#5c4b66', '#a87d39', '#38414d', '#7d4444', '#c9b89c'];
const HAIR_TONES = ['#1c1715', '#29211e', '#1f1a18', '#382e29', '#7d828a'];

/** Cohesive Multi-Row Marching Column with Fluttering White Peace Flags (Escena 11!) */
export const MarchCrowdV4: React.FC<{
  frame: number;
  seedBase?: number;
}> = ({ frame, seedBase = 411 }) => {
  const rows = [
    { y: 1125, count: 16, sc: 0.44, mist: 0.25, flagR: 0.42 },
    { y: 1215, count: 14, sc: 0.58, mist: 0.1, flagR: 0.5 },
    { y: 1320, count: 11, sc: 0.74, mist: 0.0, flagR: 0.48 },
  ];

  return (
    <g>
      {rows.map((row, rIdx) => (
        <g key={rIdx}>
          {Array.from({ length: row.count }).map((_, i) => {
            const s = seedBase + rIdx * 97 + i * 19;
            const px = -40 + (i / (row.count - 1)) * 1160 + (seeded(s + 1) - 0.5) * 42;
            const py = row.y + (seeded(s + 2) - 0.5) * 30;
            const skin = SKIN_TONES[Math.floor(seeded(s + 3) * SKIN_TONES.length)];
            const cloth = CLOTH_TONES[Math.floor(seeded(s + 4) * CLOTH_TONES.length)];
            const hair = HAIR_TONES[Math.floor(seeded(s + 5) * HAIR_TONES.length)];
            const hasFlag = seeded(s + 6) < row.flagR;
            const bob = Math.abs(Math.sin(frame * 0.16 + seeded(s + 7) * 6.28)) * -7;
            const wave = Math.sin(frame * 0.15 + i * 1.3 + rIdx) * 11;

            return (
              <g key={i} transform={`translate(${px}, ${py + bob}) scale(${row.sc})`}>
                <ellipse cx={0} cy={4} rx={44} ry={10} fill="rgba(22,16,12,0.22)" />
                {hasFlag && (
                  <g transform="translate(36, -155)">
                    <line x1={0} y1={55} x2={4} y2={-188} stroke="#63462a" strokeWidth={7} />
                    <path
                      d={`M 4 -186 Q 64 ${-198 + wave} 124 ${-180 - wave * 0.6} L 120 ${-108 - wave * 0.6} Q 62 ${-120 + wave} 4 -112 Z`}
                      fill="#fbf9f3"
                      stroke={INK_V4}
                      strokeWidth={5.5}
                    />
                  </g>
                )}
                <line x1={-12} y1={-75} x2={-16} y2={0} stroke="#2a2d33" strokeWidth={16} strokeLinecap="round" />
                <line x1={12} y1={-75} x2={16} y2={0} stroke="#2a2d33" strokeWidth={16} strokeLinecap="round" />
                <path d="M -42 -155 C -38 -172 38 -172 42 -155 L 46 -68 L -46 -68 Z" fill={cloth} stroke={INK_V4} strokeWidth={7} strokeLinejoin="round" />
                <ellipse cx={0} cy={-210} rx={52} ry={50} fill={skin} stroke={INK_V4} strokeWidth={7} />
                <path d="M -52 -215 C -52 -268 52 -268 52 -215 C 32 -236 -32 -236 -52 -215 Z" fill={hair} stroke={INK_V4} strokeWidth={6} />
                <circle cx={-12} cy={-208} r={4.5} fill={INK_V4} />
                <circle cx={14} cy={-208} r={4.5} fill={INK_V4} />
              </g>
            );
          })}
          {row.mist > 0 && <rect x={-180} y={row.y - 190} width={1440} height={190} fill="#d9d5cc" opacity={row.mist * 0.36} />}
        </g>
      ))}
    </g>
  );
};

/**
 * Dense Shoulder-to-Shoulder High-Angle Funeral Sea of Mourners (Escena 17 — Photo 5!)
 * Eliminates empty asphalt gaps with 12 overlapping organically staggered rows from horizon to foreground!
 */
export const FuneralCrowdV4: React.FC<{ frame: number }> = ({ frame }) => {
  const drift = Math.sin(frame * 0.05) * 2.5;
  const funeralCloths = ['#ecebe6', '#33363d', '#5c626b', '#4d4642', '#d9d5cc', '#3c4c5e', '#26282e', '#786e65', '#c4beb2', '#3a4a42'];

  const rows = [
    { y: 785, count: 44, sc: 0.22, mist: 0.44 },
    { y: 825, count: 42, sc: 0.25, mist: 0.38 },
    { y: 870, count: 38, sc: 0.29, mist: 0.32 },
    { y: 920, count: 36, sc: 0.34, mist: 0.24 },
    { y: 978, count: 32, sc: 0.4, mist: 0.16 },
    { y: 1045, count: 29, sc: 0.46, mist: 0.1 },
    { y: 1120, count: 26, sc: 0.53, mist: 0.05 },
    { y: 1205, count: 24, sc: 0.61, mist: 0.0 },
    { y: 1300, count: 21, sc: 0.7, mist: 0.0 },
    { y: 1410, count: 19, sc: 0.8, mist: 0.0 },
    { y: 1535, count: 17, sc: 0.92, mist: 0.0 },
    { y: 1680, count: 15, sc: 1.04, mist: 0.0 },
  ];

  return (
    <g>
      {/* Solid dark-warm crowd mass undertone so zero bare gray gaps peek through */}
      <rect x={-200} y={770} width={1480} height={1160} fill="#46433f" />
      {rows.map((row, rIdx) => (
        <g key={rIdx}>
          {Array.from({ length: row.count }).map((_, i) => {
            const s = 900 + rIdx * 137 + i * 29;
            const stagger = (rIdx % 2) * (540 / row.count);
            const px = -110 + (i / (row.count - 1)) * 1300 + stagger + (seeded(s + 1) - 0.5) * 28;
            // Clear a tight corridor ONLY directly under the white coffin (rows 6-8, x 335..670)
            const inCoffin = rIdx >= 6 && rIdx <= 8 && px > 335 && px < 670;
            if (inCoffin) return null;

            const py = row.y + (seeded(s + 2) - 0.5) * 24;
            const skin = SKIN_TONES[Math.floor(seeded(s + 3) * SKIN_TONES.length)];
            const cloth = funeralCloths[Math.floor(seeded(s + 4) * funeralCloths.length)];
            const hair = HAIR_TONES[Math.floor(seeded(s + 5) * HAIR_TONES.length)];
            const hasFlag = seeded(s + 6) < (rIdx <= 5 ? 0.09 : 0.07);
            const hasFlower = !hasFlag && seeded(s + 7) < 0.16;
            const sway = Math.sin(frame * 0.07 + i * 0.8 + rIdx) * 2;

            return (
              <g key={i} transform={`translate(${px + drift * (rIdx * 0.08)}, ${py + sway}) scale(${row.sc})`}>
                {/* Overlapping shoulders & torso seen from elevated picado angle */}
                <ellipse cx={0} cy={22} rx={58} ry={44} fill={cloth} stroke={INK_V4} strokeWidth={7} />
                <circle cx={0} cy={-26} r={34} fill={skin} stroke={INK_V4} strokeWidth={7} />
                <path d="M -34 -30 C -34 -64 34 -64 34 -30 C 16 -12 -16 -12 -34 -30 Z" fill={hair} stroke={INK_V4} strokeWidth={5} />
                {hasFlag && (
                  <g transform="translate(28, -42)">
                    <line x1={0} y1={24} x2={2} y2={-105} stroke="#594128" strokeWidth={6} />
                    <path
                      d={`M 2 -102 Q 40 ${-110 + Math.sin(frame * 0.14 + i) * 8} 78 -98 L 74 -52 Q 38 -62 2 -56 Z`}
                      fill="#faf8f2"
                      stroke={INK_V4}
                      strokeWidth={4.5}
                    />
                  </g>
                )}
                {hasFlower && (
                  <g transform="translate(-32, 10)">
                    <circle cx={0} cy={0} r={11} fill="#faf8f2" stroke={INK_V4} strokeWidth={3.5} />
                    <circle cx={12} cy={-6} r={9} fill="#f0d986" stroke={INK_V4} strokeWidth={3.5} />
                  </g>
                )}
              </g>
            );
          })}
          {row.mist > 0 && <rect x={-200} y={row.y - 34} width={1480} height={52} fill="#cdd0cd" opacity={row.mist * 0.36} />}
        </g>
      ))}
    </g>
  );
};
