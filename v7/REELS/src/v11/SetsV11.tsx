// SHADO CLIPS V11 — Ep10 (psychology): intimate everyday spaces, baked. The SAME kitchen exists in two moods (blue-grey
// evening → warm amber golden hour) so the colour arc of the episode is carried by light, not by changing location.
import React from 'react';
import { INK7 } from '../v7/GeometryV7';
import { LeafClump } from '../v8/NatureV8';
import { Glow, MatDefs, rr, Tex } from '../v9/KitV9';
import { registerStatic } from '../v9/StaticV9';

const B: [number, number, number, number] = [-400, -400, 1900, 3000];
const Plant: React.FC<{ x: number; y: number; s?: number; pot?: string }> = ({ x, y, s = 1, pot = '#c87a4a' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><path d="M-40,-80 L40,-80 L32,0 L-32,0 Z" fill={pot} stroke={INK7} strokeWidth={4} />{Array.from({ length: 9 }, (_, i) => { const a = -160 + i * 18; return <path key={i} d={`M0,-80 Q${Math.cos((a * Math.PI) / 180) * 50},${-80 + Math.sin((a * Math.PI) / 180) * 110} ${Math.cos((a * Math.PI) / 180) * 100},${-80 + Math.sin((a * Math.PI) / 180) * 160}`} stroke={i % 2 ? '#3a6a3a' : '#5a8a4a'} strokeWidth={14} fill="none" strokeLinecap="round" />; })}</g>
);

// ---------------------------------------------------------------- KITCHEN–DINING (two moods)
type Mood = 'evening' | 'golden';
const Kitchen: React.FC<{ mood: Mood }> = ({ mood }) => {
  const ev = mood === 'evening';
  const wall = ev ? '#7a8696' : '#e8c89a', wallSh = ev ? '#5e6a7a' : '#c8a070', cab = ev ? '#9aa6b4' : '#f0dcb8', cabSh = ev ? '#7a8696' : '#d4b890', wood = ev ? '#6a5e58' : '#a8744a';
  return (
    <g>
      <MatDefs p={`kt${mood}`} />
      <rect x={-400} y={-400} width={1900} height={3000} fill={wall} />
      <Tex p={`kt${mood}`} k="concrete" x={-400} y={-400} w={1900} h={1900} o={0.25} />
      {/* window over the sink: evening blue / low sun */}
      <linearGradient id={`kts${mood}`} x1="0" y1="0" x2="0" y2="1">{ev ? <><stop offset="0" stopColor="#2a3a5a" /><stop offset="1" stopColor="#7a8aa8" /></> : <><stop offset="0" stopColor="#f0a868" /><stop offset="1" stopColor="#ffe0a8" /></>}</linearGradient>
      <rect x={260} y={340} width={560} height={480} fill={`url(#kts${mood})`} stroke={INK7} strokeWidth={6} />
      <path d="M260,700 C380,640 520,680 640,620 C720,590 780,610 820,600 L820,820 L260,820 Z" fill={ev ? '#3a4a66' : '#c8885a'} opacity={0.7} />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={290 + i * 58} y={660 + (i % 3) * 30} width={34} height={160 - (i % 3) * 30} fill={ev ? '#2a3448' : '#a8704a'} opacity={0.8} />)}
      {ev ? Array.from({ length: 14 }, (_, i) => <rect key={`w${i}`} x={300 + rr(i) * 480} y={690 + rr(i + 3) * 110} width={6} height={8} fill="#ffd890" />) : <circle cx={700} cy={560} r={46} fill="#fff0c0" opacity={0.9} />}
      <rect x={530} y={340} width={20} height={480} fill="#f4f0e8" /><rect x={260} y={570} width={560} height={16} fill="#f4f0e8" />
      <rect x={250} y={820} width={580} height={26} fill="#f4f0e8" stroke={INK7} strokeWidth={4} />
      {[[300, 820, 0.55], [720, 820, 0.5]].map(([x, y, sc], i) => <Plant key={i} x={x} y={y} s={sc} pot={i ? '#5a7a9a' : '#c87a4a'} />)}
      {/* upper cabinets, open shelf with jars, wall clock, tiles */}
      <rect x={-400} y={200} width={600} height={420} fill={cab} stroke={INK7} strokeWidth={5} />{[0, 1, 2].map((k) => <g key={k}><rect x={-380 + k * 196} y={220} width={180} height={380} fill={cabSh} stroke={INK7} strokeWidth={3} /><rect x={-300 + k * 196} y={540} width={30} height={10} rx={4} fill="#8a8a84" /></g>)}
      <rect x={880} y={420} width={620} height={18} fill={wood} stroke={INK7} strokeWidth={4} />
      {Array.from({ length: 8 }, (_, i) => <g key={i}><rect x={900 + i * 72} y={340 + (i % 2) * 20} width={52} height={80 - (i % 2) * 20} rx={10} fill={['#f4ece0', '#c8a888', '#a8c0b8', '#e8d0a0'][i % 4]} stroke={INK7} strokeWidth={3} opacity={0.95} /><rect x={904 + i * 72} y={330 + (i % 2) * 20} width={44} height={14} rx={4} fill="#5a4a3a" /></g>)}
      <g transform="translate(1100,260)"><circle r={56} fill="#f8f4ec" stroke={INK7} strokeWidth={5} /><path d="M0,0 L0,-36 M0,0 L24,10" stroke={INK7} strokeWidth={5} strokeLinecap="round" /></g>
      {Array.from({ length: 22 }, (_, c) => Array.from({ length: 4 }, (_, r) => <rect key={`${c}${r}`} x={-400 + c * 90} y={850 + r * 60} width={86} height={56} fill={ev ? '#a8b4c0' : '#f4e4c8'} stroke={ev ? '#8a96a4' : '#d8c4a0'} strokeWidth={3} />))}
      {/* counter run: worktop, sink, kettle, dish rack, cutting board with fruit, fridge with notes */}
      <rect x={-400} y={1090} width={1900} height={40} fill={ev ? '#5a5e66' : '#8a6a4a'} stroke={INK7} strokeWidth={5} />
      <rect x={-400} y={1130} width={1900} height={500} fill={cab} stroke={INK7} strokeWidth={5} />
      {Array.from({ length: 9 }, (_, k) => <g key={k}><rect x={-380 + k * 210} y={1150} width={190} height={460} fill={cabSh} stroke={INK7} strokeWidth={3} /><rect x={-300 + k * 210} y={1180} width={34} height={10} rx={4} fill="#8a8a84" /></g>)}
      <g transform="translate(140,1090)"><path d="M-40,0 L-34,-90 C-34,-120 34,-120 34,-90 L40,0 Z" fill={ev ? '#c8ccd4' : '#e8a04a'} stroke={INK7} strokeWidth={4} /><path d="M34,-80 C60,-80 64,-40 40,-30" fill="none" stroke={INK7} strokeWidth={6} /></g>
      <g transform="translate(880,1090)"><rect x={-110} y={-70} width={220} height={70} fill="none" stroke="#8a8e96" strokeWidth={6} />{Array.from({ length: 5 }, (_, k) => <ellipse key={k} cx={-80 + k * 40} cy={-60} rx={8} ry={56} fill={['#f4f4f0', '#c8d8e8', '#f4e0c8'][k % 3]} stroke={INK7} strokeWidth={2.5} />)}</g>
      <g transform="translate(1180,1090)"><rect x={-90} y={-14} width={180} height={14} fill="#c89a6a" stroke={INK7} strokeWidth={3} />{[[-40, '#e84a3a'], [0, '#f2c020'], [40, '#7ab04a']].map(([x, c], k) => <circle key={k} cx={Number(x)} cy={-34} r={20} fill={String(c)} stroke={INK7} strokeWidth={2.5} />)}</g>
      <g transform="translate(-260,640)"><rect x={-130} y={0} width={260} height={990} rx={14} fill={ev ? '#b8c0ca' : '#f4ece0'} stroke={INK7} strokeWidth={5} /><path d="M-130,360 L130,360" stroke={INK7} strokeWidth={4} />{[[-70, 120, '#f2c020'], [20, 160, '#8ac0e8'], [-40, 470, '#f4a0b0'], [50, 520, '#ffffff']].map(([x, y, c], k) => <rect key={k} x={Number(x)} y={Number(y)} width={56} height={46} fill={String(c)} transform={`rotate(${(k % 2 ? 1 : -1) * 6},${x},${y})`} />)}</g>
      {/* pendant lamp over the table */}
      <path d="M540,-400 L540,560" stroke="#2a2a2e" strokeWidth={4} />
      <path d="M440,620 Q540,520 640,620 Z" fill={ev ? '#3a3e48' : '#2a2420'} stroke={INK7} strokeWidth={5} />
      <ellipse cx={540} cy={620} rx={100} ry={14} fill={ev ? '#c8d0e0' : '#ffd890'} />
      <Glow p={`kt${mood}`} x={540} y={760} rx={420} ry={300} c={ev ? '#9aaac8' : '#ffc070'} o={ev ? 0.18 : 0.45} />
      {!ev ? <polygon points="260,820 820,820 1500,1700 1500,2600 -400,2600" fill="#ffd8a0" opacity={0.12} /> : null}
      <rect x={-400} y={1630} width={1900} height={1000} fill={ev ? '#4a4e58' : '#8a5e3e'} /><Tex p={`kt${mood}`} k="wood" x={-400} y={1630} w={1900} h={1000} o={0.6} />
      <rect x={-400} y={-400} width={1900} height={3000} fill={ev ? '#1a2a44' : '#ff9a40'} opacity={ev ? 0.18 : 0.06} style={{ mixBlendMode: 'multiply' }} />
      <Tex p={`kt${mood}`} k="grainy" x={-400} y={-400} w={1900} h={3000} o={0.2} />
    </g>
  );
};
export const KITCHEN_EVE = registerStatic('ep10_kitchen_eve_v1', { b: B, blur: 14, C: () => <Kitchen mood="evening" /> });
export const KITCHEN_GOLD = registerStatic('ep10_kitchen_gold_v1', { b: B, blur: 14, C: () => <Kitchen mood="golden" /> });

// ---------------------------------------------------------------- BEDROOM AT NIGHT (rain on the window, city glow, desk, bed)
const Bedroom: React.FC = () => (
  <g>
    <MatDefs p="bd" />
    <rect x={-400} y={-400} width={1900} height={3000} fill="#2a3448" />
    <Tex p="bd" k="concrete" x={-400} y={-400} w={1900} h={2000} o={0.3} />
    {/* window with rain and the blue city at night */}
    <linearGradient id="bdsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c1428" /><stop offset="1" stopColor="#2a3a5e" /></linearGradient>
    <rect x={-160} y={240} width={640} height={820} fill="url(#bdsky)" stroke="#1a2232" strokeWidth={14} />
    {Array.from({ length: 10 }, (_, i) => <rect key={i} x={-150 + i * 62} y={720 + (i % 4) * 50} width={48} height={340 - (i % 4) * 50} fill="#141c2c" />)}
    {Array.from({ length: 40 }, (_, i) => <rect key={`l${i}`} x={-140 + rr(i) * 600} y={760 + rr(i + 3) * 280} width={6} height={8} fill={rr(i + 1) < 0.7 ? '#ffd890' : '#9ac8ff'} opacity={0.8} />)}
    {Array.from({ length: 30 }, (_, i) => <path key={`r${i}`} d={`M${-140 + rr(i * 3) * 600},${260 + rr(i * 5) * 760} q${-4 + rr(i) * 8},${20 + rr(i + 1) * 20} ${-2},${40 + rr(i + 2) * 40}`} stroke="#c8dcf0" strokeWidth={2.5} fill="none" opacity={0.5} />)}
    <rect x={150} y={240} width={16} height={820} fill="#1a2232" /><rect x={-160} y={640} width={640} height={14} fill="#1a2232" />
    <path d="M-200,220 C-170,500 -190,800 -170,1100 L-260,1100 C-270,800 -250,500 -260,220 Z" fill="#3a4a6a" /><path d="M520,220 C500,500 520,800 500,1100 L600,1100 C610,800 590,500 600,220 Z" fill="#3a4a6a" />
    {/* moonlight / streetlight spill through the window onto the floor and bed */}
    <polygon points="-160,1060 480,1060 1300,2400 200,2400" fill="#8ab0e8" opacity={0.12} />
    {/* wall: posters, string lights (off), shelf with books and a small plant */}
    <rect x={700} y={300} width={220} height={300} fill="#3a4a5e" stroke="#141820" strokeWidth={6} /><circle cx={810} cy={420} r={70} fill="#5a6a8a" /><rect x={730} y={520} width={160} height={14} fill="#8a9ab0" />
    <rect x={980} y={360} width={180} height={240} fill="#4a3a52" stroke="#141820" strokeWidth={6} /><path d="M1000,560 L1070,420 L1140,560 Z" fill="#7a6a8a" />
    <path d="M640,240 Q900,300 1200,230" stroke="#1a1e28" strokeWidth={3} fill="none" />{Array.from({ length: 9 }, (_, i) => <circle key={i} cx={680 + i * 60} cy={252 + Math.sin(i * 0.9) * 12 + (i > 4 ? -10 : 10)} r={7} fill="#5a5e6a" />)}
    <rect x={680} y={760} width={520} height={18} fill="#4a3a30" stroke={INK7} strokeWidth={3} />
    {Array.from({ length: 11 }, (_, i) => <rect key={`b${i}`} x={700 + i * 30} y={680 + (i % 3) * 8} width={24} height={80 - (i % 3) * 8} fill={['#6a3a3a', '#3a5a7a', '#8a7a4a', '#3a5a4a', '#5a4a6a'][i % 5]} stroke={INK7} strokeWidth={2} />)}
    <Plant x={1100} y={760} s={0.5} pot="#7a8a9a" />
    {/* desk with laptop (closed), lamp (dim), mug, headphones; chair with a jacket */}
    <rect x={620} y={1240} width={760} height={30} fill="#5a4a3e" stroke={INK7} strokeWidth={5} /><path d="M650,1270 L650,1700 M1350,1270 L1350,1700" stroke="#3a302a" strokeWidth={16} />
    <g transform="translate(860,1240)"><rect x={-130} y={-20} width={260} height={20} rx={4} fill="#5a5e66" stroke={INK7} strokeWidth={3} /></g>
    <g transform="translate(1200,1240)"><path d="M-30,0 L30,0 L20,-20 L-20,-20 Z" fill="#2a2c30" /><path d="M0,-20 L-20,-160 L50,-200" stroke="#2a2c30" strokeWidth={8} fill="none" /><path d="M40,-220 L110,-180 L80,-160 Z" fill="#3a3e48" stroke={INK7} strokeWidth={3} /><ellipse cx={80} cy={-150} rx={60} ry={40} fill="#ffd890" opacity={0.18} /></g>
    <g transform="translate(1040,1240)"><path d="M-22,0 L-18,-50 L18,-50 L22,0 Z" fill="#c8c0b0" stroke={INK7} strokeWidth={3} /></g>
    <g transform="translate(720,1240)"><path d="M-40,-6 C-40,-50 40,-50 40,-6" fill="none" stroke="#1c1c20" strokeWidth={10} /><ellipse cx={-40} cy={-6} rx={12} ry={16} fill="#1c1c20" /><ellipse cx={40} cy={-6} rx={12} ry={16} fill="#1c1c20" /></g>
    <g transform="translate(1100,1700)"><rect x={-120} y={-260} width={240} height={30} fill="#3a3e48" stroke={INK7} strokeWidth={4} /><rect x={-110} y={-500} width={220} height={240} rx={20} fill="#3a3e48" stroke={INK7} strokeWidth={4} /><path d="M-100,-480 C-60,-380 -80,-300 -50,-240 L60,-240 C80,-320 60,-420 90,-470 Z" fill="#7a3a3a" stroke={INK7} strokeWidth={3} /></g>
    {/* bed: frame, mattress, rumpled duvet, pillows, phone on the sheet */}
    <rect x={-400} y={1460} width={1060} height={80} fill="#4a3a30" stroke={INK7} strokeWidth={5} />
    <path d="M-400,1380 L640,1380 L660,1470 L-400,1470 Z" fill="#c8ccd8" stroke={INK7} strokeWidth={4} />
    <path d="M-400,1330 C-100,1290 200,1340 420,1310 C520,1300 600,1330 640,1360 L660,1470 L-400,1470 Z" fill="#5a6a8a" stroke={INK7} strokeWidth={5} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-360 + i * 160},1330 q40,40 20,120`} stroke="#3e4a66" strokeWidth={5} fill="none" opacity={0.7} />)}
    <rect x={-400} y={1150} width={60} height={320} fill="#4a3a30" stroke={INK7} strokeWidth={4} />
    <path d="M-330,1290 C-330,1240 -150,1230 -120,1280 C-110,1310 -320,1320 -330,1290 Z" fill="#e8ecf4" stroke={INK7} strokeWidth={4} />
    <rect x={-400} y={1540} width={1900} height={1060} fill="#3a3632" /><Tex p="bd" k="wood" x={-400} y={1540} w={1900} h={1060} o={0.55} />
    <path d="M-300,1900 C0,1860 400,1880 700,1900 L760,2100 L-360,2100 Z" fill="#4a4a5a" opacity={0.85} />
    <rect x={-400} y={-400} width={1900} height={3000} fill="#0a1430" opacity={0.25} style={{ mixBlendMode: 'multiply' }} />
    <Tex p="bd" k="grainy" x={-400} y={-400} w={1900} h={3000} o={0.25} />
  </g>
);
export const BEDROOM = registerStatic('ep10_bedroom_v1', { b: B, blur: 14, C: Bedroom });

// ---------------------------------------------------------------- CAFÉ (warm meeting place): brick, pendant bulbs, counter, chalkboard
const Cafe: React.FC = () => (
  <g>
    <MatDefs p="cf" />
    <rect x={-400} y={-400} width={1900} height={3000} fill="#7a4a36" />
    {Array.from({ length: 50 }, (_, r) => Array.from({ length: 16 }, (_, c) => <rect key={`${r}${c}`} x={-400 + c * 124 + (r % 2) * 62} y={-400 + r * 40} width={120} height={36} fill={['#8a5440', '#7a4a36', '#94604a'][(r + c) % 3]} />))}
    <Tex p="cf" k="concrete" x={-400} y={-400} w={1900} h={2000} o={0.4} />
    <rect x={160} y={300} width={460} height={340} fill="#1c2420" stroke="#4a3426" strokeWidth={16} />
    {[0, 1, 2, 3, 4, 5].map((r) => <path key={r} d={`M200,${360 + r * 44} C260,${350 + r * 44} 340,${372 + r * 44} ${380 + (r % 3) * 60},${360 + r * 44}`} stroke="#e8e4d8" strokeWidth={4} fill="none" opacity={0.75} />)}
    <path d="M440,360 C470,340 520,360 540,400 C560,440 520,470 480,460" stroke="#f2c020" strokeWidth={4} fill="none" opacity={0.8} />
    {/* shelves with cups and jars, espresso machine on the counter */}
    {[740, 900].map((y, s) => <g key={s}><rect x={700} y={y} width={720} height={16} fill="#4a3426" stroke={INK7} strokeWidth={3} />{Array.from({ length: 10 }, (_, i) => <g key={i}><path d={`M${720 + i * 68},${y} l6,-50 l40,0 l6,50 Z`} fill={['#f4f0e8', '#e8a060', '#5a7a8a', '#f4e0c0'][(i + s) % 4]} stroke={INK7} strokeWidth={2.5} /></g>)}</g>)}
    <rect x={-400} y={1150} width={1900} height={40} fill="#3a2a20" stroke={INK7} strokeWidth={5} /><rect x={-400} y={1190} width={1900} height={460} fill="#5a3e2e" stroke={INK7} strokeWidth={5} />
    <Tex p="cf" k="wood" x={-400} y={1190} w={1900} h={460} o={0.6} />
    <g transform="translate(1000,1150)"><rect x={-170} y={-230} width={340} height={230} rx={18} fill="#c8ccd4" stroke={INK7} strokeWidth={5} /><rect x={-150} y={-210} width={300} height={70} fill="#3a3e48" /><circle cx={-80} cy={-176} r={18} fill="#e8e8e4" /><circle cx={0} cy={-176} r={18} fill="#e8e8e4" /><path d="M-60,-140 L-60,-90 M40,-140 L40,-90" stroke="#3a3e48" strokeWidth={14} /><rect x={-80} y={-80} width={40} height={50} fill="#f4f0e8" stroke={INK7} strokeWidth={2} /></g>
    <Plant x={-280} y={1150} s={0.8} pot="#e8d0a0" />
    {/* pendant bulbs with warm halos */}
    {[[120, 700], [420, 760], [760, 680], [1080, 740]].map(([x, y], i) => <g key={i}><path d={`M${x},-400 L${x},${y - 30}`} stroke="#1c1c1c" strokeWidth={3} /><path d={`M${x - 26},${y - 30} L${x + 26},${y - 30} L${x + 18},${y - 6} L${x - 18},${y - 6} Z`} fill="#2a2420" /><circle cx={x} cy={y + 14} r={22} fill="#fff0c0" /><Glow p="cf" x={x} y={y + 40} rx={220} ry={180} c="#ffc070" o={0.45} /></g>)}
    <rect x={-400} y={1650} width={1900} height={950} fill="#6a4a36" /><Tex p="cf" k="wood" x={-400} y={1650} w={1900} h={950} o={0.7} />
    <rect x={-400} y={-400} width={1900} height={3000} fill="#ff9a40" opacity={0.08} style={{ mixBlendMode: 'multiply' }} />
    <Tex p="cf" k="grainy" x={-400} y={-400} w={1900} h={3000} o={0.22} />
  </g>
);
export const CAFE = registerStatic('ep10_cafe_v1', { b: B, blur: 14, C: Cafe });
void LeafClump;

// ---------------------------------------------------------------- LIVING ROOM AT NIGHT (distance scene): long sofa, TV glow, lamp, blinds
const Living: React.FC = () => (
  <g>
    <MatDefs p="lv" />
    <rect x={-400} y={-400} width={1900} height={3000} fill="#3a4258" />
    <Tex p="lv" k="concrete" x={-400} y={-400} w={1900} h={2000} o={0.25} />
    <rect x={-300} y={300} width={460} height={620} fill="#141c30" stroke="#1c2232" strokeWidth={12} />{Array.from({ length: 15 }, (_, i) => <rect key={i} x={-300} y={310 + i * 40} width={460} height={16} fill="#6a7aa0" opacity={0.4} />)}
    <rect x={620} y={360} width={260} height={180} fill="#2a3040" stroke={INK7} strokeWidth={5} /><rect x={640} y={380} width={220} height={140} fill="#4a5a7a" /><rect x={940} y={330} width={200} height={260} fill="#2a3040" stroke={INK7} strokeWidth={5} /><rect x={960} y={350} width={160} height={220} fill="#6a5a7a" />
    <rect x={1180} y={500} width={320} height={700} fill="#4a3a30" stroke={INK7} strokeWidth={4} />{[0, 1, 2, 3].map((r) => <g key={r}><rect x={1180} y={560 + r * 160} width={320} height={12} fill="#3a2a20" />{Array.from({ length: 8 }, (_, i) => <rect key={i} x={1200 + i * 34} y={490 + r * 160} width={26} height={70} fill={['#6a3a3a', '#3a5a7a', '#8a7a4a', '#4a6a4a'][(i + r) % 4]} stroke={INK7} strokeWidth={2} />)}</g>)}
    {/* long sofa — the distance between the two sitters is the shot */}
    <rect x={-300} y={1180} width={1500} height={220} rx={40} fill="#5a5466" stroke={INK7} strokeWidth={6} />
    <rect x={-340} y={1300} width={1580} height={230} rx={40} fill="#4e485a" stroke={INK7} strokeWidth={6} />
    {[100, 500, 900].map((x) => <path key={x} d={`M${x},1310 L${x},1520`} stroke="#3a3446" strokeWidth={5} />)}
    <rect x={-380} y={1240} width={120} height={300} rx={36} fill="#5a5466" stroke={INK7} strokeWidth={5} /><rect x={1180} y={1240} width={120} height={300} rx={36} fill="#5a5466" stroke={INK7} strokeWidth={5} />
    <path d="M-200,1200 C-200,1150 -60,1150 -50,1210 C-60,1250 -190,1250 -200,1200 Z" fill="#8a7a9a" stroke={INK7} strokeWidth={4} />
    <g transform="translate(1340,1240)"><path d="M-60,-300 L60,-300 L40,-200 L-40,-200 Z" fill="#e8d8b8" stroke={INK7} strokeWidth={4} /><path d="M0,-200 L0,0" stroke="#2a2a2e" strokeWidth={8} /><Glow p="lv" x={0} y={-220} rx={240} ry={200} c="#ffc070" o={0.3} /></g>
    <rect x={-400} y={1540} width={1900} height={1060} fill="#3a3430" /><Tex p="lv" k="wood" x={-400} y={1540} w={1900} h={1060} o={0.6} />
    <ellipse cx={450} cy={1900} rx={800} ry={180} fill="#6a5a6a" opacity={0.6} />
    <g transform="translate(450,1800)"><rect x={-300} y={-20} width={600} height={24} fill="#5a4a3e" stroke={INK7} strokeWidth={4} /><path d="M-280,4 L-280,120 M280,4 L280,120" stroke="#3a302a" strokeWidth={12} /><rect x={-120} y={-34} width={90} height={14} rx={6} fill="#1c1c20" /><g transform="translate(140,-20)"><path d="M-26,0 L-22,-56 L22,-56 L26,0 Z" fill="#c8c0b0" stroke={INK7} strokeWidth={3} /></g></g>
    <polygon points="450,2600 -400,2600 -400,1600 300,1500" fill="#8ab0e8" opacity={0.1} />
    <rect x={-400} y={-400} width={1900} height={3000} fill="#101a34" opacity={0.25} style={{ mixBlendMode: 'multiply' }} />
    <Tex p="lv" k="grainy" x={-400} y={-400} w={1900} h={3000} o={0.22} />
  </g>
);
export const LIVING = registerStatic('ep10_living_v1', { b: B, blur: 14, C: Living });

// ---------------------------------------------------------------- STREET AT NIGHT (walk home): wet pavement, shop windows, streetlights
const StreetNight: React.FC = () => (
  <g>
    <MatDefs p="sn" />
    <linearGradient id="snsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#080c1c" /><stop offset="1" stopColor="#24304e" /></linearGradient>
    <rect x={-400} y={-400} width={1900} height={3000} fill="url(#snsky)" />
    {[-400, 0, 420, 860, 1200].map((x, i) => <g key={i}><rect x={x} y={500 - (i % 2) * 200} width={[380, 400, 420, 320, 300][i]} height={1100 + (i % 2) * 200} fill={['#2a2e3c', '#323646', '#282c38', '#30343e', '#2a2e3a'][i]} stroke={INK7} strokeWidth={4} />
      {Array.from({ length: 6 }, (_, r) => Array.from({ length: 4 }, (_, c) => <rect key={`${r}${c}`} x={x + 30 + c * 90} y={560 - (i % 2) * 200 + r * 130} width={50} height={70} fill={rr(i * 31 + r * 7 + c) < 0.35 ? '#ffd890' : '#1a1e28'} opacity={0.9} />))}
      <rect x={x + 20} y={1300} width={[380, 400, 420, 320, 300][i] - 40} height={300} fill={['#ffcf8a', '#9ad0e8', '#ffb070', '#c8a0e8', '#ffd890'][i]} opacity={0.55} stroke={INK7} strokeWidth={4} /></g>)}
    <rect x={-400} y={1600} width={1900} height={1000} fill="#1c2030" /><Tex p="sn" k="concrete" x={-400} y={1600} w={1900} h={1000} o={0.6} />
    {[[-100, '#ffcf8a'], [300, '#9ad0e8'], [700, '#ffb070'], [1050, '#c8a0e8']].map(([x, c], i) => <ellipse key={i} cx={Number(x)} cy={1800 + (i % 2) * 120} rx={200} ry={60} fill={String(c)} opacity={0.18} />)}
    {[[60, 1640], [960, 1640]].map(([x, y], i) => <g key={i}><path d={`M${x},${y} L${x},${y - 900}`} stroke="#14161c" strokeWidth={14} /><path d={`M${x},${y - 900} q60,-20 100,10`} stroke="#14161c" strokeWidth={10} fill="none" /><ellipse cx={x + 100} cy={y - 880} rx={30} ry={14} fill="#ffe8b0" /><Glow p="sn" x={x + 100} y={y - 860} rx={160} ry={120} c="#ffe0a0" o={0.4} /><polygon points={`${x + 100},${y - 870} ${x - 100},${y + 10} ${x + 300},${y + 10}`} fill="#ffe0a0" opacity={0.08} /></g>)}
    <path d="M-400,2000 L1500,2000" stroke="#3a3e4a" strokeWidth={6} />
    <Tex p="sn" k="grainy" x={-400} y={-400} w={1900} h={3000} o={0.25} />
  </g>
);
export const STREET_NIGHT = registerStatic('ep10_street_night_v1', { b: B, blur: 12, C: StreetNight });
