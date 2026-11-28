// Cien Mil — backgrounds / sets (flat vector, world coordinates; camera frames them)
import React from "react";
import { INK, sr, Guy, Cup, ChairBack } from "./lib";

export const Defs: React.FC = () => <defs>
  <pattern id="mint" width="46" height="46" patternUnits="userSpaceOnUse">
    <rect width="46" height="46" fill="#bfe2d2" /><rect width="23" height="46" fill="#c9e8da" />
    <circle cx="11" cy="14" r="2" fill="#aed6c4" /><circle cx="34" cy="36" r="2" fill="#b7dccb" />
  </pattern>
  <pattern id="wood" width="240" height="60" patternUnits="userSpaceOnUse">
    <rect width="240" height="60" fill="#8f5530" /><rect y="30" width="240" height="30" fill="#87502c" />
    <path d="M0,0 L240,0 M0,30 L240,30 M80,0 L80,30 M190,30 L190,60" stroke="#6b3b1f" strokeWidth="3" />
  </pattern>
  <pattern id="gingham" width="36" height="36" patternUnits="userSpaceOnUse">
    <rect width="36" height="36" fill="#fff" /><rect width="18" height="36" fill="#f7a3a6" opacity="0.85" /><rect width="36" height="18" fill="#f7a3a6" opacity="0.85" />
    <rect width="18" height="18" fill="#e9505a" />
  </pattern>
  <pattern id="teal" width="56" height="56" patternUnits="userSpaceOnUse">
    <rect width="56" height="56" fill="#5ccaa5" /><rect width="28" height="28" fill="#3fb48d" /><rect x="28" y="28" width="28" height="28" fill="#3fb48d" />
  </pattern>
  <pattern id="tealS" width="28" height="28" patternUnits="userSpaceOnUse">
    <rect width="28" height="28" fill="#5ccaa5" /><rect width="14" height="14" fill="#3fb48d" /><rect x="14" y="14" width="14" height="14" fill="#3fb48d" />
  </pattern>
  <pattern id="lawn" width="120" height="400" patternUnits="userSpaceOnUse">
    <rect width="60" height="400" fill="#7ccf55" /><rect x="60" width="60" height="400" fill="#6ec34a" />
  </pattern>
  <pattern id="brick" width="80" height="40" patternUnits="userSpaceOnUse">
    <rect width="80" height="40" fill="#f1dfbd" /><path d="M0,0 L80,0 M0,20 L80,20 M40,0 L40,20 M0,20 L0,40" stroke="#e4cda4" strokeWidth="2" />
  </pattern>
  <pattern id="tiles" width="90" height="60" patternUnits="userSpaceOnUse">
    <rect width="90" height="60" fill="#e8e0cf" /><path d="M0,0 L90,0 M0,0 L0,60" stroke="#cfc4ae" strokeWidth="3" />
  </pattern>
  <pattern id="pave" width="100" height="50" patternUnits="userSpaceOnUse">
    <rect width="100" height="50" fill="#dcdce0" /><path d="M0,0 L100,0 M0,0 L0,50" stroke="#c4c4ca" strokeWidth="3" />
  </pattern>
  <linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#111a4a" /><stop offset="1" stopColor="#2b3f8f" /></linearGradient>
  <linearGradient id="day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe0f3" /><stop offset="1" stopColor="#eef7fb" /></linearGradient>
  <linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fffbe6" stopOpacity="0.75" /><stop offset="1" stopColor="#fffbe6" stopOpacity="0" /></linearGradient>
  <linearGradient id="greyb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9aa0aa" /><stop offset="1" stopColor="#7d838e" /></linearGradient>
  <radialGradient id="vig" cx="0.5" cy="0.45" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.28" /></radialGradient>
</defs>;

const City: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => {
  const b = [[0, 0.45, 90], [80, 0.25, 70], [140, 0.55, 80], [210, 0.35, 90], [290, 0.5, 70], [350, 0.3, 80]];
  return <g>{b.map(([bx, top, bw], i) => {
    const X = x + bx, Y = y + h * top; if (bx > w) return null;
    return <g key={i}><rect x={X} y={Y} width={bw} height={y + h - Y} fill={i % 2 ? "#26357a" : "#1d2a66"} stroke="#141c48" strokeWidth={3} />
      {Array.from({ length: 12 }, (_, r) => Array.from({ length: 3 }, (_, c) => sr(i * 50 + r * 3 + c) > 0.45 && Y + 20 + r * 32 < y + h - 10 ?
        <rect key={`${r}${c}`} x={X + 12 + c * 24} y={Y + 18 + r * 32} width={13} height={17} fill="#f8cf54" /> : null))}
      {i === 2 && <path d={`M${X + 40},${Y} L${X + 40},${Y - 40}`} stroke="#1d2a66" strokeWidth={4} />}</g>;
  })}</g>;
};

// ---------- KITCHEN (night) ----------
export const KX = { marcos: 120, table: 300, tableTop: 830, case1: 215, case2: 420, hat: 700, floor: 1000 };
export const KitchenBG: React.FC<{ t: number; doorOpen?: number }> = ({ t, doorOpen = 0 }) => <g>
  <rect x={-700} y={-400} width={2400} height={1400} fill="url(#mint)" />
  <rect x={-700} y={1000} width={2400} height={900} fill="url(#wood)" />
  <rect x={-700} y={990} width={2400} height={16} fill="#e9e3d6" stroke={INK} strokeWidth={4} />
  {/* window */}
  <g>
    <rect x={-300} y={110} width={430} height={660} fill="url(#night)" />
    {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={-290 + sr(i) * 410} cy={130 + sr(i + 9) * 260} r={1.5 + sr(i + 3) * 1.8} fill="#fff" opacity={0.5 + 0.5 * Math.sin(t * 3 + i)} />)}
    <circle cx={-160} cy={220} r={46} fill="#ecebf3" /><circle cx={-145} cy={210} r={9} fill="#d9d8e4" /><circle cx={-175} cy={238} r={6} fill="#d9d8e4" />
    <City x={-300} y={380} w={430} h={390} />
    <rect x={-300} y={110} width={430} height={660} fill="none" stroke="#f4f4f4" strokeWidth={18} />
    <rect x={-300} y={110} width={430} height={660} fill="none" stroke={INK} strokeWidth={5} />
    <path d="M-85,110 L-85,770 M-300,420 L130,420" stroke="#f4f4f4" strokeWidth={12} />
    <rect x={-325} y={770} width={480} height={26} rx={4} fill="#f4f4f4" stroke={INK} strokeWidth={5} />
    {/* cactus pot on sill */}
    <g transform="translate(90,770)"><path d="M-22,0 L-18,-34 L18,-34 L22,0 Z" fill="#e0703a" stroke={INK} strokeWidth={4} />
      <rect x={-9} y={-96} width={18} height={64} rx={9} fill="#4fae5a" stroke={INK} strokeWidth={4} />
      <path d="M9,-70 L22,-70 L22,-86" fill="none" stroke="#4fae5a" strokeWidth={10} strokeLinecap="round" /></g>
  </g>
  {/* radiator */}
  <g transform="translate(-250,820)">
    <rect x={0} y={0} width={300} height={160} rx={10} fill="#f6f6f6" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={14 + i * 32} y={12} width={18} height={136} rx={9} fill="#fff" stroke="#9a9aa4" strokeWidth={3} />)}
  </g>
  {/* framed picture of the two friends */}
  <g transform="translate(560,120)">
    <rect x={0} y={0} width={170} height={200} fill="#8a5a2b" stroke={INK} strokeWidth={5} />
    <rect x={14} y={14} width={142} height={172} fill="#f3e7c9" />
    <path d="M85,-60 L20,0 M85,-60 L150,0" stroke={INK} strokeWidth={2} />
    <g transform="translate(55,175) scale(0.42)"><Guy who="marcos" x={0} y={0} t={0} eyes="open" mouth="smile" legs="none" noBlink /></g>
    <g transform="translate(112,180) scale(0.45)"><Guy who="ypablo" x={0} y={0} t={0} eyes="happy" mouth="grin" legs="none" noBlink /></g>
  </g>
  {/* fridge */}
  <g transform="translate(900,420)">
    <rect x={0} y={0} width={300} height={590} rx={16} fill="#f5f5f7" stroke={INK} strokeWidth={6} />
    <path d="M0,200 L300,200" stroke={INK} strokeWidth={5} />
    <rect x={22} y={90} width={10} height={80} rx={5} fill="#c9c9d1" stroke={INK} strokeWidth={3} /><rect x={22} y={230} width={10} height={110} rx={5} fill="#c9c9d1" stroke={INK} strokeWidth={3} />
    <rect x={90} y={40} width={90} height={110} fill="#fff" stroke="#9aa" strokeWidth={3} transform="rotate(4,135,95)" />
    {[60, 80, 100, 120].map((y) => <path key={y} d={`M104,${y} L168,${y + 4}`} stroke="#bbb" strokeWidth={3} />)}
    <circle cx={136} cy={44} r={8} fill="#e0262f" stroke={INK} strokeWidth={3} />
    <circle cx={230} cy={260} r={9} fill="#3b82f6" stroke={INK} strokeWidth={3} /><circle cx={200} cy={330} r={9} fill="#ffd23f" stroke={INK} strokeWidth={3} />
  </g>
  {/* exit door (left of fridge) */}
  <g transform="translate(1230,330)">
    <rect x={0} y={0} width={220} height={670} fill={doorOpen > 0 ? "#2a2230" : "#a0673a"} stroke={INK} strokeWidth={6} />
    <g transform={`translate(0,0) scale(${1 - doorOpen * 0.75},1)`}>
      <rect x={0} y={0} width={220} height={670} fill="#a0673a" stroke={INK} strokeWidth={6} />
      <rect x={26} y={30} width={168} height={260} rx={6} fill="none" stroke="#7d4c27" strokeWidth={5} /><rect x={26} y={330} width={168} height={300} rx={6} fill="none" stroke="#7d4c27" strokeWidth={5} />
      <circle cx={190} cy={350} r={12} fill="#f0c33c" stroke={INK} strokeWidth={4} />
    </g>
  </g>
  {/* bucket catching the leak */}
  <g transform="translate(-200,1110)">
    <path d="M-60,-70 L-48,0 L48,0 L60,-70 Z" fill="#7d93b4" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <ellipse cx={0} cy={-70} rx={60} ry={13} fill="#5f7698" stroke={INK} strokeWidth={5} />
    <ellipse cx={0} cy={-68} rx={46} ry={8} fill="#8ec6ee" />
    <path d="M-58,-62 Q0,-140 58,-62" fill="none" stroke={INK} strokeWidth={4} />
    {[0, 1].map((i) => { const k = (t * 0.8 + i * 0.5) % 1; return <path key={i} transform={`translate(0,${-1400 + k * 1330})`} d="M0,-14 C5,-4 7,2 7,6 A7,7 0 0 1 -7,6 C-7,2 -5,-4 0,-14 Z" fill="#8ec6ee" stroke={INK} strokeWidth={3} opacity={k < 0.97 ? 1 : 0} />; })}
    {(() => { const k = (t * 0.8) % 1; return k < 0.15 ? <ellipse cx={0} cy={-68} rx={10 + k * 200} ry={2 + k * 25} fill="none" stroke="#fff" strokeWidth={3} opacity={1 - k / 0.15} /> : null; })()}
  </g>
  {/* pendant lamp + light cone */}
  <path d="M260,370 L340,370 L560,840 L40,840 Z" fill="url(#cone)" opacity={0.55} />
  <path d="M300,-400 L300,300" stroke={INK} strokeWidth={4} />
  <path d="M235,370 L270,300 L330,300 L365,370 Z" fill="#f08a6e" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  <circle cx={300} cy={382} r={16} fill="#fff7d6" stroke={INK} strokeWidth={4} />
</g>;

export const KitchenTable: React.FC = () => <g>
  {/* chair back behind Marcos is drawn by the shot */}
  <rect x={20} y={1000} width={14} height={110} fill="#6b3b1f" stroke={INK} strokeWidth={4} />
  <rect x={560} y={1000} width={14} height={110} fill="#6b3b1f" stroke={INK} strokeWidth={4} />
  <rect x={0} y={822} width={600} height={16} fill="#f6f6f6" stroke={INK} strokeWidth={4} />
  <path d={`M0,830 L600,830 L600,990 ${Array.from({ length: 12 }, (_, i) => `Q${600 - i * 50 - 25},${1010} ${600 - (i + 1) * 50},990`).join(" ")} Z`} fill="url(#gingham)" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
</g>;
export { ChairBack };

// ---------- HALLWAY (flashback / 18 years) ----------
export const HallBG: React.FC = () => <g>
  <rect x={-1200} y={-300} width={1550} height={1250} fill="#b9b2c7" />
  <rect x={350} y={-300} width={2400} height={1250} fill="#dcc7a4" />
  <rect x={-1200} y={-300} width={3600} height={150} fill="#cfc8d8" />
  <path d="M-1200,-150 L2400,-150" stroke={INK} strokeWidth={5} />
  <rect x={320} y={-150} width={34} height={1100} fill="#5a5560" stroke={INK} strokeWidth={4} />
  {[-700].map((x) => <g key={x}><rect x={x} y={-150} width={260} height={1100} fill="#a59eb4" stroke={INK} strokeWidth={4} /><rect x={x + 10} y={-140} width={240} height={1080} fill="#d7d3df" /></g>)}
  {[620, 1500].map((x) => <g key={x} transform={`translate(${x},260)`}>
    <rect x={0} y={0} width={240} height={690} rx={10} fill="#8d5730" stroke={INK} strokeWidth={6} />
    <rect x={10} y={10} width={220} height={680} rx={6} fill="#9a6036" />
    <circle cx={205} cy={360} r={14} fill="#f0c33c" stroke={INK} strokeWidth={4} />
  </g>)}
  <rect x={-1200} y={950} width={3600} height={700} fill="url(#tiles)" />
  <path d="M-1200,950 L2400,950" stroke={INK} strokeWidth={6} />
  {[-600, -150, 300, 750, 1200, 1650].map((x, i) => <path key={i} d={`M${x},950 L${x - 220 + i * 60},1650`} stroke="#cfc4ae" strokeWidth={4} />)}
</g>;

// ---------- CLASSROOM ----------
export const ClassBG: React.FC = () => <g>
  <rect x={-500} y={-300} width={1800} height={1300} fill="#f1e9cf" />
  <rect x={-500} y={800} width={1800} height={20} fill="#c9a77a" stroke={INK} strokeWidth={4} />
  <rect x={-500} y={820} width={1800} height={900} fill="#efe6cc" />
  <g transform="translate(20,90)">
    <rect x={0} y={0} width={680} height={470} rx={8} fill="#8a5a2b" stroke={INK} strokeWidth={6} />
    <rect x={16} y={16} width={648} height={438} fill="#2f4a3c" />
    <text x={340} y={95} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={50} fill="#f4f1e6">EXAMEN DE MATES</text>
    <text x={80} y={190} fontFamily="Nunito" fontWeight={800} fontSize={44} fill="#f4f1e6">7 × 8 = ?</text>
    <text x={80} y={270} fontFamily="Nunito" fontWeight={800} fontSize={44} fill="#f4f1e6">36 : 4 = ?</text>
    <path d="M470,240 L520,190 L570,240" fill="none" stroke="#f4f1e6" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
    <rect x={40} y={440} width={600} height={14} fill="#a8774a" />
    <rect x={100} y={430} width={40} height={12} fill="#fff" /><rect x={500} y={432} width={30} height={10} fill="#e9a6b0" />
  </g>
  <g transform="translate(760,120)">
    <rect x={0} y={0} width={300} height={440} fill="#d5ecf7" stroke={INK} strokeWidth={6} />
    <circle cx={90} cy={190} r={90} fill="#6fb04a" stroke={INK} strokeWidth={4} /><circle cx={160} cy={140} r={70} fill="#7cc055" stroke={INK} strokeWidth={4} />
    <rect x={110} y={240} width={20} height={200} fill="#8a5a2b" />
    <path d="M150,0 L150,440 M0,220 L300,220" stroke="#fff" strokeWidth={10} />
  </g>
  <g transform="translate(-300,140)"><rect x={0} y={0} width={180} height={240} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={90} cy={100} r={50} fill="#9bd0f0" stroke={INK} strokeWidth={4} /><path d="M50,90 L130,110 M70,70 L110,130" stroke="#6fb04a" strokeWidth={8} /></g>
</g>;
export const Desk: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x},${y})`}>
  <rect x={-150} y={0} width={300} height={26} rx={4} fill="#c79a62" stroke={INK} strokeWidth={5} />
  <rect x={-140} y={26} width={280} height={160} fill="#b5864f" stroke={INK} strokeWidth={5} />
  <rect x={-120} y={186} width={16} height={190} fill="#8a5a2b" stroke={INK} strokeWidth={4} /><rect x={104} y={186} width={16} height={190} fill="#8a5a2b" stroke={INK} strokeWidth={4} />
</g>;
export const Exam: React.FC<{ x: number; y: number; grade: string; r?: number; s?: number }> = ({ x, y, grade, r = 0, s = 1 }) => <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
  <rect x={-75} y={-100} width={150} height={200} fill="#fff" stroke={INK} strokeWidth={4} />
  <text x={-55} y={-68} fontFamily="Nunito" fontWeight={900} fontSize={18} fill="#555">MATES</text>
  {[-36, -14, 8, 30, 52, 74].map((yy) => <path key={yy} d={`M-55,${yy} L55,${yy}`} stroke="#aab" strokeWidth={3} />)}
  <circle cx={38} cy={-62} r={28} fill="#fff" stroke="#e0262f" strokeWidth={5} />
  <text x={38} y={-46} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={44} fill="#e0262f">{grade}</text>
  {grade === "9" && <path transform="translate(70,-92)" d="M0,-12 L4,-4 L12,-3 L6,3 L8,12 L0,7 L-8,12 L-6,3 L-12,-3 L-4,-4 Z" fill="#ffd23f" stroke={INK} strokeWidth={2} />}
</g>;

// ---------- OUTDOOR (garden / house) ----------
export const Sky: React.FC<{ w?: number }> = () => <g>
  <rect x={-1500} y={-600} width={4000} height={1800} fill="url(#day)" />
  {[[-200, 120], [500, 60], [1200, 160]].map(([x, y], i) => <g key={i} opacity={0.9}><ellipse cx={x} cy={y} rx={90} ry={28} fill="#fff" /><ellipse cx={x + 50} cy={y - 18} rx={60} ry={28} fill="#fff" /></g>)}
  <path d="M-1500,820 Q-900,560 -300,760 Q300,560 900,760 Q1500,600 2500,800 L2500,1200 L-1500,1200 Z" fill="#a9db8c" stroke="#7fbf62" strokeWidth={4} />
  <path d="M-1500,880 Q-600,720 200,860 Q900,720 2500,880 L2500,1200 L-1500,1200 Z" fill="#94d176" />
</g>;
export const Lawn: React.FC<{ y: number }> = ({ y }) => <g>
  <rect x={-1500} y={y} width={4000} height={1200} fill="url(#lawn)" />
  <path d={`M-1500,${y} L2500,${y}`} stroke="#5aa83c" strokeWidth={6} />
</g>;
export const Fence: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => <g>
  <rect x={x0} y={y - 110} width={x1 - x0} height={14} fill="#fff" stroke={INK} strokeWidth={3} />
  <rect x={x0} y={y - 50} width={x1 - x0} height={14} fill="#fff" stroke={INK} strokeWidth={3} />
  {Array.from({ length: Math.floor((x1 - x0) / 46) }, (_, i) => <path key={i} d={`M${x0 + 10 + i * 46},${y} L${x0 + 10 + i * 46},${y - 140} L${x0 + 24 + i * 46},${y - 156} L${x0 + 38 + i * 46},${y - 140} L${x0 + 38 + i * 46},${y} Z`} fill="#fff" stroke={INK} strokeWidth={3.5} />)}
</g>;
export const House: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x},${y})`}>
  <rect x={340} y={-760} width={60} height={130} fill="#b9b9c0" stroke={INK} strokeWidth={5} />
  <rect x={0} y={-560} width={560} height={560} fill="#f4f4f6" stroke={INK} strokeWidth={6} />
  <path d="M-50,-540 L280,-800 L610,-540 Z" fill="#e2553b" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  {[-700, -650, -600].map((yy) => <path key={yy} d={`M${280 - (yy + 800) * 1.27},${yy} L${280 + (yy + 800) * 1.27},${yy}`} stroke="#c2412b" strokeWidth={4} />)}
  <rect x={70} y={-300} width={130} height={300} fill="#2f6fd0" stroke={INK} strokeWidth={6} />
  <circle cx={180} cy={-150} r={8} fill="#f0c33c" stroke={INK} strokeWidth={3} />
  <rect x={50} y={-330} width={170} height={22} fill="#fff" stroke={INK} strokeWidth={4} />
  <g transform="translate(300,-460)"><rect x={0} y={0} width={180} height={150} fill="#cfe9f8" stroke={INK} strokeWidth={5} /><path d="M90,0 L90,150 M0,75 L180,75" stroke="#fff" strokeWidth={8} />
    <rect x={-30} y={0} width={28} height={150} fill="#3a9a5a" stroke={INK} strokeWidth={4} /><rect x={182} y={0} width={28} height={150} fill="#3a9a5a" stroke={INK} strokeWidth={4} /></g>
  {[[-20, -260], [10, -300], [-40, -220], [30, -240]].map(([fx, fy], i) => <circle key={i} cx={fx} cy={fy} r={26} fill={i % 2 ? "#e74c8b" : "#f06aa6"} stroke={INK} strokeWidth={4} />)}
  <path d="M-10,-200 L-10,0" stroke="#3a8a3a" strokeWidth={6} />
</g>;
export const Flowers: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x},${y})`}>{[0, 40, 85, 130].map((dx, i) =>
  <g key={i}><path d={`M${dx},0 L${dx},-40`} stroke="#3a8a3a" strokeWidth={4} /><circle cx={dx} cy={-44} r={9} fill={["#ffd23f", "#e74c8b", "#fff", "#f08a3c"][i]} stroke={INK} strokeWidth={3} /></g>)}</g>;
export const Grill: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x},${y})`}>
  <path d="M-40,-90 A40,40 0 0 0 40,-90 Z" fill="#333" stroke={INK} strokeWidth={4} /><path d="M-30,-60 L-40,0 M30,-60 L40,0 M0,-60 L0,0" stroke={INK} strokeWidth={5} />
</g>;

// Grey apartment block (Marcos's flat)
export const Apartment: React.FC<{ t: number }> = ({ t }) => <g>
  <rect x={-200} y={0} width={1200} height={900} fill="url(#greyb)" />
  {Array.from({ length: 4 }, (_, r) => Array.from({ length: 6 }, (_, c) => {
    const X = -150 + c * 180, Y = 40 + r * 170; const me = r === 1 && c === 3;
    return <g key={`${r}${c}`}>
      <rect x={X} y={Y} width={110} height={120} fill={me ? "#f3d98a" : "#c7ccd5"} stroke={INK} strokeWidth={4} />
      {!me && <path d={`M${X + 55},${Y} L${X + 55},${Y + 120}`} stroke="#9aa0aa" strokeWidth={4} />}
      {me && <g>
        <g transform={`translate(${X + 55},${Y + 160}) scale(0.42)`}><Guy who="marcos" x={0} y={0} t={t} eyes="down" mouth="frown" brows="worried" legs="none" /></g>
        <rect x={X} y={Y} width={110} height={120} fill="none" stroke={INK} strokeWidth={5} />
      </g>}
      <rect x={X - 10} y={Y + 120} width={130} height={12} fill="#b7bcc4" stroke={INK} strokeWidth={3} />
    </g>;
  }))}
  {[[90, 210, "#e74c3c"], [450, 380, "#3b82f6"], [630, 40, "#fff"]].map(([x, y, c], i) => <rect key={i} x={Number(x) + 12} y={Number(y) + 10} width={26} height={22} fill={String(c)} stroke={INK} strokeWidth={2} />)}
</g>;

export const PingTable: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x},${y})`}>
  <rect x={-160} y={0} width={14} height={110} fill="#444" /><rect x={146} y={0} width={14} height={110} fill="#444" />
  <rect x={-190} y={-22} width={380} height={30} rx={3} fill="#2e9e6e" stroke={INK} strokeWidth={5} />
  <path d="M-185,-8 L185,-8" stroke="#fff" strokeWidth={3} />
  <rect x={-4} y={-58} width={8} height={40} fill="#ddd" stroke={INK} strokeWidth={2.5} />
  <path d="M0,-56 L0,-20" stroke="#fff" strokeWidth={2} />
</g>;

export const Car: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x},${y})`}>
  <path d="M-200,-40 L-190,-110 L-110,-120 L-60,-190 L90,-190 L150,-120 L200,-110 L210,-40 Z" fill="#e2353b" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <path d="M-45,-176 L-5,-176 L-5,-124 L-90,-124 Z M10,-176 L80,-176 L125,-124 L10,-124 Z" fill="#cfeaf9" stroke={INK} strokeWidth={4} />
  <rect x={190} y={-100} width={20} height={16} fill="#ffe27a" stroke={INK} strokeWidth={3} />
  {[-120, 130].map((wx) => <g key={wx}><circle cx={wx} cy={-30} r={40} fill="#2a2a2e" stroke={INK} strokeWidth={5} /><circle cx={wx} cy={-30} r={16} fill="#ccc" /></g>)}
  {/* gold bow */}
  <g transform="translate(10,-196)">
    <path d="M0,0 C-70,-60 -110,10 -60,20 C-30,24 -10,10 0,0 Z M0,0 C70,-60 110,10 60,20 C30,24 10,10 0,0 Z" fill="#f2c23a" stroke={INK} strokeWidth={5} />
    <path d="M-6,4 L-30,70 M6,4 L30,70" stroke="#f2c23a" strokeWidth={12} /><circle r={14} fill="#e0a92a" stroke={INK} strokeWidth={4} />
  </g>
  <path d="M-150,-120 L-150,-40 M60,-190 L60,-40" stroke="#f2c23a" strokeWidth={10} opacity={0.9} />
</g>;

export const Balloon: React.FC<{ x: number; y: number; c: string; t: number; i: number }> = ({ x, y, c, t, i }) => {
  const sw = Math.sin(t * 1.6 + i) * 6;
  return <g><path d={`M${x + sw},${y + 70} Q${x + sw / 2 - 8},${y + 140} ${x},${y + 210}`} fill="none" stroke="#666" strokeWidth={2.5} />
    <ellipse cx={x + sw} cy={y} rx={44} ry={56} fill={c} stroke={INK} strokeWidth={4} /><ellipse cx={x + sw - 14} cy={y - 18} rx={8} ry={14} fill="#fff" opacity={0.5} /></g>;
};

export const Moto: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x},${y})`}>
  {[-150, 150].map((wx) => <g key={wx}><circle cx={wx} cy={-70} r={70} fill="#2a2a2e" stroke={INK} strokeWidth={5} /><circle cx={wx} cy={-70} r={50} fill="#f2f2f2" stroke={INK} strokeWidth={4} /><circle cx={wx} cy={-70} r={12} fill="#888" /></g>)}
  <path d="M-170,-120 L-60,-200 L90,-200 L190,-130 L130,-80 L-110,-80 Z" fill="#e2353b" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <path d="M120,-190 L150,-260 L190,-260" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
  <circle cx={200} cy={-230} r={16} fill="#ffe27a" stroke={INK} strokeWidth={4} />
  <rect x={-200} y={-150} width={60} height={14} rx={5} fill="#bbb" stroke={INK} strokeWidth={3} />
</g>;
export const Bike: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x},${y})`}>
  {[-140, 140].map((wx) => <g key={wx}><circle cx={wx} cy={-75} r={75} fill="none" stroke={INK} strokeWidth={8} /><circle cx={wx} cy={-75} r={4} fill={INK} />
    {[0, 45, 90, 135].map((a) => <path key={a} d={`M${wx + Math.cos(a * Math.PI / 180) * 70},${-75 + Math.sin(a * Math.PI / 180) * 70} L${wx - Math.cos(a * Math.PI / 180) * 70},${-75 - Math.sin(a * Math.PI / 180) * 70}`} stroke="#999" strokeWidth={2} />)}</g>)}
  <path d="M-140,-75 L-20,-75 L60,-190 L-70,-190 Z M-20,-75 L-80,-220 M60,-190 L140,-75 M60,-190 L70,-240 L110,-245" fill="none" stroke="#4a8fd6" strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />
  <rect x={-112} y={-232} width={64} height={14} rx={7} fill={INK} />
</g>;

// ---------- CAFÉ: interior lives inside the facade window ----------
// world: facade 0..720 x 0..1400 ; window x 60..660, y 330..1010
export const CF = { wx0: 60, wx1: 660, wy0: 330, wy1: 1010, tableY: 868, mX: 262, pX: 458, sit: 904, s: 0.55 };
export const CafeInterior: React.FC<{ t: number; children?: React.ReactNode; fg?: React.ReactNode }> = ({ t, children, fg }) => <g>
  <g>
    <rect x={-300} y={250} width={1320} height={1200} fill="#f4ecd0" />
    <rect x={0} y={330} width={720} height={42} fill="#eee4c3" /><path d="M0,372 L720,372" stroke="#e0d4ad" strokeWidth={3} />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={20 + i * 90} y={336} width={70} height={30} rx={4} fill="#f4ecd0" stroke="#e2d7b4" strokeWidth={2} />)}
    {/* clock */}
    <g transform="translate(150,450)"><circle r={30} fill="#fff" stroke={INK} strokeWidth={4} /><path d={`M0,0 L0,-20 M0,0 L${Math.cos(t * 0.5) * 14},${Math.sin(t * 0.5) * 14}`} stroke={INK} strokeWidth={3} strokeLinecap="round" /></g>
    {/* painting */}
    <g transform="translate(330,420)"><rect width={120} height={86} fill="#c98a3a" stroke={INK} strokeWidth={4} /><rect x={8} y={8} width={104} height={70} fill="#9fd4f2" />
      <path d="M8,78 L40,40 L62,62 L84,30 L112,78 Z" fill="#5fb84f" /><circle cx={92} cy={22} r={7} fill="#ffd23f" /></g>
    {/* shelf + jars */}
    <g transform="translate(560,500)"><rect x={0} y={0} width={100} height={8} fill="#a0673a" stroke={INK} strokeWidth={3} />
      <rect x={10} y={-26} width={20} height={26} rx={3} fill="#e74c3c" stroke={INK} strokeWidth={2.5} /><rect x={40} y={-30} width={22} height={30} rx={3} fill="#fff" stroke={INK} strokeWidth={2.5} /><rect x={70} y={-22} width={18} height={22} rx={3} fill="#e74c3c" stroke={INK} strokeWidth={2.5} /></g>
    <rect x={600} y={560} width={34} height={60} rx={4} fill="#dfe7e2" stroke={INK} strokeWidth={3} /><rect x={609} y={572} width={16} height={22} fill="#3fb48d" />
    {/* tile dado */}
    <rect x={-300} y={830} width={1320} height={700} fill="url(#tealS)" />
    <rect x={-300} y={822} width={1320} height={10} fill="#e9e0c5" stroke={INK} strokeWidth={3} />
    {/* counter */}
    <g transform="translate(560,700)"><rect x={0} y={0} width={140} height={320} fill="#c98a4a" stroke={INK} strokeWidth={4} /><rect x={-6} y={-12} width={152} height={14} fill="#a8703a" stroke={INK} strokeWidth={3} />
      <rect x={14} y={30} width={50} height={120} rx={4} fill="none" stroke="#a8703a" strokeWidth={3} /><rect x={78} y={30} width={50} height={120} rx={4} fill="none" stroke="#a8703a" strokeWidth={3} /></g>
    {/* background customer reading, plant, newspaper stand */}
    <g transform="translate(92,860) scale(0.42)"><Guy who="girl" x={0} y={0} t={t} legs="none" eyes="closed" mouth="smile" /></g>
    <g transform="translate(70,900)"><rect x={-12} y={-70} width={90} height={70} fill="#fff" stroke={INK} strokeWidth={3} /><text x={33} y={-50} fontSize={11} fontWeight={900} textAnchor="middle" fill={INK} fontFamily="Nunito">EL DIARIO</text>
      {[-38, -28, -18].map((y) => <path key={y} d={`M-2,${y} L68,${y}`} stroke="#999" strokeWidth={2} />)}</g>
    <g transform="translate(150,900)">{[[-20, -40, 38], [16, -66, 34], [30, -20, 34], [-6, -90, 26]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? "#3fa356" : "#4bb862"} stroke={INK} strokeWidth={4} />)}
      <path d="M-20,30 L-12,-10 L24,-10 L32,30 Z" fill="#d9773a" stroke={INK} strokeWidth={4} /></g>
    {/* lamp */}
    <path d="M300,330 L300,520" stroke={INK} strokeWidth={3} />
    <path d="M300,540 L380,840 L220,840 Z" fill="url(#cone)" opacity={0.35} />
    <path d="M250,548 L278,512 L322,512 L350,548 Z" fill="#4fae7a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <circle cx={300} cy={554} r={9} fill="#fff7d6" stroke={INK} strokeWidth={3} />
    {/* chairs behind the two */}
    <ChairBack x={CF.mX - 28} y={CF.tableY + 10} s={0.62} />
    <ChairBack x={CF.pX + 28} y={CF.tableY + 10} s={0.62} />
    {children}
    {/* table */}
    <rect x={354} y={CF.tableY + 8} width={12} height={130} fill="#55555c" stroke={INK} strokeWidth={3} />
    <ellipse cx={360} cy={CF.tableY + 140} rx={60} ry={9} fill="#55555c" stroke={INK} strokeWidth={3} />
    <rect x={200} y={CF.tableY - 6} width={320} height={16} rx={6} fill="#fafafa" stroke={INK} strokeWidth={4} />
    {fg}
  </g>
</g>;
export const CafeCups: React.FC<{ t: number; second: number }> = ({ t, second }) => <g>
  <Cup x={300} y={CF.tableY - 6} t={t} s={0.5} empty={second > 0.5} steam={second <= 0.5} />
  <Cup x={420} y={CF.tableY - 6} t={t} s={0.5} empty={second > 0.5} steam={second <= 0.5} />
  {second > 0 && <g opacity={Math.min(1, second * 2)}><Cup x={340} y={CF.tableY - 6 - (1 - Math.min(1, second * 2)) * 40} t={t} s={0.5} /><Cup x={460} y={CF.tableY - 6 - (1 - Math.min(1, second * 2)) * 40} t={t + 0.3} s={0.5} /></g>}
  <Cup x={240} y={CF.tableY - 6} t={t} s={0.42} steam={false} empty />
</g>;
export const CafeFacade: React.FC<{ t: number; o: number }> = ({ t, o }) => o <= 0 ? null : <g opacity={o}>
  <path d={`M-400,-400 L1120,-400 L1120,1080 L-400,1080 Z M${CF.wx0},${CF.wy0} L${CF.wx0},${CF.wy1} L${CF.wx1},${CF.wy1} L${CF.wx1},${CF.wy0} Z`} fill="url(#brick)" fillRule="evenodd" />
  {/* balconies */}
  {[40, 300, 560].map((x) => <g key={x} transform={`translate(${x},-10)`}><rect x={0} y={0} width={120} height={70} fill="#9fc6e8" stroke={INK} strokeWidth={4} />
    <rect x={-10} y={70} width={140} height={10} fill="#5f7698" stroke={INK} strokeWidth={3} />{[10, 30, 50, 70, 90, 110].map((bx) => <path key={bx} d={`M${bx},20 L${bx},70`} stroke="#5f7698" strokeWidth={4} />)}<path d="M-10,20 L130,20" stroke="#5f7698" strokeWidth={5} />
    <circle cx={30} cy={-10} r={9} fill="#e74c8b" /><circle cx={60} cy={-16} r={9} fill="#e74c8b" /></g>)}
  {/* sign */}
  <rect x={150} y={170} width={420} height={62} rx={6} fill="#20372d" stroke={INK} strokeWidth={4} />
  <text x={360} y={213} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={28} fill="#f6e7a4">CAFETERÍA LA ESQUINA</text>
  {/* awning */}
  <rect x={40} y={252} width={640} height={36} fill="#fff" stroke={INK} strokeWidth={4} />
  {Array.from({ length: 10 }, (_, i) => <g key={i}><rect x={40 + i * 64} y={252} width={32} height={36} fill="#2f9a5f" />
    <path d={`M${40 + i * 64},288 L${72 + i * 64},288 L${56 + i * 64},316 Z`} fill="#2f9a5f" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    <path d={`M${72 + i * 64},288 L${104 + i * 64},288 L${88 + i * 64},316 Z`} fill="#fff" stroke={INK} strokeWidth={3} strokeLinejoin="round" /></g>)}
  <rect x={40} y={252} width={640} height={36} fill="none" stroke={INK} strokeWidth={4} />
  {/* window frame + glass reflection */}
  <rect x={CF.wx0} y={CF.wy0} width={CF.wx1 - CF.wx0} height={CF.wy1 - CF.wy0} fill="none" stroke="#3b2a20" strokeWidth={12} />
  <path d={`M360,${CF.wy0} L360,${CF.wy1}`} stroke="#3b2a20" strokeWidth={10} />
  <path d={`M${CF.wx0 + 60},${CF.wy1} L${CF.wx0 + 260},${CF.wy0} L${CF.wx0 + 320},${CF.wy0} L${CF.wx0 + 120},${CF.wy1} Z`} fill="#fff" opacity={0.18} />
  <path d={`M${CF.wx0 + 380},${CF.wy1} L${CF.wx0 + 540},${CF.wy0 + 250} L${CF.wx0 + 540},${CF.wy0 + 330} L${CF.wx0 + 420},${CF.wy1} Z`} fill="#fff" opacity={0.13} />
  <rect x={0} y={1010} width={720} height={70} fill="#e6d2ac" stroke={INK} strokeWidth={4} />
  {/* sidewalk */}
  <rect x={-400} y={1080} width={1520} height={500} fill="url(#pave)" />
  <path d="M-400,1080 L1120,1080" stroke={INK} strokeWidth={5} />
  <g transform="translate(680,1250)"><path d="M-40,0 L-20,-120 L20,-120 L40,0" fill="#3a2a20" stroke={INK} strokeWidth={4} />
    <rect x={-22} y={-112} width={44} height={70} fill="#2b3a2f" /><text x={0} y={-90} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={9} fill="#fff">SÁBADO</text><text x={0} y={-76} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={9} fill="#ffd23f">CHURROS</text></g>
  {void t}
</g>;
