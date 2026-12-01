// SHADO CLIPS V10 — El Salvador & military sets (baked). Two-point perspective office (never the "rectangular room"),
// maintenance hangar with roof trusses receding to open doors, rooftop over Port-au-Prince for night shots.
import React from 'react';
import { INK7 } from '../v7/GeometryV7';
import { LeafClump } from '../v8/NatureV8';
import { Glow, MatDefs, P, pts, rr, Tex } from '../v9/KitV9';
import { registerStatic } from '../v9/StaticV9';

const L2 = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

// ---------------------------------------------------------------- PRESIDENTIAL OFFICE (San Salvador, dusk) — two-point perspective corner
const C0: P = [620, 300], C1: P = [620, 1500];
const LT: P = [-400, -150], LB: P = [-400, 2050], RT: P = [1500, 60], RB: P = [1500, 1880];
/** point on the left wall: u 0 (corner) → 1 (frame edge), v 0 (ceiling) → 1 (floor) */
const lw = (u: number, v: number): P => L2(L2(C0, LT, u), L2(C1, LB, u), v);
const rw = (u: number, v: number): P => L2(L2(C0, RT, u), L2(C1, RB, u), v);
const quad = (f: (u: number, v: number) => P, u0: number, u1: number, v0: number, v1: number) => pts([f(u0, v0), f(u1, v0), f(u1, v1), f(u0, v1)]);
const Office: React.FC = () => (
  <g>
    <MatDefs p="of" />
    <linearGradient id="ofsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c2a54" /><stop offset="0.55" stopColor="#6a6a9a" /><stop offset="1" stopColor="#f0a878" /></linearGradient>
    {/* ceiling (coffered), walls, floor */}
    <polygon points={pts([[-400, -400], [1500, -400], RT, C0, LT])} fill="#e8e4dc" />
    {[0.25, 0.5, 0.75].map((u) => <g key={u}><line x1={lw(u, 0)[0]} y1={lw(u, 0)[1]} x2={lw(u, 0)[0] + 300 * u} y2={-400} stroke="#c8c0b4" strokeWidth={6} /><line x1={rw(u, 0)[0]} y1={rw(u, 0)[1]} x2={rw(u, 0)[0] - 200 * u} y2={-400} stroke="#c8c0b4" strokeWidth={6} /></g>)}
    <polygon points={pts([C0, C1, LB, LT])} fill="#f2efe8" />
    <polygon points={pts([C0, RT, RB, C1])} fill="#7a5638" />
    <polygon points={pts([C1, RB, [1500, 2600], [-400, 2600], LB])} fill="#d8d2c6" />
    {/* polished stone floor: seams converging to both vanishing points + window reflections */}
    {Array.from({ length: 10 }, (_, i) => { const a = L2(C1, LB, i / 9), b = L2([1500, 2600], RB, 0); void b; return <line key={`fl${i}`} x1={a[0]} y1={a[1]} x2={a[0] + 1400} y2={a[1] + 760} stroke="#000" strokeOpacity={0.08} strokeWidth={3} />; })}
    {Array.from({ length: 10 }, (_, i) => { const a = L2(C1, RB, i / 9); return <line key={`fr${i}`} x1={a[0]} y1={a[1]} x2={a[0] - 1500} y2={a[1] + 900} stroke="#000" strokeOpacity={0.08} strokeWidth={3} />; })}
    <Tex p="of" k="concrete" x={-400} y={1500} w={1900} h={1100} o={0.25} />
    {/* left wall: three tall windows onto the volcano and the city at dusk, blue drapes */}
    {[[0.1, 0.32], [0.42, 0.64], [0.74, 0.96]].map(([u0, u1], i) => <g key={i}>
      <clipPath id={`ofw${i}`}><polygon points={quad(lw, u0, u1, 0.1, 0.8)} /></clipPath>
      <g clipPath={`url(#ofw${i})`}>
        <rect x={-400} y={-200} width={1100} height={2200} fill="url(#ofsky)" />
        <path d="M-400,1250 C-250,1000 -120,880 20,850 C120,830 180,860 260,900 C380,960 480,1100 700,1200 L700,1600 L-400,1600 Z" fill="#2a2e4a" />
        <path d="M-60,860 C0,840 60,836 120,850" fill="none" stroke="#3a3e5e" strokeWidth={10} />
        {Array.from({ length: 70 }, (_, k) => <circle key={k} cx={-400 + rr(k + i * 70) * 1100} cy={1150 + rr(k * 3 + i) * 380} r={2 + rr(k) * 3} fill="#ffd890" opacity={0.75} />)}
      </g>
      <polygon points={quad(lw, u0, u1, 0.1, 0.8)} fill="none" stroke="#f4f2ec" strokeWidth={14} />
      <line x1={lw((u0 + u1) / 2, 0.1)[0]} y1={lw((u0 + u1) / 2, 0.1)[1]} x2={lw((u0 + u1) / 2, 0.8)[0]} y2={lw((u0 + u1) / 2, 0.8)[1]} stroke="#f4f2ec" strokeWidth={8} />
      <polygon points={quad(lw, u0 - 0.04, u0 + 0.02, 0.06, 0.92)} fill="#1e3a7a" /><polygon points={quad(lw, u1 - 0.02, u1 + 0.04, 0.06, 0.92)} fill="#1e3a7a" />
      <polygon points={quad(lw, u0 - 0.04, u0 - 0.01, 0.06, 0.92)} fill="#0e2050" />
    </g>)}
    <polygon points={quad(lw, 0, 1, 0.92, 1)} fill="#c8c0b0" />
    {/* right wall: wood panelling, bookshelf, framed landscape, brass sconces */}
    {Array.from({ length: 9 }, (_, i) => <line key={`wp${i}`} x1={rw(i / 9, 0.05)[0]} y1={rw(i / 9, 0.05)[1]} x2={rw(i / 9, 1)[0]} y2={rw(i / 9, 1)[1]} stroke="#4a321e" strokeWidth={4} />)}
    <polygon points={quad(rw, 0, 1, 0.55, 0.57)} fill="#4a321e" />
    <Tex p="of" k="wood" x={620} y={60} w={880} h={1820} o={0.55} />
    <polygon points={quad(rw, 0.42, 0.86, 0.12, 0.9)} fill="#3a2614" stroke={INK7} strokeWidth={4} />
    {[0.2, 0.38, 0.56, 0.74].map((v, r) => <g key={r}><polygon points={quad(rw, 0.44, 0.84, v, v + 0.012)} fill="#5a3e24" />{Array.from({ length: 14 }, (_, k) => { const u = 0.45 + k * 0.027, h = 0.1 + rr(k + r * 9) * 0.05; return <polygon key={k} points={quad(rw, u, u + 0.022, v - h, v)} fill={['#8a2a2a', '#2a4a7a', '#d8c08a', '#3a5a3a', '#e8e0d0', '#5a3a6a'][(k + r) % 6]} stroke={INK7} strokeWidth={1.5} />; })}</g>)}
    <polygon points={quad(rw, 0.1, 0.3, 0.2, 0.42)} fill="#c8a050" stroke={INK7} strokeWidth={4} /><polygon points={quad(rw, 0.12, 0.28, 0.23, 0.39)} fill="#6a8a9a" />
    {[0.06, 0.36].map((u) => { const q = rw(u, 0.3); return <g key={u}><rect x={q[0] - 8} y={q[1] - 30} width={16} height={40} fill="#c8a050" stroke={INK7} strokeWidth={2} /><Glow p="of" x={q[0]} y={q[1] - 40} rx={80} ry={90} c="#ffe0a0" o={0.5} /></g>; })}
    {/* national flag on a stand by the windows (blue–white–blue; simplified emblem) */}
    <g transform="translate(560,1560)">
      <rect x={-6} y={-1080} width={12} height={1080} fill="#c8a050" stroke={INK7} strokeWidth={3} /><circle cx={0} cy={-1090} r={16} fill="#e8c060" stroke={INK7} strokeWidth={3} />
      <path d="M6,-1060 C60,-1000 50,-700 30,-420 L-30,-420 C-20,-700 -40,-980 6,-1060 Z" fill="#1e4ab0" stroke={INK7} strokeWidth={3} />
      <path d="M14,-1040 C50,-980 44,-700 26,-460 L6,-460 C14,-700 0,-980 14,-1040 Z" fill="#f4f4f0" />
      <path d="M22,-1020 C40,-980 38,-700 24,-470 L18,-470 C26,-700 24,-980 22,-1020 Z" fill="#1e4ab0" />
      <circle cx={22} cy={-760} r={8} fill="#e8c060" />
      <ellipse cx={0} cy={0} rx={70} ry={16} fill="#3a2a1a" />
    </g>
    {/* warm window light pools on the floor */}
    {[0.2, 0.52, 0.85].map((u) => { const q = lw(u, 1); return <Glow key={u} p="of" x={q[0] + 260} y={q[1] + 120} rx={220} ry={70} c="#ffc890" o={0.35} />; })}
    <Glow p="of" x={200} y={900} rx={600} ry={700} c="#ffb880" o={0.12} />
    <Tex p="of" k="grainy" x={-400} y={-400} w={1900} h={3000} o={0.2} />
  </g>
);
export const OFFICE_SV = registerStatic('ep09_office_v1', { b: [-400, -400, 1900, 3000], blur: 12, C: Office });

// ---------------------------------------------------------------- MAINTENANCE HANGAR — trusses receding to open doors, tarmac + mountains
const Hangar: React.FC = () => {
  const vp: P = [560, 1020];
  const arch = (k: number) => { const t = Math.pow(k, 1.5), w = 1300 - t * 1000, top = 120 + t * 560, base = 1900 - t * 640; return { w, top, base, x: vp[0] }; };
  return (
    <g>
      <MatDefs p="hg" />
      {/* open doors: bright tarmac, mountains, sky */}
      <linearGradient id="hgsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8ab8e0" /><stop offset="1" stopColor="#f0f0e4" /></linearGradient>
      <rect x={-400} y={-400} width={1900} height={3000} fill="#3a3e44" />
      <rect x={300} y={720} width={520} height={560} fill="url(#hgsky)" />
      <path d="M300,1060 C380,980 460,1000 540,960 C620,920 700,990 820,1000 L820,1160 L300,1160 Z" fill="#5a7a5a" />
      {Array.from({ length: 9 }, (_, i) => <LeafClump key={i} x={310 + i * 60} y={1080 + rr(i) * 30} r={36} n={8} seed={i * 5} g={{ dark: '#2e4a2e', mid: '#3e6a3a', light: '#5a8a4a', hi: '#8ab06a' }} />)}
      <rect x={300} y={1160} width={520} height={120} fill="#b8b4a8" />
      <path d="M560,1160 L560,1280" stroke="#f2c020" strokeWidth={6} strokeDasharray="20 16" />
      {/* hangar shell: concrete floor with painted bay lines and oil stains */}
      <polygon points="-400,1900 1500,1900 820,1280 300,1280" fill="#8a8a86" />
      <polygon points="-400,1900 1500,1900 1500,2600 -400,2600" fill="#9a9a94" />
      <Tex p="hg" k="concrete" x={-400} y={1280} w={1900} h={1320} o={0.8} />
      <path d="M150,2600 L430,1280 M970,2600 L690,1280" stroke="#f2c020" strokeWidth={12} opacity={0.85} />
      {[[300, 2100, 160], [760, 1800, 90], [500, 1500, 50]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.25} fill="#2a2a2a" opacity={0.25} />)}
      {/* corrugated side walls with high clerestory windows */}
      <polygon points="-400,-400 300,720 300,1280 -400,1900" fill="#6a6e74" />
      <polygon points="1500,-400 820,720 820,1280 1500,1900" fill="#5e6268" />
      {Array.from({ length: 28 }, (_, i) => { const t = i / 27; return <g key={i}><line x1={-400 + t * 700} y1={-400 + t * 1120} x2={-400 + t * 700} y2={1900 - t * 620} stroke="#000" strokeOpacity={0.12} strokeWidth={4} /><line x1={1500 - t * 680} y1={-400 + t * 1120} x2={1500 - t * 680} y2={1900 - t * 620} stroke="#000" strokeOpacity={0.12} strokeWidth={4} /></g>; })}
      <polygon points="-400,200 300,880 300,940 -400,320" fill="#c8dce8" opacity={0.7} /><polygon points="1500,200 820,880 820,940 1500,320" fill="#c8dce8" opacity={0.6} />
      {/* roof trusses (arched) receding */}
      {Array.from({ length: 8 }, (_, i) => { const a = arch(i / 7); return <g key={i}><path d={`M${a.x - a.w / 2},${a.base - (a.base - a.top) * 0.55} Q${a.x},${a.top - 120 * (1 - i / 7)} ${a.x + a.w / 2},${a.base - (a.base - a.top) * 0.55}`} fill="none" stroke="#2a2c30" strokeWidth={18 - i * 1.6} />
        {Array.from({ length: 8 }, (_, k) => { const u = k / 7, x = a.x - a.w / 2 + u * a.w, y = a.base - (a.base - a.top) * 0.55 - Math.sin(u * Math.PI) * (a.base - a.top) * 0.4; return <line key={k} x1={x} y1={y} x2={x + (u - 0.5) * 30} y2={y + 60 - i * 5} stroke="#2a2c30" strokeWidth={5 - i * 0.4} />; })}
        {i % 2 === 0 ? <g><rect x={a.x - 50 + (i % 4 ? -200 : 200) * (1 - i / 7)} y={a.top + 40} width={100 - i * 8} height={14} fill="#fff8e0" /><Glow p="hg" x={a.x + (i % 4 ? -200 : 200) * (1 - i / 7)} y={a.top + 200} rx={260 - i * 25} ry={200 - i * 20} c="#fff8e0" o={0.18} /></g> : null}</g>; })}
      {/* workbenches, red tool cabinets, hose reel, extinguisher, parts rack along the left wall */}
      <g transform="translate(-180,1700)"><rect x={-160} y={-260} width={320} height={260} fill="#c83a2a" stroke={INK7} strokeWidth={5} />{[0, 1, 2, 3, 4].map((k) => <g key={k}><rect x={-150} y={-250 + k * 50} width={300} height={42} fill="#a82a1e" stroke={INK7} strokeWidth={2} /><rect x={-30} y={-234 + k * 50} width={60} height={8} fill="#d8d8d0" /></g>)}<rect x={-170} y={-280} width={340} height={20} fill="#2a2c30" /></g>
      <g transform="translate(140,1520) scale(0.8)"><rect x={-180} y={-200} width={360} height={24} fill="#7a6a58" stroke={INK7} strokeWidth={4} /><path d="M-170,-176 L-170,0 M170,-176 L170,0" stroke="#4a4a4e" strokeWidth={10} />{[-120, -60, 20, 90].map((x, k) => <rect key={k} x={x} y={-250 + (k % 2) * 16} width={40 - (k % 2) * 10} height={50 - (k % 2) * 16} fill={['#3a5a8a', '#d8d0c0', '#8a8e96', '#e8a020'][k]} stroke={INK7} strokeWidth={2} />)}</g>
      <g transform="translate(1180,1650)"><circle r={70} fill="#e8b020" stroke={INK7} strokeWidth={5} /><circle r={30} fill="#2a2c30" /><path d="M0,0 C80,120 -40,200 60,320" stroke="#1c1c20" strokeWidth={10} fill="none" /></g>
      <g transform="translate(1330,1850)"><rect x={-22} y={-110} width={44} height={110} rx={18} fill="#c8282a" stroke={INK7} strokeWidth={4} /><rect x={-16} y={-130} width={32} height={24} fill="#2a2a2e" /></g>
      <g transform="translate(960,1500) scale(0.7)">{[0, 1, 2].map((k) => <rect key={k} x={-200} y={-120 - k * 120} width={400} height={14} fill="#5a5e66" stroke={INK7} strokeWidth={2} />)}<path d="M-200,0 L-200,-380 M200,0 L200,-380" stroke="#5a5e66" strokeWidth={12} />{[0, 1, 2].map((k) => Array.from({ length: 5 }, (_, j) => <rect key={`${k}${j}`} x={-180 + j * 76} y={-180 - k * 120} width={60} height={58} fill={['#3a6a3a', '#8a8e96', '#e8e4d8'][(k + j) % 3]} stroke={INK7} strokeWidth={2} />))}</g>
      {/* V10.1 clutter pass: parts crates, maintenance carts, engine component on a stand, spare tyre, chain hoist, safety boards, floor cables */}
      {[[-320, 2150, 1], [-200, 2190, 0.9], [-260, 2080, 0.8]].map(([x, y, sc], i) => <g key={`cr${i}`} transform={`translate(${x},${y}) scale(${sc})`}><rect x={-90} y={-120} width={180} height={120} fill="#8a6a42" stroke={INK7} strokeWidth={4} /><path d="M-90,-60 L90,-60 M-30,-120 L-30,0 M30,-120 L30,0" stroke="#6a4e2e" strokeWidth={4} /><rect x={-50} y={-100} width={100} height={26} fill="#e8e4d8" /><text x={0} y={-80} fontSize={18} fontFamily="Arial, sans-serif" textAnchor="middle" fill="#2a2a2a">PARTS</text></g>)}
      <g transform="translate(1080,2120)"><rect x={-120} y={-180} width={240} height={14} fill="#c83a2a" stroke={INK7} strokeWidth={3} /><rect x={-120} y={-90} width={240} height={14} fill="#c83a2a" stroke={INK7} strokeWidth={3} /><path d="M-110,-166 L-110,-30 M110,-166 L110,-30" stroke="#a82a1e" strokeWidth={10} />{[-110, 110].map((x) => <circle key={x} cx={x} cy={-14} r={16} fill="#1c1c20" />)}{[-80, -30, 20, 70].map((x, k) => <rect key={k} x={x} y={-210 + (k % 2) * 8} width={34} height={30 - (k % 2) * 8} fill={['#8a8e96', '#2a2c30', '#e8b020', '#5a6068'][k]} stroke={INK7} strokeWidth={2} />)}<path d="M-90,-80 l40,-20 l10,14 M30,-80 l30,-24" stroke="#a8acb4" strokeWidth={6} fill="none" /></g>
      <g transform="translate(-60,1800) scale(0.9)"><path d="M-60,0 L-40,-140 M60,0 L40,-140" stroke="#3a6a9a" strokeWidth={12} /><rect x={-80} y={-150} width={160} height={14} fill="#3a6a9a" /><ellipse cx={0} cy={-200} rx={90} ry={52} fill="#7a7e86" stroke={INK7} strokeWidth={4} /><ellipse cx={-40} cy={-200} rx={26} ry={40} fill="#4a4e56" stroke={INK7} strokeWidth={3} />{Array.from({ length: 6 }, (_, k) => <line key={k} x1={-20 + k * 16} y1={-246} x2={-20 + k * 16} y2={-154} stroke="#5a5e66" strokeWidth={4} />)}<path d="M80,-210 C130,-240 160,-200 140,-160" stroke="#8a8e96" strokeWidth={10} fill="none" /></g>
      <g transform="translate(1340,2260)"><circle r={90} fill="#1c1c20" stroke={INK7} strokeWidth={4} /><circle r={44} fill="#5a5e66" /><circle r={16} fill="#2a2c30" /></g>
      <g><path d="M760,-200 L760,620" stroke="#5a5e66" strokeWidth={6} strokeDasharray="14 8" /><rect x={730} y={620} width={60} height={70} fill="#e8b020" stroke={INK7} strokeWidth={3} /><path d="M760,690 L760,760 q-20,10 0,24" stroke="#5a5e66" strokeWidth={6} fill="none" /></g>
      {[[-330, 1150, '#2a8a4a'], [-240, 1210, '#e8b020']].map(([x, y, c], i) => <g key={`sb${i}`}><rect x={Number(x)} y={Number(y)} width={70} height={90} fill="#f4f2ec" stroke={INK7} strokeWidth={3} /><rect x={Number(x)} y={Number(y)} width={70} height={22} fill={String(c)} /><path d={`M${Number(x) + 10},${Number(y) + 40} h50 M${Number(x) + 10},${Number(y) + 56} h40 M${Number(x) + 10},${Number(y) + 72} h46`} stroke="#5a5a5a" strokeWidth={3} /></g>)}
      <path d="M-400,2300 C0,2260 300,2340 560,2290 C800,2240 1100,2330 1500,2280" stroke="#1c1c20" strokeWidth={8} fill="none" opacity={0.7} />
      {/* daylight spilling in from the doors */}
      <polygon points="300,1280 820,1280 1300,2600 -200,2600" fill="#fff8e0" opacity={0.12} />
      <Glow p="hg" x={560} y={1200} rx={500} ry={300} c="#fffbe8" o={0.3} />
      <Tex p="hg" k="grainy" x={-400} y={-400} w={1900} h={3000} o={0.22} />
    </g>
  );
};
export const HANGAR = registerStatic('ep09_hangar_v2', { b: [-400, -400, 1900, 3000], blur: 12, C: Hangar });

// ---------------------------------------------------------------- ROOFTOP (Port-au-Prince, foreground layer for night/day shots)
const Rooftop: React.FC<{ night: boolean }> = ({ night }) => (
  <g>
    <MatDefs p="rt" />
    <polygon points="-400,1700 1500,1640 1500,2700 -400,2700" fill={night ? '#2a2620' : '#b8b0a0'} />
    <Tex p="rt" k="concrete" x={-400} y={1640} w={1900} h={1060} o={0.8} />
    <polygon points="-400,1640 1500,1580 1500,1660 -400,1720" fill={night ? '#3a342c' : '#d0c8b8'} stroke={INK7} strokeWidth={4} />
    {Array.from({ length: 16 }, (_, i) => <line key={i} x1={-360 + i * 120} y1={1650 - i * 4} x2={-360 + i * 120} y2={1540 - i * 4} stroke="#5a3a2a" strokeWidth={6} />)}
    <g transform="translate(1180,1600)"><rect x={-90} y={-180} width={180} height={180} rx={24} fill="#1c1c1e" stroke={INK7} strokeWidth={4} /><ellipse cx={0} cy={-180} rx={90} ry={20} fill="#2a2a2e" stroke={INK7} strokeWidth={3} /></g>
    <path d="M-400,1500 C-100,1520 200,1490 500,1515" stroke="#1c1c1c" strokeWidth={3} fill="none" />
    {[[-200, 1510], [-80, 1515], [60, 1508], [200, 1505]].map(([x, y], i) => <rect key={i} x={x} y={y} width={70} height={90 + (i % 2) * 20} fill={night ? ['#3a3a5a', '#5a3a3a', '#3a5a4a', '#4a4a3a'][i] : ['#e8a040', '#3a7ab0', '#f4ece0', '#a83a4a'][i]} opacity={0.9} />)}
  </g>
);
export const ROOF_NIGHT = registerStatic('ep09_roof_night_v1', { b: [-400, 1400, 1900, 1300], C: () => <Rooftop night /> });
export const ROOF_DAY = registerStatic('ep09_roof_day_v1', { b: [-400, 1400, 1900, 1300], C: () => <Rooftop night={false} /> });
