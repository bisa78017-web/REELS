// Ep07 · Acto 3 (171.3 – 234 s): la evacuación, los 13 a salvo, la cooperación, el recuerdo.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK7 } from '../../v7/GeometryV7';
import { blinkAt, StandingPerson, talkAt, walkPhase } from '../../v7/RigV7Motion';
import { BOYS, COACH, DIVER, OUT_DIVER } from '../../v8/CastV8';
import { LampBeam, LightRig, NatureDefs } from '../../v8/NatureV8';
import { ADULTS, Camp, CaveChamber, Entrance, FarRidges, Field, MountainAerial, SkyBG } from '../../v8/SetsV8';
import { Dark, Plaque, smooth, Torch, V8 } from './Kit07';

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const FPS = 30;

// S40 · 171.27 — 8 July: the evacuation begins; outside, families and medical teams wait
export const S40: React.FC = () => {
  const f = useCurrentFrame(), p = 's40';
  const people = <g>
    {[0, 1, 2].map((k) => <StandingPerson key={k} id={`fa${k}`} x={160 + k * 130} y={1760 + (k % 2) * 30} s={0.6} L={ADULTS[k].L} O={ADULTS[k].O} expr="worried" light={[-0.6, -0.8]} look={[10, -4]}
      st={{ handL: [-60, -720], handR: [60, -720], hipShift: Math.sin(f * 0.05 + k) * 10, headTilt: -4 }} blink={blinkAt(f, k)} talk={talkAt(f, k, k === 1 && f > 90)} f={f} seed={k} />)}
    {[0, 1].map((k) => { const d = f * 2.2; return <StandingPerson key={`m${k}`} id={`md${k}`} x={1100 - d + k * 120} y={1600} s={0.46} L={ADULTS[6 - k].L} O={{ ...ADULTS[5].O, top: '#6aa8a0', topShade: '#3e7a72', topLight: '#9ad0c6' }} expr="resolve" light={[-0.6, -0.8]} headFlip look={[-8, 0]}
      st={{ walk: walkPhase(d / 0.46), facing: -1, stride: 60, handR: [80, -560] }} blink={blinkAt(f, k + 4)} f={f} seed={k + 4} />; })}
  </g>;
  return <V8 p={p} f={f} keys={[{ f: 0, x: 540, y: 900, zoom: 1.0 }, { f: 190, x: 560, y: 1320, zoom: 1.2, ease: 'inOutCubic' }]}
    mg={<Camp p={p} f={f} tod="day" crowd={10} ambulance>{people}</Camp>}
    overlay={<Plaque title="8 de julio" subtitle="Comienza la evacuación" at={8} />} />;
};

// S41 · 177.87 — the ledge empties: four that day, four the next; five remain under the mountain
export const S41: React.FC = () => {
  const f = useCurrentFrame(), p = 's41';
  const t = f / FPS;
  const first = [10, 11, 7, 8], second = [9, 3, 4, 5];
  const gone1 = smooth(f, 20, 50), gone2 = smooth(f, 2.9 * FPS, 2.9 * FPS + 30);
  const missing = [...(gone1 > 0.5 ? first : []), ...(gone2 > 0.5 ? second : [])];
  const dip = Math.max(Math.sin(Math.PI * Math.min(1, gone1 * 1.0)) * (gone1 < 1 ? 1 : 0), Math.sin(Math.PI * Math.min(1, gone2)) * (gone2 < 1 ? 1 : 0));
  const beams: LampBeam[] = [{ x: 420, y: 1300, tx: 720, ty: 1100, spread: 20, I: 0.85 }, { x: 1000, y: 900, tx: 760, ty: 1200, spread: 22, I: 0.6, warm: true }];
  return <V8 p={p} f={f} keys={[{ f: 0, x: 720, y: 1000, zoom: 1.05 }, { f: 260, x: 680, y: 1180, zoom: 1.2, ease: 'inOutQuad' }]}
    mg={<g><CaveChamber p={p} f={f} mode="wait" beams={beams} ambient={0.06} missing={missing} divers={t < 5 ? 1 : 0} /><Dark o={dip * 0.85} /></g>}
    overlay={<>{f > 30 ? <Plaque title="Día 1 · 4 niños rescatados" at={34} y={170} /> : null}{f > 2.9 * FPS + 20 ? <Plaque title="Día 2 · otros 4" subtitle="Quedan 5 personas" at={Math.round(2.9 * FPS + 24)} y={300} /> : null}</>} />;
};

// S42 · 186.80 — 10 July, the final day: rescuers walk into the cave once more
export const S42: React.FC = () => {
  const f = useCurrentFrame(), p = 's42';
  const people = <g>{[0, 1, 2].map((k) => { const d = f * 2.4 + k * 60, s = 0.5 - k * 0.04; const A = k === 0 ? { L: DIVER, O: OUT_DIVER } : ADULTS[3 + k];
    return <StandingPerson key={k} id={`in${k}`} x={1100 - d} y={1560 + k * 40} s={s} L={A.L} O={A.O} expr="resolve" light={[-0.6, -0.8]} headFlip look={[-10, 0]} st={{ walk: walkPhase(d / s), facing: -1, stride: 60, handR: k === 0 ? [-160, -820] : undefined }} hold={k === 0 ? <Torch a={-170} /> : undefined} blink={blinkAt(f, k)} f={f} seed={k} />; })}</g>;
  return <V8 p={p} f={f} keys={[{ f: 0, x: 760, y: 1350, zoom: 1.3, rot: 1 }, { f: 100, x: 560, y: 1240, zoom: 1.15, rot: -1, ease: 'inOutQuad' }]}
    bg={<g><SkyBG p={p} tod="dawn" f={f} /><FarRidges p={p} tod="dawn" /></g>}
    mg={<Entrance p={p} f={f} tod="dawn" bikes={false} people={people} />}
    overlay={<Plaque title="10 de julio" subtitle="Última jornada del rescate" at={8} />} />;
};

// S43 · 190.10 — this time, when the teams came back, no one was left: the ledge is empty
export const S43: React.FC = () => {
  const f = useCurrentFrame(), p = 's43';
  const sw = smooth(f, 10, 150);
  const beams: LampBeam[] = [{ x: 352, y: 1326, tx: lerp(520, 1000, sw), ty: lerp(1200, 800, sw), spread: 14, I: 0.95 }];
  return <V8 p={p} f={f} keys={[{ f: 0, x: 560, y: 1200, zoom: 1.3 }, { f: 205, x: 700, y: 1000, zoom: 1.05, ease: 'inOutCubic' }]}
    mg={<CaveChamber p={p} f={f} mode="wait" beams={beams} ambient={0.04} missing={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]} coachOut divers={1} />} />;
};

// S44 · 196.93 — all thirteen are safe: relief among families and rescuers
export const S44: React.FC = () => {
  const f = useCurrentFrame(), p = 's44';
  const joy = smooth(f, 6, 26);
  const people = <g>
    <StandingPerson id="m" x={420} y={1800} s={0.7} L={ADULTS[0].L} O={ADULTS[0].O} expr={joy > 0.5 ? 'moved' : 'worried'} light={[-0.6, -0.8]} look={[10, -2]} st={{ handL: [lerp(-60, 120, joy), lerp(-720, -760, joy)], handR: [lerp(60, 300, joy), lerp(-720, -780, joy)], lean: joy * 6 }} blink={blinkAt(f, 1)} f={f} seed={1} />
    <StandingPerson id="d" x={640} y={1810} s={0.72} L={ADULTS[1].L} O={ADULTS[1].O} expr={joy > 0.5 ? 'moved' : 'worried'} light={[-0.6, -0.8]} headFlip look={[-10, -2]} st={{ handL: [lerp(-60, -300, joy), lerp(-720, -780, joy)], handR: [60, -720], lean: -joy * 6 }} blink={blinkAt(f, 2)} f={f} seed={2} />
    <StandingPerson id="r" x={900} y={1740} s={0.6} L={ADULTS[3].L} O={ADULTS[3].O} expr="moved" light={[-0.6, -0.8]} headFlip look={[-4, -8]} st={{ handL: [-160, lerp(-700, -1300, joy) + Math.sin(f * 0.3) * 30], handR: [160, lerp(-700, -1300, joy) + Math.cos(f * 0.3) * 30] }} talk={talkAt(f, 3, joy > 0.5)} blink={blinkAt(f, 3)} f={f} seed={3} />
  </g>;
  return <V8 p={p} f={f} keys={[{ f: 0, x: 600, y: 1360, zoom: 1.35 }, { f: 66, x: 560, y: 1300, zoom: 1.25, ease: 'outCubic' }]}
    mg={<Camp p={p} f={f} tod="day" crowd={12}>{people}</Camp>}
    overlay={<Plaque title="Los 13, a salvo" at={10} />} />;
};

// S45 · 198.93 — 17 days had passed since they disappeared (sunrise over the range)
export const S45: React.FC = () => {
  const f = useCurrentFrame(), p = 's45';
  return <V8 p={p} f={f} keys={[{ f: 0, x: 540, y: 1100, zoom: 1.15 }, { f: 110, x: 540, y: 880, zoom: 1.0, ease: 'inOutCubic' }]}
    bg={<SkyBG p={p} tod="dawn" f={f} />} bgDepth={0.3}
    mg={<MountainAerial p={p} f={f} tod="dawn" />}
    overlay={<Plaque title="17 días" subtitle="23 de junio – 10 de julio de 2018" at={20} />} />;
};

// S46 · 202.53 — an extraordinary demonstration of human cooperation (many uniforms, one camp)
export const S46: React.FC = () => {
  const f = useCurrentFrame(), p = 's46';
  const people = <g>{[3, 4, 5, 6, 7, 1].map((a, k) => <StandingPerson key={k} id={`c${k}`} x={150 + k * 160} y={1820 + (k % 2) * 40} s={0.62} L={ADULTS[a].L} O={ADULTS[a].O} expr={k % 2 ? 'moved' : 'resolve'} light={[-0.6, -0.8]} headFlip={k > 2} look={[k > 2 ? -8 : 8, 0]}
    st={{ handR: k === 2 ? [lerp(100, 320, smooth(f, 30, 50)), -720] : k === 3 ? [-320 + 0, -720] : undefined, handL: k === 3 ? [lerp(-100, -320, smooth(f, 30, 50)), -720] : undefined, hipShift: Math.sin(f * 0.05 + k) * 8 }}
    talk={talkAt(f, k, k === 0 || k === 5)} blink={blinkAt(f, k)} f={f} seed={k} />)}</g>;
  return <V8 p={p} f={f} keys={[{ f: 0, x: 540, y: 1000, zoom: 1.0 }, { f: 160, x: 560, y: 1420, zoom: 1.25, ease: 'inOutCubic' }]}
    mg={<Camp p={p} f={f} tod="sunset" crowd={16}>{people}</Camp>} />;
};

// S47 · 207.93 — three of the boys and their coach, stateless, received Thai citizenship
export const S47: React.FC = () => {
  const f = useCurrentFrame(), p = 's47';
  const give = smooth(f, 50, 90);
  const shirt = { top: '#f4f2ec', topShade: '#c8c4b8', topLight: '#ffffff', inner: '#f4f2ec', innerShade: '#c8c4b8' };
  const ids = [1, 7, 10];
  const scene = <g>
    <rect x={-400} y={-400} width={1900} height={2800} fill="#d9cdb4" />
    <rect x={-400} y={-400} width={1900} height={2800} filter={`url(#${p}_tex2)`} style={{ mixBlendMode: 'multiply' }} opacity={0.35} />
    {[160, 920].map((x) => <g key={x}><rect x={x - 110} y={420} width={220} height={520} fill="#f4ecd8" stroke="#8a7a5a" strokeWidth={10} /><path d={`M${x},420 L${x},940 M${x - 110},680 L${x + 110},680`} stroke="#8a7a5a" strokeWidth={6} /></g>)}
    <rect x={-400} y={1700} width={1900} height={900} fill="#8a6a4a" />
    <g transform="translate(540,1700)"><rect x={-260} y={-300} width={520} height={30} fill="#6a4a30" stroke={INK7} strokeWidth={5} /><rect x={-240} y={-270} width={480} height={270} fill="#7a5a3a" /></g>
    {ids.map((i, k) => <StandingPerson key={i} id={`cz${i}`} x={180 + k * 170} y={1900} s={0.62 * BOYS[i].s} L={BOYS[i].L} O={{ ...BOYS[i].O, ...shirt }} expr="moved" light={[-0.4, -0.8]} look={[10, 0]} st={{ handL: [-40, -620], handR: [40, -620], hipShift: Math.sin(f * 0.05 + k) * 6 }} blink={blinkAt(f, i)} f={f} seed={i} />)}
    <StandingPerson id="czc" x={700} y={1910} s={0.7 * COACH.s} L={COACH.L} O={{ ...COACH.O, ...shirt }} expr="moved" light={[-0.4, -0.8]} look={[10, 0]} st={{ handR: [lerp(120, 300, give), lerp(-600, -760, give)], handL: [-60, -620] }} blink={blinkAt(f, 12)} f={f} seed={12} />
    <StandingPerson id="off" x={960} y={1900} s={0.7} L={ADULTS[2].L} O={{ ...ADULTS[4].O }} expr="moved" light={[-0.4, -0.8]} headFlip look={[-10, 0]} st={{ handL: [lerp(-120, -260, give), lerp(-600, -760, give)], handR: [80, -560] }}
      holdL={<rect x={-40} y={-60} width={80} height={110} rx={6} fill="#e8d8a8" stroke={INK7} strokeWidth={4} />} talk={talkAt(f, 2, f < 50)} blink={blinkAt(f, 20)} f={f} seed={20} />
  </g>;
  const beams: LampBeam[] = [{ x: 160, y: 600, tx: 560, ty: 1500, spread: 30, I: 1, warm: true }, { x: 920, y: 600, tx: 760, ty: 1500, spread: 30, I: 0.9, warm: true }];
  return <V8 p={p} f={f} keys={[{ f: 0, x: 560, y: 1400, zoom: 1.2 }, { f: 145, x: 640, y: 1380, zoom: 1.35, ease: 'inOutQuad' }]}
    mg={<LightRig p={`${p}_L`} f={f} beams={beams} ambient={0.55} night={0.8} vol={0.1} scene={scene} />}
    overlay={<Plaque title="Ciudadanía tailandesa" subtitle="Tres de los niños y su entrenador" at={20} />} />;
};

// S48 · 212.83 — the memory of a rescuer who gave his life trying to save them (memorial at dusk)
export const S48: React.FC = () => {
  const f = useCurrentFrame(), p = 's48';
  const people = <StandingPerson id="vis" x={600} y={1660} s={0.5} L={ADULTS[4].L} O={ADULTS[4].O} expr="downcast" light={[-0.6, -0.8]} headFlip look={[-8, 8]} st={{ handL: [-40, -520], handR: [40, -520], headTilt: 10 + smooth(f, 40, 80) * 8 }} blink={blinkAt(f, 3)} f={f} seed={3} />;
  return <V8 p={p} f={f} vignette={0.25} keys={[{ f: 0, x: 380, y: 1520, zoom: 1.7 }, { f: 155, x: 420, y: 1460, zoom: 1.45, ease: 'inOutQuad' }]}
    bg={<g><SkyBG p={p} tod="sunset" f={f} /><FarRidges p={p} tod="sunset" /></g>}
    mg={<Entrance p={p} f={f} tod="sunset" bikes={false} memorial people={people} />} />;
};

// S49 · 218.07 — thirteen people had entered a mountain (the entrance, calm, pulling back)
export const S49: React.FC = () => {
  const f = useCurrentFrame(), p = 's49';
  return <V8 p={p} f={f} keys={[{ f: 0, x: 560, y: 1150, zoom: 1.35 }, { f: 65, x: 540, y: 1050, zoom: 1.0, ease: 'inOutCubic' }]}
    bg={<g><SkyBG p={p} tod="day" f={f} /><FarRidges p={p} tod="day" /></g>}
    mg={<Entrance p={p} f={f} tod="day" bikes />} />;
};

// S50 · 220.13 — specialists, volunteers, people from around the world, one shared goal (walking together at sunset)
export const S50: React.FC = () => {
  const f = useCurrentFrame(), p = 's50';
  const line = [3, 4, 7, 5, 6, 1, 0];
  const people = <g>{line.map((a, k) => { const s = 0.62 + (k % 2) * 0.04, d = f * 1.2; return <StandingPerson key={k} id={`l${k}`} x={90 + k * 150} y={1820 - d * 0.3 + (k % 2) * 30} s={s} L={ADULTS[a].L} O={ADULTS[a].O} expr={k % 3 ? 'resolve' : 'moved'} light={[0.6, -0.6]} look={[0, -2]} headFlip={k % 2 === 0}
    st={{ walk: walkPhase(d / s * 0.6), facing: 1, stride: 26 }} blink={blinkAt(f, k)} f={f} seed={k} />; })}</g>;
  return <V8 p={p} f={f} keys={[{ f: 0, x: 540, y: 1500, zoom: 1.25, rot: 0 }, { f: 220, x: 560, y: 1380, zoom: 1.05, rot: 0, ease: 'inOutQuad' }]}
    mg={<g><Field p={p} f={f} tod="sunset" play={false} />{people}</g>} />;
};

// S51 · 227.53 — survival can depend on those who refuse to stop looking for us (callback: a lamp finds the faces)
export const S51: React.FC = () => {
  const f = useCurrentFrame(), p = 's51';
  const sw = smooth(f, 10, 110);
  const beams: LampBeam[] = [{ x: 352, y: 1326, tx: lerp(200, 700, sw), ty: lerp(700, 1150, sw), spread: 14, I: 1 }];
  return <V8 p={p} f={f} vignette={0.25} keys={[{ f: 0, x: 520, y: 1180, zoom: 1.45 }, { f: 190, x: 640, y: 1100, zoom: 1.1, ease: 'inOutCubic' }]}
    mg={<CaveChamber p={p} f={f} mode="discovery" beams={beams} ambient={0.03} look={sw} />} />;
};

void NatureDefs; void MountainAerial;
