// Ep12 · ¿Por qué cada vez tienes menos ganas de salir de casa? — part A (0–77 s): the hook (time passes, he stays), the
// comfortable room that closes in, the bathroom mirror, rumination (the worn loop, the replayed moment), five more minutes,
// half the morning gone, the unanswered message, the cenital silence, last night's plan, THE DAY THAT DISAPPEARS, guilt, 3 a.m.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { INK7 } from '../../v7/GeometryV7';
import { SeatedPerson } from '../../v7/RigV7';
import { StandingPerson } from '../../v7/RigV7Motion';
import { lerp, sm } from '../../v9/KitV9';
import { addP, blinkOrganic, breathe, gaze, Ghost, seatPose, seatY, sway } from '../../v11/ActingV11';
import { ELIAN, NADIA } from '../../v12/CastV12';
import { Blanket, LyingPerson, PhoneHand } from '../../v12/BedV12';
import { BATH12, BED, BEDTOP, Daylight, DayGrade, Lamps, Mess, MirrorFog, RGlow, ROOM12, RoomClock, SinkFG } from '../../v12/RoomV12';
import { at, ChatScreen, DeskChair, ListPaper, Loop, Plaque, S8, TopHand, TopLight, Wash } from './Kit12';

const EL = ELIAN;
/** Standard "in bed" staging (side view, head left on the pillow). */
const InBed: React.FC<{ f: number; expr?: Parameters<typeof LyingPerson>[0]['expr']; look?: [number, number]; blink?: number; phone?: number; screen?: React.ReactNode; tilt?: number; breathK?: number }> = ({ f, expr = 'calmConcern', look = [10, -6], blink, phone = 1, screen, tilt = 68, breathK = 1 }) => (
  <g>
    <LyingPerson id="el" hx={400} hy={1400} s={0.8} L={EL.L} O={EL.O} body={EL.body} expr={expr} look={look} blink={blink ?? blinkOrganic(f, 3, 0.5)} headTilt={tilt} f={f} seed={3} />
    <Blanket x0={60} x1={760} top={1310} s={0.8} breath={breathe(f, 3, 0.7, 1.2 * breathK)} knees={0.5} />
    {phone > 0 ? <><PhoneHand x={40} y={1190} s={0.8} L={EL.L} O={EL.O} rot={-24} glow={phone}>{screen}</PhoneHand><RGlow id="ibph" x={-60} y={1260} rx={300} ry={220} c="#cfe4f4" o={0.42 * phone} /></> : null}
  </g>
);

// D01 · 0.00 — HOOK: close on his face lit by the phone; the window light sweeps over him in seconds; he doesn't move
export const D01: React.FC = () => {
  const f = useCurrentFrame(); const tod = lerp(0.3, 0.62, f / 84);
  return <AbsoluteFill><S8 p="d01" bg={ROOM12} bgDepth={1} focus={0.3} vignette={0.4} drift={0.05} keys={[{ f: 0, x: 0, y: 1260, zoom: 2.3 }, { f: 84, x: 10, y: 1265, zoom: 2.42, ease: 'linear' }]}
    bgExtra={<g><Daylight tod={tod} curtain={0.12} /><RoomClock hour={lerp(8, 15, f / 84)} /><Mess level={1.4} glass={0.4} /></g>}
    mg={<g><InBed f={f} look={[10, -4]} blink={f % 70 < 4 ? 1 : 0} />
      <polygon points={`${-260 + f * 9},1000 ${-170 + f * 9},1000 ${-60 + f * 9},1700 ${-150 + f * 9},1700`} fill="#fff0c8" opacity={0.28} style={{ mixBlendMode: 'screen' }} /></g>} />
    <DayGrade tod={tod} curtain={0.12} /></AbsoluteFill>;
};
// D02 · 2.60 — "…menos ganas tienes de salir?": wide; the day keeps going outside, the clock spins; the door stays shut
export const D02: React.FC = () => {
  const f = useCurrentFrame(); const tod = lerp(0.62, 0.86, f / 132);
  return <AbsoluteFill><S8 p="d02" bg={ROOM12} bgDepth={1} focus={0.9} vignette={0.36} keys={[{ f: 0, x: 470, y: 1200, zoom: 0.98 }, { f: 132, x: 490, y: 1200, zoom: 1.02, ease: 'linear' }]}
    bgExtra={<g><Daylight tod={tod} curtain={0.12} /><RoomClock hour={lerp(15, 20.5, f / 132)} /><Mess level={1.4} glass={0.4} /><Lamps bed={sm(tod, 0.82, 0.86)} desk={0} /></g>}
    mg={<InBed f={f} look={[10, -4]} />} />
    <DayGrade tod={tod} curtain={0.12} /></AbsoluteFill>;
};
// D03 · 6.80 — "Al principio disfrutas de la tranquilidad,": the same room, tidy, curtains open; reading with tea, unhurried
export const D03: React.FC = () => {
  const f = useCurrentFrame(); const tod = 0.42;
  return <AbsoluteFill><S8 p="d03" bg={ROOM12} bgDepth={1} focus={0.8} vignette={0.2} keys={[{ f: 0, x: 380, y: 1200, zoom: 1.2 }, { f: 100, x: 360, y: 1190, zoom: 1.26, ease: 'linear' }]}
    bgExtra={<g><Daylight tod={tod} curtain={0.95} /><RoomClock hour={10.1} /><Mess level={0} glass={1} list={4} /></g>}
    mg={<g><SeatedPerson id="el" x={320} y={seatY(BED.top, 0.84)} s={0.84} L={EL.L} O={EL.O} light={[-0.9, -0.4]} expr="smile" headFlip look={[6, 12]} blink={blinkOrganic(f, 3)}
      pose={seatPose({ wrL: addP([-10, -520], sway(f, 3, 4)), wrR: [110, -500], gestL: 'hold', gestR: 'hold', fwd: 0.2, headTilt: 10, breath: breathe(f, 3, 0.6, 1.2) })}
      front={<g transform="translate(40,-540)"><path d="M-80,-50 L0,-36 L80,-50 L80,40 L0,54 L-80,40 Z" fill="#f4ecd8" stroke={INK7} strokeWidth={4} /><path d="M0,-36 L0,54" stroke={INK7} strokeWidth={3} /><rect x={-74} y={-46} width={70} height={84} fill="#8a3a3a" opacity={0.15} /></g>} />
      <g transform="translate(-300,1290)"><path d="M-22,-60 L22,-60 L19,0 L-19,0 Z" fill="#e8a04a" stroke={INK7} strokeWidth={3} />{[0, 1].map((k) => { const t = ((f * 0.02 + k * 0.5) % 1); return <path key={k} d={`M${-6 + k * 12},${-70 - t * 60} q8,-12 0,-24`} stroke="#fff" strokeWidth={3} fill="none" opacity={(1 - t) * 0.4} />; })}</g></g>} />
    <DayGrade tod={tod} curtain={0.95} /></AbsoluteFill>;
};
// D04 · 10.00 — "pero poco a poco": same frame — the curtains drift shut, things pile up, his shoulders sink (match on action)
export const D04: React.FC = () => {
  const f = useCurrentFrame(); const k = sm(f, 6, 80), tod = lerp(0.42, 0.55, k);
  return <AbsoluteFill><S8 p="d04" bg={ROOM12} bgDepth={1} focus={0.8} vignette={lerp(0.2, 0.36, k)} keys={[{ f: 0, x: 360, y: 1190, zoom: 1.26 }, { f: 84, x: 360, y: 1200, zoom: 1.18, ease: 'linear' }]}
    bgExtra={<g><Daylight tod={tod} curtain={lerp(0.95, 0.15, k)} /><RoomClock hour={lerp(10.1, 13, k)} /><Mess level={k * 2} glass={1 - k * 0.7} list={Math.round(4 - k * 4)} /></g>}
    mg={<SeatedPerson id="el" x={320} y={seatY(BED.top, 0.84)} s={0.84} L={EL.L} O={EL.O} light={[-0.9, -0.4]} expr={k > 0.5 ? 'calmConcern' : 'neutral'} headFlip look={[4, 14]} blink={blinkOrganic(f, 3, k)}
      pose={seatPose({ wrL: [lerp(-10, -40, k), lerp(-520, -380, k)], wrR: [lerp(110, 60, k), lerp(-500, -380, k)], gestL: k > 0.5 ? 'hold' : 'hold', gestR: k > 0.5 ? 'point' : 'hold', fwd: lerp(0.2, 0.7, k), slump: k * 0.6, headTilt: lerp(10, 16, k), breath: breathe(f, 3, 0.6, 1.2) })}
      front={<g transform={`translate(${lerp(40, 20, k)},${lerp(-540, -400, k)}) rotate(${k * -20})`}>{k < 0.5 ? <path d="M-80,-50 L0,-36 L80,-50 L80,40 L0,54 L-80,40 Z" fill="#f4ecd8" stroke={INK7} strokeWidth={4} /> : <g><rect x={-36} y={-66} width={72} height={132} rx={10} fill="#16181c" stroke={INK7} strokeWidth={4} /><rect x={-30} y={-58} width={60} height={116} rx={4} fill="#cfe4f4" /></g>}</g>} />} />
    <DayGrade tod={tod} curtain={lerp(0.95, 0.15, k)} /></AbsoluteFill>;
};
// D05 · 12.60 — "…hasta las cosas más sencillas empiezan a sentirse agotadoras.": the mirror; toothbrush in hand; he doesn't start
export const D05: React.FC = () => {
  const f = useCurrentFrame(); const A = at(12.6); const lift = sm(f, A(13.4), A(14.0)) * (1 - sm(f, A(15.0), A(15.8)));
  return <AbsoluteFill><S8 p="d05" bg={BATH12} focus={0.3} vignette={0.36} keys={[{ f: 0, x: 540, y: 1200, zoom: 1.35 }, { f: 138, x: 540, y: 1220, zoom: 1.46, ease: 'linear' }]}
    mg={<StandingPerson id="el" x={540} y={2260} s={1.06} L={EL.L} O={EL.O} light={[0.6, -0.8]} expr="neutral" look={[0, 2]} blink={f > A(15.2) && f < A(15.6) ? 1 : blinkOrganic(f, 3, 0.6)}
      st={{ body: EL.body, handR: [lerp(130, 90, lift), lerp(-560, -760, lift)], handL: addP([-110, -420], sway(f, 3, 4)), gestR: 'hold', gestL: 'relax', shrug: -4, headTilt: lerp(0, 4, sm(f, A(15.0), A(16.4))) }} f={f} seed={3}
      hold={<g transform="translate(0,-6) rotate(-70)"><rect x={-8} y={-10} width={16} height={150} rx={6} fill="#5a8ab0" stroke={INK7} strokeWidth={3} /><rect x={-10} y={120} width={20} height={36} rx={4} fill="#f4f4f2" stroke={INK7} strokeWidth={2} /></g>} />}
    fg={<SinkFG y={1720} />} fgDepth={1.08} overlay={<Wash c="#5a6a80" o={0.1} />} /></AbsoluteFill>;
};
// D06 · 17.00 — "En psicología… se conoce como rumiación.": on the edge of the bed; the first translucent self starts walking the loop
export const D06: React.FC = () => {
  const f = useCurrentFrame(); const A = at(17.0); const tod = 0.58, appear = sm(f, A(19.0), A(21.0));
  return <AbsoluteFill><S8 p="d06" bg={ROOM12} bgDepth={1} focus={0.7} vignette={0.36} keys={[{ f: 0, x: 420, y: 1380, zoom: 1.2 }, { f: 186, x: 460, y: 1440, zoom: 1.02, ease: 'inOutQuad' }]}
    bgExtra={<g><Daylight tod={tod} curtain={0.12} /><RoomClock hour={14.1} /><Mess level={2} glass={0.2} />
      <ellipse cx={520} cy={1960} rx={470} ry={110} fill="none" stroke="#2a2a3a" strokeWidth={34} opacity={0.28 * appear} /></g>}
    mg={<g><g opacity={appear}><Loop f={f} n={1} part="back" /></g>
      <SeatedPerson id="el" x={360} y={seatY(BED.top, 0.84)} s={0.84} L={EL.L} O={EL.O} light={[-0.6, -0.6]} expr="calmConcern" look={gaze(f, 3, [6, 12], 2)} blink={blinkOrganic(f, 3, 0.4)}
        pose={seatPose({ wrL: addP([-80, -400], sway(f, 3, 5)), wrR: [70, -396], gestL: 'relax', gestR: 'fist', fwd: 0.6, slump: 0.3, headTilt: 8, breath: breathe(f, 3, 0.8, 1.1) })} />
      <g opacity={appear}><Loop f={f} n={1} part="front" /></g></g>}
    overlay={<Plaque title="Rumiación" subtitle="Volver una y otra vez a los mismos pensamientos" at={A(21.3)} />} />
    <DayGrade tod={tod} curtain={0.12} /><Wash c="#6a5a8a" o={0.1 * appear} /></AbsoluteFill>;
};
// D07 · 23.00 — "…vuelve constantemente a los mismos pensamientos,": the loop (three of him), hands at his mouth; the camera circles
export const D07: React.FC = () => {
  const f = useCurrentFrame(); const tod = 0.6, ang = Math.sin(f * 0.025);
  return <AbsoluteFill><S8 p="d07" bg={ROOM12} bgDepth={1} focus={0.7} vignette={0.38} keys={[{ f: 0, x: 420, y: 1460, zoom: 1.0, rot: -3 }, { f: 64, x: 520, y: 1440, zoom: 1.06, rot: 2, ease: 'inOutQuad' }, { f: 130, x: 470, y: 1460, zoom: 1.02, rot: -2, ease: 'inOutQuad' }]}
    bgExtra={<g><Daylight tod={tod} curtain={0.12} /><RoomClock hour={14.4} /><Mess level={2} glass={0.2} />
      <ellipse cx={520} cy={1960} rx={470} ry={110} fill="none" stroke="#2a2a3a" strokeWidth={34} opacity={0.28} /><ellipse cx={520} cy={1960} rx={470} ry={110} fill="none" stroke="#1a1a28" strokeWidth={4} strokeDasharray="12 26" opacity={0.4} /></g>}
    mg={<g><Loop f={f + 60} n={3} part="back" />
      <SeatedPerson id="el" x={360} y={seatY(BED.top, 0.84)} s={0.84} L={EL.L} O={EL.O} light={[-0.6, -0.6]} expr="worried" look={[6 + ang * 6, 12]} blink={blinkOrganic(f, 3, 0.5)}
        pose={seatPose({ wrL: [-26, -610], wrR: [18, -616], gestL: 'fist', gestR: 'hold', fwd: 1.0, slump: 0.3, headTilt: 6, breath: breathe(f, 3, 0.8, 1.2) })} />
      <Loop f={f + 60} n={3} part="front" /></g>} />
    <DayGrade tod={tod} curtain={0.12} /><Wash c="#6a5a8a" o={0.14} /></AbsoluteFill>;
};
// D08 · 27.30 — "…situaciones que te preocupan o te hacen sentir mal.": lying in bed, a moment replays on the wall above him —
// a colleague turning away mid-conversation — the same 1.2 s, again, again, with a skip
export const D08: React.FC = () => {
  const f = useCurrentFrame(); const tod = 0.64, loopF = f % 40, cyc = Math.floor(f / 40);
  const turn = sm(loopF, 14, 22);
  return <AbsoluteFill><S8 p="d08" bg={ROOM12} bgDepth={1} focus={0.4} vignette={0.42} keys={[{ f: 0, x: 220, y: 1120, zoom: 1.36 }, { f: 138, x: 210, y: 1130, zoom: 1.42, ease: 'linear' }]}
    bgExtra={<g><Daylight tod={tod} curtain={0.12} /><RoomClock hour={15.2} /><Mess level={2.2} glass={0.1} />
      <Ghost id="mem" o={0.42 - (cyc % 2) * 0.06}><g transform={`translate(${cyc % 3 === 2 && loopF < 4 ? 8 : 0},0)`}>
        <StandingPerson id="mn" x={430} y={1260} s={0.5} L={NADIA.L} O={NADIA.O} expr={turn > 0.5 ? 'resolve' : 'smile'} headFlip={turn < 0.5} look={turn > 0.5 ? [-8, 6] : [10, 0]} light={[-0.6, -0.8]} st={{ body: NADIA.body, handL: [-60, -560], handR: [70, -540], gestL: 'hold', chest: turn * -6 }} f={f} seed={41} />
        <StandingPerson id="me" x={160} y={1260} s={0.5} L={EL.L} O={EL.O} expr={turn > 0.5 ? 'worried' : 'smile'} headFlip look={[10, 0]} talk={(1 - turn) * Math.max(0, Math.sin(f * 0.6)) * 0.5} light={[-0.6, -0.8]} st={{ body: EL.body, handR: [lerp(200, 120, turn), lerp(-640, -480, turn)], gestR: turn > 0.5 ? 'relax' : 'open' }} f={f} seed={3} /></g></Ghost></g>}
    mg={<InBed f={f} expr="hurt" look={[8, -14]} phone={0} tilt={60} />} />
    <DayGrade tod={tod} curtain={0.12} /><Wash c="#6a5a8a" o={0.16} /></AbsoluteFill>;
};
// D09 · 31.90 — "Despiertas, miras el teléfono y decides quedarte 5 minutos más en la cama.": eyes open; the phone; the blanket up; eyes close
export const D09: React.FC = () => {
  const f = useCurrentFrame(); const A = at(31.9); const tod = 0.3, open = sm(f, A(32.0), A(32.4)), phone = sm(f, A(33.0), A(33.4)) * (1 - sm(f, A(35.6), A(36.0))), close = sm(f, A(36.2), A(36.8));
  return <AbsoluteFill><S8 p="d09" bg={ROOM12} bgDepth={1} focus={0.7} vignette={0.38} keys={[{ f: 0, x: 220, y: 1260, zoom: 1.4 }, { f: 168, x: 200, y: 1270, zoom: 1.52, ease: 'linear' }]}
    bgExtra={<g><Daylight tod={tod} curtain={0.08} /><RoomClock hour={7.97} /><Mess level={1.5} glass={0.3} /></g>}
    mg={<InBed f={f} expr={close > 0.5 ? 'calmConcern' : 'neutral'} look={phone > 0.5 ? [10, -4] : [4, -12]} blink={Math.max(1 - open, close, blinkOrganic(f, 3, 0.6))} phone={phone}
      screen={phone > 0.3 ? <text x={0} y={-10} fontSize={20} fontWeight={700} fontFamily="Arial" textAnchor="middle" fill="#2a3a5a">07:58</text> : undefined} breathK={1 + close * 0.4} />} />
    <DayGrade tod={tod} curtain={0.08} /></AbsoluteFill>;
};
// D10 · 37.40 — "Cuando vuelves a mirar la hora, ya ha pasado media mañana.": the clock — its hands race from 8 to 11:20
export const D10: React.FC = () => {
  const f = useCurrentFrame(); const A = at(37.4); const k = sm(f, A(38.6), A(40.1)), hour = lerp(7.98, 11.33, k), tod = lerp(0.3, 0.46, k);
  return <AbsoluteFill><S8 p="d10" bg={ROOM12} bgDepth={1} focus={1} vignette={0.36} drift={0.04} keys={[{ f: 0, x: 800, y: 400, zoom: 3.6 }, { f: 128, x: 800, y: 396, zoom: 3.4, ease: 'linear' }]}
    bgExtra={<g><Daylight tod={tod} curtain={0.08} /><RoomClock hour={hour} /><polygon points={`${700 + k * 120},300 ${760 + k * 120},300 ${820 + k * 120},480 ${760 + k * 120},480`} fill="#fff0c8" opacity={0.25} style={{ mixBlendMode: 'screen' }} /></g>} mg={<g />} />
    <DayGrade tod={tod} curtain={0.08} /></AbsoluteFill>;
};
// D11 · 41.70 — "Lees un mensaje, piensas en responderlo y terminas cerrándolo.": the phone, close: he types two words, deletes, closes
export const D11: React.FC = () => {
  const f = useCurrentFrame(); const A = at(41.7);
  return <AbsoluteFill><S8 p="d11" bg={ROOM12} bgDepth={1} focus={0.1} vignette={0.44} keys={[{ f: 0, x: 120, y: 1200, zoom: 1.6 }, { f: 144, x: 110, y: 1200, zoom: 1.66, ease: 'linear' }]}
    bgExtra={<g><Daylight tod={0.48} curtain={0.08} /><Mess level={1.6} /></g>}
    mg={<g><rect x={-400} y={800} width={1100} height={1300} fill="#3a4258" opacity={0.6} />
      <PhoneHand x={140} y={1140} s={2.6} L={EL.L} O={EL.O} rot={-6} glow={1}><ChatScreen f={f} mode="read" t0={A(42.6) - 30} /></PhoneHand>
      <g transform={`translate(${200 + (f > A(43.6) && f < A(44.6) ? Math.sin(f * 0.9) * 6 : 0)},${lerp(1350, 1300, sm(f, A(43.4), A(43.8)))})`}><TopHand x={0} y={0} rot={-30} s={1.4} pose="relax" /></g>
    </g>} />
    <DayGrade tod={0.48} curtain={0.08} /></AbsoluteFill>;
};
// D12 · 46.50 — "No porque esa persona no te importe, sino porque… demasiada energía.": phone face-down on his chest; eyes on the ceiling
export const D12: React.FC = () => {
  const f = useCurrentFrame(); const A = at(46.5); const tod = 0.5, turn = sm(f, A(52.6), A(53.3)), pulse = Math.max(0, Math.sin((f - A(47.2)) * 0.12)) * (f > A(47.2) && f < A(50.5) ? 1 : 0);
  return <AbsoluteFill><S8 p="d12" bg={ROOM12} bgDepth={1} focus={0.3} vignette={0.42} drift={0.05} keys={[{ f: 0, x: 40, y: 1290, zoom: 2.0 }, { f: 214, x: 30, y: 1300, zoom: 2.12, ease: 'linear' }]}
    bgExtra={<g><Daylight tod={tod} curtain={0.08} /><Mess level={1.7} glass={0.2} /></g>}
    mg={<g><InBed f={f} expr={turn > 0.5 ? 'downcast' : 'hurt'} look={turn > 0.5 ? [-4, 10] : [2, -16]} blink={Math.max(turn * 0.9, blinkOrganic(f, 3, 0.7))} phone={0} tilt={lerp(68, 84, turn)} />
      <g transform="translate(190,1290) rotate(-8)"><rect x={-40} y={-74} width={80} height={148} rx={12} fill="#16181c" stroke={INK7} strokeWidth={4} /><ellipse cx={0} cy={80} rx={90} ry={20} fill="#cfe4f4" opacity={0.25 * pulse} /></g></g>} />
    <DayGrade tod={tod} curtain={0.08} /></AbsoluteFill>;
};
// D13 · 53.40 — silence. CENITAL: the bed from above; he lies on his back; window light crosses the bed and leaves
export const D13: React.FC = () => {
  const f = useCurrentFrame(); const k = f / 120;
  return <AbsoluteFill><S8 p="d13" bg={BEDTOP} bgDepth={1} focus={1} vignette={0.42} drift={0.04} keys={[{ f: 0, x: 540, y: 960, zoom: 1.02 }, { f: 120, x: 540, y: 960, zoom: 1.08, ease: 'linear' }]}
    mg={<g>
      <StandingPerson id="el" x={540} y={1440} s={0.86} L={EL.L} O={EL.O} light={[0.4, -0.8]} expr="neutral" look={[0, 0]} blink={f > 70 && f < 76 ? 1 : 0} st={{ body: EL.body, handL: [-150, -420], handR: [150, -430], gestL: 'open', gestR: 'relax' }} f={f} seed={3} />
      <path d="M180,800 C380,770 700,780 900,800 L912,1736 C700,1760 380,1760 168,1736 Z" fill="#6a7a9a" stroke={INK7} strokeWidth={5} />
      <path d="M180,800 C380,770 700,780 900,800" stroke="#e8e6ec" strokeWidth={22} fill="none" />{[300, 460, 620, 780].map((x) => <path key={x} d={`M${x},830 q20,440 -10,880`} stroke="#4a5a7a" strokeWidth={6} fill="none" opacity={0.5} />)}
      <TopHand x={760} y={1000} rot={20} s={0.9} pose="relax" /><g transform="translate(700,1120) rotate(10)"><rect x={-40} y={-74} width={80} height={148} rx={12} fill="#16181c" stroke={INK7} strokeWidth={4} /></g>
    </g>} overlay={<svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}><TopLight k={k} o={Math.sin(k * Math.PI) * 0.6} /></svg>} />
    <Wash c="#3a4a6a" o={0.22} /></AbsoluteFill>;
};
// D14 · 57.10 — "La noche anterior imaginaste todo lo que harías hoy,": last night — desk lamp, he writes the plan, almost eager
export const D14: React.FC = () => {
  const f = useCurrentFrame(); const A = at(57.1); const write = Math.min(4, Math.max(0, (f - 10) / 26)), pen = Math.sin(f * 1.1) * 6;
  return <AbsoluteFill><S8 p="d14" bg={ROOM12} bgDepth={1} focus={0.6} vignette={0.4} keys={[{ f: 0, x: 700, y: 1180, zoom: 1.5 }, { f: 132, x: 720, y: 1180, zoom: 1.6, ease: 'linear' }]}
    bgExtra={<g><Daylight tod={0.94} curtain={0.6} /><RoomClock hour={23.2} /><Mess level={0.4} chair={false} /><Lamps bed={0} desk={1} /></g>}
    mg={<g><DeskChair x={520} s={0.86} />
      <SeatedPerson id="el" x={520} y={1560} s={0.86} L={EL.L} O={EL.O} light={[0.9, -0.5]} expr="resolve" headFlip look={[8, 16]} blink={blinkOrganic(f, 3)}
        pose={seatPose({ wrL: [110, -450], wrR: [150 + pen, -444], gestL: 'open', gestR: 'point', fwd: 0.6, lean: 0.3, headTilt: 12, breath: breathe(f, 3) })} />
      <g transform="translate(820,1196) scale(0.5,0.16)"><ListPaper items={['cortinas', 'responder', 'gimnasio', 'llamar']} write={write} /></g></g>}
    overlay={<Wash c="#8a7aa0" o={0.12} />} />
    <DayGrade tod={0.94} curtain={0.6} /></AbsoluteFill>;
};
// D15 · 61.30 — THE DAY THAT DISAPPEARS: one frame, morning → night in 6.6 s; light sweeps floor and wall, the clock spins; his body
// jumps between postures (bed, edge, phone, bed) while the light flows continuously
export const D15: React.FC = () => {
  const f = useCurrentFrame(); const k = Math.min(1, f / 196), tod = lerp(0.32, 0.93, k), step = Math.floor(k * 6.99);
  const poses = [0, 1, 2, 1, 0, 3, 3][step];
  const body = poses === 0 ? <InBed f={f} expr="calmConcern" phone={1} />
    : poses === 1 ? <SeatedPerson id="el" x={340} y={seatY(BED.top, 0.84)} s={0.84} L={EL.L} O={EL.O} light={[-0.6, -0.6]} expr="downcast" look={[4, 14]} blink={0} pose={seatPose({ wrL: [-80, -400], wrR: [70, -396], fwd: 0.6, slump: 0.5, headTilt: 10 })} />
    : poses === 2 ? <SeatedPerson id="el" x={300} y={seatY(BED.top, 0.84)} s={0.84} L={EL.L} O={EL.O} light={[-0.6, -0.6]} expr="neutral" look={[2, 16]} blink={0} pose={seatPose({ wrL: [-20, -520], wrR: [50, -516], gestL: 'hold', gestR: 'point', fwd: 0.5, headTilt: 14 })} front={<g transform="translate(16,-520)"><rect x={-34} y={-62} width={68} height={124} rx={10} fill="#16181c" stroke={INK7} strokeWidth={4} /><rect x={-28} y={-54} width={56} height={108} rx={4} fill="#cfe4f4" /></g>} />
    : <InBed f={f} expr="downcast" phone={0} tilt={76} />;
  return <AbsoluteFill><S8 p="d15" bg={ROOM12} bgDepth={1} focus={1} vignette={0.36} drift={0.02} keys={[{ f: 0, x: 560, y: 1200, zoom: 0.96 }, { f: 200, x: 560, y: 1200, zoom: 0.98, ease: 'linear' }]}
    bgExtra={<g><Daylight tod={tod} curtain={0.45} /><RoomClock hour={lerp(8, 22.3, k)} /><Mess level={lerp(1.8, 2.6, k)} glass={0} /><Lamps bed={sm(tod, 0.84, 0.88)} desk={0} /></g>}
    mg={body} />
    <DayGrade tod={tod} curtain={0.45} /></AbsoluteFill>;
};
// D16 · 67.90 — "Y entonces te sientes culpable por no haber hecho nada, aunque… no has descansado.": night; the list, nothing ticked; he rubs his eyes
export const D16: React.FC = () => {
  const f = useCurrentFrame(); const A = at(67.9); const rub = sm(f, A(71.3), A(71.8)) * (1 - sm(f, A(72.9), A(73.4))), down = sm(f, A(68.9), A(69.5));
  return <AbsoluteFill><S8 p="d16" bg={ROOM12} bgDepth={1} focus={0.5} vignette={0.44} keys={[{ f: 0, x: 680, y: 1150, zoom: 1.7 }, { f: 166, x: 690, y: 1160, zoom: 1.82, ease: 'linear' }]}
    bgExtra={<g><Daylight tod={0.96} curtain={0.45} /><RoomClock hour={23.6} /><Mess level={2.6} chair={false} list={0} /><Lamps bed={0} desk={0.8} /></g>}
    mg={<g><DeskChair x={520} s={0.86} />
      <SeatedPerson id="el" x={520} y={1560} s={0.86} L={EL.L} O={EL.O} light={[0.9, -0.5]} expr={down > 0.5 ? 'hurt' : 'calmConcern'} headFlip look={[8, 16]} blink={rub > 0.3 ? 1 : blinkOrganic(f, 3, 0.6)}
        pose={seatPose({ wrL: [lerp(110, 60, rub), lerp(-450, -880, rub)], wrR: addP([150, -440], sway(f, 3, 3)), gestL: rub > 0.3 ? 'relax' : 'open', gestR: 'relax', fwd: 0.5 + down * 0.3, lean: 0.3, slump: down * 0.4, headTilt: 12 + rub * 6, breath: breathe(f, 3, 0.7, 1.4) })} />
      <g transform="translate(820,1196) scale(0.5,0.16)"><ListPaper items={['cortinas', 'responder', 'gimnasio', 'llamar']} write={4} /></g></g>} />
    <DayGrade tod={0.96} curtain={0.45} /></AbsoluteFill>;
};
// D17 · 73.40 — silence: 03:10, eyes open in the dark; a car's light crosses the ceiling
export const D17: React.FC = () => {
  const f = useCurrentFrame(); const sweep = (f % 120) / 120;
  return <AbsoluteFill><S8 p="d17" bg={ROOM12} bgDepth={1} focus={0.6} vignette={0.5} keys={[{ f: 0, x: 160, y: 1240, zoom: 1.6 }, { f: 124, x: 170, y: 1240, zoom: 1.66, ease: 'linear' }]}
    bgExtra={<g><Daylight tod={0.12} curtain={0.2} rain f={f} /><RoomClock hour={3.17} /><Mess level={2.6} glass={0} /><polygon points={`${-400 + sweep * 1600},300 ${-300 + sweep * 1600},300 ${-100 + sweep * 1600},900 ${-200 + sweep * 1600},900`} fill="#cfd8f0" opacity={0.18 * Math.sin(sweep * Math.PI)} style={{ mixBlendMode: 'screen' }} /></g>}
    mg={<InBed f={f} expr="worried" look={[4, -16]} blink={f > 60 && f < 66 ? 1 : 0} phone={0} tilt={62} />} />
    <DayGrade tod={0.12} curtain={0.2} /></AbsoluteFill>;
};
