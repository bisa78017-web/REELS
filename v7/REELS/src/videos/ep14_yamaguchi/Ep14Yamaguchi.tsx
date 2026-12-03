// SHADO CLIPS — EP14 Yamaguchi: the man who survived Hiroshima and Nagasaki (1945). 76.73 s · 2302 fr · 19 shots.
// History told without graphic violence: flashes, distant silhouettes of the clouds, dust, bandages, ruins, and the aftermath.
import React from 'react';
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { DocumentarySubtitles } from '../../v4/DocumentarySubtitles';
import { INK7 } from '../../v7/GeometryV7';
import { SeatedPerson } from '../../v7/RigV7';
import { StandingPerson, walkPhase } from '../../v7/RigV7Motion';
import { lerp, sm, talkSt } from '../../v9/KitV9';
import { OFFICE } from '../../v12/SetsV12';
import { blinkOrganic, breathe, seatPose } from '../../v11/ActingV11';
import { BOSS, CLERK, DOME_DUSK, DOME_NIGHT, HIRO_RUINS, HIRO_STREET, HISAKO, JP_COUNTRY, Lantern, MushroomCloud, NAGA_BAY, NAGA_OFFICE, Train, YAMA_HURT, YAMA_OLD, YAMAGUCHI } from '../../v14/SetsV14';
import { sec, Trans, TransIn } from '../ep06_banco_rio/ShotKit';
import { Plaque, S8 } from '../ep08_virus/Kit08';
import { InfoCard } from '../ep09_bukele/Kit09';
import { Wash } from '../ep11_alerta/Kit11';
import { EP14_SUBTITLES, EP14_TOTAL_FRAMES } from './words';

const YA = YAMAGUCHI, YH = YAMA_HURT, YO = YAMA_OLD;
const at = (t0: number) => (t: number) => (t - t0) * 30 + (t0 > 0 ? 6 : 0);
/** The flash: white-gold bloom that peaks fast and fades slowly (no graphic content). */
const Flash: React.FC<{ f: number; t: number; o?: number }> = ({ f, t, o = 1 }) => {
  const k = f < t ? 0 : f < t + 4 ? (f - t) / 4 : Math.max(0, 1 - (f - t - 4) / 40);
  return k > 0.01 ? <AbsoluteFill style={{ backgroundColor: '#fff6e0', opacity: k * o, pointerEvents: 'none' }} /> : null;
};
const Sepia: React.FC<{ o?: number }> = ({ o = 0.18 }) => <Wash c="#8a6a40" o={o} />;
const Dust: React.FC<{ f: number; n?: number; c?: string }> = ({ f, n = 30, c = '#d8c8b0' }) => <g>{Array.from({ length: n }, (_, i) => { const x = ((i * 137 + f * (0.6 + (i % 5) * 0.2)) % 1900) - 400, y = 300 + ((i * 263 + f * 0.3) % 1800); return <circle key={i} cx={x} cy={y} r={2 + (i % 4)} fill={c} opacity={0.4} />; })}</g>;

// Y01 · 0.00 — "Este hombre sobrevivió a una bomba atómica.": a man on a summer street; the light behind him turns white
const Y01: React.FC = () => { const f = useCurrentFrame();
  return <AbsoluteFill><S8 p="y01" bg={HIRO_STREET} focus={0.4} vignette={0.36} keys={[{ f: 0, x: 540, y: 1100, zoom: 1.6 }, { f: 90, x: 540, y: 1080, zoom: 1.72, ease: 'linear' }]}
    mg={<StandingPerson id="ya" x={540} y={2000} s={1.05} L={YA.L} O={YA.O} light={[0.2, -1]} expr={f > 50 ? 'startled' : 'neutral'} look={f > 50 ? [0, -12] : [-6, 2]} blink={blinkOrganic(f, 3)} st={{ body: YA.body, handR: [120, -440], gestR: 'hold', handL: [-100, -430] }} f={f} seed={3}
      hold={<rect x={-50} y={0} width={100} height={70} rx={6} fill="#5a3a24" stroke={INK7} strokeWidth={3} />} />} />
    <Sepia /><Flash f={f} t={46} o={0.9} /></AbsoluteFill>; };
// Y02 · 3.00 — "Tres días después, sobrevivió a otra.": the same man in a window, bandaged; a second white light
const Y02: React.FC = () => { const f = useCurrentFrame();
  return <AbsoluteFill><S8 p="y02" bg={NAGA_OFFICE} focus={0.3} vignette={0.38} keys={[{ f: 0, x: 540, y: 1000, zoom: 1.6 }, { f: 84, x: 540, y: 990, zoom: 1.7, ease: 'linear' }]}
    mg={<StandingPerson id="ya" x={540} y={1980} s={1.05} L={YH.L} O={YH.O} light={[0.2, -1]} expr={f > 44 ? 'startled' : 'worried'} headFlip={f > 44} look={f > 44 ? [10, -6] : [-6, 2]} blink={blinkOrganic(f, 3)} st={{ body: YA.body, handR: [120, -440], handL: [-100, -430] }} f={f} seed={3} />} />
    <Sepia /><Flash f={f} t={44} o={0.9} /></AbsoluteFill>; };
// Y03 · 5.60 — "Su nombre era Tsutomu Yamaguchi.": portrait in the drafting office, a ship blueprint behind him; name card
const Y03: React.FC = () => { const f = useCurrentFrame();
  return <AbsoluteFill><S8 p="y03" bg={NAGA_OFFICE} focus={0.5} vignette={0.3} keys={[{ f: 0, x: 600, y: 1240, zoom: 1.25 }, { f: 86, x: 590, y: 1230, zoom: 1.32, ease: 'linear' }]}
    mg={<StandingPerson id="ya" x={600} y={2000} s={1.0} L={YA.L} O={YA.O} light={[0.4, -0.9]} expr="neutral" look={[-4, 0]} blink={blinkOrganic(f, 3)} st={{ body: YA.body, handL: [-60, -460], handR: [110, -430], gestL: 'hold' }} f={f} seed={3}
      holdL={<g transform="rotate(-70)"><rect x={-10} y={-20} width={20} height={200} rx={8} fill="#2a5a9a" stroke={INK7} strokeWidth={3} /></g>} />}
    overlay={<InfoCard title="Tsutomu Yamaguchi (1916–2010)" source="Ingeniero naval de Mitsubishi · Nagasaki" o={sm(f, 10, 20)} y={1260} />} />
    <Sepia /></AbsoluteFill>; };
// Y04 · 8.30 — "El 6 de agosto de 1945, se encontraba en Hiroshima por un viaje de trabajo.": walking down a Hiroshima street, morning
const Y04: React.FC = () => { const f = useCurrentFrame(); const d = f * 2.6;
  return <AbsoluteFill><S8 p="y04" bg={HIRO_STREET} focus={0.8} vignette={0.24} keys={[{ f: 0, x: 380, y: 1300, zoom: 1.05 }, { f: 156, x: 620, y: 1300, zoom: 1.08, ease: 'linear' }]}
    mg={<g><StandingPerson id="ya" x={200 + d} y={1960} s={0.92} L={YA.L} O={YA.O} light={[0.4, -0.9]} expr="neutral" headFlip look={[10, 0]} blink={blinkOrganic(f, 3)} st={{ body: YA.body, walk: walkPhase(d / 0.92, 60), facing: 1, stride: 60, handR: [100, -440], gestR: 'hold' }} f={f} seed={3}
      hold={<rect x={-50} y={0} width={100} height={70} rx={6} fill="#5a3a24" stroke={INK7} strokeWidth={3} />} />
      <StandingPerson id="w1" x={1100 - d * 0.6} y={1900} s={0.82} L={{ ...HISAKO.L, hair: 'bob' }} O={{ ...HISAKO.O, top: '#c8a888' }} light={[0.4, -0.9]} expr="neutral" look={[-10, 0]} st={{ body: HISAKO.body, walk: walkPhase(d * 0.6 / 0.82, 50), facing: -1, stride: 50 }} f={f} seed={21} /></g>}
    overlay={<Plaque title="Hiroshima · 6 de agosto de 1945" subtitle="8:15 de la mañana" at={14} />} />
    <Sepia o={0.14} /></AbsoluteFill>; };
// Y05 · 13.40 — "De repente, un destello iluminó el cielo.": he stops and turns his face to the sky; white light floods everything
const Y05: React.FC = () => { const f = useCurrentFrame(); const A = at(13.4); const up = sm(f, A(14.4), A(14.9));
  return <AbsoluteFill><S8 p="y05" bg={HIRO_STREET} focus={0.3} vignette={0.36} keys={[{ f: 0, x: 560, y: 1150, zoom: 1.9 }, { f: 96, x: 560, y: 1130, zoom: 2.05, ease: 'linear' }]}
    mg={<StandingPerson id="ya" x={560} y={2000} s={1.05} L={YA.L} O={YA.O} light={[0.2, -1]} expr={up > 0.5 ? 'startled' : 'neutral'} look={[lerp(-6, 0, up), lerp(2, -14, up)]} blink={0} st={{ body: YA.body, handR: [lerp(100, 160, up), lerp(-440, -820, up)], gestR: up > 0.5 ? 'open' : 'hold', handL: [-100, -430], headTilt: -8 * up }} f={f} seed={3} />} />
    <Sepia /><Flash f={f} t={A(15.0)} /></AbsoluteFill>; };
// Y06 · 16.60 — "Una enorme explosión devastó la ciudad.": from the hills, a cloud climbs over the city; dust rolls (distant, silent shapes)
const Y06: React.FC = () => { const f = useCurrentFrame(); const k = Math.min(1, f / 90);
  return <AbsoluteFill><S8 p="y06" bg={HIRO_RUINS} focus={0.9} vignette={0.4} keys={[{ f: 0, x: 540, y: 900, zoom: 1.0 }, { f: 96, x: 540, y: 880, zoom: 0.96, ease: 'linear' }]}
    bgExtra={<MushroomCloud x={560} y={1150} s={1.0} k={k} />} mg={<Dust f={f} n={40} />} />
    <Wash c="#6a5a4a" o={0.24} /><Flash f={f} t={-20} /></AbsoluteFill>; };
// Y07 · 19.70 — "…sufrió quemaduras y lesiones, pero increíblemente logró sobrevivir.": among the ruins, bandaged, he gets to his feet
const Y07: React.FC = () => { const f = useCurrentFrame(); const A = at(19.7); const rise = sm(f, A(22.4), A(23.8));
  return <AbsoluteFill><S8 p="y07" bg={HIRO_RUINS} focus={0.5} vignette={0.44} keys={[{ f: 0, x: 500, y: 1400, zoom: 1.35 }, { f: 156, x: 520, y: 1340, zoom: 1.3, ease: 'linear' }]}
    mg={<g>{rise < 0.5 ? <SeatedPerson id="ya" x={480} y={2000} s={0.9} L={YH.L} O={YH.O} light={[0.3, -0.9]} expr="hurt" look={[2, 12]} blink={blinkOrganic(f, 3, 0.7)}
      pose={seatPose({ wrL: [-40, -470], wrR: [-60, -540], gestL: 'hold', gestR: 'open', fwd: 0.8, slump: 0.6, headTilt: 10, breath: breathe(f, 3, 1.8, 1.4) })} />
      : <StandingPerson id="ya2" x={480} y={2000} s={0.92} L={YH.L} O={YH.O} light={[0.3, -0.9]} expr="resolve" look={[-10, -2]} blink={blinkOrganic(f, 3)} st={{ body: YA.body, handL: [40, -560], gestL: 'hold', handR: [110, -420], lean: 4 * (1 - rise), chest: 6 * (1 - rise) }} f={f} seed={3} />}
      <Dust f={f} n={24} /></g>} />
    <Wash c="#6a5a4a" o={0.22} /></AbsoluteFill>; };
// Y08 · 24.80 — "Al día siguiente emprendió el regreso a su ciudad natal, donde lo esperaban su esposa y su hijo.": a train at dawn
const Y08: React.FC = () => { const f = useCurrentFrame();
  return <AbsoluteFill><S8 p="y08" bg={JP_COUNTRY} focus={0.9} vignette={0.3} keys={[{ f: 0, x: 540, y: 1150, zoom: 1.0 }, { f: 144, x: 560, y: 1150, zoom: 1.04, ease: 'linear' }]}
    mg={<Train x={-200 + f * 9} y={1480} f={f} />} overlay={<Plaque title="7 de agosto de 1945" subtitle="De Hiroshima a Nagasaki" at={16} />} />
    <Sepia o={0.12} /></AbsoluteFill>; };
// Y09 · 29.40 — "Esa ciudad era Nagasaki.": the bay, the shipyard cranes, houses climbing the hills
const Y09: React.FC = () => { const f = useCurrentFrame();
  return <AbsoluteFill><S8 p="y09" bg={NAGA_BAY} focus={1} vignette={0.24} keys={[{ f: 0, x: 540, y: 1260, zoom: 1.25 }, { f: 90, x: 540, y: 1200, zoom: 1.05, ease: 'inOutQuad' }]} mg={<g />}
    overlay={<Plaque title="Nagasaki" subtitle="Su ciudad natal" at={10} />} /><Sepia o={0.12} /></AbsoluteFill>; };
// Y10 · 32.20 — "El 9 de agosto, mientras explicaba a su jefe cómo una sola bomba había destruido Hiroshima,": bandaged, he explains;
// his boss doesn't believe it; a colleague listens
const Y10: React.FC = () => { const f = useCurrentFrame(); const A = at(32.2);
  return <AbsoluteFill><S8 p="y10" bg={NAGA_OFFICE} focus={0.6} vignette={0.3} keys={[{ f: 0, x: 540, y: 1250, zoom: 1.2 }, { f: 165, x: 560, y: 1240, zoom: 1.28, ease: 'linear' }]}
    mg={<g>
      <StandingPerson id="bo" x={820} y={1980} s={0.96} L={BOSS.L} O={BOSS.O} light={[0.4, -0.9]} expr={f > A(35.5) ? 'worried' : 'resolve'} look={[-10, 0]} blink={blinkOrganic(f, 71)} st={{ body: BOSS.body, handL: [-60, -600], handR: [80, -600], gestL: 'fist', gestR: 'fist', chest: 2 }} f={f} seed={71} />
      <StandingPerson id="cl" x={1100} y={1900} s={0.86} L={CLERK.L} O={CLERK.O} light={[0.4, -0.9]} expr="listen" look={[-12, 2]} blink={blinkOrganic(f, 72)} st={{ body: CLERK.body, handL: [-40, -460], handR: [60, -460] }} f={f} seed={72} />
      <StandingPerson id="ya" x={340} y={1990} s={0.98} L={YH.L} O={YH.O} light={[0.4, -0.9]} expr="worried" headFlip look={[12, 0]} talk={Math.max(0, Math.sin(f * 0.55)) * 0.55} blink={blinkOrganic(f, 3)} st={{ ...talkSt(f, 4, 1.1), body: YA.body }} f={f} seed={3} />
    </g>} overlay={<Plaque title="Nagasaki · 9 de agosto de 1945" subtitle="11:02 de la mañana" at={10} />} />
    <Sepia /></AbsoluteFill>; };
// Y11 · 37.50 — "otro destello iluminó el exterior.": the window goes white; everyone turns; he drops to the floor
const Y11: React.FC = () => { const f = useCurrentFrame(); const A = at(37.5); const t = A(37.9), duck = sm(f, t + 4, t + 12);
  return <AbsoluteFill><S8 p="y11" bg={NAGA_OFFICE} focus={0.7} vignette={0.34} keys={[{ f: 0, x: 540, y: 1200, zoom: 1.15 }, { f: 78, x: 540, y: 1220, zoom: 1.2, ease: 'linear' }]}
    mg={<g>
      <StandingPerson id="bo" x={820} y={1980} s={0.96} L={BOSS.L} O={BOSS.O} light={[0.4, -0.9]} expr={f > t ? 'startled' : 'resolve'} headFlip={f > t} look={f > t ? [8, -8] : [-10, 0]} st={{ body: BOSS.body, handL: [-60, -600], handR: [80, -600], lean: f > t ? -4 : 0 }} f={f} seed={71} />
      <g transform={`translate(0,${duck * 60}) rotate(${duck * 28},340,1990)`}><StandingPerson id="ya" x={340} y={1990} s={0.98} L={YH.L} O={YH.O} light={[0.4, -0.9]} expr="startled" headFlip look={[10, -8]} blink={0} st={{ body: YA.body, handR: [lerp(120, 60, duck), lerp(-460, -900, duck)], handL: [lerp(-100, -40, duck), lerp(-430, -880, duck)], gestR: 'open', gestL: 'open' }} f={f} seed={3} /></g>
    </g>} />
    <Sepia /><Flash f={f} t={t} /></AbsoluteFill>; };
// Y12 · 39.90 — "Estados Unidos acababa de lanzar una segunda bomba atómica.": over the hills of Nagasaki, the second cloud
const Y12: React.FC = () => { const f = useCurrentFrame(); const k = Math.min(1, f / 100);
  return <AbsoluteFill><S8 p="y12" bg={NAGA_BAY} focus={1} vignette={0.36} keys={[{ f: 0, x: 540, y: 1000, zoom: 1.08 }, { f: 105, x: 540, y: 980, zoom: 1.02, ease: 'linear' }]}
    bgExtra={<MushroomCloud x={300} y={1000} s={0.9} k={k} />} mg={<Dust f={f} n={20} c="#e8dcc8" />} />
    <Wash c="#7a6a5a" o={0.2} /></AbsoluteFill>; };
// Y13 · 43.40 — "Contra todo pronóstico, Yamaguchi volvió a sobrevivir.": dust in the office; broken frames; he gets up
const Y13: React.FC = () => { const f = useCurrentFrame(); const up = sm(f, 30, 80);
  return <AbsoluteFill><S8 p="y13" bg={NAGA_OFFICE} focus={0.5} vignette={0.44} keys={[{ f: 0, x: 420, y: 1500, zoom: 1.35 }, { f: 108, x: 440, y: 1400, zoom: 1.25, ease: 'linear' }]}
    mg={<g><StandingPerson id="ya" x={420} y={2020} s={0.96} L={YH.L} O={YH.O} light={[0.4, -0.9]} expr="resolve" look={[-8, -4]} blink={blinkOrganic(f, 3)} st={{ body: YA.body, lean: lerp(18, 0, up), chest: lerp(14, 0, up), handL: [lerp(-60, -120, up), lerp(-300, -430, up)], handR: [lerp(150, 110, up), lerp(-320, -430, up)], gestL: 'open' }} f={f} seed={3} />
      <path d="M-200,1600 L200,1560 L180,1620 Z M700,1640 L1000,1590 L980,1660 Z" fill="#7a5a3e" stroke={INK7} strokeWidth={3} /><Dust f={f} n={40} /></g>} />
    <Wash c="#7a6a5a" o={0.24} /></AbsoluteFill>; };
// Y14 · 47.00 — "Su esposa y su hijo también sobrevivieron.": on the hillside, Hisako with the baby in her arms; they find each other
const Y14: React.FC = () => { const f = useCurrentFrame(); const meet = sm(f, 10, 60);
  return <AbsoluteFill><S8 p="y14" bg={NAGA_BAY} focus={0.5} vignette={0.3} keys={[{ f: 0, x: 540, y: 1500, zoom: 1.3 }, { f: 90, x: 540, y: 1480, zoom: 1.36, ease: 'linear' }]}
    mg={<g>
      <StandingPerson id="hi" x={lerp(780, 660, meet)} y={2060} s={0.9} L={HISAKO.L} O={HISAKO.O} light={[0.3, -0.9]} expr="moved" wet look={[-10, 0]} blink={blinkOrganic(f, 11)} st={{ body: HISAKO.body, handL: [-40, -560], handR: [60, -540], gestL: 'hold', gestR: 'hold' }} f={f} seed={11}
        holdL={<g><ellipse cx={30} cy={0} rx={70} ry={46} fill="#f4ecdc" stroke={INK7} strokeWidth={3} /><circle cx={-10} cy={-14} r={26} fill="#f0c8a8" stroke={INK7} strokeWidth={3} /></g>} />
      <StandingPerson id="ya" x={lerp(300, 420, meet)} y={2060} s={0.94} L={YH.L} O={YH.O} light={[0.3, -0.9]} expr="moved" headFlip look={[10, 2]} blink={blinkOrganic(f, 3)} st={{ body: YA.body, handR: [lerp(100, 220, meet), lerp(-440, -600, meet)], gestR: 'open', handL: [-80, -430] }} f={f} seed={3} />
    </g>} />
    <Wash c="#ffb060" o={0.08} /><Sepia o={0.12} /></AbsoluteFill>; };
// Y15 · 49.90 — "Durante décadas cargó con las consecuencias físicas y emocionales…": the same man at the same bay — years pass on his face
const Y15: React.FC = () => { const f = useCurrentFrame(); const k = Math.min(1, f / 140); const old = sm(k, 0.45, 0.75);
  const yr = Math.round(lerp(1945, 2005, k));
  return <AbsoluteFill><S8 p="y15" bg={NAGA_BAY} focus={0.3} vignette={0.36} keys={[{ f: 0, x: 540, y: 1150, zoom: 1.8 }, { f: 150, x: 540, y: 1150, zoom: 1.86, ease: 'linear' }]}
    mg={<g>
      <g opacity={1 - old}><StandingPerson id="y1" x={540} y={2000} s={1.0} L={YA.L} O={{ ...YA.O, top: '#8a8a80', topShade: '#6a6a60' }} light={[0.3, -0.9]} expr="calmConcern" look={[-8, 4]} blink={blinkOrganic(f, 3, 0.4)} st={{ body: YA.body, handL: [-90, -430], handR: [100, -430] }} f={f} seed={3} /></g>
      <g opacity={old}><StandingPerson id="y2" x={540} y={2000} s={0.98} L={YO.L} O={YO.O} light={[0.3, -0.9]} expr="calmConcern" look={[-8, 4]} blink={blinkOrganic(f, 3, 0.4)} st={{ body: YO.body, handL: [-90, -430], handR: [100, -430], shrug: -4 }} f={f} seed={3} /></g>
    </g>} overlay={<svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}><text x={540} y={420} fontSize={84} fontFamily="Georgia, serif" textAnchor="middle" fill="#f4ecd8" opacity={0.85} stroke="#2a2018" strokeWidth={3} paintOrder="stroke">{yr}</text></svg>} />
    <Sepia o={0.14 * (1 - k)} /></AbsoluteFill>; };
// Y16 · 54.90 — "En 2009, el gobierno japonés lo reconoció oficialmente como superviviente de ambos bombardeos.": the certificate
const Y16: React.FC = () => { const f = useCurrentFrame(); const A = at(54.9); const give = sm(f, A(56.6), A(57.5));
  return <AbsoluteFill><S8 p="y16" bg={OFFICE} focus={0.6} vignette={0.26} keys={[{ f: 0, x: 540, y: 1250, zoom: 1.2 }, { f: 177, x: 540, y: 1240, zoom: 1.28, ease: 'linear' }]}
    mg={<g>
      <StandingPerson id="of" x={780} y={1980} s={0.94} L={BOSS.L} O={{ ...BOSS.O, top: '#2a2e3a', topShade: '#1a1c24' }} light={[0.2, -0.9]} expr="smile" look={[-10, 0]} blink={blinkOrganic(f, 71)} st={{ body: BOSS.body, handL: [lerp(-60, -200, give), lerp(-520, -560, give)], gestL: 'hold', chest: -4 * give }} f={f} seed={71} />
      <StandingPerson id="yo" x={360} y={1990} s={0.94} L={YO.L} O={YO.O} light={[0.2, -0.9]} expr="moved" headFlip look={[10, 4]} blink={blinkOrganic(f, 3)} st={{ body: YO.body, handR: [lerp(100, 220, give), lerp(-440, -560, give)], gestR: 'hold', handL: [-90, -430] }} f={f} seed={3}
        hold={give > 0.5 ? <g transform="translate(20,-60)"><rect x={-60} y={-80} width={120} height={160} fill="#f8f4e8" stroke="#a8884a" strokeWidth={4} /><circle cx={30} cy={50} r={14} fill="#c84a3a" /></g> : undefined} />
    </g>} overlay={<InfoCard title="Nijū hibakusha" value="2009" source="Único superviviente reconocido oficialmente de ambos bombardeos" o={sm(f, A(57.6), A(58.2))} y={1240} />} /></AbsoluteFill>; };
// Y17 · 60.80 — "Murió en 2010, a los 93 años, después de dedicar parte de su vida a defender la eliminación de las armas nucleares.": he speaks to an audience
const Y17: React.FC = () => { const f = useCurrentFrame();
  return <AbsoluteFill><S8 p="y17" bg={DOME_DUSK} focus={0.4} vignette={0.3} keys={[{ f: 0, x: 540, y: 1280, zoom: 1.3 }, { f: 207, x: 540, y: 1260, zoom: 1.4, ease: 'linear' }]}
    mg={<g><StandingPerson id="yo" x={540} y={1960} s={0.98} L={YO.L} O={YO.O} light={[0.2, -0.9]} expr="resolve" look={[0, 2]} talk={Math.max(0, Math.sin(f * 0.45)) * 0.5} blink={blinkOrganic(f, 3)} st={{ ...talkSt(f, 2, 0.8), body: YO.body }} f={f} seed={3} />
      <path d="M380,1560 L700,1560 L680,2000 L400,2000 Z" fill="#6a4a30" stroke={INK7} strokeWidth={5} /><rect x={370} y={1540} width={340} height={30} fill="#7a5a3a" stroke={INK7} strokeWidth={4} /><path d="M540,1540 L560,1460" stroke="#2a2a2a" strokeWidth={6} /><ellipse cx={562} cy={1452} rx={14} ry={10} fill="#3a3a3a" /></g>}
    overlay={<Plaque title="Tsutomu Yamaguchi" subtitle="1916 – 2010 · Por la abolición de las armas nucleares" at={20} />} /></AbsoluteFill>; };
// Y18 · 67.70 — "Sobrevivió dos veces a una de las fuerzas más destructivas creadas por el ser humano.": the Dome at dusk, the river
const Y18: React.FC = () => { const f = useCurrentFrame();
  return <AbsoluteFill><S8 p="y18" bg={DOME_DUSK} focus={1} vignette={0.3} keys={[{ f: 0, x: 540, y: 960, zoom: 1.3 }, { f: 147, x: 540, y: 1000, zoom: 1.12, ease: 'inOutQuad' }]} mg={<g />} /></AbsoluteFill>; };
// Y19 · 72.60 — "Y utilizó su historia para pedir que nadie tuviera que vivir algo semejante.": night; paper lanterns drift on the river
const Y19: React.FC = () => { const f = useCurrentFrame();
  return <AbsoluteFill><S8 p="y19" bg={DOME_NIGHT} focus={0.8} vignette={0.36} keys={[{ f: 0, x: 540, y: 1180, zoom: 1.05 }, { f: 130, x: 540, y: 1220, zoom: 1.12, ease: 'linear' }]}
    mg={<g>{Array.from({ length: 12 }, (_, i) => <Lantern key={i} x={-300 + ((i * 173 + f * (0.6 + (i % 3) * 0.2)) % 1700)} y={1320 + (i % 4) * 150} s={0.6 + (i % 4) * 0.18} f={f} seed={i} />)}</g>} /></AbsoluteFill>; };

export const EP14_SHOTS: Array<[number, React.FC, Trans]> = [
  [0, Y01, 'cut'], [3.0, Y02, 'cut'], [5.6, Y03, 'dip'], [8.3, Y04, 'fade'], [13.4, Y05, 'cut'], [16.6, Y06, 'cut'], [19.7, Y07, 'dip'], [24.8, Y08, 'dip'], [29.4, Y09, 'fade'],
  [32.2, Y10, 'fade'], [37.5, Y11, 'cut'], [39.9, Y12, 'cut'], [43.4, Y13, 'dip'], [47.0, Y14, 'fade'], [49.9, Y15, 'fade'], [54.9, Y16, 'dip'], [60.8, Y17, 'fade'], [67.7, Y18, 'dip'], [72.6, Y19, 'fade'],
];
const LEN = 6;
export const shotRange14 = (i: number): [number, number] => { const [t] = EP14_SHOTS[i]; const start = sec(t), end = i + 1 < EP14_SHOTS.length ? sec(EP14_SHOTS[i + 1][0]) : EP14_TOTAL_FRAMES; return [Math.max(0, start - (t > 0 ? LEN : 0)), end]; };
const Outro: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{ backgroundColor: '#06070c', opacity: interpolate(f, [EP14_TOTAL_FRAMES - 24, EP14_TOTAL_FRAMES - 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }), pointerEvents: 'none' }} />; };
export const Ep14Yamaguchi: React.FC<{ audio?: string; subs?: boolean }> = ({ audio = 'audio/ep14_yamaguchi_mix.mp3', subs = true }) => (
  <AbsoluteFill style={{ backgroundColor: '#050506' }}>
    {audio ? <Audio src={staticFile(audio)} /> : null}
    {EP14_SHOTS.map(([, C, tr], i) => { const [from, end] = shotRange14(i); return <Sequence key={i} from={from} durationInFrames={end - from} name={`Y${String(i + 1).padStart(2, '0')}`}><TransIn kind={tr} len={tr === 'dip' ? 12 : LEN}><C /></TransIn></Sequence>; })}
    {subs ? <DocumentarySubtitles chunks={EP14_SUBTITLES} defaultYPct={82} /> : null}
    <Outro />
  </AbsoluteFill>
);
export const Ep14QA: React.FC = () => { const k = useCurrentFrame(); const [from, end] = shotRange14(k); const C = EP14_SHOTS[k][1]; return <AbsoluteFill style={{ backgroundColor: '#000' }}><Sequence from={k - Math.round((end - from) * 0.6)}><C /></Sequence></AbsoluteFill>; };
