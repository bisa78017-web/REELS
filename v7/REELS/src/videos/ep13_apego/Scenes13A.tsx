// Ep13 · ¿Por qué te alejas de las personas que más quieres? — part A (0–57 s): the unsent message, wanting her close and pulling
// away, "apego evitativo", the boy held at arm's length, the busy mother, learning to wipe his own tears, the man who "can do it
// alone", the conversation that gets too personal, the casual goodbye.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { INK7, P2 } from '../../v7/GeometryV7';
import { SeatedPerson } from '../../v7/RigV7';
import { StandingPerson, walkPhase } from '../../v7/RigV7Motion';
import { lerp, sm } from '../../v9/KitV9';
import { addP, blinkOrganic, breathe, gaze, seatPose, seatY, sway } from '../../v11/ActingV11';
import { BEDROOM, CAFE } from '../../v11/SetsV11';
import { KidQuilt, Drawing, Phone11 } from '../ep11_alerta/Kit11';
import { ELIAN, ELIAN_KID, ELIAN_KID_PJ, FATHER, MOTHER } from '../../v12/CastV12';
import { DayGrade, Daylight, DoorOpen, Mess, ROOM12 } from '../../v12/RoomV12';
import { HOME_DUSK, KID_ROOM } from '../../v12/SetsV12';
import { LUCIA } from '../../v13/CastV13';
import { evasiveGaze, lookAt, toBody } from '../../v13/DuetV13';
import { Bench, TERRACE } from '../../v13/SetsV13';
import { at, Bear, Boxes, ChatDraft, kneesUpPose, Mug, PhoneHand, Plaque, RGlow, S8, TableFG, TopHand, Wash } from './Kit13';

const EL = ELIAN, LU = LUCIA, KD = ELIAN_KID, PJ = ELIAN_KID_PJ, FA = FATHER, MO = MOTHER;
const NIGHT = <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}><rect width={1080} height={1920} fill="#141c3a" opacity={0.22} style={{ mixBlendMode: 'multiply' }} /></svg>;
/** On the floor against the bed with the phone (EP13 signature pose). chars: draft length; screenOff 0..1. */
const FloorPhone: React.FC<{ f: number; chars: number; off?: number; expr?: Parameters<typeof SeatedPerson>[0]['expr']; look?: P2; lean?: number }> = ({ f, chars, off = 0, expr = 'hesitant', look = [8, 14], lean = 0 }) => (
  <g>
    <SeatedPerson id="el" x={460} y={1700} s={0.9} L={EL.L} O={EL.O} light={[0.3, -0.8]} expr={expr} headFlip look={look} blink={blinkOrganic(f, 3, 0.4)}
      pose={kneesUpPose({ wrL: [10, lerp(-470, -400, off)], wrR: [70, lerp(-476, -404, off)], gestL: 'hold', gestR: chars > 0 ? 'point' : 'hold', fwd: lerp(0.4, 0.1, off), headTilt: lerp(10, -4, off) + lean, breath: breathe(f, 3, 0.8, 1) })}
      front={<g transform={`translate(50,${lerp(-300, -230, off)}) rotate(-16) scale(1.6)`}><rect x={-40} y={-76} width={80} height={150} rx={12} fill="#16181c" stroke={INK7} strokeWidth={3} /><rect x={-35} y={-70} width={70} height={136} rx={6} fill="#dfeaf4" opacity={1 - off} />{off < 0.5 ? <ChatDraft f={f} chars={chars} /> : null}</g>} />
    <RGlow id="fpg" x={470} y={1060} rx={300} ry={300} c="#cfe4f8" o={0.55 * (1 - off)} />
  </g>
);

// E01 · 0.00 — HOOK: extreme close-up, his face lit by the screen; the light of scrolling messages slides over his eyes
export const E01: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill><S8 p="e01" bg={BEDROOM} bgDepth={1} focus={0.1} vignette={0.55} drift={0.04} keys={[{ f: 0, x: 474, y: 1128, zoom: 2.7 }, { f: 90, x: 474, y: 1132, zoom: 2.85, ease: 'linear' }]}
    mg={<g><FloorPhone f={f} chars={0} look={gaze(f, 3, [8, 14], 1.2)} expr="calmConcern" />
      {[0, 1].map((k) => { const y = 980 + ((f * 3 + k * 90) % 200); return <rect key={k} x={380} y={y} width={190} height={8} fill="#e8f4ff" opacity={0.18} style={{ mixBlendMode: 'screen' }} />; })}</g>} />{NIGHT}</AbsoluteFill>;
};
// E02 · 3.00 — "…has decidido no escribirle?": the chat — her last message, "Visto"; his thumb hovers and doesn't land
export const E02: React.FC = () => {
  const f = useCurrentFrame(); const hover = Math.sin(f * 0.12) * 10;
  return <AbsoluteFill><S8 p="e02" bg={BEDROOM} bgDepth={1} focus={0.05} vignette={0.5} keys={[{ f: 0, x: 140, y: 1170, zoom: 1.65 }, { f: 114, x: 140, y: 1160, zoom: 1.74, ease: 'linear' }]}
    mg={<g><rect x={-400} y={700} width={1100} height={1400} fill="#141c34" opacity={0.6} /><PhoneHand x={140} y={1140} s={2.6} L={EL.L} O={EL.O} rot={-6} glow={1}><ChatDraft f={f} chars={0} /></PhoneHand>
      <g transform={`translate(${210 + hover},1320)`}><TopHand x={0} y={0} rot={-34} s={1.4} pose="relax" /></g></g>} />{NIGHT}</AbsoluteFill>;
};
// E03 · 6.60 — "Abres su conversación, escribes un mensaje, lo borras": he types "Te echo de menos"… and deletes it letter by letter
export const E03: React.FC = () => {
  const f = useCurrentFrame(); const A = at(6.6); const type = Math.max(0, Math.min(16, (f - A(7.7)) / 3.4)), del = Math.max(0, (f - A(10.5)) / 1.6), chars = Math.max(0, type - del);
  return <AbsoluteFill><S8 p="e03" bg={BEDROOM} bgDepth={1} focus={0.25} vignette={0.5} keys={[{ f: 0, x: 470, y: 1330, zoom: 1.7 }, { f: 168, x: 470, y: 1336, zoom: 1.82, ease: 'linear' }]}
    mg={<FloorPhone f={f} chars={chars} expr={del > 3 ? 'hurt' : 'hesitant'} />} />{NIGHT}</AbsoluteFill>;
};
// E04 · 12.00 — "y finalmente apagas el teléfono, esperando que esa persona sea quien te busque.": the screen goes black; his head
// falls back against the mattress; we pull away into the dark room — the phone lies there, silent
export const E04: React.FC = () => {
  const f = useCurrentFrame(); const A = at(12.0); const off = sm(f, A(13.2), A(13.5)), back = sm(f, A(13.7), A(14.6));
  return <AbsoluteFill><S8 p="e04" bg={BEDROOM} bgDepth={1} focus={0.6} vignette={0.5} keys={[{ f: 0, x: 470, y: 1330, zoom: 1.82 }, { f: A(13.8), x: 470, y: 1330, zoom: 1.82 }, { f: 168, x: 440, y: 1200, zoom: 1.0, ease: 'inOutCubic' }]}
    mg={<FloorPhone f={f} chars={0} off={off} expr={back > 0.5 ? 'downcast' : 'calmConcern'} look={back > 0.5 ? [2, -10] : [8, 14]} lean={-back * 14} />} />{NIGHT}<Wash c="#0a1030" o={off * 0.2} /></AbsoluteFill>;
};
// E05 · 17.30 — "Lo extraño es que deseas tenerla cerca,": the rooftop, before: she laughs at the city; he looks at her when she isn't looking
export const E05: React.FC = () => {
  const f = useCurrentFrame(); const A = at(17.3); const ex = 380, cx = 700, es = 0.9, cs = 0.88, ey = seatY(1580, es), cy = seatY(1580, cs), k = Math.abs(Math.sin(f * 0.45));
  const caught = sm(f, A(19.3), A(19.6));
  return <S8 p="e05" bg={TERRACE} bgDepth={1} focus={0.5} vignette={0.24} keys={[{ f: 0, x: 540, y: 1180, zoom: 1.5 }, { f: 98, x: 560, y: 1170, zoom: 1.58, ease: 'linear' }]}
    mg={<g><Bench x={550} y={1760} part="back" />
      <SeatedPerson id="el" x={ex} y={ey} s={es} L={EL.L} O={EL.O} light={[0.5, -0.8]} expr={caught > 0.5 ? 'hesitant' : 'smile'} headFlip={caught < 0.5} look={caught > 0.5 ? [-12, 4] : lookAt(ex, ey - 770, cx, cy - 770)} blink={blinkOrganic(f, 3)}
        pose={seatPose({ wrL: [-60, -300], wrR: addP([90, -300], sway(f, 3, 4)), gestL: 'relax', gestR: 'relax', lean: 0.1, headTilt: lerp(6, -4, caught), breath: breathe(f, 3, 0.8) })} />
      <SeatedPerson id="lu" x={cx} y={cy} s={cs} L={LU.L} O={LU.O} light={[0.5, -0.8]} expr={caught > 0.5 ? 'smile' : 'laugh'} headFlip={caught < 0.5} look={caught > 0.5 ? lookAt(cx, cy - 770, ex, ey - 770) : [10, -6]} blink={blinkOrganic(f, 11)}
        pose={seatPose({ wrL: [-40, -320], wrR: [120, -560 - k * 20 * (1 - caught)], gestR: 'open', lean: 0.1, headTilt: -10 * (1 - caught) - k * 4 * (1 - caught), breath: breathe(f, 11, 2 - caught, 1.4) })} /></g>} />;
};
// E06 · 20.40 — "pero cuando se acerca demasiado, algo dentro de ti te pide que te alejes.": her hand arrives on his; his eyes leave;
// on "te alejes" his hand slides out from under hers, back to his own knee
export const E06: React.FC = () => {
  const f = useCurrentFrame(); const A = at(20.4); const ex = 380, cx = 700, es = 0.9, cs = 0.88, ey = seatY(1580, es), cy = seatY(1580, cs);
  const reach = sm(f, A(20.5), A(21.1)), avoid = sm(f, A(21.4), A(21.9)), pull = sm(f, A(22.7), A(23.3)), hurt = sm(f, A(23.2), A(23.8));
  const his: P2 = [lerp(130, 40, pull), lerp(-262, -300, pull)], hw: P2 = [ex + 130 * es, ey - 262 * es];
  return <S8 p="e06" bg={TERRACE} bgDepth={1} focus={0.5} vignette={0.3} keys={[{ f: 0, x: 540, y: 1360, zoom: 1.3 }, { f: 126, x: 520, y: 1380, zoom: 1.46, ease: 'inOutQuad' }]}
    mg={<g><Bench x={550} y={1760} part="back" />
      <SeatedPerson id="el" x={ex} y={ey} s={es} L={EL.L} O={EL.O} light={[0.5, -0.8]} expr={pull > 0.5 ? 'calmConcern' : 'hesitant'} headFlip={avoid < 0.5} look={evasiveGaze(f, 3, lookAt(ex, ey - 770, cx, cy - 770), [-14, 4], avoid)} blink={blinkOrganic(f, 3, 0.3)}
        pose={seatPose({ wrL: [-90, -300], wrR: his, gestL: 'fist', gestR: pull > 0.5 ? 'fist' : 'relax', lean: lerp(0, -0.45, avoid), headTilt: lerp(4, -10, avoid), shrug: avoid * 16, breath: breathe(f, 3, 1.3, 0.8) })} />
      <SeatedPerson id="lu" x={cx} y={cy} s={cs} L={LU.L} O={LU.O} light={[0.5, -0.8]} expr={hurt > 0.5 ? 'hurt' : 'moved'} look={hurt > 0.5 ? [-6, 14] : lookAt(cx, cy - 770, ex, ey - 770)} talk={reach > 0.5 && avoid < 0.5 ? Math.max(0, Math.sin(f * 0.5)) * 0.3 : 0} blink={blinkOrganic(f, 11)}
        pose={seatPose({ wrL: reach > 0 ? toBody(lerp(cx - 80, hw[0] + 14, reach), lerp(cy - 300, hw[1] - 8, reach), cx, cy, cs) : [-40, -320], wrR: [50, -420], gestL: 'open', gestR: 'relax', lean: lerp(-0.2, -0.8, reach) + hurt * 0.3, fwd: 0.35, headTilt: -12 + hurt * 8, breath: breathe(f, 11) })} /></g>} />;
};
// E07 · 24.50 — "…se conoce como apego evitativo.": wide; now there is a gap on the bench; the city fills it. Plaque. Push in on him.
export const E07: React.FC = () => {
  const f = useCurrentFrame(); const A = at(24.5); const push = sm(f, A(28.6), A(29.9));
  return <S8 p="e07" bg={TERRACE} bgDepth={1} focus={0.8} vignette={0.3} keys={[{ f: 0, x: 540, y: 1150, zoom: 0.98 }, { f: A(28.6), x: 530, y: 1160, zoom: 1.04, ease: 'linear' }, { f: A(29.9) + 6, x: 300, y: 1035, zoom: 2.4, ease: 'inOutCubic' }]}
    mg={<g><Bench x={550} y={1760} part="back" />
      <SeatedPerson id="el" x={300} y={seatY(1580, 0.9)} s={0.9} L={EL.L} O={EL.O} light={[0.5, -0.8]} expr="calmConcern" look={[-12, 2]} blink={blinkOrganic(f, 3, 0.4)} pose={seatPose({ wrL: [-60, -300], wrR: [40, -300], gestL: 'fist', gestR: 'fist', lean: -0.2, fwd: 0.3, headTilt: -6, shrug: 10, breath: breathe(f, 3) })} />
      <SeatedPerson id="lu" x={790} y={seatY(1580, 0.88)} s={0.88} L={LU.L} O={LU.O} light={[0.5, -0.8]} expr="downcast" look={[2, 14]} blink={blinkOrganic(f, 11, 0.5)} pose={seatPose({ wrL: [-20, -310], wrR: [30, -312], gestL: 'hold', gestR: 'relax', fwd: 0.4, headTilt: 10, breath: breathe(f, 11) })} /></g>}
    overlay={<Plaque title="Apego evitativo" subtitle="Un estilo de vinculación, no un diagnóstico" at={A(27.6)} />} />;
};
// E08 · 29.90 — "Imagina un niño que, cada vez que necesitaba consuelo, escuchaba que debía dejar de llorar,": his face dissolves into
// the boy's face (same framing); pull out: the boy runs to his father, who keeps him at arm's length ("ya, no llores")
export const E08: React.FC = () => {
  const f = useCurrentFrame(); const A = at(29.9); const x = sm(f, A(30.0), A(30.9)), reach = sm(f, A(32.2), A(32.8));
  const kx = 430, ky = 1720, ks = 0.7, fx = 790, fy = 1760, fs = 0.9;
  const hand = toBody(lerp(fx - 130, kx + 70, reach), lerp(fy - 420, ky - 520 * ks, reach), fx, fy, fs);
  const adult = <S8 p="e08a" bg={TERRACE} bgDepth={1} focus={0.4} vignette={0.4} keys={[{ f: 0, x: 300, y: 1035, zoom: 2.4 }, { f: 40, x: 300, y: 1035, zoom: 2.5, ease: 'linear' }]}
    mg={<SeatedPerson id="el" x={300} y={seatY(1580, 0.9)} s={0.9} L={EL.L} O={EL.O} light={[0.5, -0.8]} expr="calmConcern" look={[-12, 2]} blink={0} pose={seatPose({ wrL: [-60, -300], wrR: [40, -300], lean: -0.2, fwd: 0.3, headTilt: -6, shrug: 10 })} />} />;
  const kid = <S8 p="e08k" bg={HOME_DUSK} bgDepth={1} focus={0.6} vignette={0.36} keys={[{ f: 0, x: 420, y: 1185, zoom: 2.4 }, { f: A(30.9), x: 420, y: 1185, zoom: 2.4 }, { f: A(32.4), x: 640, y: 1260, zoom: 1.24, ease: 'inOutCubic' }, { f: 156, x: 630, y: 1265, zoom: 1.28, ease: 'linear' }]}
    mg={<g>
      <StandingPerson id="ki" x={kx} y={ky} s={ks} L={KD.L} O={KD.O} light={[0.6, -0.7]} expr="hurt" wet headFlip look={lookAt(kx, ky - 700, fx, fy - 1150)} blink={blinkOrganic(f, 52, 0.5)}
        st={{ body: KD.body, handR: [lerp(120, 240, reach), lerp(-520, -440, reach)], handL: [lerp(80, 200, reach), lerp(-500, -400, reach)], gestR: 'open', gestL: 'open', lean: 7 * reach, chest: 4, headTilt: -14, shrug: 8 + Math.sin(f * 0.7) * 3 }} f={f} seed={52} />
      <StandingPerson id="fa" x={fx} y={fy} s={fs} L={FA.L} O={FA.O} light={[0.6, -0.7]} expr="calmConcern" look={[-8, 14]} talk={f > A(33.5) && f < A(34.7) ? Math.max(0, Math.sin(f * 0.6)) * 0.4 : 0} blink={blinkOrganic(f, 61)}
        st={{ body: FA.body, handL: hand, gestL: 'open', handR: [120, -440], gestR: 'fist', chest: 6, lean: 3 * reach, headTilt: 10, shrug: 6 }} f={f} seed={61} /></g>} />;
  return <AbsoluteFill>{x < 1 ? adult : null}{x > 0 ? <AbsoluteFill style={{ opacity: x }}>{kid}</AbsoluteFill> : null}</AbsoluteFill>;
};
// E09 · 34.90 — "…cuando intentaba expresar lo que sentía, encontraba indiferencia…": he tells his mother something with his drawing;
// she is on the phone at the kitchen door — an "ajá" and a glance that doesn't land; the drawing lowers
export const E09: React.FC = () => {
  const f = useCurrentFrame(); const A = at(34.9); const talk = f > A(35.6) && f < A(37.6) ? Math.max(0, Math.sin(f * 0.6)) * 0.6 : 0, glance = sm(f, A(37.8), A(38.0)) * (1 - sm(f, A(38.5), A(38.7))), drop = sm(f, A(39.2), A(40.0));
  return <S8 p="e09" bg={HOME_DUSK} bgDepth={1} focus={0.6} vignette={0.34} keys={[{ f: 0, x: 1000, y: 1250, zoom: 1.3 }, { f: 168, x: 980, y: 1260, zoom: 1.38, ease: 'linear' }]}
    mg={<g>
      <StandingPerson id="mo" x={1240} y={1700} s={0.86} L={MO.L} O={MO.O} light={[0.7, -0.7]} expr={glance > 0.5 ? 'neutral' : 'calmConcern'} headFlip={glance < 0.5} look={glance > 0.5 ? [-8, 14] : [4, 16]} talk={f > A(37.8) && f < A(38.3) ? 0.3 : f < A(37.0) ? Math.max(0, Math.sin(f * 0.4)) * 0.4 : 0} blink={blinkOrganic(f, 51)}
        st={{ body: MO.body, handR: [90, -660], gestR: 'hold', handL: addP([-80, -520], sway(f, 51, 6)), gestL: 'relax', headTilt: 14, chest: 4 }} f={f} seed={51}
        hold={<g transform="translate(-10,-40) rotate(-12)"><rect x={-24} y={-56} width={48} height={112} rx={9} fill="#16181c" stroke={INK7} strokeWidth={3} /></g>} />
      <StandingPerson id="ki" x={880} y={1740} s={0.7} L={KD.L} O={KD.O} light={[0.7, -0.7]} expr={drop > 0.5 ? 'downcast' : 'worried'} headFlip look={drop > 0.5 ? [4, 14] : [12, -16]} talk={talk} blink={blinkOrganic(f, 52, drop)}
        st={{ body: KD.body, handR: [lerp(200, 110, drop), lerp(-600, -420, drop)], gestR: 'hold', handL: talk > 0.2 ? [lerp(-40, 120, talk), -560] : [-60, -420], gestL: talk > 0.2 ? 'open' : 'relax', headTilt: lerp(-12, 10, drop), shrug: drop * -6 }} f={f} seed={52}
        hold={<g transform={`translate(10,-10) rotate(${lerp(-10, 70, drop)})`}><Drawing /></g>} /></g>} />;
};
// E10 · 40.50 — "Con el tiempo pudo aprender que necesitar a alguien era arriesgado.": alone in bed, he wipes his tears with his sleeve,
// puts the bear away on the nightstand (face to the wall) and sits up straight — learning to need no one
export const E10: React.FC = () => {
  const f = useCurrentFrame(); const A = at(40.5); const wipe = sm(f, A(40.7), A(41.1)) * (1 - sm(f, A(41.7), A(42.0))), give = sm(f, A(42.2), A(42.9)), up = sm(f, A(43.2), A(43.9));
  const bx = lerp(380, 690, give), by = lerp(1240, 1200, give) - Math.sin(give * Math.PI) * 60;
  return <S8 p="e10" bg={KID_ROOM} bgDepth={1} focus={0.7} vignette={0.44} keys={[{ f: 0, x: 520, y: 1260, zoom: 1.4 }, { f: 132, x: 520, y: 1260, zoom: 1.44, ease: 'linear' }]}
    mg={<g>
      <SeatedPerson id="ki" x={380} y={1660} s={0.72} L={PJ.L} O={PJ.O} light={[0.9, -0.4]} expr={up > 0.5 ? 'neutral' : 'hurt'} wet={up < 0.5} headFlip={give > 0.2 && give < 0.95} look={give > 0.2 && give < 0.95 ? [14, 4] : up > 0.5 ? [-6, 0] : [2, 12]} blink={wipe > 0.4 ? 1 : blinkOrganic(f, 61, 0.6)}
        pose={seatPose({ wrL: wipe > 0.05 ? [lerp(-40, 30, wipe), lerp(-470, -840, wipe)] : [-40, -470], wrR: give > 0.05 && give < 1 ? [lerp(40, 230, Math.sin(give * Math.PI)), lerp(-470, -560, Math.sin(give * Math.PI))] : [40, -460], gestL: wipe > 0.3 ? 'fist' : 'hold', gestR: give > 0.2 && give < 0.9 ? 'hold' : 'relax', lean: lerp(-0.1, 0.1, up), fwd: lerp(0.3, -0.1, up), headTilt: lerp(10, -4, up), shrug: lerp(10, -4, up), breath: breathe(f, 61, lerp(1.8, 0.8, up), 1) })}
        front={give < 0.05 ? <g transform="translate(0,-420)"><Bear s={0.9} /></g> : undefined} />
      {give >= 0.05 ? <g transform={`translate(${bx},${by}) rotate(${give * 180}) scale(${lerp(0.65, 0.5, give)})`}><Bear s={1} /></g> : null}
      <KidQuilt /></g>} />;
};
// E11 · 44.90 — "Y ese niño creció.": match cut — the boy's composed face dissolves into the man's, same place in the frame
export const E11: React.FC = () => {
  const f = useCurrentFrame(); const x = sm(f, 14, 40);
  const kid = <S8 p="e11k" bg={KID_ROOM} bgDepth={1} focus={0.3} vignette={0.45} keys={[{ f: 0, x: 372, y: 1016, zoom: 2.4 }, { f: 80, x: 372, y: 1016, zoom: 2.5, ease: 'linear' }]}
    mg={<g><SeatedPerson id="ki" x={380} y={1660} s={0.72} L={PJ.L} O={PJ.O} light={[0.9, -0.4]} expr="neutral" look={[-6, 0]} blink={0} pose={seatPose({ wrL: [-40, -460], wrR: [40, -460], lean: 0.1, fwd: -0.1, headTilt: -4, shrug: -4 })} /><KidQuilt /></g>} />;
  const man = <S8 p="e11m" bg={BEDROOM} bgDepth={1} focus={0.3} vignette={0.45} keys={[{ f: 0, x: 290, y: 866, zoom: 2.4 }, { f: 80, x: 290, y: 870, zoom: 2.3, ease: 'linear' }]}
    mg={<SeatedPerson id="el" x={300} y={seatY(1390, 0.86)} s={0.86} L={EL.L} O={EL.O} light={[-0.9, -0.3]} expr="neutral" look={[-6, 0]} blink={blinkOrganic(f, 3)} pose={seatPose({ wrL: [-40, -420], wrR: [40, -420], fwd: 0.1, headTilt: -4, breath: breathe(f, 3) })} />} />;
  return <AbsoluteFill>{x < 1 ? kid : null}{x > 0 ? <AbsoluteFill style={{ opacity: x }}>{man}</AbsoluteFill> : null}{NIGHT}</AbsoluteFill>;
};
// E12 · 47.40 — "Ahora dice que puede resolverlo todo solo.": three boxes, one man; she offers a hand at the door; "no, puedo solo"
export const E12: React.FC = () => {
  const f = useCurrentFrame(); const A = at(47.4); const d = Math.min(1, f / 70) * 220, offer = sm(f, A(47.8), A(48.2)), refuse = sm(f, A(48.4), A(48.9)), wob = Math.sin(f * 0.4) * 3;
  return <AbsoluteFill><S8 p="e12" bg={ROOM12} bgDepth={1} focus={0.7} vignette={0.26} keys={[{ f: 0, x: 700, y: 1180, zoom: 1.06 }, { f: 90, x: 760, y: 1180, zoom: 1.1, ease: 'linear' }]}
    bgExtra={<g><Daylight tod={0.5} curtain={0.9} /><Mess level={0.6} /></g>}
    mg={<g>
      <StandingPerson id="lu" x={1150} y={1720} s={0.88} L={LU.L} O={LU.O} light={[-0.8, -0.5]} expr={refuse > 0.5 ? 'calmConcern' : 'smile'} look={lookAt(1150, 1000, 400 + d, 1000)} talk={offer > 0.3 && refuse < 0.3 ? Math.max(0, Math.sin(f * 0.6)) * 0.4 : 0} blink={blinkOrganic(f, 11)}
        st={{ body: LU.body, handL: [lerp(-80, -230, offer) + refuse * 120, lerp(-440, -600, offer) + refuse * 140], gestL: 'open', handR: [80, -430], gestR: 'relax', chest: -offer * 4 }} f={f} seed={11} />
      <StandingPerson id="el" x={380 + d} y={1760} s={0.92} L={EL.L} O={EL.O} light={[-0.8, -0.5]} expr={refuse > 0.3 ? 'smile' : 'neutral'} headFlip look={[12, -4]} talk={refuse > 0.2 && refuse < 0.95 ? Math.max(0, Math.sin(f * 0.6)) * 0.4 : 0} blink={blinkOrganic(f, 3)}
        st={{ body: EL.body, walk: d < 220 ? walkPhase(d / 0.92, 56) : undefined, facing: 1, stride: 44, handL: [80, -560], handR: [190, -570], gestL: 'open', gestR: 'open', lean: -2, shrug: refuse * 8 }} f={f} seed={3}
        hold={<g transform={`translate(-60,${-40 + wob}) rotate(${wob})`}><Boxes n={3} /></g>} /></g>} />
    <DayGrade tod={0.5} curtain={0.9} /></AbsoluteFill>;
};
// E13 · 50.10 — "Se distancia cuando una conversación se vuelve demasiado personal.": the café; she leans in and asks; he reaches for his phone
export const E13: React.FC = () => {
  const f = useCurrentFrame(); const A = at(50.1); const ask = sm(f, A(50.3), A(50.7)) * (1 - sm(f, A(51.6), A(51.9))), escape = sm(f, A(51.7), A(52.3)), back = sm(f, A(52.2), A(53.0));
  const ex = 380, ey = 2170, cx = 740, cy = 2160;
  return <S8 p="e13" bg={CAFE} focus={0.45} vignette={0.26} keys={[{ f: 0, x: 560, y: 1330, zoom: 1.4 }, { f: 114, x: 540, y: 1330, zoom: 1.48, ease: 'linear' }]}
    mg={<g>
      <SeatedPerson id="el" x={ex} y={ey} s={0.96} L={EL.L} O={EL.O} light={[-0.5, -0.8]} expr={escape > 0.5 ? 'fakeSmile' : 'listen'} headFlip={escape < 0.5} look={escape > 0.5 ? [4, 14] : lookAt(ex, ey - 800, cx, cy - 800)} blink={blinkOrganic(f, 3)}
        pose={seatPose({ wrL: [-80, -480], wrR: escape > 0.1 ? [lerp(60, 30, escape), lerp(-480, -560, escape)] : [60, -480], gestL: 'relax', gestR: escape > 0.3 ? 'hold' : 'relax', lean: lerp(0, -0.5, back), fwd: lerp(0.3, -0.2, back), headTilt: escape * 12, breath: breathe(f, 3) })}
        front={escape > 0.3 ? <g transform="translate(30,-560)"><Phone11 glow={0.8} rot={-8} s={0.85} /></g> : undefined} />
      <SeatedPerson id="lu" x={cx} y={cy} s={0.94} L={LU.L} O={LU.O} light={[-0.5, -0.8]} expr={escape > 0.6 ? 'calmConcern' : 'moved'} look={lookAt(cx, cy - 800, ex, ey - 800, escape * 0.6, [-4, 14])} talk={ask * Math.max(0, Math.sin(f * 0.55)) * 0.5} blink={blinkOrganic(f, 11)}
        pose={seatPose({ wrL: [lerp(-60, -170, ask), -480], wrR: [40, -470], gestL: 'open', gestR: 'relax', lean: -0.5 * ask - 0.1, fwd: 0.4 + ask * 0.2, headTilt: -10, breath: breathe(f, 11) })} /></g>}
    fg={<TableFG y={1700} c="#b07a4a"><g transform="translate(300,1700)"><Mug c="#f4f0e8" /></g><g transform="translate(820,1700)"><Mug c="#e8a060" /></g></TableFG>} fgDepth={1.12} />;
};
// E14 · 53.90 — "Finge que no le importa cuando alguien se marcha.": at his door she says goodbye; a casual wave, a shrug, a smile;
// the door closes — and the smile goes
export const E14: React.FC = () => {
  const f = useCurrentFrame(); const A = at(53.9); const wave = sm(f, A(54.2), A(54.5)) * (1 - sm(f, A(55.0), A(55.3))), go = Math.max(0, (f - A(54.9)) / 30), shut = sm(f, A(55.6), A(56.0)), drop = sm(f, A(55.9), A(56.5));
  return <AbsoluteFill><S8 p="e14" bg={ROOM12} bgDepth={1} focus={0.7} vignette={0.32} keys={[{ f: 0, x: 960, y: 1150, zoom: 1.3 }, { f: A(55.8), x: 980, y: 1150, zoom: 1.32, ease: 'linear' }, { f: 100, x: 860, y: 1100, zoom: 1.7, ease: 'inOutQuad' }]}
    bgExtra={<g><Daylight tod={0.76} curtain={0.6} /><Mess level={0.6} /><DoorOpen open={0.9 * (1 - shut)} c="#f4dcb0" /></g>}
    mg={<g>
      {go < 1 ? <g opacity={1 - Math.max(0, go - 0.6) * 2.5}><StandingPerson id="lu" x={1150 + go * 260} y={1700} s={0.88} L={LU.L} O={LU.O} light={[-0.8, -0.5]} expr="calmConcern" look={[-10, 2]} blink={blinkOrganic(f, 11)}
        st={go > 0 ? { body: LU.body, walk: walkPhase(go * 260 / 0.88, 56), facing: 1, stride: 50 } : { body: LU.body, handL: [-60, -440], handR: [80, -430], gestL: 'relax' }} f={f} seed={11} /></g> : null}
      <StandingPerson id="el" x={820} y={1760} s={0.92} L={EL.L} O={EL.O} light={[-0.8, -0.5]} expr={drop > 0.5 ? 'hurt' : 'fakeSmile'} headFlip look={drop > 0.5 ? [6, 14] : [12, -2]} blink={blinkOrganic(f, 3, drop)}
        st={{ body: EL.body, handR: wave > 0.05 ? [lerp(110, 170, wave), lerp(-440, -760, wave) + Math.sin(f * 1.3) * 20 * wave] : [100, -430], gestR: wave > 0.2 ? 'open' : 'relax', handL: [-60, -400], gestL: 'fist', shrug: wave * 10 + drop * -4, headTilt: drop * 10 }} f={f} seed={3} /></g>} />
    <DayGrade tod={0.76} curtain={0.6} /></AbsoluteFill>;
};
