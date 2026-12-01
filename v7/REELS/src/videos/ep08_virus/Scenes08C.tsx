// Ep08 · Acto 3 (146 – 231.8 s): la vacuna, el Nobel, las variantes, el fin de la emergencia, el origen, el aprendizaje.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK7 } from '../../v7/GeometryV7';
import { SeatedPerson } from '../../v7/RigV7';
import { blinkAt, breathePose, walkPhase } from '../../v7/RigV7Motion';
import { GLOBE, MARKET_CLOSED, MEMORIAL, ORIGIN } from '../../v9/ExteriorsV9';
import { citizen, idle, lerp, medic, mergeSt, sm, talkSt } from '../../v9/KitV9';
import { MicroScene, Virion, VARIANT_PAL } from '../../v9/MicroV9';
import { AIRPORT, NOBEL, PRESS, VAX } from '../../v9/RoomsV9';
import { CITY_BG2, COAT, KARIKO, LAB_BG2 } from '../../v9/SetsV9';
import { P_HUG } from '../ep06_banco_rio/Cast';
import { Spread } from './Scenes08A';
import { Podium, SPEAKER, WEISSMAN } from './Scenes08B';
import { Big, Plaque, S8, Suitcase, Who } from './Kit08';

// S39 · 146.2 — when the new coronavirus appeared, those years of research became fundamental (2020 lab team, masks)
export const S39: React.FC = () => {
  const f = useCurrentFrame(); const rack = sm(f, 60, 90);
  const team = [0, 1, 2].map((i) => ({ L: { ...citizen(170 + i, (['europe', 'africa', 'eastAsia'] as const)[i]).L, mask: '#a8d4ec' }, O: COAT(['#3a5a7a', '#6a4a3a', '#4a6a4a'][i], '#2a2a2a') }));
  return <S8 p="e39" bg={LAB_BG2} focus={lerp(0.3, 1, rack)} keys={[{ f: 0, x: 520, y: 1400, zoom: 1.45 }, { f: 160, x: 560, y: 1300, zoom: 1.3, ease: 'inOutQuad' }]}
    mg={<g>
      <Who id="t1" who={team[0]} x={300} y={2120} s={0.95} f={f} seed={1} expr="resolve" look={[10, 10]} st={{ handR: [170, -620], handL: [-40, -600], gestR: 'hold', gestL: 'hold', chest: 6, headTilt: 10 }} hold={<rect x={-10} y={-130} width={22} height={150} rx={9} fill="#e8eaee" stroke={INK7} strokeWidth={3} />} />
      <Who id="t2" who={team[1]} x={640} y={1900} s={0.75} f={f} seed={2} flip expr="listen" talk look={[-8, 4]} st={talkSt(f, 2, 0.5)} />
      <Who id="t3" who={team[2]} x={900} y={2080} s={0.9} f={f} seed={3} flip expr="moved" look={[-6, 6]} st={idle(f, 3, 'chin')} />
    </g>}
    fg={<g opacity={1 - rack * 0.6}><rect x={-500} y={1760} width={2100} height={40} fill="#1c1e22" /><g transform="translate(160,1760)">{Array.from({ length: 6 }, (_, k) => <rect key={k} x={-80 + k * 30} y={-110} width={20} height={100} rx={9} fill="#f4f6f8" stroke={INK7} strokeWidth={2} />)}</g></g>} />;
};
// S40 · 151.5 — December 2020: the first vaccination campaigns against COVID (an elderly woman, a nurse, a queue)
export const S40: React.FC = () => {
  const f = useCurrentFrame(); const prep = sm(f, 20, 60);
  const old = citizen(180, 'europe'), grand = { ...old, L: { ...old.L, hair: 'bun' as const, hairBase: '#d8d0c8', glasses: true, mask: '#f2f4f2' } };
  return <S8 p="e40" bg={VAX} focus={0.6} keys={[{ f: 0, x: 600, y: 1500, zoom: 1.45 }, { f: 120, x: 520, y: 1520, zoom: 1.55, ease: 'inOutQuad' }]}
    mg={<g>
      <SeatedPerson id="gr" x={430} y={2150} s={0.95} L={grand.L} O={{ ...grand.O, top: '#7a5a8a', topShade: '#4e3a5a', topLight: '#9a7aaa' }} pose={breathePose({ ...P_HUG, hands: 'free', elL: [-150, -380], wrL: [-60, -330], elR: [150, -380], wrR: [70, -330], headTilt: -6 }, f, 1)} expr="calmConcern" look={[10, 2]} light={[-0.6, -0.6]} blink={blinkAt(f, 1)} />
      <Who id="nu" who={medic(7, 'europe', 1)} x={780} y={2160} s={0.98} f={f} seed={2} flip expr="calmConcern" talk={f < 40} look={[-10, 8]} st={{ handL: [lerp(-120, -260, prep), lerp(-560, -700, prep)], handR: [lerp(100, -60, prep), lerp(-560, -720, prep)], gestL: 'hold', gestR: 'hold', chest: prep * 10, headTilt: 10 }}
        holdL={<g transform="rotate(-100)"><rect x={-6} y={-30} width={12} height={80} rx={4} fill="#f4f8f8" stroke={INK7} strokeWidth={2.5} /><rect x={-3} y={-60} width={6} height={30} fill="#d8dcdc" /></g>} />
    </g>}
    overlay={<Plaque title="Diciembre de 2020" subtitle="Primeras campañas de vacunación contra la COVID-19" at={12} />} />;
};
// S41 · 155.78 — unusually fast, thanks to decades of research and international mobilisation (labs linked across the globe)
export const S41: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="e41" bg={GLOBE} bgDepth={0.95} keys={[{ f: 0, x: 540, y: 1000, zoom: 0.95, rot: 3 }, { f: 230, x: 540, y: 980, zoom: 1.15, rot: -2, ease: 'inOutQuad' }]}
    mg={<Spread f={f} t={sm(f, 0, 160)} links={1} />} overlay={<Plaque title="Cooperación científica internacional" at={20} />} />;
};
// S42 · 163.44 — 2023: Karikó and Weissman receive the Nobel Prize in Physiology or Medicine
export const S42: React.FC = () => {
  const f = useCurrentFrame(); const bow = sm(f, 40, 60) * (1 - sm(f, 80, 100));
  return <S8 p="e42" bg={NOBEL} keys={[{ f: 0, x: 540, y: 1250, zoom: 1.0 }, { f: 130, x: 540, y: 1320, zoom: 1.25, ease: 'inOutCubic' }]}
    mg={<g>
      {[['kk', KARIKO, 400, 1], ['dw', WEISSMAN, 690, -1]].map(([id, who, x, d], i) => <Who key={i} id={String(id)} who={{ ...(who as typeof KARIKO), O: { ...(who as typeof KARIKO).O, top: '#1c1e26', topShade: '#0e1016', topLight: '#3a3e4a', inner: '#f4f4f0', innerShade: '#c8c8c4' } }} x={Number(x)} y={1520} s={0.62} f={f} seed={i + 4} flip={Number(d) < 0} expr="moved" look={[0, 2]} st={{ chest: bow * 16, headTilt: bow * 12, handR: i === 0 ? [80, -600] : undefined, handL: i === 1 ? [-80, -600] : undefined, gestR: 'hold', gestL: 'hold' }}
        hold={i === 0 ? <g><rect x={-60} y={-40} width={120} height={84} fill="#2a4a9a" stroke={INK7} strokeWidth={3} /><circle cx={0} cy={0} r={22} fill="#c8a04a" stroke={INK7} strokeWidth={2} /></g> : undefined} holdL={i === 1 ? <g><rect x={-60} y={-40} width={120} height={84} fill="#2a4a9a" stroke={INK7} strokeWidth={3} /><circle cx={0} cy={0} r={22} fill="#c8a04a" stroke={INK7} strokeWidth={2} /></g> : undefined} />)}
    </g>}
    fg={<g>{Array.from({ length: 6 }, (_, i) => <Who key={i} id={`au${i}`} who={citizen(190 + i, (['europe', 'eastAsia', 'africa', 'latam'] as const)[i % 4])} x={-60 + i * 220} y={2780} s={0.8} f={f} seed={i} look={[0, -8]} st={{ handL: [-20 + Math.abs(Math.sin(f * 0.5 + i)) * 30, -820], handR: [20 - Math.abs(Math.sin(f * 0.5 + i)) * 30, -830], gestL: 'open', gestR: 'open', headTilt: -6 }} />)}</g>}
    overlay={<Plaque title="Premio Nobel de Fisiología o Medicina 2023" subtitle="Katalin Karikó · Drew Weissman" at={14} />} />;
};
// S43 · 167.86 — but the virus kept evolving: variants such as Delta and Omicron drove new waves
export const S43: React.FC = () => {
  const f = useCurrentFrame(); const a = sm(f, 60, 80), b = sm(f, 110, 130);
  return <S8 p="e43" keys={[{ f: 0, x: 540, y: 960, zoom: 1.25 }, { f: 180, x: 540, y: 980, zoom: 1.05, ease: 'inOutQuad' }]} vignette={0.35}
    mg={<g>
      <MicroScene f={f + 1300} hero={[540, 760, 200]} />
      <g opacity={a}><Virion id="vd" x={300} y={1300} r={150} ay={f * 0.014} pal={VARIANT_PAL.delta} /></g>
      <g opacity={b}><Virion id="vo" x={800} y={1450} r={150} ay={-f * 0.012} pal={VARIANT_PAL.omicron} /></g>
    </g>}
    overlay={<>{a > 0.1 ? <svg width={1080} height={1920} style={{ position: 'absolute', opacity: a }}><text x={300} y={1520} fontSize={54} fontFamily="Georgia, serif" fill="#ffc07a" textAnchor="middle" stroke="#0a0a0e" strokeWidth={6} paintOrder="stroke">Delta</text></svg> : null}{b > 0.1 ? <svg width={1080} height={1920} style={{ position: 'absolute', opacity: b }}><text x={800} y={1670} fontSize={54} fontFamily="Georgia, serif" fill="#d0a0ff" textAnchor="middle" stroke="#0a0a0e" strokeWidth={6} paintOrder="stroke">Ómicron</text></svg> : null}<Plaque title="Variantes de SARS-CoV-2" at={10} /></>} />;
};
// S44 · 173.94 — vaccines, acquired immunity and treatments reduced the impact (the street comes back)
export const S44: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="e44" bg={CITY_BG2} keys={[{ f: 0, x: 600, y: 1300, zoom: 1.1 }, { f: 190, x: 520, y: 1500, zoom: 1.3, ease: 'inOutCubic' }]}
    mg={<g>{Array.from({ length: 9 }, (_, i) => { const dir = i % 2 ? -1 : 1, y = 1640 + (i % 5) * 110, s = 0.3 + (y - 1600) / 1400, d = f * (1.6 + (i % 3) * 0.4) + i * 160, x = (dir > 0 ? -200 : 1300) + dir * (d % 1500);
      return <Who key={i} id={`p${i}`} who={citizen(200 + i, 'eastAsia', { mask: 0.35 })} x={x} y={y} s={s} f={f} seed={i} flip={dir < 0} talk={i === 3} st={i === 3 ? mergeSt(talkSt(f, i, 0.5)) : { walk: walkPhase(d / s), facing: dir as 1 | -1, stride: 60 }} />; })}</g>}
    overlay={<Plaque title="Vacunas · inmunidad adquirida · tratamientos" at={14} />} />;
};
// S45 · 180.38 — 5 May 2023: WHO ends the international health emergency
export const S45: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="e45" bg={PRESS} keys={[{ f: 0, x: 540, y: 1150, zoom: 1.6, rot: 1 }, { f: 180, x: 540, y: 1180, zoom: 1.4, rot: -1, ease: 'inOutQuad' }]}
    mg={<g><Who id="sp" who={SPEAKER} x={560} y={1380} s={0.55} f={f} seed={3} expr="calmConcern" talk look={[0, 4]} st={mergeSt(talkSt(f, 8, 0.5))} /><Podium /></g>}
    overlay={<Plaque title="5 de mayo de 2023" subtitle="Fin de la emergencia sanitaria internacional" at={14} />} />;
};
// S46 · 186.44 — that did not mean the virus had disappeared (it drifts on, smaller, in the light)
export const S46: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="e46" keys={[{ f: 0, x: 540, y: 960, zoom: 0.9 }, { f: 90, x: 540, y: 960, zoom: 1.05, ease: 'inOutQuad' }]} vignette={0.3}
    mg={<g><MicroScene f={f + 1700} hero={[540, 960, 140]} /><rect x={-3000} y={-3000} width={7000} height={8000} fill="#e8f4ff" opacity={0.12} /></g>} />;
};
// S47 · 189.46 — millions had lost their lives; millions of families would never be the same (memorial wall)
export const S47: React.FC = () => {
  const f = useCurrentFrame(); const touch = sm(f, 50, 90);
  return <S8 p="e47" bg={MEMORIAL} keys={[{ f: 0, x: 380, y: 1300, zoom: 1.3 }, { f: 180, x: 640, y: 1340, zoom: 1.3, ease: 'linear' }]} vignette={0.3}
    mg={<g>
      <Who id="w1" who={citizen(210, 'europe')} x={420} y={2000} s={0.9} f={f} seed={1} expr="moved" look={[4, -4]} st={{ handR: [lerp(120, 200, touch), lerp(-500, -1000, touch)], gestR: 'open', chest: 3, headTilt: -4 }} />
      <Who id="w2" who={citizen(211, 'latam')} x={760} y={2060} s={0.95} f={f} seed={2} flip expr="downcast" look={[-4, 8]} st={mergeSt(idle(f, 2, 'clasp'), { headTilt: 12, chest: 6 })} />
      <Who id="w3" who={citizen(212, 'africa')} x={980} y={1900} s={0.78} f={f} seed={3} flip expr="calmConcern" st={idle(f, 4, 'pocket')} />
    </g>}
    overlay={<Plaque title="Millones de vidas perdidas" at={20} />} />;
};
// S48 · 195.46 — one question remained unresolved: how did it all begin? (the closed market at night)
export const S48: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="e48" bg={MARKET_CLOSED} keys={[{ f: 0, x: 540, y: 1400, zoom: 1.05 }, { f: 110, x: 540, y: 1280, zoom: 1.4, ease: 'inOutCubic' }]} vignette={0.45}
    mg={<rect x={-500} y={1200} width={2100} height={600} fill="#9ab0c8" opacity={0.05 + Math.sin(f * 0.05) * 0.02} />}
    overlay={f > 70 ? <Big text="¿Cómo comenzó?" o={sm(f, 70, 90)} y={600} /> : null} />;
};
// S49 · 199.26 — June 2025: WHO experts — evidence favours a zoonotic origin; a lab incident cannot be fully ruled out
export const S49: React.FC = () => {
  const f = useCurrentFrame(); const left = sm(f, 60, 90), right = sm(f, 200, 230);
  return <S8 p="e49" bg={ORIGIN} focus={1} keys={[{ f: 0, x: 540, y: 1100, zoom: 1.0 }, { f: 120, x: 330, y: 1060, zoom: 1.35, ease: 'inOutCubic' }, { f: 200, x: 330, y: 1060, zoom: 1.35 }, { f: 300, x: 760, y: 1160, zoom: 1.35, ease: 'inOutCubic' }]}
    mg={<g>
      <g opacity={left}><rect x={120} y={360} width={360} height={110} rx={14} fill="#2a6a4a" stroke={INK7} strokeWidth={4} /><text x={300} y={410} fontSize={34} fill="#ffffff" textAnchor="middle" fontFamily="Georgia, serif">HIPÓTESIS</text><text x={300} y={450} fontSize={26} fill="#e8f4e8" textAnchor="middle" fontFamily="Georgia, serif">origen animal (zoonótico)</text>
        <text x={300} y={1610} fontSize={26} fill="#2a6a4a" textAnchor="middle" fontFamily="Georgia, serif">favorecida por las pruebas disponibles</text></g>
      <g opacity={right}><rect x={600} y={760} width={360} height={110} rx={14} fill="#8a5a2a" stroke={INK7} strokeWidth={4} /><text x={780} y={810} fontSize={34} fill="#ffffff" textAnchor="middle" fontFamily="Georgia, serif">HIPÓTESIS</text><text x={780} y={850} fontSize={26} fill="#f8ecd8" textAnchor="middle" fontFamily="Georgia, serif">incidente de laboratorio</text>
        <text x={780} y={1720} fontSize={26} fill="#8a5a2a" textAnchor="middle" fontFamily="Georgia, serif">no descartada: falta información</text></g>
    </g>}
    overlay={<Plaque title="Informe de expertos de la OMS (SAGO)" subtitle="Junio de 2025" at={12} />} />;
};
// S50 · 210.36 — no investigation has established with absolute certainty how the first human infection happened
export const S50: React.FC = () => {
  const f = useCurrentFrame(); const blur = sm(f, 0, 60);
  return <S8 p="e50" bg={ORIGIN} focus={1 - blur} keys={[{ f: 0, x: 540, y: 1150, zoom: 1.2 }, { f: 150, x: 540, y: 1100, zoom: 1.0, ease: 'inOutQuad' }]}
    mg={<text x={540} y={1180} fontSize={420} fill="#5a4a3a" textAnchor="middle" fontFamily="Georgia, serif" opacity={0.25 + blur * 0.55}>?</text>}
    overlay={<Plaque title="Origen sin determinar" subtitle="Sin certeza absoluta sobre la primera infección humana" at={20} />} />;
};
// S51 · 215.48 — a microscopic virus reminded us how connected we are
export const S51: React.FC = () => {
  const f = useCurrentFrame(); const k = sm(f, 0, 40);
  return <S8 p="e51" bg={GLOBE} bgDepth={0.95} keys={[{ f: 0, x: 540, y: 1000, zoom: 3.0 }, { f: 60, x: 540, y: 1000, zoom: 1.0, ease: 'inOutCubic' }, { f: 90, x: 540, y: 1000, zoom: 0.95 }]}
    mg={<g><Spread f={f} t={1} links={1} /><g opacity={1 - k}><Virion id="cv" x={540 + 192} y={1000 - 108} r={60} ay={f * 0.02} detail={0} /></g></g>} />;
};
// S52 · 218.46 — an infection in one city could change lives on the other side of the planet (Wuhan ↔ another city)
export const S52: React.FC = () => {
  const f = useCurrentFrame(); const split = sm(f, 30, 60);
  return <S8 p="e52" bg={CITY_BG2} keys={[{ f: 0, x: 540, y: 1500, zoom: 1.2 }, { f: 120, x: 540, y: 1520, zoom: 1.25 }]}
    mg={<g>
      <Who id="a" who={citizen(220, 'eastAsia', { mask: 1 })} x={300} y={2000} s={0.85} f={f} seed={1} expr="worried" look={[6, 8]} st={idle(f, 1, 'phone')} />
      <clipPath id="e52c"><rect x={lerp(1100, 540, split)} y={-500} width={1200} height={3000} /></clipPath>
      <g clipPath="url(#e52c)"><rect x={-500} y={-500} width={2100} height={3000} fill="#d8a878" /><rect x={-500} y={1500} width={2100} height={1000} fill="#a87a58" />
        {Array.from({ length: 5 }, (_, i) => <rect key={i} x={520 + i * 140} y={700 + (i % 2) * 80} width={120} height={800} fill={['#e8c890', '#c8a070', '#f0d8a8'][i % 3]} stroke={INK7} strokeWidth={3} />)}
        <Who id="b" who={citizen(221, 'latam', { mask: 1 })} x={800} y={2000} s={0.85} f={f} seed={2} flip expr="worried" look={[-6, 8]} st={idle(f, 2, 'phone')} /></g>
      <path d={`M${lerp(1100, 540, split)},-500 L${lerp(1100, 540, split)},2500`} stroke="#ffffff" strokeWidth={8} />
    </g>} />;
};
// S53 · 222.48 — what we can achieve when we share knowledge and work together (a diverse team, data shared)
export const S53: React.FC = () => {
  const f = useCurrentFrame(); const hi = sm(f, 80, 96) * (1 - sm(f, 110, 126));
  const team = [0, 1, 2, 3].map((i) => ({ L: citizen(230 + i, (['africa', 'europe', 'latam', 'eastAsia'] as const)[i]).L, O: COAT(['#6a4a3a', '#3a5a7a', '#7a4a6a', '#4a6a4a'][i], '#2a2a2a') }));
  return <S8 p="e53" bg={LAB_BG2} focus={0.5} keys={[{ f: 0, x: 540, y: 1400, zoom: 1.3 }, { f: 140, x: 560, y: 1360, zoom: 1.45, ease: 'inOutQuad' }]}
    mg={<g>{team.map((w, i) => <Who key={i} id={`tm${i}`} who={w} x={180 + i * 240} y={2080 + (i % 2) * 60} s={0.9} f={f} seed={i} flip={i > 1} expr={hi > 0.3 ? 'moved' : 'listen'} talk={i === 1 && f < 80} look={[i > 1 ? -6 : 6, 4]}
      st={i === 1 || i === 2 ? { handR: i === 1 ? [lerp(140, 260, hi), lerp(-560, -1000, hi)] : undefined, handL: i === 2 ? [lerp(-140, -260, hi), lerp(-560, -1000, hi)] : undefined, gestR: 'open', gestL: 'open', chest: (i === 1 ? 1 : -1) * hi * 6 } : idle(f, i, i ? 'cross' : 'hip')} />)}</g>}
    overlay={<Plaque title="Conocimiento compartido" at={14} />} />;
};
// S54 · 227.26 — the world moved again (busy airport, a long-awaited hug); fade
export const S54: React.FC = () => {
  const f = useCurrentFrame(); const meet = sm(f, 10, 60);
  const A = citizen(240, 'latam'), Bq = citizen(241, 'latam');
  return <S8 p="e54" bg={AIRPORT} keys={[{ f: 0, x: 540, y: 1500, zoom: 1.35 }, { f: 135, x: 540, y: 1420, zoom: 1.15, ease: 'inOutQuad' }]}
    mg={<g>
      {Array.from({ length: 6 }, (_, i) => { const dir = i % 2 ? -1 : 1, y = 1600 + (i % 3) * 90, s = 0.32 + (y - 1500) / 1700, d = f * 2 + i * 220, x = (dir > 0 ? -200 : 1300) + dir * (d % 1500);
        return <Who key={i} id={`tr${i}`} who={citizen(250 + i, (['europe', 'eastAsia', 'africa'] as const)[i % 3])} x={x} y={y} s={s} f={f} seed={i} flip={dir < 0} st={{ walk: walkPhase(d / s), facing: dir as 1 | -1, stride: 62, handR: [140, -400], gestR: 'hold' }} hold={<Suitcase c={['#2a5aa8', '#c8282a', '#3a3a40'][i % 3]} />} />; })}
      <Who id="a" who={A} x={lerp(220, 470, meet)} y={2100} s={0.95} f={f} seed={1} expr="moved" look={[8, 0]} st={meet < 1 ? { walk: walkPhase(meet * 250 / 0.95), facing: 1, stride: 50 } : { handR: [260, -760], handL: [200, -640], gestR: 'open', gestL: 'open', chest: 8 }} />
      <Who id="b" who={Bq} x={lerp(860, 640, meet)} y={2110} s={0.95} f={f} seed={2} flip expr="moved" look={[-8, 0]} st={meet < 1 ? { walk: walkPhase(meet * 220 / 0.95), facing: -1, stride: 50 } : { handL: [-260, -760], handR: [-200, -640], gestR: 'open', gestL: 'open', chest: -8 }} />
    </g>} />;
};

void SeatedPerson; void Virion;
