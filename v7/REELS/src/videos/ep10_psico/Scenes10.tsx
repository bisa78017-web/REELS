// Ep10 · ¿Por qué te quedas callado cuando algo te duele? — 21 shots, acted to the real voice (92.31 s).
// Colour arc: blue-grey (kitchen evening) → violet memories → night blues (bedroom) → orange (café) → amber (kitchen golden hour).
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK7 } from '../../v7/GeometryV7';
import { Look7, SeatedPerson } from '../../v7/RigV7';
import { StandingPerson, walkPhase } from '../../v7/RigV7Motion';
import { lerp, rr, sm, talkSt } from '../../v9/KitV9';
import { blinkOrganic, breathe, gaze, Ghost, seatPose, ThoughtWord } from '../../v11/ActingV11';
import { CLARA, ELIAN, FRIENDS, Role } from '../../v11/CastV11';
import { BEDROOM, CAFE, KITCHEN_EVE, KITCHEN_GOLD, LIVING, STREET_NIGHT } from '../../v11/SetsV11';
import { Plaque, S8 } from '../ep08_virus/Kit08';
import { RimSil } from '../ep09_bukele/Kit09';
import { EP10_VOICE } from './voiceEnv';

const EL = ELIAN, CL = CLARA;
/** Global frame of a shot's local frame (all shots fade in with LEN 6 except the first). */
const G = (f: number, t0: number) => f + Math.round(t0 * 30) - (t0 > 0 ? 6 : 0);
/** Lip value from the real voice inside [a,b] seconds (global), else 0. */
const lip = (g: number, a: number, b: number) => (g >= a * 30 && g <= b * 30 ? (EP10_VOICE[g] ?? 0) * 0.9 : 0);
const TEEN: Role = { L: { ...EL.L, headK: 1.02 } as Look7, O: { ...EL.O, top: '#6a8a6a', topShade: '#4a6a4a', topLight: '#8aaa88', inner: '#6a8a6a', innerShade: '#4a6a4a', hood: undefined }, body: { w: 0.86, h: 0.88 } };
const MOM: Role = { L: { ...CL.L, hair: 'mariaWavy', hairBase: '#5a4438', headK: 0.94 } as Look7, O: { ...CL.O, top: '#7a5a6a', topShade: '#5a3a4a', topLight: '#9a7a8a', inner: '#e8e0d0' }, body: { w: 1.04, h: 0.98 } };
const DAD: Role = { L: { ...EL.L, hair: 'husbandGrey', hairBase: '#6a6058', beard: '#5a5048', headK: 0.92 } as Look7, O: { ...EL.O, top: '#4a4e58', topShade: '#2e323a', topLight: '#6a6e78', inner: '#e8e4da', hood: undefined }, body: { w: 1.16, h: 1.04 } };

/** Memory grade: desaturated violet, soft vignette, gentle flicker. */
const Memory: React.FC<{ f: number }> = ({ f }) => (
  <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
    <defs><radialGradient id="memv" cx="0.5" cy="0.46" r="0.72"><stop offset="0.55" stopColor="#1a1024" stopOpacity={0} /><stop offset="1" stopColor="#0a0612" stopOpacity={0.85} /></radialGradient></defs>
    <rect width={1080} height={1920} fill="#7a6a9a" opacity={0.28} style={{ mixBlendMode: 'color' }} />
    <rect width={1080} height={1920} fill="#2a1e3a" opacity={0.22 + 0.02 * Math.sin(f * 0.7)} style={{ mixBlendMode: 'multiply' }} />
    <rect width={1080} height={1920} fill="url(#memv)" />
  </svg>
);
const Mug: React.FC<{ c?: string; steam?: number; f?: number }> = ({ c = '#e8e4da', steam = 0, f = 0 }) => (
  <g><path d="M-34,-70 L34,-70 L30,0 C30,8 -30,8 -30,0 Z" fill={c} stroke={INK7} strokeWidth={4} /><path d="M32,-56 C58,-56 58,-20 30,-18" fill="none" stroke={INK7} strokeWidth={5} /><ellipse cx={0} cy={-70} rx={34} ry={8} fill="#5a3a26" stroke={INK7} strokeWidth={3} />
    {steam > 0 ? [0, 1].map((k) => { const t = ((f * 0.02 + k * 0.5) % 1); return <path key={k} d={`M${-8 + k * 16},${-80 - t * 80} q10,-14 0,-28 q-10,-14 0,-28`} stroke="#ffffff" strokeWidth={3} fill="none" opacity={(1 - t) * 0.35 * steam} />; }) : null}</g>
);
const Table: React.FC<{ y: number; warm?: boolean; children?: React.ReactNode }> = ({ y, warm, children }) => (
  <g><rect x={-500} y={y} width={2100} height={34} fill={warm ? '#b07a4a' : '#6a625c'} stroke={INK7} strokeWidth={5} /><rect x={-500} y={y + 4} width={2100} height={8} fill="#ffffff" opacity={0.18} />
    <rect x={-500} y={y + 34} width={2100} height={1200} fill={warm ? '#8a5a36' : '#4e4842'} /><rect x={-500} y={y + 34} width={2100} height={40} fill="#000" opacity={0.25} />{children}</g>
);
const Phone: React.FC<{ on?: boolean; glow?: boolean }> = ({ on = true, glow }) => (
  <g transform="rotate(-10)"><rect x={-40} y={-74} width={80} height={148} rx={12} fill="#16181c" stroke={INK7} strokeWidth={4} /><rect x={-34} y={-64} width={68} height={128} rx={6} fill={on ? '#cfe4f4' : '#1c2028'} />{glow && on ? <ellipse cx={0} cy={-160} rx={160} ry={120} fill="#cfe4f4" opacity={0.12} /> : null}</g>
);
const Rain: React.FC<{ f: number; x0: number; x1: number; y0: number; y1: number }> = ({ f, x0, x1, y0, y1 }) => (
  <g>{Array.from({ length: 26 }, (_, i) => { const t = ((f * (0.012 + rr(i) * 0.01) + rr(i + 3)) % 1); return <path key={i} d={`M${x0 + rr(i) * (x1 - x0)},${y0 + t * (y1 - y0)} q-3,14 0,26`} stroke="#c8dcf0" strokeWidth={2.5} fill="none" opacity={0.45} />; })}</g>
);

// B01 · 0.00 — the hook: across the table he opens his mouth to say it… hesitates… and looks down (over her shoulder)
export const B01: React.FC = () => {
  const f = useCurrentFrame(); const open = sm(f, 28, 40) * (1 - sm(f, 70, 84)), drop = sm(f, 78, 104), rub = Math.sin(f * 0.18) * 6 * drop;
  return <S8 p="b01" bg={KITCHEN_EVE} focus={0.55} vignette={0.32} keys={[{ f: 0, x: 640, y: 1300, zoom: 1.38 }, { f: 168, x: 640, y: 1320, zoom: 1.52, ease: 'inOutQuad' }]}
    mg={<SeatedPerson id="el" x={680} y={2150} s={1.0} L={EL.L} O={EL.O} light={[0.1, -1]} expr={drop > 0.5 ? 'hurt' : open > 0.3 ? 'hesitant' : 'worried'} talk={open * 0.35}
      look={drop > 0.5 ? [4, 14] : gaze(f, 3, [-9, 0], 1.5)} blink={blinkOrganic(f, 3, drop)}
      pose={seatPose({ wrL: [-70, -480], wrR: [36 + rub, -484], headTilt: lerp(-2, -12, drop) + open * 3, fwd: 0.2 + drop * 0.3, slump: drop * 0.5, breath: breathe(f, 3, 1.3, 1.2), gestL: 'hold', gestR: 'hold', shrug: open * 14 })}
      front={<g transform="translate(-16,-470)"><Mug c="#c8d0dc" steam={1} f={f} /></g>} />}
    fg={<g><Table y={1680}><g transform="translate(250,1690) rotate(-8)"><rect x={-60} y={-14} width={120} height={14} rx={6} fill="#1c1e22" stroke={INK7} strokeWidth={3} /></g></Table>
      <RimSil p="b01c" warm="#8aa0c8" dark="#141a24" dx={6} dy={-2}><SeatedPerson id="cl" x={150} y={2580} s={1.42} L={CL.L} O={CL.O} light={[0.4, -1]} expr="listen" headFlip pose={seatPose({ wrL: [-40, -470], wrR: [60, -470], fwd: 0.3, headTilt: 4, breath: breathe(f, 11) })} /></RimSil></g>} fgDepth={1.15} />;
};
// B02 · 5.64 — wide: together at the table, apart. She scrolls; he turns the mug, almost speaks, stops
export const B02: React.FC = () => {
  const f = useCurrentFrame(); const glance = sm(f, 60, 72) * (1 - sm(f, 92, 104)), almost = sm(f, 96, 106) * (1 - sm(f, 116, 126));
  return <S8 p="b02" bg={KITCHEN_EVE} vignette={0.3} keys={[{ f: 0, x: 540, y: 1250, zoom: 1.02 }, { f: 150, x: 560, y: 1270, zoom: 1.08, ease: 'linear' }]}
    mg={<g>
      <SeatedPerson id="cl" x={300} y={2160} s={0.78} L={CL.L} O={CL.O} light={[0.1, -1]} expr="neutral" look={glance > 0.5 ? [10, 2] : [2, 14]} headFlip={false} blink={blinkOrganic(f, 11)}
        pose={seatPose({ wrL: [-20, -560], wrR: [60, -556 + Math.sin(f * 0.9) * 4], gestL: 'hold', gestR: 'point', headTilt: lerp(10, 2, glance), fwd: 0.2, breath: breathe(f, 11) })} front={<g transform="translate(20,-560)"><Phone glow /></g>} />
      <SeatedPerson id="el" x={780} y={2150} s={0.8} L={EL.L} O={EL.O} light={[0.1, -1]} expr={almost > 0.4 ? 'hesitant' : 'calmConcern'} headFlip talk={almost * 0.25} look={almost > 0.3 ? [10, 0] : [4, 12]} blink={blinkOrganic(f, 3, 0.4)}
        pose={seatPose({ wrL: [-60, -480], wrR: [40, -484], gestL: 'hold', gestR: 'hold', headTilt: lerp(8, -2, almost), fwd: 0.3, breath: breathe(f, 3, 1.2, 1.1), shrug: almost * 12 })} front={<g transform={`translate(-14,-470) rotate(${Math.sin(f * 0.05) * 8})`}><Mug c="#c8d0dc" /></g>} />
    </g>}
    fg={<Table y={1680} />} fgDepth={1.12}
    overlay={<Plaque title="Supresión emocional" subtitle="Evitación del conflicto" at={20} />} />;
};
// B03 · 10.26 — it doesn't mean you don't feel: tilt from his hands squeezing the mug up to a face learning to hide; arms close
export const B03: React.FC = () => {
  const f = useCurrentFrame(); const cross = sm(f, 110, 140);
  return <S8 p="b03" bg={KITCHEN_EVE} focus={0.3} vignette={0.38} keys={[{ f: 0, x: 660, y: 1700, zoom: 2.4 }, { f: 90, x: 660, y: 1290, zoom: 1.9, ease: 'inOutCubic' }, { f: 170, x: 660, y: 1300, zoom: 1.75, ease: 'inOutQuad' }]}
    mg={<SeatedPerson id="el" x={680} y={2150} s={1.0} L={EL.L} O={EL.O} light={[0.1, -1]} expr={cross > 0.5 ? 'neutral' : 'hurt'} look={cross > 0.5 ? [-10, 2] : [2, 12]} blink={blinkOrganic(f, 3, 0.7)}
      pose={seatPose({ wrL: [lerp(-70, 60, cross), lerp(-480, -560, cross)], wrR: [lerp(36, -60, cross), lerp(-484, -570, cross)], gestL: cross > 0.5 ? 'fist' : 'hold', gestR: cross > 0.5 ? 'fist' : 'hold', headTilt: lerp(-10, 2, cross), fwd: lerp(0.4, 0, cross), breath: breathe(f, 3, 0.8, 1.4) })}
      front={cross < 0.5 ? <g transform="translate(-16,-470)"><Mug c="#c8d0dc" /></g> : undefined} />}
    fg={<Table y={1680}>{cross > 0.5 ? <g transform="translate(664,1680)"><Mug c="#c8d0dc" /></g> : null}</Table>} fgDepth={1.12} />;
};
// B04 · 15.72 — memory: as a teenager he tries to explain; she waves it off ("exagerado") and turns back to the counter
export const B04: React.FC = () => {
  const f = useCurrentFrame(); const wave = sm(f, 50, 64) * (1 - sm(f, 80, 92)), deflate = sm(f, 70, 100);
  return <S8 p="b04" bg={KITCHEN_EVE} focus={0.4} keys={[{ f: 0, x: 540, y: 1300, zoom: 1.15 }, { f: 130, x: 520, y: 1320, zoom: 1.22, ease: 'inOutQuad' }]}
    mg={<g>
      <StandingPerson id="mo" x={800} y={2200} s={0.86} L={MOM.L} O={MOM.O} light={[0.1, -1]} expr={wave > 0.3 ? 'resolve' : 'neutral'} headFlip={f < 70} look={f < 70 ? [-8, 0] : [8, 4]} talk={wave * 0.5}
        st={{ body: MOM.body, handL: [lerp(-120, -300, wave), lerp(-440, -780, wave) + Math.sin(f * 0.9) * 30 * wave], gestL: 'open', chest: f < 70 ? -3 : 6, weight: 1 }} blink={blinkOrganic(f, 31)} f={f} seed={31} />
      <StandingPerson id="te" x={300} y={2240} s={0.78} L={TEEN.L} O={TEEN.O} light={[0.1, -1]} expr={deflate > 0.5 ? 'hurt' : 'worried'} look={[8, lerp(0, 10, deflate)]} talk={(1 - deflate) * Math.max(0, Math.sin(f * 0.5)) * 0.5}
        st={deflate > 0.5 ? { body: TEEN.body, handL: [-50, -470], handR: [50, -470], gestL: 'fist', gestR: 'relax', headTilt: 10, chest: 4, shrug: -10 } : { ...talkSt(f, 2, 0.8), body: TEEN.body }} blink={blinkOrganic(f, 32, deflate)} f={f} seed={32} />
    </g>}
    overlay={<Memory f={f} />} />;
};
// B05 · 20.04 — memory: every conversation ended in an argument (parents' raised voices; the teen shrinks at the table)
export const B05: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="b05" bg={KITCHEN_EVE} focus={0.3} keys={[{ f: 0, x: 560, y: 1350, zoom: 1.3, rot: -1.5 }, { f: 82, x: 540, y: 1330, zoom: 1.38, rot: 1, ease: 'linear' }]}
    mg={<g>
      <StandingPerson id="da" x={200} y={2140} s={0.9} L={DAD.L} O={DAD.O} light={[0.1, -1]} expr="worried" look={[10, -2]} talk={Math.max(0, Math.sin(f * 0.55)) * 0.7} st={{ ...talkSt(f, 4, 1.2), body: DAD.body, chest: 6 }} blink={blinkOrganic(f, 41)} f={f} seed={41} />
      <StandingPerson id="mo" x={900} y={2150} s={0.86} L={MOM.L} O={MOM.O} light={[0.1, -1]} expr="worried" headFlip look={[-10, -2]} talk={Math.max(0, Math.sin(f * 0.6 + 2)) * 0.7} st={{ ...talkSt(f, 5, 1.1), body: MOM.body, chest: -6 }} blink={blinkOrganic(f, 42)} f={f} seed={42} />
      <SeatedPerson id="te" x={560} y={2160} s={0.66} L={TEEN.L} O={TEEN.O} light={[0.1, -1]} expr="hurt" look={[2, 14]} blink={blinkOrganic(f, 32, 0.8)} pose={seatPose({ wrL: [-40, -470], wrR: [30, -470], gestL: 'fist', gestR: 'fist', slump: 0.8, fwd: 0.6, headTilt: 10, shrug: 14 })} />
    </g>}
    fg={<Table y={1700} />} fgDepth={1.1} overlay={<Memory f={f} />} />;
};
// B06 · 22.56 — memory: or nobody seemed to listen (he talks; friends look at their phones; he stops mid-sentence)
export const B06: React.FC = () => {
  const f = useCurrentFrame(); const stop = sm(f, 46, 60); const [A, B, C] = FRIENDS;
  return <S8 p="b06" bg={CAFE} focus={0.3} keys={[{ f: 0, x: 520, y: 1380, zoom: 1.2 }, { f: 90, x: 500, y: 1380, zoom: 1.28, ease: 'linear' }]}
    mg={<g>
      {[[B, 140, 2120, 0.84, 51], [A, 800, 2140, 0.86, 52], [C, 640, 1930, 0.66, 53]].map(([R, x, y, s, sd], i) => <SeatedPerson key={i} id={`fr${i}`} x={Number(x)} y={Number(y)} s={Number(s)} L={(R as Role).L} O={(R as Role).O} light={[-0.5, -0.8]} expr="neutral" headFlip={i === 1} look={[0, 14]} blink={blinkOrganic(f, Number(sd))}
        pose={seatPose({ wrL: [-20, -560], wrR: [50, -556 + Math.sin(f * 0.8 + i) * 4], gestL: 'hold', gestR: 'point', headTilt: 12, fwd: 0.3 })} front={<g transform="translate(20,-560)"><Phone glow /></g>} />)}
      <SeatedPerson id="te" x={420} y={2170} s={0.86} L={TEEN.L} O={TEEN.O} light={[-0.5, -0.8]} expr={stop > 0.5 ? 'downcast' : 'listen'} talk={(1 - stop) * Math.max(0, Math.sin(f * 0.5)) * 0.5} look={stop > 0.5 ? [2, 12] : [8, 0]} blink={blinkOrganic(f, 32, stop)}
        pose={seatPose({ wrL: [-80, -480], wrR: [lerp(160, 40, stop), lerp(-600, -480, stop)], gestR: stop > 0.5 ? 'relax' : 'open', headTilt: lerp(-4, 10, stop), slump: stop * 0.5 })} />
    </g>}
    fg={<Table y={1700} warm />} fgDepth={1.1} overlay={<Memory f={f} />} />;
};
// B07 · 25.38 — so you started keeping quiet (bedroom at night: he sits on the bed edge, exhales, eyes close)
export const B07: React.FC = () => {
  const f = useCurrentFrame(); const close = sm(f, 40, 60) * (1 - sm(f, 70, 84));
  return <S8 p="b07" bg={BEDROOM} focus={0.8} vignette={0.42} keys={[{ f: 0, x: 380, y: 1150, zoom: 1.4 }, { f: 90, x: 460, y: 1150, zoom: 1.2, ease: 'inOutCubic' }]}
    mg={<g><Rain f={f} x0={-150} x1={470} y0={250} y1={1050} />
      <SeatedPerson id="el" x={300} y={1640} s={0.88} L={EL.L} O={EL.O} light={[-0.9, -0.3]} expr="downcast" look={[-10, -2]} blink={Math.max(close, blinkOrganic(f, 5, 0.8))}
        pose={seatPose({ wrL: [-40, -350], wrR: [20, -356], gestL: 'hold', gestR: 'fist', fwd: lerp(0.4, 0.9, sm(f, 0, 50)), slump: lerp(0.2, 0.6, sm(f, 40, 80)), headTilt: 4, breath: breathe(f, 5, 0.6, 1.2) })} /></g>} />;
};
// B08 · 28.22 — but your mind never went quiet (the imagined conversation begins to appear in the dark)
export const B08: React.FC = () => {
  const f = useCurrentFrame(); const app = sm(f, 10, 60);
  return <S8 p="b08" bg={BEDROOM} focus={0.8} vignette={0.42} keys={[{ f: 0, x: 460, y: 1150, zoom: 1.2 }, { f: 80, x: 560, y: 1180, zoom: 1.12, ease: 'inOutQuad' }]}
    mg={<g><Rain f={f + 90} x0={-150} x1={470} y0={250} y1={1050} />
      <SeatedPerson id="el" x={300} y={1640} s={0.88} L={EL.L} O={EL.O} light={[-0.9, -0.3]} expr="calmConcern" look={[lerp(-10, 10, app), 2]} headFlip={app > 0.6} blink={blinkOrganic(f, 5, 0.5)} pose={seatPose({ wrL: [-40, -350], wrR: [20, -356], gestL: 'hold', gestR: 'fist', fwd: 0.8, slump: 0.5, headTilt: 2, breath: breathe(f, 5, 0.8, 1) })} />
      <Ghost id="g1" o={0.42 * app}><StandingPerson id="ge" x={660} y={2060} s={0.6} L={EL.L} O={EL.O} expr="resolve" headFlip light={[-0.6, -0.8]} look={[-6, 0]} talk={Math.max(0, Math.sin(f * 0.35)) * 0.6} st={{ body: EL.body, handR: [lerp(120, 240, Math.max(0, Math.sin(f * 0.2))), -640], handL: [-160, -560], gestR: 'open', chest: 4 }} f={f} seed={9} /></Ghost>
      <ThoughtWord text="«necesito decirte algo…»" x={520} y={1180} f={f} t0={30} dur={80} size={38} />
    </g>} />;
};
// B09 · 30.88 — imagined conversations, prepared answers: he watches the braver version of himself talk to her
export const B09: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="b09" bg={BEDROOM} focus={0.5} vignette={0.42} keys={[{ f: 0, x: 700, y: 1400, zoom: 1.45 }, { f: 140, x: 620, y: 1360, zoom: 1.35, ease: 'linear' }]}
    mg={<g>
      <Ghost id="g1" o={0.45}><StandingPerson id="ge" x={640} y={2060} s={0.6} L={EL.L} O={EL.O} expr={f % 90 < 45 ? 'resolve' : 'moved'} headFlip light={[-0.6, -0.8]} look={[-6, 0]} talk={Math.max(0, Math.sin(f * 0.35)) * 0.6} st={{ ...talkSt(f, 6, 0.9), body: EL.body }} f={f} seed={9} /></Ghost>
      <Ghost id="g2" o={0.34}><StandingPerson id="gc" x={900} y={2040} s={0.56} L={CL.L} O={CL.O} expr="moved" light={[-0.6, -0.8]} look={[-8, 2]} st={{ body: CL.body, handL: [-60, -620], handR: [60, -620], headTilt: 6 + Math.sin(f * 0.05) * 3 }} f={f} seed={10} /></Ghost>
      <SeatedPerson id="el" x={300} y={1640} s={0.88} L={EL.L} O={EL.O} light={[-0.9, -0.3]} expr="listen" headFlip look={[10, 4]} blink={blinkOrganic(f, 5)} pose={seatPose({ wrL: [-40, -350], wrR: [20, -356], gestL: 'hold', gestR: 'fist', fwd: 0.7, slump: 0.4, headTilt: -2, breath: breathe(f, 5) })} />
      <ThoughtWord text="«me dolió cuando…»" x={640} y={1150} f={f} t0={10} dur={80} size={36} />
      <ThoughtWord text="«no es que…»" x={560} y={1290} f={f} t0={70} dur={70} size={34} c="#b8a8e8" />
    </g>} />;
};
// B10 · 35.42 — you explain it perfectly when you're alone: standing at the window, rehearsing to his reflection
export const B10: React.FC = () => {
  const f = useCurrentFrame(); const t = talkSt(f, 8, 0.8);
  return <S8 p="b10" bg={BEDROOM} focus={0.9} vignette={0.4} keys={[{ f: 0, x: 200, y: 1000, zoom: 1.5 }, { f: 110, x: 240, y: 1020, zoom: 1.58, ease: 'linear' }]}
    mg={<g><Rain f={f + 200} x0={-150} x1={470} y0={250} y1={1050} />
      <clipPath id="b10w"><rect x={-160} y={240} width={640} height={820} /></clipPath>
      <g clipPath="url(#b10w)"><Ghost id="rf" o={0.32}><StandingPerson id="rf1" x={140} y={1780} s={0.76} L={EL.L} O={EL.O} expr="resolve" light={[-0.6, -0.8]} look={[6, 0]} talk={Math.max(0, Math.sin(f * 0.4)) * 0.5} st={{ ...t, body: EL.body }} f={f} seed={8} /></Ghost></g>
      <StandingPerson id="el" x={300} y={2260} s={1.0} L={EL.L} O={EL.O} expr="resolve" headFlip light={[-0.9, -0.3]} look={[-8, -2]} talk={Math.max(0, Math.sin(f * 0.4)) * 0.5} st={{ ...t, body: EL.body }} blink={blinkOrganic(f, 5)} f={f} seed={8} />
    </g>} />;
};
// B11 · 39.10 — but when that person is in front of you, the words disappear (she asks; his rehearsed words dissolve)
export const B11: React.FC = () => {
  const f = useCurrentFrame(); const ask = sm(f, 14, 24) * (1 - sm(f, 54, 64)); const dissolve = sm(f, 70, 110);
  return <S8 p="b11" bg={KITCHEN_EVE} focus={0.6} vignette={0.3} keys={[{ f: 0, x: 480, y: 1300, zoom: 1.3 }, { f: 120, x: 460, y: 1300, zoom: 1.38, ease: 'inOutQuad' }]}
    mg={<g><SeatedPerson id="cl" x={400} y={2150} s={0.96} L={CL.L} O={CL.O} light={[0.1, -1]} expr="calmConcern" look={[8, 0]} talk={ask * Math.max(0, Math.sin(f * 0.6)) * 0.6} blink={blinkOrganic(f, 11)}
      pose={seatPose({ wrL: [-50, -480], wrR: [80, -490], gestR: 'open', fwd: 0.5, lean: 0.3, headTilt: -6, breath: breathe(f, 11) })} />
      {['«me dolió…»', '«necesito…»', '«no es que…»'].map((w, i) => <text key={i} x={560 + i * 24} y={1000 - i * 70 - dissolve * 120} fontSize={36} fontFamily="Georgia, serif" fontStyle="italic" fill="#cfe0ff" opacity={(1 - dissolve) * 0.8 * sm(f, 20 + i * 8, 40 + i * 8)} letterSpacing={dissolve * 12}>{w}</text>)}</g>}
    fg={<g><Table y={1690} /><RimSil p="b11e" warm="#8aa0c8" dark="#141a24" dx={-6}><SeatedPerson id="el" x={940} y={2600} s={1.4} L={EL.L} O={EL.O} light={[0.1, -1]} expr="neutral" pose={seatPose({ wrL: [-60, -470], wrR: [40, -470], headTilt: -4, breath: breathe(f, 3, 1.4, 1.4) })} /></RimSil></g>} fgDepth={1.15} />;
};
// B12 · 43.10 — and you end up saying… "No pasa nada" (close-up: an inhale, a forced smile, lips on the real voice)
export const B12: React.FC = () => {
  const f = useCurrentFrame(); const g = G(f, 43.1); const smile = sm(g, 44.4 * 30, 44.9 * 30);
  return <S8 p="b12" bg={KITCHEN_EVE} focus={0.1} vignette={0.4} drift={0.05} keys={[{ f: 0, x: 680, y: 1250, zoom: 2.0 }, { f: 100, x: 680, y: 1240, zoom: 2.08, ease: 'linear' }]}
    mg={<SeatedPerson id="el" x={680} y={2150} s={1.0} L={EL.L} O={EL.O} light={[0.1, -1]} expr={smile > 0.5 ? 'fakeSmile' : 'hesitant'} talk={lip(g, 44.6, 46.0)} look={smile > 0.5 ? [-10, 6] : [-8, 0]} blink={blinkOrganic(f, 3, 0.3)}
      pose={seatPose({ wrL: [-70, -480], wrR: [36, -484], gestL: 'hold', gestR: 'hold', headTilt: lerp(0, 4, smile), fwd: 0.2, breath: breathe(f, 3, 1.4, 1.6), shrug: sm(g, 43.6 * 30, 44.3 * 30) * 16 * (1 - smile) })}
      front={<g transform="translate(-16,-470)"><Mug c="#c8d0dc" steam={0.6} f={f} /></g>} />} />;
};
// B13 · 46.38 — even though too much is happening inside: his smile in the room, his hurt face in the dark window
export const B13: React.FC = () => {
  const f = useCurrentFrame(); const rack = sm(f, 30, 70);
  return <S8 p="b13" bg={KITCHEN_EVE} focus={0.15} vignette={0.45} keys={[{ f: 0, x: 600, y: 1080, zoom: 1.45 }, { f: 130, x: 570, y: 1040, zoom: 1.55, ease: 'inOutQuad' }]}
    mg={<g>
      <clipPath id="b13w"><rect x={260} y={340} width={560} height={480} /></clipPath>
      <g clipPath="url(#b13w)" opacity={lerp(0.36, 0.64, rack)}><rect x={260} y={340} width={560} height={480} fill="#0c1420" opacity={0.35} /><Ghost id="b13r" o={1}><SeatedPerson id="rf" x={470} y={1330} s={0.82} L={EL.L} O={EL.O} light={[0.1, -1]} expr="hurt" headFlip look={[6, 10]} blink={blinkOrganic(f, 7, 1)} pose={seatPose({ headTilt: 10, slump: 0.6, fwd: 0.4 })} /></Ghost></g>
      <g opacity={lerp(1, 0.75, rack)}><SeatedPerson id="el" x={720} y={2150} s={1.0} L={EL.L} O={EL.O} light={[0.1, -1]} expr="fakeSmile" look={[-10, 6]} blink={blinkOrganic(f, 3)} pose={seatPose({ wrL: [-70, -480], wrR: [36, -484], gestL: 'hold', gestR: 'hold', headTilt: 4, fwd: 0.2, breath: breathe(f, 3, 1.1, 1.3) })} /></g>
    </g>} />;
};
// B14 · 50.92 — silence can create distance from the people you care about most (same sofa, both on phones, a gap between)
export const B14: React.FC = () => {
  const f = useCurrentFrame(); const glance = sm(f, 70, 82) * (1 - sm(f, 110, 122));
  return <S8 p="b14" bg={LIVING} vignette={0.35} keys={[{ f: 0, x: 450, y: 1250, zoom: 1.05 }, { f: 200, x: 470, y: 1260, zoom: 1.12, ease: 'linear' }]}
    mg={<g>
      <SeatedPerson id="el" x={40} y={1760} s={0.66} L={EL.L} O={EL.O} light={[0.6, -0.6]} expr="calmConcern" headFlip={glance > 0.5} look={glance > 0.5 ? [-10, 0] : [4, 14]} blink={blinkOrganic(f, 3, 0.4)} pose={seatPose({ wrL: [-20, -560], wrR: [50, -556 + Math.sin(f * 0.7) * 3], gestL: 'hold', gestR: 'point', headTilt: lerp(12, 0, glance), fwd: 0.3, slump: 0.4, breath: breathe(f, 3, 0.8, 1) })} front={<g transform="translate(20,-560)"><Phone glow /></g>} />
      <SeatedPerson id="cl" x={880} y={1760} s={0.64} L={CL.L} O={CL.O} light={[-0.6, -0.6]} expr="neutral" look={[2, 14]} blink={blinkOrganic(f, 11)} pose={seatPose({ wrL: [-20, -560], wrR: [50, -556 + Math.sin(f * 0.8 + 1) * 3], gestL: 'hold', gestR: 'point', headTilt: 12, fwd: 0.3, breath: breathe(f, 11) })} front={<g transform="translate(20,-560)"><Phone glow /></g>} />
    </g>} overlay={null} />;
};
// B15 · 57.62 — you can be the funniest person in the room, making everyone laugh (café, warm)
export const B15: React.FC = () => {
  const f = useCurrentFrame(); const k = Math.abs(Math.sin(f * 0.5)), punch = sm(f, 40, 52); const [A, B, C] = FRIENDS;
  return <S8 p="b15" bg={CAFE} focus={0.5} vignette={0.25} keys={[{ f: 0, x: 520, y: 1380, zoom: 1.2 }, { f: 150, x: 560, y: 1360, zoom: 1.28, ease: 'inOutQuad' }]}
    mg={<g>
      <SeatedPerson id="c2" x={620} y={1930} s={0.72} L={C.L} O={C.O} light={[-0.5, -0.8]} expr={punch > 0.5 ? 'laugh' : 'smile'} look={[-8, 2]} blink={blinkOrganic(f, 21)} pose={seatPose({ wrL: [-60, -470], wrR: [40, -470], headTilt: 4 - punch * 6 * k, lean: -0.2, breath: breathe(f, 21, 1 + punch, 1 + punch * 0.5) })} />
      <SeatedPerson id="c1" x={110} y={2120} s={0.9} L={B.L} O={B.O} light={[-0.5, -0.8]} expr={punch > 0.5 ? 'laugh' : 'listen'} look={[6, -4]} blink={blinkOrganic(f, 22)} pose={seatPose({ wrL: [-90, -470], wrR: [120, -560 - k * 20 * punch], gestR: 'open', fwd: -0.6 * punch, headTilt: -10 * punch - k * 4 * punch, breath: breathe(f, 22, 2, 1.5) })} />
      <SeatedPerson id="el" x={420} y={2170} s={0.96} L={EL.L} O={EL.O} light={[-0.5, -0.8]} expr={punch > 0.5 ? 'laugh' : 'smile'} talk={(1 - punch) * Math.max(0, Math.sin(f * 0.5)) * 0.5} look={[8, 0]} blink={blinkOrganic(f, 3)}
        pose={seatPose({ wrL: [-80, -480], wrR: [lerp(120, 200, k), lerp(-560, -640, k)], gestR: 'open', lean: 0.3, headTilt: -6 + k * 3, breath: breathe(f, 3, 2.2, 1.6), shrug: k * 10 * punch })} />
      <SeatedPerson id="c0" x={800} y={2160} s={0.94} L={A.L} O={A.O} light={[-0.5, -0.8]} expr={punch > 0.5 ? 'laugh' : 'smile'} headFlip look={[-6, 4]} blink={blinkOrganic(f, 23)} pose={seatPose({ wrL: [lerp(-60, -30, punch), lerp(-480, -730, punch)], wrR: [60, -480], fwd: 0.5 * punch, headTilt: 10 * punch + k * 3, breath: breathe(f, 23, 2, 1.4) })} />
    </g>}
    fg={<Table y={1700} warm><g transform="translate(300,1700)"><Mug c="#f4f0e8" /></g><g transform="translate(560,1700)"><Mug c="#e8a060" steam={1} f={f} /></g><g transform="translate(880,1700)"><Mug c="#5a7a8a" /></g></Table>} fgDepth={1.12} />;
};
// B16 · 62.84 — …and still struggle to talk about what really hurts (walking home alone; the smile fades under the streetlights)
export const B16: React.FC = () => {
  const f = useCurrentFrame(); const d = Math.min(f, 110) * 3.2, stop = sm(f, 100, 120), fade = sm(f, 20, 90);
  return <S8 p="b16" bg={STREET_NIGHT} vignette={0.42} keys={[{ f: 0, x: 300, y: 1300, zoom: 1.25 }, { f: 120, x: 600, y: 1300, zoom: 1.25, ease: 'inOutQuad' }, { f: 160, x: 620, y: 1280, zoom: 1.4, ease: 'inOutQuad' }]}
    mg={<StandingPerson id="el" x={160 + d} y={1960} s={0.86} L={EL.L} O={EL.O} light={[0.4, -0.8]} expr={fade < 0.3 ? 'smile' : fade < 0.8 ? 'neutral' : 'downcast'} look={[8, lerp(0, 10, fade)]} blink={blinkOrganic(f, 3, fade)}
      st={{ body: EL.body, walk: stop < 1 ? walkPhase(d / 0.86) : undefined, facing: 1, stride: 56, handL: [-80, -440], handR: [80, -440], gestL: 'fist', gestR: 'fist', headTilt: lerp(0, 10, fade), chest: lerp(0, 4, fade), shrug: stop * Math.max(0, Math.sin((f - 120) * 0.1)) * 10 }} f={f} seed={3} />} />;
};
// B17 · 68.22 — not always shyness; sometimes fear of being misunderstood again (types a message… deletes it… phone face down)
export const B17: React.FC = () => {
  const f = useCurrentFrame(); const type = f > 10 && f < 70, del = f >= 70 && f < 95, down = sm(f, 95, 115);
  const chars = type ? Math.min(14, Math.floor((f - 10) / 4)) : del ? Math.max(0, 14 - Math.floor((f - 70) / 2)) : 0;
  return <S8 p="b17" bg={BEDROOM} focus={0.4} vignette={0.42} keys={[{ f: 0, x: 320, y: 1250, zoom: 1.7 }, { f: 124, x: 330, y: 1270, zoom: 1.78, ease: 'linear' }]}
    mg={<SeatedPerson id="el" x={300} y={1640} s={0.88} L={EL.L} O={EL.O} light={[0.3, -0.6]} expr={del ? 'hurt' : 'calmConcern'} look={down > 0.5 ? [-10, 4] : [2, 14]} blink={blinkOrganic(f, 5, 0.6)}
      pose={seatPose({ wrL: [lerp(-20, -60, down), lerp(-520, -360, down)], wrR: [lerp(50, 40, down), lerp(-516 + (type ? Math.sin(f * 1.4) * 4 : 0), -356, down)], gestL: 'hold', gestR: type ? 'point' : 'hold', fwd: 0.7, headTilt: lerp(12, 4, down), slump: 0.3 + down * 0.3, breath: breathe(f, 5, 1.2, 1.3) })}
      front={down < 0.9 ? <g transform="translate(16,-520)"><Phone glow /><rect x={-30} y={-20} width={chars * 4.2} height={10} rx={4} fill="#4a6a8a" transform="rotate(-10)" /></g> : <g transform="translate(-30,-350)"><rect x={-40} y={-10} width={80} height={14} rx={4} fill="#16181c" /></g>} />} />;
};
// B18 · 72.34 — expressing it doesn't need a perfect speech (golden kitchen: nervous hands, quick breath, glances)
export const B18: React.FC = () => {
  const f = useCurrentFrame(); const rubbing = Math.sin(f * 0.3) * 14;
  return <S8 p="b18" bg={KITCHEN_GOLD} focus={0.6} vignette={0.24} keys={[{ f: 0, x: 540, y: 1340, zoom: 1.15 }, { f: 146, x: 560, y: 1330, zoom: 1.25, ease: 'inOutQuad' }]}
    mg={<g>
      <SeatedPerson id="el" x={330} y={2160} s={1.0} L={EL.L} O={EL.O} light={[0.5, -0.8]} expr="hesitant" headFlip look={f % 60 < 30 ? [-8, 2] : [-2, 12]} blink={blinkOrganic(f, 3, 0.2)}
        pose={seatPose({ wrL: [-10 + rubbing, -490], wrR: [60 - rubbing, -494], gestL: 'fist', gestR: 'hold', lean: 0.3, fwd: 0.3, headTilt: f % 60 < 30 ? 0 : 8, breath: breathe(f, 3, 1.8, 1.5) })} />
      <SeatedPerson id="cl" x={790} y={2180} s={1.0} L={CL.L} O={CL.O} light={[0.5, -0.8]} expr="listen" look={[-10, 2]} blink={blinkOrganic(f, 11)} pose={seatPose({ wrL: [-60, -480], wrR: [40, -476], gestL: 'relax', lean: -0.2, fwd: 0.3, headTilt: -4, breath: breathe(f, 11) })} front={<g transform="translate(-20,-470)"><Mug c="#f4f0e8" /></g>} />
    </g>}
    fg={<Table y={1690} warm><g transform="translate(330,1700)"><Mug c="#e8a04a" /></g></Table>} fgDepth={1.12} />;
};
// B19 · 77.22 — "No sé cómo explicarlo, pero esto me ha dolido" (close-up, lips on the real voice; afterwards he breathes out)
export const B19: React.FC = () => {
  const f = useCurrentFrame(); const g = G(f, 77.22); const after = sm(g, 80.1 * 30, 80.8 * 30);
  return <S8 p="b19" bg={KITCHEN_GOLD} focus={0.15} vignette={0.3} drift={0.05} keys={[{ f: 0, x: 360, y: 1260, zoom: 1.95 }, { f: 150, x: 380, y: 1260, zoom: 2.02, ease: 'linear' }]}
    mg={<SeatedPerson id="el" x={330} y={2160} s={1.0} L={EL.L} O={EL.O} light={[0.5, -0.8]} expr={after > 0.5 ? 'moved' : 'hesitant'} headFlip talk={lip(g, 77.3, 80.2)} look={after > 0.5 ? [-10, 2] : [-4, 8]} blink={blinkOrganic(f, 3, 0.3)}
      pose={seatPose({ wrL: [-30, -480], wrR: [lerp(60, 130, sm(g, 78.9 * 30, 79.4 * 30)), -486], gestR: 'open', gestL: 'hold', lean: 0.4, fwd: 0.3, headTilt: lerp(6, 0, after), breath: breathe(f, 3, lerp(1.6, 0.7, after), lerp(1.4, 2, after)), shrug: -after * 8 })} />} />;
};
// B20 · 82.38 — she listens without interrupting; her hand moves next to his (warm two-shot)
export const B20: React.FC = () => {
  const f = useCurrentFrame(); const reach = sm(f, 30, 80), nod = Math.sin(f * 0.12) * 4 * sm(f, 20, 40);
  return <S8 p="b20" bg={KITCHEN_GOLD} focus={0.6} vignette={0.22} keys={[{ f: 0, x: 560, y: 1330, zoom: 1.3 }, { f: 130, x: 540, y: 1320, zoom: 1.24, ease: 'inOutQuad' }]}
    mg={<g>
      <SeatedPerson id="el" x={330} y={2160} s={1.0} L={EL.L} O={EL.O} light={[0.5, -0.8]} expr="moved" headFlip look={[-10, 4]} blink={blinkOrganic(f, 3, 0.4)} pose={seatPose({ wrL: [-30, -480], wrR: [130, -486], gestR: 'open', gestL: 'hold', lean: 0.4, fwd: 0.3, headTilt: 4, breath: breathe(f, 3, 0.8, 1.6) })} />
      <SeatedPerson id="cl" x={790} y={2180} s={1.0} L={CL.L} O={CL.O} light={[0.5, -0.8]} expr="listen" look={[-10, 4]} blink={blinkOrganic(f, 11)} pose={seatPose({ wrL: [lerp(-60, -170, reach), -480], wrR: [30, -476], gestL: 'open', lean: -0.4, fwd: lerp(0.3, 0.6, reach), headTilt: -8 + nod, breath: breathe(f, 11) })} />
    </g>}
    fg={<Table y={1690} warm><g transform="translate(860,1700)"><Mug c="#f4f0e8" /></g><g transform="translate(250,1700)"><Mug c="#e8a04a" /></g></Table>} fgDepth={1.12} />;
};
// B21 · 86.74 — maybe that rehearsed conversation deserves to exist outside your head (pull back: two people, one table, the light)
export const B21: React.FC = () => {
  const f = useCurrentFrame(); const smile = sm(f, 60, 100);
  return <S8 p="b21" bg={KITCHEN_GOLD} vignette={0.2} keys={[{ f: 0, x: 560, y: 1500, zoom: 1.5 }, { f: 160, x: 540, y: 1100, zoom: 0.98, ease: 'inOutCubic' }]}
    mg={<g>
      <SeatedPerson id="el" x={330} y={2160} s={1.0} L={EL.L} O={EL.O} light={[0.5, -0.8]} expr={smile > 0.5 ? 'smile' : 'moved'} headFlip look={[-10, 2]} talk={sm(f, 10, 20) * (1 - sm(f, 50, 60)) * Math.max(0, Math.sin(f * 0.5)) * 0.4} blink={blinkOrganic(f, 3)} pose={seatPose({ wrL: [-30, -480], wrR: [140, -486], gestR: 'relax', lean: 0.4, fwd: 0.2, headTilt: 2, breath: breathe(f, 3, 0.7, 1.2) })} />
      <SeatedPerson id="cl" x={790} y={2180} s={1.0} L={CL.L} O={CL.O} light={[0.5, -0.8]} expr={smile > 0.5 ? 'smile' : 'listen'} look={[-10, 2]} blink={blinkOrganic(f, 11)} pose={seatPose({ wrL: [-170, -480], wrR: [30, -476], gestL: 'relax', lean: -0.4, fwd: 0.5, headTilt: -6, breath: breathe(f, 11, 0.7) })} />
      <ellipse cx={560} cy={1680} rx={260} ry={40} fill="#ffd890" opacity={0.25 * smile} />
    </g>}
    fg={<Table y={1690} warm><g transform="translate(860,1700)"><Mug c="#f4f0e8" /></g><g transform="translate(250,1700)"><Mug c="#e8a04a" /></g></Table>} fgDepth={1.1} />;
};
