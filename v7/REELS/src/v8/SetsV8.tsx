// SHADO CLIPS V8 — Ep07 production sets built ONLY from the approved V8.2 systems (Rock, vegetation, WaterV8, LightRig).
import React from 'react';
import { INK7 } from '../v7/GeometryV7';
import { Look7, Outfit7, SeatedPerson } from '../v7/RigV7';
import { blinkAt, breathePose, crowdPose, StandingPerson, talkAt, walkPhase } from '../v7/RigV7Motion';
import { BOYS, COACH, DIVER, DIVER2, OUT_DIVER, P_CROSSLEG, P_LEAN } from './CastV8';
import {
  Banana, boulderPts, CAVE, Fern, Grass, JUNGLE, JUNGLE_FAR, KARST, LampBeam, LeafClump, Liana, LightRig, MUD, Pt, RainV8, Rock, roundedPoly, rr, WaterV8,
} from './NatureV8';
import { P_HUG } from '../videos/ep06_banco_rio/Cast';

export const poly = (p: Pt[]) => roundedPoly(p, 0.55);

// ------------------------------------------------------------------------------------------- ADULT CAST (Thai families, rescuers, officials)
const SK = [
  { skin: '#cf9a72', skinShade: '#9c654c', skinDeep: '#704434', skinLight: '#ecbd96', blush: '#c47058', lip: '#985248' },
  { skin: '#d9a37e', skinShade: '#a86f55', skinDeep: '#7a4a3c', skinLight: '#f2c7a2', blush: '#cf7a62', lip: '#a35a50' },
  { skin: '#b9805c', skinShade: '#86523c', skinDeep: '#5c3428', skinLight: '#d8a37e', blush: '#ad5e48', lip: '#80443a' },
  { skin: '#f0c8ac', skinShade: '#c48a7c', skinDeep: '#9a6262', skinLight: '#ffe8d4', blush: '#e89080', lip: '#c06a68' },
];
const ad = (hair: Look7['hair'], sk: number, hb: string, extra: Partial<Look7> = {}): Look7 => ({ ...SK[sk], hair, hairBase: hb, hairShade: '#0a0707', hairLight: '#4a3a30', iris: '#2c1a12', ...extra } as Look7);
const of = (top: string, sh: string, lt: string, bottom = '#2a2a30', extra: Partial<Outfit7> = {}): Outfit7 => ({ top, topShade: sh, topLight: lt, inner: top, innerShade: sh, bottom, bottomShade: '#141418', bottomLight: '#44444e', shoe: '#1a1a1c', shoeShade: '#0a0a0c', ...extra });
export const ADULTS: Array<{ L: Look7; O: Outfit7 }> = [
  { L: ad('bob', 0, '#120c0a'), O: of('#e8b830', '#a88220', '#f6d870') },             // mother, yellow raincoat
  { L: ad('buzz', 2, '#1a1210'), O: of('#2a5aa8', '#1a3a74', '#5a86cc') },            // father
  { L: ad('bun', 1, '#1a1412', { hairShade: '#080606' }), O: of('#7a3a8a', '#4e2258', '#a266b2') }, // grandmother-like elder
  { L: ad('employeeShort', 0, '#140e0c'), O: of('#d8662a', '#9a441a', '#f29460') },   // rescuer orange
  { L: ad('cap', 2, '#140e0c'), O: of('#3a4a32', '#22301e', '#5a6a4a', '#2a3424') },  // navy/soldier green
  { L: ad('spiky', 1, '#120c0a'), O: of('#e8e2c8', '#b0aa90', '#ffffff') },          // volunteer
  { L: ad('bob', 3, '#3a2a20'), O: of('#2f8a4f', '#1e5a34', '#5ab37a') },             // foreign volunteer
  { L: ad('husbandGrey', 3, '#cfc7bd', { hairShade: '#8e8780', hairLight: '#efe9e2', glasses: true }), O: of('#1c1e24', '#0c0d10', '#3a3e48', '#14161c') }, // R. Harris (wetsuit)
];
export const HARRIS = ADULTS[7];

// ------------------------------------------------------------------------------------------- CAVE CHAMBER (the ledge)
export type KidMode = 'discovery' | 'refuge' | 'meditate' | 'write' | 'drink' | 'wait';
type Kid = { i: number; x: number; y: number; s: number; stand?: boolean; pose?: 'hug' | 'lean' | 'knee' | 'rest'; flip?: boolean };
export const KIDS: Kid[][] = [
  [{ i: 10, x: 770, y: 764, s: 0.24, pose: 'hug' }, { i: 11, x: 935, y: 758, s: 0.24, pose: 'rest', flip: true }],
  [{ i: 7, x: 650, y: 952, s: 0.29, pose: 'knee' }, { i: 8, x: 905, y: 946, s: 0.29, pose: 'hug', flip: true }, { i: 9, x: 1025, y: 958, s: 0.26, stand: true }],
  [{ i: 3, x: 520, y: 1170, s: 0.36, pose: 'hug' }, { i: 4, x: 690, y: 1158, s: 0.34, stand: true }, { i: 5, x: 860, y: 1164, s: 0.35, pose: 'lean', flip: true }, { i: 6, x: 1012, y: 1180, s: 0.34, pose: 'rest' }],
  [{ i: 1, x: 430, y: 1368, s: 0.44, pose: 'knee' }, { i: 0, x: 625, y: 1352, s: 0.42, stand: true }, { i: 2, x: 805, y: 1360, s: 0.43, pose: 'lean', flip: true }],
];
const TIERS: Pt[][] = [
  [[590, 796], [700, 752], [840, 738], [980, 750], [1140, 772], [1140, 930], [590, 930]],
  [[510, 994], [640, 944], [800, 930], [960, 940], [1140, 962], [1140, 1150], [510, 1150]],
  [[390, 1214], [520, 1164], [700, 1150], [880, 1156], [1040, 1170], [1140, 1192], [1140, 1360], [390, 1360]],
  [[270, 1404], [380, 1362], [560, 1346], [760, 1350], [920, 1370], [1012, 1404], [1012, 1480], [270, 1480]],
];
const kidPose = (k: Kid) => k.pose === 'lean' ? P_LEAN : k.pose === 'knee' ? { ...crowdPose(2), headTilt: -14 } : k.pose === 'rest' ? crowdPose(1) : P_HUG;

const KidAct: React.FC<{ k: Kid; f: number; mode: KidMode; L: Pt; look: number }> = ({ k, f, mode, L, look }) => {
  const B = BOYS[k.i];
  const startle = mode === 'discovery' ? Math.min(1, Math.max(0, (f - 10 - (k.i % 5) * 4) / 14)) * look : 0;
  const expr = mode === 'discovery' ? (startle > 0.5 ? (k.i % 3 === 0 ? 'startled' : k.i % 3 === 1 ? 'moved' : 'listen') : 'downcast')
    : mode === 'meditate' ? 'neutral' : mode === 'write' ? 'listen' : mode === 'drink' ? 'worried' : mode === 'wait' ? 'worried' : (['downcast', 'worried', 'listen', 'neutral'][k.i % 4] as 'downcast');
  const eyesClosed = mode === 'meditate' ? 0.92 : 0;
  const lk: Pt = mode === 'discovery' ? [startle > 0.3 ? -8 : (k.i % 2 ? 6 : -6), 8 - startle * 2] : mode === 'write' ? [-2, 12] : [(k.i % 3 - 1) * 6, 6];
  if (k.stand && mode !== 'meditate') {
    return <StandingPerson id={`kid${k.i}`} x={k.x} y={k.y} s={k.s * 0.8} L={B.L} O={B.O} expr={expr as 'listen'} light={L} look={lk} headFlip={k.flip} blink={blinkAt(f, k.i)} f={f} seed={k.i}
      st={{ hipShift: Math.sin(f * 0.06 + k.i) * 10, headTilt: -6 + Math.sin(f * 0.04 + k.i) * 3, handR: mode === 'discovery' && k.i === 0 && startle > 0.4 ? [-20, -1060] : undefined }} />;
  }
  let pose = kidPose(k);
  if (mode === 'meditate') pose = { ...P_CROSSLEG, headTilt: -4 };
  if (mode === 'write') pose = { ...P_HUG, hands: 'free', elL: [-140, -300], wrL: [-40, -300], elR: [120, -290], wrR: [30, -306 + Math.sin(f * 0.5 + k.i) * 5], headTilt: -14 };
  if (mode === 'drink' && k.i === 1) pose = { ...P_HUG, hands: 'free', elL: [-120, -500], wrL: [-30, -560], elR: [110, -500], wrR: [20, -560], headTilt: 10 };
  return <SeatedPerson id={`kid${k.i}`} x={k.x} y={k.y} s={k.s} L={B.L} O={B.O} pose={breathePose({ ...pose, headTilt: pose.headTilt + Math.sin(f * 0.03 + k.i) * 2 }, f, k.i + 2, mode === 'meditate' ? 2 : 1.3)}
    expr={expr as 'listen'} light={L} headFlip={k.flip} look={lk} blink={Math.max(eyesClosed, blinkAt(f, k.i))}
    front={mode === 'write' ? <g transform="translate(-10,-300) rotate(-6)"><rect x={-70} y={-40} width={140} height={90} fill="#f4f0e2" stroke={INK7} strokeWidth={4} />{[0, 1, 2, 3].map((r) => <path key={r} d={`M-56,${-24 + r * 18} l${60 + ((f * 2 + r * 30 + k.i * 9) % 50)},0`} stroke="#3a4a7a" strokeWidth={3} />)}</g> : undefined} />;
};

export const CaveChamber: React.FC<{
  p: string; f: number; mode: KidMode; beams: LampBeam[]; divers?: number; missing?: number[]; coachOut?: boolean; ambient?: number; extraLit?: React.ReactNode; look?: number; dripX?: number;
}> = ({ p, f, mode, beams, divers = 0, missing = [], coachOut, ambient = 0.09, extraLit, look = 1, dripX }) => {
  const LIGHT: Pt = beams.length ? [Math.sign(beams[0].x - 700) || -0.8, 0.6] : [-0.8, 0.6];
  const wall = `M-100,-100 L1180,-100 L1180,1500 L-100,1500 Z ${poly([[170, 330], [300, 290], [430, 360], [470, 520], [430, 700], [320, 770], [200, 720], [150, 560]])}`;
  const ceiling = 'M-100,-100 L1180,-100 L1180,190 C1040,250 920,210 800,268 C660,330 540,236 400,276 C260,310 120,230 -100,270 Z';
  const coach = mode === 'meditate' ? { x: 560, y: 1356, s: 0.46, sit: true } : { x: 790, y: 940, s: 0.38, sit: false };
  const row = (ri: number) => KIDS[ri].filter((k) => !missing.includes(k.i));
  const shadowOf = (ri: number) => (
    <g filter={`url(#${p}_silF)`} opacity={0.45} style={{ mixBlendMode: 'multiply' }} transform={`translate(${70 - ri * 6},${-46 + ri * 4})`}>
      {row(ri).map((k) => <KidAct key={k.i} k={k} f={f} mode={mode} L={LIGHT} look={look} />)}
    </g>
  );
  const coachFig = coachOut ? null : coach.sit
    ? <SeatedPerson id="coachM" x={coach.x} y={coach.y} s={coach.s * COACH.s} L={COACH.L} O={COACH.O} pose={breathePose(P_CROSSLEG, f, 1, 2.2)} expr="neutral" light={LIGHT} blink={0.92} look={[0, 6]} />
    : <StandingPerson id="coach" x={coach.x} y={coach.y} s={coach.s * COACH.s} L={COACH.L} O={COACH.O} expr={mode === 'discovery' ? 'moved' : 'resolve'} light={LIGHT} look={[-8, 10]} blink={blinkAt(f, 40)} f={f} seed={40}
      st={{ handL: mode === 'discovery' ? [-150, -620] : undefined, headTilt: -8, hipShift: Math.sin(f * 0.05) * 8 }} />;
  const upper = (shadows: boolean) => (
    <g>
      {TIERS.map((t, ri) => (
        <g key={ri}>
          <Rock p={p} id={`${p}_t${ri}${shadows ? '' : 'r'}`} d={poly(t)} pal={CAVE} seed={ri * 17 + 3} bbox={[t[0][0], Math.min(...t.map((q) => q[1])), 1140 - t[0][0], 200]} wet={0.9} streaks={3} strata={-10} light={[-0.8, 0.5]} ledges={1} rim="#ffe9c4" />
          <path d={`M${t[0][0] + 20},${t[0][1] - 4} ${t.slice(1, 6).map((q) => `L${q[0]},${q[1] - 2}`).join(' ')} L${t[5][0]},${t[5][1] + 26} ${t.slice(1, 5).reverse().map((q) => `L${q[0]},${q[1] + 22}`).join(' ')} Z`} fill={MUD.base} opacity={0.85} />
          {shadows && ri < 3 ? shadowOf(ri + 1) : null}
          {(mode === 'meditate' ? ri === 3 : ri === 1) ? coachFig : null}
          {row(ri).map((k) => <KidAct key={k.i} k={k} f={f} mode={mode} L={LIGHT} look={look} />)}
        </g>
      ))}
    </g>
  );
  const waterClip = 'M-120,1452 C80,1440 240,1470 300,1462 L1012,1462 C1062,1450 1102,1444 1180,1446 L1180,2100 L-120,2100 Z';
  const scene = (
    <g>
      <rect x={-200} y={-200} width={1500} height={2400} fill="#0b0c0c" />
      <Rock p={p} id={`${p}_wall`} d={wall} pal={CAVE} seed={41} bbox={[-100, -100, 1280, 1600]} streaks={18} wet={0.7} strata={-12} light={[-0.8, 0.5]} ledges={3} />
      <radialGradient id={`${p}_rec`} cx="0.45" cy="0.55" r="0.6"><stop offset="0" stopColor="#020303" /><stop offset="0.7" stopColor="#14110e" /><stop offset="1" stopColor="#3a3028" /></radialGradient>
      <path d={poly([[170, 330], [300, 290], [430, 360], [470, 520], [430, 700], [320, 770], [200, 720], [150, 560]])} fill={`url(#${p}_rec)`} filter={`url(#${p}_soft6)`} />
      <Rock p={p} id={`${p}_ceil`} d={ceiling} pal={CAVE} seed={77} bbox={[-100, -100, 1280, 430]} streaks={8} wet={0.6} strata={-4} light={[-0.8, 0.5]} ledges={1} />
      {dripX !== undefined ? Array.from({ length: 3 }, (_, k) => { const t = ((f + k * 17) % 40) / 40; return <ellipse key={k} cx={dripX} cy={300 + t * 1000} rx={4} ry={7} fill="#dfe9ea" opacity={1 - t * 0.6} />; }) : null}
      {upper(true)}
      <Rock p={p} id={`${p}_lrock`} d={poly([[-120, 860], [60, 900], [190, 1040], [240, 1250], [210, 1470], [-120, 1500]])} pal={{ ...CAVE, base: '#5a4e42' }} seed={91} bbox={[-120, 860, 360, 640]} wet={1} streaks={4} strata={-20} light={[0.8, 0.3]} rim="#ffe9c4" />
      <WaterV8 p={p} id={`${p}_w`} clip={waterClip} y0={1446} y1={2000} x0={-120} x1={1180} f={f} c={['#2f4844', '#1c2c2a', '#0c1414']} flow={[0.25, 0.5]}
        contacts={[[300, 1462, 60], [640, 1462, 140], [960, 1460, 80]]} glints={beams.length ? [[560, 1500, 300], [760, 1520, 220]] : []} />
      {divers > 0 ? <StandingPerson id="dvA" x={244} y={2118} s={0.7} L={DIVER} O={OUT_DIVER} expr="startled" light={[0.4, -0.9]} look={[-10, -10]} headFlip st={{ headTilt: -12 + Math.sin(f * 0.08) * 3 }} blink={blinkAt(f, 3)} f={f} seed={1} /> : null}
      {divers > 1 ? <StandingPerson id="dvB" x={424} y={1988} s={0.55} L={DIVER2} O={OUT_DIVER} expr="startled" light={[0.4, -0.9]} look={[-10, -12]} headFlip st={{ headTilt: -14 + Math.sin(f * 0.07 + 1) * 3 }} blink={blinkAt(f, 7)} f={f} seed={2} /> : null}
      {divers > 0 ? <WaterV8 p={p} id={`${p}_w2`} clip="M-120,1470 C120,1462 300,1480 600,1474 L1180,1470 L1180,2100 L-120,2100 Z" y0={1470} y1={2000} x0={-120} x1={1180} f={f + 5}
        c={['#284040', '#182826', '#0a1210']} flow={[0.25, 0.5]} contacts={[[250, 1486, 120], [430, 1494, 96]]} glints={beams.length ? [[640, 1560, 360]] : []} /> : null}
    </g>
  );
  return <LightRig p={`${p}_L`} f={f} beams={beams} ambient={ambient} night={0.34} vol={0.2} scene={scene}
    reflect={{ y0: 1446, clip: waterClip, node: upper(false), o: 0.5 }}
    litExtras={<g>
      <clipPath id={`${p}_cau`}><path d={poly(TIERS[3])} /><path d="M-120,860 L240,1000 L240,1470 L-120,1500 Z" /></clipPath>
      <rect x={-120} y={1260} width={1300} height={230} filter={`url(#${p}_caus)`} clipPath={`url(#${p}_cau)`} opacity={0.5} style={{ mixBlendMode: 'screen' }} />
      {extraLit}
    </g>} />;
};

// ------------------------------------------------------------------------------------------- FLOODED PASSAGE (organic tunnel, receding)
/** Organic opening (irregular, wider than tall) around (cx,cy); points below `floor` are pushed under the floor line. */
const opening = (cx: number, cy: number, rx: number, ry: number, seed: number, floor: number): Pt[] => {
  const n = 14;
  return Array.from({ length: n }, (_, k) => {
    const a = (k / n) * Math.PI * 2 - Math.PI / 2, r = 0.78 + rr(seed * 7 + k) * 0.34;
    const x = cx + Math.cos(a) * rx * r, y = cy + Math.sin(a) * ry * r * (Math.sin(a) < 0 ? 1 : 1.25);
    return [x, Math.sin(a) > 0.35 ? Math.max(y, floor + 60) : y] as Pt;
  });
};
/** Flooded passage receding to a vanishing point: far + mid organic rock rings in haze, near wall lobes, perspective water. */
export const FloodPassage: React.FC<{ p: string; f: number; waterY: number; seed?: number; children?: React.ReactNode; front?: React.ReactNode; murky?: boolean; flow?: number; vp?: Pt; bank?: boolean }> = ({ p, f, waterY, seed = 1, children, front, murky, flow = 0.6, vp = [560, 980], bank }) => {
  const R = 'M-400,-400 L1500,-400 L1500,2600 L-400,2600 Z ';
  const o3 = opening(vp[0], vp[1], 170, 120, seed + 1, waterY - 120);
  const o2 = opening(vp[0] - 20, vp[1] - 40, 460, 380, seed + 2, waterY - 60);
  const waterC: [string, string, string] = murky ? ['#6a6448', '#4a4a36', '#22261c'] : ['#2f4844', '#1c2c2a', '#0c1414'];
  return (
    <g>
      <rect x={-400} y={-400} width={1900} height={3000} fill="#050607" />
      <radialGradient id={`${p}_vpg`} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#3a4446" stopOpacity={0.55} /><stop offset="1" stopColor="#050607" stopOpacity={0} /></radialGradient>
      <ellipse cx={vp[0]} cy={vp[1]} rx={260} ry={200} fill={`url(#${p}_vpg)`} />
      <Rock p={p} id={`${p}_far`} d={R + poly(o3)} pal={{ ...CAVE, base: '#3e3830', light: '#5e5446', dark: '#141210' }} seed={seed + 3} bbox={[vp[0] - 420, vp[1] - 360, 840, 760]} wet={0.5} streaks={6} ledges={2} light={[0, 0.2]} lobes={8} />
      <rect x={-400} y={-400} width={1900} height={3000} fill="#7c8c90" opacity={0.1} />
      <Rock p={p} id={`${p}_mid`} d={R + poly(o2)} pal={CAVE} seed={seed + 7} bbox={[vp[0] - 760, vp[1] - 760, 1520, 1500]} wet={0.75} streaks={12} ledges={3} light={[-0.5, 0.4]} lobes={14} />
      <rect x={-400} y={-400} width={1900} height={3000} fill="#9aa8aa" opacity={0.05} />
      {bank ? <Rock p={p} id={`${p}_bank`} d={poly([[-400, waterY - 70], [100, waterY - 110], [520, waterY - 90], [900, waterY - 120], [1500, waterY - 80], [1500, waterY + 80], [-400, waterY + 80]])} pal={{ ...CAVE, base: '#5a4c3e' }} seed={seed + 9} bbox={[-400, waterY - 120, 1900, 200]} wet={0.9} streaks={3} ledges={1} light={[0, -1]} /> : null}
      <WaterV8 p={p} id={`${p}_w`} clip={`M-400,${waterY} L1500,${waterY} L1500,2600 L-400,2600 Z`} y0={waterY} y1={2300} x0={-400} x1={1500} f={f} c={waterC} flow={[flow, 0.5]}
        contacts={[[vp[0] - 300, waterY + 6, 160], [vp[0] + 300, waterY + 6, 160]]} />
      {children}
      <Rock p={p} id={`${p}_nl`} d={poly([[-400, -400], [60, -400], [40, 200], [-30, 640], [40, 1080], [-20, waterY + 40], [-400, waterY + 120]])} pal={CAVE} seed={seed + 11} bbox={[-400, -400, 460, waterY + 520]} wet={0.9} streaks={6} ledges={3} light={[0.8, 0.2]} rim="#ffe9c4" />
      <Rock p={p} id={`${p}_nr`} d={poly([[1500, -400], [1060, -400], [1100, 260], [1040, 700], [1110, 1100], [1060, waterY + 40], [1500, waterY + 120]])} pal={CAVE} seed={seed + 13} bbox={[1040, -400, 460, waterY + 520]} wet={0.9} streaks={6} ledges={3} light={[-0.8, 0.2]} rim="#ffe9c4" />
      <Rock p={p} id={`${p}_ce`} d={`M-400,-400 L1500,-400 L1500,120 C1240,${230 + rr(seed) * 60} 1000,${160 + rr(seed + 1) * 60} 760,${240 + rr(seed + 2) * 50} C520,${300 + rr(seed + 3) * 40} 300,${180 + rr(seed + 4) * 50} -400,240 Z`} pal={CAVE} seed={seed + 17} bbox={[-400, -400, 1900, 720]} wet={0.6} streaks={6} ledges={1} light={[0, 1]} />
      {front}
    </g>
  );
};

// ------------------------------------------------------------------------------------------- EXTERIOR (cave entrance + variants)
const BikeV8: React.FC<{ x: number; y: number; s: number; c: string; rot?: number; sy?: number }> = ({ x, y, s, c, rot = 0, sy = 1 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s},${s * sy})`}>
    {[-110, 110].map((wx) => <g key={wx}><circle cx={wx} cy={-62} r={60} fill="none" stroke="#141416" strokeWidth={10} />{[0, 45, 90, 135].map((a) => <line key={a} x1={wx + Math.cos((a * Math.PI) / 180) * 52} y1={-62 + Math.sin((a * Math.PI) / 180) * 52} x2={wx - Math.cos((a * Math.PI) / 180) * 52} y2={-62 - Math.sin((a * Math.PI) / 180) * 52} stroke="#8a8e96" strokeWidth={1.6} />)}<circle cx={wx} cy={-62} r={6} fill="#222" /></g>)}
    <path d="M-110,-62 L-14,-62 L48,-152 L-58,-152 Z M-14,-62 L-66,-178 M48,-152 L110,-62 M48,-152 L58,-200 L98,-204" fill="none" stroke={c} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />
    <path d="M-104,-70 L-20,-70 M-52,-146 L40,-146" stroke="#ffffff" strokeOpacity={0.45} strokeWidth={3} />
    <rect x={-92} y={-190} width={54} height={13} rx={6} fill="#141414" />
  </g>
);
export type Tod = 'day' | 'rain' | 'night' | 'dawn' | 'sunset';
const SKY: Record<Tod, [string, string, string]> = { day: ['#7aa6c8', '#b9d2dc', '#e4ecdc'], rain: ['#4f5a62', '#8a979b', '#b3bdbd'], night: ['#0c1220', '#1a2436', '#2c3644'], dawn: ['#6a7aa0', '#e8a27a', '#ffd9a0'], sunset: ['#3a4a7a', '#d4785a', '#ffcf86'] };
export const SkyBG: React.FC<{ p: string; tod: Tod; f: number }> = ({ p, tod, f }) => (
  <g>
    <linearGradient id={`${p}_sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={SKY[tod][0]} /><stop offset="0.6" stopColor={SKY[tod][1]} /><stop offset="1" stopColor={SKY[tod][2]} /></linearGradient>
    <rect x={-900} y={-900} width={2900} height={2400} fill={`url(#${p}_sky)`} />
    {tod === 'dawn' || tod === 'sunset' ? <circle cx={760} cy={tod === 'dawn' ? 520 - f * 0.4 : 560} r={70} fill="#fff2c4" opacity={0.95} filter={`url(#${p}_soft6)`} /> : null}
    {tod === 'night' ? Array.from({ length: 40 }, (_, i) => <circle key={i} cx={rr(i) * 1080} cy={rr(i + 9) * 500} r={1.5 + rr(i + 3)} fill="#fff" opacity={0.4 + 0.3 * Math.sin(f * 0.1 + i)} />) : null}
    {Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx={-200 + i * 180 + ((f * 0.3) % 180)} cy={120 + rr(i) * 220} rx={260} ry={70 + rr(i + 1) * 40} fill={tod === 'night' ? '#1c2434' : tod === 'rain' ? (i % 2 ? '#5d6970' : '#9aa6aa') : '#ffffff'} opacity={tod === 'day' ? 0.5 : 0.55} filter={`url(#${p}_soft)`} />)}
  </g>
);
export const FarRidges: React.FC<{ p: string; tod: Tod }> = ({ p, tod }) => {
  const g = tod === 'night' ? { dark: '#0e1418', mid: '#141c20', light: '#1c262a', hi: '#24302e' } : tod === 'day' ? { dark: '#3e5a48', mid: '#4f6e58', light: '#668a6c', hi: '#8aa88a' } : JUNGLE_FAR;
  return <g>
    <path d="M-600,560 C-400,380 -260,420 -120,300 C0,200 120,330 260,280 C420,220 520,360 700,300 C860,250 980,340 1200,280 L1700,300 L1700,1200 L-600,1200 Z" fill={g.dark} />
    {Array.from({ length: 40 }, (_, i) => <LeafClump key={i} x={-500 + i * 52} y={300 + Math.sin(i * 0.6) * 60 + rr(i) * 40} r={48 + rr(i + 3) * 30} n={9} seed={i * 3} g={g} />)}
    <rect x={-800} y={360} width={2700} height={420} fill={tod === 'night' ? '#2a3440' : '#dfe6e6'} opacity={0.3} filter={`url(#${p}_soft)`} />
  </g>;
};
/** Cave entrance massif (approved F1 design) with toggles for weather, bikes, people layers, night lamps. */
export const Entrance: React.FC<{ p: string; f: number; tod: Tod; bikes?: boolean; rain?: boolean; people?: React.ReactNode; front?: React.ReactNode; memorial?: boolean }> = ({ p, f, tod, bikes = true, rain, people, front, memorial }) => {
  const night = tod === 'night';
  const pal = night ? { ...KARST, base: '#4e4a44', light: '#6e685c', dark: '#24211c' } : KARST;
  const stream = 'M478,1424 C548,1412 624,1414 690,1428 C712,1520 770,1600 846,1700 C904,1780 986,1860 1110,1970 L560,1970 C560,1860 520,1760 502,1660 C482,1560 452,1480 478,1424 Z';
  const stones: Array<[number, number, number, number, number]> = [[612, 1560, 120, 74, 3], [790, 1712, 150, 86, 7], [560, 1850, 170, 90, 11], [170, 1520, 300, 210, 17], [990, 1490, 220, 150, 23], [930, 1620, 110, 60, 29]];
  const g = night ? { dark: '#0c160e', mid: '#14241a', light: '#1e3424', hi: '#2c4630' } : JUNGLE;
  return (
    <g>
      <Rock p={p} id={`${p}_back`} d={poly([[-120, 700], [120, 600], [360, 560], [600, 520], [860, 540], [1180, 600], [1180, 1000], [-120, 1000]])} pal={{ ...pal, base: night ? '#44403a' : '#8a8070' }} seed={61} bbox={[-120, 520, 1300, 480]} streaks={14} moss={0.5} wet={0.5} ledges={1} light={[-0.5, -0.85]} />
      <radialGradient id={`${p}_in`} cx="0.52" cy="0.48" r="0.6"><stop offset="0" stopColor="#030404" /><stop offset="0.5" stopColor="#0e1214" /><stop offset="1" stopColor="#2a2c28" /></radialGradient>
      <rect x={260} y={760} width={620} height={720} fill={`url(#${p}_in)`} />
      <linearGradient id={`${p}_iw`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={night ? '#2a2620' : '#5a5446'} /><stop offset="1" stopColor="#16171a" /></linearGradient>
      <path d={poly([[330, 860], [420, 930], [500, 1030], [552, 1120], [560, 1230], [530, 1330], [450, 1400], [360, 1462], [300, 1200]])} fill={`url(#${p}_iw)`} filter={`url(#${p}_rough)`} />
      <path d={poly([[810, 860], [730, 960], [668, 1060], [640, 1160], [652, 1270], [700, 1360], [800, 1462], [860, 1200]])} fill="#141518" filter={`url(#${p}_rough)`} />
      <path d="M380,1462 C440,1380 520,1320 580,1300 C640,1310 720,1370 790,1462 Z" fill="#3a4a48" />
      <Rock p={p} id={`${p}_lb`} d={poly([[-100, 640], [80, 600], [230, 650], [330, 760], [372, 842], [352, 930], [386, 1012], [346, 1100], [374, 1204], [350, 1320], [394, 1460], [-100, 1490]])} pal={pal} seed={7} bbox={[-100, 600, 484, 890]} streaks={10} moss={0.75} wet={0.9} ledges={3} light={[-0.6, -0.8]} />
      <Rock p={p} id={`${p}_rb`} d={poly([[1180, 590], [990, 600], [866, 660], [796, 760], [770, 852], [800, 944], [772, 1034], [812, 1132], [780, 1244], [814, 1352], [792, 1460], [1180, 1470]])} pal={{ ...pal, base: night ? '#3a3630' : '#7a7262', dark: '#2e2a24' }} seed={19} bbox={[796, 590, 384, 880]} streaks={12} moss={0.5} wet={0.7} ledges={3} light={[-0.6, -0.8]} />
      <Rock p={p} id={`${p}_ov`} d={poly([[140, 650], [300, 572], [520, 540], [760, 556], [930, 610], [968, 706], [850, 790], [760, 870], [640, 842], [520, 840], [420, 872], [336, 806], [240, 730]])} pal={pal} seed={31} bbox={[140, 540, 828, 330]} streaks={8} moss={0.6} wet={0.7} ledges={1} light={[-0.5, -0.85]} />
      <path d="M336,806 C380,850 420,872 420,872 C470,850 520,840 640,842 C700,846 740,860 760,870 C760,880 700,900 640,894 C560,884 480,896 420,910 C380,890 350,850 336,806 Z" fill="#2a2620" opacity={0.85} filter={`url(#${p}_roughS)`} />
      {Array.from({ length: 22 }, (_, i) => <LeafClump key={`t${i}`} x={-60 + i * 56} y={560 + Math.sin(i * 0.9) * 40 - (i > 6 && i < 14 ? 30 : 0)} r={70 + rr(i * 3) * 50} n={18} seed={i * 7 + 1} g={g} sway={Math.sin(f * 0.05 + i) * 3} />)}
      {Array.from({ length: 7 }, (_, i) => <Liana key={`l${i}`} x={300 + i * 80 + rr(i) * 30} y={560 + rr(i + 2) * 60} len={160 + rr(i * 5) * 260} sway={(rr(i * 3) - 0.5) * 140 + Math.sin(f * 0.05 + i) * 8} g={g} seed={i * 11} w={3 + rr(i) * 3} />)}
      <Fern x={250} y={1000} len={210} ang={-150} seed={3} g={g} />
      <Fern x={860} y={960} len={230} ang={-30} seed={7} g={g} curl={-0.35} />
      <path d="M-80,1410 C200,1380 420,1404 560,1420 C720,1410 920,1390 1160,1400 L1160,2050 L-80,2050 Z" fill={night ? '#3a2e24' : MUD.base} />
      <clipPath id={`${p}_mudc`}><path d="M-80,1410 C200,1380 420,1404 560,1420 C720,1410 920,1390 1160,1400 L1160,2050 L-80,2050 Z" /></clipPath>
      <g clipPath={`url(#${p}_mudc)`}>
        <rect x={-80} y={1380} width={1240} height={680} filter={`url(#${p}_tex2)`} style={{ mixBlendMode: 'multiply' }} opacity={0.7} />
        {[[120, 1760, 150, 30], [300, 1900, 120, 24], [1000, 1880, 140, 28]].map(([x, y, w, h], i) => <g key={i}><ellipse cx={x} cy={y} rx={w} ry={h} fill={night ? '#3a4450' : '#8e9ca0'} opacity={0.75} /><ellipse cx={x - w * 0.2} cy={y - h * 0.2} rx={w * 0.5} ry={h * 0.3} fill={night ? '#5a6878' : '#c4cfd0'} opacity={0.6} /></g>)}
      </g>
      <WaterV8 p={p} id={`${p}_st`} clip={stream} y0={1410} y1={1980} x0={440} x1={1120} f={f} c={night ? ['#2a3436', '#1c2224', '#101416'] : ['#56604e', '#45473a', '#2c3228']} flow={[1.2, 1]} rain={rain ? 34 : 0}
        contacts={[[612, 1594, 60], [790, 1752, 76], [560, 1892, 86], [930, 1650, 54]]} />
      {stones.map(([x, y, w, h, sd], i) => <Rock key={i} p={p} id={`${p}_b${i}`} d={poly(boulderPts(x, y, w, h, sd, 9))} pal={pal} seed={sd} bbox={[x - w / 2, y - h / 2, w, h]} moss={i === 3 ? 0.6 : 0.3} wet={0.9} streaks={2} strata={-12} rough={false} />)}
      {memorial ? <g>
        <rect x={140} y={1330} width={150} height={190} rx={8} fill="#cdbf9f" stroke={INK7} strokeWidth={5} />
        <circle cx={215} cy={1400} r={42} fill="#2f3a48" stroke={INK7} strokeWidth={4} />
        <path d="M185,1372 C190,1352 240,1352 245,1372" fill="#1c2430" />
        {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={120 + i * 14} cy={1520 + (i % 3) * 6} r={9} fill={['#f2c23a', '#e8a030', '#f4f0e2'][i % 3]} stroke={INK7} strokeWidth={2} />)}
        {[0, 1, 2].map((i) => <g key={`c${i}`}><rect x={160 + i * 36} y={1490} width={10} height={26} fill="#f4f0e2" /><ellipse cx={165 + i * 36} cy={1484 + Math.sin(f * 0.4 + i) * 2} rx={5} ry={9} fill="#ffcf6a" /></g>)}
      </g> : null}
      {bikes ? <><BikeV8 x={250} y={1600} s={1.05} c="#c0352f" rot={-7} /><BikeV8 x={1010} y={1600} s={0.95} c="#2a5aa8" rot={5} /><BikeV8 x={300} y={1780} s={1.0} c="#e8b830" rot={-4} sy={0.42} /></> : null}
      {[[60, 1430], [880, 1440], [1100, 1460], [420, 1440]].map(([x, y], i) => <Grass key={i} x={x} y={y} n={14} h={70 + i * 10} seed={i * 5} g={g} />)}
      <Banana x={1180} y={1440} len={420} ang={-150} seed={3} g={g} />
      {people}
      {rain ? <RainV8 f={f} splashes={Array.from({ length: 24 }, (_, i) => [rr(i * 3) * 1080, 1420 + rr(i * 7) * 480] as Pt)} /> : null}
      {front}
    </g>
  );
};

// ------------------------------------------------------------------------------------------- MOUNTAIN (aerial range) + CROSS-SECTION
export const MountainAerial: React.FC<{ p: string; f: number; tod: Tod; lights?: boolean }> = ({ p, f, tod, lights }) => {
  const ridge = (y: number, amp: number, seed: number) => {
    const pts: Pt[] = [[-300, 2200]];
    for (let k = 0; k <= 16; k++) pts.push([-300 + k * 110, y - Math.abs(Math.sin(k * 0.7 + seed)) * amp - rr(seed + k) * amp * 0.4]);
    pts.push([1500, 2200]); return poly(pts);
  };
  const night = tod === 'night';
  const layers = [[640, 260, 3, 0.45], [820, 360, 7, 0.25], [1060, 420, 11, 0.1]] as const;
  return <g>
    {layers.map(([y, amp, sd, haze], i) => (
      <g key={i}>
        <Rock p={p} id={`${p}_m${i}`} d={ridge(y, amp, sd)} pal={night ? { ...KARST, base: '#1e2428', light: '#2a3236', dark: '#0c1012' } : { ...KARST, base: ['#7a8a80', '#6a7a68', '#5a6a52'][i], light: '#aab8a6' }} seed={sd * 3} bbox={[-300, y - amp, 1800, 1200]} streaks={20} wet={0.2} ledges={2} light={[-0.6, -0.8]} moss={0.8} />
        {Array.from({ length: 34 }, (_, k) => <LeafClump key={k} x={-280 + k * 50 + rr(k + i) * 30} y={y - amp * 0.4 + rr(k * 3 + i) * 500} r={(50 + rr(k) * 40) * (1 + i * 0.3)} n={10} seed={k * 7 + i} g={night ? { dark: '#0a100c', mid: '#121c16', light: '#1a2820', hi: '#22342a' } : i === 2 ? JUNGLE : JUNGLE_FAR} />)}
        <rect x={-400} y={y - amp} width={1900} height={500} fill={night ? '#1a2230' : '#e6ecec'} opacity={haze} filter={`url(#${p}_soft)`} />
      </g>
    ))}
    {lights ? Array.from({ length: 10 }, (_, i) => <circle key={i} cx={520 + rr(i) * 160} cy={1260 + rr(i + 4) * 60} r={4 + rr(i) * 3} fill="#ffe2a0" opacity={0.6 + 0.4 * Math.sin(f * 0.2 + i)} />) : null}
  </g>;
};
/** Cross-section of the mountain: organic labyrinth of passages from the entrance to the chamber; `flood` fills sumps. */
export const MountainSection: React.FC<{ p: string; f: number; trace: number; flood: number; chamberGlow?: number }> = ({ p, f, trace, flood, chamberGlow = 0 }) => {
  const path: Pt[] = [[90, 1520], [200, 1480], [300, 1500], [380, 1420], [470, 1440], [560, 1360], [640, 1400], [720, 1320], [820, 1350], [900, 1270], [980, 1300]];
  const d = path.map((q, i) => `${i ? 'L' : 'M'}${q[0]},${q[1]}`).join(' ');
  const len = path.reduce((s, q, i) => (i ? s + Math.hypot(q[0] - path[i - 1][0], q[1] - path[i - 1][1]) : 0), 0);
  return <g>
    <path d="M-200,1600 C0,1500 100,900 300,760 C420,680 520,520 640,540 C760,560 860,720 960,700 C1080,680 1200,900 1300,1600 Z" fill="#6a7a60" />
    <Rock p={p} id={`${p}_sec`} d="M-200,1700 C0,1560 120,980 300,830 C430,730 520,600 640,610 C760,620 850,770 960,760 C1080,750 1180,960 1300,1700 Z" pal={{ ...KARST, base: '#8a7c66' }} seed={5} bbox={[-200, 600, 1500, 1100]} streaks={10} ledges={4} wet={0.2} light={[-0.6, -0.8]} />
    {Array.from({ length: 30 }, (_, k) => <LeafClump key={k} x={-100 + k * 48} y={1500 - Math.max(0, 760 - Math.abs(k * 48 - 560) * 0.9) + rr(k) * 30} r={40 + rr(k) * 24} n={9} seed={k * 5} g={JUNGLE} />)}
    {/* labyrinth: side galleries + the main route (dark tunnels), flooded sumps fill with water */}
    {[[300, 1500, 420, 1300], [560, 1360, 600, 1180], [720, 1320, 820, 1160], [820, 1350, 960, 1440]].map(([a, b, c, e], i) => <path key={i} d={`M${a},${b} Q${(a + c) / 2 + 40},${(b + e) / 2 - 30} ${c},${e}`} stroke="#1c1814" strokeWidth={26} fill="none" strokeLinecap="round" opacity={0.85} />)}
    <path d={d} stroke="#120e0c" strokeWidth={44} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} stroke="#2f6a8a" strokeWidth={34} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${flood * len} ${len}`} opacity={0.85} />
    <path d={d} stroke="#ffd27a" strokeWidth={6} fill="none" strokeLinecap="round" strokeDasharray={`${trace * len} ${len}`} />
    <circle cx={90} cy={1520} r={18} fill="#ffd27a" stroke={INK7} strokeWidth={4} />
    <ellipse cx={980} cy={1290} rx={60} ry={34} fill="#ffcf7a" opacity={0.35 + chamberGlow * 0.5} filter={`url(#${p}_soft6)`} />
    <circle cx={980} cy={1300} r={14} fill="#fff2c4" opacity={0.4 + chamberGlow * 0.6} />
    {void f}
  </g>;
};

// ------------------------------------------------------------------------------------------- FOOTBALL FIELD
export const Field: React.FC<{ p: string; f: number; tod: Tod; play?: boolean }> = ({ p, f, tod, play = true }) => {
  const ball = { x: 300 + ((f * 6) % 600), y: 1500 - Math.abs(Math.sin(f * 0.12)) * 120 };
  return <g>
    <SkyBG p={p} tod={tod} f={f} />
    <FarRidges p={p} tod={tod} />
    <path d="M-200,1200 C300,1170 800,1180 1300,1200 L1300,2200 L-200,2200 Z" fill="#8a6a46" />
    <rect x={-200} y={1200} width={1500} height={1000} filter={`url(#${p}_tex2)`} style={{ mixBlendMode: 'multiply' }} opacity={0.6} />
    {Array.from({ length: 18 }, (_, i) => <Grass key={i} x={-100 + rr(i) * 1300} y={1220 + rr(i + 3) * 700} n={10} h={40 + rr(i) * 30} seed={i} g={JUNGLE} />)}
    <path d="M-200,1600 C300,1590 800,1592 1300,1600" stroke="#efe6d0" strokeWidth={6} fill="none" opacity={0.7} />
    <g transform="translate(860,1300)"><path d="M-130,0 L-130,-170 L130,-170 L130,0" fill="none" stroke="#f2f2ee" strokeWidth={10} />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-120 + i * 34},-160 L${-120 + i * 34},0`} stroke="#ddd" strokeWidth={2} />)}</g>
    {Array.from({ length: 6 }, (_, i) => <LeafClump key={`b${i}`} x={-100 + i * 260} y={1180 + rr(i) * 20} r={110} n={16} seed={i * 9} g={JUNGLE} />)}
    {play ? BOYS.slice(0, 8).map((B, i) => {
      const x = 120 + i * 120 + Math.sin(f * 0.05 + i) * 60, y = 1460 + (i % 3) * 90;
      return <StandingPerson key={i} id={`fld${i}`} x={x} y={y} s={0.34 * B.s} L={B.L} O={B.O} expr={i % 2 ? 'neutral' : 'listen'} light={[-0.6, -0.8]} headFlip={Math.cos(f * 0.05 + i) > 0} look={[(ball.x - x) / 60, 0]} blink={blinkAt(f, i)} f={f} seed={i}
        st={{ walk: walkPhase(Math.abs(Math.sin(f * 0.05 + i) * 60) / 0.34 + f * 3), facing: Math.cos(f * 0.05 + i) > 0 ? 1 : -1, stride: 60 }} />;
    }) : null}
    {play ? <g><ellipse cx={ball.x} cy={1530} rx={24} ry={6} fill="#000" opacity={0.25} /><circle cx={ball.x} cy={ball.y} r={18} fill="#f4f4f0" stroke={INK7} strokeWidth={4} /><path d={`M${ball.x - 8},${ball.y - 6} l8,-6 l8,6 l-3,9 l-10,0 z`} fill="#222" /></g> : null}
  </g>;
};

// ------------------------------------------------------------------------------------------- RESCUE CAMP
export const Camp: React.FC<{ p: string; f: number; tod: Tod; crowd?: number; table?: boolean; ambulance?: boolean; rain?: boolean; children?: React.ReactNode }> = ({ p, f, tod, crowd = 14, table, ambulance, rain, children }) => {
  const night = tod === 'night';
  return <g>
    <SkyBG p={p} tod={tod} f={f} />
    <FarRidges p={p} tod={tod} />
    <path d="M-200,1150 C300,1120 800,1130 1300,1150 L1300,2200 L-200,2200 Z" fill={night ? '#2e241c' : MUD.base} />
    <rect x={-200} y={1150} width={1500} height={1050} filter={`url(#${p}_tex2)`} style={{ mixBlendMode: 'multiply' }} opacity={0.7} />
    {/* tents (canopies), light towers, pipes and pumps */}
    {[[80, 1180, '#2a5aa8'], [420, 1160, '#f2f2ee'], [760, 1175, '#2f8a4f'], [1040, 1190, '#d8662a']].map(([x, y, c], i) => <g key={i} transform={`translate(${x},${y})`}>
      <path d="M-170,0 L-150,-170 L150,-170 L170,0" fill="none" stroke="#3a3a40" strokeWidth={8} />
      <path d="M-190,-160 L0,-250 L190,-160 Z" fill={String(c)} stroke={INK7} strokeWidth={5} />
      <path d="M-190,-160 L190,-160 L180,-140 L-180,-140 Z" fill="#000" opacity={0.25} />
    </g>)}
    {[200, 900].map((x) => <g key={x}><rect x={x - 6} y={760} width={12} height={420} fill="#4a4e56" /><rect x={x - 50} y={740} width={100} height={36} fill="#2a2c30" />{night || tod === 'rain' ? <circle cx={x} cy={770} r={90} fill="#fff4d0" opacity={0.25} filter={`url(#${p}_soft)`} /> : null}{[-30, 0, 30].map((dx) => <circle key={dx} cx={x + dx} cy={758} r={10} fill="#fff8e0" />)}</g>)}
    <path d="M-200,1700 C200,1680 500,1720 800,1690 C1000,1670 1200,1700 1300,1690" stroke="#1d3a6a" strokeWidth={22} fill="none" />
    <path d="M-200,1760 C220,1740 520,1780 820,1750 C1000,1730 1200,1760 1300,1750" stroke="#2a2a30" strokeWidth={18} fill="none" />
    {ambulance ? <g transform="translate(860,1420)"><rect x={-170} y={-170} width={340} height={170} rx={20} fill="#f4f4f2" stroke={INK7} strokeWidth={5} /><rect x={-150} y={-150} width={120} height={70} fill="#9fb8c8" /><path d="M60,-120 L100,-120 M80,-140 L80,-100" stroke="#c0272d" strokeWidth={14} /><rect x={-40} y={-196} width={80} height={24} rx={6} fill={Math.floor(f / 6) % 2 ? '#ff3b4a' : '#3d7bff'} />{[-110, 110].map((wx) => <circle key={wx} cx={wx} cy={0} r={36} fill="#1b1a1e" />)}</g> : null}
    {table ? <g transform="translate(540,1520)">
      <rect x={-300} y={-20} width={600} height={30} fill="#8a6a4a" stroke={INK7} strokeWidth={5} /><path d="M-280,10 L-280,180 M280,10 L280,180" stroke="#5a4030" strokeWidth={12} />
      <path d="M-240,-24 L240,-24 L260,-14 L-260,-14 Z" fill="#e9e2cc" stroke={INK7} strokeWidth={3} />
      <path d="M-200,-20 C-120,-40 -40,-10 40,-30 C120,-44 180,-20 220,-26" stroke="#2f6a8a" strokeWidth={6} fill="none" />
      <circle cx={200} cy={-24} r={8} fill="#c0272d" />
    </g> : null}
    {Array.from({ length: crowd }, (_, i) => ({ i, x: -60 + ((i * 397) % 1200) + rr(i) * 60, y: 1240 + rr(i * 5 + 1) * 380 })).sort((a, b) => a.y - b.y).map(({ i, x, y }) => {
      const A = ADULTS[i % 7], walk = i % 4 === 0;
      const dist = walk ? ((f * 2 + i * 40) % 300) : 0;
      return <StandingPerson key={i} id={`cmp${i}`} x={x + (walk ? dist - 150 : 0)} y={y} s={0.2 + (y - 1240) / 1300} L={A.L} O={A.O} expr={i % 3 ? 'listen' : 'worried'} light={[-0.6, -0.8]} headFlip={i % 2 === 0}
        st={walk ? { walk: walkPhase(dist / 0.32), facing: 1 } : { hipShift: Math.sin(f * 0.05 + i) * 10, headTilt: Math.sin(f * 0.03 + i) * 4, handR: i % 5 === 1 ? [40, -820] : undefined }}
        blink={blinkAt(f, i + 3)} talk={talkAt(f, i, i % 3 === 0)} f={f} seed={i} />;
    })}
    {children}
    {rain ? <RainV8 f={f} /> : null}
  </g>;
};

// ------------------------------------------------------------------------------------------- UNDERWATER (murky, lit only by the divers' lamps)
export const Underwater: React.FC<{ p: string; f: number; divers: number; murk?: number; speed?: number }> = ({ p, f, divers, murk = 0.6, speed = 1 }) => {
  const rot = -76, ca = Math.cos((rot * Math.PI) / 180), sa = Math.sin((rot * Math.PI) / 180);
  const D = Array.from({ length: divers }, (_, k) => {
    const s = 0.64 - k * 0.1, x = 1120 - k * 150 - f * 1.4 * speed + Math.sin(f * 0.05 + k) * 10, y = 1120 + k * 190 + Math.sin(f * 0.07 + k) * 14;
    const hx = x - (-1000 * s) * sa * -1, hy = y + (-1000 * s) * ca; // head position after rotation
    return { k, s, x, y, hx: x + 1000 * s * sa, hy };
  });
  const beams: LampBeam[] = D.map((d) => ({ x: d.hx - 30, y: d.hy, tx: d.hx - 430, ty: d.hy + 60 + Math.sin(f * 0.04 + d.k) * 40, spread: 16, I: 0.95 - d.k * 0.15, warm: d.k === 1 }));
  const scene = <g>
    <linearGradient id={`${p}_uw`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a6a48" /><stop offset="0.6" stopColor="#3a4632" /><stop offset="1" stopColor="#1a2016" /></linearGradient>
    <rect x={-400} y={-400} width={1900} height={2900} fill={`url(#${p}_uw)`} />
    <Rock p={p} id={`${p}_ut`} d={poly([[-400, -400], [1500, -400], [1500, 640], [1180, 760], [880, 690], [600, 800], [300, 700], [-400, 820]])} pal={{ ...CAVE, base: '#4a5240', light: '#6e7a5e', dark: '#20261c' }} seed={13} bbox={[-400, -400, 1900, 1200]} wet={0.2} streaks={4} ledges={2} light={[0, 0.3]} />
    <Rock p={p} id={`${p}_ub`} d={poly([[-400, 2600], [1500, 2600], [1500, 1700], [1180, 1620], [860, 1700], [520, 1640], [200, 1740], [-400, 1680]])} pal={{ ...CAVE, base: '#4a5240', light: '#6e7a5e', dark: '#20261c' }} seed={19} bbox={[-400, 1600, 1900, 1000]} wet={0.2} streaks={2} ledges={2} light={[0, -1]} />
    <path d={`M-400,${1260 + Math.sin(f * 0.05) * 8} C100,${1240 + Math.sin(f * 0.05 + 1) * 12} 600,${1290 + Math.sin(f * 0.05 + 2) * 12} 1500,1250`} stroke="#e8d27a" strokeWidth={5} fill="none" />
    {D.map((d) => <g key={d.k} transform={`translate(${d.x},${d.y}) rotate(${rot})`}>
      <rect x={-160} y={-720} width={90} height={300} rx={36} fill="#b9bcc2" stroke={INK7} strokeWidth={5} />
      <StandingPerson id={`uw${d.k}`} x={0} y={0} s={d.s} L={d.k ? DIVER2 : DIVER} O={OUT_DIVER} expr="resolve" light={[0.3, -1]} headFlip look={[-6, -4]} st={{ walk: f * 0.12 * speed + d.k * 1.3, stride: 36, facing: 1, handR: [-60, -1060], handL: [120, -980] }} f={f} seed={d.k + 1} />
    </g>)}
  </g>;
  return <g>
    <LightRig p={`${p}_L`} f={f} beams={beams} ambient={0.12} night={0.42} vol={0.14} scene={scene} />
    {Array.from({ length: 140 }, (_, i) => { const x = ((rr(i) * 1900 - f * (0.8 + rr(i + 2)) * 1.6 * speed) % 1900 + 1900) % 1900 - 400; return <circle key={i} cx={x} cy={rr(i + 5) * 2400 - 200 + Math.sin(f * 0.04 + i) * 10} r={1.5 + rr(i + 1) * 4} fill="#d8cc96" opacity={0.12 + rr(i + 3) * 0.28} />; })}
    <rect x={-400} y={-400} width={1900} height={2900} fill="#6a6a40" opacity={murk * 0.3} />
  </g>;
};
