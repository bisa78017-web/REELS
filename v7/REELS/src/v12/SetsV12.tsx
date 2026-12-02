// SHADO CLIPS V12 — Ep11 (psychology): the childhood home (warm afternoon ↔ uncertain dusk), the child's bedroom at night with
// the door ajar, the adult's office by day and the adult's living room at golden hour. All baked (registerStatic + blur variant).
// Lived-in by design: family photos, toys on the rug, a crocheted blanket, drawings taped to the wall — nothing generic.
import React from 'react';
import { INK7 } from '../v7/GeometryV7';
import { Glow, MatDefs, rr, Tex } from '../v9/KitV9';
import { registerStatic } from '../v9/StaticV9';

const B: [number, number, number, number] = [-400, -400, 1900, 3000];
const Plant: React.FC<{ x: number; y: number; s?: number; pot?: string; leaf?: [string, string] }> = ({ x, y, s = 1, pot = '#c87a4a', leaf = ['#3a6a3a', '#5a8a4a'] }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><path d="M-40,-80 L40,-80 L32,0 L-32,0 Z" fill={pot} stroke={INK7} strokeWidth={4} />{Array.from({ length: 9 }, (_, i) => { const a = -160 + i * 18; return <path key={i} d={`M0,-80 Q${Math.cos((a * Math.PI) / 180) * 50},${-80 + Math.sin((a * Math.PI) / 180) * 110} ${Math.cos((a * Math.PI) / 180) * 100},${-80 + Math.sin((a * Math.PI) / 180) * 160}`} stroke={leaf[i % 2]} strokeWidth={14} fill="none" strokeLinecap="round" />; })}</g>
);
/** Framed photo with a tiny painted scene (family, wedding, beach, baby). */
export const PhotoFrame: React.FC<{ x: number; y: number; w: number; h: number; kind: 'family' | 'wedding' | 'beach' | 'baby' | 'kid'; frame?: string; dim?: number }> = ({ x, y, w, h, kind, frame = '#6a4a30', dim = 0 }) => {
  const cx = x + w / 2, by = y + h - 12;
  const fig = (fx: number, s: number, c: string, hair: string) => <g key={fx}><path d={`M${fx - 12 * s},${by} L${fx - 9 * s},${by - 30 * s} C${fx - 8 * s},${by - 40 * s} ${fx + 8 * s},${by - 40 * s} ${fx + 9 * s},${by - 30 * s} L${fx + 12 * s},${by} Z`} fill={c} /><circle cx={fx} cy={by - 46 * s} r={9 * s} fill="#e8b896" /><path d={`M${fx - 9 * s},${by - 48 * s} C${fx - 8 * s},${by - 60 * s} ${fx + 8 * s},${by - 60 * s} ${fx + 9 * s},${by - 48 * s} Z`} fill={hair} /></g>;
  return (
    <g>
      <rect x={x - 10} y={y - 10} width={w + 20} height={h + 20} fill={frame} stroke={INK7} strokeWidth={4} />
      <rect x={x} y={y} width={w} height={h} fill={kind === 'beach' ? '#9ac8e0' : kind === 'wedding' ? '#e8dcc8' : '#d8c4a0'} />
      {kind === 'beach' ? <><rect x={x} y={y + h * 0.6} width={w} height={h * 0.4} fill="#e8d0a0" /><rect x={x} y={y + h * 0.48} width={w} height={h * 0.14} fill="#4a8ab0" /><circle cx={x + w * 0.78} cy={y + h * 0.24} r={h * 0.1} fill="#fff0b0" /></> : null}
      {kind === 'family' ? [fig(cx - w * 0.24, 1.3, '#7a4a3a', '#3a2418'), fig(cx + w * 0.22, 1.4, '#4a5a6a', '#2a1c14'), fig(cx, 0.8, '#5f7d98', '#2a1c14')] : null}
      {kind === 'wedding' ? [fig(cx - w * 0.16, 1.4, '#f8f4ee', '#3a2418'), fig(cx + w * 0.16, 1.5, '#2a2c34', '#2a1c14')] : null}
      {kind === 'baby' ? <g><ellipse cx={cx} cy={y + h * 0.62} rx={w * 0.3} ry={h * 0.26} fill="#f4e8d8" /><circle cx={cx} cy={y + h * 0.42} r={h * 0.16} fill="#e8b896" /></g> : null}
      {kind === 'kid' ? [fig(cx, 1.1, '#5f7d98', '#2a1c14')] : null}
      <rect x={x} y={y} width={w} height={h} fill="#fff" opacity={0.1} /><path d={`M${x},${y} L${x + w * 0.4},${y} L${x},${y + h * 0.5} Z`} fill="#fff" opacity={0.14} />
      {dim ? <rect x={x - 10} y={y - 10} width={w + 20} height={h + 20} fill="#000" opacity={dim} /> : null}
    </g>
  );
};
/** Toys on the rug: wooden blocks, a red toy car (it travels to the adult's shelf at the end), a plush bear, crayons + a drawing. */
export const Toys: React.FC<{ x: number; y: number; s?: number; car?: boolean }> = ({ x, y, s = 1, car = true }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[[-260, 0, '#e8b04a'], [-206, 0, '#4a8ab0'], [-233, -50, '#d8584a'], [-150, 4, '#7ab04a']].map(([bx, by, c], i) => <g key={i}><rect x={Number(bx)} y={Number(by) - 50} width={50} height={50} fill={String(c)} stroke={INK7} strokeWidth={3} /><text x={Number(bx) + 25} y={Number(by) - 16} fontSize={28} fontWeight={800} textAnchor="middle" fill="#fff" opacity={0.85} fontFamily="Arial">{'ABCD'[i]}</text></g>)}
    {car ? <g transform="translate(60,0)"><path d="M-70,-20 L-56,-48 L30,-48 L50,-22 L74,-18 L74,0 L-74,0 Z" fill="#d83a32" stroke={INK7} strokeWidth={4} /><path d="M-44,-44 L-34,-26 L24,-26 L14,-44 Z" fill="#cfe4f4" stroke={INK7} strokeWidth={2} /><circle cx={-42} cy={2} r={16} fill="#1c1c20" /><circle cx={44} cy={2} r={16} fill="#1c1c20" /><circle cx={-42} cy={2} r={6} fill="#c8c8c8" /><circle cx={44} cy={2} r={6} fill="#c8c8c8" /></g> : null}
    <g transform="translate(260,0)"><ellipse cx={0} cy={-46} rx={46} ry={52} fill="#a8744a" stroke={INK7} strokeWidth={4} /><circle cx={0} cy={-120} r={38} fill="#a8744a" stroke={INK7} strokeWidth={4} /><circle cx={-30} cy={-150} r={14} fill="#a8744a" stroke={INK7} strokeWidth={3} /><circle cx={30} cy={-150} r={14} fill="#a8744a" stroke={INK7} strokeWidth={3} /><ellipse cx={0} cy={-108} rx={16} ry={12} fill="#e8c8a0" /><circle cx={-12} cy={-126} r={4} fill={INK7} /><circle cx={12} cy={-126} r={4} fill={INK7} /><ellipse cx={0} cy={-40} rx={26} ry={30} fill="#e8c8a0" /></g>
    <g transform="translate(-40,40) rotate(-6)"><rect x={-90} y={-60} width={180} height={120} fill="#fbf8f0" stroke={INK7} strokeWidth={3} /><path d="M-60,30 L-60,-10 L-20,-40 L20,-10 L20,30 Z" fill="none" stroke="#d8584a" strokeWidth={5} /><circle cx={56} cy={-30} r={16} fill="#f2c020" /><path d="M-80,40 L80,40" stroke="#5a9a4a" strokeWidth={6} />{[['#d8584a', 120], ['#4a8ab0', 140], ['#f2c020', 160]].map(([c, xx], i) => <rect key={i} x={Number(xx)} y={-30 + i * 14} width={60} height={10} rx={4} fill={String(c)} transform={`rotate(${20 + i * 12},${xx},${-30 + i * 14})`} />)}</g>
  </g>
);
/** Crocheted granny-square blanket (draped). */
const Blanket: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g><clipPath id={`bk${x}`}><path d={`M${x},${y} C${x + w * 0.3},${y - 20} ${x + w * 0.7},${y + 20} ${x + w},${y} L${x + w + 20},${y + h} C${x + w * 0.6},${y + h + 30} ${x + w * 0.3},${y + h - 20} ${x - 20},${y + h} Z`} /></clipPath>
    <g clipPath={`url(#bk${x})`}>{Array.from({ length: Math.ceil(w / 60) + 1 }, (_, c) => Array.from({ length: Math.ceil(h / 60) + 1 }, (_, r) => <g key={`${c}${r}`}><rect x={x - 20 + c * 60} y={y - 20 + r * 60} width={60} height={60} fill={['#c86a4a', '#e8b04a', '#5a8a7a', '#e8dcc8'][(c + r * 2) % 4]} stroke="#f4ecdc" strokeWidth={4} /><rect x={x - 2 + c * 60} y={y - 2 + r * 60} width={24} height={24} fill={['#e8dcc8', '#7a4a6a', '#e8b04a', '#c86a4a'][(c * 3 + r) % 4]} /></g>))}</g>
    <path d={`M${x},${y} C${x + w * 0.3},${y - 20} ${x + w * 0.7},${y + 20} ${x + w},${y} L${x + w + 20},${y + h} C${x + w * 0.6},${y + h + 30} ${x + w * 0.3},${y + h - 20} ${x - 20},${y + h} Z`} fill="none" stroke={INK7} strokeWidth={4} />
    {Array.from({ length: Math.floor(w / 30) }, (_, i) => <path key={i} d={`M${x - 10 + i * 30 + 10},${y + h + (i % 2 ? 4 : -6)} l0,26`} stroke="#c86a4a" strokeWidth={4} />)}</g>
);

// ---------------------------------------------------------------- CHILDHOOD HOME — living room (warm afternoon / uncertain dusk)
type HomeMood = 'day' | 'dusk';
const ChildHome: React.FC<{ mood: HomeMood }> = ({ mood }) => {
  const d = mood === 'day';
  const wall = d ? '#e8cfa4' : '#8a7c8c', wallSh = d ? '#cfae80' : '#6a5e70', panel = d ? '#8a5a3a' : '#5a4448', floor = d ? '#9a6a44' : '#5a4a48';
  return (
    <g>
      <MatDefs p={`ch${mood}`} />
      <rect x={-400} y={-400} width={1900} height={3000} fill={wall} />
      {/* wallpaper: soft stripes with tiny flowers */}
      {Array.from({ length: 30 }, (_, i) => <rect key={i} x={-400 + i * 64} y={-400} width={22} height={1560} fill={wallSh} opacity={0.35} />)}
      {Array.from({ length: 120 }, (_, i) => <circle key={`f${i}`} cx={-380 + (i % 15) * 128 + ((Math.floor(i / 15) % 2) * 64)} cy={-360 + Math.floor(i / 15) * 190} r={6} fill={d ? '#c8846a' : '#7a6a8a'} opacity={0.5} />)}
      <Tex p={`ch${mood}`} k="concrete" x={-400} y={-400} w={1900} h={1600} o={0.2} />
      {/* window with sheer curtains: afternoon sun / dusk sky */}
      <linearGradient id={`chs${mood}`} x1="0" y1="0" x2="0" y2="1">{d ? <><stop offset="0" stopColor="#f8d8a0" /><stop offset="1" stopColor="#fff2d0" /></> : <><stop offset="0" stopColor="#3a3a6a" /><stop offset="1" stopColor="#9a7a9a" /></>}</linearGradient>
      <rect x={-300} y={300} width={560} height={720} fill={`url(#chs${mood})`} stroke={INK7} strokeWidth={6} />
      {d ? <><circle cx={120} cy={520} r={60} fill="#fff8e0" opacity={0.9} /><path d="M-300,860 C-160,820 -40,860 80,830 C160,810 220,830 260,820 L260,1020 L-300,1020 Z" fill="#c8a070" opacity={0.6} /></> : <path d="M-300,880 C-160,840 -40,880 80,850 C160,830 220,850 260,840 L260,1020 L-300,1020 Z" fill="#2a2a44" opacity={0.8} />}
      {d ? <path d="M-240,880 q30,-60 60,0 M-120,900 q40,-90 80,0 M100,870 q30,-50 60,0" stroke="#7a8a4a" strokeWidth={12} fill="none" /> : null}
      <rect x={-30} y={300} width={16} height={720} fill="#f4ecdc" /><rect x={-300} y={640} width={560} height={14} fill="#f4ecdc" />
      <rect x={-320} y={1020} width={600} height={28} fill="#f4ecdc" stroke={INK7} strokeWidth={4} />
      <path d="M-340,280 C-300,560 -330,800 -300,1060 L-200,1060 C-230,800 -200,560 -240,280 Z" fill={d ? '#fff4e0' : '#c8b8c8'} opacity={0.82} /><path d="M300,280 C260,560 290,800 260,1060 L160,1060 C190,800 160,560 200,280 Z" fill={d ? '#fff4e0' : '#c8b8c8'} opacity={0.82} />
      <rect x={-360} y={262} width={680} height={22} rx={10} fill="#6a4a30" stroke={INK7} strokeWidth={3} />
      <Plant x={60} y={1020} s={0.5} pot="#c86a4a" />
      {/* family photos: wedding, baby, beach, the three of them, him at school */}
      <PhotoFrame x={420} y={360} w={170} h={220} kind="wedding" dim={d ? 0 : 0.2} />
      <PhotoFrame x={640} y={330} w={260} h={180} kind="family" dim={d ? 0 : 0.2} />
      <PhotoFrame x={950} y={380} w={150} h={150} kind="baby" frame="#c8a070" dim={d ? 0 : 0.2} />
      <PhotoFrame x={680} y={570} w={180} h={130} kind="beach" frame="#8a6a4a" dim={d ? 0 : 0.2} />
      <PhotoFrame x={460} y={640} w={120} h={150} kind="kid" frame="#c8a070" dim={d ? 0 : 0.2} />
      <g transform="translate(1040,640)"><circle r={60} fill="#f4ecdc" stroke="#6a4a30" strokeWidth={10} /><path d="M0,0 L0,-38 M0,0 L28,12" stroke={INK7} strokeWidth={5} strokeLinecap="round" />{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={Math.cos(i * 0.5236) * 46} cy={Math.sin(i * 0.5236) * 46} r={3} fill={INK7} />)}</g>
      {/* wainscot */}
      <rect x={-400} y={1150} width={1900} height={450} fill={panel} stroke={INK7} strokeWidth={5} />
      {Array.from({ length: 10 }, (_, i) => <rect key={i} x={-380 + i * 196} y={1180} width={170} height={380} fill="none" stroke="#000" strokeOpacity={0.25} strokeWidth={5} />)}
      <rect x={-400} y={1140} width={1900} height={16} fill="#6a4228" />
      {/* sideboard with an old TV, radio, fringe lamp, plant */}
      <rect x={720} y={1160} width={560} height={300} fill="#7a4a2a" stroke={INK7} strokeWidth={5} />{[0, 1, 2].map((k) => <g key={k}><rect x={736 + k * 180} y={1180} width={164} height={260} fill="#6a3e22" stroke={INK7} strokeWidth={3} /><circle cx={818 + k * 180} cy={1300} r={8} fill="#c8a070" /></g>)}
      <g transform="translate(900,1160)"><rect x={-150} y={-230} width={300} height={230} rx={22} fill="#4a3e36" stroke={INK7} strokeWidth={5} /><rect x={-124} y={-206} width={200} height={170} rx={30} fill={d ? '#3a4440' : '#4a5a7a'} stroke={INK7} strokeWidth={4} /><path d="M-110,-190 C-80,-200 -40,-200 -10,-190" stroke="#fff" strokeWidth={6} opacity={0.2} fill="none" /><circle cx={110} cy={-170} r={14} fill="#c8a070" /><circle cx={110} cy={-120} r={14} fill="#c8a070" /><path d="M-40,-230 L-90,-310 M40,-230 L90,-310" stroke="#2a2a2e" strokeWidth={5} /></g>
      <g transform="translate(1180,1160)"><path d="M-70,-280 L70,-280 L90,-190 L-90,-190 Z" fill={d ? '#e8c890' : '#d8a060'} stroke={INK7} strokeWidth={4} />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-88 + i * 16},-190 l0,18`} stroke="#c8884a" strokeWidth={4} />)}<path d="M0,-190 L0,-20 M-40,0 L40,0" stroke="#5a3a22" strokeWidth={12} /></g>
      {!d ? <Glow p={`ch${mood}`} x={1180} y={1000} rx={300} ry={260} c="#ffb860" o={0.5} /> : null}
      {/* doorway to the kitchen (right): warm light where mum is */}
      <rect x={1300} y={420} width={200} height={1180} fill={d ? '#f4dcae' : '#d8a868'} stroke="#6a4228" strokeWidth={14} />
      <rect x={1320} y={1060} width={180} height={30} fill="#8a6a4a" /><rect x={1340} y={880} width={60} height={70} fill="#e8a04a" opacity={0.7} />
      {/* armchair with the crocheted blanket */}
      <g transform="translate(330,1600)"><path d="M-230,-120 C-240,-420 -200,-460 0,-460 C200,-460 240,-420 230,-120 Z" fill={d ? '#9a5a3e' : '#6a4a4e'} stroke={INK7} strokeWidth={6} /><rect x={-270} y={-260} width={90} height={260} rx={36} fill={d ? '#a8664a' : '#76545a'} stroke={INK7} strokeWidth={5} /><rect x={180} y={-260} width={90} height={260} rx={36} fill={d ? '#a8664a' : '#76545a'} stroke={INK7} strokeWidth={5} /><rect x={-190} y={-200} width={380} height={110} rx={30} fill={d ? '#b8744e' : '#7e5c60'} stroke={INK7} strokeWidth={5} /></g>
      <Blanket x={170} y={1190} w={250} h={230} />
      {/* floor, rug, toys */}
      <rect x={-400} y={1600} width={1900} height={1000} fill={floor} /><Tex p={`ch${mood}`} k="wood" x={-400} y={1600} w={1900} h={1000} o={0.6} />
      <ellipse cx={520} cy={1940} rx={720} ry={200} fill={d ? '#b8584a' : '#6a4a5a'} stroke={INK7} strokeWidth={4} /><ellipse cx={520} cy={1940} rx={640} ry={160} fill="none" stroke={d ? '#e8b04a' : '#9a7a6a'} strokeWidth={10} /><ellipse cx={520} cy={1940} rx={440} ry={100} fill="none" stroke={d ? '#e8dcc8' : '#8a7a8a'} strokeWidth={6} strokeDasharray="20 16" />
      <Toys x={560} y={1960} s={0.9} />
      {/* sun shafts across the room (day) / cool dusk falloff */}
      {d ? <><polygon points="-300,300 260,300 1300,2600 -100,2600" fill="#fff0c0" opacity={0.13} /><polygon points="-30,320 100,320 900,2600 600,2600" fill="#fff8e0" opacity={0.1} /></> : null}
      <rect x={-400} y={-400} width={1900} height={3000} fill={d ? '#ff9a40' : '#3a2a5a'} opacity={d ? 0.07 : 0.3} style={{ mixBlendMode: 'multiply' }} />
      <Tex p={`ch${mood}`} k="grainy" x={-400} y={-400} w={1900} h={3000} o={0.2} />
    </g>
  );
};
export const HOME_DAY = registerStatic('ep11_home_day_v1', { b: B, blur: 14, C: () => <ChildHome mood="day" /> });
export const HOME_DUSK = registerStatic('ep11_home_dusk_v1', { b: B, blur: 14, C: () => <ChildHome mood="dusk" /> });

// ---------------------------------------------------------------- THE CHILD'S BEDROOM AT NIGHT: star night-light, drawings, the door ajar
const KidRoom: React.FC = () => (
  <g>
    <MatDefs p="kr" />
    <rect x={-400} y={-400} width={1900} height={3000} fill="#26304a" />
    {Array.from({ length: 60 }, (_, i) => <path key={i} transform={`translate(${-380 + rr(i) * 1860},${-380 + rr(i + 7) * 1500}) scale(${0.5 + rr(i + 2) * 0.5})`} d="M0,-14 L4,-4 L14,-4 L6,3 L9,14 L0,7 L-9,14 L-6,3 L-14,-4 L-4,-4 Z" fill="#3a466a" />)}
    <Tex p="kr" k="concrete" x={-400} y={-400} w={1900} h={1900} o={0.25} />
    {/* glow-in-the-dark stars on the ceiling edge */}
    {Array.from({ length: 14 }, (_, i) => <path key={`g${i}`} transform={`translate(${-300 + i * 130 + rr(i) * 40},${-300 + rr(i + 1) * 260})`} d="M0,-14 L4,-4 L14,-4 L6,3 L9,14 L0,7 L-9,14 L-6,3 L-14,-4 L-4,-4 Z" fill="#c8f0b0" opacity={0.55} />)}
    {/* window with curtains, moon */}
    <linearGradient id="krsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c1430" /><stop offset="1" stopColor="#2a3a66" /></linearGradient>
    <rect x={-300} y={300} width={460} height={560} fill="url(#krsky)" stroke="#141a2a" strokeWidth={14} />
    <circle cx={40} cy={420} r={44} fill="#e8ecf8" opacity={0.85} /><circle cx={58} cy={410} r={40} fill="#16204a" opacity={0.9} />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-290 + i * 76} y={700 + (i % 3) * 40} width={60} height={160 - (i % 3) * 40} fill="#141c34" />)}
    <rect x={-80} y={300} width={14} height={560} fill="#141a2a" /><rect x={-300} y={580} width={460} height={12} fill="#141a2a" />
    <path d="M-340,270 C-300,500 -330,700 -300,900 L-220,900 C-250,700 -220,500 -260,270 Z" fill="#4a5a8a" /><path d="M200,270 C160,500 190,700 160,900 L80,900 C110,700 80,500 120,270 Z" fill="#4a5a8a" />
    <polygon points="-300,860 160,860 700,2400 -300,2400" fill="#9ab8f0" opacity={0.08} />
    {/* crayon drawings taped on the wall: house + sun, the family, a dinosaur */}
    {[[300, 380, -4, 'house'], [520, 340, 5, 'family'], [420, 600, -2, 'dino']].map(([x, y, r, k], i) => <g key={i} transform={`translate(${x},${y}) rotate(${r})`}><rect x={-90} y={-70} width={180} height={140} fill="#e8e4d8" opacity={0.85} /><rect x={-24} y={-80} width={48} height={18} fill="#d8d0b0" opacity={0.7} />
      {k === 'house' ? <g fill="none" strokeWidth={5}><path d="M-50,40 L-50,0 L-10,-30 L30,0 L30,40 Z" stroke="#c84a3a" /><circle cx={56} cy={-36} r={16} stroke="#e8b020" /></g> : k === 'family' ? <g fill="none" strokeWidth={4} stroke="#3a5a9a">{[-50, 0, 40].map((fx, j) => <g key={j}><circle cx={fx} cy={j === 2 ? 0 : -24} r={j === 2 ? 10 : 14} /><path d={`M${fx},${j === 2 ? 10 : -10} l0,${j === 2 ? 30 : 50} M${fx - 16},${j === 2 ? 20 : 4} l32,0`} /></g>)}</g> : <path d="M-60,30 C-40,-20 20,-30 40,0 L70,-20 L60,10 C50,40 -20,50 -60,30 Z" fill="#5a9a5a" opacity={0.85} />}</g>)}
    {/* toy shelf: robot, ball, books, a jar of marbles */}
    <rect x={640} y={820} width={360} height={16} fill="#5a4a3a" stroke={INK7} strokeWidth={3} />
    <g transform="translate(690,820)"><rect x={-20} y={-80} width={40} height={50} rx={6} fill="#8a9aa8" stroke={INK7} strokeWidth={3} /><rect x={-26} y={-30} width={52} height={30} rx={6} fill="#8a9aa8" stroke={INK7} strokeWidth={3} /><circle cx={-8} cy={-58} r={5} fill="#ffd060" /><circle cx={8} cy={-58} r={5} fill="#ffd060" /></g>
    <circle cx={790} cy={790} r={30} fill="#d8584a" stroke={INK7} strokeWidth={3} /><path d="M762,790 C780,770 800,770 818,790" stroke="#fff" strokeWidth={5} fill="none" />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={850 + i * 24} y={760 + (i % 2) * 6} width={20} height={60 - (i % 2) * 6} fill={['#4a6a9a', '#c86a4a', '#e8b04a', '#5a8a5a'][i % 4]} stroke={INK7} strokeWidth={2} />)}
    {/* the door, ajar: warm hallway light through the gap and under the door */}
    <rect x={1040} y={440} width={460} height={1160} fill="#1c2236" />
    <rect x={1040} y={440} width={64} height={1160} fill="#ffcf8a" /><rect x={1060} y={440} width={30} height={1160} fill="#fff0c8" opacity={0.7} />
    <path d="M1104,440 L1500,400 L1500,1640 L1104,1600 Z" fill="#323a54" stroke={INK7} strokeWidth={6} />
    <path d="M1150,520 L1460,496 L1460,960 L1150,980 Z M1150,1060 L1460,1050 L1460,1540 L1150,1548 Z" fill="none" stroke="#252c42" strokeWidth={8} />
    <circle cx={1180} cy={1030} r={14} fill="#c8a070" />
    <rect x={1020} y={430} width={30} height={1180} fill="#3a3046" />
    <polygon points="1040,1600 1104,1600 1500,2600 700,2600" fill="#ffcf8a" opacity={0.22} />
    <Glow p="kr" x={1072} y={1000} rx={120} ry={600} c="#ffc070" o={0.35} />
    {/* night-light on the bedside table: a little star */}
    <rect x={600} y={1260} width={200} height={340} fill="#4a3a32" stroke={INK7} strokeWidth={5} /><rect x={614} y={1300} width={172} height={110} fill="#3e3028" stroke={INK7} strokeWidth={3} /><circle cx={700} cy={1356} r={8} fill="#c8a070" />
    <g transform="translate(700,1200)"><path d="M0,-50 L14,-16 L50,-16 L22,6 L32,42 L0,22 L-32,42 L-22,6 L-50,-16 L-14,-16 Z" fill="#ffe8a0" stroke={INK7} strokeWidth={4} /><rect x={-20} y={40} width={40} height={20} fill="#c8a070" stroke={INK7} strokeWidth={3} /></g>
    <Glow p="kr" x={700} y={1210} rx={150} ry={120} c="#ffd890" o={0.3} />
    {/* small bed: headboard, quilt with stars, pillow */}
    <rect x={-400} y={1080} width={60} height={460} fill="#6a4a32" stroke={INK7} strokeWidth={4} /><path d="M-400,1080 C-400,1020 -340,1020 -340,1080" fill="#6a4a32" stroke={INK7} strokeWidth={4} />
    <rect x={-400} y={1440} width={980} height={90} fill="#6a4a32" stroke={INK7} strokeWidth={5} />
    <path d="M-340,1360 L560,1360 L580,1450 L-340,1450 Z" fill="#d8dcec" stroke={INK7} strokeWidth={4} />
    <path d="M-330,1250 C-330,1200 -140,1190 -110,1240 C-100,1290 -320,1300 -330,1250 Z" fill="#eef0f8" stroke={INK7} strokeWidth={4} />
    <rect x={-400} y={1530} width={60} height={70} fill="#6a4a32" /><rect x={520} y={1530} width={60} height={70} fill="#6a4a32" />
    {/* floor + rug + a toy left behind */}
    <rect x={-400} y={1600} width={1900} height={1000} fill="#2e2a30" /><Tex p="kr" k="wood" x={-400} y={1600} w={1900} h={1000} o={0.5} />
    <ellipse cx={300} cy={1900} rx={520} ry={130} fill="#3a4a6a" stroke="#1a2032" strokeWidth={4} />
    <g transform="translate(150,1880) scale(0.7)"><path d="M-70,-20 L-56,-48 L30,-48 L50,-22 L74,-18 L74,0 L-74,0 Z" fill="#a83a32" stroke={INK7} strokeWidth={4} /><circle cx={-42} cy={2} r={16} fill="#1c1c20" /><circle cx={44} cy={2} r={16} fill="#1c1c20" /></g>
    <rect x={-400} y={-400} width={1900} height={3000} fill="#0a1030" opacity={0.28} style={{ mixBlendMode: 'multiply' }} />
    <Tex p="kr" k="grainy" x={-400} y={-400} w={1900} h={3000} o={0.25} />
  </g>
);
export const KID_ROOM = registerStatic('ep11_kidroom_night_v2', { b: B, blur: 14, C: KidRoom });

// ---------------------------------------------------------------- OFFICE BY DAY (adult world, blue-grey uncertainty): grid window, plants, whiteboard
const Office: React.FC = () => (
  <g>
    <MatDefs p="of" />
    <rect x={-400} y={-400} width={1900} height={3000} fill="#8a96a4" />
    <Tex p="of" k="concrete" x={-400} y={-400} w={1900} h={1900} o={0.25} />
    <linearGradient id="ofsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8b8c8" /><stop offset="1" stopColor="#d8e0e8" /></linearGradient>
    <rect x={-400} y={160} width={1080} height={1000} fill="url(#ofsky)" />
    {[[-380, 560, 200, '#7a8898'], [-160, 480, 180, '#6a7888'], [40, 620, 220, '#8a98a8'], [280, 520, 160, '#7a8898'], [460, 600, 200, '#6a7888']].map(([x, y, w, c], i) => <g key={i}><rect x={Number(x)} y={Number(y)} width={Number(w)} height={1160 - Number(y)} fill={String(c)} />{Array.from({ length: 10 }, (_, r) => Array.from({ length: 4 }, (_, k) => <rect key={`${r}${k}`} x={Number(x) + 14 + k * (Number(w) / 4.2)} y={Number(y) + 20 + r * 52} width={Number(w) / 7} height={28} fill="#c8d4e0" opacity={0.5} />))}</g>)}
    {[-400, -130, 140, 410, 680].map((x) => <rect key={x} x={x - 8} y={160} width={16} height={1000} fill="#3a404a" />)}
    <rect x={-400} y={150} width={1090} height={16} fill="#3a404a" /><rect x={-400} y={640} width={1090} height={12} fill="#3a404a" /><rect x={-400} y={1150} width={1090} height={20} fill="#3a404a" />
    {/* whiteboard with post-its, shelf with binders, plant */}
    <rect x={760} y={300} width={600} height={400} fill="#f4f6f8" stroke="#5a606a" strokeWidth={10} />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={800 + (i % 3) * 120 + rr(i) * 20} y={340 + Math.floor(i / 3) * 110} width={80} height={80} fill={['#f8e070', '#f8a0b0', '#a0d8f0', '#b0e8a0'][i % 4]} transform={`rotate(${(rr(i + 3) - 0.5) * 10},${840 + (i % 3) * 120},${380 + Math.floor(i / 3) * 110})`} />)}
    <path d="M1180,360 C1240,380 1260,460 1220,520 M1200,600 L1320,600" stroke="#3a6aa8" strokeWidth={6} fill="none" />
    <rect x={760} y={820} width={740} height={18} fill="#5a5048" stroke={INK7} strokeWidth={3} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={780 + i * 44} y={710} width={38} height={110} fill={['#3a5a8a', '#c8c0b0', '#5a7a5a', '#a84a3a'][i % 4]} stroke={INK7} strokeWidth={2} />)}
    <Plant x={1380} y={1640} s={1.3} pot="#e8e4dc" leaf={['#3a6a4a', '#5a8a5a']} />
    <Plant x={-300} y={1640} s={1.1} pot="#3a404a" />
    {/* pendant lights */}
    {[200, 760].map((x) => <g key={x}><path d={`M${x},-400 L${x},380`} stroke="#2a2c30" strokeWidth={4} /><path d={`M${x - 80},440 Q${x},350 ${x + 80},440 Z`} fill="#2a2e36" stroke={INK7} strokeWidth={4} /><ellipse cx={x} cy={440} rx={80} ry={12} fill="#e8f0f8" /></g>)}
    <rect x={-400} y={1640} width={1900} height={960} fill="#5a6068" /><Tex p="of" k="concrete" x={-400} y={1640} w={1900} h={960} o={0.4} />
    <polygon points="-400,1160 680,1160 1500,2600 -400,2600" fill="#e8f0f8" opacity={0.08} />
    <rect x={-400} y={-400} width={1900} height={3000} fill="#3a4a66" opacity={0.15} style={{ mixBlendMode: 'multiply' }} />
    <Tex p="of" k="grainy" x={-400} y={-400} w={1900} h={3000} o={0.2} />
  </g>
);
export const OFFICE = registerStatic('ep11_office_day_v1', { b: B, blur: 14, C: Office });

// ---------------------------------------------------------------- THE ADULT'S LIVING ROOM AT GOLDEN HOUR (safety): big window, sofa, books
const HomeGold: React.FC = () => (
  <g>
    <MatDefs p="hg" />
    <rect x={-400} y={-400} width={1900} height={3000} fill="#e8c094" />
    <Tex p="hg" k="concrete" x={-400} y={-400} w={1900} h={1900} o={0.2} />
    <linearGradient id="hgsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0a060" /><stop offset="0.6" stopColor="#ffd090" /><stop offset="1" stopColor="#ffe8c0" /></linearGradient>
    <rect x={160} y={220} width={860} height={860} fill="url(#hgsky)" stroke="#5a3a22" strokeWidth={10} />
    <circle cx={640} cy={760} r={90} fill="#fff4d0" opacity={0.95} />
    <path d="M160,880 C320,820 480,860 640,830 C800,800 900,830 1020,820 L1020,1080 L160,1080 Z" fill="#c8784a" opacity={0.6} />
    {Array.from({ length: 10 }, (_, i) => <rect key={i} x={180 + i * 84} y={900 + (i % 3) * 40} width={56} height={180 - (i % 3) * 40} fill="#a8603a" opacity={0.65} />)}
    <rect x={580} y={220} width={18} height={860} fill="#5a3a22" /><rect x={160} y={640} width={860} height={14} fill="#5a3a22" />
    <path d="M100,200 C140,500 110,800 140,1100 L240,1100 C210,800 240,500 200,200 Z" fill="#fff0d8" opacity={0.75} /><path d="M1080,200 C1040,500 1070,800 1040,1100 L940,1100 C970,800 940,500 980,200 Z" fill="#fff0d8" opacity={0.75} />
    <Plant x={240} y={1080} s={0.55} pot="#c86a4a" /><Plant x={940} y={1080} s={0.5} pot="#e8e0d0" />
    {/* bookshelf with the red toy car and his childhood photo */}
    <rect x={-400} y={300} width={460} height={1300} fill="#8a5a36" stroke={INK7} strokeWidth={5} />
    {[0, 1, 2, 3].map((r) => <g key={r}><rect x={-400} y={560 + r * 260} width={460} height={14} fill="#5a3a22" />{Array.from({ length: 9 }, (_, i) => (r === 1 && i > 4) ? null : <rect key={i} x={-380 + i * 48} y={470 + r * 260 + (i % 3) * 8} width={40} height={90 - (i % 3) * 8} fill={['#7a3a3a', '#3a5a7a', '#c8a050', '#4a6a4a', '#8a6a9a'][(i + r) % 5]} stroke={INK7} strokeWidth={2} />)}</g>)}
    <g transform="translate(-60,820) scale(0.5)"><path d="M-70,-20 L-56,-48 L30,-48 L50,-22 L74,-18 L74,0 L-74,0 Z" fill="#d83a32" stroke={INK7} strokeWidth={6} /><circle cx={-42} cy={2} r={16} fill="#1c1c20" /><circle cx={44} cy={2} r={16} fill="#1c1c20" /></g>
    <PhotoFrame x={-160} y={706} w={70} h={90} kind="kid" frame="#c8a070" />
    {/* warm sofa + lamp + side table */}
    <rect x={-200} y={1200} width={1300} height={200} rx={40} fill="#b8784e" stroke={INK7} strokeWidth={6} />
    <rect x={-240} y={1310} width={1380} height={220} rx={40} fill="#a86a44" stroke={INK7} strokeWidth={6} />
    {[260, 680].map((x) => <path key={x} d={`M${x},1320 L${x},1520`} stroke="#8a5434" strokeWidth={5} />)}
    <rect x={-280} y={1250} width={120} height={290} rx={36} fill="#b8784e" stroke={INK7} strokeWidth={5} /><rect x={1080} y={1250} width={120} height={290} rx={36} fill="#b8784e" stroke={INK7} strokeWidth={5} />
    <path d="M-120,1220 C-120,1160 40,1160 50,1230 C40,1270 -110,1270 -120,1220 Z" fill="#e8b04a" stroke={INK7} strokeWidth={4} /><path d="M860,1220 C860,1160 1020,1160 1030,1230 C1020,1270 870,1270 860,1220 Z" fill="#5a8a7a" stroke={INK7} strokeWidth={4} />
    <g transform="translate(1340,1600)"><rect x={-90} y={-300} width={180} height={300} fill="#7a4a2a" stroke={INK7} strokeWidth={4} /><path d="M-60,-620 L60,-620 L80,-520 L-80,-520 Z" fill="#f4dcae" stroke={INK7} strokeWidth={4} /><path d="M0,-520 L0,-300" stroke="#3a2a1a" strokeWidth={8} /><Glow p="hg" x={0} y={-540} rx={260} ry={220} c="#ffc070" o={0.45} /></g>
    <rect x={-400} y={1540} width={1900} height={1060} fill="#9a6440" /><Tex p="hg" k="wood" x={-400} y={1540} w={1900} h={1060} o={0.6} />
    <ellipse cx={460} cy={1900} rx={760} ry={190} fill="#d8a878" stroke={INK7} strokeWidth={4} /><ellipse cx={460} cy={1900} rx={660} ry={150} fill="none" stroke="#c8885a" strokeWidth={8} />
    {/* low sun: long warm shafts across floor and sofa */}
    <polygon points="160,220 1020,220 1500,2600 -400,2600" fill="#ffe0a0" opacity={0.12} />
    <polygon points="420,240 760,240 1100,2600 300,2600" fill="#fff0c8" opacity={0.1} />
    <rect x={-400} y={-400} width={1900} height={3000} fill="#ff9a40" opacity={0.08} style={{ mixBlendMode: 'multiply' }} />
    <Tex p="hg" k="grainy" x={-400} y={-400} w={1900} h={3000} o={0.2} />
  </g>
);
export const HOME_GOLD = registerStatic('ep11_home_gold_v1', { b: B, blur: 14, C: HomeGold });

// ---------------------------------------------------------------- THERAPY ROOM (calm, neutral-warm daylight): two armchairs, rug, plants, tissues
const Therapy: React.FC = () => (
  <g>
    <MatDefs p="th" />
    <rect x={-400} y={-400} width={1900} height={3000} fill="#d8ccb8" />
    <Tex p="th" k="concrete" x={-400} y={-400} w={1900} h={1900} o={0.18} />
    <linearGradient id="thsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8e0c8" /><stop offset="1" stopColor="#f8f0dc" /></linearGradient>
    <rect x={300} y={260} width={520} height={760} fill="url(#thsky)" stroke="#6a5a48" strokeWidth={10} />
    <path d="M300,760 C420,720 560,760 680,730 C740,716 790,724 820,720 L820,1020 L300,1020 Z" fill="#a8b890" opacity={0.6} />
    <rect x={552} y={260} width={14} height={760} fill="#6a5a48" />
    <path d="M260,240 C300,500 270,780 300,1050 L380,1050 C350,780 380,500 340,240 Z" fill="#f4ecdc" opacity={0.85} /><path d="M860,240 C820,500 850,780 820,1050 L740,1050 C770,780 740,500 780,240 Z" fill="#f4ecdc" opacity={0.85} />
    <Plant x={200} y={1600} s={1.4} pot="#c8b8a0" leaf={['#4a7a4a', '#6a9a5a']} />
    <rect x={960} y={360} width={420} height={1240} fill="#a88a68" stroke={INK7} strokeWidth={5} />
    {[0, 1, 2, 3].map((r) => <g key={r}><rect x={960} y={620 + r * 240} width={420} height={14} fill="#7a5e44" />{Array.from({ length: 8 }, (_, i) => <rect key={i} x={980 + i * 46} y={530 + r * 240 + (i % 3) * 8} width={38} height={90 - (i % 3) * 8} fill={['#8a6a5a', '#6a7a8a', '#c8b080', '#7a8a6a', '#a88a9a'][(i + r) % 5]} stroke={INK7} strokeWidth={2} />)}</g>)}
    <PhotoFrame x={-260} y={420} w={300} h={220} kind="beach" frame="#c8b090" />
    <rect x={-400} y={1600} width={1900} height={1000} fill="#a88a6a" /><Tex p="th" k="wood" x={-400} y={1600} w={1900} h={1000} o={0.5} />
    <ellipse cx={540} cy={1900} rx={760} ry={200} fill="#c8a888" stroke={INK7} strokeWidth={4} /><ellipse cx={540} cy={1900} rx={660} ry={160} fill="none" stroke="#e8d8c0" strokeWidth={8} />
    <g transform="translate(540,1760)"><rect x={-90} y={-160} width={180} height={20} fill="#7a5e44" stroke={INK7} strokeWidth={4} /><path d="M-70,-140 L-70,0 M70,-140 L70,0" stroke="#5a4434" strokeWidth={10} /><rect x={-40} y={-210} width={80} height={50} rx={6} fill="#f4f4f0" stroke={INK7} strokeWidth={3} /><path d="M-10,-210 C-20,-250 20,-250 10,-210" fill="#ffffff" stroke={INK7} strokeWidth={2} /><g transform="translate(60,-160)"><path d="M-14,0 L-10,-40 L10,-40 L14,0 Z" fill="#e8e0d0" stroke={INK7} strokeWidth={2} /></g></g>
    <polygon points="300,260 820,260 1300,2600 -200,2600" fill="#fff4dc" opacity={0.1} />
    <Glow p="th" x={560} y={640} rx={420} ry={420} c="#fff0d0" o={0.25} />
    <rect x={-400} y={-400} width={1900} height={3000} fill="#ffb060" opacity={0.05} style={{ mixBlendMode: 'multiply' }} />
    <Tex p="th" k="grainy" x={-400} y={-400} w={1900} h={3000} o={0.18} />
  </g>
);
export const THERAPY = registerStatic('ep11_therapy_v1', { b: B, blur: 14, C: Therapy });
