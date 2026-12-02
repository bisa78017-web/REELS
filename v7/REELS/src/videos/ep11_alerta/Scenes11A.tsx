// Ep11 · Cuando tu infancia te enseñó a vivir en alerta — part A (0–52 s): the hook (reading a colleague), back to childhood,
// the uncertain mother, the absent father, learning to watch, the footsteps, the door, the voices, listening at the doorway.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { INK7 } from '../../v7/GeometryV7';
import { SeatedPerson } from '../../v7/RigV7';
import { StandingPerson, walkPhase } from '../../v7/RigV7Motion';
import { lerp, sm, talkSt } from '../../v9/KitV9';
import { addP, blinkOrganic, breathe, gaze, seatPose, seatY, sway } from '../../v11/ActingV11';
import { ELIAN, ELIAN_KID, ELIAN_KID_PJ, FATHER, MOTHER, NADIA } from '../../v12/CastV12';
import { HOME_DAY, HOME_DUSK, KID_ROOM, OFFICE } from '../../v12/SetsV12';
import { at, Bear, Drawing, floorPose, KidQuilt, LightStripe, Mug, Phone11, Plaque, RimSil, S8, TableFG, ToyCar, Wash } from './Kit11';

const EL = ELIAN, KD = ELIAN_KID, PJ = ELIAN_KID_PJ, MO = MOTHER, FA = FATHER, NA = NADIA;
const kidSeat = (o: Parameters<typeof seatPose>[0]) => seatPose(o);
const ArmchairSeat = 1400; // HOME sets: armchair cushion top (baked at x 330)

// C01 · 0.00 — the hook: mid-sentence he is smiling; her glance drops to the phone, her mouth tightens; his smile stalls, hand freezes
export const C01: React.FC = () => {
  const f = useCurrentFrame(); const A = at(0); const shift = sm(f, A(1.3), A(1.9)), freeze = sm(f, A(1.6), A(2.4));
  const talking = (1 - sm(f, A(1.5), A(1.9))) * Math.max(0, Math.sin(f * 0.55)) * 0.55;
  return <S8 p="c01" bg={OFFICE} focus={0.45} vignette={0.3} keys={[{ f: 0, x: 540, y: 1320, zoom: 1.12 }, { f: 96, x: 660, y: 1250, zoom: 1.42, ease: 'inOutCubic' }]}
    mg={<g>
      <SeatedPerson id="na" x={290} y={2160} s={0.98} L={NA.L} O={NA.O} light={[-0.7, -0.7]} expr={shift > 0.5 ? 'resolve' : 'smile'} headFlip look={shift > 0.5 ? [6, 14] : [10, 0]} blink={blinkOrganic(f, 41)}
        pose={seatPose({ wrL: addP([-40, -520], sway(f, 41, 5)), wrR: [lerp(60, 30, shift), lerp(-500, -530, shift)], gestL: 'hold', gestR: shift > 0.5 ? 'hold' : 'relax', fwd: 0.2, headTilt: lerp(-2, 9, shift), breath: breathe(f, 41) })}
        front={<g transform="translate(-10,-520) rotate(-14)"><Phone11 glow={0.6 + shift * 0.4} rot={0} s={0.9} /></g>} />
      <SeatedPerson id="el" x={800} y={2160} s={1.0} L={EL.L} O={EL.O} light={[-0.7, -0.7]} expr={freeze > 0.5 ? 'worried' : 'smile'} talk={talking} look={freeze > 0.4 ? gaze(f, 3, [-12, 4], 1.2) : [-10, 0]} blink={freeze > 0.4 ? 0 : blinkOrganic(f, 3)}
        pose={seatPose({ wrL: [lerp(-170 + Math.sin(f * 0.3) * 30 * (1 - freeze), -100, sm(f, A(2.2), A(3.1))), lerp(-600, -520, sm(f, A(2.2), A(3.1)))], wrR: addP([40, -490], sway(f, 3, 4)), gestL: freeze > 0.3 ? 'relax' : 'open', gestR: 'hold', lean: -0.2 * freeze, fwd: 0.2, headTilt: lerp(-5, 3, freeze), shrug: freeze * 16, breath: breathe(f, 3, 1 + freeze * 0.8, 1 - freeze * 0.4) })}
        front={<g transform="translate(30,-480)"><Mug c="#e8ecf0" /></g>} />
    </g>}
    fg={<TableFG y={1700} c="#c8c4bc"><g transform="translate(560,1700)"><rect x={-110} y={-10} width={220} height={10} rx={3} fill="#f4f6f8" stroke={INK7} strokeWidth={2} /></g></TableFG>} fgDepth={1.12} />;
};
// C02 · 3.20 — "su tono de voz": extreme close-up, his eyes move between her eyes and her mouth; a small swallow
export const C02: React.FC = () => {
  const f = useCurrentFrame(); const k = Math.floor(f / 9) % 4; const look: [number, number] = [[-14, -2], [-12, 6], [-15, 0], [-11, 7]][k] as [number, number];
  return <S8 p="c02" bg={OFFICE} focus={0.1} vignette={0.42} drift={0.05} keys={[{ f: 0, x: 740, y: 1230, zoom: 2.5 }, { f: 66, x: 735, y: 1236, zoom: 2.62, ease: 'linear' }]}
    mg={<SeatedPerson id="el" x={800} y={2160} s={1.0} L={EL.L} O={EL.O} light={[-0.7, -0.7]} expr="worried" look={look} blink={f > 40 && f < 45 ? 0.9 : 0}
      pose={seatPose({ wrL: [-100, -520], wrR: [40, -490], fwd: 0.2, headTilt: 3 + (f > 30 && f < 40 ? 2 : 0), shrug: 16, breath: breathe(f, 3, 1.7, 0.6) })} />}
    fg={<RimSil p="c02n" warm="#9aaac0" dark="#20242c" dx={6}><SeatedPerson id="na" x={200} y={2500} s={1.4} L={NA.L} O={NA.O} light={[-0.7, -0.7]} expr="neutral" headFlip pose={seatPose({ fwd: 0.2 })} /></RimSil>} fgDepth={1.2} />;
};
// C03 · 5.18 — "cada gesto, cada mirada y cada silencio": over his shoulder onto her — fingers tap, a glance up, an exhale
export const C03: React.FC = () => {
  const f = useCurrentFrame(); const A = at(5.18); const tap = f > A(6.6) && f < A(7.3) ? Math.abs(Math.sin(f * 1.1)) : 0, up = sm(f, A(7.45), A(7.6)) * (1 - sm(f, A(8.05), A(8.25))), exhale = sm(f, A(8.5), A(9.2));
  return <S8 p="c03" bg={OFFICE} focus={0.35} vignette={0.32} keys={[{ f: 0, x: 380, y: 1340, zoom: 1.55 }, { f: 130, x: 360, y: 1330, zoom: 1.66, ease: 'linear' }]}
    mg={<SeatedPerson id="na" x={330} y={2160} s={0.98} L={NA.L} O={NA.O} light={[-0.7, -0.7]} expr={exhale > 0.5 ? 'calmConcern' : 'resolve'} headFlip look={up > 0.5 ? [12, -2] : [6, 14]} blink={blinkOrganic(f, 41)}
      pose={seatPose({ wrL: [-40, -520], wrR: [110, -470 - tap * 18], gestL: 'hold', gestR: tap > 0 ? 'point' : 'relax', fwd: 0.2, headTilt: lerp(8, 2, up) - exhale * 3, shrug: -exhale * 8, breath: breathe(f, 41, 0.8, 1 + exhale) })}
      front={<g transform="translate(-10,-520) rotate(-14)"><Phone11 glow={0.9} rot={0} s={0.9} /></g>} />}
    fg={<g><TableFG y={1700} c="#c8c4bc" /><RimSil p="c03e" warm="#9aaac0" dark="#1a1e26" dx={-6}><SeatedPerson id="el" x={900} y={2560} s={1.38} L={EL.L} O={EL.O} light={[-0.7, -0.7]} expr="neutral" pose={seatPose({ headTilt: 4, shrug: 14, breath: breathe(f, 3, 1.6, 0.6) })} /></RimSil></g>} fgDepth={1.15} />;
};
// C04 · 9.50 — "Quizás esto comenzó mucho antes…": the adult face dissolves into the same face at eight, same framing, same worry
export const C04: React.FC = () => {
  const f = useCurrentFrame(); const A = at(9.5); const x = sm(f, A(10.2), A(11.3));
  const adult = <S8 p="c04a" bg={OFFICE} focus={0.1} vignette={0.42} drift={0.04} keys={[{ f: 0, x: 735, y: 1236, zoom: 2.62 }, { f: 100, x: 735, y: 1236, zoom: 2.7, ease: 'linear' }]}
    mg={<SeatedPerson id="el" x={800} y={2160} s={1.0} L={EL.L} O={EL.O} light={[-0.7, -0.7]} expr="worried" look={gaze(f, 3, [-12, 2], 1.5)} blink={blinkOrganic(f, 3)} pose={seatPose({ wrL: [-100, -520], wrR: [40, -490], fwd: 0.2, headTilt: 3, shrug: 14, breath: breathe(f, 3, 1.4, 0.7) })} />} />;
  // the child sits in the armchair of the childhood home; camera matches the adult's eye-line, then slowly pulls back
  const kid = <S8 p="c04k" bg={HOME_DUSK} bgDepth={1} focus={0.2} vignette={0.4} drift={0.04} keys={[{ f: 0, x: 352, y: 1078, zoom: 2.62 }, { f: A(11.3), x: 352, y: 1078, zoom: 2.62 }, { f: A(12.7), x: 380, y: 1180, zoom: 1.9, ease: 'inOutCubic' }]}
    mg={<SeatedPerson id="ki" x={330} y={seatY(ArmchairSeat, 0.66)} s={0.66} L={KD.L} O={KD.O} light={[0.6, -0.8]} expr="worried" look={gaze(f + 9, 5, [-12, 2], 1.5)} blink={blinkOrganic(f, 52)}
      pose={kidSeat({ wrL: [-50, -440], wrR: [40, -446], gestL: 'hold', gestR: 'hold', fwd: 0.1, headTilt: 3, shrug: 10, breath: breathe(f, 52, 1.3, 0.8) })} front={<g transform="translate(0,-430)"><ToyCar s={0.7} /></g>} />} />;
  return <AbsoluteFill>{x < 1 ? adult : null}{x > 0 ? <AbsoluteFill style={{ opacity: x }}>{kid}</AbsoluteFill> : null}</AbsoluteFill>;
};
// C05 · 12.60 — the home, late afternoon: the father behind his phone in the armchair; the boy shows him the car; pan to the
// kitchen doorway where his mother scrubs a pot too hard (absent / unpredictable). Plaque on "apego desorganizado".
export const C05: React.FC = () => {
  const f = useCurrentFrame(); const A = at(12.6); const show = sm(f, A(13.6), A(14.2)) * (1 - sm(f, A(15.4), A(16.0))), scrub = Math.sin(f * 0.9) * 22 * sm(f, A(15.4), A(15.8));
  return <S8 p="c05" bg={HOME_DAY} bgDepth={1} focus={0.8} vignette={0.24} keys={[{ f: 0, x: 420, y: 1360, zoom: 1.12 }, { f: A(15.2), x: 520, y: 1360, zoom: 1.12, ease: 'inOutQuad' }, { f: A(17.0), x: 1000, y: 1330, zoom: 1.16, ease: 'inOutCubic' }, { f: A(20.4), x: 1040, y: 1330, zoom: 1.2, ease: 'linear' }]}
    mg={<g>
      <SeatedPerson id="fa" x={330} y={seatY(ArmchairSeat, 0.86)} s={0.86} L={FA.L} O={FA.O} light={[-0.8, -0.5]} expr="neutral" headFlip look={[4, 14]} blink={blinkOrganic(f, 61)}
        pose={seatPose({ wrL: [10, -560], wrR: [70, -556 + Math.sin(f * 0.6) * 3], gestL: 'hold', gestR: 'point', fwd: 0.2, slump: 0.4, headTilt: 14, breath: breathe(f, 61, 0.7) })} front={<g transform="translate(40,-566)"><Phone11 glow={1} rot={-8} s={0.85} /></g>} />
      <SeatedPerson id="ki" x={720} y={1960} s={0.58} L={KD.L} O={KD.O} light={[-0.8, -0.5]} expr={show > 0.5 ? 'smile' : 'calmConcern'} look={[-12, -8]} blink={blinkOrganic(f, 52)}
        pose={floorPose({ wrL: [lerp(-40, -170, show), lerp(-380, -560, show)], wrR: addP([60, -360], sway(f, 52, 6)), gestL: 'hold', gestR: 'relax', fwd: 0.2 - show * 0.3, headTilt: -8, breath: breathe(f, 52) })}
        front={<g transform={`translate(${lerp(-40, -190, show)},${lerp(-160, -330, show)})`}><ToyCar s={0.6} /></g>} />
      {/* mum at the counter beyond the doorway: scrubbing, shoulders up — seen from three-quarter back */}
      <StandingPerson id="mo" x={1410} y={1640} s={0.74} L={MO.L} O={MO.O} light={[-0.8, -0.5]} expr="resolve" headFlip look={[10, 14]} blink={blinkOrganic(f, 51)}
        st={{ body: MO.body, handL: [80 + scrub, -540], handR: [180 - scrub * 0.5, -530], gestL: 'fist', gestR: 'hold', chest: 8, shrug: 10, headTilt: 14 }} f={f} seed={51} />
    </g>}
    overlay={<Plaque title="Apego desorganizado" subtitle="Teoría del apego · psicología del desarrollo" at={A(17.5)} />} />;
};
// C06 · 20.40 — "la persona que debería darte seguridad… fuente de miedo": from the boy's height; she turns with a soft smile —
// then a plate hits the sink, the light cools, her face closes. His shoulders rise in the foreground.
export const C06: React.FC = () => {
  const f = useCurrentFrame(); const A = at(20.4); const warm = sm(f, A(21.6), A(22.4)), turn = sm(f, A(23.6), A(24.2)), cold = sm(f, A(23.8), A(25.0));
  return <AbsoluteFill><S8 p="c06" bg={HOME_DAY} bgDepth={1} focus={0.7} vignette={0.3} keys={[{ f: 0, x: 1040, y: 1180, zoom: 1.3, rot: -1 }, { f: 160, x: 1020, y: 1170, zoom: 1.38, rot: 0, ease: 'inOutQuad' }]}
    mg={<StandingPerson id="mo" x={1180} y={1700} s={0.92} L={MO.L} O={MO.O} light={[-0.8, -0.5]} expr={turn > 0.5 ? 'resolve' : warm > 0.4 ? 'smile' : 'neutral'} look={turn > 0.5 ? [6, 6] : [-10, 12]} headFlip={turn > 0.5} blink={blinkOrganic(f, 51)}
      st={{ body: MO.body, handL: turn > 0.5 ? [140, -560] : addP([-80, -480], sway(f, 51, 6)), handR: turn > 0.5 ? [190, -520] : [60, -560], gestL: turn > 0.5 ? 'fist' : 'open', gestR: 'hold', chest: turn > 0.5 ? 10 : -4, shrug: turn * 12, headTilt: lerp(6, 10, turn) }} f={f} seed={51} />}
    fg={<RimSil p="c06k" warm="#e8c890" dark="#2a1e1a" dx={8}><StandingPerson id="ki" x={720} y={2340} s={0.9} L={KD.L} O={KD.O} light={[-0.8, -0.5]} expr="worried" headFlip st={{ body: KD.body, handR: [120, -520], gestR: 'hold', shrug: cold * 18, chest: -cold * 4 }} f={f} seed={52} hold={<g transform="translate(20,-20)"><Drawing rot={-8} /></g>} /></RimSil>} fgDepth={1.12} />
    <Wash c="#6a5a9a" o={cold * 0.28} /></AbsoluteFill>;
};
// C07 · 25.60 — "Imagina que eres un niño, te caes, te haces daño…": he runs across the rug, trips, sits holding his knee
export const C07: React.FC = () => {
  const f = useCurrentFrame(); const A = at(25.6); const fallF = A(27.25), d = Math.min(f, fallF) * 7.5;
  const fall = sm(f, fallF, fallF + 6), down = f > fallF + 6;
  const kick = f > fallF + 4 && f < fallF + 12 ? Math.sin((f - fallF) * 2.4) * 8 : 0;
  return <S8 p="c07" bg={HOME_DAY} bgDepth={1} focus={0.8} vignette={0.24} keys={[{ f: 0, x: 380, y: 1500 + kick, zoom: 1.18 }, { f: fallF, x: 620, y: 1500, zoom: 1.2, ease: 'linear' }, { f: fallF + 20, x: 640, y: 1560 + kick, zoom: 1.45, ease: 'outCubic' }, { f: 110, x: 650, y: 1570, zoom: 1.5, ease: 'linear' }]}
    mg={!down ? <g transform={`rotate(${fall * 70},${300 + d},2010)`}><StandingPerson id="ki" x={300 + d} y={2010} s={0.62} L={KD.L} O={KD.O} light={[-0.8, -0.5]} expr={fall > 0.3 ? 'startled' : 'smile'} headFlip look={[10, 0]} blink={0}
      st={{ body: KD.body, walk: walkPhase(d / 0.62 * 0.9, 46), facing: 1, stride: 46, lean: 8, chest: 6 }} f={f} seed={52} /></g>
      : <SeatedPerson id="ki" x={660} y={2020} s={0.62} L={KD.L} O={KD.O} light={[-0.8, -0.5]} expr="hurt" wet={f > fallF + 18} headFlip look={[6, 12]} blink={blinkOrganic(f, 52, 0.6)}
        pose={floorPose({ wrL: [-150, -150], wrR: [-110, -170], gestL: 'hold', gestR: 'hold', fwd: 0.9, headTilt: 10, breath: breathe(f, 52, 2.2, 1.6), shrug: 8 })} />} />;
};
// C08 · 29.00 — "y corres hacia tu madre buscando consuelo,": he runs to the kitchen doorway; she turns, towel in hand — wait
export const C08: React.FC = () => {
  const f = useCurrentFrame(); const A = at(29.0); const d = Math.min(f, A(29.9)) * 6.6, turn = sm(f, A(30.1), A(30.5)), reach = sm(f, A(30.4), A(31.2));
  return <S8 p="c08" bg={HOME_DAY} bgDepth={1} focus={0.6} vignette={0.26} keys={[{ f: 0, x: 740, y: 1400, zoom: 1.1 }, { f: 100, x: 800, y: 1380, zoom: 1.2, ease: 'inOutQuad' }]}
    mg={<g>
      <StandingPerson id="mo" x={1060} y={2010} s={0.86} L={MO.L} O={MO.O} light={[-0.8, -0.6]} expr={turn > 0.5 ? 'calmConcern' : 'neutral'} headFlip={turn < 0.5} look={turn > 0.5 ? [-10, 14] : [10, 10]} blink={turn > 0.4 && turn < 0.6 ? 1 : blinkOrganic(f, 51)}
        st={{ body: MO.body, handL: [lerp(-60, -170, reach), lerp(-560, -470, reach)], handR: [70, -540], gestL: reach > 0.4 ? 'open' : 'hold', gestR: 'hold', headTilt: 10, chest: lerp(8, 4, turn), lean: -2 * reach }} f={f} seed={51}
        hold={<g transform="translate(0,10)"><path d="M-20,0 C-30,60 -10,120 -24,170 L24,176 C34,120 20,60 26,0 Z" fill="#e8dcc8" stroke={INK7} strokeWidth={3} /><path d="M-22,40 L28,40 M-22,80 L28,80" stroke="#c84a3a" strokeWidth={4} /></g>} />
      <StandingPerson id="ki" x={300 + d} y={2060} s={0.7} L={KD.L} O={KD.O} light={[-0.8, -0.6]} expr="worried" headFlip wet look={[14, -18]} blink={blinkOrganic(f, 52, 0.3)}
        st={f < A(29.9) ? { body: KD.body, walk: walkPhase(d / 0.7, 46), facing: 1, stride: 46, lean: 5 } : { body: KD.body, handR: addP([lerp(90, 150, reach), -400], sway(f, 52, 5)), handL: [70, -440], gestR: 'open', gestL: 'hold', headTilt: -14, chest: -4, shrug: 8, weight: 1 }} f={f} seed={52} />
    </g>} />;
};
// C09 · 31.90 — "un abrazo": the warm memory — in the armchair she pulls him in; his eyes close
export const C09: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="c09" bg={HOME_DAY} bgDepth={1} focus={0.6} vignette={0.2} keys={[{ f: 0, x: 420, y: 1220, zoom: 1.6 }, { f: 40, x: 430, y: 1210, zoom: 1.68, ease: 'linear' }]}
    mg={<g>
      <StandingPerson id="ki" x={560} y={1640} s={0.66} L={KD.L} O={KD.O} light={[-0.8, -0.5]} expr="moved" look={[-6, 4]} blink={sm(f, 6, 14)} st={{ body: KD.body, lean: -10, handL: [-120, -480], handR: [-60, -470], gestL: 'open', gestR: 'relax', headTilt: -14 }} f={f} seed={52} />
      <SeatedPerson id="mo" x={330} y={seatY(ArmchairSeat, 0.86)} s={0.86} L={MO.L} O={MO.O} light={[-0.8, -0.5]} expr="moved" headFlip look={[8, 8]} blink={sm(f, 8, 14) * 0.6}
        pose={seatPose({ wrL: [160, -540], wrR: [250, -470], gestL: 'open', gestR: 'open', lean: 0.6, fwd: 0.5, headTilt: 10, breath: breathe(f, 51, 0.8) })} />
    </g>}
    overlay={<Wash c="#ffb060" o={0.06} />} />;
};
// C10 · 33.00 — "o un grito": same armchair, cooler light — she snaps, palm up ("not now"); he stops dead, hands to his chest
export const C10: React.FC = () => {
  const f = useCurrentFrame(); const snap = sm(f, 2, 7);
  return <S8 p="c10" bg={HOME_DUSK} bgDepth={1} focus={0.6} vignette={0.38} keys={[{ f: 0, x: 420, y: 1220, zoom: 1.68 }, { f: 4, x: 430, y: 1230, zoom: 1.6, ease: 'outCubic' }, { f: 42, x: 430, y: 1225, zoom: 1.56, ease: 'linear' }]}
    mg={<g>
      <SeatedPerson id="mo" x={330} y={seatY(ArmchairSeat, 0.86)} s={0.86} L={MO.L} O={MO.O} light={[0.7, -0.6]} expr="resolve" headFlip look={[-6, 10]} talk={snap * (f < 22 ? 0.7 : 0.08)} blink={blinkOrganic(f, 51)}
        pose={seatPose({ wrL: [lerp(40, 150, snap), lerp(-480, -540, snap)], wrR: [lerp(40, -20, snap), lerp(-470, -840, snap)], gestL: 'open', gestR: 'relax', lean: -0.3, fwd: 0.2, headTilt: 12, shrug: 10 * snap, breath: breathe(f, 51, 2, 1.5) })} />
      <StandingPerson id="ki" x={lerp(560, 610, snap)} y={1640} s={0.66} L={KD.L} O={KD.O} light={[0.7, -0.6]} expr="startled" look={[-10, -8]} blink={0} st={{ body: KD.body, lean: lerp(-6, 6, snap), handL: [20, -500], handR: [60, -510], gestL: 'fist', gestR: 'fist', headTilt: 6, shrug: 18 * snap }} f={f} seed={52} />
    </g>} />;
};
// C11 · 34.20 — the father: he is right there, eyes on the phone; the boy touches his arm, a nod without looking; the camera
// pulls away until the room between them is all we see
export const C11: React.FC = () => {
  const f = useCurrentFrame(); const A = at(34.2); const d = Math.min(f, A(35.0)) * 3.2, touch = sm(f, A(35.2), A(35.5)) * (1 - sm(f, A(36.4), A(36.9))), nod = f > A(36.0) && f < A(36.5) ? Math.sin((f - A(36.0)) * 0.4) * 5 : 0, drop = sm(f, A(37.6), A(38.4));
  return <S8 p="c11" bg={HOME_DUSK} bgDepth={1} focus={0.7} vignette={0.36} keys={[{ f: 0, x: 470, y: 1300, zoom: 1.4 }, { f: A(37.4), x: 480, y: 1300, zoom: 1.4, ease: 'linear' }, { f: A(39.4), x: 600, y: 1250, zoom: 0.98, ease: 'inOutCubic' }]}
    mg={<g>
      <SeatedPerson id="fa" x={330} y={seatY(ArmchairSeat, 0.86)} s={0.86} L={FA.L} O={FA.O} light={[0.4, -0.8]} expr="neutral" headFlip look={[4, 14]} blink={blinkOrganic(f, 61)}
        pose={seatPose({ wrL: [10, -560], wrR: [70, -556 + Math.sin(f * 0.6) * 3], gestL: 'hold', gestR: 'point', fwd: 0.2, slump: 0.5, headTilt: 14 + nod, breath: breathe(f, 61, 0.6) })} front={<g transform="translate(40,-566)"><Phone11 glow={1} rot={-8} s={0.85} /></g>} />
      <StandingPerson id="ki" x={820 - d} y={1680} s={0.62} L={KD.L} O={KD.O} light={[0.4, -0.8]} expr={drop > 0.5 ? 'downcast' : 'calmConcern'} look={drop > 0.5 ? [-4, 12] : [-12, -6]} blink={blinkOrganic(f, 52, drop)}
        st={f < A(35.0) ? { body: KD.body, walk: walkPhase(d / 0.62, 40), facing: -1, stride: 40 } : { body: KD.body, handL: [lerp(-150, -240, touch), lerp(-480, -560, touch)], handR: [lerp(120, 70, drop), lerp(-520, -420, drop)], gestL: touch > 0.3 ? 'open' : 'relax', gestR: 'hold', headTilt: lerp(-8, 10, drop), chest: -3, shrug: -drop * 6 }} f={f} seed={52}
        hold={<g transform="translate(10,-10)"><Drawing rot={lerp(-10, 60, drop)} /></g>} />
    </g>} overlay={<Wash c="#3a3a6a" o={drop * 0.15} />} />;
};
// C12 · 39.50 — "Así que empiezas a observarlo todo.": extreme close-up of the boy's eyes — they jump: door, kitchen, father, door
export const C12: React.FC = () => {
  const f = useCurrentFrame(); const targets: [number, number][] = [[-14, 0], [14, -4], [-6, 8], [15, 2], [-14, -2]]; const k = Math.min(4, Math.floor(f / 13));
  return <S8 p="c12" bg={HOME_DUSK} bgDepth={1} focus={0.05} vignette={0.5} drift={0.03} keys={[{ f: 0, x: 560, y: 1462, zoom: 3.0 }, { f: 66, x: 560, y: 1462, zoom: 3.15, ease: 'linear' }]}
    mg={<SeatedPerson id="ki" x={540} y={1960} s={0.6} L={KD.L} O={KD.O} light={[0.5, -0.8]} expr="worried" headFlip={k % 2 === 1} look={targets[k]} blink={f % 13 === 1 ? 0.6 : 0}
      pose={floorPose({ wrL: [-40, -380], wrR: [60, -370], gestL: 'hold', gestR: 'relax', fwd: 0.2, headTilt: (k % 2 ? 4 : -4), breath: breathe(f, 52, 1.8, 0.5) })} />} />;
};
// C13 · 41.50 — "El sonido de los pasos,": in bed, bear held tight; a shadow walks across the light under the door; his eyes follow
export const C13: React.FC = () => {
  const f = useCurrentFrame(); const A = at(41.5); const w = Math.max(0, Math.min(1, (f - A(41.9)) / 40));
  const passing = Math.sin(w * Math.PI), followX = lerp(18, 10, w);
  return <S8 p="c13" bg={KID_ROOM} bgDepth={1} focus={0.7} vignette={0.46} keys={[{ f: 0, x: 640, y: 1320, zoom: 1.0 }, { f: 60, x: 650, y: 1320, zoom: 1.06, ease: 'linear' }]}
    bgExtra={<g>
      <rect x={1040} y={500} width={64} height={1100} fill="#0a0c14" opacity={0.55 * passing} />
      {[0, 1].map((k) => <ellipse key={k} cx={1060 + k * 30 + Math.sin(w * 18 + k * 3.14) * 12} cy={1604} rx={24} ry={6} fill="#0a0c14" opacity={0.85 * passing} />)}
    </g>}
    mg={<g>
      <SeatedPerson id="ki" x={380} y={1660} s={0.72} L={PJ.L} O={PJ.O} light={[0.9, -0.4]} expr="worried" headFlip look={[followX, -4]} blink={w > 0.1 && w < 0.9 ? 0 : blinkOrganic(f, 61) * 0.6}
        pose={kidSeat({ wrL: [-40, -470], wrR: [40, -470], gestL: 'hold', gestR: 'hold', lean: -0.1, fwd: -0.1, headTilt: -6 + passing * 3, shrug: 16 + passing * 6, breath: breathe(f, 61, 1.6, 0.9 * (1 - passing * 0.8)) })}
        front={<g transform="translate(0,-420)"><Bear s={0.9} /></g>} />
      <KidQuilt />
    </g>} />;
};
// C14 · 43.10 — "la forma en que alguien cierra una puerta,": the door from his bed; the gap of light narrows to nothing; click
export const C14: React.FC = () => {
  const f = useCurrentFrame(); const A = at(43.1); const close = sm(f, A(43.85), A(44.25));
  return <AbsoluteFill><S8 p="c14" bg={KID_ROOM} bgDepth={1} focus={0.9} vignette={0.5} keys={[{ f: 0, x: 1000, y: 1150, zoom: 1.55 }, { f: 62, x: 990, y: 1150, zoom: 1.62, ease: 'linear' }]}
    bgExtra={<g>
      {/* the door swings shut: a dark panel slides over the gap, the floor wedge and the hall glow go out */}
      <path d={`M${lerp(1104, 1040, close)},440 L1104,440 L1104,1600 L${lerp(1104, 1040, close)},1600 Z`} fill="#323a54" stroke={INK7} strokeWidth={close > 0.05 ? 4 : 0} />
      <polygon points="1040,1600 1104,1600 1500,2600 700,2600" fill="#0a1020" opacity={close * 0.6} />
      <rect x={1040} y={1596} width={64} height={8} fill="#ffcf8a" opacity={0.9 * (1 - close) + 0.5} />
    </g>}
    mg={<g />}
    fg={<RimSil p="c14k" warm="#6a7aa8" dark="#0c1020" dx={8}><SeatedPerson id="ki" x={560} y={2160} s={1.0} L={PJ.L} O={PJ.O} light={[0.9, -0.4]} expr="worried" headFlip pose={kidSeat({ headTilt: -4, shrug: 18, breath: breathe(f, 61, 1.4, 0.6) })} /></RimSil>} fgDepth={1.1} />
    <Wash c="#0a1030" o={close * 0.25} /></AbsoluteFill>;
};
// C15 · 45.00 — "los cambios en el tono de voz.": close on him in the dark; muffled voices below; he pulls the quilt to his nose
export const C15: React.FC = () => {
  const f = useCurrentFrame(); const A = at(45.0); const pull = sm(f, A(45.3), A(46.0)), flinch = f > A(45.9) && f < A(46.2) ? 1 : 0;
  return <AbsoluteFill><S8 p="c15" bg={KID_ROOM} bgDepth={1} focus={0.3} vignette={0.55} keys={[{ f: 0, x: 400, y: 1200, zoom: 2.1 }, { f: 60, x: 400, y: 1214, zoom: 2.2, ease: 'linear' }]}
    mg={<g>
      <SeatedPerson id="ki" x={380} y={1660 + flinch * 6} s={0.72} L={PJ.L} O={PJ.O} light={[0.9, -0.4]} expr="worried" headFlip look={[6, -14]} blink={flinch ? 0.9 : 0}
        pose={kidSeat({ wrL: [-40, lerp(-470, -640, pull)], wrR: [40, lerp(-470, -650, pull)], gestL: 'fist', gestR: 'fist', fwd: -0.1, headTilt: -10, shrug: 20, breath: breathe(f, 61, 2.2, 0.5) })} />
      <KidQuilt quiltY={pull * 330} />
    </g>} />
    <Wash c="#0a1030" o={0.25} /></AbsoluteFill>;
};
// C16 · 46.90 — "Aprendes a anticipar las emociones de los demás antes de comprender las tuyas.": in pyjamas at the kitchen doorway,
// half hidden, kitchen light across one eye; on "las tuyas" he looks down at his own hand. Silence. Push in to the eye.
export const C16: React.FC = () => {
  const f = useCurrentFrame(); const A = at(46.9); const own = sm(f, A(49.5), A(50.1)), push = sm(f, A(50.4), A(52.2));
  return <S8 p="c16" bg={HOME_DUSK} bgDepth={1} focus={0.4} vignette={0.5} keys={[{ f: 0, x: 1180, y: 1300, zoom: 1.5 }, { f: A(50.4), x: 1200, y: 1260, zoom: 1.62, ease: 'linear' }, { f: A(52.2) + 6, x: 1236, y: 1170, zoom: 3.2, ease: 'inOutCubic' }]}
    mg={<g>
      <StandingPerson id="ki" x={1180} y={1700} s={0.72} L={PJ.L} O={PJ.O} light={[0.9, -0.3]} expr={own > 0.5 ? 'calmConcern' : 'worried'} headFlip look={own > 0.5 ? [4, 16] : gaze(f, 7, [16, 0], 1.6)} blink={blinkOrganic(f, 61, own)}
        st={{ body: PJ.body, handR: [160, lerp(-640, -600, own)], gestR: 'open', handL: own > 0.3 ? [lerp(-40, 40, own), lerp(-440, -520, own)] : [-80, -420], gestL: own > 0.5 ? 'open' : 'relax', lean: 4, chest: 6, headTilt: lerp(-4, 14, own), shrug: 6 }} f={f} seed={61} />
      <LightStripe pts="1290,440 1310,440 1290,2000 1180,2000" o={0.35} />
      <LightStripe pts="1250,1060 1300,1050 1300,1110 1240,1130" o={0.5} c="#ffe0a8" />
    </g>}
    fg={<rect x={1296} y={-200} width={420} height={2400} fill="#120e16" />} fgDepth={1.04} />;
};
