// Ep12 — part B (77–137 s): rumination feeds isolation (the loop at night), the circle back to the opening frame (one more
// dawn, more messages), the turn (a bar of sun), sitting up, the small planned list (behavioural activation), the pause before
// the first step, the curtains, the shower and the wiped mirror, the reply, the jacket, water, the call, and the door.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { INK7 } from '../../v7/GeometryV7';
import { SeatedPerson } from '../../v7/RigV7';
import { StandingPerson, walkPhase } from '../../v7/RigV7Motion';
import { lerp, sm } from '../../v9/KitV9';
import { addP, blinkOrganic, breathe, gaze, seatPose, seatY, sway } from '../../v11/ActingV11';
import { ELIAN } from '../../v12/CastV12';
import { Blanket, LyingPerson, PhoneHand } from '../../v12/BedV12';
import { BATH12, BED, Daylight, DayGrade, DoorOpen, Lamps, Mess, MirrorFog, RGlow, ROOM12, RoomClock, SinkFG } from '../../v12/RoomV12';
import { at, BlanketCape, ChatScreen, DeskChair, ListPaper, Loop, Plaque, S8, TopHand, Wash } from './Kit12';

const EL = ELIAN;
const PLAN = ['abrir cortinas', 'agua', 'ducha', 'responder', 'caminar 10′'];
const Bed: React.FC<{ f: number; expr?: Parameters<typeof LyingPerson>[0]['expr']; look?: [number, number]; blink?: number; phone?: number; screen?: React.ReactNode; tilt?: number }> = ({ f, expr = 'calmConcern', look = [10, -6], blink, phone = 1, screen, tilt = 68 }) => (
  <g>
    <LyingPerson id="el" hx={400} hy={1400} s={0.8} L={EL.L} O={EL.O} body={EL.body} expr={expr} look={look} blink={blink ?? blinkOrganic(f, 3, 0.5)} headTilt={tilt} f={f} seed={3} />
    <Blanket x0={60} x1={760} top={1310} s={0.8} breath={breathe(f, 3, 0.7, 1.2)} knees={0.5} />
    {phone > 0 ? <><PhoneHand x={40} y={1190} s={0.8} L={EL.L} O={EL.O} rot={-24} glow={phone}>{screen}</PhoneHand><RGlow id="bph" x={-60} y={1260} rx={300} ry={220} c="#cfe4f4" o={0.42 * phone} /></> : null}
  </g>
);
const Badge: React.FC<{ n: number }> = ({ n }) => n > 0 ? <g><circle cx={26} cy={-58} r={13} fill="#d84a3a" /><text x={26} y={-53} fontSize={13} fontWeight={800} fontFamily="Arial" textAnchor="middle" fill="#fff">{n > 9 ? '9+' : n}</text></g> : null;

// D18 · 77.30 — "La rumiación puede alimentar el bajo estado de ánimo y el aislamiento.": the loop at night, lamp-lit, more of him
export const D18: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill><S8 p="d18" bg={ROOM12} bgDepth={1} focus={0.7} vignette={0.46} keys={[{ f: 0, x: 500, y: 1450, zoom: 1.08, rot: 2 }, { f: 117, x: 480, y: 1460, zoom: 1.0, rot: -2, ease: 'inOutQuad' }]}
    bgExtra={<g><Daylight tod={0.97} curtain={0.1} rain f={f} /><RoomClock hour={23.4} /><Mess level={2.8} glass={0} /><Lamps bed={1} desk={0} />
      <ellipse cx={520} cy={1960} rx={470} ry={110} fill="none" stroke="#1a1a28" strokeWidth={40} opacity={0.34} /></g>}
    mg={<g><Loop f={f + 20} n={4} part="back" o={0.32} speed={0.016} />
      <SeatedPerson id="el" x={360} y={seatY(BED.top, 0.84)} s={0.84} L={EL.L} O={EL.O} light={[-0.9, -0.3]} expr="downcast" look={[6, 14]} blink={blinkOrganic(f, 3, 0.8)}
        pose={seatPose({ wrL: [-120, -300], wrR: [110, -306], gestL: 'fist', gestR: 'fist', fwd: 0.8, slump: 0.8, headTilt: 14, breath: breathe(f, 3, 0.6, 1.3) })} />
      <Loop f={f + 20} n={4} part="front" o={0.32} speed={0.016} /></g>} />
    <DayGrade tod={0.97} curtain={0.1} /><Wash c="#6a5a8a" o={0.18} /></AbsoluteFill>;
};
// D19 · 81.00 — "Y cuanto más te aíslas… ese círculo de pensamientos.": the circle — we pull out from the opening frame, the night
// rolls into one more dawn, and we return to EXACTLY the first frame: same bed, same phone; more messages, more mess, curtains shut
export const D19: React.FC = () => {
  const f = useCurrentFrame(); const A = at(81.0); const k = Math.min(1, f / 320), tod = lerp(0.96, 1.27, k) % 1, drop = sm(f, A(88.4), A(89.2));
  const n = Math.min(14, 3 + Math.floor(f / 18));
  return <AbsoluteFill><S8 p="d19" bg={ROOM12} bgDepth={1} focus={0.5} vignette={0.44} keys={[{ f: 0, x: 0, y: 1260, zoom: 2.3, rot: 0 }, { f: A(84.4), x: 360, y: 1260, zoom: 1.08, rot: -4, ease: 'inOutCubic' }, { f: A(87.6), x: 0, y: 1260, zoom: 2.3, rot: 0, ease: 'inOutCubic' }, { f: 330, x: 0, y: 1262, zoom: 2.36, ease: 'linear' }]}
    bgExtra={<g><Daylight tod={tod} curtain={0.04} rain={k < 0.6} f={f} /><RoomClock hour={lerp(23.5, 30.6, k) % 24} /><Mess level={3} glass={0} /><Lamps bed={1 - sm(k, 0.4, 0.6)} desk={0} /></g>}
    mg={<Bed f={f} expr={drop > 0.5 ? 'downcast' : 'calmConcern'} look={drop > 0.5 ? [4, 6] : [10, -4]} phone={1 - drop * 0.8} blink={drop > 0.6 ? 0.8 : blinkOrganic(f, 3, 0.6)} screen={<Badge n={n} />} />} />
    <DayGrade tod={tod} curtain={0.04} /></AbsoluteFill>;
};
// D20 · 91.80 — "Pero hay algo interesante.": a bar of sun slips through the curtains onto his face; he squints, turns to it
export const D20: React.FC = () => {
  const f = useCurrentFrame(); const bar = sm(f, 6, 12), turn = sm(f, 18, 30);
  return <AbsoluteFill><S8 p="d20" bg={ROOM12} bgDepth={1} focus={0.3} vignette={0.4} drift={0.05} keys={[{ f: 0, x: 0, y: 1262, zoom: 2.36 }, { f: 63, x: -10, y: 1250, zoom: 2.5, ease: 'outCubic' }]}
    bgExtra={<g><Daylight tod={0.34} curtain={0.1} warm={0.6} /><Mess level={3} glass={0} /></g>}
    mg={<g><Bed f={f} expr={turn > 0.5 ? 'listen' : 'calmConcern'} look={turn > 0.5 ? [-14, -10] : [10, -4]} blink={bar > 0.4 && bar < 0.9 ? 0.7 : 0.25 * turn} phone={1 - turn * 0.6} tilt={lerp(68, 60, turn)} />
      <polygon points="-180,1150 -120,1150 60,1700 0,1700" fill="#ffe0a0" opacity={0.55 * bar} style={{ mixBlendMode: 'screen' }} /></g>} />
    <DayGrade tod={0.34} curtain={0.1} warm={0.4 * bar} /></AbsoluteFill>;
};
// D21 · 93.90 — "No siempre necesitas sentirte motivado para empezar a hacer algo.": sitting up on the edge, blanket round the shoulders;
// a breath; feet on the floor; he lets the blanket fall — no motivation on his face, just a start
export const D21: React.FC = () => {
  const f = useCurrentFrame(); const A = at(93.9); const off = sm(f, A(96.4), A(97.4)), push = sm(f, A(97.3), A(98.0));
  return <AbsoluteFill><S8 p="d21" bg={ROOM12} bgDepth={1} focus={0.7} vignette={0.32} keys={[{ f: 0, x: 380, y: 1260, zoom: 1.4 }, { f: 129, x: 390, y: 1250, zoom: 1.34, ease: 'linear' }]}
    bgExtra={<g><Daylight tod={0.35} curtain={0.1} warm={0.5} /><RoomClock hour={8.4} /><Mess level={3} glass={0} /></g>}
    mg={<g><SeatedPerson id="el" x={380} y={seatY(BED.top, 0.84)} s={0.84} L={EL.L} O={EL.O} light={[-0.9, -0.3]} expr="neutral" look={[-10, 4]} blink={blinkOrganic(f, 3, 0.4)}
      pose={seatPose({ wrL: [lerp(-60, -110, push), lerp(-420, -300, push)], wrR: [lerp(50, 110, push), lerp(-420, -306, push)], gestL: push > 0.4 ? 'open' : 'hold', gestR: push > 0.4 ? 'open' : 'hold', fwd: lerp(0.4, 0.7, push), slump: lerp(0.5, 0.2, off), headTilt: -4, shrug: f > A(95.3) && f < A(96.2) ? 10 : 0, breath: breathe(f, 3, 0.8, 1.6) })} />
      <BlanketCape x={380} y={seatY(BED.top, 0.84)} s={0.84} off={off} /></g>} />
    <DayGrade tod={0.35} curtain={0.1} warm={0.3} /></AbsoluteFill>;
};
// D22 · 98.00 — "Existe un enfoque psicológico llamado activación conductual… pequeños pasos planificados.": a short plan, not a resolution
export const D22: React.FC = () => {
  const f = useCurrentFrame(); const A = at(98.0); const write = Math.min(5, Math.max(0, (f - A(102.0)) / 18)), pen = write < 5 && f > A(102.0) ? Math.sin(f * 1.2) * 6 : 0;
  return <AbsoluteFill><S8 p="d22" bg={ROOM12} bgDepth={1} focus={0.6} vignette={0.32} keys={[{ f: 0, x: 660, y: 1170, zoom: 1.5 }, { f: A(102.6), x: 700, y: 1180, zoom: 1.6, ease: 'linear' }, { f: 186, x: 800, y: 1200, zoom: 2.4, ease: 'inOutCubic' }]}
    bgExtra={<g><Daylight tod={0.36} curtain={0.15} warm={0.5} /><RoomClock hour={8.7} /><Mess level={2.6} chair={false} list={0} glass={0} /></g>}
    mg={<g><DeskChair x={520} s={0.86} />
      <SeatedPerson id="el" x={520} y={1560} s={0.86} L={EL.L} O={EL.O} light={[-0.9, -0.4]} expr="calmConcern" headFlip look={[8, 16]} blink={blinkOrganic(f, 3)}
        pose={seatPose({ wrL: addP([100, -450], sway(f, 3, 4)), wrR: [160 + pen, -444], gestL: 'open', gestR: 'point', fwd: 0.6, lean: 0.3, headTilt: 12, breath: breathe(f, 3) })} />
      <g transform="translate(820,1196) scale(0.5,0.16)"><ListPaper items={PLAN} write={write} /></g></g>}
    overlay={<Plaque title="Activación conductual" subtitle="Actividades significativas en pequeños pasos planificados" at={A(99.9)} />} />
    <DayGrade tod={0.36} curtain={0.15} warm={0.3} /></AbsoluteFill>;
};
// D23 · 104.00 — the pause before the first step: he walks to the window with the list, stops, breathes in, reaches for the curtain
export const D23: React.FC = () => {
  const f = useCurrentFrame(); const A = at(104.0); const d = Math.min(1, Math.max(0, (f - A(104.3)) / 60)) * 300, breath = sm(f, A(107.4), A(108.4)) * (1 - sm(f, A(108.6), A(109.4))), reach = sm(f, A(109.4), A(110.2));
  return <AbsoluteFill><S8 p="d23" bg={ROOM12} bgDepth={1} focus={0.7} vignette={0.36} keys={[{ f: 0, x: 560, y: 1180, zoom: 1.12 }, { f: 192, x: 430, y: 1160, zoom: 1.24, ease: 'inOutQuad' }]}
    bgExtra={<g><Daylight tod={0.37} curtain={0.15} warm={0.5} /><RoomClock hour={8.8} /><Mess level={2.6} list={0} glass={0} /></g>}
    mg={<StandingPerson id="el" x={700 - d} y={1880} s={0.92} L={EL.L} O={EL.O} light={[-0.9, -0.3]} expr={breath > 0.3 ? 'resolve' : 'calmConcern'} look={reach > 0.3 ? [-14, -6] : [-6, 12]} blink={breath > 0.5 ? 0.8 : blinkOrganic(f, 3)}
      st={d < 300 && f < A(106.4) ? { body: EL.body, walk: walkPhase(d / 0.92, 60), facing: -1, stride: 60, handR: [80, -520], gestR: 'hold' } : { body: EL.body, handR: [lerp(80, 40, reach), lerp(-560, -480, reach)], gestR: 'hold', handL: [lerp(-90, -230, reach), lerp(-420, -740, reach)], gestL: reach > 0.4 ? 'hold' : 'relax', shrug: breath * 14, chest: -2, headTilt: lerp(10, -4, breath) }} f={f} seed={3}
      hold={<g transform="translate(0,-10) rotate(-8) scale(0.36)"><ListPaper items={PLAN} write={5} /></g>} />} />
    <DayGrade tod={0.37} curtain={0.15} warm={0.3} /></AbsoluteFill>;
};
// D24 · 110.20 — "Abre las cortinas.": the light floods in; he squints, lifts a hand, then lets the light stay
export const D24: React.FC = () => {
  const f = useCurrentFrame(); const A = at(110.2); const c = sm(f, A(110.3), A(111.1)), shade = sm(f, A(110.6), A(110.9)) * (1 - sm(f, A(111.4), A(111.9)));
  return <AbsoluteFill><S8 p="d24" bg={ROOM12} bgDepth={1} focus={0.8} vignette={lerp(0.34, 0.18, c)} keys={[{ f: 0, x: 430, y: 1160, zoom: 1.24 }, { f: 60, x: 420, y: 1150, zoom: 1.14, ease: 'outCubic' }]}
    bgExtra={<g><Daylight tod={0.37} curtain={lerp(0.15, 0.95, c)} warm={1} /><RoomClock hour={8.9} /><Mess level={2.6} list={0} glass={0} /></g>}
    mg={<g><StandingPerson id="el" x={600} y={1880} s={0.92} L={EL.L} O={EL.O} light={[-0.95, -0.3]} expr="moved" look={[-14, -6]} blink={lerp(0.2, 0.5, c) * (1 - shade * 0.3)}
      st={{ body: EL.body, handL: [lerp(-230, -330, c), lerp(-740, -760, c)], gestL: 'hold', handR: shade > 0.2 ? [lerp(40, -20, shade), lerp(-480, -900, shade)] : [40, -480], gestR: shade > 0.2 ? 'open' : 'hold', chest: -4, headTilt: -6, lean: -2 * c }} f={f} seed={3} />
      <RGlow id="d24w" x={480} y={1260} rx={560} ry={760} c="#ffd8a0" o={0.34 * c} /></g>} />
    <DayGrade tod={0.37} curtain={lerp(0.15, 0.95, c)} warm={c} /></AbsoluteFill>;
};
// D25 · 112.00 — "Date una ducha.": steam on the mirror; his hand wipes a clear band; his own face, a little more awake
export const D25: React.FC = () => {
  const f = useCurrentFrame(); const A = at(112.0); const wipe = sm(f, A(112.3), A(112.9));
  return <AbsoluteFill><S8 p="d25" bg={BATH12} focus={0.4} vignette={0.26} keys={[{ f: 0, x: 540, y: 1180, zoom: 1.4 }, { f: 60, x: 540, y: 1170, zoom: 1.46, ease: 'linear' }]}
    mg={<g><StandingPerson id="el" x={540} y={2260} s={1.06} L={EL.L} O={EL.O} light={[0.6, -0.8]} expr="listen" look={[0, -2]} blink={blinkOrganic(f, 3)} wet
      st={{ body: EL.body, handL: [lerp(-60, 180, wipe), lerp(-900, -880, wipe)], gestL: 'open', handR: [120, -420], gestR: 'relax', headTilt: 2 }} f={f} seed={3} />
      <path d="M400,1330 C450,1390 630,1390 680,1330 C700,1340 690,1370 670,1380 L660,1560 L610,1560 L620,1400 C580,1420 500,1420 470,1400 L480,1560 L430,1560 L420,1380 C394,1370 386,1342 400,1330 Z" fill="#e8a878" stroke={INK7} strokeWidth={4} /><path d="M430,1530 L480,1530 M612,1530 L660,1530" stroke="#c88858" strokeWidth={6} /></g>}
    fg={<SinkFG y={1720} water={0.6} f={f} />} fgDepth={1.08} />
    <MirrorFog o={0.7} wipe={wipe} /><Wash c="#ffb070" o={0.05} /></AbsoluteFill>;
};
// D26 · 113.80 — "Responde ese mensaje pendiente.": the same insert as before — this time he answers and sends
export const D26: React.FC = () => {
  const f = useCurrentFrame(); const A = at(113.8);
  return <AbsoluteFill><S8 p="d26" bg={ROOM12} bgDepth={1} focus={0.1} vignette={0.3} keys={[{ f: 0, x: 120, y: 1200, zoom: 1.6 }, { f: 84, x: 130, y: 1196, zoom: 1.66, ease: 'linear' }]}
    bgExtra={<g><Daylight tod={0.4} curtain={0.95} warm={0.8} /><Mess level={2.2} /></g>}
    mg={<g><rect x={-400} y={800} width={1100} height={1300} fill="#c8a880" opacity={0.35} />
      <PhoneHand x={140} y={1140} s={2.6} L={EL.L} O={EL.O} rot={-6} glow={1}><ChatScreen f={f} mode="reply" t0={A(113.9)} /></PhoneHand>
      <g transform={`translate(${200 + (f < A(115.4) ? Math.sin(f * 1.1) * 8 : 0)},1300)`}><TopHand x={0} y={0} rot={-30} s={1.4} pose="relax" /></g></g>} />
    <DayGrade tod={0.4} curtain={0.95} warm={0.6} /></AbsoluteFill>;
};
// D27 · 116.40 — "Sal a caminar unos minutos.": by the door; he takes the jacket off the hook and puts it on
export const D27: React.FC = () => {
  const f = useCurrentFrame(); const A = at(116.4); const take = sm(f, A(116.5), A(117.0)), on = sm(f, A(117.3), A(118.4));
  return <AbsoluteFill><S8 p="d27" bg={ROOM12} bgDepth={1} focus={0.7} vignette={0.24} keys={[{ f: 0, x: 1000, y: 1150, zoom: 1.4 }, { f: 78, x: 1010, y: 1140, zoom: 1.46, ease: 'linear' }]}
    bgExtra={<g><Daylight tod={0.42} curtain={0.95} warm={0.8} /><Mess level={2} /><rect x={1028} y={760} width={110} height={310} fill="#c8c0b4" opacity={take} /></g>}
    mg={<StandingPerson id="el" x={960} y={1860} s={0.92} L={EL.L} O={on > 0.6 ? { ...EL.O, top: '#4a5a4a', topShade: '#2e3a2e', topLight: '#6a7a68', hood: undefined } : EL.O} light={[-0.9, -0.3]} expr="neutral" headFlip look={[10, 4]} blink={blinkOrganic(f, 3)}
      st={{ body: EL.body, handR: on > 0.1 ? [lerp(160, 120, on), lerp(-760, -560, on)] : [lerp(110, 140, take), lerp(-520, -930, take)], gestR: 'hold', handL: on > 0.2 && on < 0.9 ? [lerp(-60, 60, on), -640] : [-100, -440], gestL: 'relax', chest: on * 6, shrug: on > 0.3 && on < 0.8 ? 12 : 0, headTilt: 6 }} f={f} seed={3}
      hold={take > 0.3 && on < 0.6 ? <g transform="translate(0,0)"><path d="M-50,0 C-60,110 -50,260 -40,300 L50,300 C60,260 60,110 50,0 Z" fill="#4a5a4a" stroke={INK7} strokeWidth={4} /></g> : undefined} />} />
    <DayGrade tod={0.42} curtain={0.95} warm={0.6} /></AbsoluteFill>;
};
// D28 · 118.80 — "No necesitas recuperar toda tu vida en una sola mañana.": the room, honest — the clothes still on the chair; he drinks water
export const D28: React.FC = () => {
  const f = useCurrentFrame(); const A = at(118.8); const sip = sm(f, A(119.4), A(120.0)) * (1 - sm(f, A(121.0), A(121.6)));
  return <AbsoluteFill><S8 p="d28" bg={ROOM12} bgDepth={1} focus={0.9} vignette={0.22} keys={[{ f: 0, x: 560, y: 1200, zoom: 0.98 }, { f: 114, x: 540, y: 1190, zoom: 1.02, ease: 'linear' }]}
    bgExtra={<g><Daylight tod={0.46} curtain={0.95} warm={0.7} /><RoomClock hour={11.1} /><Mess level={1.3} list={3} glass={1} /></g>}
    mg={<StandingPerson id="el" x={420} y={1860} s={0.9} L={EL.L} O={{ ...EL.O, top: '#4a5a4a', topShade: '#2e3a2e', topLight: '#6a7a68', hood: undefined }} light={[-0.9, -0.3]} expr={sip > 0.5 ? 'neutral' : 'listen'} look={[-8, sip > 0.5 ? -10 : 4]} blink={sip > 0.5 ? 0.6 : blinkOrganic(f, 3)}
      st={{ ...{ hipShift: Math.sin(f * 0.03) * 10 }, body: EL.body, handR: [lerp(120, 30, sip), lerp(-560, -940, sip)], gestR: 'hold', handL: [-100, -440], gestL: 'relax', headTilt: lerp(0, -14, sip) }} f={f} seed={3}
      hold={<g transform="translate(-6,-4) scale(1.7)"><path d="M-16,-50 L16,-50 L13,0 L-13,0 Z" fill="#dfeaf4" opacity={0.9} stroke={INK7} strokeWidth={2.5} /><rect x={-13} y={-34} width={26} height={33} fill="#9ac0e0" opacity={0.7} /></g>} />} />
    <DayGrade tod={0.46} curtain={0.95} warm={0.5} /></AbsoluteFill>;
};
// D29 · 122.40 — "Y si esta situación persiste… buscar ayuda profesional…": at the window, a phone call; he nods; he writes a time down
export const D29: React.FC = () => {
  const f = useCurrentFrame(); const A = at(122.4); const nod = f > A(126.6) && f < A(128.2) ? Math.sin((f - A(126.6)) * 0.35) * 5 : 0, note = sm(f, A(127.6), A(128.4));
  return <AbsoluteFill><S8 p="d29" bg={ROOM12} bgDepth={1} focus={0.6} vignette={0.26} keys={[{ f: 0, x: 440, y: 1120, zoom: 1.5 }, { f: 216, x: 460, y: 1120, zoom: 1.6, ease: 'linear' }]}
    bgExtra={<g><Daylight tod={0.5} curtain={0.95} warm={0.6} /><RoomClock hour={12.2} /><Mess level={1.3} list={3} /></g>}
    mg={<StandingPerson id="el" x={500} y={1880} s={0.94} L={EL.L} O={{ ...EL.O, top: '#4a5a4a', topShade: '#2e3a2e', topLight: '#6a7a68', hood: undefined }} light={[-0.9, -0.3]} expr="listen" look={gaze(f, 3, [-8, 4], 2)} talk={f > A(124.0) && f < A(126.0) ? Math.max(0, Math.sin(f * 0.5)) * 0.4 : 0} blink={blinkOrganic(f, 3)}
      st={{ body: EL.body, handR: [150, -980], gestR: 'hold', handL: note > 0.1 ? [lerp(-100, -60, note), lerp(-440, -560, note)] : addP([-100, -440], sway(f, 3, 4)), gestL: note > 0.1 ? 'point' : 'relax', headTilt: 6 + nod, chest: 2 }} f={f} seed={3}
      hold={<g transform="translate(-20,-60) rotate(-14)"><rect x={-26} y={-62} width={52} height={124} rx={10} fill="#16181c" stroke={INK7} strokeWidth={4} /><rect x={-20} y={-54} width={40} height={106} rx={4} fill="#3a4a6a" /></g>} />} />
    <DayGrade tod={0.5} curtain={0.95} warm={0.5} /></AbsoluteFill>;
};
// D30 · 129.50 — "Porque a veces el primer paso para volver a conectar con el mundo es simplemente abrir la puerta.": he walks to the door,
// a hand on the handle, a breath (the pause before "simplemente"), and the door opens slowly; outside light pours across the floor to the bed
export const D30: React.FC = () => {
  const f = useCurrentFrame(); const A = at(129.5); const d = Math.min(1, Math.max(0, (f - A(129.7)) / 84)) * 330, hand = sm(f, A(133.2), A(133.7)), breath = sm(f, A(134.0), A(134.6)) * (1 - sm(f, A(134.7), A(135.2))), open = sm(f, A(135.1), A(137.0));
  return <AbsoluteFill><S8 p="d30" bg={ROOM12} bgDepth={1} focus={0.8} vignette={lerp(0.3, 0.16, open)} keys={[{ f: 0, x: 760, y: 1200, zoom: 1.0 }, { f: A(133.6), x: 980, y: 1180, zoom: 1.16, ease: 'inOutQuad' }, { f: A(137.2), x: 1040, y: 1160, zoom: 1.24, ease: 'linear' }]}
    bgExtra={<g><Daylight tod={0.52} curtain={0.95} warm={0.6} /><RoomClock hour={12.6} /><Mess level={1.2} list={3} glass={1} /><DoorOpen open={open * 0.92} /></g>}
    mg={<StandingPerson id="el" x={760 + d} y={1760} s={0.9} L={EL.L} O={{ ...EL.O, top: '#4a5a4a', topShade: '#2e3a2e', topLight: '#6a7a68', hood: undefined }} light={open > 0.3 ? [0.95, -0.3] : [-0.9, -0.3]} expr={open > 0.4 ? 'moved' : 'resolve'} headFlip look={[12, open > 0.4 ? -4 : 2]} blink={open > 0.3 ? 0.35 : blinkOrganic(f, 3)}
      st={d < 330 ? { body: EL.body, walk: walkPhase(d / 0.9, 60), facing: 1, stride: 60 } : { body: EL.body, handR: [lerp(120, 170 + open * 40, hand), lerp(-460, -640, hand)], gestR: hand > 0.4 ? 'hold' : 'relax', handL: [-90, -440], gestL: 'relax', shrug: breath * 14, chest: 2 + open * 2, headTilt: lerp(8, 0, breath) }} f={f} seed={3} />} />
    <DayGrade tod={0.52} curtain={0.95} warm={0.4 + open * 0.6} /></AbsoluteFill>;
};
