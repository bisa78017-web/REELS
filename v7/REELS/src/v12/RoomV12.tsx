// SHADO CLIPS V12 — Ep12: ONE bedroom that tells the whole story. The structure is baked once (neutral light, empty window);
// everything that evolves is drawn live and cheaply on top: the sky and the city in the window by time of day, the sun shaft
// travelling across floor and wall, the global grade, the curtains, the clock, the lamp and the progressive mess.
// Reusable for any "room as a character" episode: <Daylight tod curtain/> + <RoomClock hour/> + <Mess level/>.
import React from 'react';
import { INK7 } from '../v7/GeometryV7';
import { MatDefs, rr, Tex } from '../v9/KitV9';
import { registerStatic } from '../v9/StaticV9';

const B: [number, number, number, number] = [-400, -400, 1900, 3000];
export const WIN = { x0: 20, x1: 560, y0: 300, y1: 1100 };              // window opening
export const BED = { x0: -260, x1: 700, top: 1470 };                     // mattress top (head end at the left)
export const DOOR = { x0: 1160, x1: 1480, y0: 560, y1: 1560 };
export const FLOOR = 1560;

const Room: React.FC = () => (
  <g>
    <MatDefs p="r12" />
    <rect x={-400} y={-400} width={1900} height={3000} fill="#c8c0b4" />
    <Tex p="r12" k="concrete" x={-400} y={-400} w={1900} h={2000} o={0.2} />
    {/* window frame (opening left neutral: the sky is painted live) */}
    <rect x={WIN.x0} y={WIN.y0} width={WIN.x1 - WIN.x0} height={WIN.y1 - WIN.y0} fill="#9aa4b0" />
    <rect x={WIN.x0 - 22} y={WIN.y1} width={WIN.x1 - WIN.x0 + 44} height={30} fill="#efe8dc" stroke={INK7} strokeWidth={4} />
    <rect x={-60} y={262} width={700} height={14} rx={7} fill="#4a4a50" />
    {/* shelf: books, a plant, a small speaker, a framed photo of friends */}
    <rect x={640} y={600} width={420} height={16} fill="#7a5a40" stroke={INK7} strokeWidth={3} />
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={660 + i * 30} y={510 + (i % 3) * 8} width={24} height={90 - (i % 3) * 8} fill={['#6a3a3a', '#3a5a7a', '#c8a050', '#4a6a4a', '#8a6a9a'][i % 5]} stroke={INK7} strokeWidth={2} />)}
    <g transform="translate(910,600)"><path d="M-26,0 L-22,-40 L22,-40 L26,0 Z" fill="#e8e0d0" stroke={INK7} strokeWidth={3} />{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M0,-40 q${-30 + i * 10},-40 ${-36 + i * 12},-70`} stroke={i % 2 ? '#4a7a4a' : '#6a9a5a'} strokeWidth={8} fill="none" strokeLinecap="round" />)}</g>
    <g transform="translate(1010,600)"><rect x={-34} y={-70} width={68} height={70} fill="#e8e0d0" stroke="#6a4a30" strokeWidth={6} />{[-14, 0, 14].map((x) => <circle key={x} cx={x} cy={-38} r={7} fill="#7a5a4a" />)}</g>
    {/* poster */}
    <rect x={1000} y={240} width={150} height={220} fill="#3a4a6a" stroke={INK7} strokeWidth={4} /><circle cx={1075} cy={320} r={40} fill="#e8b04a" opacity={0.8} /><path d="M1010,440 L1060,380 L1100,420 L1140,370 L1140,450 L1010,450 Z" fill="#2a3a52" />
    {/* clock face (hands live) */}
    <circle cx={800} cy={380} r={64} fill="#f4f0e8" stroke={INK7} strokeWidth={6} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={798} y={326} width={4} height={i % 3 ? 8 : 14} fill={INK7} transform={`rotate(${i * 30},800,380)`} />)}
    {/* desk with a to-do list, laptop (closed), lamp, mug; chair */}
    <rect x={620} y={1200} width={500} height={26} fill="#8a6a4a" stroke={INK7} strokeWidth={4} /><path d="M640,1226 L640,1560 M1100,1226 L1100,1560" stroke="#5a4430" strokeWidth={14} />
    <rect x={660} y={1226} width={150} height={180} fill="#7a5a3e" stroke={INK7} strokeWidth={3} /><circle cx={735} cy={1300} r={6} fill="#c8a070" />
    <g transform="translate(900,1200)"><rect x={-110} y={-16} width={220} height={16} rx={4} fill="#6a6e76" stroke={INK7} strokeWidth={3} /></g>
    <g transform="translate(1060,1200)"><path d="M-24,0 L24,0 L16,-14 L-16,-14 Z" fill="#2a2c30" /><path d="M0,-14 L-14,-140 L40,-170" stroke="#2a2c30" strokeWidth={7} fill="none" /><path d="M30,-186 L90,-150 L64,-134 Z" fill="#3a3e48" stroke={INK7} strokeWidth={3} /></g>
    {/* the door (right): closed, warm wood, handle; light gap at the floor (painted live when it opens) */}
    <rect x={DOOR.x0 - 24} y={DOOR.y0 - 24} width={DOOR.x1 - DOOR.x0 + 48} height={DOOR.y1 - DOOR.y0 + 24} fill="#efe8dc" stroke={INK7} strokeWidth={4} />
    <rect x={DOOR.x0} y={DOOR.y0} width={DOOR.x1 - DOOR.x0} height={DOOR.y1 - DOOR.y0} fill="#9a7a5a" stroke={INK7} strokeWidth={5} />
    <rect x={DOOR.x0 + 40} y={DOOR.y0 + 50} width={DOOR.x1 - DOOR.x0 - 80} height={380} fill="none" stroke="#7a5a3e" strokeWidth={8} /><rect x={DOOR.x0 + 40} y={DOOR.y0 + 500} width={DOOR.x1 - DOOR.x0 - 80} height={400} fill="none" stroke="#7a5a3e" strokeWidth={8} />
    <circle cx={DOOR.x0 + 40} cy={1100} r={16} fill="#c8b080" stroke={INK7} strokeWidth={3} />
    {/* coat hook with a jacket next to the door */}
    <g transform="translate(1080,760)"><circle r={8} fill="#5a4a3a" /><path d="M-50,10 C-60,120 -50,260 -40,300 L50,300 C60,260 60,120 50,10 Z" fill="#4a5a4a" stroke={INK7} strokeWidth={4} /><path d="M0,10 L0,300" stroke="#2a3a2a" strokeWidth={3} /></g>
    {/* floor + rug */}
    <rect x={-400} y={FLOOR} width={1900} height={1040} fill="#8a7462" /><Tex p="r12" k="wood" x={-400} y={FLOOR} w={1900} h={1040} o={0.55} />
    <ellipse cx={520} cy={1980} rx={700} ry={170} fill="#6a7a8a" stroke={INK7} strokeWidth={4} /><ellipse cx={520} cy={1980} rx={600} ry={130} fill="none" stroke="#8a9aaa" strokeWidth={8} />
    {/* nightstand (left of the bed head) and the bed: headboard, frame, mattress, fitted sheet, pillows */}
    <rect x={-400} y={1290} width={120} height={270} fill="#7a5a40" stroke={INK7} strokeWidth={4} /><rect x={-400} y={1290} width={130} height={22} fill="#8a6a4a" stroke={INK7} strokeWidth={3} />
    <g transform="translate(-340,1290)"><path d="M-30,0 L30,0 L20,-20 L-20,-20 Z" fill="#c8b8a0" stroke={INK7} strokeWidth={3} /><path d="M0,-20 L0,-90" stroke="#5a4a3a" strokeWidth={5} /><path d="M-40,-90 L40,-90 L28,-150 L-28,-150 Z" fill="#e8dcc0" stroke={INK7} strokeWidth={3} /></g>
    <rect x={-280} y={1180} width={56} height={440} rx={10} fill="#6a5a50" stroke={INK7} strokeWidth={5} />
    <rect x={-260} y={1530} width={980} height={90} fill="#6a5a50" stroke={INK7} strokeWidth={5} />
    <rect x={-250} y={1470} width={960} height={70} rx={14} fill="#e8e6ec" stroke={INK7} strokeWidth={4} />
    <path d="M-230,1470 C-230,1400 -40,1390 -10,1450 C0,1480 -220,1490 -230,1470 Z" fill="#f4f2f6" stroke={INK7} strokeWidth={4} />
    <path d="M-200,1440 C-200,1380 -60,1370 -30,1420" fill="none" stroke="#c8c4d0" strokeWidth={6} />
    <Tex p="r12" k="grainy" x={-400} y={-400} w={1900} h={3000} o={0.18} />
  </g>
);
export const ROOM12 = registerStatic('ep12_room_v1', { b: B, blur: 14, C: Room });

// ---------------------------------------------------------------- LIVE LAYERS
/** Live glow without filters: radial gradient ellipse (cheap). */
export const RGlow: React.FC<{ id: string; x: number; y: number; rx: number; ry: number; c: string; o: number }> = ({ id, x, y, rx, ry, c, o }) => (
  <g><defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></g>
);
const mix = (a: string, b: string, t: number) => { const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const A = p(a), Bc = p(b); return '#' + A.map((v, i) => Math.round(v + (Bc[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
// key times of day (0 = midnight … 0.25 = 6 h … 0.5 = noon … 0.75 = 18 h … 1 = midnight)
const SKY: Array<[number, string, string, string, number]> = [ // tod, top, bottom, wash colour, wash opacity
  [0.0, '#070b1c', '#1a2440', '#1a2448', 0.58], [0.24, '#1c2650', '#7a7aa8', '#2e3c6e', 0.46], [0.32, '#9ab4d0', '#e8e0d0', '#5a6a90', 0.24],
  [0.5, '#a8c4e0', '#e8eef4', '#8a9098', 0.1], [0.66, '#a8bcd4', '#f0e4cc', '#b89060', 0.12], [0.76, '#f0a060', '#ffd898', '#ff8a30', 0.2],
  [0.82, '#4a4a80', '#c87a7a', '#5a4a8a', 0.4], [0.88, '#141c3a', '#3a3a66', '#1e2850', 0.52], [1.0, '#070b1c', '#1a2440', '#1a2448', 0.58]];
export const skyAt = (tod: number) => {
  const t = ((tod % 1) + 1) % 1; let i = 0; while (i < SKY.length - 2 && SKY[i + 1][0] < t) i++;
  const [a, b] = [SKY[i], SKY[i + 1]], k = (t - a[0]) / (b[0] - a[0]);
  return { top: mix(a[1], b[1], k), bot: mix(a[2], b[2], k), wash: mix(a[3], b[3], k), washO: a[4] + (b[4] - a[4]) * k, day: Math.max(0, Math.min(1, (Math.min(t, 1 - t) - 0.15) / 0.08)) };
};
/** Window sky + city + sun shaft + curtains. tod: time of day (0..1). curtain: 0 = closed … 1 = open. Put it in bgExtra. */
export const Daylight: React.FC<{ tod: number; curtain: number; f?: number; rain?: boolean; id?: string; warm?: number }> = ({ tod, curtain, f = 0, rain, id = 'dl', warm: warmIn = 0 }) => {
  const s = skyAt(tod), day = s.day, sunX = (tod - 0.25) / 0.5;            // 0 morning … 1 evening
  const warm = Math.max(warmIn, 1 - Math.abs(tod - 0.74) / 0.08);
  const shaftC = warm > 0.2 ? mix('#fff2d0', '#ffb060', warm) : '#fff4e0';
  const gap = 18 + curtain * (WIN.x1 - WIN.x0) * 0.42;                      // half-width of the open gap
  const cx = (WIN.x0 + WIN.x1) / 2, gx0 = cx - gap, gx1 = cx + gap;
  // the shaft: window projected on floor/wall, sliding with the sun (morning → floor right, evening → long and far right)
  const len = 700 + Math.abs(sunX - 0.5) * 900, dx = (sunX - 0.2) * 900;
  const shaftO = day * (0.22 + warm * 0.22) * Math.min(1, gap / 60);
  return (
    <g>
      <defs><linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={warmIn > 0 ? mix(s.top, '#f4b878', warmIn * 0.6) : s.top} /><stop offset="1" stopColor={warmIn > 0 ? mix(s.bot, '#fff0c8', warmIn * 0.7) : s.bot} /></linearGradient><clipPath id={`${id}win`}><rect x={WIN.x0} y={WIN.y0} width={WIN.x1 - WIN.x0} height={WIN.y1 - WIN.y0} /></clipPath></defs>
      <g clipPath={`url(#${id}win)`}>
        <rect x={WIN.x0} y={WIN.y0} width={WIN.x1 - WIN.x0} height={WIN.y1 - WIN.y0} fill={`url(#${id}sky)`} />
        {day > 0.05 && warm < 0.9 ? <circle cx={WIN.x0 + 60 + sunX * 420} cy={760 - Math.sin(Math.max(0, Math.min(1, sunX)) * Math.PI) * 360} r={42} fill="#fff6dc" opacity={day * 0.9} /> : null}
        {warm > 0.05 && Math.abs(tod - 0.74) < 0.1 ? <circle cx={WIN.x0 + 420} cy={880} r={56} fill="#ffe0a0" opacity={warm} /> : null}
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={WIN.x0 + i * 72} y={820 + (i % 3) * 50} width={56} height={300} fill={mix('#1a2236', '#8a96a8', day * 0.8)} />)}
        {Array.from({ length: 26 }, (_, i) => <rect key={`l${i}`} x={WIN.x0 + 10 + rr(i) * 520} y={840 + rr(i + 3) * 240} width={7} height={9} fill="#ffd890" opacity={(1 - day) * 0.9 * (rr(i + 9) < 0.7 ? 1 : 0)} />)}
        {rain ? Array.from({ length: 22 }, (_, i) => { const t = ((f * (0.014 + rr(i) * 0.01) + rr(i + 3)) % 1); return <path key={`r${i}`} d={`M${WIN.x0 + rr(i) * 540},${WIN.y0 + t * 800} q-3,14 0,26`} stroke="#c8dcf0" strokeWidth={2.5} fill="none" opacity={0.5} />; }) : null}
      </g>
      {/* mullions on top of the painted sky */}
      <rect x={cx - 8} y={WIN.y0} width={16} height={WIN.y1 - WIN.y0} fill="#efe8dc" /><rect x={WIN.x0} y={700} width={WIN.x1 - WIN.x0} height={14} fill="#efe8dc" />
      <rect x={WIN.x0} y={WIN.y0} width={WIN.x1 - WIN.x0} height={WIN.y1 - WIN.y0} fill="none" stroke="#efe8dc" strokeWidth={14} />
      {/* sun shaft through the gap between the curtains */}
      {shaftO > 0.01 ? <polygon points={`${gx0},${WIN.y0} ${gx1},${WIN.y0} ${gx1 + dx + len * 0.5},${FLOOR + 700} ${gx0 + dx},${FLOOR + 700}`} fill={shaftC} opacity={shaftO} style={{ mixBlendMode: 'screen' }} /> : null}
      {/* curtains: two heavy panels with folds; their edges catch the light */}
      {[0, 1].map((k) => { const xA = k === 0 ? WIN.x0 - 70 : gx1, xB = k === 0 ? gx0 : WIN.x1 + 70; const w = xB - xA;
        return <g key={k}><path d={`M${xA},270 L${xB},270 C${xB + 6},600 ${xB - 6},1000 ${xB + (k ? -8 : 8)},1400 L${xA + (k ? 0 : -10)},1400 Z`} fill="#4a5872" stroke={INK7} strokeWidth={4} />
          {Array.from({ length: Math.max(1, Math.floor(w / 46)) }, (_, i) => <path key={i} d={`M${xA + 23 + i * 46},280 C${xA + 30 + i * 46},600 ${xA + 16 + i * 46},1000 ${xA + 26 + i * 46},1396`} stroke="#34405a" strokeWidth={10} fill="none" opacity={0.7} />)}
          <path d={`M${k ? xA : xB},272 C${(k ? xA : xB) + 6},600 ${(k ? xA : xB) - 6},1000 ${(k ? xA : xB)},1400`} stroke={shaftC} strokeWidth={6} opacity={day * 0.5} fill="none" /></g>; })}
    </g>
  );
};
/** Global grade by time of day (+ optional warm override for the recovery). Put it in overlay. */
export const DayGrade: React.FC<{ tod: number; warm?: number; curtain?: number }> = ({ tod, warm = 0, curtain = 1 }) => {
  const s = skyAt(tod), shut = (1 - curtain) * s.day * 0.22;
  return <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
    <rect width={1080} height={1920} fill={s.wash} opacity={s.washO * (1 - warm * 0.7)} style={{ mixBlendMode: 'multiply' }} />
    {shut > 0.01 ? <rect width={1080} height={1920} fill="#3a4256" opacity={shut} style={{ mixBlendMode: 'multiply' }} /> : null}
    {warm > 0 ? <rect width={1080} height={1920} fill="#ffa850" opacity={warm * 0.16} style={{ mixBlendMode: 'multiply' }} /> : null}
  </svg>;
};
/** Wall clock hands: hour in 0..24 (minutes included). Put it in bgExtra. */
export const RoomClock: React.FC<{ hour: number }> = ({ hour }) => (
  <g><path d={`M800,380 L800,344`} stroke={INK7} strokeWidth={7} strokeLinecap="round" transform={`rotate(${(hour % 12) * 30},800,380)`} />
    <path d={`M800,380 L800,330`} stroke={INK7} strokeWidth={4} strokeLinecap="round" transform={`rotate(${(hour % 1) * 360},800,380)`} /><circle cx={800} cy={380} r={6} fill="#c84a3a" /></g>
);
/** Bedside / desk lamp glows (evening). */
export const Lamps: React.FC<{ bed: number; desk: number }> = ({ bed, desk }) => (
  <g>{bed > 0 ? <><path d="M-380,1200 L-300,1200 L-312,1140 L-368,1140 Z" fill="#ffe8b0" opacity={bed} /><RGlow id="lgb" x={-340} y={1180} rx={420} ry={340} c="#ffc070" o={0.55 * bed} /></> : null}
    {desk > 0 ? <><path d="M1090,1014 L1150,1050 L1124,1066 Z" fill="#ffe8b0" opacity={desk} /><RGlow id="lgd" x={1080} y={1150} rx={340} ry={220} c="#ffd890" o={0.5 * desk} /></> : null}</g>
);
/** Progressive mess (0 tidy … 3 isolated): clothes on the chair, mugs/glass, takeaway box, laundry on the floor, the to-do list. */
export const Mess: React.FC<{ level: number; list?: number; glass?: number; chair?: boolean }> = ({ level, list = 0, glass = 1, chair = true }) => (
  <g>
    {/* chair at the desk (optional), clothes pile grows */}
    {chair ? <g transform="translate(900,1560)"><rect x={-90} y={-330} width={180} height={24} fill="#5a4a3e" stroke={INK7} strokeWidth={4} /><rect x={-84} y={-560} width={168} height={230} rx={18} fill="#5a4a3e" stroke={INK7} strokeWidth={4} /><path d="M-76,-306 L-76,0 M76,-306 L76,0" stroke="#3a2e24" strokeWidth={10} />
      {level > 0.5 ? <path d="M-100,-540 C-60,-600 60,-590 96,-530 C110,-470 90,-380 70,-330 L-80,-330 C-110,-400 -120,-480 -100,-540 Z" fill="#6a8aa8" stroke={INK7} strokeWidth={4} /> : null}
      {level > 1.5 ? <path d="M-110,-480 C-40,-520 80,-500 110,-440 L100,-300 C40,-280 -60,-290 -110,-320 Z" fill="#8a6a5a" stroke={INK7} strokeWidth={4} /> : null}
      {level > 2.2 ? <path d="M-60,-560 C0,-620 70,-590 80,-540 L40,-470 L-50,-480 Z" fill="#d8d0c0" stroke={INK7} strokeWidth={3} /> : null}</g> : null}
    {/* desk: mugs accumulate; the to-do list (ticks = list) */}
    {Array.from({ length: Math.min(3, Math.floor(level)) }, (_, i) => <g key={i} transform={`translate(${700 + i * 50},1200)`}><path d="M-20,-44 L20,-44 L18,0 L-18,0 Z" fill={['#e8e4da', '#c8a888', '#8aa0b8'][i]} stroke={INK7} strokeWidth={3} /></g>)}
    <g transform="translate(1000,1196) rotate(-6)"><rect x={-56} y={-8} width={112} height={8} fill="#f8f4e4" stroke={INK7} strokeWidth={2} /></g>
    <g transform="translate(740,1188)"><rect x={-50} y={-70} width={100} height={70} fill="#fbf6d8" stroke={INK7} strokeWidth={2} transform="rotate(4)" />{[0, 1, 2, 3].map((i) => <g key={i}><rect x={-40} y={-60 + i * 15} width={9} height={9} fill="none" stroke="#5a5a6a" strokeWidth={2} />{list > i ? <path d={`M-39,${-56 + i * 15} l3,4 l6,-8`} stroke="#3a8a4a" strokeWidth={2.5} fill="none" /> : null}<rect x={-26} y={-57 + i * 15} width={50 - (i % 2) * 12} height={4} fill="#8a8aa0" /></g>)}</g>
    {/* nightstand glass of water */}
    <g transform="translate(-300,1290)"><path d="M-14,-46 L14,-46 L11,0 L-11,0 Z" fill="#dfeaf4" opacity={0.85} stroke={INK7} strokeWidth={2.5} /><rect x={-12} y={-46 + 46 * (1 - glass)} width={24} height={46 * glass} fill="#9ac0e0" opacity={0.6} /></g>
    {/* floor: laundry and a takeaway box */}
    {level > 1.2 ? <g transform="translate(260,1712)"><path d="M-90,10 C-80,-30 -20,-40 20,-28 C60,-40 100,-20 96,8 C80,30 20,34 -20,30 C-60,34 -96,30 -90,10 Z" fill="#7a8aa0" stroke={INK7} strokeWidth={3} /><path d="M-60,0 C-30,-12 10,-8 30,4 M10,-24 C20,-10 40,0 70,-4" stroke="#5a6a80" strokeWidth={4} fill="none" /><path d="M90,0 C120,-6 150,6 160,24 L140,32 C130,20 110,14 92,16 Z" fill="#7a8aa0" stroke={INK7} strokeWidth={3} /></g> : null}
    {level > 2 ? <g transform="translate(960,1740)"><path d="M-70,0 L70,0 L80,-50 L-80,-50 Z" fill="#e8d8b8" stroke={INK7} strokeWidth={3} /><path d="M-80,-50 L-40,-90 L100,-90 L80,-50" fill="#f4e8cc" stroke={INK7} strokeWidth={3} /></g> : null}
    {level > 2.5 ? <path d="M560,1840 C600,1800 700,1810 720,1840 C700,1870 600,1870 560,1840 Z" fill="#7a3a4a" stroke={INK7} strokeWidth={3} /> : null}
  </g>
);
/** Door opening: dark panel swings (perspective squeeze), exterior light pours in. open 0..1. Put in bgExtra. */
export const DoorOpen: React.FC<{ open: number; c?: string }> = ({ open, c = '#fff0c8' }) => {
  if (open <= 0.001) return null;
  const w = DOOR.x1 - DOOR.x0, edge = DOOR.x1 - w * open * 0.95;
  return <g>
    <rect x={edge} y={DOOR.y0} width={DOOR.x1 - edge} height={DOOR.y1 - DOOR.y0} fill={c} />
    <rect x={edge} y={DOOR.y0} width={DOOR.x1 - edge} height={DOOR.y1 - DOOR.y0} fill="#ffd890" opacity={0.4} />
    <path d={`M${DOOR.x1},${DOOR.y0} L${DOOR.x1 + 60 * open},${DOOR.y0 - 30 * open} L${DOOR.x1 + 60 * open},${DOOR.y1 + 30 * open} L${DOOR.x1},${DOOR.y1} Z`} fill="#8a6a4a" stroke={INK7} strokeWidth={4} />
    <polygon points={`${edge},${DOOR.y1} ${DOOR.x1},${DOOR.y1} ${DOOR.x1 - 200},2600 ${edge - 900 * open},2600`} fill={c} opacity={0.32 * open} style={{ mixBlendMode: 'screen' }} />
    <RGlow id="dgl" x={(edge + DOOR.x1) / 2} y={1060} rx={420 * open + 80} ry={760} c={c} o={0.6 * open} />
  </g>;
};

// ---------------------------------------------------------------- BATHROOM seen from the mirror (he faces us): tiles, towel, shower, door
const Bath: React.FC = () => (
  <g>
    <MatDefs p="bt" />
    <rect x={-400} y={-400} width={1900} height={3000} fill="#d8dcdc" />
    {Array.from({ length: 22 }, (_, c) => Array.from({ length: 30 }, (_, r) => <rect key={`${c}${r}`} x={-400 + c * 90} y={-400 + r * 90} width={88} height={88} fill={r > 18 ? '#a8b8b8' : '#e8ecec'} stroke="#c4cccc" strokeWidth={2} />))}
    {/* frosted window */}
    <rect x={720} y={300} width={300} height={360} fill="#eef4f6" stroke="#8a9a9a" strokeWidth={10} /><rect x={860} y={300} width={10} height={360} fill="#8a9a9a" />
    {/* shower curtain (left) */}
    <rect x={-400} y={200} width={20} height={20} /><path d="M-400,220 L240,220" stroke="#8a9090" strokeWidth={10} />
    <path d="M-400,230 L230,230 C240,700 220,1200 240,1700 L-400,1700 Z" fill="#b8d0d8" stroke={INK7} strokeWidth={4} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-380 + i * 52},234 C${-370 + i * 52},800 ${-390 + i * 52},1200 ${-376 + i * 52},1690`} stroke="#9ab8c4" strokeWidth={10} fill="none" />)}
    {/* towel rail with towel, door (right), hook with bathrobe */}
    <rect x={560} y={820} width={260} height={10} fill="#a0a8a8" /><path d="M590,826 L790,826 L780,1180 L600,1180 Z" fill="#e8a878" stroke={INK7} strokeWidth={4} /><path d="M600,1100 L780,1100" stroke="#c88858" strokeWidth={8} />
    <rect x={1100} y={500} width={360} height={1260} fill="#c8b098" stroke={INK7} strokeWidth={5} /><circle cx={1140} cy={1120} r={14} fill="#8a8a8a" />
    <g transform="translate(1300,700)"><circle r={8} fill="#7a7a7a" /><path d="M-60,10 C-80,200 -70,420 -60,520 L60,520 C70,420 80,200 60,10 Z" fill="#dcd8e8" stroke={INK7} strokeWidth={4} /></g>
    {/* shelf with bottles, a plant */}
    <rect x={300} y={700} width={220} height={12} fill="#a0a8a8" />{['#5a8ab0', '#e8e0d0', '#c86a6a', '#7ab07a'].map((c, i) => <rect key={i} x={312 + i * 50} y={620 + (i % 2) * 20} width={34} height={80 - (i % 2) * 20} rx={8} fill={c} stroke={INK7} strokeWidth={2} />)}
    <rect x={-400} y={1760} width={1900} height={840} fill="#8a9898" />{Array.from({ length: 22 }, (_, c) => <path key={c} d={`M${-400 + c * 90},1760 L${-400 + c * 120},2600`} stroke="#7a8888" strokeWidth={3} />)}
    <rect x={-400} y={-400} width={1900} height={3000} fill="#4a6a7a" opacity={0.08} style={{ mixBlendMode: 'multiply' }} />
    <Tex p="bt" k="grainy" x={-400} y={-400} w={1900} h={3000} o={0.18} />
  </g>
);
export const BATH12 = registerStatic('ep12_bath_v1', { b: B, blur: 14, C: Bath });
/** The sink counter in the foreground (mirror POV): basin edge, tap, cup with toothbrush, soap. */
export const SinkFG: React.FC<{ y?: number; water?: number; f?: number }> = ({ y = 1700, water = 0, f = 0 }) => (
  <g><rect x={-500} y={y} width={2100} height={40} fill="#f4f4f2" stroke={INK7} strokeWidth={5} /><rect x={-500} y={y + 40} width={2100} height={900} fill="#c8ccd0" />
    <path d={`M300,${y} C330,${y + 60} 750,${y + 60} 780,${y}`} fill="#e0e4e6" stroke={INK7} strokeWidth={4} />
    <g transform={`translate(540,${y})`}><path d="M-20,0 L-20,-60 C-20,-90 40,-90 60,-70 L60,-56 L30,-56 C30,-66 14,-66 14,-56 L14,0 Z" fill="#c8ccd0" stroke={INK7} strokeWidth={4} />
      {water > 0 ? <rect x={44} y={-56} width={10} height={70} fill="#cfe4f4" opacity={0.7 * water} /> : null}</g>
    <g transform={`translate(200,${y})`}><path d="M-34,0 L-30,-90 L30,-90 L34,0 Z" fill="#7ab0c8" stroke={INK7} strokeWidth={4} /><path d="M-6,-90 L-14,-190 M8,-90 L14,-180" stroke="#e8e0d0" strokeWidth={8} /><rect x={-20} y={-196} width={14} height={30} rx={4} fill="#5a8ab0" /></g>
    <g transform={`translate(880,${y})`}><rect x={-40} y={-30} width={80} height={30} rx={10} fill="#e8d0a8" stroke={INK7} strokeWidth={3} /></g></g>
);
/** Mirror fog with a wiped streak (mask): wipe 0..1 clears a band across the face. Put in overlay. */
export const MirrorFog: React.FC<{ o: number; wipe: number; id?: string }> = ({ o, wipe, id = 'fog' }) => o > 0.01 ? (
  <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
    <defs><mask id={id}><rect width={1080} height={1920} fill="#fff" /><path d={`M${160},${700} C${400},${620} ${700},${640} ${160 + 760 * wipe},${700} L${160 + 760 * wipe},${980} C${700},${1000} ${400},${960} ${160},${1000} Z`} fill="#000" /></mask>
      <radialGradient id={`${id}g`}><stop offset="0" stopColor="#ffffff" stopOpacity={0.9} /><stop offset="1" stopColor="#e8eef0" stopOpacity={0.75} /></radialGradient></defs>
    <rect width={1080} height={1920} fill={`url(#${id}g)`} opacity={o} mask={`url(#${id})`} />
  </svg>) : null;

// ---------------------------------------------------------------- THE BED FROM ABOVE (cenital): floorboards, rug edge, bed, nightstand
const BedTop: React.FC = () => (
  <g>
    <MatDefs p="bp" />
    <rect x={-400} y={-400} width={1900} height={3000} fill="#8a7462" />
    {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-400 + i * 120} y={-400} width={118} height={3000} fill={['#8a7462', '#7e6a58', '#927c6a'][i % 3]} />)}
    <Tex p="bp" k="wood" x={-400} y={-400} w={1900} h={3000} o={0.5} />
    <rect x={-400} y={1780} width={1900} height={900} rx={60} fill="#6a7a8a" stroke={INK7} strokeWidth={4} /><rect x={-360} y={1820} width={1820} height={800} rx={50} fill="none" stroke="#8a9aaa" strokeWidth={8} />
    {/* bed: frame, mattress + fitted sheet, two pillows (head at the TOP of the frame) */}
    <rect x={130} y={180} width={820} height={1600} rx={16} fill="#6a5a50" stroke={INK7} strokeWidth={6} />
    <rect x={150} y={200} width={780} height={1560} rx={20} fill="#e8e6ec" stroke={INK7} strokeWidth={4} />
    <path d="M150,260 C400,240 700,250 930,270" stroke="#d0ccd8" strokeWidth={6} fill="none" />
    <rect x={210} y={240} width={320} height={190} rx={60} fill="#f4f2f6" stroke={INK7} strokeWidth={4} /><rect x={560} y={250} width={310} height={180} rx={60} fill="#f0eef4" stroke={INK7} strokeWidth={4} />
    {/* nightstand from above: lamp shade (circle), glass, charger cable */}
    <rect x={-120} y={220} width={220} height={220} fill="#7a5a40" stroke={INK7} strokeWidth={5} />
    <circle cx={-10} cy={300} r={70} fill="#e8dcc0" stroke={INK7} strokeWidth={4} /><circle cx={-10} cy={300} r={20} fill="#c8b890" />
    <circle cx={60} cy={400} r={24} fill="#dfeaf4" stroke={INK7} strokeWidth={3} />
    <path d="M100,330 C140,360 120,420 150,460" stroke="#2a2a2e" strokeWidth={5} fill="none" />
    {/* slippers on the floor */}
    <g transform="translate(1040,1500)"><ellipse cx={0} cy={0} rx={40} ry={80} fill="#4a5a7a" stroke={INK7} strokeWidth={3} /><ellipse cx={90} cy={20} rx={40} ry={80} fill="#4a5a7a" stroke={INK7} strokeWidth={3} /></g>
    <Tex p="bp" k="grainy" x={-400} y={-400} w={1900} h={3000} o={0.18} />
  </g>
);
export const BEDTOP = registerStatic('ep12_bedtop_v1', { b: B, blur: 14, C: BedTop });
