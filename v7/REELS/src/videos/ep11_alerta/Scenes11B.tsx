// Ep11 — part B (52–97 s): the match cut into adult hypervigilance, apologising for nothing, guilt, pleasing everyone, the
// ripples of other people's emotions (and the faint one of his own), calm only when alone, love as an exam, the turn, secure
// bonds, time, professional help, a safe conversation, and the close with his younger self as a memory on the rug.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { INK7 } from '../../v7/GeometryV7';
import { SeatedPerson } from '../../v7/RigV7';
import { StandingPerson } from '../../v7/RigV7Motion';
import { lerp, sm, talkSt } from '../../v9/KitV9';
import { addP, blinkOrganic, breathe, gaze, seatPose, seatY, sway } from '../../v11/ActingV11';
import { FRIENDS } from '../../v11/CastV11';
import { BEDROOM, CAFE, KITCHEN_EVE, KITCHEN_GOLD, LIVING } from '../../v11/SetsV11';
import { CLARA, ELIAN, ELIAN_KID, NADIA } from '../../v12/CastV12';
import { HOME_DAY, HOME_DUSK, HOME_GOLD, OFFICE, THERAPY } from '../../v12/SetsV12';
import { Armchair, at, floorPose, INES, Laptop, MARCO, Mug, Notebook, Phone11, Plaque, Plate, RimSil, Ripple, S8, TableFG, ToyCar } from './Kit11';

const EL = ELIAN, CL = CLARA, KD = ELIAN_KID, NA = NADIA;
const Rain: React.FC<{ f: number }> = ({ f }) => <g>{Array.from({ length: 22 }, (_, i) => { const t = ((f * (0.012 + ((i * 37) % 10) * 0.001) + i * 0.137) % 1); return <path key={i} d={`M${-150 + ((i * 53) % 620)},${250 + t * 800} q-3,14 0,26`} stroke="#c8dcf0" strokeWidth={2.5} fill="none" opacity={0.45} />; })}</g>;

// C17 · 52.20 — match cut: from the boy's eye to the man's eye; pull out into a meeting where he reads every face. Plaque.
export const C17: React.FC = () => {
  const f = useCurrentFrame(); const A = at(52.2); const frown = sm(f, A(54.2), A(54.6));
  const tgt: [number, number] = f < A(53.6) ? [14, -10] : f < A(54.9) ? [16, -6] : [14, 2];
  return <S8 p="c17" bg={OFFICE} focus={0.4} vignette={0.32} keys={[{ f: 0, x: 312, y: 1252, zoom: 3.1 }, { f: A(53.4), x: 400, y: 1260, zoom: 1.7, ease: 'inOutCubic' }, { f: A(55.3), x: 760, y: 1220, zoom: 1.12, ease: 'inOutCubic' }, { f: A(56.4) + 4, x: 700, y: 1230, zoom: 1.1, ease: 'linear' }]}
    mg={<g>
      <StandingPerson id="ma" x={1160} y={1980} s={0.9} L={MARCO.L} O={MARCO.O} light={[-0.7, -0.7]} expr={frown > 0.5 ? 'resolve' : 'neutral'} look={[-12, 2]} talk={Math.max(0, Math.sin(f * 0.5)) * 0.5} blink={blinkOrganic(f, 71)} st={{ ...talkSt(f, 7, 0.7), body: MARCO.body }} f={f} seed={71} />
      <SeatedPerson id="na" x={760} y={2140} s={0.9} L={NA.L} O={NA.O} light={[-0.7, -0.7]} expr={frown > 0.5 ? 'calmConcern' : 'listen'} headFlip look={[12, -6]} blink={blinkOrganic(f, 41)} pose={seatPose({ wrL: addP([-40, -510], sway(f, 41, 4)), wrR: [60, -500], gestL: 'hold', headTilt: -4, shrug: frown * 6, breath: breathe(f, 41) })} />
      <SeatedPerson id="el" x={300} y={2160} s={1.0} L={EL.L} O={EL.O} light={[-0.7, -0.7]} expr="worried" headFlip look={gaze(f, 3, tgt, 1.3)} blink={blinkOrganic(f, 3, 0.1)} pose={seatPose({ wrL: [-40, -500], wrR: [60, -496], gestL: 'fist', gestR: 'relax', fwd: 0.2, headTilt: lerp(-4, 2, frown), shrug: 12 + frown * 6, breath: breathe(f, 3, 1.6, 0.7) })} />
    </g>}
    fg={<TableFG y={1700} c="#c8c4bc"><g transform="translate(560,1700)"><rect x={-110} y={-10} width={220} height={10} rx={3} fill="#f4f6f8" stroke={INK7} strokeWidth={2} /></g><g transform="translate(140,1700)"><Mug c="#e8ecf0" /></g></TableFG>} fgDepth={1.1}
    overlay={<Plaque title="Hipervigilancia" subtitle="Atención constante a posibles señales de amenaza" at={A(55.5)} />} />;
};
// C18 · 56.40 — "pidiendo perdón por cosas que no hiciste,": her papers slip from her own hands; he is the one apologising
export const C18: React.FC = () => {
  const f = useCurrentFrame(); const A = at(56.4); const slip = Math.max(0, f - A(57.5)), sorry = sm(f, A(58.4), A(58.8)) * (1 - sm(f, A(59.9), A(60.4))), puzzled = sm(f, A(59.1), A(59.5));
  return <S8 p="c18" bg={OFFICE} focus={0.6} vignette={0.28} keys={[{ f: 0, x: 600, y: 1300, zoom: 1.18 }, { f: 126, x: 640, y: 1290, zoom: 1.26, ease: 'inOutQuad' }]}
    mg={<g>
      <StandingPerson id="na" x={380} y={2000} s={0.9} L={NA.L} O={NA.O} light={[-0.7, -0.7]} expr={puzzled > 0.5 ? 'listen' : slip > 0 ? 'startled' : 'neutral'} headFlip look={[12, puzzled > 0.5 ? -2 : 10]} blink={blinkOrganic(f, 41)} talk={puzzled * Math.max(0, Math.sin(f * 0.6)) * 0.4}
        st={{ body: NA.body, handL: slip > 0 ? [lerp(-60, -120, Math.min(1, slip / 6)), -520] : [-40, -600], handR: puzzled > 0.5 ? [210, -560] : [60, -600], gestL: 'open', gestR: puzzled > 0.5 ? 'open' : 'hold', chest: slip > 0 ? 6 : 0, headTilt: puzzled * -8 }} f={f} seed={41} />
      {/* papers falling from her folder */}
      {slip > 0 ? [0, 1, 2].map((k) => { const t = Math.min(1, slip / (16 + k * 4)); return <rect key={k} x={360 + k * 40 + Math.sin(slip * 0.3 + k) * 30 * t} y={lerp(1450, 1985, t * t)} width={70} height={90} fill="#f4f6f8" stroke={INK7} strokeWidth={2} transform={`rotate(${lerp(0, 70 - k * 50, t)},${400 + k * 40},${lerp(1490, 2030, t * t)})`} />; }) : null}
      <StandingPerson id="el" x={790} y={2010} s={0.94} L={EL.L} O={EL.O} light={[-0.7, -0.7]} expr={sorry > 0.4 ? 'worried' : 'neutral'} look={sorry > 0.4 ? [-10, -2] : [-8, 10]} talk={sorry * Math.max(0, Math.sin(f * 0.7)) * 0.6} blink={blinkOrganic(f, 3)}
        st={{ body: EL.body, handL: [lerp(-80, -190, sorry), lerp(-430, -620, sorry)], handR: [lerp(100, 120, sorry), lerp(-430, -600, sorry)], gestL: sorry > 0.3 ? 'open' : 'relax', gestR: sorry > 0.3 ? 'open' : 'relax', chest: -12 * sorry, headTilt: 10 * sorry, shrug: 14 * sorry }} f={f} seed={3} />
    </g>} />;
};
// C19 · 60.40 — "sintiéndote culpable cuando alguien está molesto": home at night; she frowns at her laptop; he stops in the
// doorway with the shopping bag, reads her, and shrinks — it isn't about him
export const C19: React.FC = () => {
  const f = useCurrentFrame(); const A = at(60.4); const sigh = sm(f, A(60.9), A(61.4)), shrink = sm(f, A(61.6), A(62.4));
  return <S8 p="c19" bg={LIVING} bgDepth={1} focus={0.7} vignette={0.36} keys={[{ f: 0, x: 520, y: 1260, zoom: 1.12 }, { f: 78, x: 470, y: 1250, zoom: 1.2, ease: 'inOutQuad' }]}
    mg={<g>
      <SeatedPerson id="cl" x={840} y={seatY(1300, 0.84)} s={0.84} L={CL.L} O={CL.O} light={[0.6, -0.6]} expr={sigh > 0.5 ? 'resolve' : 'calmConcern'} look={[-2, 14]} blink={blinkOrganic(f, 11)}
        pose={seatPose({ wrL: [-60, -380], wrR: [60, -390 + Math.sin(f * 1.2) * 3], gestL: 'point', gestR: 'point', fwd: 0.5, headTilt: 12, shrug: -sigh * 6, breath: breathe(f, 11, 1, 1 + sigh) })} front={<g transform="translate(0,-330)"><Laptop /></g>} />
      <StandingPerson id="el" x={180} y={1860} s={0.9} L={EL.L} O={EL.O} light={[0.6, -0.6]} expr={shrink > 0.5 ? 'hurt' : 'calmConcern'} headFlip look={shrink > 0.5 ? [4, 14] : [12, 4]} blink={blinkOrganic(f, 3, shrink)}
        st={{ body: EL.body, handR: [110, -420], gestR: 'hold', handL: addP([-60, -460], sway(f, 3, 5)), gestL: 'relax', chest: -6 * shrink, headTilt: 10 * shrink, shrug: 10 * shrink }} f={f} seed={3}
        hold={<g transform="translate(0,10)"><path d="M-40,0 L40,0 L48,110 L-48,110 Z" fill="#e8dcc8" stroke={INK7} strokeWidth={3} /><path d="M-24,0 C-24,-30 24,-30 24,0" stroke={INK7} strokeWidth={4} fill="none" /><circle cx={-14} cy={-6} r={12} fill="#7ab04a" /><circle cx={12} cy={-10} r={10} fill="#e8a04a" /></g>} />
    </g>} />;
};
// C20 · 62.80 — "o intentando complacer a todos para evitar conflictos.": café — yes to the plan, yes to the other plan; a flicker
// of tension between two friends and his hands go up to smooth it; when nobody's looking, his smile drops
export const C20: React.FC = () => {
  const f = useCurrentFrame(); const A = at(62.8); const [F0, F1, F2] = FRIENDS; const tense = sm(f, A(64.0), A(64.3)) * (1 - sm(f, A(65.2), A(65.7))), placate = sm(f, A(64.3), A(64.6)) * (1 - sm(f, A(65.6), A(66.0))), drop = sm(f, A(65.9), A(66.4)), nod = Math.sin(f * 0.35) * 5 * (1 - drop);
  return <S8 p="c20" bg={CAFE} focus={0.5} vignette={0.25} keys={[{ f: 0, x: 540, y: 1380, zoom: 1.18 }, { f: A(65.8), x: 540, y: 1370, zoom: 1.24, ease: 'linear' }, { f: 130, x: 470, y: 1340, zoom: 1.5, ease: 'inOutCubic' }]}
    mg={<g>
      <SeatedPerson id="f1" x={130} y={2120} s={0.9} L={F1.L} O={F1.O} light={[-0.5, -0.8]} expr={tense > 0.5 ? 'resolve' : drop > 0.5 ? 'laugh' : 'smile'} look={[8, -2]} talk={tense * Math.max(0, Math.sin(f * 0.6)) * 0.5} blink={blinkOrganic(f, 22)} pose={seatPose({ wrL: [-90, -470], wrR: addP([120, -540], sway(f, 22, 10)), gestR: 'open', fwd: 0.2, headTilt: -4, breath: breathe(f, 22, 1 + drop) })} />
      <SeatedPerson id="f2" x={640} y={1940} s={0.72} L={F2.L} O={F2.O} light={[-0.5, -0.8]} expr={drop > 0.5 ? 'laugh' : 'smile'} look={[-8, 2]} blink={blinkOrganic(f, 21)} pose={seatPose({ wrL: [-60, -470], wrR: [40, -470], headTilt: 4, breath: breathe(f, 21) })} />
      <SeatedPerson id="el" x={440} y={2170} s={0.96} L={EL.L} O={EL.O} light={[-0.5, -0.8]} expr={drop > 0.5 ? 'downcast' : 'fakeSmile'} look={tense > 0.3 ? gaze(f, 3, [-6, 0], 4) : drop > 0.5 ? [2, 14] : [10, 0]} blink={blinkOrganic(f, 3)}
        pose={seatPose({ wrL: placate > 0.2 ? [lerp(-80, -200, placate), lerp(-480, -640, placate)] : [-80, -480], wrR: placate > 0.2 ? [lerp(40, 180, placate), lerp(-480, -650, placate)] : [40, -470], gestL: placate > 0.3 ? 'open' : 'hold', gestR: placate > 0.3 ? 'open' : 'fist', fwd: 0.2, headTilt: nod - 2, shrug: placate * 10, slump: drop * 0.4, breath: breathe(f, 3, 1.3, 1 + drop) })}
        front={placate < 0.2 ? <g transform="translate(-10,-470)"><Mug c="#5a7a8a" /></g> : undefined} />
      <SeatedPerson id="f0" x={820} y={2160} s={0.94} L={F0.L} O={F0.O} light={[-0.5, -0.8]} expr={tense > 0.5 ? 'resolve' : drop > 0.5 ? 'laugh' : 'smile'} headFlip look={[-8, 0]} talk={(1 - tense) * (1 - drop) * Math.max(0, Math.sin(f * 0.5)) * 0.5} blink={blinkOrganic(f, 23)}
        pose={seatPose({ wrL: [lerp(-160, -60, tense), lerp(-640, -480, tense)], wrR: [60, -480], gestL: 'hold', fwd: 0.4, headTilt: 6, breath: breathe(f, 23, 1 + drop) })} front={tense < 0.5 ? <g transform="translate(-160,-650)"><Phone11 glow={1} rot={14} s={0.8} /></g> : undefined} />
    </g>}
    fg={<TableFG y={1700} c="#b07a4a"><g transform="translate(300,1700)"><Mug c="#f4f0e8" /></g><g transform="translate(880,1700)"><Mug c="#e8a060" /></g></TableFG>} fgDepth={1.12} />;
};
// C21 · 66.80 — "Te vuelves tan bueno interpretando las emociones ajenas que terminas olvidando escuchar las propias.":
// alone on his bed; every message sends a coloured ripple and his face answers each one; then a faint ripple from his own
// chest — he never looks up. (Original metaphor: other people's emotions arrive loud and coloured; his own is a whisper.)
export const C21: React.FC = () => {
  const f = useCurrentFrame(); const A = at(66.8); const msgs = [A(67.0), A(67.9), A(68.6)], cols = ['#ffb060', '#b890f0', '#80d0a0'];
  const k = msgs.filter((m) => f >= m).length, face = (['calmConcern', 'worried', 'smile', 'worried'] as const)[k], lock = sm(f, A(70.9), A(71.2));
  return <AbsoluteFill><S8 p="c21" bg={BEDROOM} bgDepth={1} focus={0.5} vignette={0.45} keys={[{ f: 0, x: 380, y: 1200, zoom: 1.5 }, { f: 156, x: 380, y: 1220, zoom: 1.62, ease: 'linear' }]}
    mg={<g>
      <Rain f={f} />
      <SeatedPerson id="el" x={360} y={seatY(1390, 0.86)} s={0.86} L={EL.L} O={EL.O} light={[0.4, -0.6]} expr={face} headFlip look={[2, 14]} blink={blinkOrganic(f, 5, 0.3)}
        pose={seatPose({ wrL: addP([-20, -520], sway(f, 5, 3)), wrR: [50, -516], gestL: 'hold', gestR: lock > 0.5 ? 'hold' : 'point', fwd: 0.6, headTilt: 12, slump: 0.3, breath: breathe(f, 5, 1, 1) })} front={<g transform="translate(16,-520)"><Phone11 glow={1 - lock} rot={-8} s={0.85} /></g>} />
      {msgs.map((m, i) => <Ripple key={i} x={374} y={1162} f={f} t0={m} c={cols[i]} r={260} dur={46} w={6} />)}
      <Ripple x={350} y={1290} f={f} t0={A(69.9)} c="#9ac0ff" r={90} dur={60} w={3} />
    </g>} /></AbsoluteFill>;
};
// C22 · 71.80 — "confundir la tranquilidad con la ausencia de problemas": phone face down, he stands at the rainy window; only
// now, alone, do his shoulders drop. Wide, lots of empty room.
export const C22: React.FC = () => {
  const f = useCurrentFrame(); const A = at(71.8); const rel = sm(f, A(72.6), A(74.0));
  return <S8 p="c22" bg={BEDROOM} bgDepth={1} focus={0.9} vignette={0.42} keys={[{ f: 0, x: 500, y: 1150, zoom: 1.02 }, { f: 100, x: 470, y: 1140, zoom: 0.98, ease: 'linear' }]}
    mg={<g><Rain f={f + 60} />
      <StandingPerson id="el" x={300} y={1840} s={0.8} L={EL.L} O={EL.O} light={[-0.9, -0.3]} expr={rel > 0.5 ? 'moved' : 'calmConcern'} look={[-12, -4]} blink={rel > 0.6 && rel < 0.9 ? 1 : blinkOrganic(f, 5)}
        st={{ body: EL.body, handL: [-100, -420], handR: [100, -420], gestL: 'relax', gestR: 'relax', shrug: lerp(12, -8, rel), chest: -2, headTilt: lerp(0, -6, rel) }} f={f} seed={5} />
    </g>} />;
};
// C23 · 75.00 — "y el amor con la necesidad de ganártelo constantemente.": he serves dinner and waits for her verdict like an exam
export const C23: React.FC = () => {
  const f = useCurrentFrame(); const A = at(75.0); const bite = sm(f, A(75.6), A(76.0)) * (1 - sm(f, A(76.6), A(77.0))), nod = sm(f, A(78.0), A(78.4)), relief = sm(f, A(78.5), A(79.2));
  return <S8 p="c23" bg={KITCHEN_EVE} focus={0.6} vignette={0.32} keys={[{ f: 0, x: 560, y: 1320, zoom: 1.2 }, { f: A(77.8), x: 640, y: 1260, zoom: 1.42, ease: 'inOutQuad' }, { f: 146, x: 640, y: 1260, zoom: 1.44, ease: 'linear' }]}
    mg={<g>
      <SeatedPerson id="cl" x={330} y={2160} s={1.0} L={CL.L} O={CL.O} light={[0.1, -1]} expr={nod > 0.5 ? 'smile' : 'neutral'} headFlip look={nod > 0.5 ? [12, -4] : [4, 14]} blink={blinkOrganic(f, 11)}
        pose={seatPose({ wrL: [-40, -490], wrR: [lerp(60, 30, bite), lerp(-500, -760, bite)], gestR: 'hold', fwd: 0.3, headTilt: 6 + Math.sin(Math.max(0, f - A(78.0)) * 0.4) * 6 * nod * (1 - relief), breath: breathe(f, 11) })} />
      <StandingPerson id="el" x={820} y={2020} s={0.94} L={EL.L} O={EL.O} light={[0.1, -1]} expr={relief > 0.5 ? 'moved' : 'worried'} look={[-12, 4]} blink={relief > 0.2 ? blinkOrganic(f, 3) : 0}
        st={{ body: EL.body, handL: [-30, -560], handR: [30, -566], gestL: 'fist', gestR: 'relax', chest: lerp(-8, 0, relief), shrug: lerp(14, -4, relief), headTilt: 6 }} f={f} seed={3} />
    </g>}
    fg={<TableFG y={1690}><g transform="translate(360,1690)"><Plate /></g><g transform="translate(140,1690)"><Mug c="#c8d0dc" /></g></TableFG>} fgDepth={1.12} />;
};
// C24 · 79.60 — "Pero haber crecido de esa manera no determina…": the boy at the window of the old house; on "no determina"
// the dusk turns to warm afternoon light around him; his hand on the glass; his face opens
export const C24: React.FC = () => {
  const f = useCurrentFrame(); const A = at(79.6); const x = sm(f, A(80.8), A(82.2));
  const kid = (warm: boolean) => <SeatedPerson id={warm ? 'kw' : 'kc'} x={60} y={seatY(1290, 0.62)} s={0.62} L={KD.L} O={KD.O} light={warm ? [-0.9, -0.4] : [0.5, -0.7]} expr={warm ? 'moved' : 'calmConcern'} look={[-12, -8]} blink={blinkOrganic(f, 52)}
    pose={seatPose({ wrL: [lerp(-250, -290, x), lerp(-600, -660, x)], wrR: addP([40, -460], sway(f, 52, 5)), gestL: 'open', gestR: 'relax', fwd: -0.1, headTilt: -10, breath: breathe(f, 52, lerp(1.2, 0.7, x)) })} />;
  const shot = (bg: string, warm: boolean) => <S8 p={warm ? 'c24w' : 'c24c'} bg={bg} bgDepth={1} focus={0.6} vignette={0.34} keys={[{ f: 0, x: 80, y: 1050, zoom: 1.6 }, { f: 116, x: 70, y: 1020, zoom: 1.4, ease: 'inOutQuad' }]}
    mg={<g><rect x={-330} y={1290} width={620} height={40} fill="#6a4228" stroke={INK7} strokeWidth={4} /><rect x={-330} y={1330} width={620} height={300} fill="#5a3a24" />{kid(warm)}</g>} />;
  return <AbsoluteFill>{x < 1 ? shot(HOME_DUSK, false) : null}{x > 0 ? <AbsoluteFill style={{ opacity: x }}>{shot(HOME_DAY, true)}</AbsoluteFill> : null}</AbsoluteFill>;
};
// C25 · 83.30 — "Con vínculos seguros, tiempo": golden kitchen, low and close across the table: he talks slowly, she just listens
export const C25: React.FC = () => {
  const f = useCurrentFrame(); const g = Math.max(0, Math.sin(f * 0.18));
  return <S8 p="c25" bg={KITCHEN_GOLD} focus={0.5} vignette={0.22} keys={[{ f: 0, x: 600, y: 1420, zoom: 1.42, rot: 1 }, { f: 66, x: 560, y: 1410, zoom: 1.5, rot: 0, ease: 'linear' }]}
    mg={<g>
      <SeatedPerson id="el" x={330} y={2160} s={1.0} L={EL.L} O={EL.O} light={[0.5, -0.8]} expr="calmConcern" headFlip look={[-6, 6]} talk={Math.max(0, Math.sin(f * 0.4)) * 0.35} blink={blinkOrganic(f, 3)}
        pose={seatPose({ wrL: [-30, -480], wrR: [lerp(80, 150, g), lerp(-490, -560, g)], gestR: 'open', gestL: 'hold', lean: 0.3, fwd: 0.3, headTilt: 4, breath: breathe(f, 3, 1, 1.2) })} front={<g transform="translate(-40,-470)"><Mug c="#e8a04a" /></g>} />
      <SeatedPerson id="cl" x={800} y={2180} s={1.0} L={CL.L} O={CL.O} light={[0.5, -0.8]} expr="listen" look={[-10, 4]} blink={blinkOrganic(f, 11)} pose={seatPose({ wrL: [-80, -470], wrR: [20, -470], gestL: 'relax', gestR: 'relax', lean: -0.3, fwd: 0.4, headTilt: -8 + Math.sin(f * 0.1) * 3, breath: breathe(f, 11) })} />
    </g>}
    fg={<TableFG y={1690} c="#b07a4a"><g transform="translate(880,1700)"><Mug c="#f4f0e8" /></g></TableFG>} fgDepth={1.14} />;
};
// C26 · 85.30 — "y, cuando sea necesario, ayuda profesional,": a calm consulting room; he speaks with a hand on his chest; she listens
export const C26: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="c26" bg={THERAPY} bgDepth={1} focus={0.8} vignette={0.24} keys={[{ f: 0, x: 540, y: 1340, zoom: 1.06 }, { f: 80, x: 540, y: 1330, zoom: 1.12, ease: 'linear' }]}
    mg={<g>
      <Armchair x={230} y={1720} s={0.9} c="#9aa888" sh="#7a8a6a" part="back" />
      <Armchair x={850} y={1720} s={0.9} c="#c8a078" sh="#a88058" part="back" />
      <SeatedPerson id="el" x={230} y={seatY(1540, 0.86)} s={0.86} L={EL.L} O={EL.O} light={[0.2, -0.9]} expr="calmConcern" headFlip look={[12, 2]} talk={Math.max(0, Math.sin(f * 0.35)) * 0.35} blink={blinkOrganic(f, 3)}
        pose={seatPose({ wrL: [10, -560], wrR: [lerp(80, 140, Math.max(0, Math.sin(f * 0.15))), -470], gestL: 'open', gestR: 'relax', lean: 0.2, fwd: 0.2, headTilt: 4, breath: breathe(f, 3, 0.9, 1.3) })} />
      <SeatedPerson id="in" x={850} y={seatY(1540, 0.84)} s={0.84} L={INES.L} O={INES.O} light={[0.2, -0.9]} expr="listen" look={[-10, 2]} blink={blinkOrganic(f, 81)} pose={seatPose({ wrL: [-40, -380], wrR: [40, -390], gestL: 'hold', gestR: 'relax', lean: -0.2, fwd: 0.2, headTilt: -6 + Math.sin(f * 0.09) * 3, breath: breathe(f, 81, 0.7) })} front={<g transform="translate(0,-360)"><Notebook /></g>} />
      <Armchair x={230} y={1720} s={0.9} c="#9aa888" part="front" />
      <Armchair x={850} y={1720} s={0.9} c="#c8a078" part="front" />
    </g>} />;
};
// Shared golden sofa staging (C27–C29): seat top 1310 in HOME_GOLD.
const SOFA = 1310;
// C27 · 87.80 — "puedes aprender nuevas formas de relacionarte.": she asks; he takes a breath, then turns toward her, hands open
export const C27: React.FC = () => {
  const f = useCurrentFrame(); const A = at(87.8); const ask = sm(f, A(87.9), A(88.1)) * (1 - sm(f, A(88.6), A(88.8))), open = sm(f, A(88.8), A(89.8));
  return <S8 p="c27" bg={HOME_GOLD} bgDepth={1} focus={0.6} vignette={0.2} keys={[{ f: 0, x: 500, y: 1180, zoom: 1.42 }, { f: 78, x: 520, y: 1180, zoom: 1.5, ease: 'inOutQuad' }]}
    mg={<g>
      <SeatedPerson id="cl" x={720} y={seatY(SOFA, 0.82)} s={0.82} L={CL.L} O={CL.O} light={[0.4, -0.9]} expr="listen" look={[-12, 2]} talk={ask * Math.max(0, Math.sin(f * 0.6)) * 0.5} blink={blinkOrganic(f, 11)}
        pose={seatPose({ wrL: [-70, -470], wrR: [40, -470], gestL: 'relax', gestR: 'relax', lean: -0.35, fwd: 0.2, headTilt: -8, breath: breathe(f, 11, 0.7) })} />
      <SeatedPerson id="el" x={300} y={seatY(SOFA, 0.84)} s={0.84} L={EL.L} O={EL.O} light={[0.4, -0.9]} expr={open > 0.5 ? 'moved' : 'hesitant'} headFlip look={open > 0.4 ? [12, 2] : [6, 10]} talk={open * Math.max(0, Math.sin(f * 0.35)) * 0.4} blink={blinkOrganic(f, 3)}
        pose={seatPose({ wrL: [lerp(-40, 10, open), -470], wrR: [lerp(40, 150, open), lerp(-470, -520, open)], gestL: 'hold', gestR: open > 0.4 ? 'open' : 'fist', lean: 0.35 * open, fwd: 0.2, headTilt: lerp(8, 2, open), shrug: lerp(10, -4, open) + (f > A(88.5) && f < A(89.0) ? 8 : 0), breath: breathe(f, 3, lerp(1.4, 0.8, open), 1.4) })} />
    </g>} />;
};
// C28 · 90.20 — "Porque el amor no debería ser un examen que tienes que aprobar todos los días.": she leans her head on his
// shoulder; his eyes stop scanning and close; a breath out; the smallest smile
export const C28: React.FC = () => {
  const f = useCurrentFrame(); const A = at(90.2); const lean = sm(f, A(90.8), A(91.6)), close = sm(f, A(92.3), A(92.9));
  return <S8 p="c28" bg={HOME_GOLD} bgDepth={1} focus={0.3} vignette={0.22} drift={0.05} keys={[{ f: 0, x: 470, y: 1040, zoom: 1.9 }, { f: 108, x: 480, y: 1060, zoom: 2.0, ease: 'linear' }]}
    mg={<g>
      <SeatedPerson id="cl" x={lerp(720, 640, lean)} y={seatY(SOFA, 0.82)} s={0.82} L={CL.L} O={CL.O} light={[0.4, -0.9]} expr={lean > 0.5 ? 'smile' : 'listen'} look={[-10, 6]} blink={lean > 0.7 ? 0.85 : blinkOrganic(f, 11)}
        pose={seatPose({ wrL: [lerp(-70, -200, lean), lerp(-470, -500, lean)], wrR: [40, -470], gestL: 'relax', lean: lerp(-0.35, -1.3, lean), fwd: 0.1, headTilt: lerp(-8, -24, lean), breath: breathe(f, 11, 0.6) })} />
      <SeatedPerson id="el" x={300} y={seatY(SOFA, 0.84)} s={0.84} L={EL.L} O={EL.O} light={[0.4, -0.9]} expr={close > 0.5 ? 'smile' : 'moved'} headFlip look={close > 0.2 ? [6, 6] : gaze(f, 3, [10, 4], 2.5 * (1 - lean))} blink={Math.max(close * 0.92, blinkOrganic(f, 3))}
        pose={seatPose({ wrL: [-40, -470], wrR: [60, -470], gestL: 'hold', gestR: 'relax', lean: 0.15, fwd: 0, headTilt: lerp(2, 8, close), shrug: -close * 6, breath: breathe(f, 3, 0.6, 1.6) })} />
    </g>} />;
};
// C29 · 93.60 — "Y la tranquilidad no debería ser algo que solo encuentras cuando estás a solas.": pull back to the whole room;
// on the rug, his younger self (a memory: translucent, warm) plays with the red car — he looks up at the man; the man looks down
export const C29: React.FC = () => {
  const f = useCurrentFrame(); const A = at(93.6); const up = sm(f, A(94.9), A(95.4)), adult = sm(f, A(95.3), A(95.8)), drive = Math.sin(f * 0.07);
  return <S8 p="c29" bg={HOME_GOLD} bgDepth={1} focus={0.7} vignette={0.2} keys={[{ f: 0, x: 470, y: 1180, zoom: 1.6 }, { f: A(97.3), x: 520, y: 1380, zoom: 1.0, ease: 'inOutCubic' }]}
    mg={<g>
      <SeatedPerson id="cl" x={640} y={seatY(SOFA, 0.82)} s={0.82} L={CL.L} O={CL.O} light={[0.4, -0.9]} expr="smile" look={[-10, 6]} blink={0.85} pose={seatPose({ wrL: [-200, -500], wrR: [40, -470], gestL: 'relax', lean: -1.3, fwd: 0.1, headTilt: -24, breath: breathe(f, 11, 0.6) })} />
      <SeatedPerson id="el" x={300} y={seatY(SOFA, 0.84)} s={0.84} L={EL.L} O={EL.O} light={[0.4, -0.9]} expr="smile" headFlip look={adult > 0.5 ? [8, 16] : [6, 6]} blink={adult > 0.3 ? blinkOrganic(f, 3) : 0.85}
        pose={seatPose({ wrL: [-40, -470], wrR: [60, -470], gestL: 'hold', gestR: 'relax', lean: 0.15, headTilt: lerp(8, 14, adult), shrug: -6, breath: breathe(f, 3, 0.6, 1.6) })} />
      <ellipse cx={560} cy={1990} rx={300} ry={70} fill="#fff0c0" opacity={0.3} /><ellipse cx={560} cy={1840} rx={240} ry={260} fill="#ffe0a0" opacity={0.16} />
      <g opacity={0.6}><SeatedPerson id="ki" x={560} y={2060} s={0.6} L={KD.L} O={KD.O} light={[0.4, -0.9]} expr="smile" headFlip={up < 0.5} look={up > 0.5 ? [-10, -16] : [8, 16]} blink={blinkOrganic(f, 71)}
        pose={floorPose({ wrL: [60, -330], wrR: [150, -334 + drive * 4], gestL: 'relax', gestR: 'hold', fwd: lerp(0.7, 0.1, up), headTilt: lerp(14, -10, up), breath: breathe(f, 71, 0.8) })} front={<g transform={`translate(${190 + drive * 20},-20)`}><ToyCar s={0.8} /></g>} /></g>
    </g>} />;
};
