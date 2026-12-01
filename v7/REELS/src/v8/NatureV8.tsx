// SHADO CLIPS V8.2 — painterly natural environments (rewritten after art review).
// Rocks: rounded-polygon contours + turbulence-displaced edges + limestone noise texture + soft light/shadow planes,
//        tilted broken strata, lipped cracks, karst runoff streaks, moss, wet sheen. No rings, no plates, no spike rows.
// Vegetation: real leaf shapes clustered by light/depth, ferns, torn banana leaves, lianas, grass, moss.
// Water: turbid colour variation, irregular perspective ripples, displaced fragmented reflections, foam at contacts.
// Light: LightRig — hotspot + halo + bounce at each beam TARGET (light lands on surfaces), rim light on
//        light-facing edges, cast shadows, caustics, restrained volumetrics with drifting droplets.
import React from 'react';
import { staticFile } from 'remotion';
import { INK7 } from '../v7/GeometryV7';
import { BAKE_MODE, bakedRect, hashStr } from './Bake';

export type Pt = [number, number];
export const rr = (n: number) => { const x = Math.sin(n * 93.17 + 11.3) * 43758.5453; return x - Math.floor(x); };

/** Rounded polygon: natural fractured-rock contour (straight-ish faces, softened corners). */
export const roundedPoly = (p: Pt[], r = 0.35): string => {
  const n = p.length; let d = '';
  for (let i = 0; i < n; i++) {
    const a = p[(i - 1 + n) % n], b = p[i], c = p[(i + 1) % n];
    const s: Pt = [b[0] + (a[0] - b[0]) * r * 0.5, b[1] + (a[1] - b[1]) * r * 0.5], e: Pt = [b[0] + (c[0] - b[0]) * r * 0.5, b[1] + (c[1] - b[1]) * r * 0.5];
    d += `${i ? 'L' : 'M'}${s[0].toFixed(1)},${s[1].toFixed(1)} Q${b[0].toFixed(1)},${b[1].toFixed(1)} ${e[0].toFixed(1)},${e[1].toFixed(1)} `;
  }
  return d + 'Z';
};
/** Boulder contour: irregular k-gon with flat base option. */
export const boulderPts = (cx: number, cy: number, w: number, h: number, seed: number, k = 9, flatBase = true): Pt[] =>
  Array.from({ length: k }, (_, i) => {
    const a = (i / k) * Math.PI * 2 + (rr(seed + i) - 0.5) * 0.45;
    const r = 0.78 + rr(seed + i * 3.3) * 0.32;
    let y = cy + Math.sin(a) * h * 0.5 * r;
    if (flatBase && Math.sin(a) > 0.55) y = cy + h * 0.46 + (rr(seed + i * 7) - 0.5) * h * 0.06;
    return [cx + Math.cos(a) * w * 0.5 * r, y];
  });

export interface Pal { base: string; dark: string; light: string; wet: string; streak: string; moss?: string }
export const KARST: Pal = { base: '#9a8c76', dark: '#4e4436', light: '#cdbf9f', wet: '#e4ecec', streak: '#2c2620', moss: '#4f6a34' };
export const CAVE: Pal = { base: '#76685a', dark: '#2c241e', light: '#b8a284', wet: '#dfe9ea', streak: '#1c1612', moss: '#3e4a2a' };
export const MUD: Pal = { base: '#6e5440', dark: '#3a2a1e', light: '#a2846a', wet: '#d6dcd8', streak: '#2a1e16' };

const PF = (typeof process !== 'undefined' && process.env && process.env.REMOTION_PERF) || '';
const off = (k: string) => PF.includes(k);
/** Shared filter/texture defs for a scene prefix. */
export const NatureDefs: React.FC<{ p: string; f?: number }> = ({ p, f = 0 }) => (
  <defs>
    <filter id={`${p}_rough`} x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="3" result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale="16" xChannelSelector="R" yChannelSelector="G" />
    </filter>
    <filter id={`${p}_roughS`} x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="5" result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale="8" xChannelSelector="R" yChannelSelector="G" />
    </filter>
    {/* limestone mottling: luminance noise used as multiply texture */}
    <filter id={`${p}_tex`} x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.006 0.022" numOctaves="5" seed="9" />
      <feColorMatrix type="matrix" values="0 0 0 0 0.55  0 0 0 0 0.5  0 0 0 0 0.44  0.9 0.9 0.9 0 -0.85" />
    </filter>
    <filter id={`${p}_tex2`} x="0" y="0" width="100%" height="100%">
      <feTurbulence type="turbulence" baseFrequency="0.03" numOctaves="3" seed="21" />
      <feColorMatrix type="matrix" values="0 0 0 0 0.2  0 0 0 0 0.17  0 0 0 0 0.14  1.2 0 0 0 -0.55" />
    </filter>
    <filter id={`${p}_mossTex`} x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" seed="13" />
      <feColorMatrix type="matrix" values="0 0 0 0 0.3  0 0 0 0 0.45  0 0 0 0 0.18  2.2 0 0 0 -1.0" />
    </filter>
    <filter id={`${p}_soft`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="18" /></filter>
    <filter id={`${p}_soft6`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6" /></filter>
    <filter id={`${p}_dof`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="10" /></filter>
    {/* shimmering reflection distortion (seed advances every 2 frames) */}
    <filter id={`${p}_wdisp`} x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.004 0.06" numOctaves="2" seed={Math.floor(f / 2) % 50} result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale="38" xChannelSelector="R" yChannelSelector="G" />
      <feGaussianBlur stdDeviation="1.5" />
    </filter>
    <filter id={`${p}_caus`} x="0" y="0" width="100%" height="100%">
      <feTurbulence type="turbulence" baseFrequency="0.018 0.03" numOctaves="2" seed={Math.floor(f / 3) % 40} />
      <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 0.97  0 0 0 0 0.88  -3 0 0 0 1.15" />
    </filter>
    <filter id={`${p}_fog`} x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.008" numOctaves="3" seed={7 + (Math.floor(f / 4) % 30)} />
      <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0.9 0 0 0 -0.25" />
    </filter>
    <filter id={`${p}_silF`} x="-10%" y="-10%" width="120%" height="120%">
      <feFlood floodColor="#0a0708" result="c" /><feComposite in="c" in2="SourceAlpha" operator="in" /><feGaussianBlur stdDeviation="9" />
    </filter>
  </defs>
);

/** A rock mass rendered like a painting: large lobes with radial light→shadow, bedding ledges (lit lip + cast
 *  shadow below), deep cracks, karst runoff streaks, moss on top faces, wet glints, rim light on the lamp side. */
export type RockProps = {
  p: string; id: string; d: string; pal: Pal; light?: Pt; strata?: number; seed: number; bbox: [number, number, number, number];
  moss?: number; streaks?: number; wet?: number; rough?: boolean; outline?: boolean; lobes?: number; ledges?: number; rim?: string;
};
/** Rock with bake cache: identical props → one pre-rendered WebP (see tools/bake_rocks.mjs). */
export const rockKey = (r: RockProps) => { const { p: _p, id: _id, ...rest } = r; void _p; void _id; return hashStr(JSON.stringify(rest)); };
export const Rock: React.FC<RockProps> = (r) => {
  const key = rockKey(r);
  if (BAKE_MODE === 'collect') { console.log('ROCK ' + key + ' ' + JSON.stringify(r)); return null; }
  const b = bakedRect(key);
  if (b) return <image href={staticFile(`bake/${key}.webp`)} x={b[0]} y={b[1]} width={b[2]} height={b[3]} preserveAspectRatio="none" />;
  return <RockLive {...r} />;
};
export const RockLive: React.FC<{
  p: string; id: string; d: string; pal: Pal; light?: Pt; strata?: number; seed: number; bbox: [number, number, number, number];
  moss?: number; streaks?: number; wet?: number; rough?: boolean; outline?: boolean; lobes?: number; ledges?: number; rim?: string;
}> = ({ p, id, d, pal, light = [-0.6, -0.8], strata = -8, seed, bbox, moss = 0, streaks = 0, wet = 0.4, rough = true, outline = true, lobes, ledges, rim }) => {
  const [x0, y0, w, h] = bbox;
  const ll = Math.hypot(light[0], light[1]) || 1, lx = light[0] / ll, ly = light[1] / ll;
  const nL = lobes ?? Math.max(3, Math.min(26, Math.round((w * h) / 55000)));
  const L = Array.from({ length: nL }, (_, i) => {
    const cx = x0 + rr(seed + i * 3.7) * w, cy = y0 + rr(seed + i * 5.9) * h, R = Math.min(w, h) * (0.18 + rr(seed + i * 2.3) * 0.32) + 40;
    return { cx, cy, R, d: smoothRing(cx, cy, R * (1.1 + rr(seed + i) * 0.5), R * (0.7 + rr(seed + i * 4) * 0.4), seed + i * 13) };
  }).sort((a, b) => a.cy - b.cy);
  const nLed = ledges ?? Math.max(1, Math.round(h / 260));
  const tan = Math.tan((strata * Math.PI) / 180);
  const ledgeLines = Array.from({ length: nLed }, (_, i) => {
    const y = y0 + ((i + 0.5 + (rr(seed + i * 9) - 0.5) * 0.5) * h) / nLed; let s0 = `M${x0 - 60},${y.toFixed(0)}`;
    for (let k = 1; k <= 14; k++) { const x = x0 - 60 + ((w + 120) * k) / 14; s0 += ` L${x.toFixed(0)},${(y + tan * (x - x0) + Math.sin(k * 0.9 + seed + i) * 16 + (rr(seed + i * 7 + k) - 0.5) * 18).toFixed(0)}`; }
    return s0;
  });
  return (
    <g filter={rough && !off('rough') ? `url(#${p}_rough)` : undefined}>
      <clipPath id={`${id}_c`}><path d={d} clipRule="evenodd" /></clipPath>
      <linearGradient id={`${id}_lg`} x1={0.5 + lx * 0.5} y1={0.5 + ly * 0.5} x2={0.5 - lx * 0.5} y2={0.5 - ly * 0.5}><stop offset="0" stopColor={pal.light} /><stop offset="0.45" stopColor={pal.base} /><stop offset="1" stopColor={pal.dark} /></linearGradient>
      <path d={d} fill={`url(#${id}_lg)`} fillRule="evenodd" />
      <g clipPath={`url(#${id}_c)`}>
        {/* volumetric lobes: each bulge lit on the light side, falling to shadow on the far side */}
        {L.map((o, i) => <g key={i}>
          <radialGradient id={`${id}_r${i}`} cx={0.5 + lx * 0.28} cy={0.5 + ly * 0.28} r={0.75}><stop offset="0" stopColor={pal.light} /><stop offset="0.45" stopColor={pal.base} /><stop offset="1" stopColor={pal.dark} /></radialGradient>
          <path d={o.d} fill={`url(#${id}_r${i})`} opacity={0.9} />
          <path d={o.d} fill="none" stroke={pal.streak} strokeWidth={6} opacity={0.35} transform={`translate(${-lx * 6},${-ly * 6})`} filter={off('blur') ? undefined : `url(#${p}_soft6)`} />
        </g>)}
        {off('tex') ? null : <rect x={x0 - 60} y={y0 - 60} width={w + 120} height={h + 120} filter={`url(#${p}_tex)`} style={{ mixBlendMode: 'multiply' }} opacity={0.8} />}
        {off('tex') ? null : <rect x={x0 - 60} y={y0 - 60} width={w + 120} height={h + 120} filter={`url(#${p}_tex2)`} style={{ mixBlendMode: 'multiply' }} opacity={0.35} />}
        {/* bedding ledges: soft cast shadow under, lit lip on top */}
        {ledgeLines.map((l, i) => <g key={`l${i}`}>
          <path d={l} stroke={pal.dark} strokeWidth={34} fill="none" opacity={0.55} transform="translate(0,20)" filter={off('blur') ? undefined : `url(#${p}_soft6)`} />
          <path d={l} stroke={pal.streak} strokeWidth={5} fill="none" opacity={0.7} />
          <path d={l} stroke={pal.light} strokeWidth={4} fill="none" opacity={0.55} transform="translate(0,-5)" />
        </g>)}
        {/* deep cracks */}
        {Array.from({ length: Math.max(2, Math.round((w * h) / 160000)) }, (_, i) => {
          let x = x0 + rr(seed + i * 4.1) * w, y = y0 + rr(seed + i * 6.7) * h; let c = `M${x.toFixed(0)},${y.toFixed(0)}`;
          const a0 = Math.PI / 2 + (rr(seed + i) - 0.5) * 1.2;
          for (let k = 0; k < 7; k++) { const a = a0 + (rr(seed + i * 11 + k) - 0.5) * 1.1; x += Math.cos(a) * 30; y += Math.sin(a) * 30; c += ` L${x.toFixed(0)},${y.toFixed(0)}`; }
          return <g key={`c${i}`}><path d={c} stroke={pal.streak} strokeWidth={6} fill="none" strokeLinejoin="round" /><path d={c} stroke={pal.light} strokeWidth={2.5} fill="none" transform={`translate(${-lx * 4},${-ly * 4})`} opacity={0.5} /></g>;
        })}
        {/* karst runoff streaks */}
        {Array.from({ length: streaks }, (_, i) => {
          const x = x0 + rr(seed + i * 2.9) * w, y = y0 + rr(seed + i * 5.3) * h * 0.6, Ls = 80 + rr(seed + i) * h * 0.6, wd = 8 + rr(seed + i * 7) * 26;
          return <path key={`s${i}`} d={`M${x - wd / 2},${y} C${x - wd / 3},${y + Ls * 0.5} ${x - wd / 4},${y + Ls * 0.8} ${x},${y + Ls} C${x + wd / 4},${y + Ls * 0.8} ${x + wd / 3},${y + Ls * 0.5} ${x + wd / 2},${y} Z`} fill={pal.streak} opacity={0.16 + rr(seed + i * 3) * 0.2} filter={off('blur') ? undefined : `url(#${p}_soft6)`} />;
        })}
        {/* moss only on the upper (rain-fed) faces of some lobes, patchy */}
        {moss > 0 ? L.filter((o, i) => i % 2 === 0 && o.cy < y0 + h * 0.75).map((o, i) => <path key={`m${i}`} d={o.d} fill={pal.moss ?? '#4f6a34'} opacity={moss * 0.55} transform={`translate(${o.cx * 0.3},${o.cy * 0.3 - o.R * 0.45}) scale(0.7)`} filter={`url(#${p}_mossTex)`} />) : null}
        {Array.from({ length: Math.round(wet * 18) }, (_, i) => {
          const o = L[i % L.length], x = o.cx + lx * o.R * 0.4 + (rr(seed + i) - 0.5) * o.R * 0.6, y = o.cy + ly * o.R * 0.35 + (rr(seed + i * 3) - 0.5) * o.R * 0.4;
          return <path key={`w${i}`} d={`M${x},${y} q${12 + rr(i) * 18},-7 ${28 + rr(i + 1) * 30},1`} stroke={pal.wet} strokeWidth={3} fill="none" opacity={0.45} strokeLinecap="round" />;
        })}
      </g>
      {rim ? <><linearGradient id={`${id}_rim`} x1={0.5 + lx * 0.5} y1={0.5 + ly * 0.5} x2={0.5} y2={0.5}><stop offset="0" stopColor={rim} stopOpacity={0.9} /><stop offset="1" stopColor={rim} stopOpacity={0} /></linearGradient>
        <path d={d} fillRule="evenodd" fill="none" stroke={`url(#${id}_rim)`} strokeWidth={7} clipPath={`url(#${id}_c)`} /></> : null}
      {outline ? <path d={d} fillRule="evenodd" fill="none" stroke={INK7} strokeWidth={4} strokeLinejoin="round" opacity={0.85} /> : null}
    </g>
  );
};
const smoothRing = (cx: number, cy: number, rx: number, ry: number, seed: number) => {
  const n = 12, pts: Pt[] = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; const r = 1 + (rr(seed + i * 1.3) - 0.5) * 0.35 + Math.sin(a * 2 + seed) * 0.12; return [cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]; });
  const g = (i: number) => pts[(i + n) % n]; let d = `M${g(0)[0].toFixed(1)},${g(0)[1].toFixed(1)}`;
  for (let i = 0; i < n; i++) { const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2); d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)},${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)},${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`; }
  return d + ' Z';
};

/** Flowstone / drapery formation hanging from a lip (irregular, merged lobes, wet). */
export const Drapery: React.FC<{ x: number; y: number; w: number; h: number; seed: number; pal: Pal; f?: number; drip?: boolean }> = ({ x, y, w, h, seed, pal, f = 0, drip = true }) => {
  const lobes = 2 + Math.floor(rr(seed) * 3);
  const cuts = [0, ...Array.from({ length: lobes - 1 }, (_, i) => (i + 1) / lobes + (rr(seed + i * 7) - 0.5) * 0.18), 1];
  const tips: Array<[number, number]> = [];
  let d = `M${x - w / 2},${y - 12}`;
  for (let i = 0; i < lobes; i++) {
    const a = x - w / 2 + w * cuts[i], b = x - w / 2 + w * cuts[i + 1], m = (a + b) / 2 + (rr(seed + i * 5) - 0.5) * (b - a) * 0.3, L = h * (0.35 + rr(seed + i * 3) * 0.65);
    tips.push([m, y + L]);
    d += ` C${a + (b - a) * 0.05},${y + L * 0.45} ${m - (b - a) * 0.22},${y + L * 0.95} ${m},${y + L} C${m + (b - a) * 0.22},${y + L * 0.95} ${b - (b - a) * 0.05},${y + L * 0.45} ${b},${y + 4}`;
  }
  d += ` L${x + w / 2},${y - 12} Z`;
  return <g>
    <linearGradient id={`dr${seed}`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={pal.light} /><stop offset="0.55" stopColor={pal.base} /><stop offset="1" stopColor={pal.dark} /></linearGradient>
    <path d={d} fill={`url(#dr${seed})`} stroke={INK7} strokeWidth={3} />
    {tips.map(([m, ty], i) => <path key={i} d={`M${m - 6},${y + 4} C${m - 8},${(y + ty) / 2} ${m - 4},${ty - 10} ${m - 2},${ty - 4}`} stroke={pal.wet} strokeWidth={2.5} fill="none" opacity={0.55} />)}
    {drip ? tips.map(([m, ty], i) => { const t = ((f + i * 19 + seed) % 50) / 50; return <ellipse key={`d${i}`} cx={m} cy={ty + t * 160} rx={3} ry={5} fill={pal.wet} opacity={(1 - t) * 0.9} />; }) : null}
  </g>;
};

// ---------------------------------------------------------------------------------------------- VEGETATION
export interface Green { dark: string; mid: string; light: string; hi: string }
export const JUNGLE: Green = { dark: '#16301e', mid: '#2c5532', light: '#4f8040', hi: '#8fb35a' };
export const JUNGLE_FAR: Green = { dark: '#4a5e54', mid: '#5a7062', light: '#6f8674', hi: '#8a9e86' };

/** A single lanceolate leaf with midrib and shaded half. */
export const Leaf: React.FC<{ x: number; y: number; len: number; w: number; ang: number; c: string; sh: string; vein?: string }> = ({ x, y, len, w, ang, c, sh, vein }) => (
  <g transform={`translate(${x},${y}) rotate(${ang})`}>
    <path d={`M0,0 C${w},${-len * 0.25} ${w * 0.7},${-len * 0.8} 0,${-len} C${-w * 0.7},${-len * 0.8} ${-w},${-len * 0.25} 0,0 Z`} fill={c} />
    <path d={`M0,0 C${w},${-len * 0.25} ${w * 0.7},${-len * 0.8} 0,${-len} Z`} fill={sh} opacity={0.6} />
    <path d={`M0,0 L0,${-len * 0.92}`} stroke={vein ?? sh} strokeWidth={Math.max(1, w * 0.09)} />
  </g>
);
/** Leaf clump: dark core mass + leaves radiating (upward bias), toned by light direction and depth. */
export const LeafClump: React.FC<{ x: number; y: number; r: number; n: number; seed: number; g: Green; lightX?: number; sway?: number }> = ({ x, y, r, n, seed, g, lightX = -1, sway = 0 }) => (
  <g>
    <ellipse cx={x} cy={y} rx={r * 0.75} ry={r * 0.5} fill={g.dark} />
    {Array.from({ length: n }, (_, i) => {
      const a = -Math.PI / 2 + (rr(seed + i * 1.3) - 0.5) * Math.PI * 1.5;
      const d = r * (0.2 + rr(seed + i * 2.1) * 0.55), px = x + Math.cos(a) * d, py = y + Math.sin(a) * d * 0.7;
      const facing = Math.cos(a) * lightX - Math.sin(a) * 0.6;
      const c = facing > 0.4 ? g.light : facing > -0.2 ? g.mid : g.dark;
      return <Leaf key={i} x={px} y={py} len={r * (0.45 + rr(seed + i * 5) * 0.4)} w={r * (0.1 + rr(seed + i * 7) * 0.08)} ang={(a * 180) / Math.PI + 90 + sway * Math.sin(seed + i)} c={c} sh={g.dark} vein={facing > 0.4 ? g.hi : g.dark} />;
    })}
  </g>
);
/** Fern frond: curved rachis with paired leaflets tapering to the tip. */
export const Fern: React.FC<{ x: number; y: number; len: number; ang: number; seed: number; g: Green; curl?: number }> = ({ x, y, len, ang, seed, g, curl = 0.35 }) => {
  const N = 16, pts: Pt[] = [];
  for (let i = 0; i <= N; i++) { const t = i / N, a = (ang * Math.PI) / 180 + curl * t * t; pts.push([x + Math.cos(a) * len * t, y + Math.sin(a) * len * t]); }
  return <g>
    <polyline points={pts.map((q) => q.join(',')).join(' ')} fill="none" stroke={g.dark} strokeWidth={4} />
    {pts.slice(1, -1).map((q, i) => {
      const t = (i + 1) / N, L = len * 0.22 * (1 - t * 0.85), a = ang + curl * t * t * 57.3;
      return <g key={i}>
        <Leaf x={q[0]} y={q[1]} len={L} w={L * 0.22} ang={a + 30 + rr(seed + i) * 12} c={i % 3 ? g.mid : g.light} sh={g.dark} />
        <Leaf x={q[0]} y={q[1]} len={L} w={L * 0.22} ang={a + 150 - rr(seed + i * 2) * 12} c={g.mid} sh={g.dark} />
      </g>;
    })}
  </g>;
};
/** Torn banana leaf. */
export const Banana: React.FC<{ x: number; y: number; len: number; ang: number; seed: number; g: Green }> = ({ x, y, len, ang, seed, g }) => (
  <g transform={`translate(${x},${y}) rotate(${ang})`}>
    <path d={`M0,0 C${len * 0.2},${-len * 0.22} ${len * 0.75},${-len * 0.26} ${len},${-len * 0.04} C${len * 0.7},${len * 0.16} ${len * 0.25},${len * 0.14} 0,0 Z`} fill={g.mid} stroke={g.dark} strokeWidth={4} />
    <path d={`M0,0 C${len * 0.2},${-len * 0.22} ${len * 0.75},${-len * 0.26} ${len},${-len * 0.04} C${len * 0.6},${-len * 0.06} ${len * 0.3},${-len * 0.04} 0,0 Z`} fill={g.light} opacity={0.7} />
    <path d={`M0,0 C${len * 0.3},${-len * 0.05} ${len * 0.7},${-len * 0.06} ${len},${-len * 0.04}`} stroke={g.hi} strokeWidth={5} fill="none" />
    {Array.from({ length: 12 }, (_, i) => { const t = 0.12 + i * 0.07; return <path key={i} d={`M${len * t},${-len * 0.04} L${len * (t + 0.05)},${-len * 0.19 + rr(seed + i) * len * 0.03}`} stroke={g.dark} strokeWidth={2} opacity={0.6} />; })}
    {[0.35, 0.58, 0.8].map((t, i) => <path key={`t${i}`} d={`M${len * t},${len * 0.12} L${len * (t + 0.02)},${len * 0.02}`} stroke={g.dark} strokeWidth={6} />)}
  </g>
);
export const Liana: React.FC<{ x: number; y: number; len: number; sway: number; g: Green; seed: number; w?: number }> = ({ x, y, len, sway, g, seed, w = 6 }) => {
  const d = `M${x},${y} C${x + sway},${y + len * 0.35} ${x - sway * 0.6},${y + len * 0.7} ${x + sway * 0.3},${y + len}`;
  return <g>
    <path d={d} stroke="#2a2418" strokeWidth={w} fill="none" strokeLinecap="round" />
    {Array.from({ length: Math.floor(len / 70) }, (_, i) => { const t = (i + 0.5) / Math.floor(len / 70); return <Leaf key={i} x={x + sway * Math.sin(t * 3) * 0.6} y={y + len * t} len={26 + rr(seed + i) * 14} w={8} ang={rr(seed + i * 3) > 0.5 ? 60 : -60} c={g.mid} sh={g.dark} />; })}
  </g>;
};
export const Grass: React.FC<{ x: number; y: number; n: number; h: number; seed: number; g: Green }> = ({ x, y, n, h, seed, g }) => (
  <g>{Array.from({ length: n }, (_, i) => { const dx = (rr(seed + i) - 0.5) * h * 0.9, L = h * (0.5 + rr(seed + i * 2) * 0.6), bend = (rr(seed + i * 3) - 0.5) * L * 0.6; return <path key={i} d={`M${x + dx - 3},${y} Q${x + dx + bend * 0.5},${y - L * 0.6} ${x + dx + bend},${y - L} Q${x + dx + bend * 0.4},${y - L * 0.5} ${x + dx + 3},${y} Z`} fill={i % 3 ? g.mid : g.light} />; })}</g>
);

// ---------------------------------------------------------------------------------------------- WATER
/** Turbid water with irregular perspective ripples, fragmented reflection, foam contacts. y0 = surface line. */
export const WaterV8: React.FC<{
  p: string; id: string; clip: string; y0: number; y1: number; x0: number; x1: number; f: number;
  c: [string, string, string]; reflect?: React.ReactNode; contacts?: Array<[number, number, number]>; flow?: [number, number]; rain?: number; glints?: Array<[number, number, number]>;
}> = ({ p, id, clip, y0, y1, x0, x1, f, c, reflect, contacts = [], flow = [0.3, 0.6], rain = 0, glints = [] }) => (
  <g>
    <clipPath id={`${id}_c`}><path d={clip} /></clipPath>
    <g clipPath={`url(#${id}_c)`}>
      <linearGradient id={`${id}_g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="0.55" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></linearGradient>
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={`url(#${id}_g)`} />
      {/* colour variation: silt, depth, algae */}
      {Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx={x0 + rr(i * 3.7) * (x1 - x0)} cy={y0 + rr(i * 2.3) * (y1 - y0)} rx={120 + rr(i) * 260} ry={30 + rr(i + 1) * 80} fill={['#7a6440', '#2f5048', '#48603a'][i % 3]} opacity={0.28} filter={`url(#${p}_soft)`} />)}
      {reflect ? <g transform={`translate(0,${2 * y0}) scale(1,-1)`} filter={`url(#${p}_wdisp)`} opacity={0.42}>{reflect}</g> : null}
      {/* irregular ripples: crescent arcs, smaller & denser toward the far edge */}
      {Array.from({ length: 70 }, (_, i) => {
        const t = rr(i * 1.91), depth = Math.pow(rr(i * 4.37), 1.4);
        const y = y0 + 6 + depth * (y1 - y0), sc = 0.35 + depth * 1.4;
        const x = x0 + ((t * (x1 - x0) + f * flow[0] * sc * 6) % (x1 - x0)), w = (30 + rr(i * 7) * 70) * sc, h = (3 + rr(i * 9) * 5) * sc;
        const wob = Math.sin(f * 0.12 + i) * 0.3 + 0.7;
        return <g key={i} opacity={0.25 + rr(i * 3) * 0.35}>
          <path d={`M${x - w * wob},${y} Q${x},${y - h * 2} ${x + w * wob},${y}`} stroke="#d8e6e2" strokeWidth={1.2 + sc * 1.3} fill="none" strokeLinecap="round" />
          <path d={`M${x - w * 0.8 * wob},${y + h} Q${x},${y + h * 2.4} ${x + w * 0.8 * wob},${y + h}`} stroke="#0a1412" strokeWidth={1 + sc} fill="none" opacity={0.5} strokeLinecap="round" />
        </g>;
      })}
      {/* rain rings */}
      {Array.from({ length: rain }, (_, k) => {
        const per = 22, t = ((f + k * 7) % per) / per, gen = Math.floor((f + k * 7) / per);
        const depth = rr(k * 5 + gen), x = x0 + rr(k * 3 + gen * 7) * (x1 - x0), y = y0 + depth * (y1 - y0), sc = 0.4 + depth * 1.3;
        return <ellipse key={`r${k}`} cx={x} cy={y} rx={(4 + t * 26) * sc} ry={(1.5 + t * 7) * sc} fill="none" stroke="#e8f0ee" strokeWidth={1.6} opacity={(1 - t) * 0.6} />;
      })}
      {glints.map(([gx, gy, gw], i) => <g key={`g${i}`} style={{ mixBlendMode: 'screen' }}>{Array.from({ length: 16 }, (_, k) => {
        const yy = gy + k * 7, ww = gw * (1 - k / 18) * (0.5 + 0.5 * Math.abs(Math.sin(f * 0.25 + k * 1.7))), xx = gx + Math.sin(f * 0.17 + k * 2.1) * 18;
        return <path key={k} d={`M${xx - ww / 2},${yy} Q${xx},${yy - 3} ${xx + ww / 2},${yy}`} stroke="#fff6dc" strokeWidth={2.5 + (k % 3)} opacity={0.85 - k * 0.045} fill="none" strokeLinecap="round" />;
      })}</g>)}
    </g>
    {/* contact foam + wet band where water meets rocks / bodies */}
    {contacts.map(([cx, cy, w], i) => <g key={`f${i}`}>
      <path d={`M${cx - w},${cy} Q${cx - w * 0.5},${cy + 6 + Math.sin(f * 0.2 + i) * 3} ${cx},${cy + 2} Q${cx + w * 0.5},${cy - 4} ${cx + w},${cy + 1}`} stroke="#eef4f0" strokeWidth={4} fill="none" opacity={0.75} strokeLinecap="round" />
      {[0, 1].map((k) => { const t = ((f + k * 20 + i * 9) % 40) / 40; return <ellipse key={k} cx={cx} cy={cy + 6} rx={w * (0.9 + t * 0.8)} ry={6 + t * 12} fill="none" stroke="#dfe9e6" strokeWidth={2} opacity={(1 - t) * 0.5} />; })}
    </g>)}
  </g>
);

/** Rain in three depth layers + optional splash crowns on a list of surface points. */
export const RainV8: React.FC<{ f: number; slant?: number; splashes?: Pt[] }> = ({ f, slant = -0.14, splashes = [] }) => (
  <g>
    {[[220, 0.25, 1, 30], [140, 0.45, 2, 46], [40, 0.6, 4.5, 70]].map(([n, o, sw, sp], layer) => (
      <g key={layer} opacity={o} filter={layer === 2 ? 'url(#rainBlur)' : undefined}>
        {Array.from({ length: n }, (_, i) => {
          const L = (layer + 1) * 26 + rr(i + layer * 100) * 40, x = -200 + rr(i * 5 + layer) * 1500, y = ((rr(i * 7 + layer) * 2300 + f * sp) % 2300) - 250;
          return <line key={i} x1={x + (y + 250) * slant} y1={y} x2={x + (y + 250 + L) * slant} y2={y + L} stroke="#dfe8ec" strokeWidth={sw} strokeLinecap="round" />;
        })}
      </g>
    ))}
    <filter id="rainBlur"><feGaussianBlur stdDeviation="2" /></filter>
    {splashes.map(([sx, sy], i) => { const t = ((f + i * 5) % 14) / 14; return <path key={`sp${i}`} d={`M${sx - 10 - t * 8},${sy} Q${sx - 6},${sy - 10 - t * 6} ${sx},${sy - 2} Q${sx + 6},${sy - 10 - t * 6} ${sx + 10 + t * 8},${sy}`} stroke="#eef4f4" strokeWidth={2} fill="none" opacity={(1 - t) * 0.8} />; })}
  </g>
);

// ---------------------------------------------------------------------------------------------- LIGHT RIG
export interface LampBeam { x: number; y: number; tx: number; ty: number; spread: number; I: number; warm?: boolean }
/**
 * LightRig: light lands where beams AIM. Mask = low cone + hotspot + halo at the target + wide bounce.
 * `scene` is drawn as a cool readable night version and as the lit version through the mask.
 * `litExtras` (rims, cast shadows, caustics) are drawn only inside the light. Volumetrics are restrained:
 * a faint cone, drifting droplets and a lens bloom at each lamp.
 */
export const LightRig: React.FC<{
  p: string; beams: LampBeam[]; scene: React.ReactNode; litExtras?: React.ReactNode; ambient?: number; night?: number; vol?: number; f: number;
  reflect?: { y0: number; clip: string; node: React.ReactNode; o?: number };
}> = ({ p, beams, scene, litExtras, ambient = 0.05, night = 0.3, vol = 0.22, f, reflect }) => {
  const v = Math.round(255 * ambient);
  const geo = beams.map((b) => {
    const dx = b.tx - b.x, dy = b.ty - b.y, L = Math.hypot(dx, dy), a = Math.atan2(dy, dx), s = (b.spread * Math.PI) / 180;
    const far = L * 1.25;
    const cone = `${b.x},${b.y} ${b.x + Math.cos(a - s) * far},${b.y + Math.sin(a - s) * far} ${b.x + Math.cos(a + s) * far},${b.y + Math.sin(a + s) * far}`;
    return { ...b, L, a, cone, spotR: Math.max(90, L * Math.tan(s) * 1.1) };
  });
  return (
    <g>
      <defs>
        <filter id={`${p}_night`} colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values={`${0.55 * night} ${0.3 * night} ${0.15 * night} 0 0.004  ${0.3 * night} ${0.62 * night} ${0.22 * night} 0 0.012  ${0.28 * night} ${0.42 * night} ${0.8 * night} 0 0.03  0 0 0 1 0`} />
        </filter>
        <filter id={`${p}_mb`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="26" /></filter>
        <filter id={`${p}_exp`} colorInterpolationFilters="sRGB"><feComponentTransfer><feFuncR type="linear" slope="1.45" intercept="0.02" /><feFuncG type="linear" slope="1.38" intercept="0.02" /><feFuncB type="linear" slope="1.25" intercept="0.01" /></feComponentTransfer></filter>
        <mask id={`${p}_lm`} maskUnits="userSpaceOnUse" x={-600} y={-500} width={2300} height={3200}>
          <rect x={-600} y={-500} width={2300} height={3200} fill={`rgb(${v},${v},${v})`} />
          <g filter={`url(#${p}_mb)`}>
            {geo.map((b, i) => <g key={i}>
              <radialGradient id={`${p}_hs${i}`}><stop offset="0" stopColor="#fff" stopOpacity={b.I} /><stop offset="0.5" stopColor="#fff" stopOpacity={b.I * 0.7} /><stop offset="1" stopColor="#fff" stopOpacity={0} /></radialGradient>
              <radialGradient id={`${p}_bo${i}`}><stop offset="0" stopColor="#fff" stopOpacity={b.I * 0.22} /><stop offset="1" stopColor="#fff" stopOpacity={0} /></radialGradient>
              <ellipse cx={b.tx} cy={b.ty} rx={b.L * 0.9} ry={b.L * 0.75} fill={`url(#${p}_bo${i})`} />
              <polygon points={b.cone} fill="#fff" opacity={b.I * 0.3} />
              <ellipse cx={b.tx} cy={b.ty} rx={b.spotR * 2.1} ry={b.spotR * 1.7} fill={`url(#${p}_hs${i})`} />
              <ellipse cx={b.tx} cy={b.ty} rx={b.spotR * 0.9} ry={b.spotR * 0.75} fill="#fff" opacity={b.I * 0.55} />
            </g>)}
          </g>
        </mask>
      </defs>
      <g filter={off('night') ? undefined : `url(#${p}_night)`}>{scene}</g>
      {off('lit') ? null : <g mask={`url(#${p}_lm)`}>
        <g filter={`url(#${p}_exp)`}>{scene}</g>
        {/* warm/cool key push where the light is strongest (overexposure near hotspots) */}
        {geo.map((b, i) => <ellipse key={i} cx={b.tx} cy={b.ty} rx={b.spotR * 1.3} ry={b.spotR * 1.1} fill={b.warm ? '#ffd9a0' : '#fff1d6'} opacity={0.32 * b.I} style={{ mixBlendMode: 'soft-light' }} filter={`url(#${p}_soft)`} />)}
        {litExtras}
      </g>}
      {reflect && !off('refl') ? (
        <g>
          <clipPath id={`${p}_rc`}><path d={reflect.clip} /></clipPath>
          <g clipPath={`url(#${p}_rc)`} opacity={reflect.o ?? 0.5}>
            <g transform={`translate(0,${2 * reflect.y0}) scale(1,-1)`} filter={`url(#${p.split('_')[0]}_wdisp)`}>
              <g filter={`url(#${p}_night)`}>{reflect.node}</g>
              <g mask={`url(#${p}_lm)`}><g filter={`url(#${p}_exp)`}>{reflect.node}</g></g>
            </g>
          </g>
        </g>
      ) : null}
      {/* restrained volumetrics: faint cone, drifting droplets, lens bloom */}
      <g style={{ mixBlendMode: 'screen' }}>
        {geo.map((b, i) => (
          <g key={i}>
            <linearGradient id={`${p}_vg${i}`} gradientUnits="userSpaceOnUse" x1={b.x} y1={b.y} x2={b.tx} y2={b.ty}><stop offset="0" stopColor="#eef6ff" stopOpacity={0.55 * vol * 3} /><stop offset="1" stopColor="#eef6ff" stopOpacity={0} /></linearGradient>
            <polygon points={b.cone} fill={`url(#${p}_vg${i})`} opacity={b.I} filter={`url(#${p}_soft6)`} />
            {Array.from({ length: 26 }, (_, k) => { const t = (rr(k * 3 + i) + f * 0.004 * (1 + rr(k))) % 1, off = (rr(k * 7 + i) - 0.5) * 2 * Math.tan((b.spread * Math.PI) / 180) * b.L * t; const px = b.x + Math.cos(b.a) * b.L * t - Math.sin(b.a) * off, py = b.y + Math.sin(b.a) * b.L * t + Math.cos(b.a) * off + Math.sin(f * 0.05 + k) * 6; return <circle key={k} cx={px} cy={py} r={1.5 + rr(k) * 2} fill="#fffbe8" opacity={(1 - t) * 0.7 * b.I} />; })}
            <circle cx={b.x} cy={b.y} r={34} fill="#fff6e0" opacity={0.35 * b.I} filter={`url(#${p}_soft6)`} />
            <circle cx={b.x} cy={b.y} r={7} fill="#fffdf6" opacity={b.I} />
          </g>
        ))}
      </g>
    </g>
  );
};
