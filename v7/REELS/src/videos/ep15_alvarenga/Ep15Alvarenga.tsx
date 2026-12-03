// SHADO CLIPS — EP15 Alvarenga: 438 days adrift in the Pacific (Nov 2012 – Jan 2014). 85.86 s · 2576 fr · 17 shots.
// Fast production: a LIVE ocean (sky by mood + animated wave rows + rain/lightning), a reusable panga, two baked beaches.
import React from 'react';
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { DocumentarySubtitles } from '../../v4/DocumentarySubtitles';
import { INK7 } from '../../v7/GeometryV7';
import { Look7, SeatedPerson } from '../../v7/RigV7';
import { StandingPerson, walkPhase } from '../../v7/RigV7Motion';
import { lerp, MatDefs, rr, sm, talkSt, Tex } from '../../v9/KitV9';
import { registerStatic } from '../../v9/StaticV9';
import { blinkOrganic, breathe, Ghost, seatPose } from '../../v11/ActingV11';
import { Role } from '../../v11/CastV11';
import { OFFICE } from '../../v12/SetsV12';
import { sec, Trans, TransIn } from '../ep06_banco_rio/ShotKit';
import { Plaque, S8 } from '../ep08_virus/Kit08';
import { InfoCard } from '../ep09_bukele/Kit09';
import { Wash } from '../ep11_alerta/Kit11';
import { EP15_SUBTITLES, EP15_TOTAL_FRAMES } from './words';

// ---------------------------------------------------------------- CAST
const base = { hairShade: '#0a0707', hairLight: '#4a3a30', iris: '#2a1a10' };
const ALV_L: Look7 = { skin: '#b8805a', skinShade: '#8a5a3e', skinDeep: '#5e3a28', skinLight: '#d8a07a', blush: '#b0624a', lip: '#8a4a40', ...base, hair: 'curly', hairBase: '#1a1210', headK: 0.92 } as Look7;
const ALV: Role = { L: ALV_L, O: { top: '#b84a3a', topShade: '#8a2e24', topLight: '#d8705a', inner: '#b84a3a', innerShade: '#8a2e24', bottom: '#3a4a5a', bottomShade: '#222c38', bottomLight: '#5a6a7a', shoe: '#5a4a3a', shoeShade: '#3a2a1a' }, body: { w: 1.0, h: 1.0 } };
const ALV_LATE: Role = { L: { ...ALV_L, beard: '#2a1c14', skinShade: '#7a4a32' } as Look7, O: { ...ALV.O, top: '#a8705a', topShade: '#7a4a3a' }, body: { w: 0.88, h: 1.0 } };
const EZE: Role = { L: { skin: '#c89068', skinShade: '#9a6448', skinDeep: '#6a3e2e', skinLight: '#e8b48c', blush: '#c0705a', lip: '#9a5048', ...base, hair: 'cap', hairBase: '#e8c040', headK: 0.92 } as Look7, O: { top: '#e8c040', topShade: '#b8902a', topLight: '#f8e070', inner: '#e8c040', innerShade: '#b8902a', bottom: '#4a4a52', bottomShade: '#2c2c32', bottomLight: '#6a6a74', shoe: '#2a2a2e', shoeShade: '#141416' }, body: { w: 0.92, h: 0.98 } };
const ISL_M: Role = { L: { skin: '#9a6a48', skinShade: '#6e4630', skinDeep: '#4a2c1e', skinLight: '#b88a64', blush: '#9a5a40', lip: '#7a4036', ...base, hair: 'buzz', hairBase: '#141010', headK: 0.92 } as Look7, O: { top: '#3a8a9a', topShade: '#2a6a78', topLight: '#5aaab8', inner: '#3a8a9a', innerShade: '#2a6a78', bottom: '#e8e0d0', bottomShade: '#b8b0a0', bottomLight: '#ffffff', shoe: '#5a4a3a', shoeShade: '#3a2a1a' }, body: { w: 1.08, h: 1.0 } };
const ISL_F: Role = { L: { skin: '#a8724e', skinShade: '#7a4c34', skinDeep: '#54321f', skinLight: '#c8946c', blush: '#a8604a', lip: '#7a4036', ...base, hair: 'bun', hairBase: '#141010', headK: 0.92 } as Look7, O: { top: '#e85a7a', topShade: '#b83a5a', topLight: '#f88aa0', inner: '#e85a7a', innerShade: '#b83a5a', bottom: '#e85a7a', bottomShade: '#b83a5a', bottomLight: '#f88aa0', shoe: '#5a4a3a', shoeShade: '#3a2a1a' }, body: { w: 1.0, h: 0.96 } };

// ---------------------------------------------------------------- LIVE OCEAN
type Mood = 'dawn' | 'day' | 'storm' | 'night' | 'sunset' | 'grey';
const MOODS: Record<Mood, { top: string; hor: string; sea: string; sea2: string; foam: string; sun?: [number, number, string] }> = {
  dawn: { top: '#3a4a7a', hor: '#f8c890', sea: '#4a6a8a', sea2: '#2a4a6a', foam: '#f0e0c8', sun: [760, 1000, '#fff0c0'] },
  day: { top: '#4a8ac8', hor: '#d8ecf4', sea: '#2a7aa8', sea2: '#1a5a88', foam: '#e8f4f8', sun: [820, 380, '#fff8e0'] },
  storm: { top: '#1c2230', hor: '#4a5260', sea: '#2a3a44', sea2: '#141e26', foam: '#c8d0d4' },
  night: { top: '#060a1c', hor: '#1c2a4a', sea: '#0e1a30', sea2: '#060c1c', foam: '#7a8aa8', sun: [300, 420, '#e8ecf8'] },
  sunset: { top: '#3a3a7a', hor: '#f89a5a', sea: '#5a4a6a', sea2: '#2a2a4a', foam: '#f8c8a0', sun: [540, 1010, '#ffd890'] },
  grey: { top: '#7a8a98', hor: '#c8d0d4', sea: '#5a7088', sea2: '#3a5068', foam: '#e0e8ec' },
};
const Ocean: React.FC<{ f: number; mood: Mood; H?: number; amp?: number; id: string }> = ({ f, mood, H = 1050, amp = 1, id }) => {
  const m = MOODS[mood], storm = mood === 'storm';
  return <g>
    <defs><linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={m.top} /><stop offset="1" stopColor={m.hor} /></linearGradient><linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={m.sea} /><stop offset="1" stopColor={m.sea2} /></linearGradient></defs>
    <rect x={-500} y={-500} width={2100} height={H + 500} fill={`url(#${id}s)`} />
    {mood === 'night' ? Array.from({ length: 60 }, (_, i) => <circle key={i} cx={-400 + rr(i) * 1900} cy={-400 + rr(i + 7) * (H + 300)} r={1.5 + rr(i + 3) * 2} fill="#fff" opacity={0.4 + rr(i + 9) * 0.5} />) : null}
    {m.sun ? <g><circle cx={m.sun[0]} cy={m.sun[1]} r={mood === 'night' ? 46 : 70} fill={m.sun[2]} opacity={0.95} /><circle cx={m.sun[0]} cy={m.sun[1]} r={180} fill={m.sun[2]} opacity={0.15} /></g> : null}
    {storm ? Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={-200 + i * 360 + Math.sin(f * 0.01 + i) * 60} cy={120 + (i % 3) * 140} rx={420} ry={160} fill="#2a3040" opacity={0.85} />) : null}
    <rect x={-500} y={H} width={2100} height={2400} fill={`url(#${id}w)`} />
    {Array.from({ length: 9 }, (_, r) => { const y = H + 30 + r * r * 22 + r * 40, a = (6 + r * 5) * amp * (storm ? 2.6 : 1), len = 160 + r * 60, ph = f * (0.04 + r * 0.01) * (storm ? 2 : 1) + r;
      const pts = Array.from({ length: 26 }, (_, i) => { const x = -500 + i * (2100 / 25); return `${x},${y + Math.sin(x / len * Math.PI * 2 + ph) * a}`; });
      return <g key={r}><path d={`M${pts.join(' L')} L1600,${y + 400} L-500,${y + 400} Z`} fill={r % 2 ? m.sea : m.sea2} opacity={0.5} /><path d={`M${pts.join(' L')}`} stroke={m.foam} strokeWidth={1.5 + r * 0.6} fill="none" opacity={0.35 + r * 0.04} /></g>; })}
    {m.sun && mood !== 'day' ? <path d={`M${m.sun[0] - 60},${H + 10} L${m.sun[0] + 60},${H + 10} L${m.sun[0] + 260},2600 L${m.sun[0] - 260},2600 Z`} fill={m.sun[2]} opacity={0.12} /> : null}
  </g>;
};
const Rain: React.FC<{ f: number; n?: number }> = ({ f, n = 60 }) => <g>{Array.from({ length: n }, (_, i) => { const t = ((f * (0.03 + rr(i) * 0.02) + rr(i + 3)) % 1); const x = -400 + rr(i * 3) * 1900; return <path key={i} d={`M${x + t * 200},${-400 + t * 3000} l-30,90`} stroke="#c8d8e8" strokeWidth={3} opacity={0.5} />; })}</g>;
const Lightning: React.FC<{ f: number; at: number[] }> = ({ f, at: ts }) => { const k = Math.max(0, ...ts.map((t) => (f >= t && f < t + 6 ? 1 - (f - t) / 6 : 0))); return k > 0 ? <AbsoluteFill style={{ backgroundColor: '#e8f0ff', opacity: k * 0.6, pointerEvents: 'none' }} /> : null; };
/** The panga (7 m fibreglass boat): children are drawn INSIDE the hull (people, the ice box); the hull front covers their legs. */
const Panga: React.FC<{ x: number; y: number; s?: number; rock?: number; worn?: number; children?: React.ReactNode; motor?: boolean }> = ({ x, y, s = 1, rock = 0, worn = 0, children, motor = true }) => (
  <g transform={`translate(${x},${y}) rotate(${rock}) scale(${s})`}>
    <path d="M-520,-120 L560,-150 C600,-150 640,-120 650,-100 L-500,-90 Z" fill="#c8ccd0" stroke={INK7} strokeWidth={5} />
    <g transform="translate(-120,-120)"><rect x={-160} y={-170} width={320} height={170} rx={10} fill={worn > 0.5 ? '#d8d0b8' : '#f4f4f0'} stroke={INK7} strokeWidth={5} /><rect x={-160} y={-170} width={320} height={30} fill="#c84a3a" opacity={0.8} /></g>
    {children}
    <path d="M-540,-110 L660,-120 C640,-40 560,40 400,60 L-420,60 C-500,30 -540,-40 -540,-110 Z" fill={worn > 0.5 ? '#d8dcd8' : '#f8f8f4'} stroke={INK7} strokeWidth={6} />
    <path d="M-530,-60 L640,-70" stroke="#2a6ab0" strokeWidth={22} /><path d="M-470,20 C-200,40 200,40 400,30" stroke="#000" strokeOpacity={0.15} strokeWidth={14} fill="none" />
    {worn > 0 ? Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-480 + i * 90},${30 + (i % 3) * 8} q20,${10 + worn * 20} 40,0`} stroke="#5a7a4a" strokeWidth={4 + worn * 6} fill="none" opacity={worn} />) : null}
    {motor ? <g transform="translate(-560,-130)"><rect x={-70} y={-110} width={90} height={110} rx={14} fill="#2a2a2e" stroke={INK7} strokeWidth={4} /><path d="M-30,0 L-30,170" stroke="#2a2a2e" strokeWidth={22} /></g> : null}
  </g>
);
const Splash: React.FC<{ f: number; x: number; y: number; k?: number }> = ({ f, x, y, k = 1 }) => <g>{Array.from({ length: 10 }, (_, i) => { const t = ((f * 0.05 + i / 10) % 1); return <circle key={i} cx={x + (rr(i) - 0.5) * 900 * t} cy={y - Math.sin(t * Math.PI) * 220 * k} r={6 + rr(i + 2) * 10} fill="#e8f0f4" opacity={(1 - t) * 0.8} />; })}</g>;
const Tally: React.FC<{ n: number; x: number; y: number }> = ({ n, x, y }) => <g>{Array.from({ length: n }, (_, i) => { const g = Math.floor(i / 5), k = i % 5; return k < 4 ? <path key={i} d={`M${x + g * 50 + k * 9},${y} l0,34`} stroke="#3a2a1a" strokeWidth={3} /> : <path key={i} d={`M${x + g * 50 - 4},${y + 28} l38,-22`} stroke="#3a2a1a" strokeWidth={3} />; })}</g>;

// ---------------------------------------------------------------- BAKED BEACHES
const Beach: React.FC<{ island?: boolean }> = ({ island }) => (
  <g>
    <MatDefs p={island ? 'bi' : 'bc'} />
    <linearGradient id={island ? 'bis' : 'bcs'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={island ? '#5aa8e0' : '#4a5a8a'} /><stop offset="1" stopColor={island ? '#e8f4f8' : '#f8c890'} /></linearGradient>
    <rect x={-400} y={-400} width={1900} height={1500} fill={`url(#${island ? 'bis' : 'bcs'})`} />
    {!island ? <circle cx={300} cy={1000} r={70} fill="#fff0c0" /> : null}
    <rect x={-400} y={1060} width={1900} height={300} fill={island ? '#3ab0c8' : '#4a6a8a'} /><path d="M-400,1360 C0,1330 600,1380 1500,1340 L1500,1420 L-400,1440 Z" fill={island ? '#8ad8e0' : '#7a9ab0'} opacity={0.8} />
    <path d="M-400,1400 C0,1380 600,1420 1500,1390 L1500,2600 L-400,2600 Z" fill={island ? '#f0e4c8' : '#c8b088'} /><Tex p={island ? 'bi' : 'bc'} k="grainy" x={-400} y={1390} w={1900} h={1210} o={0.5} />
    {island ? <g>
      {[[1100, 1420, 1.2], [1350, 1440, 1.0], [-200, 1430, 1.1], [80, 1420, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x},${y}) scale(${s})`}><path d="M0,0 C20,-200 -10,-400 30,-600" stroke="#7a5a3a" strokeWidth={24} fill="none" />{Array.from({ length: 7 }, (_, k) => { const a = -170 + k * 30; return <path key={k} d={`M30,-600 Q${30 + Math.cos(a * Math.PI / 180) * 120},${-600 + Math.sin(a * Math.PI / 180) * 80 - 40} ${30 + Math.cos(a * Math.PI / 180) * 230},${-600 + Math.sin(a * Math.PI / 180) * 160 + 60}`} stroke="#3a8a3a" strokeWidth={22} fill="none" strokeLinecap="round" />; })}</g>)}
      <g transform="translate(1180,1470)"><rect x={-130} y={-150} width={260} height={150} fill="#e8d8b0" stroke={INK7} strokeWidth={4} /><path d="M-170,-150 L0,-260 L170,-150 Z" fill="#8a6a3a" stroke={INK7} strokeWidth={4} /><rect x={-30} y={-100} width={60} height={100} fill="#5a3a2a" /></g>
    </g> : <g>
      {Array.from({ length: 5 }, (_, i) => <g key={i} transform={`translate(${-300 + i * 420},1420)`}><path d="M-120,0 L-120,-160 L120,-160 L120,0 Z" fill={['#e8c890', '#c8d8c0', '#e8a888', '#d8d0e8', '#f0d8a0'][i]} stroke={INK7} strokeWidth={4} /><path d="M-150,-160 L150,-160 L120,-230 L-120,-230 Z" fill="#8a7a6a" stroke={INK7} strokeWidth={4} /></g>)}
      {[[200, 1700], [900, 1780]].map(([x, y], i) => <g key={i} transform={`translate(${x},${y}) scale(0.5)`}><path d="M-540,-110 L660,-120 C640,-40 560,40 400,60 L-420,60 C-500,30 -540,-40 -540,-110 Z" fill={i ? '#e8f0f4' : '#f4e8d0'} stroke={INK7} strokeWidth={6} /><path d="M-530,-60 L640,-70" stroke={i ? '#c84a3a' : '#3a8a5a'} strokeWidth={22} /></g>)}
    </g>}
    <Tex p={island ? 'bi' : 'bc'} k="grainy" x={-400} y={-400} w={1900} h={3000} o={0.18} />
  </g>
);
const CHIAPAS = registerStatic('ep15_chiapas_v1', { b: [-400, -400, 1900, 3000], blur: 12, C: () => <Beach /> });
const EBON = registerStatic('ep15_ebon_v1', { b: [-400, -400, 1900, 3000], blur: 12, C: () => <Beach island /> });

// ---------------------------------------------------------------- SCENES
const at = (t0: number) => (t: number) => (t - t0) * 30 + (t0 > 0 ? 6 : 0);
const Sea: React.FC<{ p: string; f: number; mood: Mood; keys: Parameters<typeof S8>[0]['keys']; amp?: number; mg?: React.ReactNode; overlay?: React.ReactNode; H?: number }> = ({ p, f, mood, keys, amp, mg, overlay, H }) => (
  <S8 p={p} keys={keys} vignette={0.32} bgDepth={1} bgExtra={<Ocean f={f} mood={mood} id={p} amp={amp} H={H} />} mg={mg ?? <g />} overlay={overlay} />
);
const rockOf = (f: number, k = 1) => Math.sin(f * 0.06) * 3 * k;
const bobOf = (f: number, k = 1) => Math.sin(f * 0.06 + 1) * 10 * k;

// A01 · 0.00 — "Este hombre salió a pescar durante un día,": dawn, he stands in the panga, rope in hand, the coast behind
const A01: React.FC = () => { const f = useCurrentFrame();
  return <Sea p="a01" f={f} mood="dawn" keys={[{ f: 0, x: 540, y: 1150, zoom: 1.4 }, { f: 90, x: 560, y: 1140, zoom: 1.5, ease: 'linear' }]}
    mg={<Panga x={560} y={1420 + bobOf(f)} s={0.8} rock={rockOf(f)}><StandingPerson id="al" x={160} y={40} s={1.0} L={ALV.L} O={ALV.O} light={[0.6, -0.7]} expr="smile" headFlip look={[10, -2]} blink={blinkOrganic(f, 3)} st={{ body: ALV.body, handR: [140, -520], gestR: 'hold', handL: [-100, -430] }} f={f} seed={3} /></Panga>} />; };
// A02 · 3.00 — "…pero tardó 438 días en regresar a tierra firme.": the panga, tiny, in an enormous ocean; the number
const A02: React.FC = () => { const f = useCurrentFrame();
  return <Sea p="a02" f={f} mood="grey" keys={[{ f: 0, x: 540, y: 1000, zoom: 1.6 }, { f: 138, x: 540, y: 1000, zoom: 0.9, ease: 'inOutCubic' }]}
    mg={<Panga x={540} y={1200 + bobOf(f, 0.4)} s={0.18} rock={rockOf(f)} />} overlay={<InfoCard title="A la deriva en el Pacífico" value="438 días" source="Noviembre de 2012 – enero de 2014" o={sm(f, 30, 44)} y={1280} />} />; };
// A03 · 7.60 — "En noviembre de 2012, José Salvador Alvarenga salió de la costa de México acompañado de otro pescador.": the beach in Chiapas
const A03: React.FC = () => { const f = useCurrentFrame(); const d = f * 1.2;
  return <S8 p="a03" bg={CHIAPAS} bgDepth={1} focus={0.8} vignette={0.26} keys={[{ f: 0, x: 540, y: 1360, zoom: 1.12 }, { f: 228, x: 600, y: 1360, zoom: 1.18, ease: 'linear' }]}
    mg={<g>
      <StandingPerson id="al" x={420 + d} y={2000} s={0.9} L={ALV.L} O={ALV.O} light={[-0.6, -0.7]} expr="smile" headFlip look={[10, 0]} talk={Math.max(0, Math.sin(f * 0.5)) * 0.3} blink={blinkOrganic(f, 3)} st={{ body: ALV.body, walk: walkPhase(d / 0.9, 50), facing: 1, stride: 50, handR: [130, -520], gestR: 'hold' }} f={f} seed={3}
        hold={<g transform="translate(0,-10)"><rect x={-20} y={-60} width={40} height={120} rx={8} fill="#e8c040" stroke={INK7} strokeWidth={3} /></g>} />
      <StandingPerson id="ez" x={180 + d} y={2040} s={0.86} L={EZE.L} O={EZE.O} light={[-0.6, -0.7]} expr="listen" headFlip look={[12, -2]} blink={blinkOrganic(f, 21)} st={{ body: EZE.body, walk: walkPhase(d / 0.86, 50), facing: 1, stride: 50, handR: [120, -440], gestR: 'hold' }} f={f} seed={21} />
    </g>} overlay={<Plaque title="Costa de Chiapas, México" subtitle="17 de noviembre de 2012" at={20} />} />; };
// A04 · 15.20 — "Lo que parecía una jornada normal se convirtió en una pesadilla.": fishing, calm — the sky darkens behind them
const A04: React.FC = () => { const f = useCurrentFrame(); const k = sm(f, 60, 130);
  return <AbsoluteFill><Sea p="a04" f={f} mood="day" keys={[{ f: 0, x: 540, y: 1200, zoom: 1.35 }, { f: 129, x: 540, y: 1180, zoom: 1.42, ease: 'linear' }]}
    mg={<Panga x={540} y={1420 + bobOf(f)} s={0.78} rock={rockOf(f)}>
      <SeatedPerson id="ez" x={-260} y={40} s={0.9} L={EZE.L} O={EZE.O} light={[0.4, -0.8]} expr="smile" headFlip look={[10, 4]} blink={blinkOrganic(f, 21)} pose={seatPose({ wrL: [60, -470], wrR: [140, -520], gestR: 'hold', fwd: 0.4, breath: breathe(f, 21) })} />
      <StandingPerson id="al" x={260} y={40} s={1.0} L={ALV.L} O={ALV.O} light={[0.4, -0.8]} expr={k > 0.5 ? 'worried' : 'neutral'} look={k > 0.5 ? [-6, -12] : [-8, 8]} blink={blinkOrganic(f, 3)} st={{ body: ALV.body, handL: [-160, -560 + Math.sin(f * 0.2) * 20], handR: [-60, -520], gestL: 'hold', gestR: 'hold' }} f={f} seed={3} /></Panga>} />
    <Wash c="#2a3040" o={k * 0.4} /></AbsoluteFill>; };
// A05 · 19.50 — "Una tormenta los arrastró mar adentro.": the storm — the boat climbs and falls, rain, lightning
const A05: React.FC = () => { const f = useCurrentFrame();
  return <AbsoluteFill><Sea p="a05" f={f} mood="storm" amp={1.4} keys={[{ f: 0, x: 540, y: 1200, zoom: 1.2, rot: -4 }, { f: 40, x: 560, y: 1180, zoom: 1.24, rot: 4, ease: 'inOutQuad' }, { f: 81, x: 540, y: 1220, zoom: 1.2, rot: -3, ease: 'inOutQuad' }]}
    mg={<g><Panga x={540} y={1400 + Math.sin(f * 0.15) * 70} s={0.72} rock={Math.sin(f * 0.12) * 14}>
      <SeatedPerson id="ez" x={-260} y={40} s={0.9} L={EZE.L} O={EZE.O} light={[0.4, -0.8]} expr="startled" headFlip look={[6, -8]} blink={0} pose={seatPose({ wrL: [-120, -440], wrR: [140, -440], gestL: 'fist', gestR: 'fist', fwd: 0.6, shrug: 16 })} />
      <SeatedPerson id="al" x={240} y={40} s={0.95} L={ALV.L} O={ALV.O} light={[0.4, -0.8]} expr="worried" look={[-8, -10]} blink={0} pose={seatPose({ wrL: [-160, -480], wrR: [120, -440], gestL: 'fist', gestR: 'fist', fwd: 0.7, shrug: 16 })} /></Panga>
      <Splash f={f} x={540} y={1460} /><Rain f={f} /></g>} />
    <Lightning f={f} at={[18, 60]} /></AbsoluteFill>; };
// A06 · 22.00 — "El motor dejó de funcionar y perdieron la comunicación con tierra.": he pulls the cord — nothing; the radio hisses
const A06: React.FC = () => { const f = useCurrentFrame(); const A = at(22.0); const pull = Math.max(0, Math.sin((f - 10) * 0.25)) * (f < A(23.4) ? 1 : 0), radio = sm(f, A(24.0), A(24.4));
  return <AbsoluteFill><Sea p="a06" f={f} mood="storm" amp={1.1} keys={[{ f: 0, x: 200, y: 1150, zoom: 1.7 }, { f: A(23.8), x: 220, y: 1150, zoom: 1.7 }, { f: 132, x: 540, y: 1130, zoom: 1.6, ease: 'inOutQuad' }]}
    mg={<g><Panga x={560} y={1430 + bobOf(f, 2)} s={0.82} rock={rockOf(f, 2.5)}>
      <StandingPerson id="al" x={-380} y={40} s={1.0} L={ALV.L} O={ALV.O} light={[0.4, -0.8]} expr={radio > 0.5 ? 'worried' : 'resolve'} headFlip={radio > 0.5} look={radio > 0.5 ? [10, 4] : [-8, 10]} talk={radio > 0.5 ? Math.max(0, Math.sin(f * 0.7)) * 0.7 : 0} blink={blinkOrganic(f, 3)}
        st={radio > 0.5 ? { body: ALV.body, handR: [60, -880], gestR: 'hold', handL: [-80, -430], chest: 4 } : { body: ALV.body, handL: [-200 + pull * 120, -500 + pull * 60], handR: [-120, -520], gestL: 'fist', gestR: 'hold', chest: -6 + pull * 10, lean: pull * 6 }} f={f} seed={3}
        hold={radio > 0.5 ? <rect x={-20} y={-60} width={40} height={70} rx={6} fill="#2a2a2e" stroke={INK7} strokeWidth={3} /> : undefined} /></Panga><Rain f={f} n={40} /></g>} />
    <Lightning f={f} at={[100]} /></AbsoluteFill>; };
// A07 · 26.20 — "Estaban completamente solos en medio del océano Pacífico.": after the storm, a flat grey sea; rising high above them
const A07: React.FC = () => { const f = useCurrentFrame();
  return <Sea p="a07" f={f} mood="grey" amp={0.6} H={500} keys={[{ f: 0, x: 540, y: 1300, zoom: 1.5 }, { f: 129, x: 540, y: 1100, zoom: 0.9, ease: 'inOutCubic' }]}
    mg={<Panga x={540} y={1340 + bobOf(f, 0.5)} s={0.4} rock={rockOf(f)} motor={false}><SeatedPerson id="al" x={200} y={40} s={1} L={ALV.L} O={ALV.O} light={[0.4, -0.8]} expr="downcast" look={[0, 10]} pose={seatPose({ fwd: 0.6, slump: 0.5 })} /><SeatedPerson id="ez" x={-260} y={40} s={0.9} L={EZE.L} O={EZE.O} light={[0.4, -0.8]} expr="downcast" headFlip look={[0, 10]} pose={seatPose({ fwd: 0.6, slump: 0.5 })} /></Panga>} />; };
// A08 · 30.50 — "Para sobrevivir, capturaban peces y aves con sus propias manos y recogían agua de lluvia.": a hand snaps at a fish; rain into a bottle
const A08: React.FC = () => { const f = useCurrentFrame(); const A = at(30.5); const grab = sm(f, A(31.8), A(32.1)), rain = f > A(34.4);
  return <AbsoluteFill><Sea p="a08" f={f} mood={rain ? 'grey' : 'day'} keys={[{ f: 0, x: 600, y: 1250, zoom: 1.6 }, { f: 186, x: 580, y: 1240, zoom: 1.7, ease: 'linear' }]}
    mg={<g><Panga x={560} y={1440 + bobOf(f)} s={0.86} rock={rockOf(f)} worn={0.3}>
      <SeatedPerson id="al" x={160} y={40} s={1.0} L={ALV.L} O={ALV.O} light={[0.4, -0.8]} expr={rain ? 'listen' : 'resolve'} headFlip look={rain ? [0, -14] : [10, 12]} blink={blinkOrganic(f, 3)}
        pose={rain ? seatPose({ wrL: [-40, -620], wrR: [60, -630], gestL: 'hold', gestR: 'hold', headTilt: -14 }) : seatPose({ wrL: [-40, -470], wrR: [lerp(260, 320, grab), lerp(-260, -380, grab)], gestR: grab > 0.5 ? 'fist' : 'open', fwd: 0.8, lean: 0.5, headTilt: 12 })}
        front={rain ? <g transform="translate(10,-640)"><path d="M-30,-60 L30,-60 L36,40 L-36,40 Z" fill="#dfeaf4" opacity={0.8} stroke={INK7} strokeWidth={3} /><rect x={-34} y={10} width={68} height={30} fill="#9ac0e0" opacity={0.7} /></g> : grab > 0.5 ? <g transform="translate(330,-390) rotate(-20)"><path d="M-60,0 C-30,-24 30,-24 50,0 C30,24 -30,24 -60,0 Z M50,0 L80,-20 L80,20 Z" fill="#7a9ab0" stroke={INK7} strokeWidth={3} /></g> : undefined} />
      <SeatedPerson id="ez" x={-280} y={40} s={0.9} L={EZE.L} O={EZE.O} light={[0.4, -0.8]} expr="calmConcern" headFlip look={[12, 4]} blink={blinkOrganic(f, 21)} pose={seatPose({ fwd: 0.4, slump: 0.4 })} /></Panga>
      {rain ? <Rain f={f} n={40} /> : null}</g>} /></AbsoluteFill>; };
// A09 · 36.50 — "Pero después de varios meses, su compañero murió.": night; under a blanket, still; he sits beside him, head bowed
const A09: React.FC = () => { const f = useCurrentFrame();
  return <AbsoluteFill><Sea p="a09" f={f} mood="night" amp={0.5} keys={[{ f: 0, x: 500, y: 1250, zoom: 1.6 }, { f: 105, x: 480, y: 1260, zoom: 1.68, ease: 'linear' }]}
    mg={<Panga x={560} y={1440 + bobOf(f, 0.4)} s={0.86} rock={rockOf(f, 0.5)} worn={0.6} motor={false}>
      <path d="M-480,-100 C-460,-170 -120,-180 -60,-110 L-60,-90 L-480,-90 Z" fill="#5a6a7a" stroke={INK7} strokeWidth={4} />
      <SeatedPerson id="al" x={140} y={40} s={1.0} L={ALV_LATE.L} O={ALV_LATE.O} light={[-0.6, -0.6]} expr="hurt" look={[-6, 14]} blink={blinkOrganic(f, 3, 0.8)} pose={seatPose({ wrL: [-90, -340], wrR: [40, -330], gestL: 'fist', fwd: 0.9, slump: 0.8, headTilt: 16, breath: breathe(f, 3, 0.6, 1.4) })} /></Panga>} />
    <Wash c="#0a1030" o={0.15} /></AbsoluteFill>; };
// A10 · 40.00 — "Alvarenga quedó completamente solo.": very wide, the night sea, one small figure
const A10: React.FC = () => { const f = useCurrentFrame();
  return <Sea p="a10" f={f} mood="night" amp={0.5} H={900} keys={[{ f: 0, x: 540, y: 1100, zoom: 1.0 }, { f: 93, x: 540, y: 1080, zoom: 0.94, ease: 'linear' }]}
    mg={<Panga x={540} y={1320 + bobOf(f, 0.3)} s={0.28} rock={rockOf(f, 0.5)} worn={0.6} motor={false}><SeatedPerson id="al" x={140} y={40} s={1.0} L={ALV_LATE.L} O={ALV_LATE.O} light={[-0.6, -0.6]} expr="downcast" look={[0, 12]} pose={seatPose({ fwd: 0.8, slump: 0.7 })} /></Panga>} />; };
// A11 · 42.90 — "…comenzó a imaginar conversaciones con otras personas para soportar la soledad.": he talks; translucent people sit with him
const A11: React.FC = () => { const f = useCurrentFrame(); const A = at(42.9); const g = sm(f, A(45.2), A(46.4));
  return <Sea p="a11" f={f} mood="sunset" amp={0.5} keys={[{ f: 0, x: 560, y: 1150, zoom: 1.55 }, { f: 177, x: 540, y: 1160, zoom: 1.45, ease: 'linear' }]}
    mg={<Panga x={560} y={1440 + bobOf(f, 0.4)} s={0.86} rock={rockOf(f, 0.5)} worn={0.7} motor={false}>
      <Ghost id="a11a" o={0.42 * g} warm><StandingPerson id="g1" x={-300} y={40} s={0.92} L={{ ...ISL_F.L, hair: 'mariaWavy', hairBase: '#3a2418' } as Look7} O={{ ...ISL_F.O, top: '#a8c8e0' }} light={[0.6, -0.7]} expr="smile" headFlip look={[10, 0]} st={{ body: ISL_F.body, handL: [-60, -440], handR: [80, -440] }} f={f} seed={41} /></Ghost>
      <Ghost id="a11b" o={0.36 * g} warm><SeatedPerson id="g2" x={-80} y={40} s={0.8} L={EZE.L} O={EZE.O} light={[0.6, -0.7]} expr="smile" headFlip look={[10, 0]} pose={seatPose({ fwd: 0.2 })} /></Ghost>
      <SeatedPerson id="al" x={220} y={40} s={1.0} L={ALV_LATE.L} O={ALV_LATE.O} light={[0.6, -0.7]} expr={g > 0.5 ? 'smile' : 'calmConcern'} look={[-12, 0]} talk={Math.max(0, Math.sin(f * 0.5)) * 0.5} blink={blinkOrganic(f, 3)} pose={seatPose({ wrL: [-180, -520 + Math.sin(f * 0.2) * 40], wrR: [60, -380], gestL: 'open', fwd: 0.3, breath: breathe(f, 3) })} /></Panga>} />; };
// A12 · 48.60 — "Pasaron los días, las semanas y los meses.": sun and moon wheel over the boat; tally marks; the beard grows
const A12: React.FC = () => { const f = useCurrentFrame(); const k = Math.min(1, f / 135), cyc = (f / 22) % 1, day = Math.sin(cyc * Math.PI * 2) > 0;
  return <AbsoluteFill><Sea p="a12" f={f} mood={day ? 'day' : 'night'} amp={0.6} keys={[{ f: 0, x: 540, y: 1220, zoom: 1.4 }, { f: 135, x: 540, y: 1220, zoom: 1.44, ease: 'linear' }]}
    mg={<Panga x={560} y={1440 + bobOf(f, 0.4)} s={0.86} rock={rockOf(f, 0.5)} worn={lerp(0.5, 1, k)} motor={false}>
      <SeatedPerson id="al" x={160} y={40} s={1.0} L={k > 0.5 ? ALV_LATE.L : { ...ALV_LATE.L, beard: undefined } as Look7} O={ALV_LATE.O} light={[0.4, -0.8]} expr="downcast" look={[-8, 10]} blink={blinkOrganic(f, 3, 0.6)} pose={seatPose({ fwd: 0.7, slump: lerp(0.3, 0.8, k), headTilt: 10 })} />
      <g transform="translate(-300,-250)"><Tally n={Math.floor(k * 60)} x={0} y={0} /></g></Panga>} />
    <Wash c="#3a4a6a" o={0.1} /></AbsoluteFill>; };
// A13 · 53.10 — "Hasta que en enero de 2014 divisó una pequeña isla.": he lifts his head — palms on the horizon
const A13: React.FC = () => { const f = useCurrentFrame(); const up = sm(f, 30, 60);
  return <Sea p="a13" f={f} mood="day" amp={0.6} keys={[{ f: 0, x: 380, y: 1150, zoom: 1.5 }, { f: 129, x: 520, y: 1100, zoom: 1.3, ease: 'inOutQuad' }]}
    mg={<g><g transform="translate(900,1050)" opacity={sm(f, 10, 50)}><path d="M-160,0 C-80,-20 80,-20 160,0 Z" fill="#e8dcb8" />{[-60, 20, 90].map((x, i) => <g key={i} transform={`translate(${x},0) scale(0.25)`}><path d="M0,0 C20,-200 -10,-400 30,-600" stroke="#5a4a3a" strokeWidth={24} fill="none" />{Array.from({ length: 6 }, (_, k) => <path key={k} d={`M30,-600 q${-120 + k * 50},-60 ${-200 + k * 80},40`} stroke="#3a6a3a" strokeWidth={24} fill="none" />)}</g>)}</g>
      <Panga x={360} y={1460 + bobOf(f, 0.4)} s={0.9} rock={rockOf(f, 0.5)} worn={1} motor={false}>
        <SeatedPerson id="al" x={180} y={40} s={1.0} L={ALV_LATE.L} O={ALV_LATE.O} light={[0.4, -0.8]} expr={up > 0.5 ? 'startled' : 'downcast'} headFlip look={up > 0.5 ? [14, -6] : [-6, 12]} blink={0} pose={seatPose({ wrR: [lerp(40, 200, up), lerp(-380, -760, up)], gestR: up > 0.5 ? 'point' : 'relax', fwd: lerp(0.8, 0.2, up), slump: lerp(0.8, 0.1, up) })} /></Panga></g>}
    overlay={<Plaque title="Enero de 2014" subtitle="Atolón de Ebon, Islas Marshall" at={50} />} />; };
// A14 · 57.40 — "Abandonó su embarcación y consiguió llegar a tierra, donde fue encontrado por una pareja.": he staggers out of the surf; two people run to him
const A14: React.FC = () => { const f = useCurrentFrame(); const A = at(57.4); const d = Math.min(1, f / 90) * 240, run = sm(f, A(60.4), A(61.4));
  return <S8 p="a14" bg={EBON} bgDepth={1} focus={0.8} vignette={0.24} keys={[{ f: 0, x: 500, y: 1500, zoom: 1.25 }, { f: 165, x: 620, y: 1480, zoom: 1.15, ease: 'inOutQuad' }]}
    mg={<g>
      <StandingPerson id="al" x={300 + d} y={1760} s={0.9} L={ALV_LATE.L} O={ALV_LATE.O} light={[0.5, -0.8]} expr="moved" headFlip look={[10, 0]} blink={blinkOrganic(f, 3)} st={{ body: ALV_LATE.body, walk: d < 240 ? walkPhase(d / 0.9, 40) : undefined, facing: 1, stride: 36, lean: 8, chest: 8, handR: [120, -380], handL: [-60, -380] }} f={f} seed={3} />
      <path d={`M-400,1760 C0,1740 ${200 + d},1770 ${400 + d},1760`} stroke="#e8f4f8" strokeWidth={10} fill="none" opacity={0.7} />
      <StandingPerson id="m" x={lerp(1240, 900, run)} y={1740} s={0.86} L={ISL_M.L} O={ISL_M.O} light={[0.5, -0.8]} expr="startled" look={[-12, 0]} st={{ body: ISL_M.body, walk: run > 0 && run < 1 ? walkPhase(f * 5, 60) : undefined, facing: -1, stride: 60 }} f={f} seed={51} />
      <StandingPerson id="w" x={lerp(1380, 1060, run)} y={1720} s={0.82} L={ISL_F.L} O={ISL_F.O} light={[0.5, -0.8]} expr="worried" look={[-12, 0]} st={{ body: ISL_F.body, walk: run > 0 && run < 1 ? walkPhase(f * 5, 56) : undefined, facing: -1, stride: 56 }} f={f} seed={52} />
    </g>} />; };
// A15 · 62.90 — "Había llegado a las Islas Marshall, a miles de kilómetros del lugar donde comenzó su viaje.": the drift across the Pacific
const A15: React.FC = () => { const f = useCurrentFrame(); const k = sm(f, 10, 130);
  const route = Array.from({ length: 41 }, (_, i) => { const t = i / 40; return [lerp(900, 140, t), 1000 + Math.sin(t * Math.PI) * -120 + t * 40]; });
  const n = Math.max(1, Math.floor(k * 40));
  return <AbsoluteFill style={{ backgroundColor: '#123a5a' }}><svg width={1080} height={1920}>
    <rect width={1080} height={1920} fill="#1a4a6e" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M0,${200 + i * 140} L1080,${200 + i * 140}`} stroke="#2a5a7e" strokeWidth={2} />)}{Array.from({ length: 8 }, (_, i) => <path key={`v${i}`} d={`M${i * 150},0 L${i * 150},1920`} stroke="#2a5a7e" strokeWidth={2} />)}
    <path d="M940,500 C980,700 960,860 920,980 C880,1100 980,1200 1080,1260 L1080,500 Z" fill="#c8b890" stroke="#8a7a5a" strokeWidth={3} />
    <text x={1010} y={1340} fontSize={30} fontFamily="Georgia, serif" fill="#f4ecd8" textAnchor="end">México</text>
    {[[120, 1050], [160, 1000], [140, 1080]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={6} fill="#e8dcb8" />)}
    <text x={70} y={940} fontSize={30} fontFamily="Georgia, serif" fill="#f4ecd8">Islas Marshall</text>
    <path d={`M${route.slice(0, n).map((p) => p.join(',')).join(' L')}`} stroke="#ffd25a" strokeWidth={6} strokeDasharray="14 10" fill="none" />
    <circle cx={route[n - 1][0]} cy={route[n - 1][1]} r={14} fill="#fff" stroke="#ffd25a" strokeWidth={4} />
    <circle cx={900} cy={1000} r={10} fill="#ffd25a" />
  </svg><InfoCard title="Distancia aproximada a la deriva" value="+10.000 km" source="Chiapas (México) → atolón de Ebon (Islas Marshall)" o={sm(f, 60, 74)} y={1300} /></AbsoluteFill>; };
// A16 · 68.60 — "Su historia parecía tan increíble que muchas personas dudaron de ella. Pero las investigaciones posteriores respaldaron su relato.": cameras, doubt, then the evidence
const A16: React.FC = () => { const f = useCurrentFrame(); const A = at(68.6); const flashes = Array.from({ length: 8 }, (_, i) => 10 + i * 22);
  const fl = Math.max(0, ...flashes.map((t) => (f >= t && f < t + 4 ? 1 - (f - t) / 4 : 0)));
  return <AbsoluteFill><S8 p="a16" bg={OFFICE} focus={0.5} vignette={0.3} keys={[{ f: 0, x: 540, y: 1220, zoom: 1.35 }, { f: 255, x: 540, y: 1200, zoom: 1.45, ease: 'linear' }]}
    mg={<g>
      <StandingPerson id="al" x={540} y={1980} s={0.96} L={ALV_LATE.L} O={{ ...ALV_LATE.O, top: '#e8e0d0', topShade: '#b8b0a0' }} light={[0.2, -0.9]} expr={f > A(73.6) ? 'moved' : 'calmConcern'} look={[-4, 4]} blink={blinkOrganic(f, 3)} st={{ body: ALV_LATE.body, handL: [-90, -440], handR: [90, -440] }} f={f} seed={3} />
      {[[140, 2240, 41], [940, 2220, 42]].map(([x, y, sd], i) => <StandingPerson key={i} id={`r${i}`} x={x} y={y} s={1.2} L={i ? { ...ISL_F.L, hair: 'bob', hairBase: '#3a2a20', skin: '#e8c0a0', skinShade: '#b88a74' } as Look7 : { ...ISL_M.L, glasses: true, skin: '#e0b494', skinShade: '#b08060' } as Look7} O={{ ...ISL_M.O, top: i ? '#4a5a7a' : '#5a5a5a' }} light={[0.2, -0.9]} expr="resolve" headFlip={i === 0} look={[i ? -12 : 12, -6]} st={{ body: ISL_M.body, handR: [80, -900], handL: [-60, -880], gestR: 'hold', gestL: 'hold' }} f={f} seed={sd} hold={<rect x={-40} y={-40} width={80} height={60} rx={8} fill="#1c1c20" stroke={INK7} strokeWidth={3} />} />)}
    </g>} overlay={<InfoCard title="Su relato fue respaldado" source="Modelos de corrientes oceánicas y testimonios · J. Franklin, «438 días» (2015)" o={sm(f, A(74.0), A(74.6))} y={300} />} />
    {fl > 0 ? <AbsoluteFill style={{ backgroundColor: '#fff', opacity: fl * 0.5 }} /> : null}</AbsoluteFill>; };
// A17 · 76.90 — "Había sobrevivido 438 días en una pequeña embarcación, rodeado de agua y sin saber si volvería a ver tierra firme.": the panga at sunset; the sea; pull away
const A17: React.FC = () => { const f = useCurrentFrame();
  return <Sea p="a17" f={f} mood="sunset" amp={0.6} keys={[{ f: 0, x: 540, y: 1250, zoom: 1.6 }, { f: 268, x: 540, y: 1080, zoom: 0.92, ease: 'inOutCubic' }]}
    mg={<Panga x={540} y={1380 + bobOf(f, 0.4)} s={0.5} rock={rockOf(f, 0.6)} worn={1} motor={false}><SeatedPerson id="al" x={160} y={40} s={1.0} L={ALV_LATE.L} O={ALV_LATE.O} light={[0, -1]} expr="calmConcern" headFlip look={[10, -4]} blink={blinkOrganic(f, 3)} pose={seatPose({ fwd: 0.4, slump: 0.4 })} /></Panga>} />; };

export const EP15_SHOTS: Array<[number, React.FC, Trans]> = [
  [0, A01, 'cut'], [3.0, A02, 'fade'], [7.6, A03, 'dip'], [15.2, A04, 'fade'], [19.5, A05, 'cut'], [22.0, A06, 'cut'], [26.2, A07, 'dip'], [30.5, A08, 'fade'], [36.5, A09, 'dip'],
  [40.0, A10, 'fade'], [42.9, A11, 'fade'], [48.6, A12, 'fade'], [53.1, A13, 'dip'], [57.4, A14, 'fade'], [62.9, A15, 'fade'], [68.6, A16, 'dip'], [76.9, A17, 'dip'],
];
const LEN = 6;
const shotRange15 = (i: number): [number, number] => { const [t] = EP15_SHOTS[i]; const start = sec(t), end = i + 1 < EP15_SHOTS.length ? sec(EP15_SHOTS[i + 1][0]) : EP15_TOTAL_FRAMES; return [Math.max(0, start - (t > 0 ? LEN : 0)), end]; };
const Outro: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{ backgroundColor: '#08060a', opacity: interpolate(f, [EP15_TOTAL_FRAMES - 24, EP15_TOTAL_FRAMES - 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }), pointerEvents: 'none' }} />; };
export const Ep15Alvarenga: React.FC<{ audio?: string; subs?: boolean }> = ({ audio = 'audio/ep15_alvarenga_mix.mp3', subs = true }) => (
  <AbsoluteFill style={{ backgroundColor: '#050506' }}>
    {audio ? <Audio src={staticFile(audio)} /> : null}
    {EP15_SHOTS.map(([, C, tr], i) => { const [from, end] = shotRange15(i); return <Sequence key={i} from={from} durationInFrames={end - from} name={`A${String(i + 1).padStart(2, '0')}`}><TransIn kind={tr} len={tr === 'dip' ? 12 : LEN}><C /></TransIn></Sequence>; })}
    {subs ? <DocumentarySubtitles chunks={EP15_SUBTITLES} defaultYPct={82} /> : null}
    <Outro />
  </AbsoluteFill>
);
export const Ep15QA: React.FC = () => { const k = useCurrentFrame(); const [from, end] = shotRange15(k); const C = EP15_SHOTS[k][1]; return <AbsoluteFill style={{ backgroundColor: '#000' }}><Sequence from={k - Math.round((end - from) * 0.6)}><C /></Sequence></AbsoluteFill>; };
export const EP15_N = EP15_SHOTS.length;
void talkSt;
