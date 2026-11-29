// SHADO CLIPS V7 — exterior sets: Acassuso street (bank façade, electronics shop, kiosk, tipa trees, 2006 cars)
// in three times of day, police cordon variant, and the underground cross-section metaphor.
import React from 'react';
import { INK7 } from './GeometryV7';

export type TimeOfDay = 'morning' | 'afternoon' | 'dusk';
const SKY: Record<TimeOfDay, [string, string, string]> = {
  morning: ['#9cc6e6', '#d4e6ee', '#f3ead2'],
  afternoon: ['#a9bccb', '#d9d7cc', '#e8d6b4'],
  dusk: ['#3a3f6e', '#b0628a', '#f2a46a'],
};
const sr = (n: number) => { const x = Math.sin(n * 91.7 + 13.1) * 43758.5; return x - Math.floor(x); };

/** Organic tipa canopy: irregular cluster silhouette (many small lobes), mid-tones pushed to the light side,
 *  sparse leaf-cluster highlights and scalloped leaf texture — never a single circle. */
export const Canopy: React.FC<{ x: number; y: number; r: number; seed: number; c: [string, string, string]; lx?: number }> = ({ x, y, r, seed, c, lx = -1 }) => {
  const N = 30;
  const lobes = Array.from({ length: N }, (_, i) => {
    const a = sr(seed * 5 + i) * Math.PI * 2, d = Math.sqrt(sr(seed * 9 + i * 3)) ;
    const px = x + Math.cos(a) * r * 0.92 * d, py = y + Math.sin(a) * r * 0.56 * d + (sr(i + seed) - 0.5) * r * 0.1;
    return [px, py, r * (0.16 + sr(seed * 2 + i * 7) * 0.16)] as const;
  });
  return (
    <g>
      {lobes.map(([cx, cy, rr], i) => <ellipse key={`a${i}`} cx={cx} cy={cy + rr * 0.15} rx={rr * 1.15} ry={rr} fill={c[0]} />)}
      {lobes.map(([cx, cy, rr], i) => {
        const side = ((cx - x) * lx) / r - (cy - y) / r;
        return side > -0.35 ? <ellipse key={`b${i}`} cx={cx + lx * rr * 0.22} cy={cy - rr * 0.22} rx={rr * 0.86} ry={rr * 0.7} fill={c[1]} /> : null;
      })}
      {lobes.map(([cx, cy, rr], i) => {
        const side = ((cx - x) * lx) / r - (cy - y) / r;
        if (side < 0.25 || i % 2) return null;
        return <path key={`c${i}`} d={`M${cx + lx * rr * 0.5 - rr * 0.4},${cy - rr * 0.3} q${rr * 0.2},${-rr * 0.35} ${rr * 0.42},${-rr * 0.1} q${rr * 0.2},${-rr * 0.3} ${rr * 0.4},${rr * 0.05} q${rr * 0.1},${rr * 0.3} ${-rr * 0.3},${rr * 0.32} z`} fill={c[2]} opacity={0.9} />;
      })}
      {lobes.filter((_, i) => i % 3 === 0).map(([cx, cy, rr], i) => <path key={`d${i}`} d={`M${cx - rr * 0.6},${cy + rr * 0.4} q${rr * 0.3},${rr * 0.25} ${rr * 0.6},0 q${rr * 0.3},${rr * 0.25} ${rr * 0.6},0`} fill="none" stroke={c[0]} strokeWidth={3} opacity={0.8} />)}
    </g>
  );
};

const Tipa: React.FC<{ x: number; base: number; h: number; seed: number; tod: TimeOfDay }> = ({ x, base, h, seed, tod }) => {
  const c: [string, string, string] = tod === 'dusk' ? ['#2c3a34', '#3e5244', '#7a6a4e'] : ['#3f6a3a', '#5a8a48', '#9cbf6a'];
  return (
    <g>
      <path d={`M${x - 26},${base} C${x - 20},${base - h * 0.4} ${x - 30},${base - h * 0.7} ${x - 70},${base - h} M${x + 22},${base} C${x + 18},${base - h * 0.5} ${x + 30},${base - h * 0.75} ${x + 90},${base - h * 1.02} M${x},${base - h * 0.6} C${x + 4},${base - h * 0.8} ${x - 6},${base - h * 0.95} ${x + 10},${base - h * 1.1}`} stroke={tod === 'dusk' ? '#2a2220' : '#5a4232'} strokeWidth={30} fill="none" strokeLinecap="round" />
      <path d={`M${x - 26},${base} C${x - 20},${base - h * 0.4} ${x - 30},${base - h * 0.7} ${x - 70},${base - h}`} stroke="#806048" strokeWidth={8} fill="none" opacity={tod === 'dusk' ? 0.2 : 0.6} />
      <Canopy x={x} y={base - h * 1.05} r={h * 0.55} seed={seed} c={c} />
      <ellipse cx={x} cy={base + 4} rx={60} ry={12} fill="#000" opacity={0.25} />
      <rect x={x - 46} y={base - 6} width={92} height={14} rx={3} fill="#6d6458" opacity={0.7} />
    </g>
  );
};

export const Car2006: React.FC<{ x: number; y: number; c: string; police?: boolean; f?: number; flip?: boolean; s?: number }> = ({ x, y, c, police, f = 0, flip, s = 1 }) => {
  const on = Math.floor(f / 6) % 2 === 0;
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
      <ellipse cx={0} cy={6} rx={250} ry={20} fill="#000" opacity={0.35} />
      <path d="M-240,-30 C-246,-70 -230,-96 -190,-104 L-120,-110 C-90,-160 -60,-176 0,-178 L80,-176 C120,-174 150,-150 176,-112 L224,-104 C250,-98 258,-70 250,-30 Z" fill={police ? '#f4f4f2' : c} stroke={INK7} strokeWidth={6} strokeLinejoin="round" />
      {police ? <path d="M-240,-62 L250,-62 L250,-42 L-240,-42 Z" fill="#2a4a8a" /> : <path d="M-236,-60 L246,-60" stroke="#ffffff" strokeOpacity={0.35} strokeWidth={6} />}
      <path d="M-104,-110 C-80,-150 -56,-162 -8,-164 L-8,-112 Z M8,-164 L76,-162 C108,-160 130,-140 150,-112 L8,-112 Z" fill="#9fb8c8" stroke={INK7} strokeWidth={4} />
      <path d="M-80,-140 L-40,-160" stroke="#fff" strokeWidth={6} opacity={0.5} />
      {[-150, 150].map((wx) => <g key={wx}><circle cx={wx} cy={-22} r={42} fill="#1b1a1e" stroke={INK7} strokeWidth={5} /><circle cx={wx} cy={-22} r={20} fill="#8d9096" /></g>)}
      <rect x={232} y={-92} width={20} height={14} rx={3} fill="#fff4c8" />
      <rect x={-246} y={-90} width={14} height={14} rx={3} fill="#c0352f" />
      {police ? (
        <g>
          <rect x={-60} y={-196} width={120} height={18} rx={6} fill="#222" />
          <rect x={-58} y={-194} width={56} height={14} rx={5} fill={on ? '#ff3b3b' : '#5a1a1a'} />
          <rect x={2} y={-194} width={56} height={14} rx={5} fill={on ? '#2a3a6a' : '#3d8bff'} />
          <text x={-20} y={-74} fontFamily="Arial" fontWeight={900} fontSize={28} fill="#2a4a8a" transform="scale(1,1)">POLICÍA</text>
        </g>
      ) : null}
    </g>
  );
};

/** Police light wash on surroundings (blinking red/blue glow). */
export const PoliceGlow: React.FC<{ x: number; y: number; f: number; r?: number; o?: number }> = ({ x, y, f, r = 420, o = 0.5 }) => {
  const on = Math.floor(f / 6) % 2 === 0;
  return <circle cx={x} cy={y} r={r} fill={on ? '#ff3b4a' : '#3d7bff'} opacity={o} style={{ mixBlendMode: 'screen' }} filter="url(#ep6_glow)" />;
};

export const CrtTV: React.FC<{ x: number; y: number; w: number; screen: React.ReactNode; id: string }> = ({ x, y, w, screen, id }) => {
  const h = w * 0.78;
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 40} rx={16} fill="#3a3a40" stroke={INK7} strokeWidth={5} />
      <clipPath id={id}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#1b2430" />
        {screen}
        {Array.from({ length: Math.floor(h / 6) }, (_, i) => <rect key={i} x={-w / 2} y={-h / 2 + i * 6} width={w} height={2} fill="#000" opacity={0.18} />)}
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="url(#ep6_tvGlass)" />
      </g>
      <circle cx={w / 2 - 6} cy={h / 2 + 14} r={5} fill="#7cff8a" />
    </g>
  );
};

/** Tiny TV news picture of the surrounded branch. */
export const TvCordon: React.FC<{ w: number; f: number }> = ({ w, f }) => {
  const on = Math.floor(f / 6) % 2 === 0, h = w * 0.78;
  return (
    <g transform={`scale(${w / 400})`}>
      <rect x={-200} y={-160} width={400} height={320} fill="#cfc6b6" />
      <rect x={-160} y={-120} width={320} height={190} fill="#b8ab96" />
      <rect x={-60} y={-40} width={120} height={110} fill="#4a5a6a" />
      <rect x={-200} y={70} width={400} height={90} fill="#5d5d62" />
      <rect x={-180} y={60} width={110} height={40} rx={8} fill="#f4f4f2" /><rect x={-170} y={52} width={40} height={10} fill={on ? '#ff3b3b' : '#3d8bff'} />
      <rect x={80} y={64} width={110} height={40} rx={8} fill="#f4f4f2" /><rect x={110} y={56} width={40} height={10} fill={on ? '#3d8bff' : '#ff3b3b'} />
      <rect x={-200} y={110} width={400} height={50} fill="#c0272d" />
      <text x={-186} y={145} fontFamily="Arial" fontWeight={900} fontSize={30} fill="#fff">EN VIVO · ACASSUSO</text>
      {void h}
    </g>
  );
};

export const StreetDefs: React.FC<{ tod: TimeOfDay }> = ({ tod }) => (
  <defs>
    <linearGradient id="ep6_sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={SKY[tod][0]} /><stop offset="0.55" stopColor={SKY[tod][1]} /><stop offset="1" stopColor={SKY[tod][2]} />
    </linearGradient>
    <linearGradient id="ep6_tvGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0.22} /><stop offset="0.5" stopColor="#fff" stopOpacity={0} /></linearGradient>
    <linearGradient id="ep6_asph" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={tod === 'dusk' ? '#3d3a44' : '#5d5c60'} /><stop offset="1" stopColor={tod === 'dusk' ? '#26242c' : '#46454a'} /></linearGradient>
    <filter id="ep6_glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40" /></filter>
  </defs>
);

/** Background: sky, far rooftops, far trees, power lines. */
export const StreetBG: React.FC<{ tod: TimeOfDay; p: string }> = ({ tod, p }) => (
  <g filter={`url(#${p}_dof2)`}>
    <rect x={-2000} y={-1200} width={6000} height={2800} fill="url(#ep6_sky)" />
    {tod === 'dusk' ? <circle cx={1900} cy={560} r={90} fill="#ffd28a" opacity={0.9} /> : null}
    {[[-200, 80], [600, 40], [1500, 120], [2300, 60]].map(([x, y], i) => <g key={i} opacity={0.7}><ellipse cx={x} cy={y} rx={160} ry={34} fill="#fff" /><ellipse cx={x + 80} cy={y - 20} rx={110} ry={34} fill="#fff" /></g>)}
    {Array.from({ length: 18 }, (_, i) => {
      const x = -1400 + i * 260, w = 180 + sr(i) * 160, h = 220 + sr(i + 4) * 260;
      return <rect key={i} x={x} y={1160 - h} width={w} height={h + 200} fill={tod === 'dusk' ? '#4a4660' : '#b9b4b0'} opacity={0.75} />;
    })}
    {Array.from({ length: 22 }, (_, i) => <Canopy key={i} x={-1500 + i * 230} y={1060 - sr(i) * 80} r={150 + sr(i + 2) * 70} seed={i + 40} c={tod === 'dusk' ? ['#2c3446', '#38405a', '#585068'] : ['#7f9a78', '#93ac86', '#b5c79e']} />)}
    <path d="M-1500,520 Q-700,580 0,520 Q700,580 1400,520 Q2100,580 2800,520" stroke="#2a2a2e" strokeWidth={4} fill="none" opacity={0.6} />
    <path d="M-1500,560 Q-700,620 0,560 Q700,620 1400,560 Q2100,620 2800,560" stroke="#2a2a2e" strokeWidth={3} fill="none" opacity={0.5} />
  </g>
);

/** Midground: façades, sidewalk, street, trees, cars. y: façade base 1300, curb 1480. */
export const StreetMG: React.FC<{ tod: TimeOfDay; f: number; cordon?: boolean; tvScreen?: boolean; headline?: boolean }> = ({ tod, f, cordon, tvScreen, headline }) => {
  const dusk = tod === 'dusk';
  const winLit = dusk ? '#ffd27a' : '#9fb7c6';
  return (
    <g>
      {/* --- house with iron grille (left) */}
      <g>
        <rect x={-980} y={760} width={700} height={540} fill={dusk ? '#9a8070' : '#e6d4b8'} />
        <path d="M-1000,770 L-630,600 L-260,770 Z" fill="#a2553a" stroke={INK7} strokeWidth={6} />
        {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-960 + i * 90},${760 - (i < 4 ? i * 40 : (7 - i) * 40)} L${-940 + i * 90},770`} stroke="#7d3d27" strokeWidth={4} />)}
        <rect x={-900} y={880} width={220} height={240} fill={winLit} stroke={INK7} strokeWidth={5} />
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-890 + i * 24},880 L${-890 + i * 24},1120`} stroke="#2a2420" strokeWidth={5} />)}
        <rect x={-560} y={900} width={150} height={400} fill="#6a4a32" stroke={INK7} strokeWidth={5} />
        <circle cx={-430} cy={1110} r={8} fill="#d9b24a" />
        {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={-960 + sr(i) * 300} cy={780 + sr(i + 9) * 120} r={18 + sr(i + 3) * 14} fill={['#c23a7a', '#d9558f', '#9a2a62'][i % 3]} />)}
      </g>
      {/* --- electronics shop with CRT TVs in the window */}
      <g>
        <rect x={-300} y={820} width={560} height={480} fill={dusk ? '#7d7a82' : '#d2d0c8'} />
        <rect x={-300} y={820} width={560} height={70} fill="#2a4a7a" />
        <text x={-20} y={870} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={42} fill="#ffd24a" letterSpacing={6}>ELECTRO HOGAR</text>
        <rect x={-270} y={920} width={500} height={300} fill={dusk ? '#2a2c3a' : '#5a6672'} stroke={INK7} strokeWidth={6} />
        <rect x={-270} y={1140} width={500} height={80} fill="#4a3a30" />
        {tvScreen ? (
          <g>
            <CrtTV x={-170} y={1060} w={150} id="tvA" screen={<TvCordon w={150} f={f} />} />
            <CrtTV x={0} y={1040} w={180} id="tvB" screen={<TvCordon w={180} f={f + 3} />} />
            <CrtTV x={160} y={1070} w={130} id="tvC" screen={<TvCordon w={130} f={f + 5} />} />
          </g>
        ) : (
          <g>
            {[-170, 0, 160].map((tx, i) => <rect key={i} x={tx - 70} y={980} width={140} height={110} rx={12} fill="#3a3a40" stroke={INK7} strokeWidth={4} />)}
          </g>
        )}
        <path d="M-250,930 L-120,1210" stroke="#fff" strokeWidth={18} opacity={0.12} />
      </g>
      {/* --- the bank (two floors, stone base, glass doors, ATM) */}
      <g>
        <rect x={280} y={560} width={1000} height={740} fill={dusk ? '#8e8478' : '#e0d6c6'} stroke={INK7} strokeWidth={6} />
        <rect x={260} y={540} width={1040} height={40} fill="#c9bca8" stroke={INK7} strokeWidth={5} />
        {[340, 520, 700, 880, 1060].map((wx) => <g key={wx}>
          <rect x={wx} y={620} width={140} height={170} fill={dusk ? '#e9c27a' : '#8fa6b4'} stroke={INK7} strokeWidth={5} />
          {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${wx},${634 + i * 17} L${wx + 140},${634 + i * 17}`} stroke={dusk ? '#c99a52' : '#c9d3d8'} strokeWidth={5} />)}
        </g>)}
        <rect x={280} y={830} width={1000} height={70} fill="#7a2a2a" />
        <text x={780} y={882} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={50} fill="#f4ead6" letterSpacing={14}>BANCO</text>
        <rect x={280} y={900} width={1000} height={400} fill={dusk ? '#7a7268' : '#c9bfae'} />
        {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${280 + i * 92},900 L${280 + i * 92},1300`} stroke="#b0a593" strokeWidth={4} />)}
        {/* ATM niche */}
        <rect x={330} y={960} width={170} height={300} fill="#3a3c44" stroke={INK7} strokeWidth={5} />
        <rect x={350} y={990} width={130} height={90} fill="#5fa6c9" />
        <rect x={360} y={1100} width={110} height={60} fill="#8a8e96" />
        {/* glass doors */}
        <rect x={600} y={940} width={360} height={360} fill={dusk ? '#2a2a34' : '#6c7f8c'} stroke="#8d939a" strokeWidth={14} />
        <path d="M780,940 L780,1300" stroke="#8d939a" strokeWidth={12} />
        <path d="M640,960 L720,1280 M820,960 L900,1280" stroke="#fff" strokeWidth={14} opacity={0.12} />
        <rect x={760} y={1080} width={10} height={70} rx={4} fill="#d4d8dc" /><rect x={790} y={1080} width={10} height={70} rx={4} fill="#d4d8dc" />
        {/* planter */}
        <rect x={1010} y={1180} width={230} height={120} fill="#8a7a66" stroke={INK7} strokeWidth={5} />
        {Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx={1030 + i * 24} cy={1170 - sr(i) * 30} rx={26} ry={34} fill={i % 2 ? '#4a7a40' : '#5f9150'} />)}
      </g>
      {/* --- kiosk + bar */}
      <g>
        <rect x={1300} y={700} width={700} height={600} fill={dusk ? '#8a6a5a' : '#d9b99a'} />
        <rect x={1300} y={700} width={700} height={40} fill="#a2553a" />
        <rect x={1700} y={820} width={260} height={180} fill={winLit} stroke={INK7} strokeWidth={5} />
        <path d="M1690,800 L1980,800 L1990,840 L1680,840 Z" fill="#2f6a4a" stroke={INK7} strokeWidth={4} />
        <text x={1835} y={830} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={26} fill="#fff">BAR · CAFÉ</text>
        {/* kiosk booth */}
        <rect x={1340} y={960} width={300} height={340} fill="#2f5a3a" stroke={INK7} strokeWidth={6} />
        <rect x={1360} y={980} width={260} height={150} fill="#e9e4d6" />
        {Array.from({ length: 5 }, (_, i) => <g key={i}>
          <rect x={1366 + i * 50} y={990} width={44} height={60} fill={['#c0272d', '#2a5a9a', '#e8b23a', '#3a8a4a', '#8a2a6a'][i]} stroke={INK7} strokeWidth={2} />
          <rect x={1370 + i * 50} y={996} width={36} height={14} fill="#fff" opacity={0.8} />
        </g>)}
        <rect x={1366} y={1060} width={248} height={66} fill="#f4f1e6" stroke={INK7} strokeWidth={3} />
        <text x={1490} y={1084} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={16} fill="#222">DIARIO</text>
        <text x={1490} y={1114} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={headline ? 22 : 14} fill="#c0272d">{headline ? 'EL ROBO DEL SIGLO' : 'VERANO 2006'}</text>
        <text x={1490} y={1170} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={30} fill="#ffd24a">KIOSCO</text>
      </g>
      {/* --- sidewalk, curb, street */}
      <rect x={-2000} y={1300} width={6000} height={180} fill={dusk ? '#8a8078' : '#cfc6b8'} />
      {Array.from({ length: 60 }, (_, i) => <path key={i} d={`M${-2000 + i * 100},1300 L${-2040 + i * 100},1480`} stroke={dusk ? '#7a7068' : '#bdb3a4'} strokeWidth={3} />)}
      <path d="M-2000,1340 L4000,1340 M-2000,1400 L4000,1400" stroke={dusk ? '#7a7068' : '#bdb3a4'} strokeWidth={3} />
      <rect x={-2000} y={1480} width={6000} height={26} fill="#9a9288" stroke={INK7} strokeWidth={4} />
      <rect x={-2000} y={1506} width={6000} height={900} fill="url(#ep6_asph)" />
      {Array.from({ length: 30 }, (_, i) => <rect key={i} x={-2000 + i * 220} y={1760} width={120} height={14} fill="#e8e2c8" opacity={0.7} />)}
      {/* storm drain inlet in the curb */}
      <g transform="translate(1250,1482)">
        <rect x={-90} y={-4} width={180} height={30} rx={4} fill="#1a1a1e" stroke={INK7} strokeWidth={4} />
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-80 + i * 21} y={2} width={10} height={20} fill="#4a4a50" />)}
      </g>
      {/* trees */}
      {[[-700, 600], [180, 520], [1150, 610], [2050, 470]].map(([tx, h], i) => <Tipa key={i} x={tx} base={1440} h={h} seed={i * 13 + 5} tod={tod} />)}
      {/* parked cars */}
      {!cordon ? <><Car2006 x={-500} y={1640} c="#9a2f2f" /><Car2006 x={1700} y={1640} c="#3a5a7a" flip /></> : null}
      {cordon ? (
        <g>
          <Car2006 x={40} y={1660} c="#fff" police f={f} />
          <Car2006 x={1500} y={1650} c="#fff" police f={f + 4} flip />
          {/* cordon tape on posts */}
          {[200, 560, 1000, 1360].map((px) => <g key={px}><rect x={px - 8} y={1260} width={16} height={190} fill="#d9dce0" stroke={INK7} strokeWidth={3} /><ellipse cx={px} cy={1452} rx={30} ry={8} fill="#555" /></g>)}
          <path d="M200,1290 Q380,1310 560,1290 Q780,1314 1000,1290 Q1180,1310 1360,1290" stroke="#f2d22a" strokeWidth={18} fill="none" />
          <path d="M200,1290 Q380,1310 560,1290 Q780,1314 1000,1290 Q1180,1310 1360,1290" stroke="#1a1a1a" strokeWidth={18} fill="none" strokeDasharray="30 40" />
        </g>
      ) : null}
    </g>
  );
};

/** Dusk / night extras: street lamps glowing, lit windows glow. */
export const StreetLamps: React.FC<{ tod: TimeOfDay; xs?: number[] }> = ({ tod, xs = [-300, 640, 1600] }) => (
  <g>
    {xs.map((x) => <g key={x}>
      <rect x={x - 8} y={700} width={16} height={760} fill="#3a3a40" stroke={INK7} strokeWidth={3} />
      <path d={`M${x},710 C${x + 20},670 ${x + 80},660 ${x + 110},680`} stroke="#3a3a40" strokeWidth={12} fill="none" />
      <path d={`M${x + 86},676 L${x + 136},676 L${x + 126},700 L${x + 96},700 Z`} fill="#2a2a2e" />
      {tod === 'dusk' ? <><ellipse cx={x + 111} cy={704} rx={20} ry={8} fill="#fff2c4" /><path d={`M${x + 96},704 L${x + 126},704 L${x + 260},1480 L${x - 40},1480 Z`} fill="#ffdc8a" opacity={0.16} style={{ mixBlendMode: 'screen' }} /></> : null}
    </g>)}
  </g>
);

// ------------------------------------------------------------------- CROSS-SECTION (surface / underground)
const wavy = (y: number, amp: number, seed: number, x0 = -800, x1 = 1900) => {
  const pts: string[] = [];
  for (let k = 0; k <= 36; k++) {
    const x = x0 + ((x1 - x0) * k) / 36;
    const yy = y + Math.sin(k * 0.55 + seed) * amp + Math.sin(k * 1.7 + seed * 3) * amp * 0.35 + (sr(seed * 11 + k) - 0.5) * amp * 0.4;
    pts.push(`${x.toFixed(0)},${yy.toFixed(1)}`);
  }
  return pts;
};
const Stone: React.FC<{ x: number; y: number; r: number; seed: number; c: string }> = ({ x, y, r, seed, c }) => {
  const n = 6 + Math.floor(sr(seed) * 3);
  const d = Array.from({ length: n }, (_, k) => { const a = (k / n) * Math.PI * 2; const rr = r * (0.7 + sr(seed + k) * 0.45); return `${(x + Math.cos(a) * rr * 1.3).toFixed(1)},${(y + Math.sin(a) * rr).toFixed(1)}`; });
  return <g><polygon points={d.join(' ')} fill={c} stroke="#2a1c14" strokeWidth={3} /><path d={`M${x - r * 0.5},${y - r * 0.4} q${r * 0.4},${-r * 0.3} ${r * 0.8},0`} stroke="#ffffff" strokeOpacity={0.18} strokeWidth={4} fill="none" /></g>;
};
/** Organic soil: wavy strata bands, stones, tree roots reaching down, buried services with clamps. */
export const Underground: React.FC<{ f: number }> = ({ f }) => {
  const bands = [[946, 0, '#4d4a4c'], [990, 10, '#7a5a40'], [1110, 22, '#6a4a33'], [1290, 30, '#5a3d2a'], [1520, 34, '#4a3122'], [2140, 40, '#33231a'], [2500, 40, '#21160f']] as const;
  return (
    <g>
      <rect x={-800} y={900} width={2700} height={46} fill="#3a3a40" stroke={INK7} strokeWidth={5} />
      <rect x={-800} y={940} width={2700} height={2500} fill="#5a3d2a" />
      {bands.map(([y, amp, c], i) => {
        const top = wavy(y, amp, i + 2), next = i + 1 < bands.length ? wavy(bands[i + 1][0], bands[i + 1][1], i + 3) : ['1900,3400', '-800,3400'];
        return <polygon key={i} points={[...top, ...[...next].reverse()].join(' ')} fill={c} />;
      })}
      {bands.slice(1).map(([y, amp], i) => <polyline key={`l${i}`} points={wavy(y, amp, i + 3).join(' ')} fill="none" stroke="#2a1c14" strokeWidth={3} opacity={0.5} />)}
      {Array.from({ length: 46 }, (_, i) => <Stone key={i} x={-760 + sr(i * 3) * 2600} y={1000 + sr(i * 5 + 1) * 2200} r={8 + sr(i + 9) * 26} seed={i * 7} c={['#8a7460', '#6f6052', '#9a8a74', '#5f5248'][i % 4]} />)}
      {/* tree roots from the street trees */}
      {[-560, 1520].map((x, k) => (
        <g key={x} stroke="#3a2618" fill="none" strokeLinecap="round">
          {Array.from({ length: 7 }, (_, j) => {
            const dx = (j - 3) * 70 + (sr(j + k * 9) - 0.5) * 40, L = 220 + sr(j + k) * 260;
            return <path key={j} d={`M${x},946 C${x + dx * 0.3},${1000 + L * 0.3} ${x + dx},${1000 + L * 0.6} ${x + dx * 1.6},${946 + L}`} strokeWidth={14 - j % 3 * 4} />;
          })}
        </g>
      ))}
      {/* water main + gas line with clamps */}
      <path d="M-800,1336 C-200,1330 400,1346 1900,1334" stroke="#4a4f56" strokeWidth={26} fill="none" />
      <path d="M-800,1328 C-200,1322 400,1338 1900,1326" stroke="#8a9098" strokeWidth={4} fill="none" />
      {[-500, 0, 500, 1000, 1500].map((x) => <rect key={x} x={x - 10} y={1318} width={20} height={36} fill="#2f3338" />)}
      <circle cx={-200} cy={1140} r={36} fill="#c9a23a" stroke={INK7} strokeWidth={5} /><circle cx={-200} cy={1140} r={18} fill="#2a2c30" />
      <circle cx={1300} cy={1190} r={44} fill="#5a5f66" stroke={INK7} strokeWidth={5} /><circle cx={1300} cy={1190} r={22} fill="#2a2c30" />
      {void f}
    </g>
  );
};

/** World: surface line at y=900. Bank & cordon above; strata, pipes and a storm drain below (water flows). */
export const CrossSection: React.FC<{ f: number; boatX?: number | null; ringO?: number }> = ({ f, boatX, ringO = 1 }) => {
  const on = Math.floor(f / 6) % 2 === 0;
  const flow = (f * 3) % 120;
  return (
    <g>
      <defs>
        <linearGradient id="cs_sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a3f6e" /><stop offset="1" stopColor="#e89a6a" /></linearGradient>
        <linearGradient id="cs_earth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6a4a36" /><stop offset="0.5" stopColor="#4a3326" /><stop offset="1" stopColor="#1c1410" /></linearGradient>
        <linearGradient id="cs_water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a4a5a" /><stop offset="1" stopColor="#0e1a22" /></linearGradient>
      </defs>
      <rect x={-800} y={-600} width={2700} height={1500} fill="url(#cs_sky)" />
      {/* bank block + neighbours */}
      <rect x={-500} y={560} width={360} height={340} fill="#6a5f6e" />
      <rect x={1240} y={520} width={420} height={380} fill="#6a5f6e" />
      <rect x={240} y={430} width={600} height={470} fill="#8e8478" stroke={INK7} strokeWidth={6} />
      <rect x={240} y={560} width={600} height={50} fill="#7a2a2a" />
      <text x={540} y={597} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={36} fill="#f4ead6" letterSpacing={10}>BANCO</text>
      {[290, 420, 550, 680].map((x) => <rect key={x} x={x} y={460} width={90} height={80} fill="#e9c27a" stroke={INK7} strokeWidth={4} />)}
      <rect x={470} y={690} width={140} height={210} fill="#2a2a34" stroke="#8d939a" strokeWidth={8} />
      {/* police cars + cordon ring (the "cerco") */}
      {[-120, 1060].map((x, i) => <g key={x} transform={`translate(${x},880) scale(${i ? -0.6 : 0.6},0.6)`}>
        <path d="M-240,-30 C-246,-70 -230,-96 -190,-104 L-120,-110 C-90,-160 -60,-176 0,-178 L80,-176 C120,-174 150,-150 176,-112 L224,-104 C250,-98 258,-70 250,-30 Z" fill="#f4f4f2" stroke={INK7} strokeWidth={8} />
        <rect x={-58} y={-196} width={116} height={16} rx={5} fill={on !== !!i ? '#ff3b3b' : '#3d8bff'} />
        {[-150, 150].map((wx) => <circle key={wx} cx={wx} cy={-22} r={40} fill="#1b1a1e" />)}
      </g>)}
      <circle cx={-120} cy={760} r={260} fill={on ? '#ff3b4a' : '#3d7bff'} opacity={0.22} style={{ mixBlendMode: 'screen' }} filter="url(#ep6_glow)" />
      <circle cx={1060} cy={760} r={260} fill={on ? '#3d7bff' : '#ff3b4a'} opacity={0.22} style={{ mixBlendMode: 'screen' }} filter="url(#ep6_glow)" />
      <g opacity={ringO}>
        <ellipse cx={540} cy={900} rx={520} ry={70} fill="none" stroke="#f2d22a" strokeWidth={12} strokeDasharray="40 26" />
        {[90, 260, 820, 990].map((x) => <rect key={x} x={x - 6} y={790} width={12} height={110} fill="#d9dce0" />)}
      </g>
      <Underground f={f} />
      {/* storm drain (longitudinal section) */}
      <rect x={-800} y={1760} width={2700} height={320} fill="#2a2e34" stroke={INK7} strokeWidth={8} />
      <rect x={-800} y={1780} width={2700} height={280} fill="#1a1d22" />
      {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${-800 + i * 100},1780 L${-800 + i * 100},2060`} stroke="#2c3138" strokeWidth={6} />)}
      <rect x={-800} y={1950} width={2700} height={110} fill="url(#cs_water)" />
      {Array.from({ length: 26 }, (_, i) => <path key={i} d={`M${-800 + i * 120 + flow},${1966 + (i % 3) * 26} q30,-8 60,0`} stroke="#6fa0b4" strokeWidth={4} fill="none" opacity={0.6} />)}
      {boatX !== null && boatX !== undefined ? (
        <g transform={`translate(${boatX},${1952 + Math.sin(f * 0.2) * 4})`} opacity={0.9}>
          <path d="M-110,0 C-100,30 100,30 120,0 L110,-24 L-104,-24 Z" fill="#7a7a6a" stroke={INK7} strokeWidth={5} />
          <path d="M-104,-24 C-96,-40 100,-40 110,-24" fill="none" stroke="#9a9a86" strokeWidth={12} />
          <path d="M-90,-30 C-40,-36 40,-36 90,-30" fill="none" stroke="#c9c9b4" strokeWidth={3} opacity={0.6} />
        </g>
      ) : null}
      {Array.from({ length: 2 }, (_, r) => Array.from({ length: 40 }, (_, c) => <rect key={`${r}-${c}`} x={-800 + c * 70 + (r % 2) * 35} y={1764 + r * 26} width={66} height={22} fill="#3a3530" stroke="#25201c" strokeWidth={2} />))}
      <rect x={-800} y={1760} width={2700} height={320} fill="#000" opacity={0.25} />
      {/* faint light falling from the curb inlet */}
      <path d="M1180,946 L1260,946 L1300,1760 L1140,1760 Z" fill="#ffd08a" opacity={0.08} />
      <rect x={1180} y={900} width={80} height={46} fill="#111" />
    </g>
  );
};
