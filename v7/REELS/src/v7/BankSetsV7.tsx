// SHADO CLIPS V7 — Banco Río (Acassuso, 2006) interior sets. Sober, period-accurate generic bank interior:
// no logos, no weapons, no operational detail. Light = venetian-blind daylight + partially-off fluorescents.
import React from 'react';
import { INK7 } from './GeometryV7';

const VPX = 540;

/** Light stripes from venetian blinds. dir: +1 = coming from the right, -1 = from the left. */
export const BlindBeams: React.FC<{ y0: number; n: number; h: number; gap: number; slope: number; color: string; o: number; blend?: string; x0?: number; x1?: number; blur?: string }> = ({ y0, n, h, gap, slope, color, o, blend = 'soft-light', x0 = -300, x1 = 1380, blur }) => (
  // blend + blur live on the SAME group so the blend composites against the scene (not an isolated filter buffer)
  <g style={{ mixBlendMode: blend as React.CSSProperties['mixBlendMode'] }} opacity={o} filter={blur}>
    {Array.from({ length: n }, (_, i) => {
      const y = y0 + i * (h + gap);
      return <path key={i} d={`M${x1},${y} L${x1},${y + h} L${x0},${y + h + slope} L${x0},${y + slope} Z`} fill={color} />;
    })}
  </g>
);

// ============================================================ SHOT A — under the desk
export const UnderDeskBG: React.FC<{ p: string; clock?: number; sun?: number; feet?: number }> = ({ p, clock, sun = 0, feet }) => (
  <g>
  <g filter={`url(#${p}_dof5)`}>
    <defs>
      <linearGradient id={`${p}_aWall`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7d8796" /><stop offset="1" stopColor="#5d6574" /></linearGradient>
      <linearGradient id={`${p}_aFloor`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b8b0a2" /><stop offset="1" stopColor="#6f685e" /></linearGradient>
    </defs>
    <rect x={-300} y={-300} width={1680} height={1220} fill={`url(#${p}_aWall)`} />
    {/* far teller counter base */}
    <rect x={-300} y={520} width={1680} height={360} fill="#6e4d3a" />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-280 + i * 150} y={540} width={132} height={300} rx={4} fill="#7a5843" stroke="#5a3d2d" strokeWidth={4} />)}
    <rect x={-300} y={840} width={1680} height={50} fill="#3b2a22" />
    <rect x={-300} y={512} width={1680} height={14} fill="#d9d0c2" />
    {/* floor */}
    <rect x={-300} y={880} width={1680} height={1340} fill={`url(#${p}_aFloor)`} />
    {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${-600 + i * 150},2200 L${VPX + (-600 + i * 150 - VPX) * 0.12},880`} stroke="#8d8578" strokeWidth={3} opacity={0.6} />)}
    {[930, 1010, 1130, 1320].map((y, i) => <path key={i} d={`M-300,${y} L1380,${y}`} stroke="#8d8578" strokeWidth={3} opacity={0.5} />)}
    {/* other hostages seated far away (soft silhouettes, dignified) */}
    {[[90, 860, 1], [210, 870, 0.92], [300, 864, 0.96]].map(([x, y, s], i) => (
      <g key={i} transform={`translate(${x},${y}) scale(${s})`} opacity={0.75}>
        <ellipse cx={0} cy={6} rx={70} ry={10} fill="#2a2228" opacity={0.5} />
        <path d="M-50,0 C-52,-60 -40,-110 -34,-140 C-30,-170 30,-170 34,-140 C40,-110 52,-60 50,0 Z" fill={['#4a5568', '#6b4c4c', '#56614f'][i]} />
        <circle cx={0} cy={-190} r={36} fill={['#c99a7a', '#e0b392', '#b88466'][i]} />
        <path d="M-36,-196 C-40,-236 36,-240 36,-196 C20,-214 -20,-214 -36,-196 Z" fill={['#2c2420', '#5a4030', '#cfc6bb'][i]} />
        <path d="M-60,-30 C-30,-70 30,-70 60,-30 L60,0 L-60,0 Z" fill="#3a3a48" />
      </g>
    ))}
    {/* waiting chairs (undersides + chrome legs) */}
    {[620, 780, 940].map((x, i) => (
      <g key={i}>
        <rect x={x} y={690} width={140} height={26} rx={8} fill="#2f3b52" />
        <path d={`M${x + 16},716 L${x + 10},880 M${x + 124},716 L${x + 130},880`} stroke="#c9ced6" strokeWidth={8} />
      </g>
    ))}
    {/* plant */}
    <path d="M440,880 L452,790 L528,790 L540,880 Z" fill="#8a5a3c" />
    {[-60, -30, 0, 30, 60].map((a, i) => <path key={i} d={`M490,792 C${490 + a},${720 - Math.abs(a)} ${490 + a * 1.6},${650} ${490 + a * 2},${640 + (i % 2) * 30}`} stroke="#3f6a46" strokeWidth={14} strokeLinecap="round" fill="none" />)}
    {/* daylight on the far floor */}
    <BlindBeams y0={880 + sun * 120} n={4} h={40} gap={36} slope={90 + sun * 80} color="#ffd59a" o={0.9 - sun * 0.4} blend="screen" x0={300 - sun * 200} x1={1400} />
    {feet !== undefined ? (
      <g>
        {[0, 1, 2, 3].map((k) => {
          const x = -200 + ((feet * 9 + k * 330) % 1500), step = Math.sin(feet * 0.35 + k * 1.7);
          return <g key={k} transform={`translate(${x},860)`} opacity={0.85}>
            <path d={`M-30,0 L-24,-150 M30,0 L${24 + step * 14},-150`} stroke={k % 2 ? '#3a2e3a' : '#2a3040'} strokeWidth={26} strokeLinecap="round" />
            <path d={`M-46,0 L-6,0 L-10,-14 L-40,-16 Z M${14 + step * 20},${-Math.max(0, step) * 16} l40,0 l-4,-14 l-30,-2 z`} fill="#141016" />
          </g>;
        })}
      </g>
    ) : null}
  </g>
    {clock !== undefined ? (
      <g transform="translate(700,430)">
        <circle r={62} fill="#f4f1e8" stroke="#2f2a26" strokeWidth={9} />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d="M0,-52 L0,-42" stroke="#2f2a26" strokeWidth={5} transform={`rotate(${i * 30})`} />)}
        <path d="M0,0 L0,-36" stroke="#2f2a26" strokeWidth={7} strokeLinecap="round" transform={`rotate(${clock * 30})`} />
        <path d="M0,0 L0,-50" stroke="#2f2a26" strokeWidth={4} strokeLinecap="round" transform={`rotate(${clock * 360})`} />
        <circle r={6} fill="#2f2a26" />
      </g>
    ) : null}
  </g>
);

export const UnderDeskFG: React.FC<{ p: string; legs?: boolean }> = ({ p, legs = true }) => (
  <g>
    <defs>
      <linearGradient id={`${p}_aUnder`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b1416" /><stop offset="1" stopColor="#3a2b26" /></linearGradient>
      <linearGradient id={`${p}_aLeg`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3c4049" /><stop offset="0.35" stopColor="#a9afb8" /><stop offset="0.55" stopColor="#5b616c" /><stop offset="1" stopColor="#2b2e35" /></linearGradient>
    </defs>
    <g filter={`url(#${p}_dof2)`}>
      {/* desk underside, seen from below */}
      <path d="M-300,-300 L1380,-300 L1380,300 C1000,318 400,326 -300,312 Z" fill={`url(#${p}_aUnder)`} />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M-300,${-200 + i * 52} C200,${-190 + i * 54} 700,${-196 + i * 55} 1380,${-206 + i * 56}`} stroke="#2c2120" strokeWidth={6} fill="none" opacity={0.7} />)}
      {/* modesty panel / apron rail */}
      <path d="M-300,296 C400,312 1000,304 1380,286 L1380,352 C1000,372 400,378 -300,362 Z" fill="#4a352b" stroke={INK7} strokeWidth={6} />
      <path d="M-300,356 C400,372 1000,366 1380,346" stroke="#e7b77a" strokeWidth={6} fill="none" opacity={0.75} />
      {/* metal bracket + under-desk cable tray */}
      <path d="M180,320 L220,420 L260,420 L240,330 Z" fill="#555a63" stroke={INK7} strokeWidth={4} />
      <path d="M560,330 C620,400 700,410 760,360" stroke="#1d1a1c" strokeWidth={12} fill="none" strokeLinecap="round" />
    </g>
    <g filter={`url(#${p}_dof5)`}>
      {/* near desk leg (left) + far desk leg (right) */}
      {legs ? <>
      <rect x={150} y={330} width={92} height={1700} fill={`url(#${p}_aLeg)`} stroke={INK7} strokeWidth={6} />
      <rect x={930} y={350} width={58} height={1700} fill={`url(#${p}_aLeg)`} stroke={INK7} strokeWidth={5} opacity={0.95} />
      </> : null}
      {/* curly phone cord hanging */}
      <path d={Array.from({ length: 22 }, (_, i) => `${i === 0 ? 'M' : 'L'}${276 + Math.sin(i * 1.4) * 14},${360 + i * 20}`).join(' ')} stroke="#25262b" strokeWidth={7} fill="none" />
      {/* office chair base in the near corner */}
      <path d="M760,1960 L900,1820 L1100,1850 L1180,1980 Z" fill="#141215" />
      <circle cx={900} cy={1880} r={46} fill="#0d0b0c" />
    </g>
  </g>
);

/** Ambient + localized light for shot A (applied above BG+MG, below FG). */
export const UnderDeskLight: React.FC<{ p: string; shift?: number; beam?: number }> = ({ p, shift = 0, beam = 1 }) => (
  <g>
    <defs>
      <linearGradient id={`${p}_aDim`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#1f2236" stopOpacity={0.88} />
        <stop offset="0.36" stopColor="#33384f" stopOpacity={0.5} />
        <stop offset="0.7" stopColor="#33384f" stopOpacity={0.32} />
        <stop offset="1" stopColor="#1d1724" stopOpacity={0.7} />
      </linearGradient>
      <radialGradient id={`${p}_aGlow`} cx="0.62" cy="0.42" r="0.32"><stop offset="0" stopColor="#ffcf8f" stopOpacity={0.6} /><stop offset="1" stopColor="#ffcf8f" stopOpacity={0} /></radialGradient>
    </defs>
    <rect x={-300} y={-300} width={1680} height={2520} fill={`url(#${p}_aDim)`} style={{ mixBlendMode: 'multiply' }} />
    {/* warm daylight slicing under the desk through the blinds (from the right) */}
    <BlindBeams y0={690 + shift} n={3} h={50} gap={52} slope={150} color="#ffc983" o={0.95 * beam} blend="soft-light" x0={260} x1={1380} blur={`url(#${p}_soft4)`} />
    <BlindBeams y0={690 + shift} n={3} h={50} gap={52} slope={150} color="#ffb86e" o={0.1 * beam} blend="screen" x0={260} x1={1380} blur={`url(#${p}_soft4)`} />
    <rect x={-300} y={-300} width={1680} height={2520} fill={`url(#${p}_aGlow)`} style={{ mixBlendMode: 'soft-light' }} />
    {/* dust in the beam */}
    {Array.from({ length: 26 }, (_, i) => {
      const x = 640 + ((i * 97) % 420), y = 600 + ((i * 173) % 560);
      return <circle key={i} cx={x} cy={y} r={1.6 + (i % 3)} fill="#fff1d6" opacity={0.35 + (i % 4) * 0.12} />;
    })}
  </g>
);

// ============================================================ SHOT B — banking hall, seated against the teller counter
export const HallBG: React.FC<{ p: string }> = ({ p }) => (
  <g filter={`url(#${p}_dof2)`}>
    <defs>
      <linearGradient id={`${p}_bCeil`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a9adae" /><stop offset="1" stopColor="#d6d6d0" /></linearGradient>
      <linearGradient id={`${p}_bWin`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff0cf" /><stop offset="1" stopColor="#f3c98d" /></linearGradient>
    </defs>
    {/* ceiling with fluorescent panels in perspective (two switched off) */}
    <rect x={-300} y={-300} width={1680} height={720} fill={`url(#${p}_bCeil)`} />
    {[0, 1, 2].map((r) => [-1, 0, 1].map((c) => {
      const yy = [40, 210, 330][r], sc = [1, 0.62, 0.42][r], w = 230 * sc, x = VPX + c * 330 * sc - w / 2, off = (r === 1 && c === 1) || (r === 0 && c === -1);
      return <g key={`${r}${c}`}>
        <rect x={x} y={yy} width={w} height={44 * sc} rx={4} fill={off ? '#9a9c9c' : '#fbfdf8'} stroke="#7c7f80" strokeWidth={3} />
        {off ? null : <rect x={x - 20} y={yy - 10} width={w + 40} height={44 * sc + 30} rx={20} fill="#ffffff" opacity={0.25} />}
      </g>;
    }))}
    <path d="M-300,420 L1380,420" stroke="#8f8c84" strokeWidth={6} />
    {/* back office wall: walnut panelling */}
    <rect x={-300} y={420} width={1680} height={420} fill="#7b5a45" />
    {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-300 + i * 110} y={430} width={100} height={400} fill="#86634c" stroke="#5d412f" strokeWidth={3} />)}
    {/* wall clock (no specific time emphasised) */}
    <g transform="translate(770,520)">
      <circle r={52} fill="#f4f1e8" stroke="#2f2a26" strokeWidth={7} />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M0,-44 L0,-36`} stroke="#2f2a26" strokeWidth={4} transform={`rotate(${i * 30})`} />)}
      <path d="M0,0 L0,-30 M0,0 L22,10" stroke="#2f2a26" strokeWidth={5} strokeLinecap="round" />
    </g>
    {/* back desks with period CRT monitors */}
    {[160, 470, 920].map((x, i) => (
      <g key={i}>
        <rect x={x - 90} y={700} width={180} height={140} fill="#5c4536" />
        <rect x={x - 50} y={610} width={100} height={84} rx={8} fill="#cfc8b5" stroke="#5d564b" strokeWidth={4} />
        <rect x={x - 38} y={620} width={76} height={58} rx={6} fill={i === 1 ? '#3a4d5c' : '#2b3138'} />
        <rect x={x - 20} y={694} width={40} height={12} fill="#b5ae9c" />
      </g>
    ))}
    <rect x={600} y={600} width={90} height={240} fill="#8d9496" stroke="#596063" strokeWidth={4} />
    {[640, 700, 760].map((y) => <path key={y} d={`M610,${y} L680,${y}`} stroke="#596063" strokeWidth={4} />)}
    {/* left wall windows with venetian blinds (the key light source) */}
    <path d="M-300,-100 L120,140 L120,840 L-300,980 Z" fill="#b6b1a6" />
    {[[-260, 30, 60], [-60, 150, 100]].map(([x, top, w], i) => (
      <g key={i}>
        <path d={`M${x},${top} L${x + w},${top + w * 0.55} L${x + w},${top + 560 + (i ? -40 : 40)} L${x},${top + 640} Z`} fill={`url(#${p}_bWin)`} stroke="#6b665c" strokeWidth={5} />
        {Array.from({ length: 16 }, (_, k) => <path key={k} d={`M${x},${top + 30 + k * 38} L${x + w},${top + w * 0.55 + 28 + k * 33}`} stroke="#c8a776" strokeWidth={6} opacity={0.85} />)}
      </g>
    ))}
  </g>
);

export const HallCounter: React.FC<{ p: string }> = ({ p }) => (
  <g>
    <defs>
      <linearGradient id={`${p}_bFloor`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bdb4a6" /><stop offset="1" stopColor="#8e877b" /></linearGradient>
      <linearGradient id={`${p}_bGlass`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e7f2f2" stopOpacity={0.35} /><stop offset="1" stopColor="#9fc3c9" stopOpacity={0.12} /></linearGradient>
      <radialGradient id={`${p}_bPool`} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#f3f7f4" stopOpacity={0.55} /><stop offset="1" stopColor="#f3f7f4" stopOpacity={0} /></radialGradient>
    </defs>
    {/* glass partitions with teller windows */}
    <rect x={-300} y={470} width={1680} height={300} fill={`url(#${p}_bGlass)`} />
    {[-140, 200, 540, 880, 1220].map((x) => <rect key={x} x={x - 7} y={460} width={14} height={310} fill="#8f969a" stroke="#4f5559" strokeWidth={3} />)}
    {[30, 370, 710].map((x, i) => (
      <g key={x}>
        <rect x={x + 40} y={640} width={90} height={14} rx={7} fill="#2e3438" opacity={0.6} />
        <rect x={x + 60} y={492} width={52} height={40} rx={6} fill="#2a3b4a" stroke="#1d272f" strokeWidth={3} />
        <text x={x + 86} y={523} fill="#f2cf66" fontSize={28} fontFamily="Helvetica, Arial" fontWeight={700} textAnchor="middle">{i + 1}</text>
        <path d={`M${x + 20},500 L${x + 120},740`} stroke="#ffffff" strokeWidth={10} opacity={0.18} />
      </g>
    ))}
    <path d="M-300,470 L1380,470" stroke="#4f5559" strokeWidth={6} />
    {/* counter top (stone) */}
    <path d="M-300,770 L1380,770 L1380,812 L-300,812 Z" fill="#ddd5c8" stroke={INK7} strokeWidth={5} />
    <path d="M-300,778 L1380,778" stroke="#fffaf0" strokeWidth={4} opacity={0.8} />
    {/* counter front: laminated wood panels + kick plate */}
    <rect x={-300} y={812} width={1680} height={448} fill="#6a4532" />
    {Array.from({ length: 10 }, (_, i) => (
      <g key={i}>
        <rect x={-280 + i * 180} y={836} width={160} height={380} rx={6} fill="#744c38" stroke="#4e3022" strokeWidth={4} />
        <path d={`M${-264 + i * 180},852 L${-264 + i * 180},1200`} stroke="#8e6249" strokeWidth={4} opacity={0.7} />
      </g>
    ))}
    <rect x={-300} y={1226} width={1680} height={40} fill="#2c1f19" />
    <path d="M-300,812 L1380,812 M-300,1266 L1380,1266" stroke={INK7} strokeWidth={6} />
    {/* polished stone floor in perspective */}
    <rect x={-300} y={1266} width={1680} height={950} fill={`url(#${p}_bFloor)`} />
    <rect x={-300} y={1266} width={1680} height={120} fill="#3a2a22" opacity={0.32} />
    {Array.from({ length: 15 }, (_, i) => <path key={i} d={`M${-900 + i * 200},2400 L${VPX + (-900 + i * 200 - VPX) * 0.3},1266`} stroke="#a59c8e" strokeWidth={3} opacity={0.7} />)}
    {[1320, 1420, 1560, 1760, 2040].map((y) => <path key={y} d={`M-300,${y} L1380,${y}`} stroke="#a59c8e" strokeWidth={3} opacity={0.6} />)}
    {/* soft reflection of the counter on the polished floor */}
    <rect x={-300} y={1266} width={1680} height={60} fill="#6a4532" opacity={0.25} />
    <ellipse cx={560} cy={1520} rx={520} ry={150} fill={`url(#${p}_bPool)`} />
  </g>
);

export const HallLight: React.FC<{ p: string; stripes?: number }> = ({ p, stripes = 1 }) => (
  <g>
    <defs>
      <linearGradient id={`${p}_bDim`} x1="1" y1="0" x2="0" y2="0">
        <stop offset="0" stopColor="#3a4058" stopOpacity={0.55} />
        <stop offset="0.6" stopColor="#4a4f63" stopOpacity={0.25} />
        <stop offset="1" stopColor="#6b6a70" stopOpacity={0.05} />
      </linearGradient>
    </defs>
    <rect x={-300} y={-300} width={1680} height={2520} fill={`url(#${p}_bDim)`} style={{ mixBlendMode: 'multiply' }} />
    {/* blind stripes falling from the left windows across the counter, people and floor */}
    <BlindBeams y0={760} n={6} h={42} gap={46} slope={-260} color="#ffcb86" o={0.8 * stripes} blend="soft-light" x0={1380} x1={-300} blur={`url(#${p}_soft4)`} />
    <BlindBeams y0={760} n={6} h={42} gap={46} slope={-260} color="#ffbe78" o={0.07 * stripes} blend="screen" x0={1380} x1={-300} blur={`url(#${p}_soft4)`} />
  </g>
);

export const HallFG: React.FC<{ p: string }> = ({ p }) => (
  <g filter={`url(#${p}_dof9)`}>
    {/* queue stanchion (near-left) */}
    <rect x={190} y={1080} width={40} height={820} rx={12} fill="#596068" />
    <rect x={196} y={1080} width={10} height={820} fill="#aab2ba" opacity={0.7} />
    <ellipse cx={228} cy={1900} rx={110} ry={26} fill="#5d636b" />
    <path d="M228,1110 C90,1140 -30,1150 -320,1140 L-320,1180 C-30,1190 90,1180 228,1150 Z" fill="#26375f" />
    {/* side table edge + leaflets (near-right) */}
    <path d="M800,1640 L1400,1570 L1400,2200 L800,2200 Z" fill="#2a1f1a" />
    <path d="M800,1640 L1400,1570 L1400,1600 L800,1670 Z" fill="#5a4030" />
    <path d="M840,1622 L960,1608 L970,1622 L850,1636 Z" fill="#e9e4d6" />
  </g>
);
