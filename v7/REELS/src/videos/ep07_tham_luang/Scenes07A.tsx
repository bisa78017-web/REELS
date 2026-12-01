// Ep07 · Acto 1 (0 – 79.6 s): el hallazgo (cold open), el origen, la inundación, la búsqueda.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK7 } from '../../v7/GeometryV7';
import { SeatedPerson } from '../../v7/RigV7';
import { blinkAt, breathePose, crowdPose, StandingPerson, talkAt, walkPhase } from '../../v7/RigV7Motion';
import { BOYS, COACH, DIVER, DIVER2, OUT_DIVER } from '../../v8/CastV8';
import { Fern, JUNGLE, NatureDefs, KARST, LampBeam, LeafClump, LightRig, Pt, RainV8, Rock, rr, WaterV8 } from '../../v8/NatureV8';
import { ADULTS, CaveChamber, Entrance, FarRidges, Field, FloodPassage, MountainAerial, MountainSection, poly, SkyBG, Tod, Underwater, Camp } from '../../v8/SetsV8';
import { Dark, handW, Plaque, ramp, sec, smooth, Torch, V8 } from './Kit07';

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const DARKG = { dark: '#0b160e', mid: '#14261a', light: '#1e3826', hi: '#2c4a32' };

/** Diver surfacing: body below waterline rises; helmet lamp gives the beam origin. */
const surfacing = (f: number, x: number, waterY: number, s: number, delay: number) => {
  const rise = smooth(f, delay, delay + 46);
  const y = waterY + 760 * s - rise * 330 * s;
  const lamp: Pt = [x - 30 * s, y - 1130 * s];
  return { y, lamp, rise };
};

// S01 · 0.00 — "dos buzos emergieron del agua en el interior de una montaña"
export const S01: React.FC = () => {
  const f = useCurrentFrame(), p = 's01', W = 1360;
  const A = surfacing(f, 380, W, 0.62, 18), B = surfacing(f, 690, W, 0.5, 44);
  const sweep = smooth(f, 60, 180);
  const beams: LampBeam[] = [
    { x: A.lamp[0], y: A.lamp[1], tx: lerp(300, 620, sweep), ty: lerp(1100, 700, sweep), spread: 13, I: A.rise },
    { x: B.lamp[0], y: B.lamp[1], tx: lerp(800, 560, sweep), ty: lerp(1000, 640, sweep), spread: 11, I: B.rise * 0.9, warm: true },
  ];
  const divers = <g>
    <StandingPerson id="d1" x={380} y={A.y} s={0.62} L={DIVER} O={OUT_DIVER} expr="resolve" light={[0.3, -1]} look={[4, -10 + sweep * 4]} st={{ headTilt: -10 + sweep * 8, handR: [180, -760] }} blink={blinkAt(f, 2)} f={f} seed={1} wet />
    <StandingPerson id="d2" x={690} y={B.y} s={0.5} L={DIVER2} O={OUT_DIVER} expr="resolve" light={[0.3, -1]} look={[-6, -10]} headFlip st={{ headTilt: -8, handL: [-160, -720] }} blink={blinkAt(f, 5)} f={f} seed={2} wet />
  </g>;
  const water = <WaterV8 p={p} id={`${p}_wf`} clip={`M-200,${W + 8} L1300,${W + 8} L1300,2300 L-200,2300 Z`} y0={W + 8} y1={2050} x0={-200} x1={1300} f={f + 3} c={['#2c4442', '#1a2a28', '#0a1212']} flow={[0.3, 0.5]}
    contacts={[[380, W + 16, 130 * A.rise + 10], [690, W + 16, 110 * B.rise + 10]]} glints={[[520, W + 60, 260]]} />;
  return <V8 p={p} f={f} vignette={0.2} keys={[{ f: 0, x: 540, y: 1180, zoom: 1.3, rot: 1.5 }, { f: 190, x: 540, y: 1020, zoom: 1.08, rot: -0.5, ease: 'inOutCubic' }]}
    mg={<LightRig p={`${p}_L`} f={f} beams={beams} ambient={0.06} night={0.3} vol={0.16}
      scene={<FloodPassage p={p} f={f} waterY={W} seed={3} flow={0.3} front={<>{water}</>}>{divers}</FloodPassage>} />} />;
};

// S02 · 6.27 — "Frente a ellos, 13 personas los observaban desde una roca" (approved F2 staging, tilt-up reveal)
export const S02: React.FC = () => {
  const f = useCurrentFrame(), p = 's02';
  const beams: LampBeam[] = [{ x: 352, y: 1326, tx: lerp(420, 640, smooth(f, 0, 50)), ty: lerp(1400, 1180, smooth(f, 0, 50)), spread: 15, I: 1 }, { x: 508, y: 1368, tx: 830, ty: lerp(1200, 980, smooth(f, 10, 60)), spread: 12, I: 0.9, warm: true }];
  return <V8 p={p} f={f} keys={[{ f: 0, x: 420, y: 1500, zoom: 1.45, rot: 2 }, { f: 70, x: 600, y: 1080, zoom: 1.05, rot: -1.5, ease: 'inOutCubic' }, { f: 120, x: 610, y: 1060, zoom: 1.1, rot: -1.5 }]}
    mg={<CaveChamber p={p} f={f} mode="discovery" beams={beams} divers={2} look={smooth(f, 20, 60)} />} />;
};

// S03 · 9.83 — reverse angle from the ledge: the divers below, the flooded passage they came through
export const S03: React.FC = () => {
  const f = useCurrentFrame(), p = 's03', W = 1240;
  const wave = Math.sin(f * 0.25) * 60 * (1 - smooth(f, 30, 60));
  const point = smooth(f, 60, 80);
  const beams: LampBeam[] = [{ x: 470, y: W - 300, tx: 560, ty: 300, spread: 16, I: 0.85 }, { x: 700, y: W - 240, tx: lerp(640, 560, point), ty: lerp(240, 900, point), spread: 12, I: 0.8, warm: true }];
  const kidsBack = <g filter={`url(#${p}_silF)`}>
    {[0, 4, 9].map((i, k) => <StandingPerson key={i} id={`kb${i}`} x={[60, 1020, 860][k]} y={[2620, 2660, 2900][k]} s={0.8 * BOYS[i].s} L={BOYS[i].L} O={BOYS[i].O} expr="listen" light={[0, -1]} headFlip={k === 2} st={{ headTilt: -4 + Math.sin(f * 0.05 + k) * 3, hipShift: Math.sin(f * 0.04 + k) * 10 }} f={f} seed={k} />)}
  </g>;
  const divers = <g>
    <StandingPerson id="d1" x={470} y={W + 330} s={0.42} L={DIVER} O={OUT_DIVER} expr="moved" light={[0, -1]} look={[0, 6]} st={{ handR: [160 + wave, -1080], headTilt: 4 }} blink={blinkAt(f, 2)} talk={talkAt(f, 2, f < 60)} f={f} seed={1} wet />
    <StandingPerson id="d2" x={700} y={W + 300} s={0.38} L={DIVER2} O={OUT_DIVER} expr="resolve" light={[0, -1]} look={[lerp(0, -10, point), lerp(6, -4, point)]} headFlip st={{ handL: [lerp(-120, -300, point), lerp(-640, -900, point)], headTilt: 2 }} blink={blinkAt(f, 4)} f={f} seed={2} wet />
  </g>;
  const water = <WaterV8 p={p} id={`${p}_wf`} clip={`M-200,${W + 10} L1300,${W + 10} L1300,2300 L-200,2300 Z`} y0={W + 10} y1={2050} x0={-200} x1={1300} f={f} c={['#2c4442', '#1a2a28', '#0a1212']} flow={[0.3, 0.5]} contacts={[[470, W + 18, 70], [700, W + 18, 60]]} glints={[[560, W + 80, 240]]} />;
  return <V8 p={p} f={f} keys={[{ f: 0, x: 560, y: 1200, zoom: 1.15, rot: -1 }, { f: 70, x: 560, y: 1120, zoom: 1.05 }, { f: 160, x: 600, y: 860, zoom: 1.35, rot: 1, ease: 'inOutCubic' }]}
    mg={<LightRig p={`${p}_L`} f={f} beams={beams} ambient={0.08} night={0.3} vol={0.16} scene={<FloodPassage p={p} f={f} waterY={W} seed={9} flow={0.4} front={water}>{divers}</FloodPassage>} />}
    fg={<g>{kidsBack}</g>} fgDepth={1.4} />;
};

// S04 · 14.97 — aerial: 23 June 2018, northern Thailand (riders on the mountain road)
export const S04: React.FC = () => {
  const f = useCurrentFrame(), p = 's04';
  const road = 'M-200,1700 C200,1640 400,1560 560,1520 C760,1470 900,1430 1300,1400';
  return <V8 p={p} f={f} keys={[{ f: 0, x: 540, y: 820, zoom: 1.0 }, { f: 140, x: 560, y: 1080, zoom: 1.12, ease: 'inOutCubic' }]}
    bg={<g><SkyBG p={p} tod="day" f={f} /></g>} bgDepth={0.3}
    mg={<g>
      <MountainAerial p={p} f={f} tod="day" />
      <path d={road} stroke="#b9a684" strokeWidth={26} fill="none" />
      <path d={road} stroke="#e8dcc0" strokeWidth={3} fill="none" strokeDasharray="20 24" />
      {Array.from({ length: 5 }, (_, i) => { const t = ((f * 2.4 + i * 26) % 900) / 900; const x = lerp(-150, 1250, t); const y = 1700 - t * 300 - Math.sin(t * 3) * 30;
        return <g key={i} transform={`translate(${x},${y - 6})`}><circle cx={-10} cy={0} r={7} fill="none" stroke="#1a1a1a" strokeWidth={3} /><circle cx={10} cy={0} r={7} fill="none" stroke="#1a1a1a" strokeWidth={3} /><path d={`M-10,0 L0,-10 L10,0 M0,-10 L0,-${20 + Math.abs(Math.sin(f * 0.4 + i)) * 2}`} stroke={['#c0352f', '#2a5aa8', '#e8b830', '#2f8a4f', '#d8662a'][i]} strokeWidth={4} /><circle cx={0} cy={-26} r={4} fill="#5a3a2a" /></g>; })}
    </g>}
    overlay={<Plaque title="23 de junio de 2018" subtitle="Norte de Tailandia" at={18} />} />;
};

// S05 · 19.07 — the Wild Boars train; the coach claps and calls from the touchline
export const S05: React.FC = () => {
  const f = useCurrentFrame(), p = 's05';
  const clap = Math.abs(Math.sin(f * 0.35));
  return <V8 p={p} f={f} keys={[{ f: 0, x: 420, y: 1180, zoom: 1.2 }, { f: 130, x: 640, y: 1160, zoom: 1.12, ease: 'inOutQuad' }]}
    mg={<g>
      <Field p={p} f={f} tod="day" />
      <StandingPerson id="coach" x={900} y={1440} s={0.4 * COACH.s} L={COACH.L} O={COACH.O} expr="resolve" light={[-0.6, -0.8]} headFlip look={[-10, 0]} talk={talkAt(f, 3, Math.sin(f * 0.08) > 0)} blink={blinkAt(f, 4)} f={f} seed={4}
        st={{ handL: [-60 + clap * 40, -700], handR: [60 - clap * 40, -700], hipShift: Math.sin(f * 0.05) * 8 }} />
    </g>}
    overlay={<Plaque title="Los Jabalíes Salvajes" subtitle="Equipo de fútbol juvenil" at={66} />} />;
};

// S06 · 23.17 — the group walks to the cave, the coach leading (low-angle tracking)
export const S06: React.FC = () => {
  const f = useCurrentFrame(), p = 's06';
  const group = [-1, 0, 3, 5, 7, 2, 9, 11];
  const people = <g>{group.map((i, k) => {
    const s = i < 0 ? 0.42 * COACH.s : 0.36 * BOYS[i].s, dist = f * 2.2 + k * 3;
    const x = 820 + k * 90 - f * 2.5, y = 1480 + (k % 3) * 36;
    const L = i < 0 ? COACH : BOYS[i];
    return <StandingPerson key={k} id={`w${k}`} x={x} y={y} s={s} L={L.L} O={L.O} expr={i < 0 ? 'resolve' : k % 2 ? 'listen' : 'neutral'} light={[-0.6, -0.8]} headFlip look={[-8, k === 3 ? -6 : 0]}
      st={{ walk: walkPhase(dist / s * 0.9), facing: -1, stride: 70, handR: i < 0 ? [-180, -880] : undefined }} hold={i < 0 ? <Torch a={-170} on={false} /> : undefined} blink={blinkAt(f, k)} talk={talkAt(f, k, k === 2 || k === 5)} f={f} seed={k} />;
  })}</g>;
  return <V8 p={p} f={f} keys={[{ f: 0, x: 760, y: 1300, zoom: 1.2, rot: -1 }, { f: 90, x: 600, y: 1260, zoom: 1.15, rot: 0.5, ease: 'inOutQuad' }]}
    bg={<g><SkyBG p={p} tod="day" f={f} /><FarRidges p={p} tod="day" /></g>}
    mg={<Entrance p={p} f={f} tod="day" bikes people={people} />}
    overlay={<Plaque title="El entrenador" subtitle="25 años" at={36} />} />;
};

// S07 · 25.97 — Tham Luang: an enormous natural labyrinth under the mountain (section, route traced)
export const S07: React.FC = () => {
  const f = useCurrentFrame(), p = 's07';
  const trace = smooth(f, 70, 190);
  return <V8 p={p} f={f} keys={[{ f: 0, x: 420, y: 1080, zoom: 1.35 }, { f: 80, x: 460, y: 1120, zoom: 1.25 }, { f: 200, x: 640, y: 1180, zoom: 1.05, ease: 'inOutCubic' }]}
    bg={<g><SkyBG p={p} tod="day" f={f} /></g>} bgDepth={0.3}
    mg={<g>
      <MountainSection p={p} f={f} trace={trace} flood={0} />
      <circle cx={lerp(90, 980, trace)} cy={lerp(1520, 1290, trace) + Math.sin(trace * 30) * 12} r={10} fill="#fff2c4" opacity={trace > 0.01 && trace < 0.99 ? 1 : 0} />
    </g>}
    overlay={<Plaque title="Tham Luang" subtitle="Chiang Rai · Tailandia" at={12} />} />;
};

// S08 · 32.70 — "parecía una excursión más": torches, curiosity, a boy points at the formations
export const S08: React.FC = () => {
  const f = useCurrentFrame(), p = 's08';
  const kids = [{ i: 0, x: 300 }, { i: 6, x: 520 }, { i: 1, x: 760 }];
  const beams: LampBeam[] = kids.map((k, n) => { const h = handW(k.x + f * 1.2, 1680, 0.5, [150, -780]); return { x: h[0] + 40, y: h[1] - 10, tx: h[0] + (n - 1) * 260 + Math.sin(f * 0.06 + n) * 80, ty: h[1] - 260 + Math.cos(f * 0.05 + n) * 80, spread: 13, I: 0.9, warm: n === 1 }; });
  const ppl = <g>{kids.map((k, n) => {
    const x = k.x + f * 1.2, s = 0.5 * BOYS[k.i].s;
    return <StandingPerson key={n} id={`e${n}`} x={x} y={1680} s={s} L={BOYS[k.i].L} O={BOYS[k.i].O} expr={n === 1 ? 'startled' : 'listen'} light={[0.2, -1]} look={[4, -12]} st={{ walk: walkPhase((f * 1.2) / s), facing: 1, stride: 50, handR: [150, -780], handL: n === 1 ? [-120, -1150] : undefined, headTilt: -10 }}
      hold={<Torch a={-40} />} blink={blinkAt(f, n)} talk={talkAt(f, n, n === 1)} f={f} seed={n} />;
  })}</g>;
  return <V8 p={p} f={f} keys={[{ f: 0, x: 460, y: 1180, zoom: 1.1 }, { f: 70, x: 560, y: 1140, zoom: 1.12, ease: 'linear' }]}
    mg={<LightRig p={`${p}_L`} f={f} beams={beams} ambient={0.1} night={0.34} vol={0.12} scene={<FloodPassage p={p} f={f} waterY={1790} seed={5} flow={0.3} bank>{ppl}</FloodPassage>} />} />;
};

// S09 · 34.67 — "hasta que comenzó a llover" (approved F1 entrance, rain thickening, bikes left outside)
export const S09: React.FC = () => {
  const f = useCurrentFrame(), p = 's09';
  return <V8 p={p} f={f} keys={[{ f: 0, x: 540, y: 1100, zoom: 1.12 }, { f: 60, x: 560, y: 1060, zoom: 1.04, ease: 'inOutQuad' }]}
    bg={<g><SkyBG p={p} tod="rain" f={f} /><FarRidges p={p} tod="rain" /></g>}
    mg={<Entrance p={p} f={f} tod="rain" rain bikes />}
    fg={<g filter={`url(#${p}_dof)`}><Fern x={-60} y={2020} len={720} ang={-58} seed={11} g={DARKG} curl={0.4} /><Fern x={1160} y={2040} len={680} ang={-122} seed={17} g={DARKG} curl={-0.4} /></g>} />;
};

// S10 · 36.37 — the water rises and blocks the way back; the coach spreads his arms to hold the boys
export const S10: React.FC = () => {
  const f = useCurrentFrame(), p = 's10';
  const W = lerp(1720, 1420, smooth(f, 0, 90));
  const stop = smooth(f, 20, 40);
  const cs = 0.5 * COACH.s;
  const beams: LampBeam[] = [{ x: 560 - 220 * cs, y: 1720 - 760 * cs, tx: 300, ty: W - 40, spread: 14, I: 0.95 }, { x: 760, y: 1500, tx: 480, ty: W, spread: 10, I: 0.7, warm: true }];
  const ppl = <g>
    {[3, 8].map((i, k) => <StandingPerson key={i} id={`b${i}`} x={720 + k * 150} y={1560 + k * 30} s={0.38 * BOYS[i].s} L={BOYS[i].L} O={BOYS[i].O} expr="startled" light={[-0.4, -1]} headFlip look={[-10, 4]} st={{ hipShift: -10, lean: 4 * stop, handR: k ? [100, -900] : undefined }} hold={k ? <Torch a={-160} /> : undefined} blink={blinkAt(f, k)} f={f} seed={k} />)}
    <StandingPerson id="coach" x={560} y={1720} s={cs} L={COACH.L} O={COACH.O} expr="worried" light={[-0.4, -1]} headFlip look={[-10, 6]} st={{ handL: [-220, lerp(-560, -760, stop)], handR: [lerp(120, 260, stop), lerp(-560, -760, stop)], headTilt: 6 }} holdL={<Torch a={160} />} blink={blinkAt(f, 9)} talk={talkAt(f, 2, f > 30)} f={f} seed={9} />
  </g>;
  const water = <WaterV8 p={p} id={`${p}_wf`} clip={`M-200,${W + 30} C200,${W + 20} 600,${W + 40} 1300,${W + 30} L1300,2300 L-200,2300 Z`} y0={W + 30} y1={2050} x0={-200} x1={1300} f={f * 2} c={['#5a5a44', '#40402e', '#22241a']} flow={[1.6, 1]}
    contacts={[[560, W + 40, 80], [720, W + 40, 60]]} />;
  return <V8 p={p} f={f} keys={[{ f: 0, x: 520, y: 1380, zoom: 1.3, rot: -2 }, { f: 100, x: 540, y: 1320, zoom: 1.1, rot: 1, ease: 'inOutCubic' }]}
    mg={<LightRig p={`${p}_L`} f={f} beams={beams} ambient={0.12} night={0.34} vol={0.14} scene={<FloodPassage p={p} f={f} waterY={W} seed={13} murky flow={1.6} front={water} bank>{ppl}</FloodPassage>} />} />;
};

// S11 · 39.73 — forced deeper: wading waist-deep, the coach helps a boy up onto a higher ledge
export const S11: React.FC = () => {
  const f = useCurrentFrame(), p = 's11', W = 1420;
  const climb = smooth(f, 70, 140);
  const ledge = poly([[620, 1300], [760, 1250], [1000, 1240], [1300, 1260], [1300, 1500], [620, 1500]]);
  const order = [5, 10, 6, 2];
  const ppl = <g>
    <Rock p={p} id={`${p}_ld`} d={ledge} pal={{ ...KARST, base: '#6a5e50' }} seed={21} bbox={[620, 1240, 680, 260]} wet={0.9} streaks={3} ledges={1} light={[-0.6, -0.5]} rim="#ffe9c4" />
    {order.map((i, k) => {
      const s = 0.42 * BOYS[i].s, dist = f * 1.6 + k * 20, x = 120 + k * 110 + dist;
      const onLedge = k === 0;
      const y = onLedge ? lerp(W + 330 * s, 1262, climb) : W + 330 * s;
      return <StandingPerson key={i} id={`wd${i}`} x={onLedge ? lerp(560, 760, climb) : x} y={y} s={s} L={BOYS[i].L} O={BOYS[i].O} expr={onLedge ? 'resolve' : 'worried'} light={[-0.4, -1]} look={[8, -4]} wet
        st={onLedge ? { lean: lerp(18, 0, climb), handR: [200, lerp(-500, -700, climb)], handL: [lerp(120, -100, climb), lerp(-800, -600, climb)] } : { walk: walkPhase(dist / s * 0.5), facing: 1, stride: 34, handL: [-140, -560], handR: [140, -560] }}
        blink={blinkAt(f, i)} f={f} seed={i} />;
    })}
    <StandingPerson id="coach" x={520} y={W + 300 * 0.5 * COACH.s} s={0.5 * COACH.s} L={COACH.L} O={COACH.O} expr="resolve" light={[-0.4, -1]} look={[10, -6]} wet st={{ handR: [lerp(160, 240, climb), lerp(-700, -980, climb)], handL: [-150, -560], lean: 6 }} blink={blinkAt(f, 9)} f={f} seed={9} />
  </g>;
  const water = <WaterV8 p={p} id={`${p}_wf`} clip={`M-200,${W} L1300,${W} L1300,2300 L-200,2300 Z`} y0={W} y1={2050} x0={-200} x1={1300} f={f} c={['#4a5240', '#343a2c', '#181c14']} flow={[0.9, 0.6]} contacts={[[200, W + 6, 60], [330, W + 6, 60], [440, W + 6, 60], [520, W + 6, 80]]} />;
  const beams: LampBeam[] = [{ x: 470, y: 1040, tx: 820, ty: 1200, spread: 16, I: 1 }];
  return <V8 p={p} f={f} keys={[{ f: 0, x: 380, y: 1260, zoom: 1.2 }, { f: 150, x: 620, y: 1200, zoom: 1.15, rot: 1.5, ease: 'inOutQuad' }]}
    mg={<LightRig p={`${p}_L`} f={f} beams={beams} ambient={0.13} night={0.34} vol={0.14} scene={<FloodPassage p={p} f={f} waterY={W} seed={17} flow={0.9} front={water}>{ppl}</FloodPassage>} />} />;
};

// S12 · 44.80 — kilometres from the surface: pull back until the group is one small light in the dark
export const S12: React.FC = () => {
  const f = useCurrentFrame(), p = 's12';
  const fade = smooth(f, 40, 120);
  const beams: LampBeam[] = [{ x: 760, y: 1000, tx: 640, ty: 1200, spread: 22, I: 1 - fade * 0.4, warm: true }];
  return <V8 p={p} f={f} vignette={0.25} keys={[{ f: 0, x: 680, y: 1140, zoom: 1.55 }, { f: 125, x: 600, y: 1000, zoom: 1.0, ease: 'inOutCubic' }]}
    mg={<g>
      <CaveChamber p={p} f={f} mode="refuge" beams={beams} ambient={lerp(0.08, 0.02, fade)} />
      <Dark o={fade * 0.55} />
    </g>} />;
};

// S13 · 48.87 — families search at night with torches, calling the boys' names
export const S13: React.FC = () => {
  const f = useCurrentFrame(), p = 's13';
  const ppl = [{ a: 0, x: 140 }, { a: 1, x: 360 }, { a: 2, x: 640 }, { a: 5, x: 900 }].map((q, k) => {
    const s = 0.44, dist = f * 1.6, x = q.x + dist * 0.6, y = 1700 + (k % 2) * 60;
    const aim = Math.sin(f * 0.05 + k * 1.3);
    return { ...q, k, s, x, y, aim, hand: [180, -800] as Pt, dist };
  });
  const beams: LampBeam[] = ppl.map((q) => { const h = handW(q.x, q.y, q.s, q.hand); return { x: h[0] + 50, y: h[1], tx: h[0] + 200 + q.aim * 200, ty: 1250 + q.aim * 150, spread: 11, I: 0.95, warm: q.k % 2 === 0 }; });
  const people = <g>{ppl.map((q) => <StandingPerson key={q.k} id={`fm${q.k}`} x={q.x} y={q.y} s={q.s} L={ADULTS[q.a].L} O={ADULTS[q.a].O} expr="worried" light={[0.5, -0.8]} look={[8, -2]} st={{ walk: walkPhase(q.dist * 0.6 / q.s), facing: 1, stride: 56, handR: q.hand }} hold={<Torch a={-10 + q.aim * 20} />} blink={blinkAt(f, q.k)} talk={talkAt(f, q.k, (f + q.k * 20) % 60 < 30)} f={f} seed={q.k} />)}</g>;
  return <V8 p={p} f={f} keys={[{ f: 0, x: 480, y: 1380, zoom: 1.25, rot: 1 }, { f: 135, x: 640, y: 1300, zoom: 1.18, ease: 'linear' }]}
    bg={<g><SkyBG p={p} tod="night" f={f} /><FarRidges p={p} tod="night" /></g>}
    mg={<LightRig p={`${p}_L`} f={f} beams={beams} ambient={0.16} night={0.4} vol={0.22} scene={<Entrance p={p} f={f} tod="night" rain bikes={false} people={people} />} />} />;
};

// S14 · 53.23 — the bikes, found by torchlight by the entrance
export const S14: React.FC = () => {
  const f = useCurrentFrame(), p = 's14';
  const reach = smooth(f, 30, 70);
  const beams: LampBeam[] = [{ x: 820, y: 1260, tx: lerp(700, 270, smooth(f, 0, 40)), ty: lerp(1400, 1650, smooth(f, 0, 40)), spread: 12, I: 1 }];
  const people = <StandingPerson id="dad" x={880} y={1760} s={0.5} L={ADULTS[1].L} O={ADULTS[1].O} expr={reach > 0.5 ? 'startled' : 'worried'} light={[-0.3, -1]} headFlip look={[-10, 8]}
    st={{ handR: [-120, -1000], handL: [lerp(-140, -420, reach), lerp(-560, -700, reach)], lean: lerp(0, -10, reach), headTilt: 8 }} hold={<Torch a={-160} />} blink={blinkAt(f, 3)} f={f} seed={3} />;
  return <V8 p={p} f={f} keys={[{ f: 0, x: 420, y: 1600, zoom: 1.8, rot: -2 }, { f: 110, x: 560, y: 1500, zoom: 1.45, rot: 0, ease: 'inOutCubic' }]}
    bg={<g><SkyBG p={p} tod="night" f={f} /></g>}
    mg={<LightRig p={`${p}_L`} f={f} beams={beams} ambient={0.1} night={0.36} vol={0.2} scene={<Entrance p={p} f={f} tod="night" rain bikes people={people} />} />} />;
};

// S15 · 56.87 — a mother's face: the first sign that something terrible had happened
export const S15: React.FC = () => {
  const f = useCurrentFrame(), p = 's15';
  const up = smooth(f, 40, 70);
  const M = ADULTS[0];
  return <V8 p={p} f={f} vignette={0.3} keys={[{ f: 0, x: 540, y: 1000, zoom: 1.0 }, { f: 110, x: 520, y: 960, zoom: 1.12, ease: 'inOutQuad' }]}
    bg={<g filter={`url(#${p}_dof)`}><SkyBG p={p} tod="night" f={f} /><FarRidges p={p} tod="night" />{Array.from({ length: 8 }, (_, i) => <circle key={i} cx={100 + i * 130} cy={1250 + rr(i) * 80} r={20 + rr(i + 2) * 20} fill="#ffe2a0" opacity={0.35 + 0.2 * Math.sin(f * 0.1 + i)} />)}</g>} bgDepth={0.35}
    mg={<g>
      <StandingPerson id="mom" x={560} y={2620} s={1.55} L={M.L} O={M.O} expr={up > 0.5 ? 'worried' : 'calmConcern'} light={[-0.7, -0.6]} look={[-6, -2]} headFlip
        st={{ handR: [lerp(200, 40, up), lerp(-500, -1040, up)], handL: [-200, -520], headTilt: lerp(0, 6, up) }} blink={blinkAt(f, 5)} wet f={f} seed={5} />
      <RainV8 f={f} />
    </g>} />;
};

// S16 · 60.17 — the rescue operation grows: thousands of people from different countries
export const S16: React.FC = () => {
  const f = useCurrentFrame(), p = 's16';
  return <V8 p={p} f={f} keys={[{ f: 0, x: 540, y: 900, zoom: 1.0 }, { f: 140, x: 560, y: 1300, zoom: 1.25, ease: 'inOutCubic' }]}
    mg={<Camp p={p} f={f} tod="rain" crowd={20} rain />} />;
};

// S17 · 64.87 — some try to lower the water: pumps and hoses carried into the cave
export const S17: React.FC = () => {
  const f = useCurrentFrame(), p = 's17';
  const carry = (k: number) => { const d = f * 2 + k * 160; return { x: 1100 - d, y: 1700 + k * 30 }; };
  const people = <g>
    <path d={`M1300,${1660} C1000,1640 ${carry(0).x + 200},1600 ${carry(0).x},${1560} C${carry(1).x + 60},1560 ${carry(1).x},1580 ${carry(1).x - 120},1560 L520,1430`} stroke="#1d3a6a" strokeWidth={24} fill="none" />
    {[0, 1].map((k) => { const c = carry(k); return <StandingPerson key={k} id={`r${k}`} x={c.x} y={c.y} s={0.46} L={ADULTS[3 + k].L} O={ADULTS[3 + k].O} expr="resolve" light={[-0.6, -0.8]} headFlip look={[-8, 0]} st={{ walk: walkPhase(f * 2 / 0.46), facing: -1, stride: 60, handR: [60, -880], handL: [-60, -880], lean: 5 }} blink={blinkAt(f, k)} talk={talkAt(f, k, k === 1)} f={f} seed={k} />; })}
    {/* pump outlet: water gushing out into the stream */}
    <g transform="translate(900,1640)"><rect x={-60} y={-60} width={120} height={70} rx={10} fill="#c8402f" stroke={INK7} strokeWidth={5} /><circle cx={0} cy={-25} r={18} fill="#2a2c30" /></g>
    {Array.from({ length: 14 }, (_, i) => { const t = ((f * 0.06 + i / 14) % 1); return <ellipse key={i} cx={960 + t * 160} cy={1600 + t * t * 220} rx={12 + t * 20} ry={6 + t * 8} fill="#cfd8d0" opacity={0.7 - t * 0.5} />; })}
  </g>;
  return <V8 p={p} f={f} keys={[{ f: 0, x: 760, y: 1450, zoom: 1.35 }, { f: 70, x: 640, y: 1400, zoom: 1.3, ease: 'linear' }]}
    bg={<g><SkyBG p={p} tod="rain" f={f} /><FarRidges p={p} tod="rain" /></g>}
    mg={<Entrance p={p} f={f} tod="rain" rain bikes={false} people={people} />} />;
};

// S18 · 67.10 — others search for openings up on the mountain (climbers in the jungle)
export const S18: React.FC = () => {
  const f = useCurrentFrame(), p = 's18';
  const slope = poly([[-200, 2200], [-200, 1500], [200, 1300], [600, 1000], [900, 820], [1300, 700], [1300, 2200]]);
  return <V8 p={p} f={f} keys={[{ f: 0, x: 420, y: 1300, zoom: 1.15, rot: -3 }, { f: 80, x: 600, y: 1100, zoom: 1.2, rot: -1, ease: 'inOutQuad' }]}
    bg={<g><SkyBG p={p} tod="rain" f={f} /><FarRidges p={p} tod="rain" /></g>}
    mg={<g>
      <Rock p={p} id={`${p}_sl`} d={slope} pal={KARST} seed={5} bbox={[-200, 700, 1500, 1500]} moss={0.9} wet={0.6} streaks={10} ledges={4} light={[-0.6, -0.8]} />
      {Array.from({ length: 18 }, (_, i) => <LeafClump key={i} x={-150 + i * 80} y={1500 - i * 46 + rr(i) * 160} r={70 + rr(i) * 50} n={14} seed={i * 7} g={JUNGLE} sway={Math.sin(f * 0.06 + i) * 4} />)}
      <path d="M150,1480 C320,1360 460,1200 700,1040 C820,960 900,900 1000,850" stroke="#e8d27a" strokeWidth={4} fill="none" />
      {[0, 1, 2].map((k) => { const d = f * 0.9 + k * 150, t = Math.min(1, d / 700); const x = lerp(160, 900, t), y = lerp(1480, 900, t) - Math.sin(t * 3.14) * 40, A = ADULTS[[4, 6, 3][k]];
        return <StandingPerson key={k} id={`cl${k}`} x={x} y={y} s={0.38} L={A.L} O={A.O} expr="resolve" light={[-0.6, -0.8]} look={[8, -8]} st={{ walk: walkPhase(d / 0.38 * 0.7), facing: 1, stride: 44, lean: 14, handR: [200, -900] }} blink={blinkAt(f, k)} f={f} seed={k} />; })}
      <RainV8 f={f} />
    </g>} />;
};

// S19 · 69.73 — divers can barely advance: strong currents, murky water
export const S19: React.FC = () => {
  const f = useCurrentFrame(), p = 's19';
  return <V8 p={p} f={f} drift={0.5} keys={[{ f: 0, x: 520, y: 1000, zoom: 1.2, rot: -3 }, { f: 80, x: 560, y: 980, zoom: 1.3, rot: 2, ease: 'inOutQuad' }, { f: 165, x: 540, y: 1020, zoom: 1.22, rot: -2, ease: 'inOutQuad' }]}
    mg={<Underwater p={p} f={f * 2.4} divers={2} murk={0.85} />} />;
};

// S20 · 75.23 — days pass (time-lapse over the mountain: day → night → camp lights)
export const S20: React.FC = () => {
  const f = useCurrentFrame(), p = 's20';
  const night = smooth(f, 0, 40);
  return <V8 p={p} f={f} keys={[{ f: 0, x: 540, y: 980, zoom: 1.08 }, { f: 50, x: 540, y: 1000, zoom: 1.14 }]}
    mg={<g>
      <NatureDefs p={`${p}a`} f={f} /><NatureDefs p={`${p}b`} f={f} />
      <g opacity={1 - night}><SkyBG p={`${p}a`} tod="sunset" f={f * 6} /><MountainAerial p={`${p}a`} f={f} tod="sunset" /></g>
      <g opacity={night}><SkyBG p={`${p}b`} tod="night" f={f * 6} /><MountainAerial p={`${p}b`} f={f} tod="night" lights /></g>
    </g>} />;
};

// S21 · 76.67 — and nobody knew if anyone was still alive in there (night vigil at the entrance)
export const S21: React.FC = () => {
  const f = useCurrentFrame(), p = 's21';
  const hold = smooth(f, 20, 60);
  const people = <g>
    <StandingPerson id="m" x={300} y={1780} s={0.56} L={ADULTS[0].L} O={ADULTS[0].O} expr="worried" light={[0.4, -0.8]} look={[6, -6]} st={{ handR: [lerp(120, 220, hold), lerp(-560, -760, hold)], headTilt: lerp(0, 8, hold) }} blink={blinkAt(f, 1)} f={f} seed={1} />
    <StandingPerson id="d" x={430} y={1800} s={0.6} L={ADULTS[1].L} O={ADULTS[1].O} expr="downcast" light={[0.4, -0.8]} look={[4, -2]} st={{ handL: [lerp(-120, -240, hold), lerp(-560, -800, hold)], hipShift: -10 }} blink={blinkAt(f, 2)} f={f} seed={2} />
    <StandingPerson id="g" x={820} y={1760} s={0.5} L={ADULTS[2].L} O={ADULTS[2].O} expr="worried" light={[0.4, -0.8]} headFlip look={[-6, -4]} st={{ handL: [-40, -700], handR: [40, -700] }} blink={blinkAt(f, 3)} f={f} seed={3} />
  </g>;
  const beams: LampBeam[] = [{ x: 560, y: 820, tx: 560, ty: 1200, spread: 30, I: 0.75 }];
  return <V8 p={p} f={f} keys={[{ f: 0, x: 560, y: 1300, zoom: 1.3 }, { f: 90, x: 560, y: 1160, zoom: 1.15, ease: 'inOutQuad' }]}
    bg={<g><SkyBG p={p} tod="night" f={f} /><FarRidges p={p} tod="night" /></g>}
    mg={<LightRig p={`${p}_L`} f={f} beams={beams} ambient={0.18} night={0.4} vol={0.18} scene={<Entrance p={p} f={f} tod="night" bikes={false} people={people} />} />} />;
};

void crowdPose; void breathePose; void SeatedPerson; void ({} as Tod);
