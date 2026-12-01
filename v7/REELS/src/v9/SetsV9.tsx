// SHADO CLIPS V9 — human-world sets for Ep08 (static layers registered for baking: drawn once, reused every frame).
import React from 'react';
import { INK7 } from '../v7/GeometryV7';
import { Look7, Outfit7 } from '../v7/RigV7';
import { JUNGLE, LeafClump, rr } from '../v8/NatureV8';
import { registerStatic, Static } from './StaticV9';
import { Chair, Glow, MatDefs, Plant, Sil, Tex } from './KitV9';

type P = [number, number];
const L2 = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const pts = (q: P[]) => q.map((p) => p.join(',')).join(' ');

// ------------------------------------------------------------------------------------------- CAST V9
const skin = (i: number) => [
  { skin: '#e8c09c', skinShade: '#b98a6e', skinDeep: '#8a5e4c', skinLight: '#fbe0c4', blush: '#e0907a', lip: '#b86a5e' }, // East Asian light
  { skin: '#f2cdb4', skinShade: '#c7957f', skinDeep: '#9a6460', skinLight: '#fff0e0', blush: '#ea9888', lip: '#c27070' },   // European fair
  { skin: '#c99068', skinShade: '#986048', skinDeep: '#6c4034', skinLight: '#e8b48c', blush: '#c46c54', lip: '#94524a' },   // tan
  { skin: '#8a5a3e', skinShade: '#603a28', skinDeep: '#40241a', skinLight: '#b07a58', blush: '#94503a', lip: '#5e3226' },   // dark
][i];
const look = (s: number, o: Partial<Look7>): Look7 => ({ ...skin(s), iris: '#2a1a12', hairShade: '#0a0707', hairLight: '#4a3a30', ...o } as Look7);
const fit = (top: string, sh: string, lt: string, inner: string, innerShade: string, bottom = '#2a2c34'): Outfit7 => ({ top, topShade: sh, topLight: lt, inner, innerShade, bottom, bottomShade: '#16171c', bottomLight: '#4a4c58', shoe: '#1c1c20', shoeShade: '#0a0a0c' });
export const COAT = (inner: string, innerShade: string, bottom?: string) => fit('#f1f3f1', '#c3cbcc', '#ffffff', inner, innerShade, bottom);
/** Li Wenliang (ophthalmologist, Wuhan Central Hospital, 33): glasses, short black hair, white coat over a dark sweater. */
export const LI = { L: look(0, { hair: 'employeeShort', hairBase: '#141012', glasses: true }), O: COAT('#2e3a4c', '#1c2432') };
/** Katalin Karikó (Hungarian biochemist, mRNA research): short curly light-brown hair, lab coat over a plum blouse. */
export const KARIKO = { L: look(1, { hair: 'curly', hairBase: '#a8845c', hairShade: '#6e5236', hairLight: '#dcc09a', iris: '#4a5a3a' }), O: COAT('#7a4a6a', '#4e2c44', '#3a3640') };
export const NURSE = { L: look(0, { hair: 'bun', hairBase: '#1a1210' }), O: fit('#e8f0f4', '#b4c4cc', '#ffffff', '#e8f0f4', '#b4c4cc', '#e8f0f4') };
export const PATIENT = { L: look(0, { hair: 'buzz', hairBase: '#1a1412' }), O: fit('#5a6a7a', '#3a4654', '#7e90a0', '#5a6a7a', '#3a4654') };

// ------------------------------------------------------------------------------------------- HOSPITAL CORRIDOR (Wuhan, night, Dec 2019)
const VP: P = [560, 900];
const NEAR = { l: -300, r: 1380, t: -300, b: 2300 }, FAR = { l: 450, r: 670, t: 790, b: 1040 };
const at = (nx: number, ny: number, t: number): P => { // point on a near-plane position (nx,ny) receding to depth t (0 near → 1 far)
  const fx = FAR.l + ((nx - NEAR.l) / (NEAR.r - NEAR.l)) * (FAR.r - FAR.l), fy = FAR.t + ((ny - NEAR.t) / (NEAR.b - NEAR.t)) * (FAR.b - FAR.t);
  const k = 1 - Math.pow(1 - t, 2.2); return [nx + (fx - nx) * k, ny + (fy - ny) * k];
};
const HospitalBG: React.FC = () => {
  const wainY = 1500, railY = 1440;
  const wall = (side: 'l' | 'r') => {
    const x = side === 'l' ? NEAR.l : NEAR.r;
    return {
      upper: [at(x, NEAR.t, 0), at(x, NEAR.t, 1), at(x, railY, 1), at(x, railY, 0)] as P[],
      lower: [at(x, railY, 0), at(x, railY, 1), at(x, NEAR.b, 1), at(x, NEAR.b, 0)] as P[],
    };
  };
  const Lw = wall('l'), Rw = wall('r');
  const door = (side: 'l' | 'r', t0: number, t1: number, k: number) => {
    const x = side === 'l' ? NEAR.l : NEAR.r;
    const q = [at(x, 300, t0), at(x, 300, t1), at(x, NEAR.b, t1), at(x, NEAR.b, t0)];
    const w = [L2(q[0], q[1], 0.25), L2(q[0], q[1], 0.75), L2(L2(q[0], q[3], 0.32), L2(q[1], q[2], 0.32), 0.75), L2(L2(q[0], q[3], 0.32), L2(q[1], q[2], 0.32), 0.25)];
    w[0] = L2(L2(q[0], q[3], 0.1), L2(q[1], q[2], 0.1), 0.25); w[1] = L2(L2(q[0], q[3], 0.1), L2(q[1], q[2], 0.1), 0.75);
    return <g key={`${side}${k}`}><polygon points={pts(q)} fill="#9a7a58" stroke={INK7} strokeWidth={3} /><polygon points={pts(q)} fill="#000" opacity={side === 'r' ? 0.18 : 0.05} /><polygon points={pts(w)} fill="#3a4a58" stroke={INK7} strokeWidth={2} /><polygon points={pts(w)} fill="#9fc4d8" opacity={0.25} /></g>;
  };
  return (
    <g>
      <defs>
        <linearGradient id="hfl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6e7a72" /><stop offset="1" stopColor="#a6b0a6" /></linearGradient>
        <linearGradient id="hce" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c8ccc4" /><stop offset="1" stopColor="#8e948c" /></linearGradient>
        <radialGradient id="hfar" cx="0.5" cy="0.5" r="0.6"><stop offset="0" stopColor="#2a3c58" /><stop offset="1" stopColor="#101a2a" /></radialGradient>
        <filter id="hbl" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14" /></filter>
        <filter id="htex" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.02 0.004" numOctaves="3" seed="8" /><feColorMatrix type="matrix" values="0 0 0 0 0.3  0 0 0 0 0.32  0 0 0 0 0.3  0.5 0 0 0 -0.15" /></filter>
      </defs>
      {/* ceiling, floor, far window */}
      <polygon points={pts([at(NEAR.l, NEAR.t, 0), at(NEAR.r, NEAR.t, 0), at(NEAR.r, NEAR.t, 1), at(NEAR.l, NEAR.t, 1)])} fill="url(#hce)" />
      <polygon points={pts([at(NEAR.l, NEAR.b, 0), at(NEAR.r, NEAR.b, 0), at(NEAR.r, NEAR.b, 1), at(NEAR.l, NEAR.b, 1)])} fill="url(#hfl)" />
      <rect x={FAR.l} y={FAR.t} width={FAR.r - FAR.l} height={FAR.b - FAR.t} fill="#d8dad0" />
      <rect x={FAR.l + 40} y={FAR.t + 40} width={FAR.r - FAR.l - 80} height={120} fill="url(#hfar)" stroke={INK7} strokeWidth={3} />
      {[0, 1, 2].map((i) => <line key={i} x1={FAR.l + 40 + (i + 1) * 35} y1={FAR.t + 40} x2={FAR.l + 40 + (i + 1) * 35} y2={FAR.t + 160} stroke="#c8ccc4" strokeWidth={4} />)}
      {/* walls: upper off-white, lower pale-green wainscot, handrail */}
      {[Lw, Rw].map((w, i) => <g key={i}><polygon points={pts(w.upper)} fill={i ? '#dcdad0' : '#ecebe2'} /><polygon points={pts(w.lower)} fill={i ? '#8fb09e' : '#a6c6b2'} /></g>)}
      {[NEAR.l, NEAR.r].map((x, i) => <g key={`r${i}`}><line x1={at(x, railY, 0)[0]} y1={at(x, railY, 0)[1]} x2={at(x, railY, 1)[0]} y2={at(x, railY, 1)[1]} stroke="#7a6a58" strokeWidth={18} /><line x1={at(x, wainY + 400, 0)[0]} y1={at(x, wainY + 400, 0)[1]} x2={at(x, wainY + 400, 1)[0]} y2={at(x, wainY + 400, 1)[1]} stroke="#5e7466" strokeWidth={10} /></g>)}
      {[0.08, 0.38, 0.62].map((t, k) => door('l', t, t + 0.12 - k * 0.025, k))}
      {[0.2, 0.5, 0.7].map((t, k) => door('r', t, t + 0.1 - k * 0.02, k))}
      {/* department sign: 眼科 (ophthalmology) */}
      {(() => { const a = at(NEAR.r, 420, 0.33), b = at(NEAR.r, 420, 0.43), c = at(NEAR.r, 600, 0.43), d = at(NEAR.r, 600, 0.33); return <g><polygon points={pts([a, b, c, d])} fill="#1f5aa0" stroke={INK7} strokeWidth={3} /><text x={(a[0] + b[0]) / 2} y={(a[1] + d[1]) / 2 + 18} fontSize={46} fontFamily="WenQuanYi Zen Hei, Noto Sans CJK SC, sans-serif" fill="#ffffff" textAnchor="middle" transform={`skewY(${-12})`} style={{ transformOrigin: `${(a[0] + b[0]) / 2}px ${(a[1] + d[1]) / 2}px` }}>眼科</text></g>; })()}
      {/* fluorescent ceiling panels receding */}
      {[0.05, 0.22, 0.4, 0.56, 0.7, 0.82].map((t, k) => { const q = [at(350, NEAR.t, t), at(730, NEAR.t, t), at(730, NEAR.t, t + 0.05), at(350, NEAR.t, t + 0.05)]; return <g key={k}><polygon points={pts(q)} fill="#fbfff4" stroke="#9aa09a" strokeWidth={2} /></g>; })}
      {/* floor: tile seams, wet sheen, reflected lights */}
      {Array.from({ length: 12 }, (_, i) => { const x = NEAR.l + (i / 11) * (NEAR.r - NEAR.l); const a = at(x, NEAR.b, 0), b = at(x, NEAR.b, 1); return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#5e6a62" strokeWidth={2} opacity={0.5} />; })}
      {[0.1, 0.25, 0.42, 0.6, 0.78].map((t, i) => { const a = at(NEAR.l, NEAR.b, t), b = at(NEAR.r, NEAR.b, t); return <line key={`h${i}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#5e6a62" strokeWidth={2} opacity={0.4} />; })}
      <polygon points={pts([at(NEAR.l, NEAR.b, 0), at(NEAR.r, NEAR.b, 0), at(NEAR.r, NEAR.b, 1), at(NEAR.l, NEAR.b, 1)])} filter="url(#htex)" opacity={0.6} />
      {[0.05, 0.22, 0.4, 0.56, 0.7].map((t, k) => { const c = at(540, NEAR.b, t + 0.03); return <ellipse key={`fr${k}`} cx={c[0]} cy={c[1]} rx={180 * (1 - t)} ry={36 * (1 - t)} fill="#f6fff0" opacity={0.35} filter="url(#hbl)" />; })}
      {/* waiting bench + bins along the right wall */}
      {(() => { const a = at(NEAR.r - 60, 1760, 0.5), b = at(NEAR.r - 60, 1760, 0.62); return <g><line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#3a6aa0" strokeWidth={26} /><line x1={a[0]} y1={a[1]} x2={a[0]} y2={a[1] + 60} stroke="#2a2c30" strokeWidth={6} /><line x1={b[0]} y1={b[1]} x2={b[0]} y2={b[1] + 40} stroke="#2a2c30" strokeWidth={6} /></g>; })()}
      {/* soft vignette of corridor depth */}
      <rect x={-300} y={-300} width={1700} height={2600} fill="#0c1218" opacity={0.08} />
    </g>
  );
};
export const HOSPITAL_BG = registerStatic('ep08_hospital_v1', { b: [-300, -300, 1700, 2600], C: HospitalBG });
export const HospitalCorridor: React.FC<{ f: number; children?: React.ReactNode; focus?: number }> = ({ f, children, focus = 1 }) => (
  <g>
    <Static k={HOSPITAL_BG2} focus={focus} />
    {/* a fluorescent tube flickers far down the hall */}
    {(() => { const q = [at(350, NEAR.t, 0.7), at(730, NEAR.t, 0.7), at(730, NEAR.t, 0.75), at(350, NEAR.t, 0.75)]; const on = (f % 97) < 4 || (f % 53) === 7; return <polygon points={pts(q)} fill="#2a2e2a" opacity={on ? 0.7 : 0} />; })()}
    {children}
  </g>
);

// ------------------------------------------------------------------------------------------- EMPTY CITY (Wuhan, lockdown, dusk)
const CityBG: React.FC = () => {
  const towers = (n: number, y0: number, hMin: number, hMax: number, c: string, win: string, seed: number, wMin = 70, op = 1) =>
    Array.from({ length: n }, (_, i) => {
      const w = wMin + rr(seed + i) * 90, x = -400 + i * (2000 / n) + rr(seed + i * 3) * 40, h = hMin + rr(seed + i * 7) * (hMax - hMin);
      return <g key={i} opacity={op}>
        <rect x={x} y={y0 - h} width={w} height={h + 400} fill={c} stroke={INK7} strokeWidth={op > 0.8 ? 3 : 0} />
        <rect x={x + w * 0.62} y={y0 - h} width={w * 0.38} height={h + 400} fill="#000" opacity={0.18} />
        {Array.from({ length: Math.floor(h / 34) }, (_, r) => Array.from({ length: Math.floor(w / 22) }, (_, cI) => {
          const lit = rr(seed + i * 31 + r * 7 + cI) > 0.72;
          return <rect key={`${r}_${cI}`} x={x + 8 + cI * 22} y={y0 - h + 14 + r * 34} width={12} height={18} fill={lit ? win : '#2a3448'} opacity={lit ? 0.9 : 0.55} />;
        }))}
      </g>;
    });
  return (
    <g>
      <defs>
        <linearGradient id="csky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#24304f" /><stop offset="0.45" stopColor="#6a6a8a" /><stop offset="0.75" stopColor="#d89a7a" /><stop offset="1" stopColor="#f2c49a" /></linearGradient>
        <linearGradient id="croad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a4a52" /><stop offset="1" stopColor="#2a2a30" /></linearGradient>
        <filter id="cbl" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="20" /></filter>
        <filter id="ctex" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.03 0.006" numOctaves="3" seed="3" /><feColorMatrix type="matrix" values="0 0 0 0 0.2  0 0 0 0 0.2  0 0 0 0 0.22  0.6 0 0 0 -0.2" /></filter>
      </defs>
      <rect x={-400} y={-400} width={1900} height={2900} fill="url(#csky)" />
      <circle cx={820} cy={980} r={60} fill="#ffe0b0" opacity={0.85} filter="url(#cbl)" />
      <g>{towers(16, 1120, 220, 520, '#7a7c96', '#f4d49a', 5, 60, 0.55)}</g>
      <rect x={-400} y={700} width={1900} height={500} fill="#e8b48e" opacity={0.25} filter="url(#cbl)" />
      <g>{towers(10, 1200, 380, 760, '#5a6078', '#ffd890', 11, 90, 0.95)}</g>
      {/* elevated expressway with pillars, curving across */}
      <path d="M-400,1210 C100,1160 600,1180 1500,1120 L1500,1170 C600,1230 100,1210 -400,1262 Z" fill="#8a8a92" stroke={INK7} strokeWidth={4} />
      <path d="M-400,1262 C100,1210 600,1230 1500,1170 L1500,1186 C600,1246 100,1226 -400,1278 Z" fill="#4a4a54" />
      {[-200, 120, 440, 760, 1080, 1360].map((x, i) => <rect key={i} x={x} y={1240 - i * 10} width={36} height={160} fill="#6e6e78" stroke={INK7} strokeWidth={3} />)}
      {/* boulevard converging to the horizon, lanes, crosswalk, median planters */}
      <polygon points="-400,2500 1500,2500 640,1330 480,1330" fill="url(#croad)" />
      <polygon points="-400,2500 1500,2500 640,1330 480,1330" filter="url(#ctex)" opacity={0.6} />
      <polygon points="-400,1330 480,1330 -400,2100" fill="#6a6a70" /><polygon points="1500,1330 640,1330 1500,2100" fill="#62626a" />
      {[0.25, 0.5, 0.75].map((k, i) => Array.from({ length: 12 }, (_, j) => { const t0 = j / 12, t1 = t0 + 0.035; const xa = (t: number) => 480 + 160 * k + (-400 + 1900 * k - 480 - 160 * k) * Math.pow(t, 1.6), ya = (t: number) => 1330 + 1170 * Math.pow(t, 1.6);
        return <polygon key={`${i}_${j}`} points={pts([[xa(t0) - 3 * (1 + t0 * 4), ya(t0)], [xa(t0) + 3 * (1 + t0 * 4), ya(t0)], [xa(t1) + 3 * (1 + t1 * 4), ya(t1)], [xa(t1) - 3 * (1 + t1 * 4), ya(t1)]])} fill="#e8e4d4" opacity={0.85} />; }))}
      {Array.from({ length: 10 }, (_, i) => <rect key={`cw${i}`} x={-200 + i * 150} y={2140} width={90} height={60} fill="#e8e4d4" opacity={0.85} transform={`skewX(${(i - 4.5) * -4})`} />)}
      {/* plane trees + street lamps along both sides */}
      {[0.1, 0.25, 0.4, 0.55, 0.7].map((t, i) => [-1, 1].map((sd) => { const x = 560 + sd * (90 + 1050 * Math.pow(1 - t, 1.4)), y = 1340 + 1100 * Math.pow(1 - t, 1.6), s = 0.25 + 1.1 * Math.pow(1 - t, 1.5);
        return <g key={`${i}${sd}`}>
          <rect x={x - 8 * s} y={y - 260 * s} width={16 * s} height={260 * s} fill="#5a4a3a" stroke={INK7} strokeWidth={2} />
          <LeafClump x={x} y={y - 300 * s} r={130 * s} n={16} seed={i * 7 + sd} g={{ ...JUNGLE, light: '#5a7a46', hi: '#a0a86a' }} />
          <g transform={`translate(${x + sd * 70 * s},${y})`}><rect x={-4 * s} y={-420 * s} width={8 * s} height={420 * s} fill="#3a3c44" /><path d={`M0,${-420 * s} q${-sd * 40 * s},${-10 * s} ${-sd * 60 * s},${10 * s}`} stroke="#3a3c44" strokeWidth={6 * s} fill="none" /><ellipse cx={-sd * 60 * s} cy={-405 * s} rx={16 * s} ry={8 * s} fill="#fff2c0" /></g>
        </g>; }))}
      <rect x={-400} y={1000} width={1900} height={500} fill="#f2c49a" opacity={0.18} filter="url(#cbl)" />
    </g>
  );
};
export const CITY_BG = registerStatic('ep08_city_v1', { b: [-400, -400, 1900, 2900], C: CityBG });
export const EmptyCity: React.FC<{ f: number; children?: React.ReactNode; focus?: number }> = ({ f, children, focus = 1 }) => (
  <g>
    <Static k={CITY_BG2} focus={focus} />
    {/* blinking amber signals (no traffic), lamp glow, birds crossing, drifting haze */}
    {[[300, 1500, 1], [820, 1480, -1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x},${y})`}><rect x={-4} y={0} width={8} height={300} fill="#2a2c30" /><rect x={-22} y={-90} width={44} height={96} rx={8} fill="#1c1c20" stroke={INK7} strokeWidth={3} />
      <circle cy={-66} r={12} fill="#3a1414" /><circle cy={-38} r={12} fill={(Math.floor(f / 15) + i) % 2 ? '#ffb020' : '#3a2a10'} /><circle cy={-10} r={12} fill="#143a1a" />{(Math.floor(f / 15) + i) % 2 ? <circle cy={-38} r={36} fill="#ffb020" opacity={0.25} /> : null}{void s}</g>)}
    {Array.from({ length: 5 }, (_, i) => { const t = ((f * 1.2 + i * 60) % 700) / 700; const x = -100 + t * 1300, y = 600 + i * 30 - Math.sin(t * 6) * 20; const w = Math.sin(f * 0.5 + i) * 8;
      return <path key={i} d={`M${x - 14},${y + w} Q${x - 6},${y - 6} ${x},${y} Q${x + 6},${y - 6} ${x + 14},${y + w}`} stroke="#1c1c24" strokeWidth={3} fill="none" />; })}
    {/* a plastic bag tumbling across the empty boulevard */}
    {(() => { const t = (f % 240) / 240, x = 1200 - t * 1400, y = 2000 - Math.abs(Math.sin(t * 9)) * 120; return <g transform={`translate(${x},${y}) rotate(${f * 4})`}><path d="M-18,-10 C-10,-24 14,-22 20,-8 C24,10 4,20 -10,14 C-22,8 -24,0 -18,-10 Z" fill="#eef0f2" stroke={INK7} strokeWidth={2.5} opacity={0.9} /></g>; })()}
    {children}
  </g>
);

// ------------------------------------------------------------------------------------------- RESEARCH LAB (daylight)
const LabBG: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="lwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d8dccc" /><stop offset="1" stopColor="#b8bca8" /></linearGradient>
      <linearGradient id="lwin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4f8ff" /><stop offset="1" stopColor="#b8d0e8" /></linearGradient>
      <filter id="lbl" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="16" /></filter>
    </defs>
    <rect x={-400} y={-400} width={1900} height={2900} fill="url(#lwall)" />
    {/* window with blinds (daylight key from the left) */}
    <rect x={-260} y={200} width={560} height={820} fill="url(#lwin)" stroke={INK7} strokeWidth={5} />
    {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-260} y={210 + i * 50} width={560} height={22} fill="#e4e6dc" opacity={0.85} />)}
    <polygon points="300,200 900,700 900,1900 300,1020" fill="#fffbe8" opacity={0.18} filter="url(#lbl)" />
    {/* shelves with reagent bottles */}
    {[420, 640].map((y, s) => <g key={s}><rect x={420} y={y} width={1100} height={16} fill="#8a7a62" stroke={INK7} strokeWidth={3} />
      {Array.from({ length: 13 }, (_, i) => { const x = 450 + i * 82 + rr(i + s) * 10, h = 70 + rr(i * 3 + s) * 70, w = 40 + rr(i * 5 + s) * 24, c = ['#c86a3a', '#e8e4d8', '#6a8aa8', '#3a3a3a', '#a8c8a0'][i % 5];
        return <g key={i}><rect x={x} y={y - h} width={w} height={h} rx={8} fill={c} stroke={INK7} strokeWidth={3} opacity={0.95} /><rect x={x + 8} y={y - h * 0.62} width={w - 16} height={h * 0.3} fill="#f4f2ea" /><rect x={x + w * 0.25} y={y - h - 14} width={w * 0.5} height={16} fill="#2a2a30" /></g>; })}
    </g>)}
    {/* fume hood at the right edge */}
    <rect x={1180} y={800} width={360} height={840} fill="#e0e4dc" stroke={INK7} strokeWidth={5} /><rect x={1210} y={900} width={300} height={420} fill="#a8c0c8" opacity={0.6} stroke={INK7} strokeWidth={3} />
    {/* bench: black resin top, cabinets */}
    <rect x={-400} y={1500} width={1900} height={40} fill="#1c1e22" />
    <rect x={-400} y={1540} width={1900} height={1000} fill="#a89474" />
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-380 + i * 240} y={1580} width={220} height={400} fill="#b8a482" stroke={INK7} strokeWidth={3} />)}
    {/* equipment on the bench: centrifuge, microscope, tip boxes, tube racks, ice bucket */}
    <g transform="translate(1000,1500)"><rect x={-120} y={-150} width={240} height={150} rx={20} fill="#e8eaea" stroke={INK7} strokeWidth={4} /><ellipse cx={0} cy={-150} rx={110} ry={26} fill="#c8cccc" stroke={INK7} strokeWidth={3} /><rect x={-80} y={-60} width={60} height={24} fill="#3a4a5a" /></g>
    <g transform="translate(-120,1500)"><path d="M-60,0 L60,0 L40,-30 L-40,-30 Z" fill="#2a2c30" /><rect x={-14} y={-200} width={28} height={170} fill="#3a3c44" /><path d="M-10,-200 L60,-260 L80,-240 L20,-180 Z" fill="#e8e8e4" stroke={INK7} strokeWidth={3} /><rect x={-40} y={-90} width={90} height={14} fill="#1c1c20" /></g>
    {[[180, '#3a6ac8'], [270, '#e8c83a']].map(([x, c], i) => <g key={i} transform={`translate(${x},1500)`}><rect x={-40} y={-50} width={80} height={50} fill={String(c)} stroke={INK7} strokeWidth={3} />{Array.from({ length: 8 }, (_, k) => <circle key={k} cx={-30 + (k % 4) * 20} cy={-38 + Math.floor(k / 4) * 20} r={4} fill="#ffffff" opacity={0.6} />)}</g>)}
    <g transform="translate(760,1500)"><rect x={-90} y={-40} width={180} height={40} fill="#f0f0ea" stroke={INK7} strokeWidth={3} />{Array.from({ length: 8 }, (_, k) => <g key={k}><rect x={-80 + k * 21} y={-96} width={12} height={70} rx={6} fill="#f6f8f8" stroke={INK7} strokeWidth={2} /><rect x={-80 + k * 21} y={-60} width={12} height={34} fill={k % 3 ? '#f4d0d8' : '#d8e8f4'} /></g>)}</g>
    <rect x={-400} y={-400} width={1900} height={2900} fill="#fffbe8" opacity={0.05} />
  </g>
);
export const LAB_BG = registerStatic('ep08_lab_v1', { b: [-400, -400, 1900, 2900], C: LabBG });
export const Lab: React.FC<{ f: number; children?: React.ReactNode; focus?: number }> = ({ f, children, focus = 1 }) => (
  <g>
    <Static k={LAB_BG2} focus={focus} />
    {/* dust in the window light */}
    {Array.from({ length: 24 }, (_, i) => <circle key={i} cx={320 + ((rr(i) * 500 + f * 0.6) % 500)} cy={500 + ((rr(i + 3) * 900 - f * 0.4) % 900 + 900) % 900} r={2 + rr(i) * 2} fill="#fffbe8" opacity={0.4} />)}
    {children}
  </g>
);

// ------------------------------------------------------------------------------------------- V9.1 detail passes (richer materials, furniture, everyday objects)
const HospitalDetails: React.FC = () => {
  const onWall = (side: 'l' | 'r', t: number, ny: number): P => at(side === 'l' ? NEAR.l : NEAR.r, ny, t);
  const quad = (side: 'l' | 'r', t0: number, t1: number, y0: number, y1: number): P[] => [onWall(side, t0, y0), onWall(side, t1, y0), onWall(side, t1, y1), onWall(side, t0, y1)];
  return (
    <g>
      <MatDefs p="hd" />
      {/* wall grime + skirting, notice boards with pinned sheets, posters, clock, extinguisher, sanitiser, radiator */}
      <polygon points={pts(quad('l', 0, 1, NEAR.t, NEAR.b))} filter="url(#hd_concrete)" opacity={0.35} style={{ mixBlendMode: 'multiply' }} />
      <polygon points={pts(quad('r', 0, 1, NEAR.t, NEAR.b))} filter="url(#hd_concrete)" opacity={0.35} style={{ mixBlendMode: 'multiply' }} />
      {[[0.22, 0.32], [0.52, 0.58]].map(([a, b], i) => <g key={i}><polygon points={pts(quad('l', a, b, 700, 1200))} fill="#b08a5a" stroke={INK7} strokeWidth={3} />
        {[0, 1, 2, 3, 4].map((k) => { const u0 = a + (b - a) * (0.08 + (k % 3) * 0.3), u1 = u0 + (b - a) * 0.22, y0 = 740 + Math.floor(k / 3) * 230; return <polygon key={k} points={pts(quad('l', u0, u1, y0, y0 + 190))} fill={['#f4f2ea', '#fff8d8', '#e8f0f4', '#f8e8e8', '#f4f2ea'][k]} stroke="#8a8478" strokeWidth={1.5} />; })}</g>)}
      <polygon points={pts(quad('r', 0.6, 0.66, 520, 860))} fill="#e8f4f0" stroke={INK7} strokeWidth={3} /><polygon points={pts(quad('r', 0.605, 0.655, 560, 640))} fill="#2a8a6a" />
      {(() => { const c = onWall('l', 0.68, 520); return <g><circle cx={c[0]} cy={c[1]} r={28} fill="#f8f8f4" stroke={INK7} strokeWidth={4} /><path d={`M${c[0]},${c[1]} l0,-18 M${c[0]},${c[1]} l12,6`} stroke={INK7} strokeWidth={3} /></g>; })()}
      {(() => { const a = onWall('r', 0.12, 1600), b = onWall('r', 0.12, 1900); const w = (b[1] - a[1]) * 0.3; return <g><rect x={a[0] - w * 1.6} y={a[1]} width={w} height={b[1] - a[1]} rx={w / 2} fill="#c8282a" stroke={INK7} strokeWidth={4} /><rect x={a[0] - w * 1.6} y={a[1] - w * 0.4} width={w * 0.6} height={w * 0.5} fill="#2a2a2e" /></g>; })()}
      {(() => { const q = quad('l', 0.02, 0.09, 1640, 1980); return <g><polygon points={pts(q)} fill="#d8dcdc" stroke={INK7} strokeWidth={3} />{[0.2, 0.4, 0.6, 0.8].map((u) => { const a = L2(q[0], q[1], u), b = L2(q[3], q[2], u); return <line key={u} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#9aa0a0" strokeWidth={4} />; })}</g>; })()}
      {/* wheelchair + linen trolley parked along the walls */}
      {(() => { const c = at(NEAR.l + 260, 2000, 0.35); const k = 1 - Math.pow(0.65, 2.2); const sc = 1 - k * 0.85; return <g transform={`translate(${c[0]},${c[1]}) scale(${sc})`}><circle cx={0} cy={-70} r={70} fill="none" stroke="#3a3c44" strokeWidth={10} /><path d="M-40,-150 L40,-150 L50,-240 M-40,-150 L-30,-70 M40,-150 L60,-70" stroke="#7a8088" strokeWidth={10} fill="none" /><rect x={-50} y={-176} width={100} height={30} fill="#2a4a7a" stroke={INK7} strokeWidth={3} /><rect x={40} y={-300} width={20} height={110} fill="#2a4a7a" stroke={INK7} strokeWidth={3} /></g>; })()}
      {(() => { const c = at(NEAR.r - 280, 2050, 0.28); const sc = 1 - (1 - Math.pow(0.72, 2.2)) * 0.85; return <g transform={`translate(${c[0]},${c[1]}) scale(${sc})`}><rect x={-120} y={-300} width={240} height={260} fill="#c8ccd0" stroke={INK7} strokeWidth={4} /><rect x={-110} y={-290} width={220} height={110} fill="#e8eef0" /><rect x={-110} y={-170} width={220} height={110} fill="#9fc4d8" /><path d="M-100,-40 L-100,0 M100,-40 L100,0" stroke="#5a6068" strokeWidth={8} /></g>; })()}
      {/* far waiting area: silhouettes on the bench, potted plant */}
      {[0.53, 0.56, 0.59].map((t, i) => { const c = at(NEAR.r - 90, 1720, t); return <Sil key={i} x={c[0]} y={c[1]} s={0.16 - i * 0.008} c={['#4a5a6a', '#6a5a5a', '#3a4a5a'][i]} />; })}
      {(() => { const c = at(NEAR.l + 80, 2200, 0.62); return <Plant x={c[0]} y={c[1]} s={0.22} />; })()}
      {/* fluorescent glow on the ceiling and its pools on the floor */}
      {[0.05, 0.22, 0.4, 0.56, 0.7].map((t, k) => { const c = at(540, NEAR.t, t + 0.025); return <Glow key={k} p="hd" x={c[0]} y={c[1] + 10} rx={260 * (1 - t)} ry={70 * (1 - t)} c="#f4fff0" o={0.4} />; })}
      <Tex p="hd" k="grainy" x={-300} y={-300} w={1700} h={2600} o={0.25} />
    </g>
  );
};
export const HOSPITAL_BG2 = registerStatic('ep08_hospital_v2', { b: [-300, -300, 1700, 2600], C: () => <g><HospitalBG /><HospitalDetails /></g>, blur: 10 });

const CityDetails: React.FC = () => (
  <g>
    <MatDefs p="cd" />
    {/* nearer facades both sides: shopfronts with shutters, signage (Chinese characters), balconies with AC units and drying racks */}
    {[-1, 1].map((sd) => <g key={sd}>
      <polygon points={sd < 0 ? '-400,500 120,1000 120,1420 -400,2050' : '1500,500 1000,1000 1000,1420 1500,2050'} fill={sd < 0 ? '#9a8a7a' : '#8a7e72'} stroke={INK7} strokeWidth={4} />
      <polygon points={sd < 0 ? '-400,500 120,1000 120,1420 -400,2050' : '1500,500 1000,1000 1000,1420 1500,2050'} filter="url(#cd_concrete)" opacity={0.6} style={{ mixBlendMode: 'multiply' }} />
      {Array.from({ length: 6 }, (_, r) => Array.from({ length: 4 }, (_, c) => { const u = c / 4 + 0.04, v = r / 6 + 0.05; const X = (uu: number) => (sd < 0 ? -400 + uu * 520 : 1500 - uu * 500); const Y = (uu: number, vv: number) => (500 + uu * 500) + vv * ((sd < 0 ? 1550 - 500 * uu * 1.2 : 1550 - 500 * uu * 1.2) - (500 + uu * 500)) * 0.62;
        const q: P[] = [[X(u), Y(u, v)], [X(u + 0.17), Y(u + 0.17, v)], [X(u + 0.17), Y(u + 0.17, v + 0.11)], [X(u), Y(u, v + 0.11)]];
        const lit = rr(r * 7 + c + (sd > 0 ? 50 : 0)) > 0.62;
        return <g key={`${r}${c}`}><polygon points={pts(q)} fill={lit ? '#f8d890' : '#3a4458'} stroke={INK7} strokeWidth={2} />{rr(r + c * 3 + sd) > 0.6 ? <polygon points={pts([q[3], q[2], [q[2][0], q[2][1] + 14], [q[3][0], q[3][1] + 14]])} fill="#d8d8d0" stroke={INK7} strokeWidth={1.5} /> : null}</g>; }))}
      {[0.12, 0.42, 0.72].map((u, i) => { const X = (uu: number) => (sd < 0 ? -400 + uu * 520 : 1500 - uu * 500); const x0 = X(u), x1 = X(u + 0.22); const y0 = 500 + u * 500 + (1550 - 500 * u * 1.2 - (500 + u * 500)) * 0.7, y1 = y0 + 200 * (1 - u * 0.6);
        return <g key={i}><polygon points={pts([[x0, y0], [x1, y0 + (x1 - x0) * sd * -0.0], [x1, y1], [x0, y1]])} fill="#5a5e66" stroke={INK7} strokeWidth={3} />{Array.from({ length: 8 }, (_, k) => <line key={k} x1={x0} y1={y0 + (k + 1) * (y1 - y0) / 9} x2={x1} y2={y0 + (k + 1) * (y1 - y0) / 9} stroke="#7a7e86" strokeWidth={2} />)}
          <rect x={Math.min(x0, x1)} y={y0 - 50 * (1 - u * 0.6)} width={Math.abs(x1 - x0)} height={42 * (1 - u * 0.6)} fill={['#c8282a', '#1f5aa0', '#2a8a4a'][i]} stroke={INK7} strokeWidth={3} />
          <text x={(x0 + x1) / 2} y={y0 - 16 * (1 - u * 0.6)} fontSize={30 * (1 - u * 0.6)} fill="#fff8e0" textAnchor="middle" fontFamily="WenQuanYi Zen Hei, sans-serif">{['药店', '超市', '面馆'][i]}</text></g>; })}
    </g>)}
    {/* median guardrail + shared bikes parked in a row, a bus stop shelter */}
    <path d="M560,1340 L560,2500" stroke="#c8c8c0" strokeWidth={10} opacity={0.0} />
    {Array.from({ length: 7 }, (_, i) => { const x = 170 + i * 38, y = 1560 + i * 26, s = 0.4 + i * 0.07; return <g key={i} transform={`translate(${x},${y}) scale(${s})`}><circle cx={-40} cy={-30} r={30} fill="none" stroke="#2a2a2e" strokeWidth={6} /><circle cx={40} cy={-30} r={30} fill="none" stroke="#2a2a2e" strokeWidth={6} /><path d="M-40,-30 L0,-70 L40,-30 M0,-70 L-10,-90 L14,-92" stroke={i % 2 ? '#f2c020' : '#38a0e0'} strokeWidth={8} fill="none" /></g>; })}
    <g transform="translate(860,1620) scale(0.8)"><rect x={-130} y={-260} width={260} height={16} fill="#3a3c44" /><rect x={-120} y={-244} width={8} height={244} fill="#3a3c44" /><rect x={112} y={-244} width={8} height={244} fill="#3a3c44" /><rect x={-104} y={-230} width={210} height={150} fill="#a8c8e0" opacity={0.6} stroke={INK7} strokeWidth={3} /><rect x={-100} y={-70} width={200} height={14} fill="#6a6e76" /></g>
    <Tex p="cd" k="grainy" x={-400} y={-400} w={1900} h={2900} o={0.25} />
  </g>
);
export const CITY_BG2 = registerStatic('ep08_city_v2', { b: [-400, -400, 1900, 2900], C: () => <g><CityBG /><CityDetails /></g>, blur: 10 });

const LabDetails: React.FC = () => (
  <g>
    <MatDefs p="ld" />
    <Tex p="ld" k="concrete" x={-400} y={-400} w={1900} h={1900} o={0.25} />
    {/* pegboard with glassware, wall clock, whiteboard with handwriting & diagrams, posters, freezer, cables, bench clutter */}
    <rect x={430} y={760} width={520} height={360} fill="#f4f4ee" stroke={INK7} strokeWidth={4} />
    {[0, 1, 2, 3, 4].map((r) => <path key={r} d={`M460,${800 + r * 56} C520,${790 + r * 56} 600,${812 + r * 56} 680,${800 + r * 56} ${r % 2 ? 'M720,' + (804 + r * 56) + ' l120,-4' : ''}`} stroke={['#2a4a9a', '#a83a3a', '#2a4a9a'][r % 3]} strokeWidth={4} fill="none" />)}
    <g transform="translate(820,960)" stroke="#2a4a9a" strokeWidth={4} fill="none"><path d="M-60,0 C-40,-40 -20,40 0,0 C20,-40 40,40 60,0" /><path d="M-60,30 L60,30" /><circle cx={0} cy={-80} r={30} /></g>
    {(() => <g><circle cx={1060} cy={420} r={44} fill="#f8f8f4" stroke={INK7} strokeWidth={5} /><path d="M1060,420 l0,-28 M1060,420 l20,10" stroke={INK7} strokeWidth={4} /></g>)()}
    <rect x={1420} y={480} width={200} height={1020} fill="#e4e8ea" stroke={INK7} strokeWidth={5} /><rect x={1440} y={520} width={160} height={14} fill="#c8cccc" /><rect x={1434} y={980} width={10} height={120} fill="#8a9098" />
    {Array.from({ length: 6 }, (_, i) => { const x = -200 + i * 120, h = 60 + (i % 3) * 30; return <g key={i}><path d={`M${x},1500 L${x},${1500 - h} L${x + 14},${1500 - h - 30} L${x + 34},${1500 - h - 30} L${x + 48},${1500 - h} L${x + 48},1500 Z`} fill="#e8f4f8" fillOpacity={0.7} stroke={INK7} strokeWidth={3} /><rect x={x + 2} y={1500 - h * 0.5} width={44} height={h * 0.5 - 2} fill={['#f4d0d8', '#d8e8f4', '#f8f0c8'][i % 3]} opacity={0.8} /></g>; })}
    <path d="M980,1500 C1040,1460 1100,1530 1180,1480" stroke="#1c1c20" strokeWidth={6} fill="none" />
    <Glow p="ld" x={140} y={700} rx={420} ry={520} c="#fffbe8" o={0.25} />
    <Tex p="ld" k="grainy" x={-400} y={-400} w={1900} h={2900} o={0.2} />
  </g>
);
export const LAB_BG2 = registerStatic('ep08_lab_v2', { b: [-400, -400, 1900, 2900], C: () => <g><LabBG /><LabDetails /></g>, blur: 10 });
void Chair;
