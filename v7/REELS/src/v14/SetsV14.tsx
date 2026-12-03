// SHADO CLIPS V14 — Ep14 Yamaguchi (1945): Hiroshima street (intact / after), Mitsubishi drafting office in Nagasaki, Nagasaki
// harbour view, countryside with a steam train, the river with the A-Bomb Dome. Baked; no graphic violence anywhere.
import React from 'react';
import { INK7 } from '../v7/GeometryV7';
import { Look7 } from '../v7/RigV7';
import { Role } from '../v11/CastV11';
import { Glow, MatDefs, rr, Tex } from '../v9/KitV9';
import { registerStatic } from '../v9/StaticV9';

const B: [number, number, number, number] = [-400, -400, 1900, 3000];
const Sky: React.FC<{ id: string; top: string; bot: string }> = ({ id, top, bot }) => (
  <g><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bot} /></linearGradient><rect x={-400} y={-400} width={1900} height={2000} fill={`url(#${id})`} /></g>
);
const Mountains: React.FC<{ y: number; c: string; seed?: number }> = ({ y, c, seed = 0 }) => (
  <path d={`M-400,${y} ${Array.from({ length: 12 }, (_, i) => `Q${-300 + i * 170},${y - 120 - rr(i + seed) * 160} ${-230 + i * 170},${y - 20 - rr(i + seed + 5) * 40}`).join(' ')} L1500,${y + 400} L-400,${y + 400} Z`} fill={c} />
);
/** Wooden two-storey machiya with a tiled roof (ruined = charred posts, no roof). */
const House: React.FC<{ x: number; y: number; w: number; s?: number; ruined?: boolean; k?: number }> = ({ x, y, w, s = 1, ruined, k = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {ruined ? <g>
      {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M${20 + i * (w - 40) / 3},0 L${24 + i * (w - 40) / 3 + (rr(k + i) - 0.5) * 30},${-120 - rr(k + i + 3) * 160}`} stroke="#2a2420" strokeWidth={14} strokeLinecap="round" />)}
      <path d={`M-10,0 C${w * 0.2},-60 ${w * 0.5},-30 ${w * 0.7},-70 C${w * 0.85},-40 ${w},-20 ${w + 10},0 Z`} fill="#5a5048" stroke={INK7} strokeWidth={3} />
      {Array.from({ length: 6 }, (_, i) => <rect key={`r${i}`} x={rr(k * 3 + i) * w} y={-30 - rr(k + i * 2) * 30} width={30 + rr(i + k) * 40} height={10} fill="#3a3430" transform={`rotate(${(rr(i + k * 5) - 0.5) * 50})`} />)}
    </g> : <g>
      <rect x={0} y={-300} width={w} height={300} fill="#8a6a4a" stroke={INK7} strokeWidth={4} />
      {Array.from({ length: Math.floor(w / 26) }, (_, i) => <path key={i} d={`M${13 + i * 26},-300 L${13 + i * 26},0`} stroke="#6a4e34" strokeWidth={3} />)}
      <rect x={w * 0.1} y={-130} width={w * 0.8} height={130} fill="#e8dcc0" stroke={INK7} strokeWidth={3} />{Array.from({ length: 6 }, (_, i) => <path key={`s${i}`} d={`M${w * 0.1 + i * w * 0.16},-130 L${w * 0.1 + i * w * 0.16},0`} stroke="#8a6a4a" strokeWidth={3} />)}
      <path d={`M-30,-150 L${w + 30},-150 L${w},-190 L0,-190 Z`} fill="#4a4e58" stroke={INK7} strokeWidth={3} />
      <path d={`M-40,-300 L${w / 2},-400 L${w + 40},-300 Z`} fill="#3e424c" stroke={INK7} strokeWidth={4} />{Array.from({ length: 8 }, (_, i) => <path key={`t${i}`} d={`M${-30 + i * (w + 60) / 7},-300 L${w / 2},-398`} stroke="#2a2e36" strokeWidth={2} opacity={0.6} />)}
      <rect x={w * 0.25} y={-270} width={w * 0.5} height={80} fill="#e8dcc0" stroke={INK7} strokeWidth={3} />
      {k % 3 === 0 ? <g><rect x={w * 0.3} y={-120} width={40} height={60} fill="#c84a3a" /><path d={`M${w * 0.3 + 20},-120 L${w * 0.3 + 20},-150`} stroke="#2a2a2a" strokeWidth={3} /></g> : null}
    </g>}
  </g>
);
const Street: React.FC<{ ruined?: boolean }> = ({ ruined }) => (
  <g>
    <MatDefs p={ruined ? 'jr' : 'js'} />
    <Sky id={ruined ? 'jrs' : 'jss'} top={ruined ? '#5a5450' : '#8ab8e0'} bot={ruined ? '#a89880' : '#f0e8d0'} />
    <Mountains y={900} c={ruined ? '#6a625a' : '#7a9a8a'} seed={3} />
    {Array.from({ length: 6 }, (_, i) => <House key={`f${i}`} x={-420 + i * 340} y={1180} w={280} s={0.7} ruined={ruined} k={i + 10} />)}
    {!ruined ? <g>{[-200, 500, 1200].map((x) => <g key={x}><path d={`M${x},1500 L${x},700`} stroke="#4a3a2a" strokeWidth={14} /><path d={`M${x - 70},730 L${x + 70},730 M${x - 60},770 L${x + 60},770`} stroke="#4a3a2a" strokeWidth={8} /></g>)}
      <path d="M-400,740 Q150,800 500,736 Q850,800 1500,736" stroke="#2a2a2a" strokeWidth={3} fill="none" /><path d="M-400,780 Q150,840 500,776 Q850,840 1500,776" stroke="#2a2a2a" strokeWidth={3} fill="none" /></g>
      : <g>{[-200, 500, 1200].map((x, i) => <path key={x} d={`M${x},1500 L${x + (i - 1) * 60},${900 + i * 80}`} stroke="#2a2420" strokeWidth={14} />)}</g>}
    {Array.from({ length: 4 }, (_, i) => <House key={`n${i}`} x={-420 + i * 500} y={1500} w={420} s={1} ruined={ruined} k={i} />)}
    <rect x={-400} y={1500} width={1900} height={1100} fill={ruined ? '#7a7068' : '#b8a888'} /><Tex p={ruined ? 'jr' : 'js'} k="concrete" x={-400} y={1500} w={1900} h={1100} o={0.5} />
    <path d="M-400,1760 L1500,1760 M-400,1820 L1500,1820" stroke={ruined ? '#4a4440' : '#6a6a6a'} strokeWidth={10} />
    {ruined ? Array.from({ length: 30 }, (_, i) => <rect key={i} x={-380 + rr(i) * 1860} y={1540 + rr(i + 4) * 800} width={20 + rr(i + 2) * 60} height={10 + rr(i + 6) * 20} fill={['#5a5048', '#3a342e', '#6a6058'][i % 3]} transform={`rotate(${(rr(i + 8) - 0.5) * 60},${-380 + rr(i) * 1860},${1540 + rr(i + 4) * 800})`} />) : null}
    <rect x={-400} y={-400} width={1900} height={3000} fill={ruined ? '#6a5a4a' : '#ffd890'} opacity={ruined ? 0.2 : 0.06} style={{ mixBlendMode: 'multiply' }} />
    <Tex p={ruined ? 'jr' : 'js'} k="grainy" x={-400} y={-400} w={1900} h={3000} o={0.25} />
  </g>
);
export const HIRO_STREET = registerStatic('ep14_hiro_street_v1', { b: B, blur: 12, C: () => <Street /> });
export const HIRO_RUINS = registerStatic('ep14_hiro_ruins_v1', { b: B, blur: 12, C: () => <Street ruined /> });

// ---------------------------------------------------------------- MITSUBISHI DRAFTING OFFICE, NAGASAKI 1945 (big window over the bay)
const Office: React.FC = () => (
  <g>
    <MatDefs p="jo" />
    <rect x={-400} y={-400} width={1900} height={3000} fill="#c8b898" /><Tex p="jo" k="concrete" x={-400} y={-400} w={1900} h={2000} o={0.25} />
    <Sky id="jos" top="#9ac0e0" bot="#eef0e8" />
    <rect x={-400} y={-400} width={1900} height={560} fill="#c8b898" /><rect x={-400} y={1100} width={1900} height={500} fill="#c8b898" />
    <rect x={-400} y={160} width={160} height={940} fill="#c8b898" /><rect x={1340} y={160} width={160} height={940} fill="#c8b898" />
    <Mountains y={760} c="#7a9a7a" seed={8} /><rect x={-240} y={860} width={1580} height={240} fill="#5a7a9a" />{Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${-100 + i * 300},900 L${-60 + i * 300},780 L${-20 + i * 300},900`} stroke="#3a3a3a" strokeWidth={6} fill="none" />)}
    {[-240, 160, 560, 960, 1340].map((x) => <rect key={x} x={x - 10} y={160} width={20} height={940} fill="#5a4a3a" />)}{[160, 630, 1100].map((y) => <rect key={y} x={-240} y={y - 8} width={1580} height={16} fill="#5a4a3a" />)}
    <rect x={-260} y={1100} width={1620} height={30} fill="#8a6a4a" stroke={INK7} strokeWidth={4} />
    {/* drafting tables, blueprint of a ship, shelves with rolled plans, a ceiling fan, a calendar */}
    {[[-150, 1500], [700, 1460]].map(([x, y], i) => <g key={i} transform={`translate(${x},${y})`}><path d="M0,0 L360,-60 L360,-40 L0,20 Z" fill="#a8885a" stroke={INK7} strokeWidth={4} /><path d="M30,-6 L330,-56 L330,-46 L30,4" fill="#2a5a9a" /><path d="M60,-10 L280,-46" stroke="#e8f0f8" strokeWidth={3} /><path d="M80,-24 C140,-40 220,-50 260,-44" stroke="#e8f0f8" strokeWidth={2} fill="none" /><path d="M40,20 L40,160 M320,-40 L320,160" stroke="#5a4430" strokeWidth={12} /></g>)}
    <rect x={1180} y={1180} width={300} height={420} fill="#7a5a3e" stroke={INK7} strokeWidth={4} />{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={1210 + (i % 4) * 70} cy={1230 + Math.floor(i / 4) * 120} r={26} fill="#e8dcc0" stroke={INK7} strokeWidth={3} />)}
    <g transform="translate(540,-260)"><path d="M0,-200 L0,0" stroke="#2a2a2a" strokeWidth={6} /><ellipse cx={0} cy={4} rx={200} ry={20} fill="#3a3a3a" opacity={0.85} /></g>
    <g transform="translate(-300,1240)"><rect x={0} y={0} width={110} height={140} fill="#f4ecd8" stroke={INK7} strokeWidth={3} /><rect x={0} y={0} width={110} height={30} fill="#c84a3a" /><text x={55} y={100} fontSize={60} fontWeight={800} fontFamily="Arial" textAnchor="middle" fill="#2a2a2a">9</text></g>
    <rect x={-400} y={1600} width={1900} height={1000} fill="#8a6e50" /><Tex p="jo" k="wood" x={-400} y={1600} w={1900} h={1000} o={0.6} />
    <rect x={-400} y={-400} width={1900} height={3000} fill="#ffcf90" opacity={0.06} style={{ mixBlendMode: 'multiply' }} />
    <Tex p="jo" k="grainy" x={-400} y={-400} w={1900} h={3000} o={0.25} />
  </g>
);
export const NAGA_OFFICE = registerStatic('ep14_naga_office_v1', { b: B, blur: 12, C: Office });

// ---------------------------------------------------------------- NAGASAKI BAY FROM THE HILLS
const Bay: React.FC = () => (
  <g>
    <MatDefs p="jb" />
    <Sky id="jbs" top="#7ab0e0" bot="#f0ecd8" />
    <Mountains y={820} c="#8aa098" seed={21} /><Mountains y={980} c="#6a8a6a" seed={33} />
    <path d="M-400,1100 C0,1060 300,1180 540,1120 C800,1060 1100,1150 1500,1100 L1500,1500 L-400,1500 Z" fill="#4a7aa0" />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${-300 + i * 190},${1200 + (i % 3) * 60} l80,0`} stroke="#e8f0f8" strokeWidth={4} opacity={0.5} />)}
    {[[120, 1110], [900, 1100]].map(([x, y], i) => <g key={i}><path d={`M${x},${y} L${x},${y - 260} L${x + 200},${y - 260}`} stroke="#3a3a3a" strokeWidth={10} fill="none" /><path d={`M${x + 200},${y - 260} L${x + 200},${y - 120}`} stroke="#3a3a3a" strokeWidth={4} /></g>)}
    <path d="M300,1140 L700,1140 L680,1180 L320,1180 Z" fill="#3a3e48" stroke={INK7} strokeWidth={3} /><rect x={480} y={1090} width={60} height={50} fill="#5a5e68" />
    {/* hillside city: houses climbing the slope */}
    {Array.from({ length: 40 }, (_, i) => { const x = -380 + (i % 10) * 190 + rr(i) * 60, y = 1260 + Math.floor(i / 10) * 110 + rr(i + 3) * 30; return <g key={`h${i}`}><rect x={x} y={y} width={110} height={70} fill={['#c8b898', '#a89878', '#d8c8a8'][i % 3]} stroke={INK7} strokeWidth={2} /><path d={`M${x - 10},${y} L${x + 55},${y - 40} L${x + 120},${y} Z`} fill="#4a4e58" stroke={INK7} strokeWidth={2} /></g>; })}
    <path d="M-400,1700 C0,1660 600,1720 1500,1680 L1500,2600 L-400,2600 Z" fill="#7a8a5a" /><Tex p="jb" k="grainy" x={-400} y={1680} w={1900} h={920} o={0.4} />
    {Array.from({ length: 12 }, (_, i) => <path key={`g${i}`} d={`M${-380 + i * 160},1760 q20,-60 40,0`} stroke="#5a6a3a" strokeWidth={8} fill="none" />)}
    <rect x={-400} y={-400} width={1900} height={3000} fill="#ffd890" opacity={0.05} style={{ mixBlendMode: 'multiply' }} />
    <Tex p="jb" k="grainy" x={-400} y={-400} w={1900} h={3000} o={0.22} />
  </g>
);
export const NAGA_BAY = registerStatic('ep14_naga_bay_v1', { b: B, blur: 12, C: Bay });

// ---------------------------------------------------------------- COUNTRYSIDE WITH THE RAILWAY (dawn)
const Country: React.FC = () => (
  <g>
    <MatDefs p="jc" />
    <Sky id="jcs" top="#6a7aa8" bot="#f8c890" />
    <circle cx={900} cy={980} r={80} fill="#fff0c0" opacity={0.9} /><Glow p="jc" x={900} y={980} rx={400} ry={300} c="#ffc070" o={0.5} />
    <Mountains y={1000} c="#5a6a8a" seed={44} /><Mountains y={1150} c="#4a5a6a" seed={55} />
    <rect x={-400} y={1300} width={1900} height={1300} fill="#6a7a4a" />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M-400,${1340 + i * 60} L1500,${1330 + i * 62}`} stroke="#5a6a3a" strokeWidth={4} />)}
    <rect x={-400} y={1480} width={1900} height={30} fill="#5a4a3a" /><path d="M-400,1478 L1500,1478 M-400,1500 L1500,1500" stroke="#2a2a2a" strokeWidth={5} />
    {Array.from({ length: 40 }, (_, i) => <rect key={`s${i}`} x={-400 + i * 48} y={1500} width={20} height={14} fill="#3a2e24" />)}
    {[-200, 400, 1000].map((x) => <g key={x}><path d={`M${x},1480 L${x},1180`} stroke="#3a3028" strokeWidth={8} /><path d={`M${x - 30},1196 L${x + 30},1196`} stroke="#3a3028" strokeWidth={5} /></g>)}
    <Tex p="jc" k="grainy" x={-400} y={-400} w={1900} h={3000} o={0.22} />
  </g>
);
export const JP_COUNTRY = registerStatic('ep14_country_v1', { b: B, blur: 12, C: Country });

// ---------------------------------------------------------------- THE RIVER AND THE A-BOMB DOME (dusk / night)
const Dome: React.FC<{ night?: boolean }> = ({ night }) => (
  <g>
    <MatDefs p={night ? 'jdn' : 'jdd'} />
    <Sky id={night ? 'jdns' : 'jdds'} top={night ? '#0e1430' : '#3a4a7a'} bot={night ? '#2a3050' : '#f0a878'} />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-400 + i * 170} y={1040 - rr(i + 70) * 200} width={130} height={400} fill={night ? '#141a30' : '#3a3a58'} />)}
    {/* the Genbaku Dome: ruined brick building with the bare steel dome */}
    <g transform="translate(540,1180)">
      <rect x={-260} y={-260} width={520} height={260} fill={night ? '#2a2a3a' : '#6a5a5a'} stroke={INK7} strokeWidth={4} />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-230 + i * 60} y={-220} width={30} height={70} fill={night ? '#0e1020' : '#2a2228'} />)}{Array.from({ length: 8 }, (_, i) => <rect key={`b${i}`} x={-230 + i * 60} y={-110} width={30} height={70} fill={night ? '#0e1020' : '#2a2228'} />)}
      <rect x={-90} y={-380} width={180} height={130} fill={night ? '#2a2a3a' : '#6a5a5a'} stroke={INK7} strokeWidth={4} />
      <path d="M-100,-380 C-100,-500 100,-500 100,-380" fill="none" stroke={night ? '#3a3a4a' : '#2a2a30'} strokeWidth={8} />
      {[-70, -35, 0, 35, 70].map((x) => <path key={x} d={`M${x},-380 C${x * 0.7},-450 ${x * 0.3},-486 0,-490`} fill="none" stroke={night ? '#3a3a4a' : '#2a2a30'} strokeWidth={4} />)}
      <path d="M-160,-260 L-200,-300 L-180,-260 M150,-260 L190,-290" stroke={INK7} strokeWidth={4} />
    </g>
    {Array.from({ length: 10 }, (_, i) => <g key={`t${i}`} transform={`translate(${-380 + i * 200},1180)`}><path d="M0,0 L0,-60" stroke="#2a2420" strokeWidth={8} /><ellipse cx={0} cy={-90} rx={50} ry={40} fill={night ? '#16201a' : '#3a5a3a'} /></g>)}
    <rect x={-400} y={1180} width={1900} height={60} fill={night ? '#2a2a34' : '#7a7068'} />
    <rect x={-400} y={1240} width={1900} height={1360} fill={night ? '#121a36' : '#5a6a90'} />
    {Array.from({ length: 18 }, (_, i) => <path key={`w${i}`} d={`M${-380 + (i % 6) * 320},${1300 + Math.floor(i / 6) * 260} l140,0`} stroke={night ? '#3a4a7a' : '#f0c8a0'} strokeWidth={4} opacity={0.5} />)}
    <rect x={-400} y={-400} width={1900} height={3000} fill={night ? '#0a1030' : '#ff9a60'} opacity={night ? 0.2 : 0.06} style={{ mixBlendMode: 'multiply' }} />
    <Tex p={night ? 'jdn' : 'jdd'} k="grainy" x={-400} y={-400} w={1900} h={3000} o={0.22} />
  </g>
);
export const DOME_DUSK = registerStatic('ep14_dome_dusk_v1', { b: B, blur: 12, C: () => <Dome /> });
export const DOME_NIGHT = registerStatic('ep14_dome_night_v1', { b: B, blur: 12, C: () => <Dome night /> });

// ---------------------------------------------------------------- LIVE PROPS
/** A distant mushroom cloud (historical silhouette, no graphic detail). k 0..1 = rising. */
export const MushroomCloud: React.FC<{ x: number; y: number; s?: number; k: number }> = ({ x, y, s = 1, k }) => {
  const h = 80 + k * 700, cap = 60 + k * 220;
  return <g transform={`translate(${x},${y}) scale(${s})`} opacity={Math.min(1, k * 3)}>
    <path d={`M-${30 + k * 30},0 C-${40 + k * 20},-${h * 0.4} -${20 + k * 30},-${h * 0.8} -${30 + k * 20},-${h} L${30 + k * 20},-${h} C${20 + k * 30},-${h * 0.8} ${40 + k * 20},-${h * 0.4} ${30 + k * 30},0 Z`} fill="#c8bcb0" opacity={0.92} />
    {Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * Math.PI * 2; return <circle key={i} cx={Math.cos(a) * cap * 0.7} cy={-h - cap * 0.4 + Math.sin(a) * cap * 0.35} r={cap * 0.5} fill={i % 2 ? '#e8dcd0' : '#d0c4b8'} />; })}
    <ellipse cx={0} cy={-h - cap * 0.3} rx={cap * 1.05} ry={cap * 0.55} fill="#f0e4d8" opacity={0.9} />
    <ellipse cx={0} cy={-h + cap * 0.1} rx={cap * 0.9} ry={cap * 0.25} fill="#e8a070" opacity={0.45} />
    <ellipse cx={0} cy={0} rx={160 + k * 300} ry={30 + k * 40} fill="#d8ccc0" opacity={0.6} />
  </g>;
};
/** A steam train in side view, moving left→right. */
export const Train: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => (
  <g transform={`translate(${x},${y})`}>
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${-560 * (i + 1)},0)`}><rect x={0} y={-200} width={520} height={170} rx={10} fill="#5a3e2e" stroke={INK7} strokeWidth={4} />{Array.from({ length: 6 }, (_, w) => <rect key={w} x={30 + w * 80} y={-170} width={50} height={60} fill="#f0d8a0" opacity={0.85} />)}<circle cx={90} cy={-20} r={30} fill="#1c1c1c" /><circle cx={430} cy={-20} r={30} fill="#1c1c1c" /></g>)}
    <rect x={0} y={-220} width={420} height={190} rx={14} fill="#2a2a2e" stroke={INK7} strokeWidth={4} /><rect x={300} y={-300} width={60} height={90} fill="#2a2a2e" stroke={INK7} strokeWidth={4} /><rect x={20} y={-280} width={160} height={70} fill="#2a2a2e" stroke={INK7} strokeWidth={4} />
    {[60, 180, 300].map((cx) => <g key={cx}><circle cx={cx} cy={-20} r={44} fill="#1c1c1c" stroke="#5a5a5a" strokeWidth={4} /><path d={`M${cx},-20 L${cx + Math.cos(f * 0.4) * 36},${-20 + Math.sin(f * 0.4) * 36}`} stroke="#8a8a8a" strokeWidth={6} /></g>)}
    {Array.from({ length: 6 }, (_, i) => { const t = ((f * 0.03 + i / 6) % 1); return <circle key={i} cx={330 - t * 600} cy={-320 - t * 160} r={30 + t * 90} fill="#e8e4dc" opacity={(1 - t) * 0.7} />; })}
  </g>
);
/** Floating paper lantern (tōrō nagashi). */
export const Lantern: React.FC<{ x: number; y: number; s?: number; f: number; seed: number }> = ({ x, y, s = 1, f, seed }) => (
  <g transform={`translate(${x + Math.sin(f * 0.02 + seed) * 10},${y + Math.sin(f * 0.05 + seed) * 4}) scale(${s})`}>
    <ellipse cx={0} cy={30} rx={110} ry={30} fill="#ffb060" opacity={0.25} /><rect x={-40} y={-70} width={80} height={90} fill="#fff0c8" stroke="#8a5a3a" strokeWidth={3} /><rect x={-46} y={-76} width={92} height={10} fill="#5a3a2a" /><rect x={-46} y={18} width={92} height={10} fill="#5a3a2a" />
    <rect x={-36} y={-64} width={72} height={78} fill="#ffc870" opacity={0.6 + Math.sin(f * 0.3 + seed) * 0.1} />
  </g>
);

// ---------------------------------------------------------------- CAST (1945 / 2009)
const base = { hairShade: '#0a0707', hairLight: '#4a3a30', iris: '#2a1a10' };
export const YAMAGUCHI: Role = { L: { skin: '#e0b48e', skinShade: '#b08060', skinDeep: '#80543e', skinLight: '#f4d0ac', blush: '#d08a70', lip: '#a8625a', ...base, hair: 'employeeShort', hairBase: '#141010', headK: 0.9 } as Look7, O: { top: '#eeeae0', topShade: '#c0b8a8', topLight: '#ffffff', inner: '#eeeae0', innerShade: '#c0b8a8', bottom: '#4a4a44', bottomShade: '#2c2c28', bottomLight: '#6a6a62', shoe: '#2a2018', shoeShade: '#140c08' }, body: { w: 0.94, h: 1.02 } };
export const YAMA_HURT: Role = { ...YAMAGUCHI, L: { ...YAMAGUCHI.L, hair: 'wrap', hairBase: '#f4f0e8', hairShade: '#c8c0b0', hairLight: '#ffffff' } as Look7, O: { ...YAMAGUCHI.O, top: '#c8c0b0', topShade: '#9a9080' } };
export const YAMA_OLD: Role = { L: { ...YAMAGUCHI.L, hair: 'husbandGrey', hairBase: '#d8d4cc', hairShade: '#a8a49c', hairLight: '#f4f0e8', glasses: true, skinShade: '#a8785a', headK: 0.92 } as Look7, O: { top: '#3a3e48', topShade: '#24262e', topLight: '#5a5e68', inner: '#eeeae0', innerShade: '#c0b8a8', bottom: '#3a3e48', bottomShade: '#24262e', bottomLight: '#5a5e68', shoe: '#1c1814', shoeShade: '#0c0a08', tie: '#6a3a3a' }, body: { w: 0.96, h: 0.96 } };
export const HISAKO: Role = { L: { skin: '#e8c0a0', skinShade: '#b88870', skinDeep: '#8a5a4c', skinLight: '#fbe0c8', blush: '#e09080', lip: '#b8605e', ...base, hair: 'bun', hairBase: '#140e0c', headK: 0.92 } as Look7, O: { top: '#7a8aa0', topShade: '#5a6a80', topLight: '#9aaac0', inner: '#e8e0d0', innerShade: '#b8b0a0', bottom: '#5a5a6a', bottomShade: '#3a3a48', bottomLight: '#7a7a8a', shoe: '#3a2a20', shoeShade: '#1a120c' }, body: { w: 0.9, h: 0.94 } };
export const BOSS: Role = { L: { skin: '#dcae88', skinShade: '#a87a5e', skinDeep: '#7a4e3c', skinLight: '#f2cca8', blush: '#c8806a', lip: '#9a5a50', ...base, hair: 'husbandGrey', hairBase: '#4a4440', glasses: true, mustache: true, headK: 0.92 } as Look7, O: { top: '#4a4e44', topShade: '#2e322a', topLight: '#6a6e62', inner: '#eeeae0', innerShade: '#c0b8a8', bottom: '#4a4e44', bottomShade: '#2e322a', bottomLight: '#6a6e62', shoe: '#1c1814', shoeShade: '#0c0a08', tie: '#3a3a5a' }, body: { w: 1.06, h: 1.0 } };
export const CLERK: Role = { L: { ...YAMAGUCHI.L, hair: 'buzz', hairBase: '#1c1410' } as Look7, O: { ...YAMAGUCHI.O, top: '#d8d0c0' }, body: { w: 1.0, h: 0.98 } };
