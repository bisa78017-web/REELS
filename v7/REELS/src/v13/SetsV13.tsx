// SHADO CLIPS V13 — Ep13 (two-character acting): a rooftop terrace at blue hour (string lights, plants, city) where closeness is
// offered, and a one-point-perspective street at dusk where distance becomes literal depth (the vanishing point is where she goes).
import React from 'react';
import { INK7 } from '../v7/GeometryV7';
import { Glow, MatDefs, rr, Tex } from '../v9/KitV9';
import { registerStatic } from '../v9/StaticV9';

const B: [number, number, number, number] = [-400, -400, 1900, 3000];
const Plant: React.FC<{ x: number; y: number; s?: number; pot?: string }> = ({ x, y, s = 1, pot = '#c87a4a' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><path d="M-50,-100 L50,-100 L40,0 L-40,0 Z" fill={pot} stroke={INK7} strokeWidth={4} />{Array.from({ length: 11 }, (_, i) => { const a = -165 + i * 15; return <path key={i} d={`M0,-100 Q${Math.cos((a * Math.PI) / 180) * 60},${-100 + Math.sin((a * Math.PI) / 180) * 130} ${Math.cos((a * Math.PI) / 180) * 120},${-100 + Math.sin((a * Math.PI) / 180) * 190}`} stroke={i % 2 ? '#2e5a3a' : '#4a7a4a'} strokeWidth={16} fill="none" strokeLinecap="round" />; })}</g>
);

// ---------------------------------------------------------------- ROOFTOP TERRACE, BLUE HOUR
const Terrace: React.FC = () => (
  <g>
    <MatDefs p="tr" />
    <linearGradient id="trsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c2a5a" /><stop offset="0.55" stopColor="#5a5a90" /><stop offset="0.8" stopColor="#d88a7a" /><stop offset="1" stopColor="#f0b890" /></linearGradient>
    <rect x={-400} y={-400} width={1900} height={1700} fill="url(#trsky)" />
    {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={-380 + rr(i) * 1860} cy={-380 + rr(i + 4) * 500} r={1.5 + rr(i + 2) * 1.5} fill="#fff" opacity={0.6} />)}
    {/* far city: two depths of skyline with lit windows */}
    {Array.from({ length: 16 }, (_, i) => { const w = 90 + rr(i) * 70, h = 220 + rr(i + 9) * 380, x = -400 + i * 120; return <g key={i}><rect x={x} y={1240 - h} width={w} height={h + 100} fill="#2a2e4a" />{Array.from({ length: Math.floor(h / 40) }, (_, r) => Array.from({ length: 3 }, (_, c) => rr(i * 50 + r * 7 + c) < 0.4 ? <rect key={`${r}${c}`} x={x + 14 + c * (w / 3.4)} y={1260 - h + r * 40} width={12} height={16} fill="#ffd890" opacity={0.8} /> : null))}</g>; })}
    {Array.from({ length: 10 }, (_, i) => { const w = 160 + rr(i + 30) * 120, h = 140 + rr(i + 40) * 220, x = -420 + i * 200; return <g key={`n${i}`}><rect x={x} y={1300 - h} width={w} height={h + 60} fill="#1c1e34" />{Array.from({ length: Math.floor(h / 46) }, (_, r) => Array.from({ length: 4 }, (_, c) => rr(i * 70 + r * 5 + c + 3) < 0.35 ? <rect key={`${r}${c}`} x={x + 16 + c * (w / 4.4)} y={1316 - h + r * 46} width={16} height={20} fill="#ffcf80" opacity={0.9} /> : null))}</g>; })}
    {/* parapet + planters + the bench area */}
    <rect x={-400} y={1300} width={1900} height={120} fill="#8a7a70" stroke={INK7} strokeWidth={5} /><rect x={-400} y={1290} width={1900} height={20} fill="#a89888" stroke={INK7} strokeWidth={4} />
    {Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${-400 + i * 100},1310 L${-400 + i * 100},1420`} stroke="#6a5e56" strokeWidth={3} />)}
    <Plant x={-250} y={1300} s={1.2} pot="#a85a3a" /><Plant x={1290} y={1300} s={1.1} pot="#5a6a7a" />
    <rect x={-400} y={1420} width={1900} height={1200} fill="#5a4e4a" /><Tex p="tr" k="wood" x={-400} y={1420} w={1900} h={1200} o={0.6} />
    {Array.from({ length: 12 }, (_, i) => <path key={`d${i}`} d={`M-400,${1460 + i * 80} L1500,${1460 + i * 80}`} stroke="#4a3e3a" strokeWidth={4} />)}
    {/* string lights: two drooping cables with warm bulbs */}
    {[[-400, 240, 1500, 300, 120], [-400, 520, 1500, 460, 90]].map(([x0, y0, x1, y1, sag], k) => { const pts = Array.from({ length: 19 }, (_, i) => { const t = i / 18; return [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag]; });
      return <g key={k}><path d={`M${pts.map((p) => p.join(',')).join(' L')}`} stroke="#1a1a1e" strokeWidth={3} fill="none" />{pts.map(([x, y], i) => <g key={i}><circle cx={x} cy={y + 14} r={9} fill="#fff0c0" /><Glow p="tr" x={x} y={y + 16} rx={44} ry={40} c="#ffc070" o={0.5} /></g>)}</g>; })}
    <rect x={-400} y={-400} width={1900} height={3000} fill="#2a2a5a" opacity={0.12} style={{ mixBlendMode: 'multiply' }} />
    <Tex p="tr" k="grainy" x={-400} y={-400} w={1900} h={3000} o={0.2} />
  </g>
);
export const TERRACE = registerStatic('ep13_terrace_v1', { b: B, blur: 14, C: Terrace });
/** The bench (mid layer): seat top at y − 180·s. */
export const Bench: React.FC<{ x: number; y: number; w?: number; s?: number; part?: 'back' | 'front' }> = ({ x, y, w = 700, s = 1, part = 'back' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {part === 'back' ? <g><rect x={-w / 2} y={-420} width={w} height={34} rx={8} fill="#8a5a3a" stroke={INK7} strokeWidth={4} /><rect x={-w / 2} y={-360} width={w} height={34} rx={8} fill="#8a5a3a" stroke={INK7} strokeWidth={4} />
      {[-w / 2 + 30, w / 2 - 30].map((px) => <path key={px} d={`M${px},-420 L${px},0`} stroke="#2a2a2e" strokeWidth={14} />)}<rect x={-w / 2 - 10} y={-196} width={w + 20} height={30} rx={8} fill="#9a6a44" stroke={INK7} strokeWidth={4} /></g>
      : <rect x={-w / 2 - 10} y={-180} width={w + 20} height={22} rx={6} fill="#7a4e30" stroke={INK7} strokeWidth={3} />}
  </g>
);

// ---------------------------------------------------------------- STREET AT DUSK, ONE-POINT PERSPECTIVE (VP at x 540, y 1180)
const VP = { x: 540, y: 1180 };
const Street: React.FC = () => {
  const persp = (x: number, y: number, t: number): [number, number] => [VP.x + (x - VP.x) * t, VP.y + (y - VP.y) * t];
  return (
    <g>
      <MatDefs p="sd" />
      <linearGradient id="sdsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#243060" /><stop offset="0.7" stopColor="#8a6a9a" /><stop offset="1" stopColor="#f0a878" /></linearGradient>
      <rect x={-400} y={-400} width={1900} height={1800} fill="url(#sdsky)" />
      {/* road + sidewalks converging to the vanishing point */}
      <polygon points={`${VP.x},${VP.y} -400,2600 1500,2600`} fill="#3a3a48" />
      <polygon points={`${VP.x},${VP.y} -400,2000 -400,2600 140,2600`} fill="#6a6470" /><polygon points={`${VP.x},${VP.y} 1500,2000 1500,2600 940,2600`} fill="#6a6470" />
      <path d={`M${VP.x},${VP.y} L140,2600 M${VP.x},${VP.y} L940,2600`} stroke="#8a8490" strokeWidth={6} />
      {Array.from({ length: 10 }, (_, i) => { const t1 = 0.12 + i * 0.1, t2 = t1 + 0.04; const [a, b] = persp(540, 2600, t1), [c, d] = persp(540, 2600, t2); return <path key={i} d={`M${a},${b} L${c},${d}`} stroke="#e8e0c8" strokeWidth={4 + i * 2} opacity={0.6} />; })}
      {/* facades: blocks receding on both sides with warm windows and shopfronts */}
      {[-1, 1].map((side) => Array.from({ length: 8 }, (_, i) => { const t0 = 1 - i * 0.12, t1 = t0 - 0.12; const xo = side < 0 ? -400 : 1500;
        const [ax, ay] = persp(xo, -200 - (i % 3) * 120, t0), [bx, by] = persp(xo, -200 - (i % 3) * 120, t1), [cx, cy] = persp(xo, 2000, t1), [dx, dy] = persp(xo, 2000, t0);
        const col = ['#5a4a56', '#4a4250', '#5e5060', '#4e4652'][i % 4];
        return <g key={`${side}${i}`}><polygon points={`${ax},${ay} ${bx},${by} ${cx},${cy} ${dx},${dy}`} fill={col} stroke={INK7} strokeWidth={2 + t0 * 3} />
          {Array.from({ length: 4 }, (_, r) => { const yy = 0.15 + r * 0.18; const p1 = [ax + (dx - ax) * 0, ay + (dy - ay) * yy], p2 = [bx, by + (cy - by) * yy]; const q1 = [ax, ay + (dy - ay) * (yy + 0.08)], q2 = [bx, by + (cy - by) * (yy + 0.08)];
            const lit = rr(side * 31 + i * 7 + r) < 0.5; return <polygon key={r} points={`${p1[0] + (p2[0] - p1[0]) * 0.2},${p1[1] + (p2[1] - p1[1]) * 0.2} ${p1[0] + (p2[0] - p1[0]) * 0.75},${p1[1] + (p2[1] - p1[1]) * 0.75} ${q1[0] + (q2[0] - q1[0]) * 0.75},${q1[1] + (q2[1] - q1[1]) * 0.75} ${q1[0] + (q2[0] - q1[0]) * 0.2},${q1[1] + (q2[1] - q1[1]) * 0.2}`} fill={lit ? '#ffd28a' : '#2a2a38'} opacity={0.9} />; })}
          {i % 2 === 0 ? (() => { const s1 = [ax, ay + (dy - ay) * 0.86], s2 = [bx, by + (cy - by) * 0.86]; return <polygon points={`${s1[0]},${s1[1]} ${s2[0]},${s2[1]} ${cx},${cy} ${dx},${dy}`} fill="#ffb870" opacity={0.55} />; })() : null}</g>; }))}
      {/* lampposts receding with pools of light */}
      {[-1, 1].map((side) => Array.from({ length: 6 }, (_, i) => { const t = 1 - i * 0.16; const [bx, by] = persp(side < 0 ? 60 : 1020, 2380, t), [tx, ty] = persp(side < 0 ? 60 : 1020, 900, t);
        return <g key={`l${side}${i}`}><path d={`M${bx},${by} L${tx},${ty}`} stroke="#1a1a20" strokeWidth={4 + t * 12} /><circle cx={tx + side * -14 * t} cy={ty} r={6 + t * 18} fill="#fff0c0" /><Glow p="sd" x={tx} y={ty + 20 * t} rx={30 + 120 * t} ry={30 + 110 * t} c="#ffc070" o={0.5} /><ellipse cx={bx - side * 40 * t} cy={by} rx={60 + 200 * t} ry={14 + 40 * t} fill="#ffcf8a" opacity={0.18} /></g>; }))}
      <circle cx={VP.x} cy={VP.y - 30} r={70} fill="#ffd8a0" opacity={0.5} /><Glow p="sd" x={VP.x} y={VP.y} rx={360} ry={220} c="#ffb070" o={0.55} />
      <rect x={-400} y={-400} width={1900} height={3000} fill="#2a2a5a" opacity={0.12} style={{ mixBlendMode: 'multiply' }} />
      <Tex p="sd" k="grainy" x={-400} y={-400} w={1900} h={3000} o={0.22} />
    </g>
  );
};
export const STREET_DUSK = registerStatic('ep13_street_dusk_v1', { b: B, blur: 14, C: Street });
/** Depth scale for a figure standing on the street floor at screen y (feet): 1 at y 2380 → 0 at the vanishing point. */
export const streetScale = (yFeet: number) => Math.max(0.02, (yFeet - VP.y) / (2380 - VP.y));
export const STREET_VP = VP;
