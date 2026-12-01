// SHADO CLIPS V10 — Haiti sets (baked static layers): Port-au-Prince aerial, dense hillside neighbourhoods, market street.
// Palette: tropical greens, terracotta, worn concrete, hand-painted colours; atmospheric haze between depth bands.
import React from 'react';
import { INK7 } from '../v7/GeometryV7';
import { LeafClump } from '../v8/NatureV8';
import { Glow, MatDefs, rr, Tex } from '../v9/KitV9';
import { registerStatic } from '../v9/StaticV9';

const PAINT = ['#e8b4a0', '#a8d0e0', '#f2d890', '#b8dcc0', '#e8a0a8', '#d8c8b0', '#c8a888', '#a8a49c', '#f4ece0', '#90b8d8', '#e8c070', '#b0a090'];
const TREE = { dark: '#1e3a1e', mid: '#2e5a2a', light: '#4a7e3a', hi: '#8ab04a' };
const TREE_FAR = { dark: '#4a6450', mid: '#5a7860', light: '#6e8c70', hi: '#8aa486' };

/** One flat-roof concrete house in 3/4 view: front face, side face, roof with water tank / rebar / tin sheet. */
export const House: React.FC<{ x: number; y: number; w: number; h: number; d?: number; seed: number; haze?: number; detail?: number; night?: boolean }> = ({ x, y, w, h, d = 0.45, seed, haze = 0, detail = 1, night }) => {
  const c = PAINT[Math.floor(rr(seed) * PAINT.length)], side = d * w, unp = rr(seed + 1) < 0.3;
  const front = night ? ['#2a2c34', '#30323a', '#26282e', '#34363e'][seed % 4] : unp ? '#a8a49c' : c;
  return (
    <g>
      <polygon points={`${x},${y} ${x + w},${y} ${x + w},${y - h} ${x},${y - h}`} fill={front} stroke={detail ? INK7 : 'none'} strokeWidth={2} />
      <polygon points={`${x + w},${y} ${x + w + side},${y - side * 0.5} ${x + w + side},${y - h - side * 0.5} ${x + w},${y - h}`} fill={front} stroke={detail ? INK7 : 'none'} strokeWidth={2} />
      <polygon points={`${x + w},${y} ${x + w + side},${y - side * 0.5} ${x + w + side},${y - h - side * 0.5} ${x + w},${y - h}`} fill="#000" opacity={0.25} />
      <polygon points={`${x},${y - h} ${x + w},${y - h} ${x + w + side},${y - h - side * 0.5} ${x + side},${y - h - side * 0.5}`} fill={night ? '#3a3c44' : rr(seed + 2) < 0.25 ? '#8a8c90' : '#c8c4b8'} stroke={detail ? INK7 : 'none'} strokeWidth={2} />
      {rr(seed + 2) < 0.25 ? Array.from({ length: 5 }, (_, k) => <line key={k} x1={x + (k * w) / 5} y1={y - h} x2={x + (k * w) / 5 + side} y2={y - h - side * 0.5} stroke="#5a5c60" strokeWidth={1.5} />) : null}
      {/* worn concrete stains + windows/doors */}
      <rect x={x} y={y - h * 0.35} width={w} height={h * 0.35} fill="#3a2a20" opacity={0.12} />
      {detail ? Array.from({ length: Math.max(1, Math.floor(w / 26)) }, (_, k) => <rect key={k} x={x + 6 + k * 26} y={y - h * 0.72} width={12} height={h * 0.28} fill={rr(seed + k * 3) < 0.4 ? '#2a2420' : '#5a4a3a'} />) : null}
      {detail && rr(seed + 5) < 0.6 ? <g><rect x={x + w * 0.55 + side * 0.3} y={y - h - side * 0.3 - 22} width={18} height={22} rx={4} fill="#1c1c1e" /><ellipse cx={x + w * 0.55 + side * 0.3 + 9} cy={y - h - side * 0.3 - 22} rx={9} ry={3} fill="#3a3a3e" /></g> : null}
      {detail && rr(seed + 6) < 0.5 ? Array.from({ length: 4 }, (_, k) => <line key={k} x1={x + 4 + k * (w / 4)} y1={y - h} x2={x + 4 + k * (w / 4)} y2={y - h - 14} stroke="#5a3a2a" strokeWidth={1.5} />) : null}
      {haze > 0 && !night ? <polygon points={`${x},${y} ${x + w + side},${y} ${x + w + side},${y - h - side * 0.5} ${x},${y - h - side * 0.5}`} fill="#dce4e4" opacity={haze} /> : null}
    </g>
  );
};

/** Port-au-Prince from above: green massif with hillside settlements, bay with cargo ships, and a DENSE, continuous urban
 *  fabric (rows packed back-to-front with overlap, never floating boxes), larger landmarks, roads, utility lines, haze. */
const PortauPrince: React.FC<{ tod: 'day' | 'dusk' | 'night' }> = ({ tod }) => {
  const night = tod === 'night', dusk = tod === 'dusk';
  const rows = 26;
  const hill = (x: number) => 640 + Math.sin(x * 0.004 + 1.3) * 70 + Math.sin(x * 0.011) * 30;
  return (
    <g>
      <MatDefs p="pp" />
      <linearGradient id="ppsky" x1="0" y1="0" x2="0" y2="1">{night ? <><stop offset="0" stopColor="#060a18" /><stop offset="1" stopColor="#1a2238" /></> : dusk ? <><stop offset="0" stopColor="#3a4a7a" /><stop offset="0.6" stopColor="#d89070" /><stop offset="1" stopColor="#f4c890" /></> : <><stop offset="0" stopColor="#6aa2cc" /><stop offset="0.7" stopColor="#c8dce4" /><stop offset="1" stopColor="#eae8da" /></>}</linearGradient>
      <rect x={-400} y={-400} width={1900} height={2900} fill="url(#ppsky)" />
      {!night ? Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx={-200 + i * 300} cy={120 + rr(i) * 160} rx={220} ry={50} fill="#ffffff" opacity={0.45} />) : Array.from({ length: 50 }, (_, i) => <circle key={i} cx={-400 + rr(i) * 1900} cy={-300 + rr(i + 5) * 700} r={1 + rr(i + 2) * 1.6} fill="#ffffff" opacity={0.5} />)}
      {/* bay with cargo ships (upper left) */}
      <path d="M-400,420 L700,420 C500,470 300,520 100,560 C-100,600 -300,640 -400,660 Z" fill={night ? '#0c1420' : '#5a8aa2'} />
      {!night ? [[-250, 470], [60, 450], [380, 440]].map(([x, y], i) => <g key={i} transform={`translate(${x},${y}) scale(${0.6 + i * 0.1})`}><path d="M-50,0 L50,0 L40,10 L-44,10 Z" fill="#8a3a2a" /><rect x={-30} y={-14} width={50} height={14} fill={['#c84a3a', '#3a6ab0', '#e8a020'][i]} /><rect x={22} y={-24} width={14} height={24} fill="#e8e8e0" /></g>) : null}
      {/* far massif: green slopes with terraces and scattered hillside houses */}
      <path d="M-400,520 C-200,380 0,330 200,360 C420,250 640,230 900,300 C1100,250 1300,280 1500,330 L1500,900 L-400,900 Z" fill={night ? '#0a1210' : '#5e7e5a'} />
      {Array.from({ length: 60 }, (_, i) => <LeafClump key={`m${i}`} x={-380 + (i % 20) * 96 + rr(i) * 40} y={380 + Math.floor(i / 20) * 90 + rr(i + 3) * 50} r={44 + rr(i) * 26} n={9} seed={i * 3} g={night ? { dark: '#081008', mid: '#0e1a10', light: '#142414', hi: '#1a2e1a' } : TREE_FAR} />)}
      {Array.from({ length: 70 }, (_, i) => { const x = -380 + rr(i * 7) * 1860, y = 420 + rr(i * 11) * 260, w = 14 + rr(i) * 12; return <g key={`hh${i}`}><rect x={x} y={y - w * 0.8} width={w} height={w * 0.8} fill={night ? '#2a2c30' : PAINT[i % PAINT.length]} opacity={0.85} />{night && rr(i + 1) < 0.4 ? <rect x={x + 3} y={y - w * 0.5} width={3} height={4} fill="#ffd890" /> : null}</g>; })}
      <rect x={-400} y={330} width={1900} height={420} fill={night ? '#1a2238' : '#e4ece8'} opacity={0.3} />
      {/* dense city rows, far → near */}
      {Array.from({ length: rows }, (_, r) => {
        const t = r / (rows - 1), s = 0.18 + Math.pow(t, 1.7) * 1.15, haze = Math.pow(1 - t, 1.4) * 0.5;
        const items: React.ReactNode[] = []; let x = -460 + rr(r) * 60, k = 0;
        while (x < 1520) {
          const seed = r * 211 + k, w = (46 + rr(seed) * 54) * s * 1.7, h = (36 + rr(seed + 3) * 52 + (rr(seed + 9) < 0.08 ? 80 : 0)) * s * 1.5;
          const yb = hill(x) + Math.pow(t, 1.25) * 1900 + (rr(seed + 5) - 0.5) * 18 * s;
          items.push(<g key={k}><House x={x} y={yb} w={w} h={h} seed={seed} haze={haze} detail={t > 0.3 ? 1 : 0} night={night} />
            {night && rr(seed + 2) < 0.4 ? <rect x={x + w * 0.35} y={yb - h * 0.6} width={Math.max(2, 7 * s)} height={Math.max(2, 9 * s)} fill="#ffd890" /> : null}
            {rr(seed + 4) < 0.16 ? <LeafClump x={x + w * 0.5} y={yb - h * 0.95} r={(30 + rr(seed) * 20) * s * 1.5} n={10} seed={seed} g={night ? { dark: '#081008', mid: '#0e1a10', light: '#142414', hi: '#1a2e1a' } : t > 0.45 ? TREE : TREE_FAR} /> : null}</g>);
          x += w * (0.78 + rr(seed + 7) * 0.22); k++;
        }
        const yRoad = hill(800) + Math.pow(t, 1.25) * 1900;
        return <g key={r}>{items}
          {r % 6 === 5 ? <path d={`M-400,${yRoad + 14 * s} C200,${yRoad + 30 * s} 700,${yRoad + 4 * s} 1500,${yRoad + 24 * s}`} stroke={night ? '#141418' : '#7a746a'} strokeWidth={16 * s} fill="none" /> : null}
          {r % 6 === 5 && t > 0.4 ? Array.from({ length: 5 }, (_, q) => { const px = -300 + q * 420; return <g key={`p${q}`}><line x1={px} y1={yRoad} x2={px} y2={yRoad - 220 * s} stroke="#3a3028" strokeWidth={5 * s} /><path d={`M${px},${yRoad - 200 * s} Q${px + 210},${yRoad - 150 * s} ${px + 420},${yRoad - 200 * s}`} stroke="#1c1c1c" strokeWidth={1.6} fill="none" /></g>; }) : null}
          {!night && haze > 0.05 ? <rect x={-400} y={hill(0) + Math.pow(t, 1.25) * 1900 - 140 * s} width={1900} height={150 * s} fill="#e6e8dc" opacity={haze * 0.35} /> : null}
        </g>;
      })}
      {/* landmarks: a church bell tower and multi-storey blocks rising out of the fabric */}
      <g transform="translate(860,1180) scale(0.6)"><rect x={-40} y={-340} width={80} height={340} fill={night ? '#3a3a40' : '#e8e0d0'} stroke={INK7} strokeWidth={4} /><path d="M-50,-340 L0,-420 L50,-340 Z" fill={night ? '#2a2a30' : '#b86a4a'} stroke={INK7} strokeWidth={4} /><rect x={-14} y={-300} width={28} height={40} fill="#2a2420" /></g>
      {[[200, 1360, 0.7], [1180, 1500, 0.8]].map(([x, y, sc], i) => <g key={i} transform={`translate(${x},${y}) scale(${sc})`}><rect x={-90} y={-300} width={180} height={300} fill={night ? '#2e3036' : '#c8c0b0'} stroke={INK7} strokeWidth={4} />{Array.from({ length: 5 }, (_, rr2) => Array.from({ length: 3 }, (_, c) => <rect key={`${rr2}${c}`} x={-70 + c * 55} y={-280 + rr2 * 56} width={34} height={30} fill={night ? (rr(rr2 * 3 + c + i) < 0.4 ? '#ffd890' : '#1c1e24') : '#5a6470'} />))}</g>)}
      <Tex p="pp" k="grainy" x={-400} y={-400} w={1900} h={2900} o={0.22} />
      {night ? <Glow p="pp" x={540} y={1500} rx={900} ry={600} c="#ffb860" o={0.06} /> : <Glow p="pp" x={900} y={300} rx={700} ry={300} c="#fff4d8" o={dusk ? 0.35 : 0.22} />}
    </g>
  );
};
export const PAP_DAY = registerStatic('ep09_pap_day_v2', { b: [-400, -400, 1900, 2900], blur: 10, C: () => <PortauPrince tod="day" /> });
export const PAP_NIGHT = registerStatic('ep09_pap_night_v3', { b: [-400, -400, 1900, 2900], blur: 10, C: () => <PortauPrince tod="night" /> });
