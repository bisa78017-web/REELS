// SHADO CLIPS V10 — Ep09 sets II (baked): Haitian commercial street (open / crisis), Caribbean map, Salvadoran air base,
// Cul-de-Sac plain road, international briefing room, vigil for the missing, damaged property (day after), San Salvador street.
import React from 'react';
import { INK7 } from '../v7/GeometryV7';
import { LeafClump } from '../v8/NatureV8';
import { Glow, MatDefs, pts, rr, Tex } from '../v9/KitV9';
import { registerStatic } from '../v9/StaticV9';

const B: [number, number, number, number] = [-400, -400, 1900, 3000];
const TREE = { dark: '#1e3a1e', mid: '#2e5a2a', light: '#4a7e3a', hi: '#8ab04a' };
const Sky: React.FC<{ id: string; c: [string, string, string] }> = ({ id, c }) => <g><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="0.6" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></linearGradient><rect x={-400} y={-400} width={1900} height={3000} fill={`url(#${id})`} /></g>;

/** Irregular 2–3 storey street building: balcony with rebar, shopfront (open stall or rolled shutter), hand-painted sign. */
const ShopHouse: React.FC<{ x: number; y: number; w: number; h: number; c: string; sign?: string; open: boolean; seed: number; s?: number }> = ({ x, y, w, h, c, sign, open, seed, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={0} y={-h} width={w} height={h} fill={c} stroke={INK7} strokeWidth={4} />
    <rect x={0} y={-h} width={w} height={h} filter="url(#hs_concrete)" opacity={0.55} style={{ mixBlendMode: 'multiply' }} />
    <rect x={0} y={-h * 0.42} width={w} height={h * 0.42} fill="#3a2a20" opacity={0.12} />
    {/* upper floor: windows with shutters, balcony slab + railing, rebar on the roof */}
    {Array.from({ length: Math.max(1, Math.floor(w / 110)) }, (_, k) => <g key={k}><rect x={24 + k * 110} y={-h + 50} width={56} height={80} fill="#2a2420" stroke={INK7} strokeWidth={3} /><rect x={24 + k * 110} y={-h + 50} width={20} height={80} fill={['#3a7a6a', '#a8443a', '#3a5a8a'][(seed + k) % 3]} stroke={INK7} strokeWidth={2} /></g>)}
    <rect x={-20} y={-h * 0.58} width={w + 40} height={16} fill="#b8b0a0" stroke={INK7} strokeWidth={3} />
    {Array.from({ length: Math.floor((w + 40) / 30) }, (_, k) => <line key={k} x1={-14 + k * 30} y1={-h * 0.58} x2={-14 + k * 30} y2={-h * 0.58 - 60} stroke="#3a3a3e" strokeWidth={4} />)}
    <line x1={-20} y1={-h * 0.58 - 60} x2={w + 20} y2={-h * 0.58 - 60} stroke="#3a3a3e" strokeWidth={5} />
    {rr(seed) < 0.6 ? Array.from({ length: 6 }, (_, k) => <line key={`rb${k}`} x1={20 + k * (w / 6)} y1={-h} x2={20 + k * (w / 6) + 4} y2={-h - 50} stroke="#6a3a2a" strokeWidth={4} />) : null}
    {rr(seed + 1) < 0.5 ? <g><rect x={w - 90} y={-h - 70} width={60} height={70} rx={10} fill="#1c1c1e" stroke={INK7} strokeWidth={3} /></g> : null}
    {/* shopfront */}
    {open ? <g>
      <rect x={20} y={-h * 0.38} width={w - 40} height={h * 0.38} fill="#2a2018" stroke={INK7} strokeWidth={3} />
      <path d={`M0,${-h * 0.4} L${w},${-h * 0.4} L${w + 30},${-h * 0.4 + 60} L-30,${-h * 0.4 + 60} Z`} fill={['#c83a3a', '#2a8ad8', '#e8a020', '#3a8a4a'][seed % 4]} stroke={INK7} strokeWidth={3} />
      {Array.from({ length: 5 }, (_, k) => <rect key={k} x={40 + k * ((w - 80) / 5)} y={-h * 0.38 + 80 + (k % 2) * 30} width={(w - 100) / 5} height={60} fill={['#f2c020', '#e8e4d8', '#a83a4a', '#4a8a5a', '#3a7ab0'][(k + seed) % 5]} stroke={INK7} strokeWidth={2} />)}
    </g> : <g>
      <rect x={20} y={-h * 0.38} width={w - 40} height={h * 0.38} fill="#6a6e74" stroke={INK7} strokeWidth={3} />
      {Array.from({ length: 14 }, (_, k) => <line key={k} x1={20} y1={-h * 0.38 + 8 + k * (h * 0.38 / 14)} x2={w - 20} y2={-h * 0.38 + 8 + k * (h * 0.38 / 14)} stroke="#4a4e54" strokeWidth={3} />)}
      <path d={`M${w * 0.3},${-h * 0.3} q40,-20 90,10 M${w * 0.4},${-h * 0.2} q30,12 70,-6`} stroke="#1c1c20" strokeWidth={5} fill="none" opacity={0.6} />
    </g>}
    {sign ? <g><rect x={30} y={-h * 0.5} width={w - 60} height={50} fill="#f4ece0" stroke={INK7} strokeWidth={3} /><text x={w / 2} y={-h * 0.5 + 36} fontSize={32} fontFamily="Georgia, serif" fontWeight="bold" fill={['#a8282a', '#1e4a8a', '#2a6a2a'][seed % 3]} textAnchor="middle">{sign}</text></g> : null}
  </g>
);
/** Port-au-Prince commercial street in perspective: irregular facades both sides, tangled overhead cables, poles, mango tree,
 *  vendors' umbrellas, street surface with potholes. `open` = busy trading day; false = shutters down (crisis). */
const HaitiStreet: React.FC<{ open: boolean }> = ({ open }) => {
  const L = [{ x: -420, w: 300, h: 560, c: '#e8b4a0', sign: 'BOUTIK' }, { x: -110, w: 240, h: 470, c: '#a8d0e0', sign: 'LOTRI' }, { x: 140, w: 200, h: 420, c: '#f2d890', sign: '' }];
  const R = [{ x: 680, w: 210, h: 430, c: '#b8dcc0', sign: 'FARMASI' }, { x: 900, w: 250, h: 500, c: '#e8a0a8', sign: '' }, { x: 1160, w: 340, h: 590, c: '#d8c8b0', sign: 'TI MACHANN' }];
  return (
    <g>
      <MatDefs p="hs" />
      <Sky id="hssky" c={open ? ['#7aaed0', '#c8dce4', '#ece8d8'] : ['#6a7a8a', '#a8b0b4', '#c8c4b8']} />
      {/* far hill with houses, then the street receding to a vanishing point */}
      <path d="M-400,900 C0,760 400,820 700,760 C1000,700 1300,780 1500,760 L1500,1250 L-400,1250 Z" fill="#6e8a64" />
      {Array.from({ length: 50 }, (_, i) => <rect key={i} x={-380 + rr(i) * 1860} y={860 + rr(i + 3) * 220} width={18 + rr(i) * 14} height={14 + rr(i + 1) * 10} fill={['#e8b4a0', '#a8d0e0', '#f2d890', '#d8c8b0', '#f4ece0'][i % 5]} opacity={0.85} />)}
      <polygon points="-400,2600 1500,2600 610,1250 470,1250" fill={open ? '#8a8478' : '#7a7670'} />
      <Tex p="hs" k="concrete" x={-400} y={1250} w={1900} h={1350} o={0.85} />
      {[[300, 1900, 120], [740, 1680, 70], [520, 2300, 150]].map(([x, y, r], i) => <g key={i}><ellipse cx={x} cy={y} rx={r} ry={r * 0.22} fill="#5a544c" /><ellipse cx={x - r * 0.2} cy={y - r * 0.04} rx={r * 0.6} ry={r * 0.1} fill="#a8b4b8" opacity={0.6} /></g>)}
      {/* receding facades on both sides (scaled toward the VP) */}
      {[...L.map((b, i) => ({ ...b, i, side: -1 })), ...R.map((b, i) => ({ ...b, i, side: 1 }))].sort((a, b) => Math.abs(b.x - 540) - Math.abs(a.x - 540)).reverse().map((b) => {
        const d = 1 - Math.min(1, Math.abs(b.x + b.w / 2 - 540) / 900), s = 1.4 - d * 0.9, y = 1250 + (1 - d) * 900;
        return <ShopHouse key={`${b.side}${b.i}`} x={b.side < 0 ? 540 - (540 - b.x) * s * 0.9 - b.w * s : 540 + (b.x - 540) * s * 0.9} y={y} w={b.w} h={b.h} c={b.c} sign={b.sign} open={open} seed={b.i * 3 + (b.side > 0 ? 7 : 0)} s={s} />;
      })}
      {/* tangled overhead cables + concrete poles with transformers */}
      {[[60, 1700], [1040, 1650], [380, 1340], [720, 1330]].map(([x, y], i) => <g key={i}><line x1={x} y1={y} x2={x} y2={y - 900 + i * 180} stroke="#8a847a" strokeWidth={20 - i * 3} /><rect x={x - 26 + (i % 2) * 20} y={y - 760 + i * 150} width={44 - i * 6} height={60 - i * 8} rx={8} fill="#5a5e66" stroke={INK7} strokeWidth={3} /></g>)}
      {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M60,${800 + k * 14} Q${380 + k * 20},${980 + k * 30} 1040,${850 + k * 12}`} stroke="#1c1c1c" strokeWidth={2 + (k % 3)} fill="none" />)}
      {Array.from({ length: 5 }, (_, k) => <path key={`c${k}`} d={`M380,${1000 + k * 12} Q${560},${1060 + k * 14} 720,${1010 + k * 10}`} stroke="#1c1c1c" strokeWidth={1.5} fill="none" />)}
      <LeafClump x={1280} y={1300} r={260} n={26} seed={7} g={TREE} /><rect x={1270} y={1300} width={30} height={500} fill="#4a3a2a" />
      {/* vendors (open day): umbrellas, crates, produce; crisis: debris, burned tyre, empty street */}
      {open ? [[200, 1980, '#e83a3a'], [860, 1900, '#2a8ad8'], [560, 1560, '#f2c020']].map(([x, y, c], i) => { const s = Number(y) / 2000; return <g key={i} transform={`translate(${x},${y}) scale(${s})`}><path d="M0,-260 L0,0" stroke="#3a3a3e" strokeWidth={8} /><path d="M-170,-250 Q0,-340 170,-250 Z" fill={String(c)} stroke={INK7} strokeWidth={4} />{[-120, -40, 40, 120].map((cx2, k) => <g key={k}><path d={`M${cx2 - 36},-60 L${cx2 + 36},-60 L${cx2 + 28},0 L${cx2 - 28},0 Z`} fill="#a87a48" stroke={INK7} strokeWidth={2} />{[0, 1, 2].map((q) => <circle key={q} cx={cx2 - 18 + q * 18} cy={-70} r={14} fill={['#e8a020', '#c83a2a', '#5a9a3a'][(k + q) % 3]} stroke={INK7} strokeWidth={1.5} />)}</g>)}</g>; })
        : <g>{[[260, 2000], [820, 1820], [560, 2300]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={70} ry={26} fill="#1c1c1e" /><ellipse cx={x} cy={y} rx={34} ry={12} fill="#4a4a4e" /><path d={`M${x - 60},${y - 10} q20,-50 0,-100 q-20,-40 10,-90`} stroke="#5a5a60" strokeWidth={26} fill="none" opacity={0.25} strokeLinecap="round" /></g>)}
          {Array.from({ length: 30 }, (_, i) => <rect key={i} x={-200 + rr(i) * 1400} y={1700 + rr(i + 3) * 800} width={10 + rr(i) * 30} height={6 + rr(i + 1) * 14} fill="#6a5e52" transform={`rotate(${rr(i + 2) * 90},${-200 + rr(i) * 1400},${1700 + rr(i + 3) * 800})`} />)}</g>}
      <Glow p="hs" x={540} y={1200} rx={700} ry={300} c={open ? '#fff4d8' : '#c8ccd0'} o={0.25} />
      <Tex p="hs" k="grainy" x={-400} y={-400} w={1900} h={3000} o={0.22} />
    </g>
  );
};
export const HT_STREET = registerStatic('ep09_htstreet_v1', { b: B, blur: 10, C: () => <HaitiStreet open /> });
export const HT_STREET_CRISIS = registerStatic('ep09_htstreet_crisis_v1', { b: B, blur: 10, C: () => <HaitiStreet open={false} /> });

// ---------------------------------------------------------------- MAP: Central America & the Caribbean (equirectangular, simplified coastlines)
export const MAP_PROJ = (lon: number, lat: number): [number, number] => [540 + (lon + 80.5) * 52, 1050 - (lat - 16) * 52];
const poly = (q: Array<[number, number]>) => q.map(([lo, la]) => MAP_PROJ(lo, la).map((v) => v.toFixed(1)).join(',')).join(' ');
export const GEO = {
  mainland: [[-98, 26], [-97.5, 22], [-97, 19.5], [-96, 19], [-94.5, 18.3], [-92, 18.6], [-91, 18.8], [-90.4, 21], [-88, 21.5], [-87, 21.4], [-87.5, 19], [-88.2, 17.6], [-88.3, 16], [-87.6, 15.8], [-85, 16], [-83.2, 15], [-83.6, 12.5], [-83.7, 11], [-82.5, 9.5], [-81, 8.8], [-79.5, 9.6], [-78, 9.2], [-76.5, 8.3], [-75.5, 10.5], [-74.2, 11.2], [-72.2, 11.9], [-71, 12.4], [-70, 11.6], [-68.4, 10.6], [-66, 10.6], [-64, 10.6], [-62, 10.7], [-60, 8.5], [-58, 6], [-58, 0], [-80, 0], [-80, 2], [-78.8, 1.5], [-77.5, 4], [-77.4, 7.5], [-78.4, 8.4], [-80, 7.4], [-81, 7.8], [-83, 8.3], [-84.8, 9.8], [-85.8, 10.8], [-86.5, 12.3], [-87.6, 13.1], [-88.8, 13.2], [-90.1, 13.8], [-91.4, 14], [-92.3, 14.6], [-94.5, 16.2], [-96.5, 15.7], [-98.5, 16.3], [-101, 17.4], [-103.5, 18.4], [-105.6, 20.4], [-105.5, 23], [-108, 26], [-109, 27]] as Array<[number, number]>,
  florida: [[-87.5, 30.4], [-84.5, 30], [-83, 29], [-82.6, 27.5], [-81.7, 25.9], [-80.4, 25.2], [-80, 26.8], [-80.6, 28.5], [-81.4, 30.7], [-81.5, 32], [-84, 32], [-87.5, 32]] as Array<[number, number]>,
  cuba: [[-84.9, 21.9], [-83.5, 22.9], [-82, 23.2], [-80, 23.1], [-77.6, 21.8], [-75.6, 21], [-74.2, 20.2], [-75.8, 19.9], [-77.7, 19.9], [-78.4, 21.6], [-80.6, 21.8], [-82.5, 22.3], [-84, 21.9]] as Array<[number, number]>,
  jamaica: [[-78.3, 18.4], [-77.2, 18.5], [-76.2, 18.2], [-76.8, 17.9], [-78, 18.1]] as Array<[number, number]>,
  haiti: [[-74.4, 18.4], [-73.4, 18.5], [-72.4, 18.6], [-72.8, 19.0], [-72.8, 19.6], [-73.4, 19.8], [-72.6, 19.9], [-71.7, 19.7], [-71.75, 19.2], [-71.7, 18.4], [-71.95, 18.1], [-72.9, 18.15], [-73.9, 18.0], [-74.4, 18.3]] as Array<[number, number]>,
  dr: [[-71.7, 19.7], [-70.6, 19.8], [-69.8, 19.6], [-69.2, 19.1], [-68.4, 18.6], [-68.6, 18.2], [-69.6, 18.4], [-70.5, 18.2], [-71.1, 17.6], [-71.7, 18.1], [-71.7, 18.4], [-71.75, 19.2]] as Array<[number, number]>,
  pr: [[-67.2, 18.5], [-65.6, 18.4], [-65.7, 18.0], [-67.2, 18.0]] as Array<[number, number]>,
  elsalvador: [[-90.1, 13.8], [-89.4, 14.4], [-88.5, 14.2], [-87.8, 13.9], [-87.7, 13.3], [-88.8, 13.2]] as Array<[number, number]>,
};
export const SAN_SALVADOR: [number, number] = [-89.19, 13.69];
export const PORT_AU_PRINCE: [number, number] = [-72.34, 18.54];
const MapBase: React.FC = () => (
  <g>
    <MatDefs p="mp" />
    <radialGradient id="mpsea" cx="0.5" cy="0.45" r="0.8"><stop offset="0" stopColor="#1c3a5a" /><stop offset="1" stopColor="#0a1828" /></radialGradient>
    <rect x={-400} y={-400} width={1900} height={3000} fill="url(#mpsea)" />
    {Array.from({ length: 24 }, (_, i) => { const [x] = MAP_PROJ(-110 + i * 5, 0); return <line key={`lo${i}`} x1={x} y1={-400} x2={x} y2={2600} stroke="#4a7aa0" strokeOpacity={0.12} strokeWidth={2} />; })}
    {Array.from({ length: 16 }, (_, i) => { const [, y] = MAP_PROJ(0, 0 + i * 5); return <line key={`la${i}`} x1={-400} y1={y} x2={1500} y2={y} stroke="#4a7aa0" strokeOpacity={0.12} strokeWidth={2} />; })}
    {(['mainland', 'florida', 'cuba', 'jamaica', 'pr'] as const).map((k) => <polygon key={k} points={poly(GEO[k])} fill="#3a4a46" stroke="#8ab0b0" strokeWidth={3} strokeLinejoin="round" />)}
    <polygon points={poly(GEO.elsalvador)} fill="#2a5ab0" stroke="#e8f0ff" strokeWidth={4} strokeLinejoin="round" />
    <polygon points={poly(GEO.dr)} fill="#5a6a64" stroke="#c8dcdc" strokeWidth={3} strokeLinejoin="round" />
    <polygon points={poly(GEO.haiti)} fill="#3a8a5a" stroke="#e8fff0" strokeWidth={4} strokeLinejoin="round" />
    <Tex p="mp" k="grainy" x={-400} y={-400} w={1900} h={3000} o={0.3} />
    {[['MÉXICO', -100, 20.5, 34], ['CUBA', -79, 22.3, 26], ['JAMAICA', -77.4, 17.4, 18], ['REP. DOMINICANA', -70.1, 19.1, 18], ['HAITÍ', -72.9, 19.15, 22], ['EL SALVADOR', -88.9, 12.7, 22], ['GUATEMALA', -90.6, 15.6, 18], ['HONDURAS', -86.8, 14.9, 18], ['NICARAGUA', -85.2, 12.9, 18], ['COLOMBIA', -74, 6, 26], ['VENEZUELA', -66, 7.5, 26], ['Mar Caribe', -76, 14.5, 30], ['Océano Pacífico', -95, 10, 28], ['Golfo de México', -90.5, 25, 26]].map(([t, lo, la, fs]) => { const [x, y] = MAP_PROJ(Number(lo), Number(la)); return <text key={String(t)} x={x} y={y} fontSize={Number(fs)} fontFamily="Georgia, serif" fill={String(t).startsWith('Mar') || String(t).startsWith('Océ') || String(t).startsWith('Golfo') ? '#7aa8c8' : '#e8e8e0'} textAnchor="middle" fontStyle={String(t).startsWith('Mar') || String(t).startsWith('Océ') || String(t).startsWith('Golfo') ? 'italic' : 'normal'} letterSpacing={1.5}>{t}</text>; })}
  </g>
);
export const MAP = registerStatic('ep09_map_v1', { b: B, C: MapBase });

// ---------------------------------------------------------------- SALVADORAN AIR BASE (dawn): tarmac, transport aircraft, hangars, volcano
export const AIRBASE = registerStatic('ep09_airbase_v1', { b: B, blur: 10, C: () => (
  <g>
    <MatDefs p="ab" />
    <Sky id="absky" c={['#3a5a8a', '#e8b890', '#f8e0b0']} />
    <path d="M-400,1100 L200,1100 C350,880 520,740 640,720 C760,740 920,880 1100,1100 L1500,1100 L1500,1300 L-400,1300 Z" fill="#5a6a7a" opacity={0.8} />
    <path d="M560,760 C600,740 680,740 720,760" stroke="#4a5a6a" strokeWidth={14} fill="none" />
    {[[-300, 1220, 420], [500, 1240, 360]].map(([x, y, w], i) => <g key={i}><path d={`M${x},${y} L${x},${y - 140} Q${x + w / 2},${y - 260} ${x + w},${y - 140} L${x + w},${y} Z`} fill="#8a9098" stroke={INK7} strokeWidth={4} /><rect x={x + w * 0.2} y={y - 120} width={w * 0.6} height={120} fill="#2a2c30" /></g>)}
    <rect x={-400} y={1240} width={1900} height={1400} fill="#8a8a84" /><Tex p="ab" k="concrete" x={-400} y={1240} w={1900} h={1400} o={0.8} />
    <path d="M-400,1700 L1500,1600" stroke="#f2c020" strokeWidth={10} /><path d="M-400,2200 L1500,2050" stroke="#f4f4f0" strokeWidth={14} strokeDasharray="120 80" />
    {/* twin-engine transport aircraft (generic) */}
    <g transform="translate(780,1560) scale(1.1)"><path d="M-420,-60 C-420,-120 -360,-150 -280,-150 L360,-150 C420,-150 460,-120 470,-90 L470,-40 C440,-10 380,0 300,0 L-360,0 C-400,0 -420,-30 -420,-60 Z" fill="#7a8478" stroke={INK7} strokeWidth={5} /><path d="M300,-150 L420,-330 L470,-330 L440,-150 Z" fill="#6a7468" stroke={INK7} strokeWidth={4} /><path d="M-160,-120 L260,-110 L240,-90 L-170,-100 Z" fill="#5a6458" stroke={INK7} strokeWidth={3} />{[-60, 120].map((x) => <g key={x}><rect x={x - 40} y={-120} width={80} height={44} rx={16} fill="#4a524a" stroke={INK7} strokeWidth={3} /><ellipse cx={x - 44} cy={-98} rx={8} ry={70} fill="#c8ccd0" opacity={0.5} /></g>)}{Array.from({ length: 8 }, (_, k) => <circle key={k} cx={-300 + k * 60} cy={-100} r={10} fill="#2a3a48" />)}<path d="M-380,-80 C-400,-110 -380,-140 -330,-144" fill="#2a3a48" /><path d="M-200,0 L-210,40 M200,0 L210,40" stroke="#2a2c30" strokeWidth={10} /><circle cx={-210} cy={48} r={14} fill="#1c1c20" /><circle cx={210} cy={48} r={14} fill="#1c1c20" /></g>
    <Glow p="ab" x={900} y={900} rx={700} ry={400} c="#ffd8a0" o={0.3} />
    <Tex p="ab" k="grainy" x={-400} y={-400} w={1900} h={3000} o={0.2} />
  </g>) });

// ---------------------------------------------------------------- CUL-DE-SAC PLAIN ROAD (dusk): flat fields, mountains, dirt road, scrub
export const PLAIN = registerStatic('ep09_plain_v1', { b: B, blur: 10, C: () => (
  <g>
    <MatDefs p="pl" />
    <Sky id="plsky" c={['#2a3458', '#9a7a7a', '#e8a878']} />
    <path d="M-400,1000 C-100,860 200,900 400,820 C620,740 900,820 1100,780 C1300,750 1400,820 1500,800 L1500,1150 L-400,1150 Z" fill="#4a4a5e" />
    <rect x={-400} y={1150} width={1900} height={1500} fill="#8a7a54" /><Tex p="pl" k="concrete" x={-400} y={1150} w={1900} h={1500} o={0.7} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M-400,${1200 + i * 60 + i * i * 6} L1500,${1190 + i * 60 + i * i * 6}`} stroke="#6a5e3e" strokeWidth={3} opacity={0.5} />)}
    <polygon points="380,2600 760,2600 600,1160 560,1160" fill="#b0a07a" /><Tex p="pl" k="grainy" x={380} y={1160} w={380} h={1440} o={0.6} />
    {Array.from({ length: 18 }, (_, i) => { const t = rr(i), x = i % 2 ? 620 + t * 900 : 520 - t * 900, y = 1180 + t * 1100; return <LeafClump key={i} x={x} y={y} r={30 + t * 90} n={10} seed={i * 5} g={{ dark: '#2e3a22', mid: '#4a5a32', light: '#6a7a42', hi: '#9aa060' }} />; })}
    <Glow p="pl" x={700} y={1000} rx={800} ry={260} c="#ffb880" o={0.3} />
  </g>) });

// ---------------------------------------------------------------- BRIEFING ROOM (international organisation, generic — no real emblem)
export const BRIEFING = registerStatic('ep09_briefing_v1', { b: B, blur: 12, C: () => (
  <g>
    <MatDefs p="br" />
    <rect x={-400} y={-400} width={1900} height={3000} fill="#2a5a8a" />
    {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${-400 + i * 66},-400 C${-380 + i * 66},300 ${-420 + i * 66},900 ${-400 + i * 66},1500`} stroke="#1e4a78" strokeWidth={30} fill="none" opacity={0.6} />)}
    <g transform="translate(540,620)"><circle r={120} fill="none" stroke="#e8f0f8" strokeWidth={5} opacity={0.75} /><path d="M-90,40 Q0,-120 90,40" stroke="#e8f0f8" strokeWidth={4} fill="none" opacity={0.75} /><path d="M-120,0 L120,0 M0,-120 L0,120" stroke="#e8f0f8" strokeWidth={3} opacity={0.5} /></g>
    {Array.from({ length: 7 }, (_, i) => <g key={`fl${i}`} transform={`translate(${60 + i * 160},1280)`}><rect x={-4} y={-560} width={8} height={560} fill="#c8a050" /><path d={`M4,-550 C40,-500 34,-300 20,-160 L-16,-160 C-8,-300 -24,-500 4,-550 Z`} fill={['#c83a3a', '#2a5ab0', '#2a8a4a', '#e8b020', '#f4f4f0', '#3a3a8a', '#a83a3a'][i]} stroke={INK7} strokeWidth={3} /></g>)}
    <rect x={-400} y={1500} width={1900} height={1100} fill="#3a4258" /><Tex p="br" k="grainy" x={-400} y={1500} w={1900} h={1100} o={0.5} />
    <g transform="translate(540,1520)"><rect x={-360} y={-200} width={720} height={200} fill="#e8eaee" stroke={INK7} strokeWidth={5} /><rect x={-360} y={-210} width={720} height={24} fill="#c8ccd4" stroke={INK7} strokeWidth={4} />{[-160, 160].map((x) => <g key={x}><path d={`M${x},-210 L${x - 20},-290`} stroke="#2a2c30" strokeWidth={6} /><circle cx={x - 22} cy={-296} r={9} fill="#2a2c30" /></g>)}</g>
    <Glow p="br" x={540} y={900} rx={600} ry={500} c="#ffffff" o={0.12} />
  </g>) });

// ---------------------------------------------------------------- VIGIL FOR THE MISSING (El Salvador, evening): four empty frames, candles, flowers, flags
export const VIGIL = registerStatic('ep09_vigil_v1', { b: B, blur: 10, C: () => (
  <g>
    <MatDefs p="vg" />
    <Sky id="vgsky" c={['#141c34', '#3a3a5a', '#6a5a6a']} />
    <rect x={-400} y={700} width={1900} height={900} fill="#c8c0b0" /><Tex p="vg" k="concrete" x={-400} y={700} w={1900} h={900} o={0.7} />
    {Array.from({ length: 4 }, (_, i) => <g key={i} transform={`translate(${170 + i * 245},1100)`}><rect x={-90} y={-130} width={180} height={240} fill="#2a2c34" stroke="#c8a050" strokeWidth={10} /><circle cx={0} cy={-30} r={50} fill="#4a4e58" /><path d="M-70,100 C-60,30 60,30 70,100 Z" fill="#4a4e58" /><path d="M-90,-130 L90,110 M90,-130 L-90,110" stroke="#000" strokeOpacity={0.0} /><rect x={-50} y={130} width={100} height={22} fill="#1e4ab0" /><rect x={-50} y={152} width={100} height={22} fill="#f4f4f0" /></g>)}
    <rect x={-400} y={1600} width={1900} height={1000} fill="#6a645c" /><Tex p="vg" k="concrete" x={-400} y={1600} w={1900} h={1000} o={0.7} />
    {Array.from({ length: 34 }, (_, i) => { const x = -300 + i * 56, y = 1640 + (i % 4) * 18; return i % 3 ? <g key={i}><rect x={x - 9} y={y - 36} width={18} height={36} fill="#f4f0e2" stroke={INK7} strokeWidth={2} /><Glow p="vg" x={x} y={y - 48} rx={28} ry={32} c="#ffd27a" o={0.55} /></g> : <g key={i}>{Array.from({ length: 5 }, (_, k) => <circle key={k} cx={x + Math.cos(k * 1.3) * 14} cy={y - 16 - k * 6} r={10} fill={['#f4f0f2', '#f4dc8a', '#e8f0ff'][(i + k) % 3]} stroke={INK7} strokeWidth={1.5} />)}</g>; })}
    <Glow p="vg" x={540} y={1500} rx={900} ry={400} c="#ffc070" o={0.15} />
  </g>) });

// ---------------------------------------------------------------- THE DAY AFTER: damaged property (no people, smoke residue, police tape)
export const RUINS = registerStatic('ep09_ruins_v1', { b: B, blur: 10, C: () => (
  <g>
    <MatDefs p="rn" />
    <Sky id="rnsky" c={['#7a8a9a', '#b8bcbc', '#d8d0c4']} />
    <path d="M-400,1000 C0,880 400,920 800,860 C1100,820 1300,880 1500,860 L1500,1300 L-400,1300 Z" fill="#6a7a62" />
    {Array.from({ length: 20 }, (_, i) => <LeafClump key={i} x={-380 + i * 100} y={980 + rr(i) * 60} r={70} n={12} seed={i * 3} g={TREE} />)}
    {/* broken two-storey villa: missing wall section, exposed rebar, scorched openings, collapsed slab */}
    <path d="M60,1600 L60,980 L560,940 L980,980 L980,1600 Z" fill="#d8d0c0" stroke={INK7} strokeWidth={6} />
    <Tex p="rn" k="concrete" x={60} y={940} w={920} h={660} o={0.8} />
    <path d="M560,940 L700,1060 L640,1180 L780,1260 L720,1400 L980,1380 L980,980 Z" fill="#a8a094" stroke={INK7} strokeWidth={5} />
    <path d="M620,1000 L760,1100 L700,1200 L820,1280 L780,1600 L980,1600 L980,1100 Z" fill="#3a3430" opacity={0.85} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${640 + i * 26},${1080 + (i % 4) * 40} l${10 + (i % 3) * 8},${-60 - (i % 2) * 30}`} stroke="#6a3a2a" strokeWidth={5} />)}
    {[[160, 1060], [340, 1060], [160, 1300], [340, 1300]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={120} height={140} fill="#1c1a18" stroke={INK7} strokeWidth={4} /><path d={`M${x - 10},${y} C${x + 20},${y - 60} ${x + 90},${y - 50} ${x + 130},${y - 10}`} fill="#2a2420" opacity={0.6} /></g>)}
    <path d="M40,980 L560,930 L1000,980 L980,1010 L560,960 L60,1010 Z" fill="#b8b0a0" stroke={INK7} strokeWidth={4} transform="rotate(4,520,980)" />
    <rect x={-400} y={1600} width={1900} height={1000} fill="#8a8274" /><Tex p="rn" k="concrete" x={-400} y={1600} w={1900} h={1000} o={0.8} />
    {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M${200 + rr(i) * 900},${1620 + rr(i + 1) * 200} l${20 + rr(i + 2) * 50},${-10 - rr(i + 3) * 30} l${10 + rr(i) * 20},${20 + rr(i + 1) * 10} Z`} fill={['#c8c0b0', '#8a8478', '#5a5650'][i % 3]} stroke={INK7} strokeWidth={2} />)}
    <path d="M-400,1820 L1500,1760" stroke="#f2c020" strokeWidth={14} /><path d="M-400,1820 L1500,1760" stroke="#1c1c20" strokeWidth={14} strokeDasharray="50 50" />
    <Tex p="rn" k="grainy" x={-400} y={-400} w={1900} h={3000} o={0.22} />
  </g>) });

// ---------------------------------------------------------------- SAN SALVADOR STREET (day): colonial arcades + modern facades, palms, blue-white palette
export const SV_STREET = registerStatic('ep09_svstreet_v1', { b: B, blur: 10, C: () => (
  <g>
    <MatDefs p="ss" />
    <Sky id="sssky" c={['#4a8ad0', '#a8cce8', '#eef2f0']} />
    <path d="M200,1000 C380,760 540,640 640,620 C760,640 920,780 1080,1000 Z" fill="#6a8a7a" opacity={0.7} />
    {[-400, -40, 300, 680, 1040].map((x, i) => <g key={i}><rect x={x} y={1500 - [520, 620, 460, 700, 560][i]} width={[340, 320, 360, 340, 460][i]} height={[520, 620, 460, 700, 560][i]} fill={['#f4f2ec', '#e8e0d0', '#d8e4f0', '#f4ecd8', '#e0e4e8'][i]} stroke={INK7} strokeWidth={4} />
      {Array.from({ length: 4 }, (_, r) => Array.from({ length: 4 }, (_, c) => <rect key={`${r}${c}`} x={x + 24 + c * 78} y={1500 - [520, 620, 460, 700, 560][i] + 40 + r * 100} width={50} height={64} fill="#3a5a7a" opacity={0.85} />))}
      <rect x={x} y={1360} width={[340, 320, 360, 340, 460][i]} height={140} fill="#c8c0b0" stroke={INK7} strokeWidth={3} />{Array.from({ length: 4 }, (_, k) => <path key={k} d={`M${x + 14 + k * 80},1500 L${x + 14 + k * 80},1420 Q${x + 54 + k * 80},1380 ${x + 94 + k * 80},1420 L${x + 94 + k * 80},1500 Z`} fill="#4a4038" />)}</g>)}
    {[[60, 1500], [1000, 1500]].map(([x, y], i) => <g key={i}><path d={`M${x},${y} C${x + 10},${y - 200} ${x - 10},${y - 400} ${x + 20},${y - 560}`} stroke="#7a5a3a" strokeWidth={22} fill="none" />{Array.from({ length: 7 }, (_, k) => { const a = -170 + k * 30; return <path key={k} d={`M${x + 20},${y - 560} q${Math.cos((a * Math.PI) / 180) * 120},${Math.sin((a * Math.PI) / 180) * 60 - 40} ${Math.cos((a * Math.PI) / 180) * 240},${Math.sin((a * Math.PI) / 180) * 120 + 40}`} stroke="#3a7a3a" strokeWidth={16} fill="none" strokeLinecap="round" />; })}</g>)}
    <rect x={-400} y={1500} width={1900} height={1100} fill="#8a8a8a" /><Tex p="ss" k="concrete" x={-400} y={1500} w={1900} h={1100} o={0.7} />
    <path d="M-400,1960 L1500,1960" stroke="#f4f4f0" strokeWidth={12} strokeDasharray="90 60" />
    <Tex p="ss" k="grainy" x={-400} y={-400} w={1900} h={3000} o={0.2} />
  </g>) });
void pts;
