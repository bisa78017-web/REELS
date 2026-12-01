// SHADO CLIPS V9 — interior sets (one-point perspective rooms) for Ep08, all baked as static layers.
import React from 'react';
import { INK7 } from '../v7/GeometryV7';
import { Bed, Chair, Desk, Glow, MatDefs, MedMonitor, Monitor, P, Plant, pts, rr, Shelf, Sil, Tex, Window } from './KitV9';
import { registerStatic } from './StaticV9';

export const BW = { l: 120, r: 960, t: 360, b: 1380 };
const OUT = { l: -400, r: 1500, t: -400, b: 2500 };
/** Floor point: u = 0..1 across, d = 0 (back wall) .. 1 (near edge). */
export const floorAt = (u: number, d: number): P => {
  const k = Math.pow(d, 1.6);
  return [BW.l + u * (BW.r - BW.l) + (OUT.l + u * (OUT.r - OUT.l) - BW.l - u * (BW.r - BW.l)) * k, BW.b + (OUT.b - BW.b) * k];
};
export const depthScale = (d: number) => 0.5 + Math.pow(d, 1.6) * 1.15;
export type SideItem = { kind: 'door' | 'window' | 'board' | 'lockers' | 'poster' | 'panel'; side: 'l' | 'r'; d0: number; d1: number; h0: number; h1: number; c?: string };
/** Point on a side wall: d = 0 (back corner) .. 1 (near edge), h = 0 (ceiling line) .. 1 (floor line). */
export const sideAt = (side: 'l' | 'r', d: number, h: number): P => {
  const k = Math.pow(d, 1.6), bx = side === 'l' ? BW.l : BW.r, nx = side === 'l' ? OUT.l : OUT.r;
  return [bx + (nx - bx) * k, BW.t + (BW.b - BW.t) * h + ((OUT.t + (OUT.b - OUT.t) * h) - (BW.t + (BW.b - BW.t) * h)) * k];
};
const sq = (it: SideItem): P[] => [sideAt(it.side, it.d0, it.h0), sideAt(it.side, it.d1, it.h0), sideAt(it.side, it.d1, it.h1), sideAt(it.side, it.d0, it.h1)];
const SideThing: React.FC<{ it: SideItem }> = ({ it }) => {
  const q = sq(it), c = it.c ?? '#8a6a4a';
  const sub = (u0: number, u1: number, v0: number, v1: number) => pts([sideAt(it.side, it.d0 + (it.d1 - it.d0) * u0, it.h0 + (it.h1 - it.h0) * v0), sideAt(it.side, it.d0 + (it.d1 - it.d0) * u1, it.h0 + (it.h1 - it.h0) * v0), sideAt(it.side, it.d0 + (it.d1 - it.d0) * u1, it.h0 + (it.h1 - it.h0) * v1), sideAt(it.side, it.d0 + (it.d1 - it.d0) * u0, it.h0 + (it.h1 - it.h0) * v1)]);
  switch (it.kind) {
    case 'door': return <g><polygon points={pts(q)} fill={c} stroke={INK7} strokeWidth={4} /><polygon points={sub(0.2, 0.8, 0.08, 0.35)} fill="#a8c4d4" stroke={INK7} strokeWidth={2} /><polygon points={sub(0.82, 0.9, 0.52, 0.56)} fill="#c8c8c0" /></g>;
    case 'window': return <g><polygon points={pts(q)} fill="#b8d4e8" stroke={INK7} strokeWidth={4} /><polygon points={sub(0, 1, 0.48, 0.52)} fill="#e8e8e2" /><polygon points={sub(0.48, 0.52, 0, 1)} fill="#e8e8e2" /><polygon points={sub(0.1, 0.4, 0, 1)} fill="#ffffff" opacity={0.25} /></g>;
    case 'board': return <g><polygon points={pts(q)} fill={c} stroke={INK7} strokeWidth={3} />{[0, 1, 2, 3, 4, 5].map((k) => <polygon key={k} points={sub(0.08 + (k % 3) * 0.3, 0.3 + (k % 3) * 0.3, 0.1 + Math.floor(k / 3) * 0.45, 0.45 + Math.floor(k / 3) * 0.45)} fill={['#f4f2ea', '#fff4c8', '#e4eef4', '#f8e4e4', '#f4f2ea', '#e8f4e4'][k]} stroke="#8a8478" strokeWidth={1.5} />)}</g>;
    case 'lockers': return <g><polygon points={pts(q)} fill={c} stroke={INK7} strokeWidth={3} />{[0.2, 0.4, 0.6, 0.8].map((u) => <polygon key={u} points={sub(u - 0.005, u + 0.005, 0, 1)} fill={INK7} />)}{[0.1, 0.3, 0.5, 0.7, 0.9].map((u) => <polygon key={`h${u}`} points={sub(u - 0.02, u + 0.02, 0.45, 0.5)} fill="#d8d8d0" />)}</g>;
    case 'poster': return <g><polygon points={pts(q)} fill={c} stroke={INK7} strokeWidth={3} /><polygon points={sub(0.1, 0.9, 0.1, 0.55)} fill="#ffffff" opacity={0.5} /><polygon points={sub(0.15, 0.85, 0.65, 0.72)} fill="#2a2a30" opacity={0.5} /><polygon points={sub(0.15, 0.6, 0.78, 0.84)} fill="#2a2a30" opacity={0.35} /></g>;
    default: return <g><polygon points={pts(q)} fill={c} stroke={INK7} strokeWidth={3} /><polygon points={pts(q)} fill="#ffffff" opacity={0.08} /></g>;
  }
};
type RoomOpts = { p: string; wall: string; side: string; floor: string; ceil: string; floorKind: 'tile' | 'wood' | 'carpet' | 'concrete'; trim?: string; light?: string; items?: SideItem[]; beam?: 'l' | 'r' };
/** Room shell with materials: back wall, side walls, ceiling with fixtures, floor pattern converging to the vanishing point. */
export const Room: React.FC<RoomOpts & { children?: React.ReactNode }> = ({ p, wall, side, floor, ceil, floorKind, trim = '#6a6258', light = '#fff6e0', items = [], beam, children }) => (
  <g>
    <MatDefs p={p} />
    <rect x={OUT.l} y={OUT.t} width={OUT.r - OUT.l} height={OUT.b - OUT.t} fill={side} />
    <polygon points={pts([[OUT.l, OUT.t], [OUT.r, OUT.t], [BW.r, BW.t], [BW.l, BW.t]])} fill={ceil} />
    <polygon points={pts([[OUT.l, OUT.t], [BW.l, BW.t], [BW.l, BW.b], [OUT.l, OUT.b]])} fill={side} />
    <polygon points={pts([[OUT.r, OUT.t], [BW.r, BW.t], [BW.r, BW.b], [OUT.r, OUT.b]])} fill={side} />
    <polygon points={pts([[OUT.r, OUT.t], [BW.r, BW.t], [BW.r, BW.b], [OUT.r, OUT.b]])} fill="#000" opacity={0.12} />
    <rect x={BW.l} y={BW.t} width={BW.r - BW.l} height={BW.b - BW.t} fill={wall} />
    <polygon points={pts([[BW.l, BW.b], [BW.r, BW.b], [OUT.r, OUT.b], [OUT.l, OUT.b]])} fill={floor} />
    <Tex p={p} k={floorKind === 'wood' ? 'wood' : 'concrete'} x={OUT.l} y={BW.b} w={OUT.r - OUT.l} h={OUT.b - BW.b} o={0.5} />
    {floorKind === 'tile' || floorKind === 'wood' ? Array.from({ length: floorKind === 'tile' ? 15 : 22 }, (_, i) => { const u = i / (floorKind === 'tile' ? 14 : 21); const a = floorAt(u, 0), b = floorAt(u, 1); return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#000" strokeOpacity={0.18} strokeWidth={2.5} />; }) : null}
    {floorKind === 'tile' ? Array.from({ length: 12 }, (_, i) => { const d = (i + 1) / 12; const a = floorAt(0, d), b = floorAt(1, d); return <line key={`h${i}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#000" strokeOpacity={0.15} strokeWidth={2.5} />; }) : null}
    <Tex p={p} k="concrete" x={BW.l} y={BW.t} w={BW.r - BW.l} h={BW.b - BW.t} o={0.3} />
    <polygon points={pts([[OUT.l, OUT.t], [BW.l, BW.t], [BW.l, BW.b], [OUT.l, OUT.b]])} filter={`url(#${p}_concrete)`} opacity={0.3} style={{ mixBlendMode: 'multiply' }} />
    {/* skirting boards and wall/floor seams */}
    <rect x={BW.l} y={BW.b - 24} width={BW.r - BW.l} height={24} fill={trim} />
    <polygon points={pts([[BW.l, BW.b - 24], [BW.l, BW.b], [OUT.l, OUT.b], [OUT.l, OUT.b - 70]])} fill={trim} />
    <polygon points={pts([[BW.r, BW.b - 24], [BW.r, BW.b], [OUT.r, OUT.b], [OUT.r, OUT.b - 70]])} fill={trim} />
    <path d={`M${OUT.l},${OUT.t} L${BW.l},${BW.t} L${BW.r},${BW.t} L${OUT.r},${OUT.t} M${BW.l},${BW.t} L${BW.l},${BW.b} L${OUT.l},${OUT.b} M${BW.r},${BW.t} L${BW.r},${BW.b} L${OUT.r},${OUT.b} M${BW.l},${BW.b} L${BW.r},${BW.b}`} stroke={INK7} strokeWidth={4} fill="none" />
    {/* ceiling tile grid converging */}
    {Array.from({ length: 9 }, (_, i) => { const u = i / 8; return <line key={`cg${i}`} x1={BW.l + u * (BW.r - BW.l)} y1={BW.t} x2={OUT.l + u * (OUT.r - OUT.l)} y2={OUT.t} stroke="#000" strokeOpacity={0.08} strokeWidth={2} />; })}
    {[0.15, 0.35, 0.6].map((d) => { const y = BW.t + (OUT.t - BW.t) * Math.pow(d, 1.6), xl = BW.l + (OUT.l - BW.l) * Math.pow(d, 1.6), xr = BW.r + (OUT.r - BW.r) * Math.pow(d, 1.6); return <line key={`ch${d}`} x1={xl} y1={y} x2={xr} y2={y} stroke="#000" strokeOpacity={0.08} strokeWidth={2} />; })}
    {items.map((it, i) => <SideThing key={i} it={it} />)}
    {/* ambient occlusion in the corners + depth falloff */}
    <linearGradient id={`${p}_aoL`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#000" stopOpacity={0.28} /><stop offset="0.12" stopColor="#000" stopOpacity={0} /><stop offset="0.88" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.28} /></linearGradient>
    <rect x={BW.l} y={BW.t} width={BW.r - BW.l} height={BW.b - BW.t} fill={`url(#${p}_aoL)`} />
    <linearGradient id={`${p}_aoV`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity={0.22} /><stop offset="0.1" stopColor="#000" stopOpacity={0} /><stop offset="0.85" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.3} /></linearGradient>
    <rect x={BW.l} y={BW.t} width={BW.r - BW.l} height={BW.b - BW.t} fill={`url(#${p}_aoV)`} />
    <polygon points={pts([[BW.l, BW.b], [BW.r, BW.b], [BW.r + 60, BW.b + 50], [BW.l - 60, BW.b + 50]])} fill="#000" opacity={0.18} filter={`url(#${p}_blur8)`} />
    {beam ? <polygon points={beam === 'l' ? `${OUT.l},300 ${OUT.l},1300 900,2500 1500,2500 1500,2100` : `${OUT.r},300 ${OUT.r},1300 200,2500 -400,2500 -400,2100`} fill={light} opacity={0.1} filter={`url(#${p}_blur24)`} /> : null}
    {/* ceiling fixtures receding */}
    {[0.15, 0.5, 0.85].map((u, i) => [0.2, 0.55].map((d) => { const x = BW.l + u * (BW.r - BW.l) + (OUT.l + u * 1900 - BW.l - u * 840) * d, y = BW.t + (OUT.t - BW.t) * d, w = 120 + d * 160;
      return <g key={`${i}${d}`}><rect x={x - w / 2} y={y - 8} width={w} height={16 + d * 14} fill={light} stroke="#8a8a84" strokeWidth={2} /><Glow p={p} x={x} y={y + 30} rx={w} ry={50} c={light} o={0.3} /></g>; }))}
    {children}
    <Tex p={p} k="grainy" x={OUT.l} y={OUT.t} w={OUT.r - OUT.l} h={OUT.b - OUT.t} o={0.25} />
  </g>
);
const B: [number, number, number, number] = [-400, -400, 1900, 2900];

// ---------------------------------------------------------------- POLICE OFFICE (Wuhan, January 2020) — drab, institutional, night
export const POLICE = registerStatic('ep08_police_v2', { b: B, blur: 10, C: () => (
  <Room p="po" beam="l" items={[{ kind: 'door', side: 'r', d0: 0.15, d1: 0.45, h0: 0.2, h1: 1, c: '#6a5a48' }, { kind: 'board', side: 'l', d0: 0.1, d1: 0.4, h0: 0.25, h1: 0.55, c: '#8a7a5a' }, { kind: 'poster', side: 'r', d0: 0.55, d1: 0.7, h0: 0.2, h1: 0.45, c: '#c8282a' }]} wall="#b8bca8" side="#a4a894" floor="#6a6458" ceil="#c8c8bc" floorKind="tile" trim="#4a4a40" light="#f4f8e8">
    <Window x={340} y={520} w={300} h={380} sky={['#1a2438', '#34405a']} frame="#d8d8cc" cols={2} rows={3} />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={340} y={530 + i * 30} width={300} height={12} fill="#c8c8b8" opacity={0.7} />)}
    {[[700, 1380], [830, 1380]].map(([x, y], i) => <g key={i}><rect x={x - 60} y={y - 420} width={120} height={420} fill="#7a8278" stroke={INK7} strokeWidth={4} />{[0, 1, 2, 3].map((k) => <g key={k}><rect x={x - 52} y={y - 410 + k * 104} width={104} height={94} fill="#8a928a" stroke={INK7} strokeWidth={2} /><rect x={x - 16} y={y - 370 + k * 104} width={32} height={10} fill="#3a3c38" /></g>)}</g>)}
    <rect x={180} y={420} width={110} height={150} fill="#f4f2ea" stroke={INK7} strokeWidth={3} /><path d="M195,450 h80 M195,470 h60 M195,490 h70 M195,510 h50" stroke="#8a8478" strokeWidth={3} />
    <g transform="translate(540,2050)"><Desk x={0} y={0} w={900} s={1} top="#7a5a3a" leg="#4a3a2a" /><rect x={-260} y={-196} width={300} height={30} fill="#f4f2ea" stroke={INK7} strokeWidth={2} transform="rotate(-3)" /><rect x={120} y={-210} width={140} height={44} fill="#c8a85a" stroke={INK7} strokeWidth={2} /><g transform="translate(330,-170)"><path d="M0,0 L-30,-120 L40,-170" stroke="#2a2c30" strokeWidth={10} fill="none" /><path d="M20,-190 L90,-150 L60,-130 Z" fill="#3a5a3a" stroke={INK7} strokeWidth={3} /></g></g>
    <Glow p="po" x={900} y={1900} rx={260} ry={120} c="#fff2c0" o={0.35} />
    <Chair x={1080} y={1980} s={1.6} c="#4a5a4a" />
  </Room>) });

// ---------------------------------------------------------------- PRESS ROOM (Geneva) — podium, flags-free backdrop, cameras
export const PRESS = registerStatic('ep08_press_v2', { b: B, blur: 12, C: () => (
  <Room p="pr" items={[{ kind: 'panel', side: 'l', d0: 0, d1: 1, h0: 0.12, h1: 0.7, c: '#2a5a9a' }, { kind: 'panel', side: 'r', d0: 0, d1: 1, h0: 0.12, h1: 0.7, c: '#2a5a9a' }, { kind: 'door', side: 'r', d0: 0.1, d1: 0.3, h0: 0.25, h1: 1, c: '#c8ccd0' }]} wall="#1e4e8c" side="#d8dce0" floor="#3a4a6a" ceil="#e4e6e8" floorKind="carpet" trim="#2a3448" light="#ffffff">
    {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={240 + i * 100} cy={520 + (i % 2) * 40} r={70} fill="#ffffff" opacity={0.05} />)}
    <g transform="translate(540,700)"><circle r={110} fill="none" stroke="#e8eef6" strokeWidth={6} opacity={0.8} />{Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return <ellipse key={i} cx={Math.cos(a) * 130} cy={Math.sin(a) * 130} rx={12} ry={24} transform={`rotate(${(a * 180) / Math.PI + 90},${Math.cos(a) * 130},${Math.sin(a) * 130})`} fill="#e8eef6" opacity={0.6} />; })}<path d="M0,-80 L0,80 M-14,-60 C30,-40 -30,0 14,20 C40,30 -20,60 0,70" stroke="#e8eef6" strokeWidth={8} fill="none" /></g>
    <g transform="translate(540,1380)"><path d="M-130,0 L-110,-330 L110,-330 L130,0 Z" fill="#e8e8e2" stroke={INK7} strokeWidth={5} /><rect x={-120} y={-350} width={240} height={30} fill="#c8c8c0" stroke={INK7} strokeWidth={4} /><path d="M-20,-350 L-50,-430 M20,-350 L50,-430" stroke="#2a2c30" strokeWidth={6} /><circle cx={-50} cy={-436} r={10} fill="#2a2c30" /><circle cx={50} cy={-436} r={10} fill="#2a2c30" /></g>
    {/* rows of chairs and tripod cameras (empty seats; people are added live) */}
    {[0.35, 0.55, 0.75].map((d, r) => Array.from({ length: 6 }, (_, i) => { const q = floorAt(0.08 + i * 0.17, d); return <Chair key={`${r}${i}`} x={q[0]} y={q[1]} s={depthScale(d) * 0.9} c="#2a3a5a" />; }))}
    {[0.1, 0.9].map((u, i) => { const q = floorAt(u, 0.5); return <g key={i} transform={`translate(${q[0]},${q[1]}) scale(${depthScale(0.5)})`}><path d="M0,-200 L-60,0 M0,-200 L60,0 M0,-200 L0,0" stroke="#2a2c30" strokeWidth={7} /><rect x={-70} y={-280} width={140} height={84} rx={10} fill="#2a2c30" stroke={INK7} strokeWidth={3} /><circle cx={(i ? -1 : 1) * 80} cy={-238} r={26} fill="#4a4c54" stroke={INK7} strokeWidth={3} /></g>; })}
  </Room>) });

// ---------------------------------------------------------------- EMPTY CLASSROOM — chairs up on desks, chalk traces, daylight
export const CLASS = registerStatic('ep08_class_v2', { b: B, blur: 10, C: () => (
  <Room p="cl" beam="l" items={[{ kind: 'lockers', side: 'r', d0: 0.05, d1: 0.6, h0: 0.45, h1: 1, c: '#4a7aa0' }, { kind: 'board', side: 'r', d0: 0.1, d1: 0.5, h0: 0.15, h1: 0.4, c: '#b08a5a' }, { kind: 'window', side: 'l', d0: 0.1, d1: 0.45, h0: 0.2, h1: 0.65 }, { kind: 'window', side: 'l', d0: 0.55, d1: 0.9, h0: 0.2, h1: 0.65 }]} wall="#e4d8b8" side="#d8cca8" floor="#8a6a48" ceil="#efe8d6" floorKind="wood" trim="#6a5238">
    <rect x={220} y={560} width={640} height={340} fill="#2e4a3a" stroke="#7a5a3a" strokeWidth={14} />
    {[0, 1, 2].map((r) => <path key={r} d={`M260,${620 + r * 70} C340,${600 + r * 70} 420,${640 + r * 70} 520,${616 + r * 70}`} stroke="#e8ece4" strokeWidth={5} fill="none" opacity={0.7} />)}
    <path d="M600,640 L780,640 L690,820 Z" stroke="#e8ece4" strokeWidth={4} fill="none" opacity={0.7} />
    <rect x={240} y={420} width={120} height={90} fill="#f4c84a" stroke={INK7} strokeWidth={3} /><rect x={720} y={420} width={140} height={100} fill="#8ac0e8" stroke={INK7} strokeWidth={3} />
    {[0.25, 0.5, 0.75].map((d) => [0.18, 0.5, 0.82].map((u) => { const q = floorAt(u, d), s = depthScale(d) * 0.75; return <g key={`${d}${u}`} transform={`translate(${q[0]},${q[1]}) scale(${s})`}><rect x={-100} y={-180} width={200} height={20} fill="#c8a070" stroke={INK7} strokeWidth={3} /><path d="M-90,-160 L-90,0 M90,-160 L90,0" stroke="#5a5a5e" strokeWidth={8} />
      <g transform="translate(0,-180) scale(1,-1)"><Chair x={0} y={0} s={0.8} c="#5a7aa0" /></g></g>; }))}
    <Window x={-380} y={500} w={420} h={600} sky={['#a8d0ec', '#f4f0e0']} frame="#f4f0e4" cols={2} rows={3} />
    <Glow p="cl" x={200} y={1600} rx={600} ry={200} c="#fff4d0" o={0.35} />
  </Room>) });

// ---------------------------------------------------------------- HOME (working/studying from home) — kitchen table, laptop, life clutter
export const HOME = registerStatic('ep08_home_v2', { b: B, blur: 10, C: () => (
  <Room p="hm" beam="r" items={[{ kind: 'door', side: 'l', d0: 0.1, d1: 0.35, h0: 0.2, h1: 1, c: '#9a7a56' }, { kind: 'poster', side: 'l', d0: 0.5, d1: 0.62, h0: 0.25, h1: 0.45, c: '#4a7a9a' }, { kind: 'poster', side: 'l', d0: 0.66, d1: 0.76, h0: 0.3, h1: 0.46, c: '#c8a05a' }, { kind: 'panel', side: 'r', d0: 0.2, d1: 0.7, h0: 0.5, h1: 0.85, c: '#a88a6a' }]} wall="#d8c4a8" side="#c8b090" floor="#9a7a56" ceil="#f0e8dc" floorKind="wood" trim="#7a5a3a" light="#ffe8c0">
    <Window x={600} y={480} w={320} h={420} sky={['#7aa8cc', '#f4dcc0']} frame="#f4ece0" cols={2} rows={2} />
    <path d="M590,470 C610,600 600,800 590,920 L560,920 C570,800 560,600 560,470 Z" fill="#c86a4a" opacity={0.9} />
    <Shelf x={300} y={1200} w={300} rows={3} s={0.8} seed={4} />
    <rect x={180} y={440} width={120} height={90} fill="#f4f0e6" stroke={INK7} strokeWidth={3} /><path d="M200,500 C220,460 250,470 270,500" stroke="#e84a3a" strokeWidth={6} fill="none" /><circle cx={240} cy={470} r={14} fill="#f4c03a" />
    <Plant x={880} y={1380} s={0.7} />
    {/* sofa in the back, rug, toys */}
    {(() => { const q = floorAt(0.25, 0.2), s = depthScale(0.2); return <g transform={`translate(${q[0]},${q[1]}) scale(${s})`}><rect x={-200} y={-160} width={400} height={110} rx={30} fill="#5a7a8a" stroke={INK7} strokeWidth={4} /><rect x={-220} y={-80} width={440} height={80} rx={20} fill="#4a6a7a" stroke={INK7} strokeWidth={4} /><rect x={-150} y={-150} width={80} height={60} rx={14} fill="#e8c86a" stroke={INK7} strokeWidth={3} /></g>; })()}
    {(() => { const a = floorAt(0.15, 0.45), b = floorAt(0.85, 0.45), c = floorAt(0.85, 0.7), d = floorAt(0.15, 0.7); return <polygon points={pts([a, b, c, d])} fill="#b84a4a" opacity={0.6} />; })()}
    {(() => { const q = floorAt(0.5, 0.72), s = depthScale(0.72); return <g transform={`translate(${q[0]},${q[1]}) scale(${s * 0.9})`}><Desk x={0} y={0} w={700} top="#b08a5a" leg="#6a4a2a" /><g transform="translate(-120,-190) skewX(-10)"><rect x={-90} y={-110} width={180} height={110} rx={6} fill="#2a2c30" stroke={INK7} strokeWidth={4} /><rect x={-82} y={-102} width={164} height={94} fill="#9fd0e8" /></g><rect x={-230} y={-196} width={230} height={14} fill="#3a3c44" /><g transform="translate(200,-190)"><path d="M-30,0 L-24,-60 L24,-60 L30,0 Z" fill="#f4f4f0" stroke={INK7} strokeWidth={3} /><path d="M24,-50 C50,-50 50,-20 26,-18" stroke={INK7} strokeWidth={4} fill="none" /></g></g>; })()}
    <Glow p="hm" x={760} y={700} rx={300} ry={300} c="#fff0d0" o={0.3} />
  </Room>) });

// ---------------------------------------------------------------- ICU (Italy, March 2020) — beds in a row, monitors, curtains, overload
export const ICU = registerStatic('ep08_icu_v2', { b: B, blur: 10, C: () => (
  <Room p="icu" items={[{ kind: 'door', side: 'l', d0: 0.05, d1: 0.25, h0: 0.2, h1: 1, c: '#7a9aa0' }, { kind: 'board', side: 'r', d0: 0.1, d1: 0.35, h0: 0.25, h1: 0.5, c: '#c8c0a8' }, { kind: 'panel', side: 'l', d0: 0.35, d1: 0.95, h0: 0.38, h1: 0.46, c: '#c8ccc4' }, { kind: 'panel', side: 'r', d0: 0.45, d1: 0.95, h0: 0.38, h1: 0.46, c: '#c8ccc4' }]} wall="#e8e0c8" side="#d8ceb4" floor="#8a9490" ceil="#eceae0" floorKind="tile" trim="#5a6a66" light="#f4fff8">
    {[0.0, 0.33, 0.66].map((u, i) => <g key={i}><rect x={BW.l + 30 + u * (BW.r - BW.l)} y={BW.t + 40} width={240} height={14} fill="#9aa0a0" />{Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${BW.l + 40 + u * 840 + k * 38},${BW.t + 54} C${BW.l + 50 + u * 840 + k * 38},${BW.t + 300} ${BW.l + 30 + u * 840 + k * 38},${BW.t + 500} ${BW.l + 44 + u * 840 + k * 38},${BW.t + 640}`} stroke={i === 1 ? '#7aa8b8' : '#a8c8b8'} strokeWidth={34} fill="none" opacity={0.85} />)}</g>)}
    {[0.3, 0.55, 0.85].map((d, r) => [0.15, 0.85].map((u) => { const q = floorAt(u, d), s = depthScale(d) * 0.6; return <g key={`${r}${u}`}><Bed x={q[0]} y={q[1]} s={s} patient skin={['#f2cdb4', '#e4b896', '#d8a882'][r]} /><MedMonitor x={q[0] + (u < 0.5 ? -1 : 1) * 250 * s} y={q[1]} s={s} /></g>; }))}
    <Glow p="icu" x={540} y={1200} rx={700} ry={300} c="#f4fff8" o={0.25} />
  </Room>) });

// ---------------------------------------------------------------- VACCINATION CENTRE (December 2020) — booths, waiting chairs, pictograms
export const VAX = registerStatic('ep08_vax_v2', { b: B, blur: 10, C: () => (
  <Room p="vx" beam="l" items={[{ kind: 'window', side: 'l', d0: 0.1, d1: 0.5, h0: 0.15, h1: 0.6 }, { kind: 'poster', side: 'r', d0: 0.15, d1: 0.3, h0: 0.25, h1: 0.5, c: '#2a6ab0' }, { kind: 'poster', side: 'r', d0: 0.4, d1: 0.55, h0: 0.25, h1: 0.5, c: '#2a8a6a' }, { kind: 'door', side: 'r', d0: 0.65, d1: 0.9, h0: 0.2, h1: 1, c: '#c8ccd0' }]} wall="#e8ecef" side="#dfe4e8" floor="#9aa6b0" ceil="#f4f6f8" floorKind="tile" trim="#5a6a7a" light="#ffffff">
    {[0, 1, 2].map((i) => <g key={i}><rect x={160 + i * 270} y={760} width={250} height={620} fill="#c8dcec" stroke={INK7} strokeWidth={3} opacity={0.9} /><rect x={160 + i * 270} y={700} width={250} height={60} fill="#2a6ab0" stroke={INK7} strokeWidth={3} /><g transform={`translate(${285 + i * 270},730) rotate(-30)`}><rect x={-34} y={-9} width={54} height={18} rx={4} fill="#ffffff" /><rect x={20} y={-4} width={22} height={8} fill="#ffffff" /><rect x={-44} y={-13} width={10} height={26} fill="#ffffff" /></g><text x={285 + i * 270} y={752} fontSize={26} fill="#ffffff" textAnchor="middle" fontFamily="sans-serif">{i + 1}</text></g>)}
    {[0.45, 0.62].map((d) => Array.from({ length: 5 }, (_, i) => { const q = floorAt(0.1 + i * 0.2, d); return <Chair key={`${d}${i}`} x={q[0]} y={q[1]} s={depthScale(d) * 0.8} c="#4a8ab0" />; }))}
    {(() => { const a = floorAt(0, 0.85), b = floorAt(1, 0.85); return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#f2c020" strokeWidth={14} strokeDasharray="60 40" />; })()}
    <Plant x={1000} y={1380} s={0.8} /><Plant x={90} y={1380} s={0.7} />
  </Room>) });

// ---------------------------------------------------------------- NOBEL STAGE (Stockholm, December 2023) — blue carpet, flowers, lecterns
export const NOBEL = registerStatic('ep08_nobel_v1', { b: B, blur: 12, C: () => (
  <g>
    <MatDefs p="nb" />
    <rect x={-400} y={-400} width={1900} height={2900} fill="#141a2e" />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-400 + i * 230} y={-400} width={120} height={1700} fill="#22304e" opacity={0.6} />)}
    <g transform="translate(540,760)"><circle r={170} fill="#c8a04a" stroke="#8a6a2a" strokeWidth={10} /><circle r={130} fill="none" stroke="#f4dc8a" strokeWidth={6} /><circle cx={-20} cy={-10} r={60} fill="#e8c86a" opacity={0.7} /></g>
    <polygon points="-400,1500 1500,1500 1500,2500 -400,2500" fill="#2a4a9a" />
    <Tex p="nb" k="grainy" x={-400} y={1500} w={1900} h={1000} o={0.5} />
    <rect x={-400} y={1470} width={1900} height={40} fill="#1c2c64" />
    {Array.from({ length: 14 }, (_, i) => { const x = -350 + i * 140; return <g key={i}>{Array.from({ length: 7 }, (_, k) => <circle key={k} cx={x + Math.cos(k) * 40} cy={1440 - k * 18 + Math.sin(k * 2) * 10} r={20} fill={['#f4f0f2', '#e8a0b8', '#f4dc8a', '#ffffff'][(i + k) % 4]} stroke={INK7} strokeWidth={2} />)}</g>; })}
    <Glow p="nb" x={540} y={900} rx={700} ry={500} c="#4a6ad8" o={0.3} />
    <Tex p="nb" k="grainy" x={-400} y={-400} w={1900} h={2900} o={0.2} />
  </g>) });

// ---------------------------------------------------------------- AIRPORT HALL — glass wall with parked planes, boards, seating rows
export const AIRPORT = registerStatic('ep08_airport_v2', { b: B, blur: 12, C: () => (
  <Room p="ap" items={[{ kind: 'window', side: 'l', d0: 0.0, d1: 0.95, h0: 0.1, h1: 0.8 }, { kind: 'poster', side: 'r', d0: 0.1, d1: 0.3, h0: 0.2, h1: 0.6, c: '#2a2c34' }, { kind: 'poster', side: 'r', d0: 0.45, d1: 0.7, h0: 0.2, h1: 0.6, c: '#c8282a' }]} wall="#cfd8de" side="#bcc6cc" floor="#c8ccd0" ceil="#e4e8ea" floorKind="tile" trim="#6a747c" light="#ffffff">
    <rect x={BW.l} y={BW.t + 60} width={BW.r - BW.l} height={700} fill="#a8c8e0" />
    <path d={`M${BW.l},${BW.t + 600} L${BW.r},${BW.t + 600} L${BW.r},${BW.t + 760} L${BW.l},${BW.t + 760} Z`} fill="#8a9298" />
    {[[300, 900], [720, 920]].map(([x, y], i) => <g key={i} transform={`translate(${x},${y}) scale(${i ? -0.9 : 1},1)`}><path d="M-160,0 C-120,-30 120,-34 170,-10 C180,0 170,10 150,12 L-150,14 C-170,10 -170,4 -160,0 Z" fill="#f4f6f8" stroke={INK7} strokeWidth={3} /><path d="M-130,-14 L-170,-70 L-140,-70 L-90,-16 Z" fill="#2a5aa8" stroke={INK7} strokeWidth={3} /><path d="M-20,6 L-60,50 L-20,50 L30,8 Z" fill="#d8dce0" stroke={INK7} strokeWidth={2} />{Array.from({ length: 10 }, (_, k) => <circle key={k} cx={-100 + k * 22} cy={-8} r={4} fill="#2a3a4a" />)}</g>)}
    {Array.from({ length: 8 }, (_, i) => <rect key={i} x={BW.l + i * 120} y={BW.t + 60} width={10} height={700} fill="#8a949c" />)}
    <g transform="translate(540,480)"><rect x={-260} y={-60} width={520} height={190} fill="#141820" stroke={INK7} strokeWidth={4} />{Array.from({ length: 6 }, (_, r) => <g key={r}><rect x={-240} y={-44 + r * 28} width={140} height={18} fill="#f2c020" opacity={0.85} /><rect x={-80} y={-44 + r * 28} width={200} height={18} fill="#e8e8e0" opacity={0.6} /><rect x={140} y={-44 + r * 28} width={80} height={18} fill={r % 2 ? '#ff5a4a' : '#5aff9a'} opacity={0.7} /></g>)}</g>
    {[0.4, 0.6, 0.8].map((d) => [0.2, 0.8].map((u) => { const q = floorAt(u, d), s = depthScale(d) * 0.7; return <g key={`${d}${u}`} transform={`translate(${q[0]},${q[1]}) scale(${s})`}>{[-150, -50, 50, 150].map((x) => <g key={x}><rect x={x - 44} y={-150} width={88} height={80} rx={10} fill="#3a4a5a" stroke={INK7} strokeWidth={3} /><rect x={x - 48} y={-80} width={96} height={20} rx={6} fill="#2a3440" /></g>)}<path d="M-190,-60 L-190,0 M190,-60 L190,0" stroke="#5a6068" strokeWidth={8} /></g>; }))}
    <Glow p="ap" x={540} y={800} rx={600} ry={300} c="#ffffff" o={0.3} />
  </Room>) });

// ---------------------------------------------------------------- SUBWAY CAR — seats, poles, dark tunnel windows (pre-lockdown)
export const SUBWAY = registerStatic('ep08_subway_v2', { b: B, blur: 10, C: () => (
  <Room p="sw" items={[{ kind: 'poster', side: 'l', d0: 0.1, d1: 0.3, h0: 0.12, h1: 0.22, c: '#f2c020' }, { kind: 'poster', side: 'r', d0: 0.1, d1: 0.3, h0: 0.12, h1: 0.22, c: '#38a0e0' }]} wall="#d8dce0" side="#c8ced4" floor="#6a6e76" ceil="#e8eaec" floorKind="concrete" trim="#4a4e56" light="#f4fbff">
    <rect x={BW.l + 200} y={BW.t + 100} width={440} height={880} fill="#9aa4ae" stroke={INK7} strokeWidth={4} /><rect x={BW.l + 220} y={BW.t + 140} width={190} height={380} fill="#141a22" /><rect x={BW.l + 430} y={BW.t + 140} width={190} height={380} fill="#141a22" />
    {[-1, 1].map((sd) => <g key={sd}>{[0.15, 0.45, 0.75].map((d, i) => { const x = sd < 0 ? -400 + (BW.l + 400) * (1 - d) : 1500 - (1500 - BW.r) * (1 - d), y = 400 + 380 * (1 - d) * 0; return <g key={i}><rect x={x - (sd < 0 ? 0 : 220) * (1 - d * 0.6)} y={600 + d * 200} width={220 * (1 - d * 0.6)} height={300 * (1 - d * 0.6)} fill="#141a22" stroke={INK7} strokeWidth={3} /><rect x={x - (sd < 0 ? 0 : 260) * (1 - d * 0.6)} y={1500 - d * 60} width={260 * (1 - d * 0.6)} height={90 * (1 - d * 0.6)} fill="#2a7ab0" stroke={INK7} strokeWidth={3} />{void y}</g>; })}</g>)}
    {[0.25, 0.55, 0.8].map((u) => { const a = floorAt(u, 0.3); return <line key={u} x1={a[0]} y1={-400} x2={a[0]} y2={a[1]} stroke="#c8ccd0" strokeWidth={14 * depthScale(0.3)} />; })}
    <path d="M-400,520 C200,560 900,560 1500,520" stroke="#c8ccd0" strokeWidth={12} fill="none" />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={160 + i * 140} y={420} width={110} height={60} fill={['#f2c020', '#e84a3a', '#38a0e0'][i % 3]} opacity={0.8} stroke={INK7} strokeWidth={2} />)}
  </Room>) });

void Monitor; void Sil; void rr; void Shelf;
