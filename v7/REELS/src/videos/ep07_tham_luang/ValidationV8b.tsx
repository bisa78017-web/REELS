// Ep07 V8.2 validation (art pass 2): F1 cave entrance under rain · F2 discovery lit by the divers.
import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { INK7 } from '../../v7/GeometryV7';
import { SeatedPerson } from '../../v7/RigV7';
import { blinkAt, breathePose, crowdPose, StandingPerson } from '../../v7/RigV7Motion';
import { BOYS, COACH, DIVER, DIVER2, OUT_DIVER, P_LEAN } from '../../v8/CastV8';
import {
  Banana, boulderPts, CAVE, Drapery, Fern, Grass, JUNGLE, JUNGLE_FAR, KARST, LampBeam, LeafClump, Liana, LightRig, MUD, NatureDefs, Pt, RainV8, Rock, roundedPoly, rr, WaterV8,
} from '../../v8/NatureV8';
import { P_HUG } from '../ep06_banco_rio/Cast';
import { Shot } from '../ep06_banco_rio/ShotKit';

const poly = (p: Pt[]) => roundedPoly(p, 0.55);

// =================================================================================== F1 — CAVE ENTRANCE, HEAVY RAIN
const BikeV8: React.FC<{ x: number; y: number; s: number; c: string; rot?: number; sy?: number }> = ({ x, y, s, c, rot = 0, sy = 1 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s},${s * sy})`}>
    {[-110, 110].map((wx) => <g key={wx}><circle cx={wx} cy={-62} r={60} fill="none" stroke="#141416" strokeWidth={10} /><circle cx={wx} cy={-62} r={54} fill="none" stroke="#5a5e66" strokeWidth={2} />
      {[0, 45, 90, 135].map((a) => <line key={a} x1={wx + Math.cos((a * Math.PI) / 180) * 52} y1={-62 + Math.sin((a * Math.PI) / 180) * 52} x2={wx - Math.cos((a * Math.PI) / 180) * 52} y2={-62 - Math.sin((a * Math.PI) / 180) * 52} stroke="#8a8e96" strokeWidth={1.6} />)}<circle cx={wx} cy={-62} r={6} fill="#222" /></g>)}
    <path d="M-110,-62 L-14,-62 L48,-152 L-58,-152 Z M-14,-62 L-66,-178 M48,-152 L110,-62 M48,-152 L58,-200 L98,-204" fill="none" stroke={c} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />
    <path d="M-104,-70 L-20,-70 M-52,-146 L40,-146" stroke="#ffffff" strokeOpacity={0.45} strokeWidth={3} />
    <rect x={-92} y={-190} width={54} height={13} rx={6} fill="#141414" />
    <path d="M-14,-62 l0,26 l20,0" stroke="#333" strokeWidth={6} fill="none" />
  </g>
);

export const F1Entrance: React.FC = () => {
  const f = useCurrentFrame(), p = 'g1';
  const mouth: Pt[] = [[330, 1430], [316, 1300], [298, 1170], [328, 1030], [376, 938], [446, 868], [522, 836], [606, 826], [676, 852], [742, 912], [790, 1004], [814, 1112], [800, 1250], [792, 1430]];
  const mouthD = poly(mouth);
  const cliff = `M-80,650 C110,570 240,616 360,552 C480,492 610,574 724,522 C862,462 984,562 1160,532 L1160,1520 L-80,1520 Z ${mouthD}`;
  const stream = 'M478,1424 C548,1412 624,1414 690,1428 C712,1520 770,1600 846,1700 C904,1780 986,1860 1110,1970 L560,1970 C560,1860 520,1760 502,1660 C482,1560 452,1480 478,1424 Z';
  const stones: Array<[number, number, number, number, number]> = [[612, 1560, 120, 74, 3], [790, 1712, 150, 86, 7], [560, 1850, 170, 90, 11], [170, 1520, 300, 210, 17], [990, 1490, 220, 150, 23], [930, 1620, 110, 60, 29]];
  return (
    <Shot p={p} vignette={0.12} drift={0} keys={[{ f: 0, x: 540, y: 960, zoom: 1.0 }]} defs={<NatureDefs p={p} f={f} />}
      bg={<g>
        <linearGradient id="g1sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4f5a62" /><stop offset="0.6" stopColor="#8a979b" /><stop offset="1" stopColor="#b3bdbd" /></linearGradient>
        <rect x={-900} y={-900} width={2900} height={2400} fill="url(#g1sky)" />
        {Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx={-200 + i * 180} cy={120 + rr(i) * 220} rx={260} ry={70 + rr(i + 1) * 40} fill={i % 2 ? '#5d6970' : '#9aa6aa'} opacity={0.55} filter={`url(#${p}_soft)`} />)}
        {/* distant karst ridges, forest texture, mist between layers */}
        <path d="M-600,560 C-400,380 -260,420 -120,300 C0,200 120,330 260,280 C420,220 520,360 700,300 C860,250 980,340 1200,280 L1700,300 L1700,1200 L-600,1200 Z" fill={JUNGLE_FAR.dark} />
        {Array.from({ length: 40 }, (_, i) => <LeafClump key={i} x={-500 + i * 52} y={300 + Math.sin(i * 0.6) * 60 + rr(i) * 40} r={48 + rr(i + 3) * 30} n={9} seed={i * 3} g={JUNGLE_FAR} />)}
        <rect x={-800} y={360} width={2700} height={420} fill="#dfe6e6" opacity={0.35} filter={`url(#${p}_soft)`} />
      </g>} bgDepth={0.5}
      mg={<g>
        {/* back of the massif above the arch (mountain face) */}
        <Rock p={p} id={`${p}_back`} d={poly([[-120, 700], [120, 600], [360, 560], [600, 520], [860, 540], [1180, 600], [1180, 1000], [-120, 1000]])} pal={{ ...KARST, base: '#8a8070', light: '#b2a68e' }} seed={61} bbox={[-120, 520, 1300, 480]} streaks={14} moss={0.5} wet={0.5} ledges={1} light={[-0.5, -0.85]} />
        {/* the cave interior: inner walls converging, the stream born inside, cold mist */}
        <radialGradient id="g1in" cx="0.52" cy="0.48" r="0.6"><stop offset="0" stopColor="#030404" /><stop offset="0.5" stopColor="#0e1214" /><stop offset="1" stopColor="#2a2c28" /></radialGradient>
        <rect x={260} y={760} width={620} height={720} fill="url(#g1in)" />
        <linearGradient id="g1iw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5a5446" /><stop offset="1" stopColor="#16171a" /></linearGradient>
        <path d={poly([[330, 860], [420, 930], [500, 1030], [552, 1120], [560, 1230], [530, 1330], [450, 1400], [360, 1462], [300, 1200]])} fill="url(#g1iw)" filter={`url(#${p}_rough)`} />
        <path d={poly([[810, 860], [730, 960], [668, 1060], [640, 1160], [652, 1270], [700, 1360], [800, 1462], [860, 1200]])} fill="#141518" filter={`url(#${p}_rough)`} />
        <linearGradient id="g1fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a2226" /><stop offset="1" stopColor="#5a6a66" /></linearGradient>
        <path d="M380,1462 C440,1380 520,1320 580,1300 C640,1310 720,1370 790,1462 Z" fill="url(#g1fl)" />
        <path d="M470,1380 C540,1340 620,1342 700,1386" stroke="#b9c8c6" strokeWidth={4} fill="none" opacity={0.45} />
        <ellipse cx={600} cy={1050} rx={200} ry={110} fill="#cfd8d8" opacity={0.16} filter={`url(#${p}_soft)`} />
        {/* near buttress (left, lit, mossy) and far buttress (right, in shadow) */}
        <Rock p={p} id={`${p}_lb`} d={poly([[-100, 640], [80, 600], [230, 650], [330, 760], [372, 842], [352, 930], [386, 1012], [346, 1100], [374, 1204], [350, 1320], [394, 1460], [-100, 1490]])} pal={KARST} seed={7} bbox={[-100, 600, 484, 890]} streaks={10} moss={0.75} wet={0.9} ledges={3} light={[-0.6, -0.8]} />
        <Rock p={p} id={`${p}_rb`} d={poly([[1180, 590], [990, 600], [866, 660], [796, 760], [770, 852], [800, 944], [772, 1034], [812, 1132], [780, 1244], [814, 1352], [792, 1460], [1180, 1470]])} pal={{ ...KARST, base: '#7a7262', light: '#9e9480', dark: '#3e3a32' }} seed={19} bbox={[796, 590, 384, 880]} streaks={12} moss={0.5} wet={0.7} ledges={3} light={[-0.6, -0.8]} />
        {/* the overhang forming the arch (thick lip, darker underside) */}
        <Rock p={p} id={`${p}_ov`} d={poly([[140, 650], [300, 572], [520, 540], [760, 556], [930, 610], [968, 706], [850, 790], [760, 870], [640, 842], [520, 840], [420, 872], [336, 806], [240, 730]])} pal={KARST} seed={31} bbox={[140, 540, 828, 330]} streaks={8} moss={0.6} wet={0.7} ledges={1} light={[-0.5, -0.85]} />
        <path d="M336,806 C380,850 420,872 420,872 C470,850 520,840 640,842 C700,846 740,860 760,870 C760,880 700,900 640,894 C560,884 480,896 420,910 C380,890 350,850 336,806 Z" fill="#2a2620" opacity={0.85} filter={`url(#${p}_roughS)`} />
        {Array.from({ length: 20 }, (_, i) => { const x = 400 + i * 19 + rr(i) * 10, y0 = 890 + Math.abs(x - 590) * 0.12, t = ((f * 1.6 + i * 13) % 90); return <line key={i} x1={x} y1={y0 + t} x2={x - 2} y2={y0 + t + 46} stroke="#dbe6ea" strokeWidth={2} opacity={0.45} />; })}
        {/* vegetation crowning the cliff, hanging lianas and ledge ferns */}
        {Array.from({ length: 22 }, (_, i) => <LeafClump key={`t${i}`} x={-60 + i * 56} y={560 + Math.sin(i * 0.9) * 40 - (i > 6 && i < 14 ? 30 : 0)} r={70 + rr(i * 3) * 50} n={18} seed={i * 7 + 1} g={JUNGLE} />)}
        {Array.from({ length: 7 }, (_, i) => <Liana key={`l${i}`} x={300 + i * 80 + rr(i) * 30} y={560 + rr(i + 2) * 60} len={160 + rr(i * 5) * 260} sway={(rr(i * 3) - 0.5) * 140 + Math.sin(f * 0.05 + i) * 8} g={JUNGLE} seed={i * 11} w={3 + rr(i) * 3} />)}
        <Fern x={250} y={1000} len={210} ang={-150} seed={3} g={JUNGLE} />
        <Fern x={860} y={960} len={230} ang={-30} seed={7} g={JUNGLE} curl={-0.35} />
        <LeafClump x={60} y={880} r={110} n={20} seed={41} g={JUNGLE} />
        <LeafClump x={1040} y={820} r={120} n={20} seed={53} g={JUNGLE} />
        {/* muddy ground: base, texture, wet sky sheen, puddles, footprints */}
        <path d="M-80,1410 C200,1380 420,1404 560,1420 C720,1410 920,1390 1160,1400 L1160,2050 L-80,2050 Z" fill={MUD.base} />
        <g clipPath="url(#g1mudc)"><clipPath id="g1mudc"><path d="M-80,1410 C200,1380 420,1404 560,1420 C720,1410 920,1390 1160,1400 L1160,2050 L-80,2050 Z" /></clipPath>
          <rect x={-80} y={1380} width={1240} height={680} filter={`url(#${p}_tex2)`} style={{ mixBlendMode: 'multiply' }} opacity={0.7} />
          {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${-60 + rr(i * 3) * 1200},${1430 + rr(i * 5) * 560} q${20 + rr(i) * 40},-8 ${50 + rr(i + 1) * 70},2`} stroke="#c9d2d0" strokeWidth={3} opacity={0.35} fill="none" />)}
          {[[120, 1760, 150, 30], [300, 1900, 120, 24], [1000, 1880, 140, 28]].map(([x, y, w, h], i) => <g key={i}><ellipse cx={x} cy={y} rx={w} ry={h} fill="#8e9ca0" opacity={0.75} /><ellipse cx={x - w * 0.2} cy={y - h * 0.2} rx={w * 0.5} ry={h * 0.3} fill="#c4cfd0" opacity={0.6} /></g>)}
          {Array.from({ length: 6 }, (_, i) => <ellipse key={`fp${i}`} cx={380 + i * 26 + (i % 2) * 14} cy={1460 + i * 46} rx={12} ry={6} fill={MUD.dark} opacity={0.6} />)}
        </g>
        {/* turbid stream flowing out of the cave */}
        <WaterV8 p={p} id={`${p}_st`} clip={stream} y0={1410} y1={1980} x0={440} x1={1120} f={f} c={['#56604e', '#45473a', '#2c3228']} flow={[1.2, 1]} rain={34}
          contacts={[[612, 1594, 60], [790, 1752, 76], [560, 1892, 86], [930, 1650, 54]]} glints={[[640, 1470, 160]]} />
        <clipPath id="g1stc"><path d={stream} /></clipPath>
        <g clipPath="url(#g1stc)">
          {Array.from({ length: 40 }, (_, i) => { const t = ((f * 0.015 + rr(i)) % 1); const x = 470 + t * 520 + (rr(i * 3) - 0.5) * (140 + t * 260), y = 1430 + t * 520; const L = 30 + t * 90; return <path key={`fl${i}`} d={`M${x},${y} q${L * 0.45},${L * 0.25} ${L},${L * 0.45}`} stroke={i % 3 ? '#e6e8d6' : '#2c3424'} strokeWidth={2 + t * 4} opacity={(i % 3 ? 0.5 : 0.35) * (0.4 + t * 0.6)} fill="none" strokeLinecap="round" />; })}
          {Array.from({ length: 6 }, (_, i) => <ellipse key={`sk${i}`} cx={560 + rr(i * 5) * 380} cy={1520 + rr(i * 7) * 400} rx={60 + rr(i) * 90} ry={14 + rr(i + 2) * 20} fill="#b9c4c4" opacity={0.25} filter={`url(#${p}_soft6)`} />)}
        </g>
        {/* boulders (bikes lean on the big one) */}
        {stones.map(([x, y, w, h, sd], i) => <Rock key={i} p={p} id={`${p}_b${i}`} d={poly(boulderPts(x, y, w, h, sd, 9))} pal={KARST} seed={sd} bbox={[x - w / 2, y - h / 2, w, h]} moss={i === 3 ? 0.6 : 0.3} wet={0.9} streaks={2} strata={-12} rough={false} />)}
        <BikeV8 x={250} y={1600} s={1.05} c="#c0352f" rot={-7} />
        <BikeV8 x={1010} y={1600} s={0.95} c="#2a5aa8" rot={5} />
        <BikeV8 x={300} y={1780} s={1.0} c="#e8b830" rot={-4} sy={0.42} />
        {/* ground plants */}
        {[[60, 1430], [880, 1440], [1100, 1460], [420, 1440]].map(([x, y], i) => <Grass key={i} x={x} y={y} n={14} h={70 + i * 10} seed={i * 5} g={JUNGLE} />)}
        <Banana x={1180} y={1440} len={420} ang={-150} seed={3} g={JUNGLE} />
        <Banana x={1120} y={1500} len={360} ang={-120} seed={8} g={JUNGLE} />
        <RainV8 f={f} splashes={Array.from({ length: 24 }, (_, i) => [rr(i * 3) * 1080, 1420 + rr(i * 7) * 480] as Pt)} />
        <rect x={-100} y={1300} width={1300} height={300} filter={`url(#${p}_fog)`} opacity={0.35} />
      </g>}
      fg={<g filter={`url(#${p}_dof)`}>
        <Fern x={-60} y={2020} len={720} ang={-58} seed={11} g={{ dark: '#0c1a10', mid: '#173020', light: '#24462c', hi: '#3a6040' }} curl={0.4} />
        <Fern x={1160} y={2040} len={680} ang={-122} seed={17} g={{ dark: '#0c1a10', mid: '#173020', light: '#24462c', hi: '#3a6040' }} curl={-0.4} />
        <Banana x={1220} y={60} len={560} ang={160} seed={4} g={{ dark: '#0b160e', mid: '#14261a', light: '#1e3826', hi: '#2c4a32' }} />
      </g>}
    />
  );
};

// =================================================================================== F2 — DISCOVERY
type Kid = { i: number; x: number; y: number; s: number; stand?: boolean; pose?: 'hug' | 'lean' | 'knee' | 'rest'; flip?: boolean; look: [number, number]; expr: 'startled' | 'listen' | 'worried' | 'moved'; shade?: boolean };
const KIDS: Kid[][] = [
  [{ i: 10, x: 770, y: 764, s: 0.24, pose: 'hug', look: [-6, 6], expr: 'listen' }, { i: 11, x: 935, y: 758, s: 0.24, pose: 'rest', flip: true, look: [8, 6], expr: 'worried' }],
  [{ i: 7, x: 650, y: 952, s: 0.29, pose: 'knee', look: [-8, 8], expr: 'startled' }, { i: 8, x: 905, y: 946, s: 0.29, pose: 'hug', flip: true, look: [8, 8], expr: 'listen' }, { i: 9, x: 1025, y: 958, s: 0.26, stand: true, look: [-8, 8], expr: 'listen' }],
  [{ i: 3, x: 520, y: 1170, s: 0.36, pose: 'hug', look: [-8, 8], expr: 'startled' }, { i: 4, x: 690, y: 1158, s: 0.34, stand: true, look: [-8, 10], expr: 'moved' }, { i: 5, x: 860, y: 1164, s: 0.35, pose: 'lean', flip: true, look: [10, 8], expr: 'listen' }, { i: 6, x: 1012, y: 1180, s: 0.34, pose: 'rest', look: [-8, 8], expr: 'worried' }],
  [{ i: 1, x: 430, y: 1368, s: 0.44, pose: 'knee', look: [-6, 10], expr: 'startled' }, { i: 0, x: 625, y: 1352, s: 0.42, stand: true, look: [-8, 10], expr: 'startled', shade: true }, { i: 2, x: 805, y: 1360, s: 0.43, pose: 'lean', flip: true, look: [10, 10], expr: 'moved' }],
];
const pose4 = (k: Kid) => k.pose === 'lean' ? P_LEAN : k.pose === 'knee' ? { ...crowdPose(2), headTilt: -14 } : k.pose === 'rest' ? crowdPose(1) : P_HUG;
const KidFig: React.FC<{ k: Kid; f: number; L: [number, number] }> = ({ k, f, L }) => {
  const B = BOYS[k.i];
  if (k.stand) return <StandingPerson id={`kid${k.i}`} x={k.x} y={k.y} s={k.s * 0.8} L={B.L} O={B.O} expr={k.expr} light={L} look={k.look} headFlip={k.flip} blink={0} f={f} seed={k.i}
    st={{ hipShift: Math.sin(f * 0.06 + k.i) * 8, headTilt: -6, handR: k.shade ? [-20, -1060] : undefined }} />;
  return <SeatedPerson id={`kid${k.i}`} x={k.x} y={k.y} s={k.s} L={B.L} O={B.O} pose={breathePose({ ...pose4(k), headTilt: pose4(k).headTilt - 6 }, f, k.i + 2, 1.4)} expr={k.expr} light={L} headFlip={k.flip} look={k.look} blink={k.expr === 'worried' ? blinkAt(f, k.i) : 0} />;
};
const tier = (pts: Pt[]) => poly(pts);
const TIERS: Pt[][] = [
  [[590, 796], [700, 752], [840, 738], [980, 750], [1140, 772], [1140, 930], [590, 930]],
  [[510, 994], [640, 944], [800, 930], [960, 940], [1140, 962], [1140, 1150], [510, 1150]],
  [[390, 1214], [520, 1164], [700, 1150], [880, 1156], [1040, 1170], [1140, 1192], [1140, 1360], [390, 1360]],
  [[270, 1404], [380, 1362], [560, 1346], [760, 1350], [920, 1370], [1012, 1404], [1012, 1480], [270, 1480]],
];
const COACH_POS = { x: 790, y: 940, s: 0.36 };

export const F2Discovery: React.FC = () => {
  const f = useCurrentFrame(), p = 'g2';
  const LIGHT: [number, number] = [-0.8, 0.6];
  const lampA: Pt = [352, 1326], lampB: Pt = [508, 1368];
  const beams: LampBeam[] = [{ x: lampA[0], y: lampA[1], tx: 640, ty: 1180, spread: 15, I: 1 }, { x: lampB[0], y: lampB[1], tx: 830, ty: 980, spread: 12, I: 0.9, warm: true }];
  const wall = `M-100,-100 L1180,-100 L1180,1500 L-100,1500 Z ${poly([[170, 330], [300, 290], [430, 360], [470, 520], [430, 700], [320, 770], [200, 720], [150, 560]])}`;
  const ceiling = 'M-100,-100 L1180,-100 L1180,190 C1040,250 920,210 800,268 C660,330 540,236 400,276 C260,310 120,230 -100,270 Z';
  const shadowOf = (row: Kid[], ri: number) => (
    <g filter={`url(#${p}_silF)`} opacity={0.5} style={{ mixBlendMode: 'multiply' }} transform={`translate(${70 - ri * 6},${-46 + ri * 4})`}>
      {row.map((k) => <KidFig key={k.i} k={k} f={f} L={LIGHT} />)}
    </g>
  );
  const upper = (withShadows: boolean) => (
    <g>
      {TIERS.map((t, ri) => (
        <g key={ri}>
          <Rock p={p} id={`${p}_t${ri}${withShadows ? '' : 'r'}`} d={tier(t)} pal={CAVE} seed={ri * 17 + 3} bbox={[t[0][0], Math.min(...t.map((q) => q[1])), 1140 - t[0][0], 200]} wet={0.9} streaks={3} strata={-10} light={[-0.8, 0.5]} ledges={1} rim="#ffe9c4" />
          {/* mud cap on the walkable top */}
          <path d={`M${t[0][0] + 20},${t[0][1] - 4} ${t.slice(1, 6).map((q) => `L${q[0]},${q[1] - 2}`).join(' ')} L${t[5][0]},${t[5][1] + 26} ${t.slice(1, 5).reverse().map((q) => `L${q[0]},${q[1] + 22}`).join(' ')} Z`} fill={MUD.base} opacity={0.85} />
          {withShadows && ri < 3 ? shadowOf(KIDS[ri + 1], ri) : null}
          {ri === 1 ? <StandingPerson id="coach" x={COACH_POS.x} y={COACH_POS.y} s={COACH_POS.s * COACH.s} L={COACH.L} O={COACH.O} expr="moved" light={LIGHT} look={[-8, 10]} blink={0} f={f} seed={40}
            st={{ handL: [-150, -620], headTilt: -8, hipShift: Math.sin(f * 0.05) * 6 }} /> : null}
          {KIDS[ri].map((k) => <KidFig key={k.i} k={k} f={f} L={LIGHT} />)}
        </g>
      ))}
    </g>
  );
  const scene = (
    <g>
      <rect x={-200} y={-200} width={1500} height={2400} fill="#0b0c0c" />
      <Rock p={p} id={`${p}_wall`} d={wall} pal={CAVE} seed={41} bbox={[-100, -100, 1280, 1600]} streaks={18} wet={0.7} strata={-12} light={[-0.8, 0.5]} ledges={3} />
      <radialGradient id="g2rec" cx="0.45" cy="0.55" r="0.6"><stop offset="0" stopColor="#020303" /><stop offset="0.7" stopColor="#14110e" /><stop offset="1" stopColor="#3a3028" /></radialGradient>
      <path d={poly([[170, 330], [300, 290], [430, 360], [470, 520], [430, 700], [320, 770], [200, 720], [150, 560]])} fill="url(#g2rec)" filter={`url(#${p}_soft6)`} />
      <path d={poly([[200, 720], [320, 770], [430, 700], [470, 520]])} fill="none" stroke="#a08a70" strokeWidth={5} opacity={0.4} filter={`url(#${p}_soft6)`} />
      <path d={poly([[230, 470], [330, 440], [400, 500], [410, 620], [330, 690], [240, 640]])} fill="#2a241e" opacity={0.6} />
      <Rock p={p} id={`${p}_ceil`} d={ceiling} pal={CAVE} seed={77} bbox={[-100, -100, 1280, 430]} streaks={8} wet={0.6} strata={-4} light={[-0.8, 0.5]} ledges={1} />
      {upper(true)}
      {/* near-left rock framing the divers */}
      <Rock p={p} id={`${p}_lrock`} d={poly([[-120, 860], [60, 900], [190, 1040], [240, 1250], [210, 1470], [-120, 1500]])} pal={{ ...CAVE, base: '#5a4e42' }} seed={91} bbox={[-120, 860, 360, 640]} wet={1} streaks={4} strata={-20} light={[0.8, 0.3]} rim="#ffe9c4" />
      {/* water with fragmented reflections of the lit group, foam at every contact */}
      <WaterV8 p={p} id={`${p}_w`} clip="M-120,1452 C80,1440 240,1470 300,1462 L1012,1462 C1062,1450 1102,1444 1180,1446 L1180,2100 L-120,2100 Z" y0={1446} y1={2000} x0={-120} x1={1180} f={f}
        c={['#2f4844', '#1c2c2a', '#0c1414']} flow={[0.25, 0.5]}
        contacts={[[300, 1462, 60], [640, 1462, 140], [960, 1460, 80], [250, 1450, 110], [430, 1478, 90]]} glints={[[560, 1500, 300], [760, 1520, 220]]} />
      {/* the two divers surfacing (helmets, faces lit by their own lamps' spill) */}
      <StandingPerson id="dvA" x={244} y={2118} s={0.7} L={DIVER} O={OUT_DIVER} expr="startled" light={[0.4, -0.9]} look={[-10, -10]} headFlip st={{ headTilt: -12 }} blink={0} f={f} seed={1} />
      <StandingPerson id="dvB" x={424} y={1988} s={0.55} L={DIVER2} O={OUT_DIVER} expr="startled" light={[0.4, -0.9]} look={[-10, -12]} headFlip st={{ headTilt: -14 }} blink={0} f={f} seed={2} />
      <WaterV8 p={p} id={`${p}_w2`} clip="M-120,1470 C120,1462 300,1480 600,1474 L1180,1470 L1180,2100 L-120,2100 Z" y0={1470} y1={2000} x0={-120} x1={1180} f={f + 5}
        c={['#284040', '#182826', '#0a1210']} flow={[0.25, 0.5]} contacts={[[250, 1486, 120], [430, 1494, 96]]} glints={[[640, 1560, 360]]} />
    </g>
  );
  const rim = '#ffe9c4';
  return (
    <Shot p={p} vignette={0.15} drift={0} keys={[{ f: 0, x: 540, y: 960, zoom: 1.0, rot: -1.5 }]} defs={<NatureDefs p={p} f={f} />}
      mg={<LightRig p={`${p}_L`} f={f} beams={beams} ambient={0.09} night={0.34} vol={0.2} scene={scene}
        reflect={{ y0: 1446, clip: 'M-120,1452 C80,1440 240,1470 300,1462 L1012,1462 C1062,1450 1102,1444 1180,1446 L1180,2100 L-120,2100 Z', node: upper(false), o: 0.55 }}
        litExtras={<g>
          {/* rim light on edges facing the lamps */}
          <linearGradient id="g2rim" gradientUnits="userSpaceOnUse" x1={300} y1={1400} x2={1000} y2={700}><stop offset="0" stopColor={rim} stopOpacity={0.95} /><stop offset="1" stopColor={rim} stopOpacity={0} /></linearGradient>
          {/* caustics thrown by the disturbed water onto the low rock */}
          <clipPath id="g2cau"><path d={tier(TIERS[3])} /><path d="M-120,860 L240,1000 L240,1470 L-120,1500 Z" /></clipPath>
          <rect x={-120} y={1260} width={1300} height={230} filter={`url(#${p}_caus)`} clipPath="url(#g2cau)" opacity={0.5} style={{ mixBlendMode: 'screen' }} />
        </g>} />}
    />
  );
};

export const Ep07ValB: React.FC = () => {
  const k = useCurrentFrame();
  const C = k === 0 ? F1Entrance : F2Discovery;
  return <AbsoluteFill style={{ backgroundColor: '#000' }}><Sequence from={k - 40}><C /></Sequence></AbsoluteFill>;
};
void INK7;
