// Ep07 · Acto 2 (79.6 – 171.3 s): dentro de la montaña, el hallazgo, el dilema, la decisión médica, las cartas.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK7 } from '../../v7/GeometryV7';
import { SeatedPerson } from '../../v7/RigV7';
import { blinkAt, breathePose, StandingPerson, talkAt } from '../../v7/RigV7Motion';
import { BOYS, COACH, DIVER, DIVER2, OUT_DIVER, P_CROSSLEG } from '../../v8/CastV8';
import { CAVE, KARST, LampBeam, LightRig, Pt, RainV8, Rock, rr, WaterV8 } from '../../v8/NatureV8';
import { ADULTS, Camp, CaveChamber, Entrance, FarRidges, HARRIS, MountainAerial, MountainSection, poly, SkyBG, Underwater } from '../../v8/SetsV8';
import { P_HUG } from '../ep06_banco_rio/Cast';
import { Case, Dark, Dust, Plaque, smooth, Torch, V8 } from './Kit07';

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Close cave backdrop: dark wet wall with lobes, a ceiling lip and optional drip point. */
const CaveClose: React.FC<{ p: string; f: number; drip?: Pt; seed?: number }> = ({ p, f, drip, seed = 1 }) => (
  <g>
    <rect x={-400} y={-400} width={1900} height={2800} fill="#0a0b0b" />
    <Rock p={p} id={`${p}_cw`} d={poly([[-400, -400], [1500, -400], [1500, 2400], [-400, 2400]])} pal={CAVE} seed={seed * 7} bbox={[-400, -400, 1900, 2800]} wet={0.8} streaks={16} strata={-8} ledges={4} light={[-0.6, 0.4]} />
    <Rock p={p} id={`${p}_cl`} d={`M-400,-400 L1500,-400 L1500,380 C1200,${470 + seed * 10} 980,420 760,520 C600,590 520,470 380,520 C200,580 40,460 -400,520 Z`} pal={{ ...CAVE, base: '#5e5246' }} seed={seed * 11} bbox={[-400, -400, 1900, 980]} wet={0.9} streaks={8} ledges={1} light={[-0.6, 0.6]} rim="#ffe9c4" />
    {drip ? <g>
      <path d={`M${drip[0] - 40},${drip[1] - 80} C${drip[0] - 20},${drip[1] - 20} ${drip[0] - 8},${drip[1]} ${drip[0]},${drip[1] + 14} C${drip[0] + 8},${drip[1]} ${drip[0] + 20},${drip[1] - 20} ${drip[0] + 40},${drip[1] - 80} Z`} fill="#6e6252" />
      {Array.from({ length: 2 }, (_, k) => { const t = ((f + k * 22) % 44) / 44; return <ellipse key={k} cx={drip[0]} cy={drip[1] + 18 + t * t * 700} rx={7} ry={11} fill="#e4eeee" opacity={t < 0.95 ? 0.95 : 0} />; })}
    </g> : null}
  </g>
);

// S22 · 79.63 — the coach, trained as a Buddhist monk, uses meditation to keep the boys calm
export const S22: React.FC = () => {
  const f = useCurrentFrame(), p = 's22';
  const beams: LampBeam[] = [{ x: 300, y: 1300, tx: 560, ty: 1200, spread: 26, I: 0.55 + Math.sin(f * 0.07) * 0.03, warm: true }];
  return <V8 p={p} f={f} keys={[{ f: 0, x: 600, y: 1150, zoom: 1.05, rot: -2 }, { f: 200, x: 560, y: 1250, zoom: 1.45, rot: 1, ease: 'inOutCubic' }]}
    mg={<CaveChamber p={p} f={f} mode="meditate" beams={beams} ambient={0.06} extraLit={<Dust f={f} x={380} y={1000} w={420} h={400} n={40} />} />} />;
};

// S23 · 86.33 — they drank the water dripping from the rocks and tried to save their strength
export const S23: React.FC = () => {
  const f = useCurrentFrame(), p = 's23';
  const B = BOYS[1], B2 = BOYS[5];
  const sip = smooth(f, 50, 70) * (1 - smooth(f, 95, 115));
  const beams: LampBeam[] = [{ x: 980, y: 1650, tx: 520, ty: 1100, spread: 24, I: 0.8, warm: true }];
  const scene = <g>
    <CaveClose p={p} f={f} drip={[520, 560]} seed={2} />
    <SeatedPerson id="k1" x={520} y={2140} s={1.15} L={B.L} O={B.O} light={[0.6, 0.2]} expr={sip > 0.5 ? 'neutral' : 'worried'} look={[0, -12 + sip * 8]} blink={Math.max(sip * 0.9, blinkAt(f, 1))}
      pose={breathePose({ ...P_HUG, hands: 'free', elL: [-120, -500], wrL: [-30, lerp(-640, -560, sip)], elR: [110, -500], wrR: [30, lerp(-640, -560, sip)], headTilt: lerp(14, -4, sip) }, f, 3, 1.2)} />
    <SeatedPerson id="k2" x={1010} y={1980} s={0.8} L={B2.L} O={B2.O} light={[0.6, 0.2]} expr="downcast" headFlip look={[-6, 8]} blink={0.75} pose={breathePose({ ...P_HUG, headTilt: -16 }, f, 7, 2)} />
  </g>;
  return <V8 p={p} f={f} keys={[{ f: 0, x: 520, y: 700, zoom: 1.35 }, { f: 60, x: 520, y: 1100, zoom: 1.1, ease: 'inOutCubic' }, { f: 140, x: 640, y: 1200, zoom: 1.04, ease: 'inOutQuad' }]}
    mg={<LightRig p={`${p}_L`} f={f} beams={beams} ambient={0.08} night={0.32} vol={0.15} scene={scene} />} />;
};

// S24 · 91.07 — far from their families, not knowing when they would see daylight again
export const S24: React.FC = () => {
  const f = useCurrentFrame(), p = 's24';
  const B = BOYS[4];
  const up = smooth(f, 30, 90);
  const beams: LampBeam[] = [{ x: 140, y: 1500, tx: 560, ty: 1000, spread: 20, I: 0.65, warm: true }];
  const scene = <g>
    <CaveClose p={p} f={f} seed={4} />
    <StandingPerson id="k4" x={560} y={2700} s={1.75} L={B.L} O={B.O} light={[-0.7, 0.3]} expr={up > 0.6 ? 'moved' : 'downcast'} look={[2, lerp(8, -14, up)]} blink={blinkAt(f, 4)}
      st={{ headTilt: lerp(10, -12, up), handL: [-260, -520], handR: [240, -520], hipShift: Math.sin(f * 0.04) * 6 }} f={f} seed={4} />
  </g>;
  return <V8 p={p} f={f} vignette={0.3} keys={[{ f: 0, x: 540, y: 1000, zoom: 1.0, rot: 1 }, { f: 120, x: 540, y: 880, zoom: 1.12, rot: -1, ease: 'inOutQuad' }]}
    mg={<LightRig p={`${p}_L`} f={f} beams={beams} ambient={0.07} night={0.3} vol={0.12} scene={scene} />} />;
};

// S25 · 95.27 — 2 July: British divers Rick Stanton and John Volanthen push beyond any point reached before
export const S25: React.FC = () => {
  const f = useCurrentFrame(), p = 's25';
  return <V8 p={p} f={f} keys={[{ f: 0, x: 360, y: 1040, zoom: 1.25, rot: -2 }, { f: 230, x: 780, y: 1000, zoom: 1.1, rot: 1, ease: 'inOutQuad' }]}
    mg={<Underwater p={p} f={f} divers={2} murk={0.55} />}
    overlay={<><Plaque title="2 de julio" at={4} y={170} />{f > 40 ? <Plaque title="Rick Stanton · John Volanthen" subtitle="Buzos británicos" at={40} y={300} /> : null}</>} />;
};

// S26 · 102.80 — surfacing, their lamps sweep across the rocks (over the shoulder)
export const S26: React.FC = () => {
  const f = useCurrentFrame(), p = 's26';
  const sw = smooth(f, 6, 92);
  const beams: LampBeam[] = [{ x: 352, y: 1326, tx: lerp(150, 560, sw), ty: lerp(700, 1150, sw), spread: 13, I: 1 }, { x: 508, y: 1368, tx: lerp(260, 700, sw), ty: lerp(560, 1000, sw), spread: 11, I: 0.85, warm: true }];
  return <V8 p={p} f={f} keys={[{ f: 0, x: 330, y: 1560, zoom: 1.6, rot: 3 }, { f: 95, x: 420, y: 1300, zoom: 1.32, rot: 0, ease: 'inOutCubic' }]}
    mg={<CaveChamber p={p} f={f} mode="refuge" beams={beams} divers={2} ambient={0.03} look={0} />} />;
};

// S27 · 105.87 — there they were: the twelve and their coach. All thirteen alive.
export const S27: React.FC = () => {
  const f = useCurrentFrame(), p = 's27';
  const beams: LampBeam[] = [{ x: 352, y: 1326, tx: lerp(640, 760, smooth(f, 60, 140)), ty: lerp(1180, 900, smooth(f, 60, 140)), spread: 15, I: 1 }, { x: 508, y: 1368, tx: lerp(830, 600, smooth(f, 40, 120)), ty: 980, spread: 13, I: 0.95, warm: true }];
  return <V8 p={p} f={f} keys={[{ f: 0, x: 640, y: 1300, zoom: 1.7, rot: -2 }, { f: 90, x: 720, y: 1080, zoom: 1.2, rot: 0, ease: 'inOutCubic' }, { f: 170, x: 700, y: 1060, zoom: 1.0, rot: 1, ease: 'inOutQuad' }]}
    mg={<CaveChamber p={p} f={f} mode="discovery" beams={beams} divers={2} look={1} />}
    overlay={f > 40 ? <Plaque title="12 niños + 1 entrenador" subtitle="Los 13, con vida" at={44} /> : null} />;
};

// S28 · 111.57 — but that joy didn't last: the coach's face, the relief fading into worry
export const S28: React.FC = () => {
  const f = useCurrentFrame(), p = 's28';
  const fade = smooth(f, 20, 60);
  const beams: LampBeam[] = [{ x: 120, y: 1700, tx: 560, ty: 1050, spread: 18, I: 0.95 }];
  const scene = <g>
    <CaveClose p={p} f={f} seed={6} />
    <StandingPerson id="coachC" x={560} y={2700} s={1.7 * COACH.s} L={COACH.L} O={COACH.O} light={[-0.7, 0.4]} expr={fade > 0.5 ? 'worried' : 'moved'} look={[lerp(-6, 6, fade), lerp(-2, 10, fade)]} blink={blinkAt(f, 8)}
      st={{ headTilt: lerp(-4, 10, fade), handL: [-260, -520], handR: [240, -520] }} f={f} seed={8} />
  </g>;
  return <V8 p={p} f={f} vignette={0.3} keys={[{ f: 0, x: 540, y: 980, zoom: 1.0 }, { f: 75, x: 560, y: 930, zoom: 1.12, ease: 'inOutQuad' }]}
    mg={<LightRig p={`${p}_L`} f={f} beams={beams} ambient={0.06} night={0.3} vol={0.14} scene={scene} />} />;
};

// S29 · 113.93 — kilometres of flooded passages between them and the surface
export const S29: React.FC = () => {
  const f = useCurrentFrame(), p = 's29';
  return <V8 p={p} f={f} keys={[{ f: 0, x: 900, y: 1300, zoom: 1.5 }, { f: 110, x: 420, y: 1300, zoom: 1.2, ease: 'inOutCubic' }]}
    bg={<g><SkyBG p={p} tod="rain" f={f} /></g>} bgDepth={0.3}
    mg={<MountainSection p={p} f={f} trace={1} flood={smooth(f, 0, 100)} chamberGlow={0.6 + 0.4 * Math.sin(f * 0.15)} />} />;
};

// S30 · 117.73 — many of the boys couldn't even swim: a boy at the water's edge steps back
export const S30: React.FC = () => {
  const f = useCurrentFrame(), p = 's30';
  const back = smooth(f, 30, 60);
  const B = BOYS[6], W = 1700;
  const beams: LampBeam[] = [{ x: 960, y: 1100, tx: 520, ty: 1800, spread: 22, I: 0.85, warm: true }];
  const scene = <g>
    <CaveClose p={p} f={f} seed={8} />
    <Rock p={p} id={`${p}_ed`} d={poly([[-400, W - 20], [200, W - 60], [700, W - 50], [1500, W - 10], [1500, W + 120], [-400, W + 120]])} pal={{ ...CAVE, base: '#4e4438' }} seed={33} bbox={[-400, W - 60, 1900, 180]} wet={0.6} streaks={3} ledges={1} light={[0.6, -0.8]} />
    <StandingPerson id="k6" x={lerp(560, 500, back)} y={W - 40} s={0.62 * B.s} L={B.L} O={B.O} light={[0.6, -0.6]} expr={back > 0.5 ? 'startled' : 'worried'} look={[4, 14]} blink={blinkAt(f, 6)}
      st={{ headTilt: 14, lean: lerp(6, -6, back), handL: [-220, -560], handR: [lerp(200, 140, back), lerp(-560, -820, back)], walk: back * 2.4, facing: -1, stride: 30 }} f={f} seed={6} />
    <WaterV8 p={p} id={`${p}_w`} clip={`M-400,${W + 100} L1500,${W + 100} L1500,2600 L-400,2600 Z`} y0={W + 100} y1={2500} x0={-400} x1={1500} f={f} c={['#24383a', '#142224', '#060c0c']} flow={[0.2, 0.4]} glints={[[520, W + 260, 300]]} />
  </g>;
  return <V8 p={p} f={f} keys={[{ f: 0, x: 540, y: 1420, zoom: 1.12, rot: -1 }, { f: 80, x: 540, y: 1480, zoom: 1.25, rot: 1, ease: 'inOutQuad' }]}
    mg={<LightRig p={`${p}_L`} f={f} beams={beams} ambient={0.06} night={0.3} vol={0.15} scene={scene} reflect={{ y0: W + 100, clip: `M-400,${W + 100} L1500,${W + 100} L1500,2600 L-400,2600 Z`, node: <g /> , o: 0.4 }} />} />;
};

// S31 · 120.33 — oxygen was falling and more rain was expected: a rescuer looks up at the clouds
export const S31: React.FC = () => {
  const f = useCurrentFrame(), p = 's31';
  const look = smooth(f, 10, 50);
  return <V8 p={p} f={f} keys={[{ f: 0, x: 540, y: 820, zoom: 1.05 }, { f: 115, x: 560, y: 1100, zoom: 1.15, ease: 'inOutCubic' }]}
    bg={<g><SkyBG p={p} tod="rain" f={f * 3} />{Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={-200 + i * 300 + f * 1.4} cy={200 + i * 30} rx={340} ry={110} fill="#3a444a" opacity={0.7} filter={`url(#${p}_soft)`} />)}</g>} bgDepth={0.3}
    mg={<g><MountainAerial p={p} f={f} tod="rain" /><RainV8 f={f} /></g>}
    fg={<StandingPerson id="r" x={860} y={2500} s={1.3} L={ADULTS[3].L} O={ADULTS[3].O} expr="worried" light={[-0.6, -0.8]} headFlip look={[-6, lerp(0, -14, look)]} st={{ headTilt: lerp(0, -14, look), handR: [lerp(200, 80, look), lerp(-560, -1080, look)] }} blink={blinkAt(f, 2)} wet f={f} seed={2} />} fgDepth={1.2} />;
};

// S32 · 124.20 — waiting months didn't seem safe either: water creeping toward the ledge
export const S32: React.FC = () => {
  const f = useCurrentFrame(), p = 's32';
  const beams: LampBeam[] = [{ x: 820, y: 900, tx: 600, ty: 1300, spread: 24, I: 0.6, warm: true }];
  return <V8 p={p} f={f} keys={[{ f: 0, x: 600, y: 1100, zoom: 1.12 }, { f: 75, x: 560, y: 1500, zoom: 1.3, ease: 'inOutCubic' }]}
    mg={<CaveChamber p={p} f={f} mode="wait" beams={beams} ambient={0.05} />} />;
};

// S33 · 126.67 — Saman Kunan, former Thai Navy diver and volunteer, lost his life (sober memorial)
export const S33: React.FC = () => {
  const f = useCurrentFrame(), p = 's33';
  const step = smooth(f, 60, 130), bow = smooth(f, 140, 180) * (1 - smooth(f, 220, 250));
  const people = <g>
    {[0, 1, 2].map((k) => <StandingPerson key={k} id={`n${k}`} x={560 + k * 170} y={1640 + (k % 2) * 30} s={0.5} L={ADULTS[4].L} O={ADULTS[4].O} expr="downcast" light={[-0.6, -0.8]} headFlip look={[-6, 6]}
      st={{ handL: [-40, -520], handR: [40, -520], headTilt: 10 + bow * 8, lean: -bow * 6 }} blink={blinkAt(f, k + 2)} f={f} seed={k} />)}
    <StandingPerson id="vol" x={lerp(1000, 420, step)} y={1700} s={0.52} L={ADULTS[5].L} O={ADULTS[5].O} expr="downcast" light={[-0.6, -0.8]} headFlip look={[-8, 8]}
      st={{ walk: step * 9, facing: -1, stride: 60, handL: [lerp(-120, -260, smooth(f, 130, 150)), lerp(-600, -420, smooth(f, 130, 150))], headTilt: 10 + bow * 10 }}
      holdL={<g><path d="M0,0 L-10,-120" stroke="#2f6a2f" strokeWidth={8} /><circle cx={-10} cy={-130} r={26} fill="#f4f0e2" stroke={INK7} strokeWidth={4} /></g>} blink={blinkAt(f, 9)} f={f} seed={9} />
  </g>;
  return <V8 p={p} f={f} vignette={0.22} keys={[{ f: 0, x: 380, y: 1460, zoom: 1.5, rot: -1 }, { f: 260, x: 520, y: 1400, zoom: 1.2, rot: 0, ease: 'inOutQuad' }]}
    bg={<g><SkyBG p={p} tod="sunset" f={f} /><FarRidges p={p} tod="sunset" /></g>}
    mg={<Entrance p={p} f={f} tod="sunset" bikes={false} memorial people={people} />}
    overlay={<Plaque title="Saman Kunan" subtitle="Exbuzo de la Marina tailandesa · voluntario" at={20} />} />;
};

// S34 · 135.50 — if even an experienced diver could die... how to bring out 12 boys? (planning table)
export const S34: React.FC = () => {
  const f = useCurrentFrame(), p = 's34';
  const people = <g>
    <StandingPerson id="o1" x={300} y={1720} s={0.62} L={ADULTS[4].L} O={ADULTS[4].O} expr="worried" light={[-0.6, -0.8]} look={[8, 10]} st={{ handR: [240 + Math.sin(f * 0.1) * 30, -560], lean: 8 }} talk={talkAt(f, 1, f < 70)} blink={blinkAt(f, 1)} f={f} seed={1} />
    <StandingPerson id="o2" x={780} y={1720} s={0.6} L={ADULTS[6].L} O={ADULTS[6].O} expr="calmConcern" light={[-0.6, -0.8]} headFlip look={[-8, 10]} st={{ handL: [-200, -580], handR: [lerp(120, 60, smooth(f, 70, 90)), lerp(-560, -1020, smooth(f, 70, 90))] }} talk={talkAt(f, 2, f > 80)} blink={blinkAt(f, 2)} f={f} seed={2} />
    <StandingPerson id="o3" x={560} y={1640} s={0.5} L={ADULTS[3].L} O={ADULTS[3].O} expr="listen" light={[-0.6, -0.8]} look={[0, 12]} st={{ headTilt: 10, handL: [-60, -760], handR: [60, -760] }} blink={blinkAt(f, 3)} f={f} seed={3} />
  </g>;
  return <V8 p={p} f={f} keys={[{ f: 0, x: 540, y: 1480, zoom: 1.45, rot: 2 }, { f: 145, x: 540, y: 1420, zoom: 1.25, rot: -1, ease: 'inOutQuad' }]}
    mg={<Camp p={p} f={f} tod="rain" crowd={6} table rain>{people}</Camp>} />;
};

// S35 · 140.37 — Richard Harris, Australian anaesthetist with cave-diving experience
export const S35: React.FC = () => {
  const f = useCurrentFrame(), p = 's35';
  const turn = smooth(f, 150, 190);
  const people = <g>
    <StandingPerson id="harris" x={420} y={1900} s={0.85} L={HARRIS.L} O={HARRIS.O} expr={turn > 0.5 ? 'resolve' : 'listen'} light={[-0.6, -0.8]} look={[lerp(8, -4, turn), 0]} headFlip={turn > 0.5}
      st={{ handR: [180, -600], handL: [-180, lerp(-560, -760, turn)], hipShift: Math.sin(f * 0.04) * 8 }} talk={talkAt(f, 4, f > 200)} blink={blinkAt(f, 4)} f={f} seed={4} />
    <StandingPerson id="nv" x={800} y={1880} s={0.8} L={ADULTS[4].L} O={ADULTS[4].O} expr="calmConcern" light={[-0.6, -0.8]} headFlip look={[-8, 0]} st={{ handL: [-200, lerp(-600, -820, smooth(f, 30, 60))], handR: [140, -560] }} talk={talkAt(f, 5, f < 150)} blink={blinkAt(f, 5)} f={f} seed={5} />
  </g>;
  return <V8 p={p} f={f} keys={[{ f: 0, x: 600, y: 1350, zoom: 1.15 }, { f: 290, x: 520, y: 1260, zoom: 1.4, ease: 'inOutQuad' }]}
    mg={<Camp p={p} f={f} tod="rain" crowd={8} rain>{people}</Camp>}
    overlay={<Plaque title="Richard Harris" subtitle="Anestesiólogo australiano · buzo de cuevas" at={20} />} />;
};

// S36 · 150.17 — an exceptional medical intervention, by specialists (sober: a tent, closed cases, a team deciding)
export const S36: React.FC = () => {
  const f = useCurrentFrame(), p = 's36';
  const nod = Math.sin(f * 0.08) * smooth(f, 100, 140) * (1 - smooth(f, 160, 180));
  const scene = <g>
    <rect x={-400} y={-400} width={1900} height={2800} fill="#1e2622" />
    <path d="M-400,300 L540,40 L1500,300 L1500,1700 L-400,1700 Z" fill="#7e8c7e" />
    <path d="M-400,300 L540,40 L1500,300 L1500,1700 L-400,1700 Z" filter={`url(#${p}_tex2)`} style={{ mixBlendMode: 'multiply' }} opacity={0.4} />
    <path d="M-400,300 L540,40 L1500,300" stroke="#8a968a" strokeWidth={14} fill="none" />
    {[-100, 540, 1180].map((x) => <rect key={x} x={x - 10} y={x === 540 ? 40 : 200} width={20} height={1700} fill="#6a706a" />)}
    <rect x={-400} y={1700} width={1900} height={900} fill="#4a4a42" />
    <rect x={-400} y={1700} width={1900} height={900} filter={`url(#${p}_tex2)`} style={{ mixBlendMode: 'multiply' }} opacity={0.6} />
    <g transform="translate(540,1640)"><rect x={-380} y={-20} width={760} height={30} fill="#9a9a94" stroke={INK7} strokeWidth={5} /><path d="M-360,10 L-360,220 M360,10 L360,220" stroke="#5a5a56" strokeWidth={12} /></g>
    <Case x={260} y={1620} w={170} /><Case x={470} y={1620} w={140} c="#e8e4da" /><Case x={680} y={1620} w={170} c="#2a5aa8" /><Case x={860} y={1620} w={120} />
    {/* folded stretchers leaning against the canvas, empty */}
    {[1180, 1260].map((x, k) => <g key={k} transform={`translate(${x},1700) rotate(${-8 + k * 4})`}><rect x={-30} y={-760} width={60} height={760} rx={10} fill="#d8662a" stroke={INK7} strokeWidth={5} /><path d="M-30,-700 L30,-700 M-30,-60 L30,-60" stroke={INK7} strokeWidth={5} /></g>)}
    <g transform={`translate(540,${360 + Math.sin(f * 0.05) * 6})`}><path d="M0,-320 L0,0" stroke="#222" strokeWidth={4} /><path d="M-60,0 L60,0 L40,40 L-40,40 Z" fill="#3a3d44" stroke={INK7} strokeWidth={4} /><ellipse cx={0} cy={44} rx={30} ry={8} fill="#fff6d0" /></g>
    <StandingPerson id="harris" x={300} y={1960} s={0.78} L={HARRIS.L} O={HARRIS.O} expr="resolve" light={[0, -1]} look={[10, 6]} st={{ headTilt: 6 + nod * 6, handR: [220, -640], handL: [-160, -580] }} talk={talkAt(f, 1, f > 20 && f < 110)} blink={blinkAt(f, 1)} f={f} seed={1} />
    <StandingPerson id="doc" x={790} y={1960} s={0.74} L={ADULTS[6].L} O={{ ...ADULTS[5].O, top: '#6aa8a0', topShade: '#3e7a72', topLight: '#9ad0c6' }} expr="calmConcern" light={[0, -1]} headFlip look={[-10, 6]} st={{ handL: [-220, -620], handR: [120, -580], headTilt: 8 }} talk={talkAt(f, 2, f > 120)} blink={blinkAt(f, 2)} f={f} seed={2} />
    <StandingPerson id="nv" x={560} y={1900} s={0.62} L={ADULTS[4].L} O={ADULTS[4].O} expr="listen" light={[0, -1]} look={[0, 8]} st={{ handL: [-40, -540], handR: [40, -540], headTilt: 10 }} blink={blinkAt(f, 3)} f={f} seed={3} />
  </g>;
  return <V8 p={p} f={f} keys={[{ f: 0, x: 540, y: 1400, zoom: 1.3 }, { f: 100, x: 420, y: 1350, zoom: 1.4, ease: 'inOutQuad' }, { f: 200, x: 640, y: 1380, zoom: 1.35, ease: 'inOutQuad' }]}
    mg={<g>{scene}<radialGradient id={`${p}_lamp`} cx="0.5" cy="0.3" r="0.6"><stop offset="0" stopColor="#ffd9a0" stopOpacity={0.45} /><stop offset="1" stopColor="#ffd9a0" stopOpacity={0} /></radialGradient><rect x={-400} y={200} width={1900} height={2000} fill={`url(#${p}_lamp)`} style={{ mixBlendMode: 'soft-light' }} /><rect x={-400} y={-400} width={1900} height={2900} fill="#0a0c10" opacity={0.18} /></g>} />;
};
void LightRig;

// S37 · 156.83 — a desperate situation, no guarantees: night camp, ambulances ready, a mother praying
export const S37: React.FC = () => {
  const f = useCurrentFrame(), p = 's37';
  const M = ADULTS[0];
  return <V8 p={p} f={f} keys={[{ f: 0, x: 600, y: 1200, zoom: 1.05 }, { f: 185, x: 560, y: 1300, zoom: 1.2, ease: 'inOutQuad' }]}
    mg={<Camp p={p} f={f} tod="night" crowd={10} ambulance rain />}
    fg={<StandingPerson id="mom" x={260} y={2550} s={1.3} L={M.L} O={M.O} expr="worried" light={[0.6, -0.6]} look={[8, -4]} st={{ handL: [-30, lerp(-760, -880, smooth(f, 20, 60))], handR: [30, lerp(-760, -880, smooth(f, 20, 60))], headTilt: 8 }} blink={Math.max(smooth(f, 80, 100) * 0.9, blinkAt(f, 5))} wet f={f} seed={5} />} fgDepth={1.25} />;
};

// S38 · 162.97 — the boys write letters to their families, trying to reassure them
export const S38: React.FC = () => {
  const f = useCurrentFrame(), p = 's38';
  const beams: LampBeam[] = [{ x: 420, y: 980, tx: 700, ty: 1200, spread: 26, I: 0.85, warm: true }, { x: 1040, y: 980, tx: 820, ty: 1240, spread: 20, I: 0.6 }];
  return <V8 p={p} f={f} keys={[{ f: 0, x: 800, y: 1180, zoom: 1.7, rot: -1 }, { f: 135, x: 660, y: 1200, zoom: 1.5, rot: 1, ease: 'inOutQuad' }]}
    mg={<CaveChamber p={p} f={f} mode="write" beams={beams} ambient={0.07} />} />;
};

// S39 · 167.50 — their coach also wrote one, apologising to the parents
export const S39: React.FC = () => {
  const f = useCurrentFrame(), p = 's39';
  const beams: LampBeam[] = [{ x: 860, y: 1500, tx: 520, ty: 1500, spread: 22, I: 0.9, warm: true }];
  const scene = <g>
    <CaveClose p={p} f={f} seed={9} />
    <SeatedPerson id="coachW" x={520} y={2160} s={1.1 * COACH.s} L={COACH.L} O={COACH.O} light={[0.7, 0.2]} expr="downcast" look={[0, 14]} blink={blinkAt(f, 3)}
      pose={breathePose({ ...P_CROSSLEG, hands: 'free', elL: [-150, -300], wrL: [-50, -300], elR: [130, -290], wrR: [30, -306 + Math.sin(f * 0.45) * 6], headTilt: -16 }, f, 2, 1.5)}
      front={<g transform="translate(-10,-300) rotate(-6)"><rect x={-90} y={-50} width={180} height={110} fill="#f4f0e2" stroke={INK7} strokeWidth={4} />{[0, 1, 2, 3, 4].map((r) => <path key={r} d={`M-74,${-32 + r * 18} l${Math.min(140, 20 + ((f * 1.6 - r * 26) > 0 ? (f * 1.6 - r * 26) : 0))},0`} stroke="#3a4a7a" strokeWidth={3} />)}</g>} />
  </g>;
  return <V8 p={p} f={f} vignette={0.3} keys={[{ f: 0, x: 520, y: 1500, zoom: 1.35 }, { f: 115, x: 540, y: 1400, zoom: 1.2, ease: 'inOutQuad' }]}
    mg={<LightRig p={`${p}_L`} f={f} beams={beams} ambient={0.06} night={0.3} vol={0.12} scene={scene} />} />;
};

void Torch; void Dark; void rr; void KARST; void DIVER; void DIVER2; void OUT_DIVER; void lerp; void Entrance; void FarRidges;
