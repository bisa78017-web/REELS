// SHADO CLIPS V9 — exterior / large-scale sets for Ep08 (baked static layers; live elements are added per shot).
import React from 'react';
import { INK7 } from '../v7/GeometryV7';
import { JUNGLE, LeafClump } from '../v8/NatureV8';
import { Glow, MatDefs, pts, rr, Shelf, Sil, Tex } from './KitV9';
import { registerStatic } from './StaticV9';

const B: [number, number, number, number] = [-400, -400, 1900, 2900];
const Sky: React.FC<{ id: string; c: [string, string, string] }> = ({ id, c }) => (
  <g><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="0.55" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></linearGradient><rect x={-400} y={-400} width={1900} height={2900} fill={`url(#${id})`} /></g>
);
const Facade: React.FC<{ x: number; y: number; w: number; h: number; c: string; win: string; lit: number; seed: number; cols?: number; rows?: number; balcony?: boolean }> = ({ x, y, w, h, c, win, lit, seed, cols = 6, rows = 8, balcony }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={c} stroke={INK7} strokeWidth={4} />
    {Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, k) => { const ww = (w / cols) * 0.6, hh = (h / rows) * 0.55, xx = x + (k + 0.2) * (w / cols), yy = y + (r + 0.22) * (h / rows), on = rr(seed + r * 13 + k * 7) < lit;
      return <g key={`${r}_${k}`}><rect x={xx} y={yy} width={ww} height={hh} fill={on ? win : '#2a3242'} stroke={INK7} strokeWidth={1.5} />{on ? <rect x={xx} y={yy + hh * 0.6} width={ww} height={hh * 0.4} fill="#000" opacity={0.15} /> : null}
        {balcony ? <><rect x={xx - 6} y={yy + hh} width={ww + 12} height={10} fill="#d8d8d0" stroke={INK7} strokeWidth={1.5} />{rr(seed + r + k * 3) > 0.7 ? <rect x={xx + ww * 0.6} y={yy + hh - 26} width={ww * 0.35} height={24} fill="#e8e8e0" stroke={INK7} strokeWidth={1.5} /> : null}</> : null}</g>; }))}
  </g>
);

// ---------------------------------------------------------------- HUANAN MARKET (Wuhan) — open stalls (Dec 2019) / shuttered (after closure)
const Market: React.FC<{ open: boolean }> = ({ open }) => (
  <g>
    <MatDefs p="mk" />
    <Sky id="mksky" c={open ? ['#8aa4bc', '#c8d0d0', '#e4dcc8'] : ['#141a2a', '#2a3044', '#3a3a4a']} />
    <Facade x={-400} y={200} w={1900} h={760} c={open ? '#c8b89c' : '#4a4640'} win={open ? '#f4e8c8' : '#f8d890'} lit={open ? 0.1 : 0.2} seed={7} cols={14} rows={4} balcony />
    <Tex p="mk" k="concrete" x={-400} y={200} w={1900} h={760} o={0.5} />
    <rect x={-400} y={960} width={1900} height={70} fill={open ? '#2a6aa0' : '#1c2a40'} stroke={INK7} strokeWidth={4} />
    {['华', '南', '海', '鲜', '批', '发', '市', '场'].map((ch, i) => <text key={i} x={10 + i * 132} y={1014} fontSize={48} fill="#f4f0e0" fontFamily="WenQuanYi Zen Hei, sans-serif" fontWeight="bold">{ch}</text>)}
    {/* stall bays: open = awnings, tubs, crates, hanging lamps; closed = roller shutters */}
    {Array.from({ length: 6 }, (_, i) => { const x = -380 + i * 320; return <g key={i}>
      <rect x={x} y={1030} width={300} height={500} fill={open ? '#3a3a3e' : '#5a5e66'} stroke={INK7} strokeWidth={4} />
      {open ? <g>
        <path d={`M${x - 10},1030 L${x + 310},1030 L${x + 290},1110 L${x + 10},1110 Z`} fill={['#c8282a', '#2a8a4a', '#2a6ab0', '#e8a030'][i % 4]} stroke={INK7} strokeWidth={3} />
        {Array.from({ length: 5 }, (_, k) => <path key={k} d={`M${x + k * 64},1110 l32,24 l32,-24`} fill={['#c8282a', '#2a8a4a', '#2a6ab0', '#e8a030'][i % 4]} stroke={INK7} strokeWidth={2} />)}
        <circle cx={x + 150} cy={1170} r={18} fill="#fff2c0" /><Glow p="mk" x={x + 150} y={1250} rx={160} ry={120} c="#fff2c0" o={0.35} />
        <rect x={x + 20} y={1400} width={260} height={30} fill="#8a8a8e" stroke={INK7} strokeWidth={3} />
        {[0, 1, 2].map((k) => <ellipse key={k} cx={x + 60 + k * 90} cy={1392} rx={38} ry={14} fill={['#3a7ab0', '#e8e4da', '#c8282a'][k]} stroke={INK7} strokeWidth={2} />)}
        {[0, 1].map((k) => <rect key={`c${k}`} x={x + 40 + k * 120} y={1440} width={100} height={80} fill="#d8a85a" stroke={INK7} strokeWidth={3} />)}
      </g> : <g>{Array.from({ length: 16 }, (_, k) => <line key={k} x1={x} y1={1060 + k * 30} x2={x + 300} y2={1060 + k * 30} stroke="#3a3e46" strokeWidth={3} />)}<rect x={x + 120} y={1500} width={60} height={14} fill="#2a2c30" /></g>}
    </g>; })}
    <rect x={-400} y={1530} width={1900} height={1000} fill={open ? '#7a7a78' : '#2e2e34'} /><Tex p="mk" k="concrete" x={-400} y={1530} w={1900} h={1000} o={0.7} />
    {Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx={-200 + i * 280} cy={1700 + (i % 3) * 180} rx={120} ry={20} fill={open ? '#9aa6ac' : '#5a6474'} opacity={0.5} />)}
    {!open ? <g><path d="M-400,1600 L1500,1560" stroke="#f2c020" strokeWidth={14} /><path d="M-400,1600 L1500,1560" stroke="#1c1c20" strokeWidth={14} strokeDasharray="40 40" /><Glow p="mk" x={540} y={600} rx={900} ry={400} c="#1a2440" o={0.4} /></g> : null}
    <Tex p="mk" k="grainy" x={-400} y={-400} w={1900} h={2900} o={0.25} />
  </g>
);
export const MARKET_OPEN = registerStatic('ep08_market_open_v2', { b: B, blur: 10, C: () => <Market open /> });
export const MARKET_CLOSED = registerStatic('ep08_market_closed_v2', { b: B, blur: 10, C: () => <Market open={false} /> });

// ---------------------------------------------------------------- HOSPITAL EXTERIOR (Wuhan, night)
export const HOSP_EXT = registerStatic('ep08_hospext_v1', { b: B, blur: 10, C: () => (
  <g>
    <MatDefs p="he" />
    <Sky id="hesky" c={['#0c1222', '#1c2640', '#2e3650']} />
    <Facade x={-300} y={-200} w={1700} h={1500} c="#c8c4b8" win="#f4f0d0" lit={0.55} seed={21} cols={12} rows={10} />
    <Tex p="he" k="concrete" x={-300} y={-200} w={1700} h={1500} o={0.5} />
    <rect x={180} y={1100} width={720} height={70} fill="#c8282a" stroke={INK7} strokeWidth={4} />
    {['武', '汉', '市', '中', '心', '医', '院'].map((ch, i) => <text key={i} x={230 + i * 92} y={1152} fontSize={50} fill="#ffffff" fontFamily="WenQuanYi Zen Hei, sans-serif" fontWeight="bold">{ch}</text>)}
    <path d="M100,1300 L980,1300 L1040,1360 L40,1360 Z" fill="#8a8a8e" stroke={INK7} strokeWidth={4} />
    <rect x={300} y={1360} width={480} height={240} fill="#a8c8d8" opacity={0.7} stroke={INK7} strokeWidth={4} /><Glow p="he" x={540} y={1480} rx={300} ry={140} c="#f4fff0" o={0.5} />
    <rect x={-400} y={1600} width={1900} height={900} fill="#2a2c34" /><Tex p="he" k="concrete" x={-400} y={1600} w={1900} h={900} o={0.6} />
    {[[40, 1600], [1100, 1600]].map(([x, y], i) => <g key={i}><rect x={x - 10} y={y - 360} width={20} height={360} fill="#3a3430" /><LeafClump x={x} y={y - 400} r={150} n={18} seed={i * 9 + 3} g={{ dark: '#0e1a14', mid: '#1a2c20', light: '#2a4430', hi: '#3a5a40' }} /></g>)}
    <Glow p="he" x={540} y={1700} rx={700} ry={140} c="#f4fff0" o={0.15} />
  </g>) });

// ---------------------------------------------------------------- APARTMENT BLOCK (lockdown night, residents at windows are added live)
export const APTS = registerStatic('ep08_apts_v1', { b: B, blur: 10, C: () => (
  <g>
    <MatDefs p="at" />
    <Sky id="atsky" c={['#0a1020', '#18203a', '#2a2e48']} />
    <Facade x={-460} y={-300} w={1100} h={2700} c="#8a8478" win="#f8dc98" lit={0.6} seed={31} cols={5} rows={12} balcony />
    <Facade x={660} y={200} w={900} h={2300} c="#7a7468" win="#f4d488" lit={0.5} seed={47} cols={4} rows={10} balcony />
    <Tex p="at" k="concrete" x={-460} y={-300} w={2000} h={2800} o={0.45} />
    <Glow p="at" x={300} y={900} rx={800} ry={900} c="#f8dc98" o={0.08} />
  </g>) });

// ---------------------------------------------------------------- HUOSHENSHAN CONSTRUCTION SITE (Jan–Feb 2020) — earthworks, modules, cranes, floodlights
export const BUILD = registerStatic('ep08_build_v1', { b: B, blur: 10, C: () => (
  <g>
    <MatDefs p="bd" />
    <Sky id="bdsky" c={['#2a3450', '#6a6a7a', '#c8a080']} />
    {Array.from({ length: 4 }, (_, i) => <g key={i} transform={`translate(${-200 + i * 520},${900 + (i % 2) * 40})`}><path d="M0,0 L0,-760" stroke="#e8b020" strokeWidth={16} /><path d="M-260,-740 L420,-740" stroke="#e8b020" strokeWidth={12} />{Array.from({ length: 14 }, (_, k) => <path key={k} d={`M${-250 + k * 48},-740 l24,-30 l24,30`} stroke="#c89010" strokeWidth={4} fill="none" />)}<path d={`M${300 - i * 40},-740 L${300 - i * 40},-480`} stroke="#2a2c30" strokeWidth={3} /><rect x={-40} y={-790} width={80} height={50} fill="#e8b020" stroke={INK7} strokeWidth={3} /></g>)}
    <polygon points="-400,1000 1500,960 1500,2500 -400,2500" fill="#8a6a48" /><Tex p="bd" k="concrete" x={-400} y={960} w={1900} h={1540} o={0.8} />
    {Array.from({ length: 5 }, (_, r) => Array.from({ length: 9 - r }, (_, k) => { const s = 0.35 + r * 0.16, x = -300 + k * 240 * s * 1.6 + r * 60, y = 1050 + r * 150;
      return <g key={`${r}${k}`} transform={`translate(${x},${y}) scale(${s})`}><rect x={0} y={-140} width={300} height={140} fill="#e8eaec" stroke={INK7} strokeWidth={4} /><rect x={-10} y={-160} width={320} height={24} fill="#2a6ab0" stroke={INK7} strokeWidth={3} />{[0, 1, 2].map((w) => <rect key={w} x={30 + w * 90} y={-110} width={50} height={50} fill="#9fc4d8" stroke={INK7} strokeWidth={2} />)}</g>; }))}
    {[[200, 1500], [900, 1560]].map(([x, y], i) => <g key={i} transform={`translate(${x},${y}) scale(${i ? -1 : 1},1)`}><rect x={-120} y={-110} width={240} height={90} rx={14} fill="#e8a020" stroke={INK7} strokeWidth={4} /><rect x={-40} y={-200} width={110} height={100} fill="#e8a020" stroke={INK7} strokeWidth={4} /><rect x={-26} y={-186} width={80} height={60} fill="#9fc4d8" /><path d="M60,-120 L200,-260 L300,-160" stroke="#e8a020" strokeWidth={22} fill="none" strokeLinejoin="round" /><path d="M290,-170 L340,-120 L280,-100 Z" fill="#5a5a5e" stroke={INK7} strokeWidth={3} /><rect x={-140} y={-24} width={280} height={34} rx={16} fill="#2a2c30" /></g>)}
    {[[60, 900], [1000, 880]].map(([x, y], i) => <g key={i}><path d={`M${x},${y} L${x},${y - 420}`} stroke="#3a3c44" strokeWidth={10} /><rect x={x - 50} y={y - 450} width={100} height={40} fill="#2a2c30" />{[-30, 0, 30].map((dx) => <circle key={dx} cx={x + dx} cy={y - 430} r={12} fill="#fff8e0" />)}<Glow p="bd" x={x} y={y - 430} rx={220} ry={160} c="#fff4d0" o={0.4} /></g>)}
    <Tex p="bd" k="grainy" x={-400} y={-400} w={1900} h={2900} o={0.2} />
  </g>) });

// ---------------------------------------------------------------- PORT OF YOKOHAMA with the Diamond Princess (Feb 2020)
export const PORT = registerStatic('ep08_port_v1', { b: B, blur: 10, C: () => (
  <g>
    <MatDefs p="pt" />
    <Sky id="ptsky" c={['#6a88a8', '#b8c8d4', '#e4e4dc']} />
    <path d="M-400,980 C0,960 400,990 800,970 C1100,960 1300,980 1500,970 L1500,1100 L-400,1100 Z" fill="#7a8a96" opacity={0.6} />
    {/* ship hull + superstructure decks with balconies */}
    <g transform="translate(-280,1400)">
      <path d="M0,0 L1720,0 L1760,-40 L1700,260 L60,260 Z" fill="#1c2a4a" stroke={INK7} strokeWidth={5} />
      <path d="M10,40 L1730,40" stroke="#c8282a" strokeWidth={10} />
      <text x={1320} y={170} fontSize={40} fill="#e8e8e0" fontFamily="serif" letterSpacing={4}>DIAMOND PRINCESS</text>
      {Array.from({ length: 6 }, (_, d) => <g key={d}><rect x={60 + d * 30} y={-80 - d * 90} width={1560 - d * 120} height={90} fill="#f4f6f8" stroke={INK7} strokeWidth={4} />
        {Array.from({ length: Math.floor((1500 - d * 120) / 44) }, (_, k) => <g key={k}><rect x={80 + d * 30 + k * 44} y={-66 - d * 90} width={32} height={40} fill="#3a4a5e" /><rect x={76 + d * 30 + k * 44} y={-22 - d * 90} width={40} height={6} fill="#c8ccd0" /></g>)}</g>)}
      <rect x={1300} y={-700} width={180} height={160} fill="#f4f6f8" stroke={INK7} strokeWidth={4} /><rect x={1330} y={-660} width={120} height={40} fill="#2a3a4a" />
      <path d="M700,-640 L820,-640 L800,-800 L720,-800 Z" fill="#1c2a4a" stroke={INK7} strokeWidth={4} />
    </g>
    <rect x={-400} y={1660} width={1900} height={300} fill="#3a5a72" /><path d="M-400,1700 C0,1690 400,1720 800,1700 C1100,1690 1300,1712 1500,1700" stroke="#8ab0c8" strokeWidth={4} fill="none" opacity={0.6} />
    <rect x={-400} y={1900} width={1900} height={700} fill="#8a8a86" /><Tex p="pt" k="concrete" x={-400} y={1900} w={1900} h={700} o={0.7} /><rect x={-400} y={1900} width={1900} height={22} fill="#f2c020" />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-300 + i * 320} y={1960} width={30} height={60} fill="#2a2c30" />)}
    <Tex p="pt" k="grainy" x={-400} y={-400} w={1900} h={2900} o={0.2} />
  </g>) });

// ---------------------------------------------------------------- BERGAMO (night, March 2020) — stone arcades, wet cobbles, upper town silhouette
export const BERGAMO = registerStatic('ep08_bergamo_v1', { b: B, blur: 10, C: () => (
  <g>
    <MatDefs p="bg" />
    <Sky id="bgsky" c={['#06080e', '#121828', '#1e2434']} />
    <path d="M-400,700 L-200,640 L-100,500 L-60,640 L200,600 L260,420 L320,600 L600,560 L700,460 L760,560 L1100,600 L1200,520 L1260,600 L1500,620 L1500,900 L-400,900 Z" fill="#0e121c" />
    {Array.from({ length: 20 }, (_, i) => <rect key={i} x={-300 + i * 90} y={600 + (i % 3) * 20} width={8} height={10} fill="#f4d488" opacity={0.6} />)}
    {/* arcaded buildings both sides */}
    {[-1, 1].map((sd) => <g key={sd}>
      <polygon points={sd < 0 ? '-400,300 300,820 300,1500 -400,2200' : '1500,300 800,820 800,1500 1500,2200'} fill="#6a5a48" stroke={INK7} strokeWidth={4} />
      <polygon points={sd < 0 ? '-400,300 300,820 300,1500 -400,2200' : '1500,300 800,820 800,1500 1500,2200'} filter="url(#bg_concrete)" opacity={0.7} style={{ mixBlendMode: 'multiply' }} />
      {[0, 1, 2, 3].map((k) => { const t = k / 4, x = sd < 0 ? -400 + t * 700 : 1500 - t * 700, w = 150 * (1 - t * 0.7), top = 1100 + (1 - t) * 300, h = 500 * (1 - t * 0.55);
        return <g key={k}><path d={`M${x},${top + h} L${x},${top + w * 0.5} Q${x + (sd < 0 ? w : -w) * 0.5},${top - w * 0.2} ${x + (sd < 0 ? w : -w)},${top + w * 0.5} L${x + (sd < 0 ? w : -w)},${top + h} Z`} fill="#1a1612" stroke={INK7} strokeWidth={3} />
          <rect x={sd < 0 ? x + w * 0.2 : x - w * 0.8} y={top - 260 * (1 - t * 0.6)} width={w * 0.6} height={120 * (1 - t * 0.6)} fill={rr(k + sd) > 0.4 ? '#f4c870' : '#2a2a30'} stroke={INK7} strokeWidth={2} /></g>; })}
    </g>)}
    <polygon points="300,1500 800,1500 1500,2500 -400,2500" fill="#3a3632" />
    {Array.from({ length: 30 }, (_, i) => { const t = (i % 10) / 10, r = Math.floor(i / 10); const y = 1520 + Math.pow(t, 1.6) * 980; return <path key={i} d={`M${300 - t * 700},${y + r * 3} L${800 + t * 700},${y + r * 3}`} stroke="#000" strokeOpacity={0.25} strokeWidth={2} />; })}
    <Tex p="bg" k="grainy" x={-400} y={1500} w={1900} h={1000} o={0.6} />
    {[[200, 1560], [880, 1560]].map(([x, y], i) => <g key={i}><Glow p="bg" x={x} y={y - 380} rx={120} ry={90} c="#f4c870" o={0.45} /><path d={`M${x},${y} L${x},${y - 380}`} stroke="#1c1c20" strokeWidth={8} /><rect x={x - 16} y={y - 400} width={32} height={30} fill="#f4d488" /><Glow p="bg" x={x} y={y + 300} rx={60} ry={260} c="#f4c870" o={0.25} /></g>)}
  </g>) });

// ---------------------------------------------------------------- NIGHT GLOBE — city lights, atmosphere; flight arcs and spread are drawn live
export const GLOBE_C: [number, number, number] = [540, 1000, 600];
export const GLOBE = registerStatic('ep08_globe_v1', { b: B, C: () => {
  const [cx, cy, R] = GLOBE_C;
  const land = [[-0.2, -0.5, 0.55, 0.32], [0.35, -0.35, 0.5, 0.35], [0.1, 0.2, 0.35, 0.45], [-0.55, 0.0, 0.3, 0.5], [0.55, 0.35, 0.3, 0.22]];
  return <g>
    <MatDefs p="gl" />
    <rect x={-400} y={-400} width={1900} height={2900} fill="#03060c" />
    {Array.from({ length: 160 }, (_, i) => <circle key={i} cx={-400 + rr(i) * 1900} cy={-400 + rr(i + 7) * 2900} r={0.8 + rr(i + 3) * 1.8} fill="#ffffff" opacity={0.3 + rr(i + 1) * 0.6} />)}
    <radialGradient id="glsea" cx="0.4" cy="0.35" r="0.75"><stop offset="0" stopColor="#1a3a66" /><stop offset="0.7" stopColor="#0a1a34" /><stop offset="1" stopColor="#040a18" /></radialGradient>
    <Glow p="gl" x={cx} y={cy} rx={R * 1.12} ry={R * 1.12} c="#3a8ad8" o={0.35} />
    <circle cx={cx} cy={cy} r={R} fill="url(#glsea)" />
    <clipPath id="glc"><circle cx={cx} cy={cy} r={R} /></clipPath>
    <g clipPath="url(#glc)">
      {land.map(([u, v, w, h], i) => <ellipse key={i} cx={cx + u * R} cy={cy + v * R} rx={w * R} ry={h * R} fill="#16263a" transform={`rotate(${i * 23},${cx + u * R},${cy + v * R})`} />)}
      {Array.from({ length: 420 }, (_, i) => { const L = land[i % land.length]; const a = rr(i) * Math.PI * 2, d = Math.sqrt(rr(i + 5)); const x = cx + (L[0] + Math.cos(a) * L[2] * d * 0.9) * R, y = cy + (L[1] + Math.sin(a) * L[3] * d * 0.9) * R; return <circle key={i} cx={x} cy={y} r={1 + rr(i + 2) * 2.4} fill="#ffd890" opacity={0.4 + rr(i + 9) * 0.5} />; })}
      <circle cx={cx + R * 0.5} cy={cy + R * 0.3} r={R * 1.0} fill="#000" opacity={0.35} />
    </g>
    <circle cx={cx} cy={cy} r={R} fill="none" stroke="#7ac0ff" strokeWidth={6} opacity={0.5} />
  </g>;
} });

// ---------------------------------------------------------------- MEMORIAL WALL (hearts, candles, flowers) — generic, no real names
export const MEMORIAL = registerStatic('ep08_memorial_v1', { b: B, blur: 10, C: () => (
  <g>
    <MatDefs p="mw" />
    <Sky id="mwsky" c={['#2a3450', '#8a7a8a', '#e8b890']} />
    <rect x={-400} y={500} width={1900} height={1200} fill="#b8aa96" stroke={INK7} strokeWidth={4} />
    {Array.from({ length: 24 }, (_, r) => Array.from({ length: 30 }, (_, k) => <rect key={`${r}${k}`} x={-400 + k * 66 + (r % 2) * 33} y={500 + r * 50} width={62} height={46} fill="none" stroke="#8a7e6e" strokeWidth={2} />))}
    <Tex p="mw" k="concrete" x={-400} y={500} w={1900} h={1200} o={0.6} />
    {Array.from({ length: 220 }, (_, i) => { const x = -360 + rr(i) * 1820, y = 540 + rr(i + 3) * 1100, s = 0.6 + rr(i + 5) * 0.6; return <g key={i} transform={`translate(${x},${y}) scale(${s}) rotate(${(rr(i + 1) - 0.5) * 30})`}><path d="M0,10 C-30,-10 -20,-34 0,-20 C20,-34 30,-10 0,10 Z" fill="#c8282a" opacity={0.85} /><path d="M-8,-6 l14,0" stroke="#5a1010" strokeWidth={1.5} opacity={0.6} /></g>; })}
    <rect x={-400} y={1700} width={1900} height={800} fill="#6a6a66" /><Tex p="mw" k="concrete" x={-400} y={1700} w={1900} h={800} o={0.7} />
    {Array.from({ length: 26 }, (_, i) => { const x = -350 + i * 72, y = 1720 + (i % 3) * 14; return i % 2 ? <g key={i}><rect x={x - 10} y={y - 40} width={20} height={40} fill="#f4f0e2" stroke={INK7} strokeWidth={2} /><Glow p="mw" x={x} y={y - 52} rx={26} ry={30} c="#ffd27a" o={0.6} /></g> : <g key={i}>{Array.from({ length: 5 }, (_, k) => <circle key={k} cx={x + Math.cos(k * 1.3) * 16} cy={y - 20 - k * 6} r={11} fill={['#f4f0f2', '#e8a0b8', '#f4dc8a'][(i + k) % 3]} stroke={INK7} strokeWidth={1.5} />)}</g>; })}
  </g>) });

// ---------------------------------------------------------------- HOUSE WINDOW (exterior) — the hug through the glass
export const HOUSEWIN = registerStatic('ep08_housewin_v1', { b: B, blur: 10, C: () => (
  <g>
    <MatDefs p="hw" />
    <rect x={-400} y={-400} width={1900} height={2900} fill="#b86a4a" />
    {Array.from({ length: 58 }, (_, r) => Array.from({ length: 16 }, (_, k) => <rect key={`${r}${k}`} x={-400 + k * 124 + (r % 2) * 62} y={-400 + r * 50} width={120} height={46} fill="none" stroke="#8a4a32" strokeWidth={3} />))}
    <Tex p="hw" k="concrete" x={-400} y={-400} w={1900} h={2900} o={0.6} />
    <rect x={120} y={420} width={840} height={1100} fill="#e8e4d8" stroke={INK7} strokeWidth={5} />
    <rect x={150} y={450} width={780} height={1040} fill="#d8c8a8" />
    <rect x={150} y={450} width={780} height={1040} fill="#3a2a20" opacity={0.25} />
    <Shelf x={700} y={1300} w={300} rows={3} s={0.9} seed={9} kind="books" />
    <rect x={240} y={560} width={140} height={110} fill="#f4f0e6" stroke={INK7} strokeWidth={3} /><circle cx={310} cy={600} r={20} fill="#c8a07a" />
    <rect x={100} y={1520} width={880} height={50} fill="#e8e4d8" stroke={INK7} strokeWidth={5} />
    {Array.from({ length: 8 }, (_, i) => <LeafClump key={i} x={-300 + i * 230} y={2000 + (i % 2) * 40} r={150} n={18} seed={i * 5 + 2} g={JUNGLE} />)}
  </g>) });

// ---------------------------------------------------------------- ORIGIN HYPOTHESES — illustrated diagram (no event depicted as fact)
export const ORIGIN = registerStatic('ep08_origin_v1', { b: B, C: () => (
  <g>
    <MatDefs p="or" />
    <rect x={-400} y={-400} width={1900} height={2900} fill="#e8e0cc" />
    <Tex p="or" k="grainy" x={-400} y={-400} w={1900} h={2900} o={0.6} />
    <line x1={540} y1={300} x2={540} y2={1700} stroke="#8a7a62" strokeWidth={4} strokeDasharray="18 14" />
    {/* left: zoonotic spillover — bat → (intermediate animal?) → human */}
    <g transform="translate(300,620)"><path d="M0,0 C-40,-30 -90,-40 -150,-10 C-110,-10 -100,10 -80,20 C-60,0 -30,0 0,20 C30,0 60,0 80,20 C100,10 110,-10 150,-10 C90,-40 40,-30 0,0 Z" fill="#3a2e2a" stroke={INK7} strokeWidth={3} /><circle cx={0} cy={6} r={16} fill="#3a2e2a" /></g>
    <path d="M300,700 L300,880" stroke="#5a4a3a" strokeWidth={6} markerEnd="" /><path d="M286,860 L300,890 L314,860" fill="none" stroke="#5a4a3a" strokeWidth={6} />
    <g transform="translate(300,1000)"><ellipse cx={0} cy={0} rx={90} ry={50} fill="#a88a6a" stroke={INK7} strokeWidth={3} strokeDasharray="10 8" /><text x={0} y={14} fontSize={52} fill="#5a4a3a" textAnchor="middle" fontFamily="serif">?</text></g>
    <path d="M300,1080 L300,1240" stroke="#5a4a3a" strokeWidth={6} strokeDasharray="14 10" /><path d="M286,1220 L300,1250 L314,1220" fill="none" stroke="#5a4a3a" strokeWidth={6} />
    <Sil x={300} y={1500} s={1.3} c="#5a4a3a" />
    {/* right: laboratory incident — not ruled out for lack of information */}
    <g transform="translate(780,1180)"><rect x={-150} y={-300} width={300} height={300} fill="#c8c4b8" stroke={INK7} strokeWidth={4} />{[0, 1, 2].map((r) => [0, 1, 2].map((k) => <rect key={`${r}${k}`} x={-120 + k * 90} y={-270 + r * 90} width={60} height={50} fill="#8aa0b0" stroke={INK7} strokeWidth={2} />))}<rect x={-30} y={-80} width={60} height={80} fill="#6a6058" /></g>
    <path d="M780,1220 L780,1380" stroke="#5a4a3a" strokeWidth={6} strokeDasharray="14 10" /><path d="M766,1360 L780,1390 L794,1360" fill="none" stroke="#5a4a3a" strokeWidth={6} />
    <Sil x={780} y={1640} s={1.0} c="#5a4a3a" />
    <text x={540} y={1880} fontSize={120} fill="#8a7a62" textAnchor="middle" fontFamily="serif" opacity={0.5}>?</text>
  </g>) });
