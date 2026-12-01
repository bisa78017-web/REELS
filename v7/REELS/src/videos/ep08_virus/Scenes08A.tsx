// Ep08 · Acto 1 (0 – 80 s): la advertencia, Wuhan, el virus, el confinamiento, la expansión.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK7 } from '../../v7/GeometryV7';
import { Hand7 } from '../../v7/RigV7';
import { walkPhase } from '../../v7/RigV7Motion';
import { APTS, BERGAMO, BUILD, GLOBE, GLOBE_C, HOSP_EXT, MARKET_OPEN, PORT } from '../../v9/ExteriorsV9';
import { citizen, idle, lerp, medic, mergeSt, pointSt, rr, sm, talkSt } from '../../v9/KitV9';
import { MicroScene, Virion } from '../../v9/MicroV9';
import { AIRPORT, ICU, POLICE, SUBWAY } from '../../v9/RoomsV9';
import { CITY_BG2, COAT, HOSPITAL_BG2, LAB_BG2, LI, NURSE } from '../../v9/SetsV9';
import { Bag, Big, Phone, Plaque, S8, Suitcase, Who } from './Kit08';

const OFFICER = { L: { ...citizen(3, 'eastAsia').L, hair: 'cap' as const, hairBase: '#1c2a44', glasses: false }, O: { ...citizen(3, 'eastAsia').O, top: '#1e2e4a', topShade: '#121c30', topLight: '#3a4e74', inner: '#d8dce4', innerShade: '#a8acb4', bottom: '#1e2e4a' } };

// S01 · 0.0 — 30 Dec 2019: Li Wenliang writes to his colleagues (corridor, night)
export const S01: React.FC = () => {
  const f = useCurrentFrame();
  const look = sm(f, 110, 130) * (1 - sm(f, 160, 178));
  return <S8 p="e01" bg={HOSPITAL_BG2} keys={[{ f: 0, x: 600, y: 1240, zoom: 1.5 }, { f: 180, x: 520, y: 1120, zoom: 1.25, ease: 'inOutCubic' }]}
    mg={<g>
      <Who id="nu" who={NURSE} x={780 - f * 0.4} y={1260} s={0.26} f={f} st={{ walk: walkPhase(f * 2.2), facing: -1, stride: 60 }} flip seed={3} />
      <Who id="li" who={LI} x={450} y={2080} s={1.05} f={f} seed={2} light={[0.3, -1]} expr={look > 0.5 ? 'worried' : 'listen'} look={[lerp(2, 10, look), lerp(16, -2, look)]}
        st={{ handR: [70 + Math.sin(f * 1.3) * 4 * (1 - look), lerp(-650, -600, look)], handL: [-40, lerp(-620, -580, look)], gestL: 'hold', gestR: 'hold', headTilt: lerp(18, -2, look), chest: lerp(5, -3, look), weight: look > 0.5 ? -1 : 1, shrug: look * 12 }}
        hold={<Phone f={f} />} />
    </g>}
    fg={<g><rect x={-500} y={1700} width={260} height={1200} fill="#5a6a62" opacity={0.85} /><rect x={-500} y={1700} width={260} height={30} fill="#7a6a58" /></g>}
    overlay={<Plaque title="30 de diciembre de 2019" subtitle="Hospital Central de Wuhan · China" at={14} />} />;
};
// S02 · 6.0 — insert: the message being sent (macro on the phone; the corridor falls out of focus)
export const S02: React.FC = () => {
  const f = useCurrentFrame();
  const L = LI.L;
  return <S8 p="e02" bg={HOSPITAL_BG2} focus={0} keys={[{ f: 0, x: 540, y: 960, zoom: 1.0 }, { f: 90, x: 540, y: 930, zoom: 1.08, ease: 'inOutQuad' }]}
    mg={<g transform="translate(540,1100)">
      <rect x={-560} y={-700} width={1120} height={1500} fill="#000" opacity={0.25} />
      <g transform="scale(3.4)"><Phone f={f * 1.2} /></g>
      <Hand7 x={-150} y={140} rot={150} s={3.2} c={L.skin} sh={L.skinShade} lt={L.skinLight} pose="hold" flip />
      <Hand7 x={140} y={60 + Math.sin(f * 1.1) * 8} rot={-160 + Math.sin(f * 1.1) * 6} s={3.2} c={L.skin} sh={L.skinShade} lt={L.skinLight} pose="point" />
      <ellipse cx={0} cy={-200} rx={420} ry={360} fill="#c8ffe8" opacity={0.12} />
      {[0, 1, 2].map((i) => <rect key={i} x={-150 + i * 30} y={-470 + i * 0} width={0} height={0} />)}
      {void INK7}
    </g>} />;
};
// S03 · 8.96 — days later, the police make him sign a document for "spreading rumours"
export const S03: React.FC = () => {
  const f = useCurrentFrame();
  const sign = sm(f, 70, 150), head = sm(f, 40, 60);
  return <S8 p="e03" bg={POLICE} keys={[{ f: 0, x: 420, y: 1420, zoom: 1.45, rot: -1 }, { f: 160, x: 520, y: 1360, zoom: 1.3, rot: 0.5, ease: 'inOutQuad' }]}
    mg={<g>
      <Who id="o1" who={OFFICER} x={820} y={1880} s={0.95} f={f} seed={5} expr="resolve" flip look={[-8, 8]} st={mergeSt(idle(f, 3, 'cross'), { headTilt: 6 })} talk={f < 60} />
      <Who id="li" who={{ L: { ...LI.L }, O: { ...LI.O, top: '#3a4458', topShade: '#242c3c', topLight: '#56607a', inner: '#3a4458' } }} x={440} y={2180} s={1.0} f={f} seed={2} expr={head > 0.5 ? 'downcast' : 'worried'} look={[6, lerp(4, 18, head)]}
        st={{ handR: [130 + Math.sin(f * 0.5) * 18 * sign, -520], handL: [-60, -540], gestR: 'hold', gestL: 'relax', chest: lerp(0, 9, head), headTilt: lerp(0, 16, head), shrug: 6 }}
        hold={<g transform="rotate(30)"><rect x={-6} y={-60} width={12} height={90} rx={4} fill="#2a2c34" /></g>} />
    </g>}
    fg={<g><rect x={-500} y={1980} width={2100} height={900} fill="#6a5038" /><rect x={-500} y={1980} width={2100} height={20} fill="#8a6a48" />
      <g transform="translate(560,1975) rotate(-2)"><rect x={-120} y={-14} width={240} height={14} fill="#f4f2ea" stroke={INK7} strokeWidth={2} /><path d={`M-60,-8 l${sign * 90},${-sign * 2}`} stroke="#1a2a6a" strokeWidth={3} /></g>
      <g opacity={0.9}><Who id="o2" who={OFFICER} x={-80} y={2700} s={1.4} f={f} seed={7} expr="neutral" look={[10, 6]} st={idle(f, 6, 'hang')} /></g></g>}
    overlay={<Plaque title="Enero de 2020" subtitle="Comisaría · Wuhan" at={14} />} />;
};
// S04 · 14.24 — a little over a month later he was dead (hospital at night, flowers left by citizens)
export const S04: React.FC = () => {
  const f = useCurrentFrame();
  const place = sm(f, 40, 110);
  return <S8 p="e04" bg={HOSP_EXT} keys={[{ f: 0, x: 540, y: 900, zoom: 1.05 }, { f: 100, x: 560, y: 1500, zoom: 1.4, ease: 'inOutCubic' }]} vignette={0.35}
    mg={<g>
      {Array.from({ length: 12 }, (_, i) => <g key={i} transform={`translate(${380 + i * 30},${1640 + (i % 3) * 8})`}>{[0, 1, 2].map((k) => <circle key={k} cx={Math.cos(k * 2 + i) * 10} cy={-14 - k * 7} r={9} fill={['#f4f0f2', '#f4dc8a', '#e8e8f0'][(i + k) % 3]} stroke={INK7} strokeWidth={1.5} />)}</g>)}
      {[0, 1, 2, 3].map((i) => <g key={`c${i}`}><rect x={420 + i * 70} y={1610} width={12} height={26} fill="#f4f0e2" /><ellipse cx={426 + i * 70} cy={1604 + Math.sin(f * 0.4 + i) * 2} rx={5} ry={9} fill="#ffcf6a" /><circle cx={426 + i * 70} cy={1604} r={22} fill="#ffcf6a" opacity={0.25} /></g>)}
      <Who id="mo" who={citizen(4, 'eastAsia', { winter: true })} x={lerp(760, 640, place)} y={1700} s={0.42} f={f} seed={4} flip expr="downcast" look={[-6, 14]} st={{ walk: place < 1 ? walkPhase(place * 260) : undefined, facing: -1, stride: 50, chest: place > 0.95 ? 10 : 0, headTilt: 14, handL: place > 0.9 ? [-160, -420] : undefined, gestL: 'hold' }} />
      <Who id="m2" who={citizen(6, 'eastAsia', { winter: true })} x={300} y={1720} s={0.44} f={f} seed={6} expr="downcast" look={[6, 12]} st={mergeSt(idle(f, 1, 'clasp'), { headTilt: 12, chest: 6 })} />
    </g>}
    overlay={f > 60 ? <Plaque title="Li Wenliang (1986 – 2020)" subtitle="Falleció el 7 de febrero de 2020" at={64} /> : null} />;
};
/** Globe with spreading outbreak: glowing points ripple outward from Wuhan along flight arcs (t = 0..1). */
export const Spread: React.FC<{ f: number; t: number; dim?: number; links?: number }> = ({ f, t, dim = 0, links = 0 }) => {
  const [cx, cy, R] = GLOBE_C, w: [number, number] = [cx + R * 0.32, cy - R * 0.18];
  const T = [[0.6, -0.42], [-0.4, -0.35], [-0.2, -0.5], [0.15, 0.2], [-0.55, 0.05], [0.55, 0.38], [0.0, -0.1], [-0.1, 0.45]].map(([u, v]) => [cx + u * R, cy + v * R] as [number, number]);
  return <g>
    {T.map((p, i) => { const k = Math.max(0, Math.min(1, t * 1.6 - i * 0.12)); if (k <= 0) return null; const mx = (w[0] + p[0]) / 2, my = Math.min(w[1], p[1]) - 160;
      const d = `M${w[0]},${w[1]} Q${mx},${my} ${p[0]},${p[1]}`;
      return <g key={i} opacity={1 - dim}><path d={d} stroke={links ? '#8fe0ff' : '#ff6a4a'} strokeWidth={4} fill="none" strokeDasharray={`${k * 900} 900`} opacity={0.85} />{k > 0.95 ? <><circle cx={p[0]} cy={p[1]} r={10 + 20 * ((f * 0.03 + i * 0.3) % 1)} fill="none" stroke={links ? '#8fe0ff' : '#ff6a4a'} strokeWidth={3} opacity={1 - ((f * 0.03 + i * 0.3) % 1)} /><circle cx={p[0]} cy={p[1]} r={8} fill={links ? '#bff3ff' : '#ff8a6a'} /></> : null}</g>; })}
    <circle cx={w[0]} cy={w[1]} r={12 + Math.sin(f * 0.2) * 3} fill={links ? '#bff3ff' : '#ff4a2a'} opacity={1 - dim} /><circle cx={w[0]} cy={w[1]} r={40} fill="#ff4a2a" opacity={(1 - dim) * 0.25 * (1 - links)} />
  </g>;
};
// S05 · 17.44 — the virus he tried to warn about began to spread across the planet
export const S05: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="e05" bg={GLOBE} bgDepth={0.95} keys={[{ f: 0, x: 600, y: 900, zoom: 1.5, rot: -4 }, { f: 140, x: 540, y: 1000, zoom: 1.0, rot: 2, ease: 'inOutCubic' }]}
    mg={<Spread f={f} t={sm(f, 10, 130)} />} />;
};
// S06 · 22.1 — his name was Li Wenliang, 33, ophthalmologist in Wuhan (walking the ward with a patient file)
export const S06: React.FC = () => {
  const f = useCurrentFrame(); const d = f * 2.2;
  return <S8 p="e06" bg={HOSPITAL_BG2} keys={[{ f: 0, x: 560, y: 1160, zoom: 1.3 }, { f: 160, x: 540, y: 1260, zoom: 1.42, ease: 'linear' }]}
    mg={<g>
      <Who id="pt" who={citizen(2, 'eastAsia', { winter: true })} x={880} y={1320} s={0.34} f={f} seed={8} flip expr="worried" st={idle(f, 2, 'hang')} />
      <Who id="li" who={LI} x={560} y={1500 + d * 1.6} s={0.5 + d * 0.0016} f={f} seed={2} expr="listen" look={[4, 10]} st={{ walk: walkPhase(d * 2.6), stride: 40, facing: 1, handR: [110, -620], gestR: 'hold', headTilt: 10, chest: 3 }}
        hold={<g transform="rotate(-80)"><rect x={-60} y={-80} width={120} height={160} rx={6} fill="#e8d8a8" stroke={INK7} strokeWidth={4} /><rect x={-50} y={-70} width={100} height={140} fill="#f4f2ea" /></g>} />
    </g>}
    overlay={<Plaque title="Li Wenliang" subtitle="33 años · oftalmólogo · Wuhan" at={12} />} />;
};
// S07 · 27.46 — cases of an unknown pneumonia were appearing in the city (street life, winter, a cough)
export const S07: React.FC = () => {
  const f = useCurrentFrame();
  const cough = Math.max(0, Math.sin(f * 0.25)) * sm(f, 30, 40) * (1 - sm(f, 80, 90));
  const ppl = [0, 1, 2, 3, 4, 5].map((i) => ({ i, who: citizen(i + 10, 'eastAsia', { winter: true, mask: 0.15 }), x: [200, 380, 700, 880, 300, 820][i], y: [1700, 1820, 1760, 1880, 2050, 2100][i], dir: i % 2 ? -1 : 1 }));
  return <S8 p="e07" bg={CITY_BG2} keys={[{ f: 0, x: 540, y: 1500, zoom: 1.25 }, { f: 100, x: 600, y: 1560, zoom: 1.35, ease: 'inOutQuad' }]}
    mg={<g>{ppl.map((q) => { const d = f * (1.4 + q.i * 0.2); const s = 0.3 + (q.y - 1600) / 1400;
      return q.i === 2 ? <Who key={q.i} id={`c${q.i}`} who={q.who} x={q.x} y={q.y} s={s} f={f} seed={q.i} expr={cough > 0.3 ? 'worried' : 'neutral'} st={{ ...idle(f, q.i, 'bag'), chest: cough * 14, headTilt: cough * 20, handL: [-30, -880 + cough * 40], gestL: 'fist' }} />
        : <Who key={q.i} id={`c${q.i}`} who={q.who} x={q.x + q.dir * d} y={q.y} s={s} f={f} seed={q.i} flip={q.dir < 0} st={{ walk: walkPhase(d / s), facing: q.dir as 1 | -1, stride: 60 }} hold={q.i % 3 === 0 ? <Bag /> : undefined} />; })}</g>}
    overlay={<Plaque title="Neumonía de causa desconocida" subtitle="Wuhan · diciembre de 2019" at={18} />} />;
};
// S08 · 30.98 — many early patients were linked to a market selling live animals (Huanan market)
export const S08: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="e08" bg={MARKET_OPEN} keys={[{ f: 0, x: 380, y: 1420, zoom: 1.4 }, { f: 145, x: 720, y: 1400, zoom: 1.4, ease: 'linear' }]}
    mg={<g>
      <Who id="v1" who={citizen(21, 'eastAsia', { winter: true })} x={140} y={1560} s={0.42} f={f} seed={1} expr="listen" st={mergeSt(talkSt(f, 1, 0.7))} talk />
      <Who id="b1" who={citizen(22, 'eastAsia', { winter: true })} x={320} y={1640} s={0.46} f={f} seed={2} flip expr="neutral" st={mergeSt(idle(f, 2, 'bag'), pointSt(sm(f, 30, 50) * (1 - sm(f, 90, 110)), -1))} hold={<Bag c="#c8282a" />} />
      <Who id="v2" who={citizen(23, 'eastAsia', { winter: true })} x={780} y={1560} s={0.42} f={f} seed={3} flip expr="resolve" st={{ handR: [120, -560 + Math.abs(Math.sin(f * 0.2)) * 60], handL: [-110, -560], gestR: 'hold', gestL: 'hold', chest: 8, headTilt: 12 }} />
      {[0, 1, 2].map((i) => { const d = f * 1.6 + i * 200; return <Who key={i} id={`w${i}`} who={citizen(30 + i, 'eastAsia', { winter: true })} x={-200 + (d % 1500)} y={1800 + i * 90} s={0.55 + i * 0.06} f={f} seed={10 + i} st={{ walk: walkPhase(d / (0.55 + i * 0.06)), facing: 1, stride: 60 }} />; })}
    </g>}
    overlay={<Plaque title="Mercado de Huanan" subtitle="Wuhan · comercio de animales vivos" at={14} />} />;
};
// S09 · 35.8 — researchers identify a new coronavirus (lab; the camera pushes into the analysis screen)
export const S09: React.FC = () => {
  const f = useCurrentFrame(); const R = { L: citizen(40, 'eastAsia').L, O: COAT('#3a4a5a', '#242e3a') };
  const push = sm(f, 10, 44);
  return <S8 p="e09" bg={LAB_BG2} focus={1 - push} keys={[{ f: 0, x: 600, y: 1300, zoom: 1.3 }, { f: 44, x: 800, y: 1230, zoom: 3.2, ease: 'inOutCubic' }]}
    mg={<g>
      <Who id="r1" who={R} x={500} y={2150} s={1.0} f={f} seed={4} expr="startled" look={[10, 0]} st={{ handR: [180, -640], handL: [-60, -560], gestR: 'point', chest: -4, headTilt: -4 }} />
      <g transform="translate(800,1300)"><rect x={-150} y={-120} width={300} height={190} rx={10} fill="#1c1e22" stroke={INK7} strokeWidth={5} /><rect x={-138} y={-108} width={276} height={166} fill="#0f3440" /><Virion id="sv" x={0} y={-24} r={52} ay={f * 0.03} detail={0} /><path d="M-30,70 L-40,120 L40,120 L30,70" fill="#2a2c30" /></g>
    </g>} />;
};
// S10 · 37.3 — the new coronavirus: SARS-CoV-2 (the virus) vs COVID-19 (the disease)
export const S10: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="e10" keys={[{ f: 0, x: 540, y: 960, zoom: 1.4, rot: -3 }, { f: 66, x: 540, y: 940, zoom: 1.12, rot: 1, ease: 'outCubic' }]} vignette={0.35}
    mg={<MicroScene f={f + 120} />} overlay={<Plaque title="SARS-CoV-2" subtitle="el virus · COVID-19 es la enfermedad" at={8} />} />;
};
// S11 · 39.36 — some people could transmit it before showing symptoms (subway: a healthy-looking laugh, drifting particles)
export const S11: React.FC = () => {
  const f = useCurrentFrame();
  const P = [0, 1, 2, 3].map((i) => citizen(50 + i, 'eastAsia', { winter: true }));
  return <S8 p="e11" bg={SUBWAY} keys={[{ f: 0, x: 420, y: 1500, zoom: 1.35 }, { f: 150, x: 640, y: 1470, zoom: 1.3, ease: 'inOutQuad' }]}
    mg={<g>
      <Who id="a" who={P[0]} x={330} y={2050} s={0.9} f={f} seed={1} expr="moved" look={[8, 0]} talk st={mergeSt(talkSt(f, 1, 0.8), { handL: [-40, -1060], gestL: 'hold' })} />
      <Who id="b" who={P[1]} x={620} y={2080} s={0.88} f={f} seed={2} flip expr="listen" look={[-8, 0]} st={mergeSt(idle(f, 4, 'phone'), { headTilt: -4 })} hold={<Phone f={0} on={false} s={0.8} />} />
      <Who id="c" who={P[2]} x={860} y={1700} s={0.6} f={f} seed={3} flip expr="neutral" st={idle(f, 5, 'pocket')} />
      {Array.from({ length: 46 }, (_, i) => { const t = ((f * 0.008 + rr(i)) % 1); const x = 380 + t * 700 + Math.sin(f * 0.05 + i) * 30, y = 1160 + (rr(i + 3) - 0.5) * 300 * t + Math.sin(f * 0.04 + i * 2) * 20; return <circle key={i} cx={x} cy={y} r={2 + rr(i + 5) * 4} fill="#bff3ff" opacity={(1 - t) * 0.55 * sm(f, 20, 60)} />; })}
    </g>} />;
};
// S12 · 44.56 — it could cross borders without anyone suspecting (busy airport, January 2020)
export const S12: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="e12" bg={AIRPORT} keys={[{ f: 0, x: 380, y: 1500, zoom: 1.25 }, { f: 125, x: 700, y: 1460, zoom: 1.2, ease: 'linear' }]}
    mg={<g>{Array.from({ length: 8 }, (_, i) => { const dir = i % 2 ? -1 : 1, d = f * (2 + rr(i) * 1.2), y = 1600 + (i % 4) * 130, s = 0.32 + (y - 1500) / 1600; const x = (dir > 0 ? -200 : 1300) + dir * ((d + i * 180) % 1500);
      return <Who key={i} id={`t${i}`} who={citizen(60 + i, i % 3 ? 'europe' : 'eastAsia', { winter: true })} x={x} y={y} s={s} f={f} seed={i} flip={dir < 0} st={{ walk: walkPhase(d / s), facing: dir as 1 | -1, stride: 62, handR: [140, -400], gestR: 'hold' }} hold={<Suitcase c={['#2a5aa8', '#c8282a', '#3a3a40', '#e8a030'][i % 4]} />} />; })}</g>} />;
};
// S13 · 48.66 — 23 Jan 2020: Wuhan under lockdown (the empty boulevard, signals blinking for nobody)
export { W3City as S13 } from './ValidationV9';
// S14 · 52.24 — a city of 11 million people saw its daily life come to a halt (residents at their windows)
export const S14: React.FC = () => {
  const f = useCurrentFrame();
  const win = [[110, 520], [330, 760], [110, 1000], [560, 1240], [330, 1480], [820, 980], [1040, 1200]];
  return <S8 p="e14" bg={APTS} keys={[{ f: 0, x: 540, y: 700, zoom: 1.2 }, { f: 110, x: 520, y: 1200, zoom: 1.12, ease: 'inOutCubic' }]}
    mg={<g>{win.map(([x, y], i) => <g key={i}><clipPath id={`ap${i}`}><rect x={x - 6} y={y - 100} width={130} height={150} /></clipPath><g clipPath={`url(#ap${i})`}><Who id={`r${i}`} who={citizen(70 + i, 'eastAsia', { mask: 0.4 })} x={x + 60} y={y + 260} s={0.32} f={f} seed={i} flip={i % 2 === 0} expr={i % 3 ? 'listen' : 'worried'} look={[i % 2 ? 6 : -6, 4]} st={i === 3 ? { handR: [120, -1000 + Math.sin(f * 0.3) * 40], gestR: 'open' } : idle(f, i, i % 2 ? 'cross' : 'hang')} /></g></g>)}</g>}
    overlay={<Plaque title="11 millones de habitantes" subtitle="Wuhan en confinamiento" at={14} />} />;
};
// S15 · 56.58 — hundreds of workers built a 1,000-bed hospital in about 10 days (time-lapse)
export const S15: React.FC = () => {
  const f = useCurrentFrame();
  const day = Math.min(10, Math.floor(sm(f, 0, 150) * 10) + 1);
  return <S8 p="e15" bg={BUILD} keys={[{ f: 0, x: 540, y: 1100, zoom: 1.05 }, { f: 160, x: 600, y: 1350, zoom: 1.3, ease: 'inOutCubic' }]}
    mg={<g>
      {Array.from({ length: 8 }, (_, i) => { const d = (f * (2 + i * 0.3) + i * 140) % 1300, s = 0.3 + (i % 3) * 0.06, w = medic(i, 'eastAsia', 0); return <Who key={i} id={`w${i}`} who={{ L: { ...w.L, hair: 'cap', hairBase: ['#e8a020', '#e8e8e0', '#2a5aa8'][i % 3], mask: '#2a5aa8' }, O: { ...w.O, top: '#2a5aa8', topShade: '#1a3a74', topLight: '#4a7ac8', bottom: '#2a3448' } }} x={-100 + d} y={1660 + (i % 4) * 90} s={s} f={f} seed={i} st={i % 3 === 0 ? { walk: walkPhase(d / s), stride: 60, facing: 1, handR: [60, -1000], handL: [-60, -1000], gestR: 'hold', gestL: 'hold' } : { walk: walkPhase(d / s), stride: 60, facing: 1 }} hold={i % 3 === 0 ? <rect x={-160} y={-40} width={320} height={30} fill="#c8c8c0" stroke={INK7} strokeWidth={3} /> : undefined} />; })}
      {Array.from({ length: 10 }, (_, i) => { const t = (f * 0.2 + i * 7) % 20 / 20; return <circle key={`sp${i}`} cx={760 + Math.cos(i) * 60 * t} cy={1260 - t * 80 + t * t * 160} r={3} fill="#ffd27a" opacity={1 - t} />; })}
    </g>}
    overlay={<><Plaque title="Hospital de Huoshenshan" subtitle="1.000 camas · ≈10 días" at={14} /><Big text={`Día ${day}`} y={1620} o={sm(f, 10, 20)} /></>} />;
};
// S16 · 61.88 — a race against something they could not even see (scale dive: floodlight dust → micro world)
export const S16: React.FC = () => {
  const f = useCurrentFrame();
  const k = sm(f, 0, 40);
  return <S8 p="e16" keys={[{ f: 0, x: 540, y: 960, zoom: 0.35 }, { f: 40, x: 540, y: 960, zoom: 1.15, ease: 'inOutCubic' }, { f: 90, x: 560, y: 930, zoom: 1.3 }]} vignette={0.35}
    mg={<g><MicroScene f={f * 1.6 + 300} drift={2} hero={[540, 960, 260]} /><rect x={-3000} y={-3000} width={7000} height={8000} fill="#ffe8b0" opacity={(1 - k) * 0.6} /></g>} />;
};
// S17 · 64.86 — February: the Diamond Princess quarantined in Japan
export const S17: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="e17" bg={PORT} keys={[{ f: 0, x: 380, y: 1100, zoom: 1.1 }, { f: 115, x: 700, y: 1240, zoom: 1.22, ease: 'inOutQuad' }]}
    mg={<g>
      <g transform={`translate(${200 + f * 1.4},2110)`}><rect x={-170} y={-170} width={340} height={170} rx={20} fill="#f4f4f2" stroke={INK7} strokeWidth={5} /><rect x={-150} y={-150} width={120} height={70} fill="#9fb8c8" /><path d="M60,-120 L100,-120 M80,-140 L80,-100" stroke="#c0272d" strokeWidth={14} /><rect x={-40} y={-196} width={80} height={24} rx={6} fill={Math.floor(f / 6) % 2 ? '#ff3b4a' : '#3d7bff'} />{[-110, 110].map((wx) => <circle key={wx} cx={wx} cy={0} r={36} fill="#1b1a1e" />)}</g>
      {[0, 1, 2].map((i) => <Who key={i} id={`pp${i}`} who={medic(i, 'eastAsia', 2)} x={640 + i * 140 - f * 0.6} y={2040 + i * 30} s={0.42} f={f} seed={i} flip st={i ? { walk: walkPhase(f * 1.4), facing: -1, stride: 50 } : mergeSt(talkSt(f, i, 0.6))} talk={i === 0} />)}
    </g>}
    overlay={<Plaque title="Diamond Princess" subtitle="Cuarentena en Yokohama · febrero de 2020" at={12} />} />;
};
// S18 · 68.76 — more than 700 people on board were infected (cabin balconies, masked passengers)
export const S18: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="e18" bg={PORT} keys={[{ f: 0, x: 300, y: 980, zoom: 2.6 }, { f: 105, x: 520, y: 1000, zoom: 2.2, ease: 'inOutQuad' }]}
    mg={<g>{[[180, 1037], [320, 1037], [470, 947], [640, 947], [760, 857]].map(([x, y], i) => <g key={i}><clipPath id={`bal${i}`}><rect x={x - 40} y={y - 120} width={80} height={130} /></clipPath><g clipPath={`url(#bal${i})`}><Who id={`pa${i}`} who={citizen(80 + i, i % 2 ? 'europe' : 'eastAsia', { mask: 1 })} x={x} y={y + 90} s={0.13} f={f} seed={i} flip={i % 2 === 1} expr={i % 2 ? 'worried' : 'listen'} st={i === 2 ? { handR: [120, -1000 + Math.sin(f * 0.3) * 40], gestR: 'open' } : idle(f, i, 'cross')} /></g></g>)}</g>}
    overlay={<Big text="+700" sub="contagios a bordo" o={sm(f, 10, 24)} y={1480} />} />;
};
// S19 · 72.24 — Italy: hospitals began to saturate (ICU at full capacity, staff in PPE moving fast)
export const S19: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="e19" bg={ICU} keys={[{ f: 0, x: 540, y: 1500, zoom: 1.25, rot: 1 }, { f: 90, x: 600, y: 1600, zoom: 1.4, rot: -1, ease: 'inOutQuad' }]}
    mg={<g>
      <Who id="d1" who={medic(1, 'europe', 2)} x={300 + f * 2} y={1900} s={0.85} f={f} seed={1} st={{ walk: walkPhase(f * 2 / 0.85), facing: 1, stride: 70, chest: 4 }} expr="worried" />
      <Who id="d2" who={medic(2, 'europe', 2)} x={820} y={1780} s={0.72} f={f} seed={2} flip expr="worried" look={[-8, 10]} st={{ handL: [-200, -560], handR: [100, -580], gestL: 'open', chest: 12, headTilt: 12 }} />
    </g>}
    overlay={<Plaque title="Italia" subtitle="Marzo de 2020" at={10} />} />;
};
// S20 · 75.08 — military trucks leaving Bergamo at night (sober: convoy lights only, a resident watches)
export const S20: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="e20" bg={BERGAMO} keys={[{ f: 0, x: 540, y: 1300, zoom: 1.2 }, { f: 150, x: 560, y: 1380, zoom: 1.3, ease: 'linear' }]} vignette={0.4}
    mg={<g>
      {[0, 1, 2, 3].map((i) => { const t = ((f * 0.004 + i * 0.22) % 1), y = 1520 + t * 700, x = 560 + (t - 0.2) * 60, s = 0.4 + t * 1.3;
        return <g key={i} transform={`translate(${x},${y}) scale(${s})`}><rect x={-120} y={-260} width={240} height={200} rx={10} fill="#3a4430" stroke={INK7} strokeWidth={5} /><path d="M-120,-260 C-120,-320 120,-320 120,-260" fill="#4a5440" stroke={INK7} strokeWidth={5} /><rect x={-110} y={-70} width={220} height={60} fill="#22281c" />{[-80, 80].map((hx) => <g key={hx}><circle cx={hx} cy={-40} r={16} fill="#fff4d0" /><ellipse cx={hx} cy={60} rx={60} ry={120} fill="#fff4d0" opacity={0.12} /></g>)}</g>; })}
      <Who id="res" who={citizen(90, 'europe', { winter: true, mask: 1 })} x={130} y={1640} s={0.36} f={f} seed={4} expr="downcast" look={[8, 6]} st={mergeSt(idle(f, 3, 'cross'), { headTilt: 10 })} />
    </g>}
    overlay={<Plaque title="Bérgamo, Italia" subtitle="Marzo de 2020" at={14} />} />;
};
