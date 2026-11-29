// SHADO CLIPS V7 — interior sets: vault of safe-deposit boxes, courtroom, investigators' office, kitchen.
// Each set exposes layers so characters live INSIDE them (back architecture / front occluders / light).
import React from 'react';
import { INK7 } from './GeometryV7';

const sr = (n: number) => { const x = Math.sin(n * 77.3 + 7.7) * 43758.5; return x - Math.floor(x); };
const blend = (m: string): React.CSSProperties => ({ mixBlendMode: m as React.CSSProperties['mixBlendMode'] });

/** A localized light pool (radial) — screen for emissive glow, soft-light for surface lighting. */
export const LightPool: React.FC<{ id: string; cx: number; cy: number; rx: number; ry: number; c: string; o: number; mode?: string }> = ({ id, cx, cy, rx, ry, c, o, mode = 'soft-light' }) => (
  <g style={blend(mode)} opacity={o}>
    <radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={1} /><stop offset="0.55" stopColor={c} stopOpacity={0.45} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient>
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${id})`} />
  </g>
);
/** Directional light shaft (window/door): soft polygon with gradient falloff. */
export const Shaft: React.FC<{ id: string; pts: string; c: string; o: number; x1?: number; y1?: number; x2?: number; y2?: number }> = ({ id, pts, c, o, x1 = 0, y1 = 0, x2 = 0, y2 = 1 }) => (
  <g style={blend('screen')} opacity={o}>
    <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}><stop offset="0" stopColor={c} stopOpacity={0.9} /><stop offset="1" stopColor={c} stopOpacity={0} /></linearGradient>
    <polygon points={pts} fill={`url(#${id})`} />
  </g>
);
export const Dim: React.FC<{ c: string; o: number }> = ({ c, o }) => <rect x={-1200} y={-1200} width={3500} height={4400} fill={c} opacity={o} style={blend('multiply')} />;

// ------------------------------------------------------------------ VAULT
/** Box grid on the back wall. open(i) 0..1 swings each door; items glint inside open boxes. */
export const VaultBG: React.FC<{ f: number; open: (i: number) => number; dark?: boolean; medalBox?: number }> = ({ f, open, dark, medalBox = 23 }) => {
  const cols = 12, rows = 9, bw = 96, bh = 66, x0 = -40, y0 = 360;
  return (
    <g>
      <rect x={-800} y={-400} width={2700} height={1600} fill={dark ? '#2a2e36' : '#8a9098'} />
      {Array.from({ length: 14 }, (_, i) => <rect key={i} x={-800 + i * 200} y={-400} width={190} height={1600} fill={dark ? '#30343c' : '#959ba3'} />)}
      {/* ceiling + fluorescent fixture */}
      <rect x={-800} y={-400} width={2700} height={620} fill={dark ? '#1e2128' : '#b4b8bc'} />
      <path d="M-800,220 L1900,220" stroke={INK7} strokeWidth={6} />
      <rect x={300} y={150} width={480} height={34} rx={6} fill={dark ? '#4a4e56' : '#f6faf8'} stroke={INK7} strokeWidth={4} />
      {/* box wall */}
      <rect x={x0 - 30} y={y0 - 30} width={cols * bw + 60} height={rows * bh + 60} fill="#6a7078" stroke={INK7} strokeWidth={8} />
      {Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => {
        const i = r * cols + c, x = x0 + c * bw, y = y0 + r * bh, o = Math.max(0, Math.min(1, open(i)));
        const doorW = (bw - 8) * (1 - o * 0.92);
        return (
          <g key={i}>
            <rect x={x + 4} y={y + 4} width={bw - 8} height={bh - 8} fill="#14161a" />
            {o > 0.05 && sr(i) > 0.35 ? <g>
              <rect x={x + 10} y={y + bh - 26} width={bw - 20} height={16} fill="#2a2420" />
              {i === medalBox ? <g><circle cx={x + bw / 2} cy={y + bh / 2} r={12} fill="#e2b04a" stroke="#7a5a1a" strokeWidth={3} /><path d={`M${x + bw / 2 - 20},${y + 10} L${x + bw / 2},${y + bh / 2 - 10} L${x + bw / 2 + 20},${y + 10}`} stroke="#d9a83a" strokeWidth={3} fill="none" /></g>
                : <circle cx={x + 20 + sr(i + 3) * 50} cy={y + bh - 26} r={4 + sr(i) * 3} fill="#f4d27a" opacity={0.6 + 0.4 * Math.sin(f * 0.3 + i)} />}
            </g> : null}
            <g transform={`translate(${x + 4},${y + 4})`}>
              <rect width={doorW} height={bh - 8} fill={o > 0.05 ? '#8f969e' : '#a9b0b8'} stroke="#4a4f56" strokeWidth={3} />
              {doorW > 40 ? <g>
                <circle cx={doorW * 0.34} cy={(bh - 8) / 2} r={6} fill="#3a3e44" />
                <circle cx={doorW * 0.66} cy={(bh - 8) / 2} r={6} fill="#3a3e44" />
                <rect x={doorW / 2 - 14} y={6} width={28} height={10} fill="#d9c27a" />
              </g> : null}
            </g>
          </g>
        );
      }))}
      {/* floor */}
      <rect x={-800} y={1010} width={2700} height={1400} fill={dark ? '#24262c' : '#7d8086'} />
      {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${-800 + i * 180},2400 L${540 + (-800 + i * 180 - 540) * 0.3},1010`} stroke={dark ? '#30333a' : '#6a6d73'} strokeWidth={4} />)}
      {[1080, 1200, 1400, 1700].map((y) => <path key={y} d={`M-800,${y} L1900,${y}`} stroke={dark ? '#30333a' : '#6a6d73'} strokeWidth={4} />)}
    </g>
  );
};
/** Sorting table in front of the box wall, with emptied trays (no tools, no people). */
export const VaultTable: React.FC<{ dark?: boolean }> = ({ dark }) => (
  <g>
    <ellipse cx={540} cy={1330} rx={420} ry={50} fill="#000" opacity={0.35} />
    <rect x={160} y={1150} width={760} height={30} fill={dark ? '#3a3e46' : '#c9ccd0'} stroke={INK7} strokeWidth={6} />
    <rect x={190} y={1180} width={20} height={150} fill="#4a4f56" /><rect x={870} y={1180} width={20} height={150} fill="#4a4f56" />
    {[[250, 1110, -6], [420, 1120, 4], [600, 1108, -2], [760, 1118, 8]].map(([x, y, r], i) => (
      <g key={i} transform={`translate(${x},${y}) rotate(${r})`}>
        <rect x={-70} y={-30} width={140} height={44} fill="#8f969e" stroke={INK7} strokeWidth={4} />
        <rect x={-62} y={-24} width={124} height={30} fill="#1d2024" />
      </g>
    ))}
    {[300, 500, 700].map((x) => <path key={x} d={`M${x},1146 l26,-10 l20,12 l-30,6 z`} fill="#efe6d0" stroke={INK7} strokeWidth={2.5} />)}
  </g>
);
/** Open round vault door (foreground left). */
export const VaultDoor: React.FC = () => (
  <g>
    <ellipse cx={-120} cy={760} rx={300} ry={460} fill="#5d636b" stroke={INK7} strokeWidth={10} />
    <ellipse cx={-120} cy={760} rx={240} ry={380} fill="#7a8088" stroke="#3a3e44" strokeWidth={8} />
    {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return <circle key={i} cx={-120 + Math.cos(a) * 270} cy={760 + Math.sin(a) * 420} r={18} fill="#9aa0a8" stroke={INK7} strokeWidth={4} />; })}
    <circle cx={-120} cy={760} r={80} fill="#4a4f56" stroke={INK7} strokeWidth={6} />
    {Array.from({ length: 4 }, (_, i) => <rect key={i} x={-130} y={600} width={20} height={320} fill="#9aa0a8" transform={`rotate(${i * 45},-120,760)`} />)}
  </g>
);

// ------------------------------------------------------------------ COURTROOM
export const CourtBG: React.FC<{ f: number; judges?: React.ReactNode }> = ({ f, judges }) => (
  <g>
    <rect x={-900} y={-500} width={2900} height={1600} fill="#6e4a34" />
    {Array.from({ length: 16 }, (_, i) => <g key={i}>
      <rect x={-880 + i * 180} y={560} width={164} height={420} fill="#7d5640" stroke="#563726" strokeWidth={5} />
      <rect x={-866 + i * 180} y={576} width={136} height={388} fill="none" stroke="#936a50" strokeWidth={3} />
    </g>)}
    <rect x={-900} y={540} width={2900} height={24} fill="#4d3022" />
    {/* tall windows with light */}
    {[-560, 1260].map((x) => <g key={x}>
      <rect x={x} y={-260} width={300} height={760} fill="#e9dcc0" stroke="#3a2418" strokeWidth={12} />
      <path d={`M${x + 150},-260 L${x + 150},500 M${x},120 L${x + 300},120`} stroke="#3a2418" strokeWidth={10} />
      <rect x={x - 30} y={-300} width={360} height={40} fill="#3a2418" />
      <path d={`M${x - 60},-280 C${x - 30},0 ${x - 70},300 ${x - 40},520 L${x - 10},520 C${x - 30},300 ${x + 10},0 ${x - 20},-280 Z`} fill="#7a1f2a" />
    </g>)}
    {/* emblem + clock on the back wall */}
    <circle cx={540} cy={60} r={80} fill="#a07a3a" stroke="#4d3022" strokeWidth={10} />
    <circle cx={540} cy={60} r={56} fill="#c9a85a" />
    <path d="M540,20 L560,60 L540,100 L520,60 Z" fill="#7a5a2a" />
    <g transform="translate(980,120)"><circle r={46} fill="#f2ece0" stroke="#3a2418" strokeWidth={7} /><path d={`M0,0 L0,-30 M0,0 L${Math.cos(f * 0.01) * 20},${Math.sin(f * 0.01) * 20}`} stroke="#222" strokeWidth={5} strokeLinecap="round" /></g>
    {judges}
    {/* raised tribunal bench */}
    <rect x={-60} y={340} width={1200} height={60} fill="#5a3826" stroke={INK7} strokeWidth={6} />
    <rect x={-40} y={400} width={1160} height={260} fill="#6a4430" stroke={INK7} strokeWidth={6} />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-20 + i * 192} y={420} width={170} height={220} fill="none" stroke="#86593e" strokeWidth={5} />)}
    {/* floor */}
    <rect x={-900} y={980} width={2900} height={1500} fill="#7a5a3e" />
    {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${-900 + i * 100},2500 L${540 + (-900 + i * 100 - 540) * 0.35},980`} stroke="#6a4a32" strokeWidth={4} />)}
    <rect x={-900} y={980} width={2900} height={14} fill="#4d3022" />
  </g>
);
/** Witness table + microphone (front occluder). x: centre. */
export const WitnessTable: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip }) => (
  <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
    <rect x={-260} y={-14} width={520} height={30} fill="#8a5c3e" stroke={INK7} strokeWidth={6} />
    <rect x={-240} y={16} width={480} height={200} fill="#6a4430" stroke={INK7} strokeWidth={6} />
    <rect x={-220} y={36} width={440} height={160} fill="none" stroke="#86593e" strokeWidth={4} />
    <path d="M-80,-14 L-80,-80 L-40,-130" stroke="#2a2a2e" strokeWidth={8} fill="none" strokeLinecap="round" />
    <ellipse cx={-36} cy={-140} rx={16} ry={22} fill="#1d1d22" transform="rotate(30,-36,-140)" />
    <ellipse cx={-80} cy={-14} rx={30} ry={8} fill="#2a2a2e" />
    <rect x={60} y={-30} width={120} height={18} fill="#f2ede2" stroke={INK7} strokeWidth={3} transform="rotate(-4,120,-20)" />
    <path d="M120,-40 l50,-6 l2,10 l-50,6 z" fill="#efe9dc" stroke={INK7} strokeWidth={2} />
  </g>
);
/** Public benches (front occluders). */
export const Bench: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <g>
    <rect x={x} y={y} width={w} height={34} fill="#7a4e34" stroke={INK7} strokeWidth={6} />
    <rect x={x} y={y + 34} width={w} height={120} fill="#5a3826" stroke={INK7} strokeWidth={6} />
    <path d={`M${x + 10},${y + 10} L${x + w - 10},${y + 10}`} stroke="#9a6a4a" strokeWidth={5} />
  </g>
);

// ------------------------------------------------------------------ INVESTIGATORS' OFFICE (night)
export const OfficeBG: React.FC<{ f: number; pinsT?: number }> = ({ f, pinsT = 1 }) => (
  <g>
    <rect x={-900} y={-500} width={2900} height={1600} fill="#46505a" />
    <rect x={-900} y={760} width={2900} height={240} fill="#3a4148" />
    <path d="M-900,760 L2000,760" stroke="#2a2e34" strokeWidth={8} />
    {/* window with blinds, city at night */}
    <rect x={-640} y={40} width={420} height={560} fill="#14203a" stroke="#2a2e34" strokeWidth={14} />
    {Array.from({ length: 14 }, (_, i) => <rect key={i} x={-620 + (i % 7) * 56} y={300 + Math.floor(i / 7) * 120 - sr(i) * 80} width={40} height={300} fill="#1f2c4a" />)}
    {Array.from({ length: 30 }, (_, i) => <rect key={`w${i}`} x={-610 + sr(i) * 370} y={330 + sr(i + 9) * 240} width={10} height={14} fill="#f2c96a" opacity={0.8} />)}
    {Array.from({ length: 16 }, (_, i) => <rect key={`b${i}`} x={-640} y={48 + i * 34} width={420} height={12} fill="#9aa4ae" opacity={0.85} />)}
    {/* cork board with cards, map and thread */}
    <rect x={-60} y={60} width={900} height={620} rx={8} fill="#b98a5a" stroke="#5a3a22" strokeWidth={14} />
    {Array.from({ length: 70 }, (_, i) => <circle key={i} cx={-40 + sr(i) * 860} cy={80 + sr(i + 3) * 580} r={3} fill="#8a6038" opacity={0.6} />)}
    <g>
      <rect x={260} y={110} width={330} height={250} fill="#e8e2d0" stroke={INK7} strokeWidth={4} />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M260,${130 + i * 30} L590,${120 + i * 32}`} stroke="#c9c0a8" strokeWidth={3} />)}
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${290 + i * 52},110 L${280 + i * 54},360`} stroke="#c9c0a8" strokeWidth={3} />)}
      <rect x={400} y={210} width={40} height={30} fill="#7a2a2a" />
      <path d="M418,190 L418,260" stroke="#2a5a9a" strokeWidth={6} />
    </g>
    {[[30, 120], [30, 400], [660, 140], [690, 420], [260, 430], [470, 470]].map(([x, y], i) => {
      const show = pinsT * 6 > i;
      return show ? <g key={i} transform={`rotate(${(sr(i) - 0.5) * 8},${x + 70},${y + 90})`}>
        <rect x={x} y={y} width={140} height={180} fill="#f4f1e8" stroke={INK7} strokeWidth={4} />
        <rect x={x + 14} y={y + 14} width={112} height={110} fill="#c7ccd2" />
        <circle cx={x + 70} cy={y + 60} r={26} fill="#8a929c" /><path d={`M${x + 30},${y + 124} C${x + 40},${y + 84} ${x + 100},${y + 84} ${x + 110},${y + 124} Z`} fill="#8a929c" />
        <text x={x + 70} y={y + 74} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={34} fill="#f4f1e8">?</text>
        {[146, 160].map((yy) => <path key={yy} d={`M${x + 16},${y + yy} L${x + 124},${y + yy}`} stroke="#9aa" strokeWidth={4} />)}
        <circle cx={x + 70} cy={y + 8} r={9} fill="#c0272d" stroke={INK7} strokeWidth={2} />
      </g> : null;
    })}
    <path d="M100,128 L428,236 L730,148 M100,408 L428,236 L760,428 M330,438 L428,236 L540,478" stroke="#c0272d" strokeWidth={4} fill="none" opacity={Math.min(1, pinsT * 1.2)} />
    {/* filing cabinet */}
    <rect x={1000} y={300} width={260} height={700} fill="#6a747e" stroke={INK7} strokeWidth={6} />
    {[330, 500, 670, 840].map((y) => <g key={y}><rect x={1020} y={y} width={220} height={150} fill="#7a848e" stroke="#4a525a" strokeWidth={4} /><rect x={1100} y={y + 20} width={60} height={14} rx={5} fill="#c9ced4" /></g>)}
    <rect x={1010} y={250} width={240} height={50} fill="#d9cfb8" stroke={INK7} strokeWidth={4} />
    {/* floor */}
    <rect x={-900} y={1000} width={2900} height={1500} fill="#3a3632" />
    {Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${-900 + i * 160},2500 L${540 + (-900 + i * 160 - 540) * 0.4},1000`} stroke="#45403b" strokeWidth={4} />)}
    {void f}
  </g>
);
/** Desk with banker's lamp, CRT, folders, phone, mug + optional evidence spread. y = desk top. */
export const OfficeDesk: React.FC<{ x: number; y: number; evidence?: number; tags?: boolean; plan?: number; f?: number }> = ({ x, y, evidence = 0, tags, plan = 0, f = 0 }) => (
  <g transform={`translate(${x},${y})`}>
    <ellipse cx={0} cy={420} rx={560} ry={40} fill="#000" opacity={0.35} />
    <rect x={-520} y={0} width={1040} height={40} fill="#5a3a26" stroke={INK7} strokeWidth={6} />
    <rect x={-500} y={40} width={1000} height={380} fill="#4a2e1e" stroke={INK7} strokeWidth={6} />
    {[-460, 120].map((dx) => <g key={dx}><rect x={dx} y={70} width={320} height={110} fill="#553524" stroke="#3a2216" strokeWidth={4} /><rect x={dx + 130} y={110} width={60} height={14} rx={5} fill="#c9a86a" /></g>)}
    {/* CRT monitor */}
    <g transform="translate(-330,-210)">
      <rect x={-120} y={-10} width={240} height={200} rx={16} fill="#d6cfbc" stroke={INK7} strokeWidth={5} />
      <rect x={-96} y={10} width={192} height={140} rx={10} fill="#1d3a4a" />
      <path d="M-80,30 L40,30 M-80,52 L10,52 M-80,74 L60,74" stroke="#7ad1e6" strokeWidth={6} opacity={0.6} />
      <rect x={-50} y={190} width={100} height={22} fill="#bdb6a2" stroke={INK7} strokeWidth={4} />
    </g>
    {/* banker's lamp */}
    <g transform="translate(300,-10)">
      <rect x={-60} y={-10} width={120} height={16} rx={6} fill="#b8933a" stroke={INK7} strokeWidth={4} />
      <rect x={-6} y={-120} width={12} height={110} fill="#b8933a" />
      <path d="M-90,-120 C-80,-160 80,-160 90,-120 Z" fill="#2f6a4a" stroke={INK7} strokeWidth={5} />
      <ellipse cx={0} cy={-118} rx={84} ry={10} fill="#fff3c8" />
    </g>
    {/* folders + mug + phone */}
    {[0, 1, 2, 3].map((i) => <rect key={i} x={-120 + i * 4} y={-24 - i * 12} width={200} height={14} rx={3} fill={['#d9c27a', '#c9a85a', '#e2d29a', '#b8933a'][i]} stroke={INK7} strokeWidth={3} />)}
    <g transform="translate(130,-46)"><path d="M-22,0 L-18,44 L18,44 L22,0 Z" fill="#e8e2d6" stroke={INK7} strokeWidth={4} /><path d="M20,10 C40,10 40,34 18,34" fill="none" stroke={INK7} strokeWidth={5} /></g>
    <g transform="translate(-480,-30)"><rect x={0} y={0} width={110} height={34} rx={8} fill="#2a2a2e" /><path d="M10,0 C10,-30 100,-30 100,0" stroke="#2a2a2e" strokeWidth={14} fill="none" /></g>
    {/* evidence: jewelry laid out with tags */}
    {evidence > 0 ? <g opacity={Math.min(1, evidence * 2)}>
      <rect x={-260} y={-14} width={520} height={16} fill="#e9e4d6" />
      {[[-200, 'cadena'], [-80, 'medalla'], [40, 'anillo'], [150, 'reloj']].map(([dx, k], i) => {
        const show = evidence * 4 > i;
        if (!show) return null;
        return <g key={i} transform={`translate(${dx},-10)`}>
          {k === 'cadena' ? <path d="M-40,0 C-30,-20 30,-20 40,0" fill="none" stroke="#e2b04a" strokeWidth={6} strokeDasharray="6 4" /> : null}
          {k === 'medalla' ? <g><circle cx={0} cy={-10} r={16} fill="#e2b04a" stroke="#7a5a1a" strokeWidth={3} /><path d="M-6,-14 L6,-14 M0,-20 L0,-4" stroke="#7a5a1a" strokeWidth={3} /></g> : null}
          {k === 'anillo' ? <ellipse cx={0} cy={-8} rx={14} ry={10} fill="none" stroke="#d9b24a" strokeWidth={6} /> : null}
          {k === 'reloj' ? <g><circle cx={0} cy={-10} r={14} fill="#f2ede2" stroke="#b8933a" strokeWidth={5} /><path d="M-22,-10 L-14,-10 M14,-10 L22,-10" stroke="#5a4030" strokeWidth={6} /></g> : null}
          {tags ? <g><path d="M10,-4 L40,26" stroke="#bbb" strokeWidth={2} /><rect x={30} y={22} width={46} height={22} rx={3} fill="#f4ecc8" stroke={INK7} strokeWidth={2} transform="rotate(14,30,22)" /></g> : null}
          <circle cx={-8} cy={-18} r={3} fill="#fff" opacity={0.6 + 0.4 * Math.sin(f * 0.3 + i)} />
        </g>;
      })}
    </g> : null}
    {/* bank floor plan reassembling from testimony sheets */}
    {plan > 0 ? <g>
      {Array.from({ length: 6 }, (_, i) => {
        const t = Math.max(0, Math.min(1, plan * 6 - i));
        const tx = -240 + (i % 3) * 160, ty = -12;
        const sx = tx + (sr(i) - 0.5) * 600 * (1 - t), sy = ty - 200 * (1 - t), rot = (sr(i + 2) - 0.5) * 60 * (1 - t);
        return <g key={i} transform={`translate(${sx},${sy}) rotate(${rot})`} opacity={0.3 + 0.7 * t}>
          <rect x={0} y={i < 3 ? -60 : 0} width={156} height={58} fill="#e9eef2" stroke="#2a5a9a" strokeWidth={3} />
          <path d={i < 3 ? 'M10,-50 L146,-50 L146,-10 L10,-10 Z' : 'M10,10 L80,10 L80,48 M100,10 L146,48'} stroke="#2a5a9a" strokeWidth={4} fill="none" />
        </g>;
      })}
    </g> : null}
  </g>
);

// ------------------------------------------------------------------ KITCHEN (Alicia's statement)
export const KitchenBG: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect x={-900} y={-500} width={2900} height={1600} fill="#e8dcc0" />
    {/* patterned tile backsplash */}
    <rect x={-900} y={500} width={2900} height={330} fill="#f4efe2" />
    {Array.from({ length: 30 }, (_, c) => Array.from({ length: 4 }, (_, r) => (
      <g key={`${c}-${r}`}>
        <rect x={-900 + c * 90} y={500 + r * 82} width={88} height={80} fill={(c + r) % 2 ? '#f4efe2' : '#e9e2cf'} stroke="#cfc4aa" strokeWidth={2} />
        <path d={`M${-856 + c * 90},${512 + r * 82} l12,28 l-12,28 l-12,-28 z`} fill="#3f7a8a" opacity={0.55} />
      </g>
    )))}
    {/* counter + cabinets */}
    <rect x={500} y={830} width={1500} height={40} fill="#b9a586" stroke={INK7} strokeWidth={5} />
    <rect x={500} y={870} width={1500} height={300} fill="#7a9a8a" stroke={INK7} strokeWidth={5} />
    {[540, 760, 980].map((x) => <rect key={x} x={x} y={890} width={200} height={260} fill="#86a696" stroke="#5a7a6a" strokeWidth={4} />)}
    {/* window with plants */}
    <rect x={560} y={120} width={420} height={360} fill="#cfe6ee" stroke="#f4f1e8" strokeWidth={18} />
    <path d="M770,120 L770,480 M560,300 L980,300" stroke="#f4f1e8" strokeWidth={12} />
    <rect x={540} y={470} width={460} height={24} fill="#f4f1e8" stroke={INK7} strokeWidth={4} />
    {[620, 760, 900].map((x, i) => <g key={x}><path d={`M${x - 26},470 L${x - 20},430 L${x + 20},430 L${x + 26},470 Z`} fill="#c0663a" stroke={INK7} strokeWidth={3} />
      {Array.from({ length: 5 }, (_, k) => <ellipse key={k} cx={x + (k - 2) * 12} cy={410 - (k % 2) * 16} rx={14} ry={26} fill={['#4a8a4a', '#5f9f5a', '#3f7a40'][(i + k) % 3]} transform={`rotate(${(k - 2) * 20},${x},430)`} />)}</g>)}
    {/* fridge with magnets, calendar, shelf with jars, radio */}
    <rect x={-700} y={160} width={330} height={840} rx={26} fill="#eef0ea" stroke={INK7} strokeWidth={6} />
    <path d="M-700,440 L-370,440" stroke={INK7} strokeWidth={5} />
    <rect x={-400} y={260} width={14} height={120} rx={6} fill="#bfc3c0" /><rect x={-400} y={480} width={14} height={180} rx={6} fill="#bfc3c0" />
    {[['#c0272d', -640, 220], ['#2a5a9a', -560, 300], ['#e8b23a', -480, 240]].map(([c, x, y], i) => <circle key={i} cx={Number(x)} cy={Number(y)} r={12} fill={String(c)} stroke={INK7} strokeWidth={3} />)}
    <g transform="translate(-240,140)">
      <rect x={0} y={0} width={180} height={240} fill="#fbfaf4" stroke={INK7} strokeWidth={4} />
      <rect x={0} y={0} width={180} height={50} fill="#c0272d" />
      <text x={90} y={34} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={24} fill="#fff">2006</text>
      {Array.from({ length: 20 }, (_, i) => <rect key={i} x={12 + (i % 5) * 32} y={64 + Math.floor(i / 5) * 40} width={24} height={26} fill={i === 12 ? '#f2cf66' : '#e9e4d6'} />)}
    </g>
    <rect x={120} y={260} width={320} height={16} fill="#8a5c3e" stroke={INK7} strokeWidth={3} />
    {[150, 220, 290, 360].map((x, i) => <rect key={x} x={x} y={200} width={50} height={60} rx={8} fill={['#e8b23a', '#c0663a', '#9fbf6a', '#e9e2cf'][i]} stroke={INK7} strokeWidth={3} />)}
    <g transform="translate(1200,770)"><rect x={0} y={0} width={180} height={60} rx={14} fill="#8a3a2a" stroke={INK7} strokeWidth={4} /><circle cx={140} cy={30} r={18} fill="#2a2a2a" /><rect x={20} y={14} width={80} height={30} fill="#e8d9a0" /></g>
    {/* floor */}
    <rect x={-900} y={1000} width={2900} height={1500} fill="#b98a6a" />
    {Array.from({ length: 16 }, (_, c) => Array.from({ length: 6 }, (_, r) => <rect key={`${c}${r}`} x={-900 + c * 180 + (r % 2) * 90} y={1000 + r * 120} width={176} height={116} fill={(c + r) % 2 ? '#c49576' : '#a87e5e'} opacity={0.6} />))}
    {void f}
  </g>
);
/** Kitchen table with oilcloth, mate + thermos, notebook. y = table top. */
export const KitchenTable: React.FC<{ x: number; y: number; f: number; writing?: number }> = ({ x, y, f, writing = 0 }) => (
  <g transform={`translate(${x},${y})`}>
    <ellipse cx={0} cy={380} rx={520} ry={36} fill="#000" opacity={0.3} />
    <path d="M-480,0 L480,0 L500,120 L-500,120 Z" fill="#e9dfc6" stroke={INK7} strokeWidth={6} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-470 + i * 80},6 L${-480 + i * 82},118`} stroke="#c0663a" strokeWidth={6} opacity={0.5} />)}
    {Array.from({ length: 3 }, (_, i) => <path key={`h${i}`} d={`M-490,${30 + i * 34} L490,${30 + i * 34}`} stroke="#c0663a" strokeWidth={6} opacity={0.4} />)}
    <rect x={-420} y={120} width={24} height={260} fill="#6a4430" /><rect x={396} y={120} width={24} height={260} fill="#6a4430" />
    {/* mate + bombilla + termo */}
    <g transform="translate(-120,-6)">
      <path d="M-30,0 C-40,-50 40,-50 30,0 Z" fill="#7a4a2a" stroke={INK7} strokeWidth={4} />
      <ellipse cx={0} cy={-36} rx={26} ry={8} fill="#5a7a3a" stroke={INK7} strokeWidth={3} />
      <path d="M6,-36 L24,-90" stroke="#c9ccd0" strokeWidth={6} strokeLinecap="round" />
    </g>
    <g transform="translate(-230,-4)">
      <rect x={-26} y={-150} width={52} height={150} rx={18} fill="#c0272d" stroke={INK7} strokeWidth={4} />
      <rect x={-20} y={-170} width={40} height={24} rx={6} fill="#2a2a2a" />
      <rect x={-18} y={-120} width={12} height={90} rx={6} fill="#fff" opacity={0.25} />
    </g>
    {/* officer's notebook + pen (writing anim) */}
    <g transform="translate(180,-6) rotate(-6)">
      <rect x={-90} y={-10} width={180} height={14} fill="#f4f1e8" stroke={INK7} strokeWidth={3} />
      {Array.from({ length: Math.floor(writing * 6) }, (_, i) => <path key={i} d={`M${-80 + (i % 3) * 50},-4 l36,0`} stroke="#2a3a6a" strokeWidth={3} />)}
    </g>
    {void f}
  </g>
);
