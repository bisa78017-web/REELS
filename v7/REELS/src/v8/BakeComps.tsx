// Compositions used only by tools/bake_rocks.mjs (one still each, transparent background).
import React from 'react';
import { NatureDefs, RockLive, RockProps } from './NatureV8';

export const RockBake: React.FC<{ rock: RockProps; b: [number, number, number, number] }> = ({ rock, b }) => (
  <svg width={b[2]} height={b[3]} viewBox={`${b[0]} ${b[1]} ${b[2]} ${b[3]}`} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
    <NatureDefs p={rock.p} f={0} />
    <RockLive {...rock} />
  </svg>
);
/** Seamless matte grain tile (same noise as DefsV7 `_grain`, stitched). */
export const GrainBake: React.FC = () => (
  <svg width={512} height={512} style={{ position: 'absolute', inset: 0 }}>
    <filter id="gb" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" stitchTiles="stitch" />
      <feColorMatrix type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.45  0 0 0 0 0.4  0 0 0 0.55 0" />
    </filter>
    <rect width={512} height={512} filter="url(#gb)" />
  </svg>
);
