// Ep13 — part B (57–100 s): the night (old conversations, her laugh on the wall, the photo), the hood pulled up (his shell),
// dawn and the hood down, the message sent at last, help accepted, being known little by little, alone in the street — and the
// last evening: she waits for a word that doesn't come, walks into the light; his hand rises on "que se quedara" and falls.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { INK7 } from '../../v7/GeometryV7';
import { SeatedPerson } from '../../v7/RigV7';
import { StandingPerson, walkPhase } from '../../v7/RigV7Motion';
import { lerp, sm } from '../../v9/KitV9';
import { addP, blinkOrganic, breathe, Ghost, seatPose, seatY, sway } from '../../v11/ActingV11';
import { BEDROOM } from '../../v11/SetsV11';
import { ELIAN } from '../../v12/CastV12';
import { DayGrade, Daylight, Mess, ROOM12 } from '../../v12/RoomV12';
import { LUCIA } from '../../v13/CastV13';
import { lookAt, toBody } from '../../v13/DuetV13';
import { Bench, STREET_DUSK, streetScale, TERRACE } from '../../v13/SetsV13';
import { at, Blanket, Boxes, ChatHistory, ChatSend, DawnWindow, EL_HOOD, kneesUpPose, LyingPerson, PastGrade, PhoneHand, RGlow, RimSil, S8, TopHand, Wash } from './Kit13';

const EL = ELIAN, LU = LUCIA;
const NIGHT = <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}><rect width={1080} height={1920} fill="#141c3a" opacity={0.22} style={{ mixBlendMode: 'multiply' }} /></svg>;
const InBedNight: React.FC<{ f: number; expr: Parameters<typeof LyingPerson>[0]['expr']; look: [number, number]; screen?: React.ReactNode; wet?: boolean }> = ({ f, expr, look, screen }) => (
  <g>
    <LyingPerson id="el" hx={280} hy={1300} s={0.8} L={EL.L} O={EL.O} body={EL.body} expr={expr} look={look} blink={blinkOrganic(f, 3, 0.5)} headTilt={66} f={f} seed={3} />
    <Blanket x0={-40} x1={640} top={1210} s={0.8} c="#5a6a8a" sh="#3e4a66" breath={breathe(f, 3, 0.7, 1.1)} knees={0.5} />
    <PhoneHand x={-70} y={1100} s={0.8} L={EL.L} O={EL.O} rot={-24} glow={1}>{screen}</PhoneHand>
    <RGlow id="ibn" x={-180} y={1170} rx={300} ry={220} c="#cfe4f4" o={0.42} />
  </g>
);
const PhoneInsert: React.FC<{ f: number; children: React.ReactNode; thumb?: number; warm?: boolean }> = ({ f, children, thumb = 0, warm }) => (
  <g><rect x={-400} y={700} width={1100} height={1400} fill={warm ? '#c8a880' : '#141c34'} opacity={warm ? 0.35 : 0.6} />
    <PhoneHand x={140} y={1140} s={2.6} L={EL.L} O={EL.O} rot={-6} glow={1}>{children}</PhoneHand>
    <g transform={`translate(${210 + thumb},1320)`}><TopHand x={0} y={0} rot={-34} s={1.4} pose="relax" /></g>{void f}</g>
);

// E15 · 56.70 — "Pero cuando llega la noche, recuerda conversaciones,": in bed, the phone lit; her laugh replays on the wall, warm, translucent
export const E15: React.FC = () => {
  const f = useCurrentFrame(); const A = at(56.7); const mem = sm(f, A(58.6), A(59.4)), k = Math.abs(Math.sin(f * 0.45));
  return <AbsoluteFill><S8 p="e15" bg={BEDROOM} bgDepth={1} focus={0.6} vignette={0.46} keys={[{ f: 0, x: 200, y: 1000, zoom: 1.2 }, { f: 114, x: 220, y: 1000, zoom: 1.26, ease: 'linear' }]}
    mg={<g>
      <Ghost id="e15m" o={0.5 * mem} warm><g transform="translate(440,620) scale(0.55)"><SeatedPerson id="lum" x={0} y={1000} s={1} L={LU.L} O={LU.O} light={[0.5, -0.8]} expr="laugh" headFlip look={[10, -6]} blink={0} pose={seatPose({ wrL: [-40, -320], wrR: [120, -560 - k * 20], gestR: 'open', headTilt: -10 - k * 4, breath: breathe(f, 11, 2, 1.4) })} /></g></Ghost>
      <InBedNight f={f} expr="calmConcern" look={mem > 0.5 ? [8, -14] : [10, -4]} />
    </g>} />{NIGHT}</AbsoluteFill>;
};
// E16 · 60.30 — "revisa mensajes antiguos y extraña personas que él mismo decidió alejar.": the old chat scrolls up — jokes, plans, a heart —
// and stops on a photo of the two of them
export const E16: React.FC = () => {
  const f = useCurrentFrame(); const A = at(60.3); const scroll = sm(f, A(60.5), A(63.0));
  return <AbsoluteFill><S8 p="e16" bg={BEDROOM} bgDepth={1} focus={0.05} vignette={0.5} keys={[{ f: 0, x: 140, y: 1160, zoom: 1.66 }, { f: A(63.2), x: 140, y: 1150, zoom: 1.72, ease: 'linear' }, { f: 144, x: 120, y: 1100, zoom: 2.2, ease: 'inOutQuad' }]}
    mg={<PhoneInsert f={f} thumb={scroll < 1 ? -Math.abs(Math.sin(f * 0.25)) * 26 : 0}><ChatHistory scroll={scroll} /></PhoneInsert>} />{NIGHT}</AbsoluteFill>;
};
// E17 · 64.90 — "No necesariamente porque haya dejado de quererlas,": close on his face on the pillow; a tender, broken smile at the photo
export const E17: React.FC = () => {
  const f = useCurrentFrame(); const A = at(64.9); const tear = sm(f, A(66.2), A(66.8));
  return <AbsoluteFill><S8 p="e17" bg={BEDROOM} bgDepth={1} focus={0.2} vignette={0.5} drift={0.04} keys={[{ f: 0, x: -150, y: 1180, zoom: 2.4 }, { f: 120, x: -150, y: 1186, zoom: 2.5, ease: 'linear' }]}
    mg={<InBedNight f={f} expr={tear > 0.5 ? 'hurt' : 'moved'} look={[10, -6]} wet={tear > 0.5} />} />{NIGHT}</AbsoluteFill>;
};
// E18 · 68.60 — "sino porque mostrarse vulnerable puede resultarle más difícil que soportar la soledad.": on the floor in a wide, dark
// room: he pulls the hood up and tightens the drawstrings — his shell — then hugs his knees
export const E18: React.FC = () => {
  const f = useCurrentFrame(); const A = at(68.6); const up = sm(f, A(68.8), A(69.5)), tight = sm(f, A(69.9), A(70.6)) * (1 - sm(f, A(70.9), A(71.3))), hug = sm(f, A(71.1), A(71.8));
  const L = f >= A(69.25) ? EL_HOOD : EL.L;
  const wr = (side: number): [number, number] => up < 1 && f < A(69.6) ? [lerp(side * 60, side * 110, up), lerp(-470, -860, up)] : tight > 0.05 ? [side * 20, lerp(-560, -470, tight)] : [lerp(side * 60, side * 110, hug), lerp(-460, -330, hug)];
  return <AbsoluteFill><S8 p="e18" bg={BEDROOM} bgDepth={1} focus={0.9} vignette={0.55} keys={[{ f: 0, x: 500, y: 1100, zoom: 0.96 }, { f: 132, x: 490, y: 1130, zoom: 1.06, ease: 'linear' }]}
    mg={<SeatedPerson id="el" x={460} y={1700} s={0.9} L={L} O={{ ...EL.O, hood: f >= A(69.25) ? undefined : EL.O.hood }} light={[0.3, -0.8]} expr={hug > 0.5 ? 'downcast' : 'calmConcern'} headFlip look={[6, 14]} blink={blinkOrganic(f, 3, 0.6)}
      pose={kneesUpPose({ wrL: wr(-1), wrR: wr(1), gestL: up > 0.2 && up < 1 ? 'hold' : tight > 0.1 ? 'fist' : 'fist', gestR: up > 0.2 && up < 1 ? 'hold' : 'fist', fwd: lerp(0.2, 0.7, hug), headTilt: lerp(0, 14, hug), breath: breathe(f, 3, 0.7, 1.3) })} />} />
    {NIGHT}<Wash c="#0a1030" o={0.18} /></AbsoluteFill>;
};
// E19 · 73.00 — "Sin embargo, lo que aprendiste para protegerte no tiene por qué definir todas tus relaciones.": dawn reaches the window;
// on the edge of the bed, the hood still up — he lifts his hands and lowers it; a breath; he looks at the light
export const E19: React.FC = () => {
  const f = useCurrentFrame(); const A = at(73.0); const dawn = sm(f, A(73.0), A(75.0)), lower = sm(f, A(76.0), A(76.8)), look = sm(f, A(77.2), A(77.9));
  const L = f >= A(76.5) ? EL.L : EL_HOOD;
  return <AbsoluteFill><S8 p="e19" bg={BEDROOM} bgDepth={1} focus={0.7} vignette={lerp(0.46, 0.3, dawn)} keys={[{ f: 0, x: 320, y: 1080, zoom: 1.5 }, { f: 180, x: 320, y: 1070, zoom: 1.58, ease: 'linear' }]}
    bgExtra={<DawnWindow k={dawn} />}
    mg={<SeatedPerson id="el" x={300} y={seatY(1390, 0.86)} s={0.86} L={L} O={{ ...EL.O, hood: f >= A(76.5) ? EL.O.hood : undefined }} light={[-0.9, -0.3]} expr={look > 0.5 ? 'moved' : 'calmConcern'} look={look > 0.5 ? [-14, -6] : [2, 12]} blink={blinkOrganic(f, 3, 0.4)}
      pose={seatPose({ wrL: lower > 0 && lower < 1 ? [lerp(-60, -130, Math.sin(lower * Math.PI)), lerp(-400, -900, Math.sin(lower * Math.PI))] : [-60, -400], wrR: lower > 0 && lower < 1 ? [lerp(60, 110, Math.sin(lower * Math.PI)), lerp(-400, -900, Math.sin(lower * Math.PI))] : [60, -400], gestL: 'hold', gestR: 'hold', fwd: lerp(0.6, 0.2, look), slump: lerp(0.5, 0.1, look), headTilt: lerp(10, -6, look), breath: breathe(f, 3, 0.7, 1.5) })} />} />
    <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}><rect width={1080} height={1920} fill="#141c3a" opacity={0.22 * (1 - dawn)} style={{ mixBlendMode: 'multiply' }} /><rect width={1080} height={1920} fill="#ffc890" opacity={0.12 * dawn} style={{ mixBlendMode: 'soft-light' }} /></svg></AbsoluteFill>;
};
// E20 · 78.90 — "Puedes comenzar expresando lo que sientes,": the same chat; he types the same words — and this time he sends them
export const E20: React.FC = () => {
  const f = useCurrentFrame(); const A = at(78.9); const chars = Math.max(0, Math.min(16, (f - A(79.0)) / 2.4)), sent = sm(f, A(80.4), A(80.7));
  return <AbsoluteFill><S8 p="e20" bg={BEDROOM} bgDepth={1} focus={0.05} vignette={0.36} keys={[{ f: 0, x: 140, y: 1170, zoom: 1.7 }, { f: 81, x: 140, y: 1160, zoom: 1.76, ease: 'linear' }]}
    bgExtra={<DawnWindow k={1} />}
    mg={<PhoneInsert f={f} warm thumb={chars < 16 ? Math.sin(f * 1.1) * 8 : sent > 0 ? 0 : 6}><ChatSend chars={chars} sent={sent} f={f} /></PhoneInsert>} />
    <Wash c="#ffb070" o={0.06} /></AbsoluteFill>;
};
// E21 · 81.40 — "aceptando ayuda": the boxes again — this time she takes the other side; they carry one together
export const E21: React.FC = () => {
  const f = useCurrentFrame(); const lift = sm(f, 4, 20), bx = 625, by = 1380 - lift * 30;
  return <AbsoluteFill><S8 p="e21" bg={ROOM12} bgDepth={1} focus={0.7} vignette={0.24} keys={[{ f: 0, x: 640, y: 1200, zoom: 1.26 }, { f: 42, x: 640, y: 1196, zoom: 1.3, ease: 'linear' }]}
    bgExtra={<g><Daylight tod={0.45} curtain={0.95} warm={0.5} /><Mess level={0.4} /></g>}
    mg={<g>
      <StandingPerson id="el" x={440} y={1780} s={0.92} L={EL.L} O={EL.O} light={[-0.8, -0.5]} expr="smile" headFlip look={lookAt(440, 1000, 820, 1020)} blink={blinkOrganic(f, 3)} st={{ body: EL.body, handR: toBody(bx - 70, by - 50, 440, 1780, 0.92), handL: toBody(bx - 90, by - 10, 440, 1780, 0.92), gestR: 'open', gestL: 'open', lean: 2 }} f={f} seed={3} />
      <StandingPerson id="lu" x={820} y={1770} s={0.88} L={LU.L} O={LU.O} light={[-0.8, -0.5]} expr="laugh" look={lookAt(820, 1020, 440, 1000)} blink={blinkOrganic(f, 11)} st={{ body: LU.body, handL: toBody(bx + 70, by - 50, 820, 1770, 0.88), handR: toBody(bx + 90, by - 10, 820, 1770, 0.88), gestL: 'open', gestR: 'open', lean: -2 }} f={f} seed={11} />
      <g transform={`translate(${bx},${by + 50})`}><Boxes n={1} /></g></g>} />
    <DayGrade tod={0.45} curtain={0.95} warm={0.5} /></AbsoluteFill>;
};
// E22 · 82.60 — "y permitiendo que alguien te conozca poco a poco.": on the rooftop he shows her a photo of himself as a boy; she leans
// in to see; then they look up — and this time the eye contact holds
export const E22: React.FC = () => {
  const f = useCurrentFrame(); const A = at(82.6); const up = sm(f, A(84.0), A(84.5)); const ex = 400, cx = 690, ey = seatY(1580, 0.9), cy = seatY(1580, 0.88);
  return <S8 p="e22" bg={TERRACE} bgDepth={1} focus={0.5} vignette={0.24} keys={[{ f: 0, x: 540, y: 1180, zoom: 1.6 }, { f: 90, x: 540, y: 1170, zoom: 1.68, ease: 'linear' }]}
    mg={<g><Bench x={550} y={1760} part="back" />
      <SeatedPerson id="el" x={ex} y={ey} s={0.9} L={EL.L} O={EL.O} light={[0.5, -0.8]} expr={up > 0.5 ? 'smile' : 'calmConcern'} headFlip look={up > 0.5 ? lookAt(ex, ey - 770, cx, cy - 770) : [8, 14]} blink={blinkOrganic(f, 3)}
        pose={seatPose({ wrL: [-30, -330], wrR: [150, -470], gestL: 'relax', gestR: 'hold', lean: 0.3, headTilt: lerp(12, 2, up), breath: breathe(f, 3) })}
        front={<g transform="translate(160,-490) rotate(14)"><rect x={-36} y={-64} width={72} height={128} rx={10} fill="#16181c" stroke={INK7} strokeWidth={3} /><rect x={-30} y={-56} width={60} height={112} rx={4} fill="#e8b070" /><circle cx={0} cy={-6} r={16} fill="#2a1c14" /><rect x={-16} y={10} width={32} height={40} fill="#6a8aa8" /></g>} />
      <SeatedPerson id="lu" x={cx} y={cy} s={0.88} L={LU.L} O={LU.O} light={[0.5, -0.8]} expr={up > 0.5 ? 'smile' : 'moved'} look={up > 0.5 ? lookAt(cx, cy - 770, ex, ey - 770) : [-10, 14]} blink={blinkOrganic(f, 11)}
        pose={seatPose({ wrL: [-90, -360], wrR: [40, -320], gestL: 'relax', lean: -0.6, fwd: 0.35, headTilt: lerp(-16, -6, up), breath: breathe(f, 11) })} /></g>} />;
};
// E23 · 85.40 — "Porque ser independiente no significa tener que enfrentarte a todo en soledad.": the street, now — alone where it ended;
// the message sent, no answer yet; he looks down the street, toward the light
export const E23: React.FC = () => {
  const f = useCurrentFrame(); const A = at(85.4); const lookUp = sm(f, A(87.6), A(88.6));
  return <S8 p="e23" bg={STREET_DUSK} bgDepth={1} focus={0.7} vignette={0.32} keys={[{ f: 0, x: 420, y: 1500, zoom: 1.2 }, { f: 150, x: 520, y: 1380, zoom: 1.12, ease: 'inOutQuad' }]}
    mg={<StandingPerson id="el" x={300} y={2260} s={1.05} L={EL.L} O={{ ...EL.O, top: '#4a5a4a', topShade: '#2e3a2e', topLight: '#6a7a68', hood: undefined }} light={[0.8, -0.5]} expr="calmConcern" headFlip look={lookUp > 0.5 ? [12, -4] : [6, 16]} blink={blinkOrganic(f, 3)}
      st={{ body: EL.body, handR: [lerp(70, 110, lookUp), lerp(-640, -440, lookUp)], gestR: 'hold', handL: addP([-100, -420], sway(f, 3, 4)), gestL: 'relax', headTilt: lerp(14, 0, lookUp), hipShift: Math.sin(f * 0.02) * 8 }} f={f} seed={3}
      hold={lookUp < 0.5 ? <g transform="translate(-6,-30) rotate(-10)"><rect x={-24} y={-48} width={48} height={96} rx={8} fill="#16181c" stroke={INK7} strokeWidth={3} /><rect x={-19} y={-41} width={38} height={82} rx={3} fill="#cfe4f4" /></g> : undefined} />} />;
};
// E24 · 90.20 — PAST. "Y quizás esa persona a la que tanto extrañas nunca supo cuánto te importaba.": the last evening, under a lamp;
// she waits for a word; his eyes on his shoes; his mouth opens… closes; her sad smile; her hand on his arm; she turns
export const E24: React.FC = () => {
  const f = useCurrentFrame(); const A = at(90.2); const ask = sm(f, A(90.5), A(90.8)) * (1 - sm(f, A(91.6), A(91.9))), almost = sm(f, A(92.0), A(92.2)) * (1 - sm(f, A(92.6), A(92.8))), smile = sm(f, A(92.9), A(93.3)), touch = sm(f, A(93.2), A(93.6)) * (1 - sm(f, A(94.0), A(94.3))), turn = sm(f, A(94.2), A(94.6));
  const ex = 400, ey = 2120, es = 0.94, cx = 700, cy = 2100, cs = 0.9;
  return <AbsoluteFill><S8 p="e24" bg={STREET_DUSK} bgDepth={1} focus={0.4} vignette={0.36} keys={[{ f: 0, x: 550, y: 1320, zoom: 1.4 }, { f: 141, x: 550, y: 1320, zoom: 1.5, ease: 'linear' }]}
    mg={<g>
      <StandingPerson id="lu" x={cx} y={cy} s={cs} L={LU.L} O={LU.O} light={[0.2, -0.9]} expr={smile > 0.5 ? 'hurt' : 'listen'} headFlip={turn > 0.5} look={turn > 0.5 ? [10, 2] : lookAt(cx, cy - 1000, ex, ey - 1000)} talk={ask * Math.max(0, Math.sin(f * 0.55)) * 0.45} blink={blinkOrganic(f, 11)}
        st={{ body: LU.body, handL: touch > 0.05 ? toBody(lerp(cx - 150, ex + 90, touch), lerp(cy - 520, ey - 560, touch), cx, cy, cs) : [-80, -440], gestL: touch > 0.3 ? 'open' : 'relax', handR: [80, -440], gestR: 'relax', lean: -2 * ask, chest: turn * 8, headTilt: -6 + smile * 6 }} f={f} seed={11} />
      <StandingPerson id="el" x={ex} y={ey} s={es} L={EL.L} O={EL.O} light={[0.2, -0.9]} expr={almost > 0.3 ? 'hesitant' : 'hurt'} headFlip look={[4, 16]} talk={almost * 0.3} blink={blinkOrganic(f, 3, 0.4)}
        st={{ body: EL.body, handL: [-90, -430], handR: [100, -440], gestL: 'fist', gestR: 'relax', headTilt: 14, shrug: 8 }} f={f} seed={3} />
    </g>} />
    <PastGrade /></AbsoluteFill>;
};
// E25 · 94.90 — PAST. "Porque cada vez que quisiste decirle que se quedara,": she walks into the light; his hand rises — on "terminaste
// actuando" it comes down
export const E25: React.FC = () => {
  const f = useCurrentFrame(); const A = at(94.9); const walk = Math.max(0, f - 4), ly = lerp(1960, 1500, Math.min(1, walk / 110)), ls = streetScale(ly) * 0.95;
  const raise = sm(f, A(95.9), A(96.7)), lower = sm(f, A(97.9), A(98.6));
  return <AbsoluteFill><S8 p="e25" bg={STREET_DUSK} bgDepth={1} focus={0.7} vignette={0.34} keys={[{ f: 0, x: 600, y: 1300, zoom: 1.12 }, { f: 117, x: 600, y: 1260, zoom: 1.08, ease: 'linear' }]}
    mg={<g>
      <RimSil p="e25l" warm="#ffc080" dark="#3a2a2a" dx={-3}><StandingPerson id="lu" x={560 + Math.sin(walk * 0.02) * 6} y={ly} s={ls} L={LU.L} O={LU.O} light={[0, -1]} expr="neutral" look={[0, 0]} st={{ body: LU.body, walk: walkPhase(walk * 2.2), facing: -1, stride: 40, handL: [-60, -420] }} f={f} seed={11} /></RimSil>
      <StandingPerson id="el" x={860} y={2330} s={1.15} L={EL.L} O={EL.O} light={[-0.8, -0.5]} expr="hurt" wet={raise > 0.5} look={[-14, -4]} blink={blinkOrganic(f, 3, 0.5)}
        st={{ body: EL.body, handL: [lerp(lerp(-80, -240, raise), -90, lower), lerp(lerp(-430, -640, raise), -420, lower)], gestL: raise > 0.4 && lower < 0.6 ? 'open' : 'relax', handR: [100, -430], gestR: 'fist', chest: -4 * raise, headTilt: -4 + lower * 10, lean: -2 * raise }} f={f} seed={3} />
    </g>} />
    <PastGrade /></AbsoluteFill>;
};
// E26 · 98.60 — PAST. "…terminaste actuando como si no te importara que se fuera.": his face, close; behind him, out of focus, she
// becomes a dot of light; his lips part — the word is there — and close. A tear. Light.
export const E26: React.FC = () => {
  const f = useCurrentFrame(); const A = at(98.6); const part = sm(f, A(98.95), A(99.15)) * (1 - sm(f, A(99.45), A(99.7)));
  return <AbsoluteFill><S8 p="e26" bg={STREET_DUSK} bgDepth={1} focus={0.05} vignette={0.4} drift={0.03} keys={[{ f: 0, x: 860, y: 1250, zoom: 2.3 }, { f: 54, x: 860, y: 1256, zoom: 2.4, ease: 'linear' }]}
    mg={<g>
      <RimSil p="e26l" warm="#ffc080" dark="#3a2a2a" dx={-3}><StandingPerson id="lu" x={560} y={1440} s={streetScale(1440) * 0.95} L={LU.L} O={LU.O} light={[0, -1]} expr="neutral" look={[0, 0]} st={{ body: LU.body, walk: walkPhase(f * 2), facing: -1, stride: 40 }} f={f} seed={11} /></RimSil>
      <StandingPerson id="el" x={860} y={2330} s={1.15} L={EL.L} O={EL.O} light={[-0.8, -0.5]} expr="hurt" wet look={[-14, -2]} talk={part * 0.32} blink={f > 40 ? 0.3 : 0} st={{ body: EL.body, handL: [-90, -420], handR: [100, -430], gestR: 'fist', headTilt: 6 }} f={f} seed={3} />
    </g>} />
    <PastGrade /></AbsoluteFill>;
};
void Wash;
