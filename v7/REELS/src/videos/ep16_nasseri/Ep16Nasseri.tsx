// SHADO CLIPS — EP16 Nasseri: 18 years living in Terminal 1 of Charles de Gaulle (1988–2006), return and death in 2022.
// 87.63 s · 2629 fr · 17 shots. Fast production: one baked set (CDG T1 atrium + his corner), reused EP08 airport for 2022,
// travellers from existing roles, a live departures board, and the man ageing in place while everyone else leaves.
import React from 'react';
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { DocumentarySubtitles } from '../../v4/DocumentarySubtitles';
import { INK7 } from '../../v7/GeometryV7';
import { Look7, SeatedPerson } from '../../v7/RigV7';
import { StandingPerson, walkPhase } from '../../v7/RigV7Motion';
import { AIRPORT } from '../../v9/RoomsV9';
import { lerp, MatDefs, rr, sm, Tex } from '../../v9/KitV9';
import { registerStatic } from '../../v9/StaticV9';
import { blinkOrganic, breathe, seatPose, seatY } from '../../v11/ActingV11';
import { CLARA, FRIENDS, Role } from '../../v11/CastV11';
import { BATH12 } from '../../v12/RoomV12';
import { LUCIA } from '../../v13/CastV13';
import { BOSS, HISAKO } from '../../v14/SetsV14';
import { sec, Trans, TransIn } from '../ep06_banco_rio/ShotKit';
import { Plaque, S8, Suitcase } from '../ep08_virus/Kit08';
import { InfoCard } from '../ep09_bukele/Kit09';
import { MARCO, INES } from '../ep11_alerta/Kit11';
import { Wash } from '../ep11_alerta/Kit11';
import { EP16_SUBTITLES, EP16_TOTAL_FRAMES } from './words';

// ---------------------------------------------------------------- CAST: one man, four ages
const N_BASE: Look7 = { skin: '#d8a882', skinShade: '#a87460', skinDeep: '#7a4a3e', skinLight: '#f0c8a8', blush: '#c8806a', lip: '#a05a52', hairShade: '#0a0707', hairLight: '#4a3a30', iris: '#2a1a10', hair: 'employeeShort', hairBase: '#1c1410', mustache: true, headK: 0.92 } as Look7;
const OUT = { top: '#8a7a64', topShade: '#64584a', topLight: '#aa9a82', inner: '#e8e0d0', innerShade: '#b8b0a0', bottom: '#4a4a52', bottomShade: '#2c2c32', bottomLight: '#6a6a74', shoe: '#2a2018', shoeShade: '#140c08' };
const AGE: Record<1988 | 1999 | 2006 | 2022, Role> = {
  1988: { L: N_BASE, O: OUT, body: { w: 0.96, h: 1.0 } },
  1999: { L: { ...N_BASE, hair: 'husbandGrey', hairBase: '#5a524a', hairShade: '#3a3430', hairLight: '#8a8278', glasses: false } as Look7, O: { ...OUT, top: '#6a6a74', topShade: '#4a4a54' }, body: { w: 0.94, h: 0.99 } },
  2006: { L: { ...N_BASE, hair: 'husbandGrey', hairBase: '#9a948c', hairShade: '#6a645c', hairLight: '#c8c2b8', skinShade: '#9a6a58', beard: '#8a847c' } as Look7, O: { ...OUT, top: '#5a6a5a', topShade: '#3e4a3e' }, body: { w: 0.9, h: 0.97 } },
  2022: { L: { ...N_BASE, hair: 'husbandGrey', hairBase: '#e0dcd4', hairShade: '#a8a49c', hairLight: '#f4f0e8', skinShade: '#9a6a58', beard: '#d8d4cc', glasses: true } as Look7, O: { ...OUT, top: '#3a3e48', topShade: '#24262e' }, body: { w: 0.86, h: 0.95 } },
};
const TRAV: Role[] = [CLARA, LUCIA, MARCO, INES, ...FRIENDS, { L: BOSS.L, O: BOSS.O, body: BOSS.body }, { L: HISAKO.L, O: { ...HISAKO.O, top: '#c84a5a' }, body: HISAKO.body }];

// ---------------------------------------------------------------- CDG TERMINAL 1 (concrete ring, glass tube escalators) + HIS CORNER
const T1: React.FC = () => (
  <g>
    <MatDefs p="t1" />
    <rect x={-400} y={-400} width={1900} height={3000} fill="#a8a49c" />
    {/* the round atrium: concrete rings with the honeycomb pattern, light from the top */}
    <ellipse cx={540} cy={-200} rx={900} ry={360} fill="#e8eef0" /><ellipse cx={540} cy={-200} rx={760} ry={290} fill="#f4f8f8" />
    {Array.from({ length: 5 }, (_, r) => <g key={r}><path d={`M-400,${120 + r * 230} Q540,${0 + r * 230} 1500,${120 + r * 230} L1500,${300 + r * 230} Q540,${180 + r * 230} -400,${300 + r * 230} Z`} fill={r % 2 ? '#8a867e' : '#9a968e'} stroke={INK7} strokeWidth={3} />
      {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={-380 + i * 124} cy={210 + r * 230 - Math.sin((i / 15) * Math.PI) * 120} r={26} fill="#6a665e" opacity={0.6} />)}</g>)}
    {/* glass tube escalators crossing the void */}
    {[[-300, 1300, 900, 500], [1300, 1240, 200, 360], [-200, 860, 1200, 200]].map(([x0, y0, x1, y1], i) => <g key={i}><path d={`M${x0},${y0} L${x1},${y1}`} stroke="#c8dce4" strokeWidth={130} strokeLinecap="round" opacity={0.75} /><path d={`M${x0},${y0} L${x1},${y1}`} stroke="#ffffff" strokeWidth={12} opacity={0.6} transform="translate(0,-40)" />{Array.from({ length: 9 }, (_, k) => { const t = k / 8; return <circle key={k} cx={x0 + (x1 - x0) * t} cy={y0 + (y1 - y0) * t} r={8} fill="#fff8d8" />; })}<path d={`M${x0},${y0} L${x1},${y1}`} stroke={INK7} strokeWidth={4} fill="none" opacity={0.4} transform="translate(0,62)" /></g>)}
    {/* ground floor: shop fronts, signs, the floor */}
    <rect x={-400} y={1340} width={1900} height={300} fill="#8a867e" stroke={INK7} strokeWidth={4} />
    {Array.from({ length: 5 }, (_, i) => <g key={i}><rect x={-360 + i * 380} y={1380} width={320} height={240} fill={['#f4e8c8', '#e8f0f4', '#f0d8c8', '#e8e8f0', '#f8f0d8'][i]} stroke={INK7} strokeWidth={3} /><rect x={-360 + i * 380} y={1380} width={320} height={40} fill={['#c84a3a', '#2a5aa8', '#3a8a5a', '#e8a040', '#5a4a8a'][i]} /></g>)}
    <rect x={1100} y={1040} width={220} height={70} fill="#f2c020" stroke={INK7} strokeWidth={3} /><text x={1210} y={1088} fontSize={34} fontWeight={800} fontFamily="Arial" textAnchor="middle" fill="#1c1c1c">Portes 10–18</text>
    <rect x={-400} y={1640} width={1900} height={960} fill="#c8c4bc" />{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M-400,${1660 + i * i * 6 + i * 30} L1500,${1660 + i * i * 6 + i * 30}`} stroke="#a8a49c" strokeWidth={3} />)}
    <Tex p="t1" k="concrete" x={-400} y={-400} w={1900} h={3000} o={0.3} /><Tex p="t1" k="grainy" x={-400} y={-400} w={1900} h={3000} o={0.18} />
  </g>
);
const TERMINAL1 = registerStatic('ep16_cdg_t1_v1', { b: [-400, -400, 1900, 3000], blur: 12, C: T1 });

/** His corner: the red bench, the luggage trolley with boxes, the stacked bags. tidy 0..1 (more boxes with the years). */
const Corner: React.FC<{ x?: number; boxes?: number }> = ({ x = 540, boxes = 1 }) => (
  <g transform={`translate(${x},0)`}>
    <g transform="translate(330,1900)"><rect x={-110} y={-260} width={220} height={20} fill="#9a9ca4" /><path d="M-100,-240 L-100,0 M100,-240 L100,-60 L130,-60" stroke="#7a7c84" strokeWidth={10} fill="none" /><circle cx={-90} cy={10} r={18} fill="#2a2a2e" /><circle cx={90} cy={10} r={18} fill="#2a2a2e" />
      {Array.from({ length: Math.round(2 + boxes * 4) }, (_, i) => <rect key={i} x={-100 + (i % 2) * 10} y={-340 - i * 70} width={180 - (i % 3) * 20} height={70} fill={['#c8a070', '#a8885a', '#d8c090'][i % 3]} stroke={INK7} strokeWidth={3} />)}</g>
    {[-260, -170].map((bx, i) => <g key={i} transform={`translate(${bx},1900)`}><rect x={-60} y={-120} width={120} height={120} rx={14} fill={i ? '#5a3a2a' : '#2a4a6a'} stroke={INK7} strokeWidth={3} /><path d="M-24,-120 C-24,-150 24,-150 24,-120" stroke={INK7} strokeWidth={5} fill="none" /></g>)}
  </g>
);
/** The red airport bench (front edge drawn after the sitter). seat top 1680. */
const Bench: React.FC<{ x: number; part: 'back' | 'front' }> = ({ x, part }) => part === 'back'
  ? <g transform={`translate(${x},1900)`}>{[-180, -60, 60, 180].map((k) => <g key={k}><rect x={k - 56} y={-380} width={112} height={150} rx={18} fill="#c83a3a" stroke={INK7} strokeWidth={3} /><rect x={k - 58} y={-236} width={116} height={30} rx={8} fill="#a82a2a" stroke={INK7} strokeWidth={3} /></g>)}<path d="M-240,-210 L-240,0 M240,-210 L240,0" stroke="#5a5e66" strokeWidth={12} /><rect x={-250} y={-214} width={500} height={14} fill="#5a5e66" /></g>
  : <g />;
/** A live departures board (split-flap). */
const Board: React.FC<{ x: number; y: number; s?: number; f: number; year?: number }> = ({ x, y, s = 1, f, year = 1988 }) => {
  const cities = ['LONDRES', 'NUEVA YORK', 'TEHERÁN', 'ROMA', 'TOKIO', 'MADRID', 'DUBÁI', 'MONTREAL', 'LISBOA', 'ESTAMBUL'];
  const off = Math.floor(f / 18);
  return <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-300} y={-40} width={600} height={290} rx={8} fill="#141820" stroke={INK7} strokeWidth={4} /><text x={-280} y={-8} fontSize={26} fontFamily="Arial" fontWeight={800} fill="#f2c020">DÉPARTS · SALIDAS</text><text x={280} y={-8} fontSize={22} fontFamily="Arial" fill="#a8b0bc" textAnchor="end">{year}</text>
    {Array.from({ length: 6 }, (_, r) => { const c = cities[(r + off) % cities.length]; const h = (6 + ((r * 7 + off * 3) % 17)) % 24; return <g key={r}><text x={-280} y={34 + r * 36} fontSize={24} fontFamily="'Courier New', monospace" fill="#f4f0e0">{String(h).padStart(2, '0')}:{String((r * 13 + off * 5) % 60).padStart(2, '0')}</text><text x={-170} y={34 + r * 36} fontSize={24} fontFamily="'Courier New', monospace" fill="#f4f0e0">{c}</text><text x={280} y={34 + r * 36} fontSize={20} fontFamily="Arial" fill={r % 3 ? '#5aff9a' : '#f2c020'} textAnchor="end">{r % 3 ? 'EMBARQUE' : 'A TIEMPO'}</text></g>; })}</g>;
};
/** A stream of travellers crossing the frame with suitcases (seeded, endless). speed 1 = walking; blur = time-lapse streak. */
const Travellers: React.FC<{ f: number; n?: number; y0?: number; speed?: number; s?: number; streak?: number; seedBase?: number }> = ({ f, n = 6, y0 = 1960, speed = 1, s = 0.82, streak = 0, seedBase = 0 }) => (
  <g>{Array.from({ length: n }, (_, i) => {
    const R = TRAV[(i + seedBase) % TRAV.length], dir = i % 2 ? 1 : -1, v = (2.4 + (i % 3) * 0.5) * speed, span = 2200;
    const xx = ((f * v + rr(i + seedBase) * span) % span) - 500, x = dir > 0 ? xx : 1080 - xx, y = y0 + (i % 3) * 50, sc = s * (0.9 + (i % 3) * 0.08);
    const body = <StandingPerson id={`t${i}`} x={x} y={y} s={sc} L={R.L} O={R.O} light={[0.2, -0.9]} expr="neutral" headFlip={dir > 0} look={[dir * 10, 0]} st={{ body: R.body, walk: walkPhase((f * v) / sc, 60), facing: dir as 1 | -1, stride: 60, handR: [dir > 0 ? 130 : 120, -420], gestR: 'hold' }} f={f} seed={i + 30}
      hold={<g transform="translate(0,10)"><Suitcase c={['#2a5aa8', '#c84a3a', '#3a8a5a', '#5a5a64'][i % 4]} /></g>} />;
    return streak > 0 ? <g key={i} opacity={0.55}>{[0, 1, 2].map((k) => <g key={k} opacity={1 - k * 0.3} transform={`translate(${-dir * k * 40 * streak},0)`}>{k === 0 ? body : <StandingPerson id={`t${i}g${k}`} x={x} y={y} s={sc} L={R.L} O={R.O} light={[0.2, -0.9]} expr="neutral" headFlip={dir > 0} st={{ body: R.body, walk: walkPhase((f * v) / sc, 60), facing: dir as 1 | -1, stride: 60 }} f={f} seed={i + 30} />}</g>)}</g> : <g key={i}>{body}</g>;
  })}</g>
);
const Year: React.FC<{ y: number; o?: number }> = ({ y, o = 1 }) => <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, opacity: o }}><text x={540} y={300} fontSize={96} fontFamily="Georgia, serif" textAnchor="middle" fill="#f4ecd8" stroke="#1c1814" strokeWidth={4} paintOrder="stroke">{y}</text></svg>;
const at = (t0: number) => (t: number) => (t - t0) * 30 + (t0 > 0 ? 6 : 0);
/** Him on the red bench in his corner. */
const OnBench: React.FC<{ f: number; age: keyof typeof AGE; expr?: Parameters<typeof SeatedPerson>[0]['expr']; look?: [number, number]; pose?: Parameters<typeof seatPose>[0]; front?: React.ReactNode; boxes?: number }> = ({ f, age, expr = 'neutral', look = [-6, 4], pose, front, boxes = 1 }) => (
  <g><Bench x={540} part="back" /><Corner boxes={boxes} />
    <SeatedPerson id="na" x={480} y={seatY(1690, 0.9)} s={0.9} L={AGE[age].L} O={AGE[age].O} light={[0.2, -0.9]} expr={expr} look={look} blink={blinkOrganic(f, 3)} pose={seatPose({ wrL: [-60, -400], wrR: [50, -400], fwd: 0.3, breath: breathe(f, 3), ...pose })} front={front} /></g>
);

// N01 · 0.00 — "Este hombre entró en un aeropuerto en 1988,": a man with a suitcase walks into Terminal 1
const N01: React.FC = () => { const f = useCurrentFrame(); const d = f * 2.4;
  return <S8 p="n01" bg={TERMINAL1} bgDepth={1} focus={0.7} vignette={0.3} keys={[{ f: 0, x: 420, y: 1300, zoom: 1.2 }, { f: 117, x: 560, y: 1300, zoom: 1.26, ease: 'linear' }]}
    mg={<g><Travellers f={f} n={3} y0={1880} s={0.7} seedBase={2} /><StandingPerson id="na" x={200 + d} y={2040} s={0.95} L={AGE[1988].L} O={AGE[1988].O} light={[0.2, -0.9]} expr="neutral" headFlip look={[10, -4]} blink={blinkOrganic(f, 3)} st={{ body: AGE[1988].body, walk: walkPhase(d / 0.95, 60), facing: 1, stride: 60, handR: [130, -420], gestR: 'hold' }} f={f} seed={3} hold={<g transform="translate(0,10)"><Suitcase c="#5a3a2a" /></g>} /></g>}
    overlay={<Plaque title="Aeropuerto Charles de Gaulle, París" subtitle="1988" at={20} />} />; };
// N02 · 3.90 — "…y no salió de él durante 18 años.": the bench, fixed frame; travellers streak by; he stays; the years roll
const N02: React.FC = () => { const f = useCurrentFrame(); const k = Math.min(1, f / 92), yr = Math.round(lerp(1988, 2006, k)); const age = k < 0.33 ? 1988 : k < 0.75 ? 1999 : 2006;
  return <AbsoluteFill><S8 p="n02" bg={TERMINAL1} bgDepth={1} focus={0.6} vignette={0.3} keys={[{ f: 0, x: 540, y: 1460, zoom: 1.15 }, { f: 99, x: 540, y: 1460, zoom: 1.18, ease: 'linear' }]}
    mg={<g><Travellers f={f * 6} n={7} y0={1760} speed={1} streak={1} s={0.7} /><OnBench f={f} age={age} boxes={k} expr="calmConcern" /><g opacity={0.35}><Travellers f={f * 6} n={3} y0={2300} speed={1.3} streak={1.4} s={1.0} seedBase={5} /></g></g>} />
    <Year y={yr} /></AbsoluteFill>; };
// N03 · 7.00 — "Su nombre era Mehran Karimi Nasseri, un refugiado iraní que intentaba llegar al Reino Unido…": portrait
const N03: React.FC = () => { const f = useCurrentFrame();
  return <S8 p="n03" bg={TERMINAL1} bgDepth={1} focus={0.3} vignette={0.34} keys={[{ f: 0, x: 540, y: 1180, zoom: 1.6 }, { f: 225, x: 540, y: 1170, zoom: 1.72, ease: 'linear' }]}
    mg={<StandingPerson id="na" x={540} y={2000} s={1.0} L={AGE[1988].L} O={AGE[1988].O} light={[0.2, -0.9]} expr="calmConcern" look={[-6, 0]} blink={blinkOrganic(f, 3)} st={{ body: AGE[1988].body, handR: [120, -420], gestR: 'hold', handL: [-90, -430] }} f={f} seed={3} hold={<g transform="translate(0,10)"><Suitcase c="#5a3a2a" /></g>} />}
    overlay={<InfoCard title="Mehran Karimi Nasseri (1945–2022)" source="Refugiado iraní · rumbo al Reino Unido" o={sm(f, 20, 34)} y={1280} />} />; };
// N04 · 14.30 — "…un problema con sus documentos le impidió continuar su viaje.": at passport control he searches his pockets; the officer shakes his head
const N04: React.FC = () => { const f = useCurrentFrame(); const search = Math.abs(Math.sin(f * 0.2));
  return <S8 p="n04" bg={TERMINAL1} bgDepth={1} focus={0.4} vignette={0.32} keys={[{ f: 0, x: 560, y: 1250, zoom: 1.4 }, { f: 138, x: 560, y: 1240, zoom: 1.48, ease: 'linear' }]}
    mg={<g>
      <StandingPerson id="of" x={860} y={2000} s={0.92} L={MARCO.L} O={{ ...MARCO.O, top: '#2a3a5a', topShade: '#1a2438', tie: undefined }} light={[0.2, -0.9]} expr="resolve" look={[-10, 0]} talk={Math.max(0, Math.sin(f * 0.5)) * 0.4} blink={blinkOrganic(f, 71)} st={{ body: MARCO.body, handL: [-120, -560], gestL: 'open', headTilt: Math.sin(f * 0.25) * 6 }} f={f} seed={71} />
      <rect x={640} y={1600} width={440} height={400} fill="#5a6a7a" stroke={INK7} strokeWidth={5} /><rect x={630} y={1580} width={460} height={30} fill="#7a8a9a" stroke={INK7} strokeWidth={4} />
      <StandingPerson id="na" x={360} y={2020} s={0.96} L={AGE[1988].L} O={AGE[1988].O} light={[0.2, -0.9]} expr="worried" headFlip look={[4, 12]} blink={blinkOrganic(f, 3)} st={{ body: AGE[1988].body, handR: [lerp(60, 110, search), lerp(-420, -560, search)], handL: [lerp(-60, -100, search), -430], gestR: 'open', gestL: 'open', headTilt: 10, chest: 4 }} f={f} seed={3} /></g>} />; };
// N05 · 18.90 — "Terminó en el aeropuerto Charles de Gaulle, en París, atrapado en una complicada situación legal.": the atrium, huge; him, small
const N05: React.FC = () => { const f = useCurrentFrame();
  return <S8 p="n05" bg={TERMINAL1} bgDepth={1} focus={1} vignette={0.3} keys={[{ f: 0, x: 540, y: 1500, zoom: 1.3 }, { f: 189, x: 540, y: 960, zoom: 0.92, ease: 'inOutCubic' }]}
    mg={<g><Travellers f={f} n={6} y0={1900} s={0.62} seedBase={4} /><StandingPerson id="na" x={540} y={2000} s={0.7} L={AGE[1988].L} O={AGE[1988].O} light={[0.2, -0.9]} expr="calmConcern" look={[0, -10]} st={{ body: AGE[1988].body, handR: [120, -420], gestR: 'hold' }} f={f} seed={3} hold={<g transform="translate(0,10)"><Suitcase c="#5a3a2a" /></g>} /></g>}
    overlay={<Plaque title="Terminal 1" subtitle="Atrapado en un limbo legal" at={30} />} />; };
// N06 · 25.20 — "…convirtió una terminal de pasajeros en su hogar.": he sets out his things around the red bench
const N06: React.FC = () => { const f = useCurrentFrame(); const k = sm(f, 10, 120);
  return <S8 p="n06" bg={TERMINAL1} bgDepth={1} focus={0.6} vignette={0.28} keys={[{ f: 0, x: 600, y: 1480, zoom: 1.2 }, { f: 147, x: 580, y: 1470, zoom: 1.26, ease: 'linear' }]}
    mg={<g><Bench x={540} part="back" /><Corner boxes={k * 0.4} />
      <StandingPerson id="na" x={lerp(860, 700, k)} y={2000} s={0.92} L={AGE[1988].L} O={AGE[1988].O} light={[0.2, -0.9]} expr="neutral" look={[-10, 10]} blink={blinkOrganic(f, 3)} st={{ body: AGE[1988].body, handL: [-140, -440 + Math.sin(f * 0.15) * 40], handR: [-60, -440], gestL: 'hold', gestR: 'hold', chest: 10, lean: 6 }} f={f} seed={3} /></g>} />; };
// N07 · 30.10 — "Dormía en un banco, se aseaba en los baños públicos, y sobrevivía gracias a la ayuda de empleados y viajeros.": three beats
const N07: React.FC = () => { const f = useCurrentFrame(); const A = at(30.1); const beat = f < A(31.6) ? 0 : f < A(33.2) ? 1 : 2;
  if (beat === 0) return <AbsoluteFill><S8 p="n07a" bg={TERMINAL1} bgDepth={1} focus={0.6} vignette={0.4} keys={[{ f: 0, x: 540, y: 1600, zoom: 1.5 }, { f: 50, x: 540, y: 1600, zoom: 1.55, ease: 'linear' }]}
    mg={<g><Bench x={540} part="back" /><Corner boxes={0.5} /><g transform="rotate(-90,500,1690)"><StandingPerson id="na" x={500} y={1690 + 392 * 0.9} s={0.9} L={AGE[1988].L} O={AGE[1988].O} light={[0.2, -0.9]} expr="downcast" blink={1} headFlip st={{ body: AGE[1988].body, headTilt: 70, handL: [-60, -420], handR: [60, -420] }} f={f} seed={3} /></g>
      <path d="M200,1560 C300,1520 700,1520 800,1560 L800,1660 L200,1660 Z" fill="#6a5a4a" stroke={INK7} strokeWidth={4} /></g>} /><Wash c="#1a2448" o={0.35} /></AbsoluteFill>;
  if (beat === 1) return <AbsoluteFill><S8 p="n07b" bg={BATH12} focus={0.4} vignette={0.3} keys={[{ f: 0, x: 540, y: 1180, zoom: 1.4 }, { f: 50, x: 540, y: 1180, zoom: 1.44, ease: 'linear' }]}
    mg={<StandingPerson id="na" x={540} y={2260} s={1.06} L={AGE[1988].L} O={{ ...AGE[1988].O, top: '#e8e0d0', topShade: '#b8b0a0' }} light={[0.6, -0.8]} expr="neutral" look={[0, 2]} blink={blinkOrganic(f, 3)} st={{ body: AGE[1988].body, handR: [60, -880 + Math.sin(f * 0.6) * 20], gestR: 'hold', handL: [-100, -420] }} f={f} seed={3} />} /><Wash c="#8a9aa8" o={0.15} /></AbsoluteFill>;
  return <S8 p="n07c" bg={TERMINAL1} bgDepth={1} focus={0.5} vignette={0.28} keys={[{ f: 0, x: 600, y: 1420, zoom: 1.35 }, { f: 110, x: 600, y: 1410, zoom: 1.4, ease: 'linear' }]}
    mg={<g><OnBench f={f} age={1988} expr="smile" look={[10, -4]} pose={{ wrR: [lerp(50, 150, sm(f, A(34.4), A(35.0))), -470], gestR: 'hold' }} />
      <StandingPerson id="em" x={860} y={2000} s={0.92} L={INES.L} O={{ ...INES.O, top: '#2a4a7a', topShade: '#1a3058' }} light={[0.2, -0.9]} expr="smile" look={[-10, 4]} talk={Math.max(0, Math.sin(f * 0.5)) * 0.3} blink={blinkOrganic(f, 81)} st={{ body: INES.body, handL: [-170, -500], gestL: 'hold' }} f={f} seed={81}
        holdL={<g><path d="M-24,-56 L24,-56 L20,0 L-20,0 Z" fill="#f4f0e8" stroke={INK7} strokeWidth={3} /><ellipse cx={0} cy={-56} rx={24} ry={6} fill="#5a3a26" /></g>} /></g>} />; };
// N08 · 36.60 — "Mientras millones de personas llegaban y se marchaban, él permanecía allí.": THE contrast — a crowd as streaks of time; he is still
const N08: React.FC = () => { const f = useCurrentFrame();
  return <AbsoluteFill><S8 p="n08" bg={TERMINAL1} bgDepth={1} focus={0.7} vignette={0.32} keys={[{ f: 0, x: 540, y: 1300, zoom: 1.0 }, { f: 138, x: 540, y: 1330, zoom: 1.06, ease: 'linear' }]}
    mg={<g><Board x={540} y={760} s={0.9} f={f * 3} year={1994} /><Travellers f={f * 8} n={9} y0={1760} speed={1} streak={1.4} s={0.72} seedBase={1} /><OnBench f={f} age={1999} boxes={0.7} expr="calmConcern" look={[0, 6]} /><g opacity={0.35}><Travellers f={f * 8} n={3} y0={2320} speed={1.2} streak={1.6} s={1.0} seedBase={6} /></g></g>} /></AbsoluteFill>; };
// N09 · 41.20 — "Escribía en su diario, leía periódicos, y observaba cómo el mundo seguía avanzando.": diary, newspapers, a plane taking off
const N09: React.FC = () => { const f = useCurrentFrame(); const A = at(41.2); const look = sm(f, A(43.6), A(44.2));
  return <S8 p="n09" bg={TERMINAL1} bgDepth={1} focus={0.4} vignette={0.3} keys={[{ f: 0, x: 500, y: 1300, zoom: 1.55 }, { f: 165, x: 520, y: 1290, zoom: 1.62, ease: 'linear' }]}
    mg={<g><OnBench f={f} age={1999} boxes={0.75} expr={look > 0.5 ? 'calmConcern' : 'neutral'} look={look > 0.5 ? [-14, -10] : [4, 14]} pose={{ wrL: [-20, -440], wrR: [70 + (look < 0.5 ? Math.sin(f * 1.1) * 6 : 0), -444], gestL: 'hold', gestR: 'point', fwd: 0.5, headTilt: look > 0.5 ? -6 : 12 }}
      front={<g transform="translate(20,-440)"><rect x={-70} y={-50} width={140} height={90} fill="#f4ecd8" stroke={INK7} strokeWidth={3} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M-56,${-30 + i * 18} l${90 - (i % 2) * 20},0`} stroke="#3a4a6a" strokeWidth={3} />)}</g>} />
      <g transform="translate(200,1830) rotate(-6)"><rect x={-80} y={-50} width={160} height={110} fill="#e8e4d8" stroke={INK7} strokeWidth={3} /><rect x={-70} y={-40} width={140} height={20} fill="#2a2a2a" /><text x={0} y={-24} fontSize={14} fontFamily="Georgia" textAnchor="middle" fill="#fff">LE MONDE · 1998</text></g></g>} />; };
// N10 · 46.70 — "En 1999, las autoridades francesas le ofrecieron documentos que le permitirían abandonar el aeropuerto.": an official holds out a folder
const N10: React.FC = () => { const f = useCurrentFrame(); const offer = sm(f, 40, 80);
  return <S8 p="n10" bg={TERMINAL1} bgDepth={1} focus={0.5} vignette={0.28} keys={[{ f: 0, x: 600, y: 1400, zoom: 1.3 }, { f: 198, x: 600, y: 1390, zoom: 1.36, ease: 'linear' }]}
    mg={<g><OnBench f={f} age={1999} boxes={0.8} expr="listen" look={[10, -6]} />
      <StandingPerson id="of" x={880} y={2000} s={0.94} L={BOSS.L} O={{ ...BOSS.O, top: '#2a2e3a', topShade: '#1a1c24' }} light={[0.2, -0.9]} expr="smile" look={[-10, 6]} talk={Math.max(0, Math.sin(f * 0.5)) * 0.35} blink={blinkOrganic(f, 71)} st={{ body: BOSS.body, handL: [lerp(-80, -230, offer), lerp(-460, -560, offer)], gestL: 'hold', chest: -4 * offer }} f={f} seed={71}
        holdL={<g transform="rotate(-10)"><rect x={-60} y={-80} width={120} height={150} fill="#f8f4e8" stroke="#2a5aa8" strokeWidth={4} /><rect x={-40} y={-60} width={80} height={10} fill="#2a5aa8" /></g>} /></g>}
    overlay={<Plaque title="1999" subtitle="Le ofrecen papeles para salir" at={14} />} />; };
// N11 · 53.30 — "Pero Nasseri se negó a firmarlos por discrepancias relacionadas con su identidad.": he pushes the papers back, shakes his head
const N11: React.FC = () => { const f = useCurrentFrame(); const push = sm(f, 30, 60), shake = f > 70 && f < 110 ? Math.sin(f * 0.6) * 8 : 0;
  return <S8 p="n11" bg={TERMINAL1} bgDepth={1} focus={0.3} vignette={0.32} keys={[{ f: 0, x: 600, y: 1260, zoom: 1.7 }, { f: 147, x: 590, y: 1260, zoom: 1.78, ease: 'linear' }]}
    mg={<g><OnBench f={f} age={1999} boxes={0.8} expr="resolve" look={[12, 2]} pose={{ wrR: [lerp(60, 230, push), lerp(-420, -520, push)], gestR: 'open', headTilt: shake }} />
      <g transform={`translate(${lerp(760, 820, push)},1450) rotate(-8)`}><rect x={-60} y={-80} width={120} height={150} fill="#f8f4e8" stroke="#2a5aa8" strokeWidth={4} /><path d="M-40,30 L40,30" stroke="#8a8a8a" strokeWidth={3} strokeDasharray="6 5" /></g></g>} />; };
// N12 · 58.20 — "Finalmente, en 2006, tuvo que abandonar la terminal debido a problemas de salud.": paramedics wheel him out through the doors
const N12: React.FC = () => { const f = useCurrentFrame(); const d = f * 2.2;
  return <S8 p="n12" bg={TERMINAL1} bgDepth={1} focus={0.6} vignette={0.3} keys={[{ f: 0, x: 500, y: 1400, zoom: 1.2 }, { f: 150, x: 700, y: 1400, zoom: 1.24, ease: 'linear' }]}
    mg={<g><Bench x={240} part="back" />
      <g transform={`translate(${d},0)`}><StandingPerson id="pm" x={330} y={1930} s={0.94} L={FRIENDS[0].L} O={{ ...FRIENDS[0].O, top: '#e8e8e4', topShade: '#c8c8c4', inner: '#c84a3a' }} light={[0.2, -0.9]} expr="calmConcern" headFlip look={[10, 6]} st={{ body: FRIENDS[0].body, walk: walkPhase(d / 0.94, 50), facing: 1, stride: 50, handR: [170, -560], handL: [150, -540], gestR: 'hold', gestL: 'hold' }} f={f} seed={91} /><SeatedPerson id="na" x={500} y={seatY(1680, 0.9)} s={0.9} L={AGE[2006].L} O={AGE[2006].O} light={[0.2, -0.9]} expr="downcast" headFlip look={[8, 10]} blink={blinkOrganic(f, 3, 0.6)} pose={seatPose({ wrL: [-40, -360], wrR: [50, -360], fwd: 0.4, slump: 0.5 })} />
        <g transform="translate(500,1900)"><circle cx={-110} cy={-40} r={70} fill="none" stroke="#3a3a40" strokeWidth={12} /><circle cx={-110} cy={-40} r={8} fill="#3a3a40" /><path d="M-160,-200 L-160,-40 M-160,-200 L120,-200" stroke="#5a5e66" strokeWidth={10} /></g>
        </g></g>}
    overlay={<Plaque title="2006" subtitle="Hospitalizado; deja la terminal tras 18 años" at={14} />} />; };
// N13 · 63.20 — "Su historia incluso inspiró una película protagonizada por Tom Hanks.": a film reel over the terminal
const N13: React.FC = () => { const f = useCurrentFrame();
  return <AbsoluteFill><S8 p="n13" bg={TERMINAL1} bgDepth={1} focus={0.1} vignette={0.5} keys={[{ f: 0, x: 540, y: 1100, zoom: 1.1 }, { f: 111, x: 540, y: 1100, zoom: 1.16, ease: 'linear' }]} mg={<g />} />
    <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}><g transform={`translate(${-200 + (f * 6) % 300},760)`}>{Array.from({ length: 6 }, (_, i) => <g key={i} transform={`translate(${i * 300},0)`}><rect x={0} y={0} width={290} height={220} fill="#141418" /><rect x={20} y={30} width={250} height={160} fill="#3a3a44" />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={10 + k * 48} y={8} width={26} height={14} rx={3} fill="#f4f0e8" />)}{Array.from({ length: 6 }, (_, k) => <rect key={`b${k}`} x={10 + k * 48} y={198} width={26} height={14} rx={3} fill="#f4f0e8" />)}</g>)}</g></svg>
    <InfoCard title="«La terminal» (2004)" source="Película de Steven Spielberg inspirada en su historia" o={sm(f, 14, 26)} y={1100} /></AbsoluteFill>; };
// N14 · 66.90 — "Pero lo más sorprendente ocurrió en 2022.": black, then the year
const N14: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{ backgroundColor: '#0a0a10' }}><Year y={2022} o={sm(f, 10, 30)} /></AbsoluteFill>; };
// N15 · 70.60 — "Después de años viviendo fuera, Nasseri regresó al mismo aeropuerto.": an old man with one small bag walks back in
const N15: React.FC = () => { const f = useCurrentFrame(); const d = Math.min(f, 120) * 1.6;
  return <S8 p="n15" bg={AIRPORT} focus={0.6} vignette={0.3} keys={[{ f: 0, x: 500, y: 1300, zoom: 1.2 }, { f: 132, x: 560, y: 1290, zoom: 1.28, ease: 'linear' }]}
    mg={<g><Travellers f={f} n={4} y0={1880} s={0.7} seedBase={5} /><StandingPerson id="na" x={240 + d} y={2040} s={0.9} L={AGE[2022].L} O={AGE[2022].O} light={[0.2, -0.9]} expr="calmConcern" headFlip look={[10, 0]} blink={blinkOrganic(f, 3)} st={{ body: AGE[2022].body, walk: d < 190 ? walkPhase(d / 0.9, 40) : undefined, facing: 1, stride: 36, handR: [120, -420], gestR: 'hold', chest: 6 }} f={f} seed={3}
      hold={<g><path d="M-40,0 L40,0 L46,80 L-46,80 Z" fill="#5a4a3a" stroke={INK7} strokeWidth={3} /></g>} /></g>} />; };
// N16 · 75.00 — "Y allí, en aquel lugar que durante tanto tiempo había sido su hogar, falleció.": night; an empty bench; his small bag; quiet light
const N16: React.FC = () => { const f = useCurrentFrame();
  return <AbsoluteFill><S8 p="n16" bg={AIRPORT} focus={0.4} vignette={0.44} keys={[{ f: 0, x: 540, y: 1500, zoom: 1.4 }, { f: 168, x: 540, y: 1480, zoom: 1.34, ease: 'linear' }]}
    mg={<g><Bench x={540} part="back" /><g transform="translate(700,1700)"><path d="M-40,0 L40,0 L46,80 L-46,80 Z" fill="#5a4a3a" stroke={INK7} strokeWidth={3} /></g></g>} />
    <Wash c="#1a2448" o={0.35} /></AbsoluteFill>; };
// N17 · 80.60 — "Para millones de personas… un lugar de paso. Para él, terminó siendo el destino de toda una vida.": travellers pass the empty bench
const N17: React.FC = () => { const f = useCurrentFrame();
  return <S8 p="n17" bg={TERMINAL1} bgDepth={1} focus={0.8} vignette={0.32} keys={[{ f: 0, x: 540, y: 1450, zoom: 1.2 }, { f: 210, x: 540, y: 1150, zoom: 0.94, ease: 'inOutCubic' }]}
    mg={<g><Board x={540} y={760} s={0.9} f={f * 3} year={2022} /><Bench x={540} part="back" /><Travellers f={f * 2} n={9} y0={2050} speed={1} streak={0.6} s={0.9} seedBase={3} /></g>} />; };

export const EP16_SHOTS: Array<[number, React.FC, Trans]> = [
  [0, N01, 'cut'], [3.9, N02, 'fade'], [7.0, N03, 'fade'], [14.3, N04, 'fade'], [18.9, N05, 'fade'], [25.2, N06, 'dip'], [30.1, N07, 'fade'], [36.6, N08, 'fade'], [41.2, N09, 'fade'],
  [46.7, N10, 'dip'], [53.3, N11, 'fade'], [58.2, N12, 'dip'], [63.2, N13, 'fade'], [66.9, N14, 'dip'], [70.6, N15, 'fade'], [75.0, N16, 'dip'], [80.6, N17, 'fade'],
];
const LEN = 6;
const shotRange16 = (i: number): [number, number] => { const [t] = EP16_SHOTS[i]; const start = sec(t), end = i + 1 < EP16_SHOTS.length ? sec(EP16_SHOTS[i + 1][0]) : EP16_TOTAL_FRAMES; return [Math.max(0, start - (t > 0 ? LEN : 0)), end]; };
const Outro: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{ backgroundColor: '#08080c', opacity: interpolate(f, [EP16_TOTAL_FRAMES - 24, EP16_TOTAL_FRAMES - 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }), pointerEvents: 'none' }} />; };
export const Ep16Nasseri: React.FC<{ audio?: string; subs?: boolean }> = ({ audio = 'audio/ep16_nasseri_mix.mp3', subs = true }) => (
  <AbsoluteFill style={{ backgroundColor: '#050506' }}>
    {audio ? <Audio src={staticFile(audio)} /> : null}
    {EP16_SHOTS.map(([, C, tr], i) => { const [from, end] = shotRange16(i); return <Sequence key={i} from={from} durationInFrames={end - from} name={`N${String(i + 1).padStart(2, '0')}`}><TransIn kind={tr} len={tr === 'dip' ? 12 : LEN}><C /></TransIn></Sequence>; })}
    {subs ? <DocumentarySubtitles chunks={EP16_SUBTITLES} defaultYPct={82} /> : null}
    <Outro />
  </AbsoluteFill>
);
export const Ep16QA: React.FC = () => { const k = useCurrentFrame(); const [from, end] = shotRange16(k); const C = EP16_SHOTS[k][1]; return <AbsoluteFill style={{ backgroundColor: '#000' }}><Sequence from={k - Math.round((end - from) * 0.6)}><C /></Sequence></AbsoluteFill>; };
export const EP16_N = EP16_SHOTS.length;
