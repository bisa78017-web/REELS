// SHADO CLIPS V8 — organic caves + dynamic light-by-revelation.
// Caves: noise-driven closed Bézier contours (never symmetric), layered rock "rings" receding into haze,
// ridges, cracks, flowstone streaks, wet sheen, stalactites with drips, water with ripples, rain.
// Light: the scene is drawn twice — a readable low-light version and a full-colour version — and a mask built
// from the flashlight beams reveals the full-colour one. Beams therefore light surfaces, people and water
// progressively, instead of a flat dark overlay.
import React from 'react';
import { INK7 } from '../v7/GeometryV7';

export type Pt = [number, number];
export const rnd = (n: number) => { const x = Math.sin(n * 127.13 + 17.7) * 43758.5453; return x - Math.floor(x); };

/** Catmull-Rom → cubic Bézier closed path (smooth organic contour). */
export const smoothClosed = (p: Pt[]): string => {
  const n = p.length, g = (i: number) => p[(i + n) % n];
  let d = `M${g(0)[0].toFixed(1)},${g(0)[1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)},${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)},${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d + ' Z';
};
/** Irregular blob contour points (ellipse + multi-octave noise). */
export const blobPts = (cx: number, cy: number, rx: number, ry: number, seed: number, jag = 0.18, n = 22): Pt[] =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const r = 1 + (rnd(seed + i * 1.7) - 0.5) * jag * 0.9 + Math.sin(a * 2 + seed) * jag * 0.9 + Math.sin(a * 3 + seed * 1.7) * jag * 0.5 + Math.sin(a * 5 + seed * 2) * jag * 0.15;
    return [cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r];
  });
export const blob = (cx: number, cy: number, rx: number, ry: number, seed: number, jag = 0.18, n = 22) => smoothClosed(blobPts(cx, cy, rx, ry, seed, jag, n));

export interface RockPal { base: string; shade: string; light: string; wet: string; deep: string }
export const LIMESTONE: RockPal = { base: '#7a6a58', shade: '#4e4236', light: '#a8957c', wet: '#d9e6ea', deep: '#2a221c' };
export const LIMESTONE_FAR: RockPal = { base: '#8e8474', shade: '#6a6052', light: '#b2a690', wet: '#e6eef0', deep: '#4a4238' };

/** Stalactites hanging from the upper part of a contour (tapered, curved, with an animated drip). */
const Stalactites: React.FC<{ pts: Pt[]; cy: number; pal: RockPal; seed: number; f: number; scale: number }> = ({ pts, cy, pal, seed, f, scale }) => (
  <g>
    {pts.filter((q) => q[1] < cy - 20).map((q, i) => {
      if (rnd(seed + i * 3.1) < 0.6) return null;
      const L = (24 + rnd(seed + i) * 90) * scale, w = (12 + rnd(seed + i * 2) * 22) * scale, bend = (rnd(seed + i * 5) - 0.5) * 14 * scale;
      const tip: Pt = [q[0] + bend, q[1] + L];
      const drip = ((f + i * 23) % 70) / 70;
      return <g key={i}>
        <path d={`M${q[0] - w},${q[1] - 4} C${q[0] - w * 1.1},${q[1] + L * 0.35} ${tip[0] - 2},${tip[1] - 8} ${tip[0]},${tip[1]} C${tip[0] + 2},${tip[1] - 8} ${q[0] + w * 1.1},${q[1] + L * 0.35} ${q[0] + w},${q[1] - 4} Z`} fill={pal.base} stroke={INK7} strokeWidth={Math.max(1.5, 3 * scale)} />
        <path d={`M${q[0] - w * 0.4},${q[1] + 4} C${q[0] - w * 0.25},${q[1] + L * 0.5} ${tip[0] - 2},${tip[1] - 14} ${tip[0] - 1},${tip[1] - 6}`} stroke={pal.wet} strokeWidth={Math.max(1, 2.5 * scale)} fill="none" opacity={0.55} />
        {rnd(seed + i * 7) > 0.55 ? <circle cx={tip[0]} cy={tip[1] + drip * 120 * scale} r={3.5 * scale} fill={pal.wet} opacity={1 - drip} /> : null}
      </g>;
    })}
  </g>
);

/** A rock mass that fills everything except an irregular opening — one "ring" of a cave passage. */
export const RockRing: React.FC<{
  id: string; cx: number; cy: number; rx: number; ry: number; seed: number; pal: RockPal; f?: number; scale?: number; haze?: number; stal?: boolean; bounds?: number;
}> = ({ id, cx, cy, rx, ry, seed, pal, f = 0, scale = 1, haze = 0, stal = true, bounds = 2600 }) => {
  const pts = blobPts(cx, cy, rx, ry, seed, 0.16, 20);
  const hole = smoothClosed(pts);
  const outer = `M${cx - bounds},${cy - bounds} L${cx + bounds},${cy - bounds} L${cx + bounds},${cy + bounds} L${cx - bounds},${cy + bounds} Z`;
  // inner wall of the opening (tunnel thickness): a smaller contour shifted down/inward
  const inner = smoothClosed(blobPts(cx + (rnd(seed) - 0.5) * 30 * scale, cy + ry * 0.08, rx * 0.86, ry * 0.84, seed + 5, 0.14, 20));
  // limestone plates (facets): irregular polygons with lit top edge and dark lower edge
  const plates = Array.from({ length: 34 }, (_, i) => {
    const a = rnd(seed + i * 3.3) * Math.PI * 2, d = 1.08 + rnd(seed + i * 5.1) * 0.9;
    const px = cx + Math.cos(a) * rx * d, py = cy + Math.sin(a) * ry * d;
    const R = (70 + rnd(seed + i * 7) * 130) * scale, k = 5 + Math.floor(rnd(seed + i) * 3);
    const poly: Pt[] = Array.from({ length: k }, (_, j) => { const b = (j / k) * Math.PI * 2 + rnd(seed + i + j) * 0.5; const rr = R * (0.65 + rnd(seed + i * 9 + j) * 0.5); return [px + Math.cos(b) * rr * 1.25, py + Math.sin(b) * rr * 0.75]; });
    return { poly, tone: rnd(seed + i * 11) };
  });
  return (
    <g>
      <clipPath id={`${id}_m`}><path d={`${outer} ${hole}`} clipRule="evenodd" /></clipPath>
      <linearGradient id={`${id}_lg`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={pal.light} /><stop offset="0.45" stopColor={pal.base} /><stop offset="1" stopColor={pal.deep} /></linearGradient>
      <path d={`${outer} ${hole}`} fill={`url(#${id}_lg)`} fillRule="evenodd" />
      <g clipPath={`url(#${id}_m)`}>
        {plates.map(({ poly, tone }, i) => {
          const top = poly.reduce((m, q) => (q[1] < m[1] ? q : m), poly[0]);
          return <g key={i}>
            <polygon points={poly.map((q) => q.join(',')).join(' ')} fill={tone > 0.66 ? pal.light : tone > 0.33 ? pal.base : pal.shade} opacity={0.55} stroke={pal.deep} strokeWidth={Math.max(1.5, 4 * scale)} strokeLinejoin="round" />
            <path d={`M${poly[poly.length - 1][0]},${poly[poly.length - 1][1]} L${top[0]},${top[1]} L${poly[(poly.indexOf(top) + 1) % poly.length][0]},${poly[(poly.indexOf(top) + 1) % poly.length][1]}`} stroke={pal.light} strokeWidth={Math.max(1.5, 5 * scale)} fill="none" opacity={0.45} strokeLinejoin="round" />
          </g>;
        })}
        {/* crevices: dark wedges radiating from the opening */}
        {Array.from({ length: 10 }, (_, i) => {
          const a = rnd(seed + i * 9) * Math.PI * 2, r0 = 1.02, r1 = 1.25 + rnd(seed + i) * 0.5, w = (0.03 + rnd(seed + i * 2) * 0.05);
          const P = (rr: number, da: number): string => `${(cx + Math.cos(a + da) * rx * rr).toFixed(0)},${(cy + Math.sin(a + da) * ry * rr).toFixed(0)}`;
          return <polygon key={`c${i}`} points={`${P(r0, -w)} ${P(r1, 0)} ${P(r0, w)}`} fill={pal.deep} opacity={0.85} />;
        })}
        {/* flowstone streaks (vertical mineral drips, wet) */}
        {Array.from({ length: 10 }, (_, i) => {
          const x = cx - rx * 1.5 + rnd(seed + i * 4) * rx * 3, y = cy - ry * 1.4 + rnd(seed + i * 6) * ry * 0.6, L = (90 + rnd(seed + i) * 200) * scale;
          return <path key={`s${i}`} d={`M${x},${y} C${x + 6},${y + L * 0.4} ${x - 6},${y + L * 0.7} ${x + 2},${y + L}`} stroke={pal.wet} strokeWidth={Math.max(2, 6 * scale)} opacity={0.16} fill="none" strokeLinecap="round" />;
        })}
        {haze > 0 ? <rect x={cx - bounds} y={cy - bounds} width={bounds * 2} height={bounds * 2} fill="#9fb4bc" opacity={haze} /> : null}
      </g>
      {/* inner wall of the opening: rock receding into shadow */}
      <clipPath id={`${id}_h`}><path d={hole} /></clipPath>
      <g clipPath={`url(#${id}_h)`}>
        <path d={`${hole} ${inner}`} fillRule="evenodd" fill={pal.shade} />
        <path d={`${hole} ${inner}`} fillRule="evenodd" fill={pal.deep} opacity={0.5} transform={`translate(0,${-ry * 0.04})`} />
      </g>
      {/* rim of the opening: dark ink + a wet highlight on the upper lip */}
      <path d={hole} fill="none" stroke={INK7} strokeWidth={Math.max(2, 6 * scale)} />
      <path d={hole} fill="none" stroke={pal.wet} strokeWidth={Math.max(1, 3 * scale)} opacity={0.35} transform={`translate(0,${4 * scale})`} clipPath={`url(#${id}_m)`} />
      {stal ? <Stalactites pts={pts} cy={cy} pal={pal} seed={seed} f={f} scale={scale} /> : null}
    </g>
  );
};

/** Water body: base, depth gradient, animated ripple bands, optional rain rings. y = surface line. */
export const Water: React.FC<{ id: string; y: number; x0?: number; x1?: number; f: number; c?: [string, string]; rings?: number; flow?: number; h?: number; clip?: string }> = ({ id, y, x0 = -600, x1 = 1700, f, c = ['#3f5a5a', '#14201f'], rings = 0, flow = 0.6, h = 1400, clip }) => (
  <g clipPath={clip ? `url(#${id}_clip)` : undefined}>
    {clip ? <clipPath id={`${id}_clip`}><path d={clip} /></clipPath> : null}
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient>
    <rect x={x0} y={y} width={x1 - x0} height={h} fill={`url(#${id})`} />
    {Array.from({ length: 18 }, (_, k) => {
      const yy = y + 8 + Math.pow(k, 1.45) * 9, amp = 3 + k * 0.6, ph = f * 0.08 * flow + k * 1.3;
      const pts: string[] = []; for (let s = 0; s <= 24; s++) { const x = x0 + ((x1 - x0) * s) / 24; pts.push(`${x.toFixed(0)},${(yy + Math.sin(s * 0.9 + ph) * amp).toFixed(1)}`); }
      return <polyline key={k} points={pts.join(' ')} fill="none" stroke="#a9c9cc" strokeWidth={1.5 + k * 0.15} opacity={0.18 + (k % 3) * 0.05} />;
    })}
    {Array.from({ length: rings }, (_, k) => {
      const t = ((f + k * 17) % 30) / 30, x = x0 + rnd(k * 3 + Math.floor((f + k * 17) / 30)) * (x1 - x0), yy = y + 30 + rnd(k * 7) * 500;
      return <ellipse key={`r${k}`} cx={x} cy={yy} rx={6 + t * 40} ry={2 + t * 10} fill="none" stroke="#cfe2e6" strokeWidth={2} opacity={(1 - t) * 0.6} />;
    })}
    <path d={`M${x0},${y} L${x1},${y}`} stroke="#cfe2e6" strokeWidth={3} opacity={0.35} />
  </g>
);

/** Rain streaks (two depths) — exterior shots. */
export const Rain: React.FC<{ f: number; n?: number; o?: number; slant?: number }> = ({ f, n = 140, o = 0.5, slant = -0.18 }) => (
  <g opacity={o}>
    {Array.from({ length: n }, (_, i) => {
      const L = 40 + rnd(i) * 70, sp = 38 + rnd(i * 3) * 30, x = -200 + rnd(i * 5) * 1500 + ((f * sp * slant) % 300), y = ((rnd(i * 7) * 2400 + f * sp) % 2400) - 300;
      return <line key={i} x1={x} y1={y} x2={x + L * slant} y2={y + L} stroke="#d6e4ea" strokeWidth={i % 4 ? 1.6 : 3} opacity={i % 4 ? 0.55 : 0.85} />;
    })}
  </g>
);

// ============================================================================ LIGHT-BY-REVELATION
export interface Beam { x: number; y: number; ang: number; spread: number; len: number; I: number; warm?: boolean }
const conePts = (b: Beam, k = 1): string => {
  const a = (b.ang * Math.PI) / 180, s = ((b.spread * k) * Math.PI) / 180;
  return `${b.x},${b.y} ${b.x + Math.cos(a - s) * b.len},${b.y + Math.sin(a - s) * b.len} ${b.x + Math.cos(a) * b.len * 1.06},${b.y + Math.sin(a) * b.len * 1.06} ${b.x + Math.cos(a + s) * b.len},${b.y + Math.sin(a + s) * b.len}`;
};

/**
 * LitScene: draws `children` twice — a readable night version (desaturated, cool, ~28% luminance) and the
 * full-colour version revealed by a mask made of the beams + extra light pools. `glow` adds visible beam
 * volumes (screen) for mist/rain/dust in the air.
 */
export const LitScene: React.FC<{
  id: string; beams: Beam[]; pools?: Array<{ x: number; y: number; r: number; I: number }>; ambient?: number; night?: number; glow?: number; children: React.ReactNode;
}> = ({ id, beams, pools = [], ambient = 0.06, night = 0.3, glow = 0.35, children }) => {
  const v = Math.round(255 * ambient);
  return (
    <g>
      <defs>
        <filter id={`${id}_night`} colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values={`${0.18 * night * 3.3} ${0.1 * night * 3.3} ${0.06 * night * 3.3} 0 0  ${0.1 * night * 3.3} ${0.2 * night * 3.3} ${0.08 * night * 3.3} 0 0.01  ${0.1 * night * 3.3} ${0.14 * night * 3.3} ${0.26 * night * 3.3} 0 0.03  0 0 0 1 0`} />
        </filter>
        <filter id={`${id}_mblur`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="22" /></filter>
        <mask id={`${id}_mask`} maskUnits="userSpaceOnUse" x={-2000} y={-2000} width={5000} height={6000}>
          <rect x={-2000} y={-2000} width={5000} height={6000} fill={`rgb(${v},${v},${v})`} />
          <g filter={`url(#${id}_mblur)`}>
            {beams.map((b, i) => {
              const a = (b.ang * Math.PI) / 180;
              return <g key={i}>
                <linearGradient id={`${id}_g${i}`} gradientUnits="userSpaceOnUse" x1={b.x} y1={b.y} x2={b.x + Math.cos(a) * b.len} y2={b.y + Math.sin(a) * b.len}>
                  <stop offset="0" stopColor="#fff" stopOpacity={b.I} /><stop offset="0.65" stopColor="#fff" stopOpacity={b.I * 0.75} /><stop offset="1" stopColor="#fff" stopOpacity={0} />
                </linearGradient>
                <polygon points={conePts(b)} fill={`url(#${id}_g${i})`} />
                <ellipse cx={b.x + Math.cos(a) * b.len * 0.72} cy={b.y + Math.sin(a) * b.len * 0.72} rx={b.len * 0.3} ry={b.len * 0.22} fill="#fff" opacity={b.I * 0.45} />
              </g>;
            })}
            {pools.map((p, i) => <circle key={`p${i}`} cx={p.x} cy={p.y} r={p.r} fill="#fff" opacity={p.I} />)}
          </g>
        </mask>
      </defs>
      <g filter={`url(#${id}_night)`}>{children}</g>
      <g mask={`url(#${id}_mask)`}>{children}</g>
      {/* visible beam volumes in humid air */}
      <g style={{ mixBlendMode: 'screen' }}>
        {beams.map((b, i) => {
          const a = (b.ang * Math.PI) / 180;
          return <g key={i} opacity={glow * b.I}>
            <linearGradient id={`${id}_v${i}`} gradientUnits="userSpaceOnUse" x1={b.x} y1={b.y} x2={b.x + Math.cos(a) * b.len} y2={b.y + Math.sin(a) * b.len}>
              <stop offset="0" stopColor={b.warm ? '#ffe4b0' : '#e8f4ff'} stopOpacity={0.9} /><stop offset="1" stopColor={b.warm ? '#ffe4b0' : '#e8f4ff'} stopOpacity={0} />
            </linearGradient>
            <polygon points={conePts(b, 0.55)} fill={`url(#${id}_v${i})`} />
            <circle cx={b.x} cy={b.y} r={18} fill="#fffaf0" />
            <circle cx={b.x} cy={b.y} r={46} fill="#fffaf0" opacity={0.35} />
          </g>;
        })}
      </g>
    </g>
  );
};

/** Specular streaks where a beam meets the water (broken, shimmering). */
export const WaterGlints: React.FC<{ x: number; y: number; w: number; f: number; I?: number }> = ({ x, y, w, f, I = 1 }) => (
  <g style={{ mixBlendMode: 'screen' }} opacity={I}>
    {Array.from({ length: 14 }, (_, k) => {
      const yy = y + k * 9 + Math.sin(f * 0.2 + k) * 2, ww = w * (1 - k / 16) * (0.6 + 0.4 * Math.sin(f * 0.3 + k * 2));
      return <line key={k} x1={x - ww / 2 + Math.sin(f * 0.15 + k) * 12} y1={yy} x2={x + ww / 2 + Math.sin(f * 0.15 + k) * 12} y2={yy} stroke="#fff8e6" strokeWidth={3} opacity={0.75 - k * 0.04} />;
    })}
  </g>
);

/** Organic limestone column / stalagmite (tapered, bulging, wet edge) — breaks passage symmetry. */
export const Column: React.FC<{ x: number; top: number; bottom: number; w: number; seed: number; pal: RockPal }> = ({ x, top, bottom, w, seed, pal }) => {
  const h = bottom - top, j = (k: number) => (rnd(seed + k) - 0.5) * w * 0.9;
  const d = `M${x - w * 0.6 + j(1)},${top} C${x - w * 0.15 + j(2)},${top + h * 0.35} ${x - w * 0.95 + j(3)},${top + h * 0.55} ${x - w * 1.1 + j(4)},${bottom} L${x + w * 0.95 + j(5)},${bottom} C${x + w * 1.0 + j(6)},${top + h * 0.6} ${x + w * 0.2 + j(7)},${top + h * 0.38} ${x + w * 0.55 + j(8)},${top} Z`;
  return <g>
    <path d={d} fill={pal.base} stroke={INK7} strokeWidth={5} />
    <path d={`M${x - w * 0.45 + j(1)},${top + 20} C${x - w * 0.2 + j(2)},${top + h * 0.3} ${x - w * 0.42 + j(3)},${top + h * 0.6} ${x - w * 0.7 + j(4)},${bottom - 20}`} stroke={pal.wet} strokeWidth={5} fill="none" opacity={0.35} />
    {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${x - w * 0.5},${top + h * (0.15 + k * 0.14)} q${w * 0.5},${10 + k * 2} ${w},0`} stroke={pal.shade} strokeWidth={4} fill="none" opacity={0.6} />)}
  </g>;
};
