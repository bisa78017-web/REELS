// SHADO CLIPS V7 — organic geometry + shared materials.
// Tubes (limbs) are built from [x, y, radius] spines with Catmull-Rom smoothing, so every limb has a
// tapered, anatomical silhouette instead of a stroked line. Shadow bands are computed from the light
// direction, so form shadows stay coherent with the scene's key light.
import React from 'react';
import { BAKED as __BAKED } from '../v8/bakeManifest';
const GRAIN_BAKED = !(typeof process !== 'undefined' && process.env && process.env.REMOTION_BAKE) && !!__BAKED.grain;
import { staticFile } from 'remotion';

export type P2 = [number, number];
export type TP = [number, number, number]; // x, y, radius

export const INK7 = '#2b1b16';

const smooth = (a: number, b: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Catmull-Rom resampling of a spine (radius interpolated too). */
export function spine(pts: TP[], seg = 12): TP[] {
  if (pts.length < 2) return pts;
  const out: TP[] = [];
  const g = (i: number) => pts[Math.max(0, Math.min(pts.length - 1, i))];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    for (let s = 0; s < seg; s++) {
      const t = s / seg, t2 = t * t, t3 = t2 * t;
      const f = (k: number) => 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3);
      out.push([f(0), f(1), Math.max(0.5, f(2))]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

const frames = (s: TP[]) => s.map((p, i) => {
  const a = s[Math.max(0, i - 1)], b = s[Math.min(s.length - 1, i + 1)];
  let tx = b[0] - a[0], ty = b[1] - a[1];
  const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
  return { t: [tx, ty] as P2, n: [-ty, tx] as P2 };
});

const f2 = (v: number) => v.toFixed(1);

/** Closed outline of a tapered tube with round caps. */
export function tubePath(pts: TP[]): string {
  const s = spine(pts);
  const fr = frames(s);
  const L: string[] = [], R: string[] = [];
  s.forEach((p, i) => {
    const { n } = fr[i];
    L.push(`${f2(p[0] + n[0] * p[2])},${f2(p[1] + n[1] * p[2])}`);
    R.push(`${f2(p[0] - n[0] * p[2])},${f2(p[1] - n[1] * p[2])}`);
  });
  const cap = (i: number, dir: number) => {
    const p = s[i], { n, t } = fr[i];
    const out: string[] = [];
    for (let k = 1; k < 8; k++) {
      const th = (k / 8) * Math.PI;
      const cx = Math.cos(th), sx = Math.sin(th) * dir;
      out.push(`${f2(p[0] + p[2] * (n[0] * cx + t[0] * sx))},${f2(p[1] + p[2] * (n[1] * cx + t[1] * sx))}`);
    }
    return out;
  };
  const end = cap(s.length - 1, 1);
  const start = cap(0, -1).reverse();
  return `M${L.join(' L')} L${end.join(' L')} L${R.reverse().join(' L')} L${start.map((p) => p).reverse().reverse().join(' L')} Z`;
}

/** Form-shadow bands on the side facing away from the light (L points TOWARD the light). */
export function tubeShade(pts: TP[], L: P2, k = 0.62): string {
  const s = spine(pts);
  const fr = frames(s);
  const ll = Math.hypot(L[0], L[1]) || 1; const lx = L[0] / ll, ly = L[1] / ll;
  let d = '';
  for (const side of [1, -1]) {
    const edge: string[] = [], inner: string[] = [];
    let any = false;
    s.forEach((p, i) => {
      const n: P2 = [fr[i].n[0] * side, fr[i].n[1] * side];
      const dot = n[0] * lx + n[1] * ly;
      const w = p[2] * k * smooth(-0.15, 0.85, -dot);
      if (w > 0.5) any = true;
      edge.push(`${f2(p[0] + n[0] * p[2])},${f2(p[1] + n[1] * p[2])}`);
      inner.push(`${f2(p[0] + n[0] * (p[2] - w))},${f2(p[1] + n[1] * (p[2] - w))}`);
    });
    if (any) d += `M${edge.join(' L')} L${inner.reverse().join(' L')} Z `;
  }
  return d;
}

/** Thin rim/bounce highlight on the lit side. */
export function tubeRim(pts: TP[], L: P2, k = 0.2): string {
  return tubeShade(pts, [-L[0], -L[1]], k);
}

/** A shaded limb/tube: base fill, light-aware core shadow, rim light, warm ink outline. */
export const Tube: React.FC<{
  pts: TP[]; fill: string; shade: string; light?: string; L: P2; ink?: string; sw?: number; shadeK?: number; folds?: string;
}> = ({ pts, fill, shade, light, L, ink = INK7, sw = 5, shadeK = 0.62, folds }) => {
  const d = tubePath(pts);
  return (
    <g>
      <path d={d} fill={fill} />
      <path d={tubeShade(pts, L, shadeK)} fill={shade} />
      {light ? <path d={tubeRim(pts, L, 0.18)} fill={light} opacity={0.85} /> : null}
      {folds ? <path d={folds} fill="none" stroke={shade} strokeWidth={sw * 0.7} strokeLinecap="round" opacity={0.9} /> : null}
      <path d={d} fill="none" stroke={ink} strokeWidth={sw} strokeLinejoin="round" />
    </g>
  );
};

/** Shared SVG defs for V7 (filters for depth-of-field, matte paper grain, soft shadows). */
export const DefsV7: React.FC<{ p: string }> = ({ p }) => (
  <defs>
    <filter id={`${p}_dof2`} x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="2.2" /></filter>
    <filter id={`${p}_dof5`} x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="5" /></filter>
    <filter id={`${p}_dof9`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9" /></filter>
    <filter id={`${p}_soft`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="14" /></filter>
    <filter id={`${p}_soft4`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4" /></filter>
    {/* flat silhouette (backlit figures) */}
    <filter id={`${p}_sil`} x="-10%" y="-10%" width="120%" height="120%">
      <feFlood floodColor="#151018" result="c" /><feComposite in="c" in2="SourceAlpha" operator="in" />
    </filter>
    <filter id={`${p}_silBlue`} x="-10%" y="-10%" width="120%" height="120%">
      <feFlood floodColor="#1b2438" result="c" /><feComposite in="c" in2="SourceAlpha" operator="in" />
    </filter>
    <filter id={`${p}_glow`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18" /></filter>
    <filter id={`${p}_grain`} x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" result="n" />
      <feColorMatrix type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.45  0 0 0 0 0.4  0 0 0 0.55 0" />
      <feComposite in2="SourceGraphic" operator="in" />
    </filter>
  </defs>
);

/** Full-frame matte grain overlay (subtle, keeps the illustrated print feel). */
export const MatteGrain: React.FC<{ p: string; o?: number }> = ({ p, o = 0.1 }) => (GRAIN_BAKED
  ? <g><pattern id={`${p}_gpat`} patternUnits="userSpaceOnUse" width={512} height={512}><image href={staticFile('bake/grain.png')} width={512} height={512} /></pattern>
    <rect x={-300} y={-300} width={1680} height={2520} fill={`url(#${p}_gpat)`} opacity={o} style={{ mixBlendMode: 'overlay' }} /></g>
  : <rect x={-300} y={-300} width={1680} height={2520} filter={`url(#${p}_grain)`} fill="#fff" opacity={o} style={{ mixBlendMode: 'overlay' }} />
);
