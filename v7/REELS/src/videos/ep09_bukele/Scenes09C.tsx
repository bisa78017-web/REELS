// Ep09 · Bloque C (133.6 – 214.3 s): consecuencias, opiniones divididas, advertencia de la ONU, reflexión y cierre.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK7 } from '../../v7/GeometryV7';
import { walkPhase } from '../../v7/RigV7Motion';
import { idle, lerp, mergeSt, rr, sm, talkSt } from '../../v9/KitV9';
import { Static } from '../../v9/StaticV9';
import { BUKELE, civilian, diplomat, journalist, salvadoran, soldier, TECHS } from '../../v10/CastV10';
import { PAP_DAY, PAP_NIGHT } from '../../v10/HaitiV10';
import { HANGAR, OFFICE_SV, ROOF_DAY } from '../../v10/SetsV10';
import { BRIEFING, HT_STREET, HT_STREET_CRISIS, RUINS, SV_STREET, VIGIL } from '../../v10/SetsV10b';
import { Car, Helicopter, TapTap } from '../../v10/VehiclesV10';
import { Plaque, S8, Who } from '../ep08_virus/Kit08';
import { Badge, InfoCard, Smoke, XPost } from './Kit09';
import { Lectern } from './Scenes09B';

const BK = BUKELE;
// A33 · 133.58 — however, there was a problem (the day after: the damaged villa, smoke residue, tape — empty of people)
export const A33: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="a33" bg={RUINS} keys={[{ f: 0, x: 380, y: 1300, zoom: 1.35 }, { f: 140, x: 700, y: 1260, zoom: 1.3, ease: 'linear' }]}
    bgExtra={<Smoke x={820} y={1100} f={f + 900} s={0.45} c="#8a8480" />} overlay={<><Badge /><Plaque title="La propiedad, días después" subtitle="Wilson Joseph no fue capturado" at={20} /></>} />;
};
// A34 · 138.24 — and the four technicians' whereabouts remained unclear (vigil: a relative touches one of the frames)
export const A34: React.FC = () => {
  const f = useCurrentFrame(); const W = salvadoran(3); const reach = sm(f, 20, 60);
  return <S8 p="a34" bg={VIGIL} focus={0.8} keys={[{ f: 0, x: 600, y: 1250, zoom: 1.6 }, { f: 105, x: 560, y: 1230, zoom: 1.75, ease: 'linear' }]} vignette={0.45}
    mg={<g><Who id="re" who={{ ...W, L: { ...W.L, hair: 'bun' as const } }} x={700} y={2250} s={1.0} f={f} seed={3} flip light={[0.6, -0.6]} expr="moved" look={[-6, -8]} st={{ body: W.body, handL: [lerp(-120, -300, reach), lerp(-520, -1040, reach)], gestL: 'open', chest: -4, headTilt: -8 }} />
      {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={-280 + i * 168} cy={1600 + Math.sin(f * 0.4 + i) * 2} rx={6} ry={11} fill="#ffcf6a" />)}</g>}
    overlay={<Plaque title="Paradero sin esclarecer" subtitle="Según las fuentes disponibles a finales de noviembre" at={10} />} />;
};
// A35 · 141.82 — the intervention divided opinion; for many Haitians it meant new hope (street conversation: reactions differ)
export const A35: React.FC = () => {
  const f = useCurrentFrame(); const P = [civilian(90), civilian(91), civilian(92), civilian(93)];
  return <S8 p="a35" bg={HT_STREET} keys={[{ f: 0, x: 420, y: 1640, zoom: 1.3 }, { f: 235, x: 660, y: 1600, zoom: 1.3, ease: 'linear' }]}
    mg={<g>
      <Who id="h0" who={P[0]} x={240} y={2120} s={0.74} f={f} seed={90} expr="moved" talk look={[8, -2]} st={mergeSt(talkSt(f, 0, 0.9), { body: P[0].body })} />
      <Who id="h1" who={P[1]} x={470} y={2140} s={0.7} f={f} seed={91} flip expr="listen" look={[-8, -2]} st={mergeSt(idle(f, 91, 'cross'), { body: P[1].body })} />
      <Who id="h2" who={P[2]} x={780} y={2100} s={0.72} f={f} seed={92} expr="worried" talk={f > 120} look={[8, 0]} st={mergeSt(f > 120 ? talkSt(f, 3, 0.6) : idle(f, 92, 'hip'), { body: P[2].body })} />
      <Who id="h3" who={P[3]} x={1000} y={2120} s={0.7} f={f} seed={93} flip expr="calmConcern" look={[-10, 0]} st={mergeSt(idle(f, 93, 'bag'), { body: P[3].body })} />
      <g transform={`translate(${1500 - f * 3},1800)`}><TapTap x={0} y={0} s={0.42} wheel={f * 0.3} /></g>
    </g>}
    overlay={<Plaque title="Opiniones divididas" subtitle="Para muchos haitianos, una nueva esperanza" at={14} />} />;
};
// A36 · 149.74 — Bukele had drastically reduced homicides in El Salvador (San Salvador daytime: ordinary life)
export const A36: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="a36" bg={SV_STREET} keys={[{ f: 0, x: 400, y: 1500, zoom: 1.15 }, { f: 104, x: 640, y: 1480, zoom: 1.2, ease: 'linear' }]}
    mg={<g>{[0, 1, 2, 3, 4].map((i) => { const W = salvadoran(i + 10), dir = i % 2 ? -1 : 1, d = f * (1.8 + (i % 3) * 0.4) + i * 220, y = 1700 + (i % 3) * 140, s = 0.36 + (y - 1600) / 1400; return <Who key={i} id={`p${i}`} who={W} x={(dir > 0 ? -200 : 1300) + dir * (d % 1500)} y={y} s={s} f={f} seed={i + 50} flip={dir < 0} st={{ body: W.body, walk: walkPhase(d / s), facing: dir as 1 | -1, stride: 62 }} />; })}
      <Car x={1400 - f * 6} y={2300} s={0.6} kind="sedan" c="#e8e8e4" wheel={f * 0.4} /></g>}
    overlay={<Plaque title="El Salvador" subtitle="Fuerte descenso de los homicidios bajo Bukele" at={14} />} />;
};
// A37 · 153.20 — though his methods also drew human-rights complaints (press conference of rights organisations)
export const A37: React.FC = () => {
  const f = useCurrentFrame(); const D = diplomat(2);
  return <S8 p="a37" bg={BRIEFING} focus={0.6} keys={[{ f: 0, x: 540, y: 1200, zoom: 1.4 }, { f: 115, x: 520, y: 1220, zoom: 1.3, ease: 'inOutQuad' }]}
    mg={<g><Who id="sp" who={D} x={540} y={1500} s={0.55} f={f} seed={12} expr="resolve" talk look={[0, 4]} st={mergeSt(talkSt(f, 12, 0.6), { body: D.body })} /><Lectern /></g>}
    fg={<g>{[0, 1, 2].map((i) => { const J = journalist(i + 4); return <Who key={i} id={`j${i}`} who={J} x={140 + i * 400} y={2650} s={0.74} f={f} seed={i + 40} look={[0, -6]} st={{ body: J.body, handR: [60, -700], handL: [-50, -690], gestR: 'hold', gestL: 'hold', headTilt: 10 }} hold={<rect x={-50} y={-60} width={100} height={70} rx={8} fill="#1c1e22" stroke={INK7} strokeWidth={3} />} />; })}</g>} fgDepth={1.2}
    overlay={<Plaque title="Denuncias por violaciones de derechos humanos" subtitle="Organizaciones nacionales e internacionales" at={14} />} />;
};
// A38 · 157.10 — others feared exporting that strategy could worsen Haiti's situation (residents look up as helicopters pass)
export const A38: React.FC = () => {
  const f = useCurrentFrame(); const P = [civilian(100), civilian(101)]; const look = sm(f, 30, 50);
  return <S8 p="a38" bg={HT_STREET_CRISIS} keys={[{ f: 0, x: 540, y: 1900, zoom: 1.5, rot: -2 }, { f: 158, x: 560, y: 1700, zoom: 1.35, rot: 1, ease: 'inOutQuad' }]}
    bgExtra={<g transform={`translate(${1400 - f * 7},620) scale(0.16)`}><Helicopter x={0} y={0} spin={1} lights f={f} /></g>}
    mg={<g><Who id="a" who={P[0]} x={380} y={2240} s={0.9} f={f} seed={100} expr={look > 0.5 ? 'worried' : 'listen'} look={[8, lerp(0, -14, look)]} st={mergeSt(idle(f, 100, 'clasp'), { body: P[0].body, headTilt: lerp(0, -12, look) })} />
      <Who id="b" who={P[1]} x={720} y={2260} s={0.86} f={f} seed={101} flip expr="worried" look={[4, lerp(0, -14, look)]} st={{ body: P[1].body, handL: [lerp(-120, -60, look), lerp(-440, -960, look)], gestL: 'relax', headTilt: lerp(0, -14, look) }} /></g>}
    overlay={<Plaque title="Temor a agravar la crisis" at={14} />} />;
};
// A39 · 162.38 — the UN warned much of the Salvadoran contingent operated outside the mission's command (diagram)
export const A39: React.FC = () => {
  const f = useCurrentFrame(); const a = sm(f, 10, 40), b = sm(f, 60, 100);
  return <S8 p="a39" bg={BRIEFING} focus={0} keys={[{ f: 0, x: 540, y: 1000, zoom: 1.0 }]} drift={0.1}
    mg={<g><rect x={-500} y={-500} width={2100} height={3000} fill="#0a1424" opacity={0.6} />
      <g opacity={a}><rect x={240} y={500} width={600} height={150} rx={20} fill="#2a5a8a" stroke="#e8f0f8" strokeWidth={4} /><text x={540} y={575} fontSize={40} fontFamily="Georgia, serif" fill="#ffffff" textAnchor="middle">Misión internacional</text><text x={540} y={620} fontSize={26} fontFamily="Arial, sans-serif" fill="#c8dcf0" textAnchor="middle">(Fuerza de Supresión de Pandillas)</text>
        <path d="M540,650 L540,760" stroke="#e8f0f8" strokeWidth={5} /><rect x={340} y={760} width={400} height={110} rx={16} fill="#3a6a9a" stroke="#e8f0f8" strokeWidth={3} /><text x={540} y={825} fontSize={30} fontFamily="Arial, sans-serif" fill="#ffffff" textAnchor="middle">Bajo su mando</text></g>
      <g opacity={b}><rect x={190} y={1040} width={700} height={170} rx={20} fill="#1e3a7a" stroke="#f2d25a" strokeWidth={5} strokeDasharray="20 12" /><text x={540} y={1115} fontSize={38} fontFamily="Georgia, serif" fill="#ffffff" textAnchor="middle">Gran parte del contingente</text><text x={540} y={1165} fontSize={30} fontFamily="Arial, sans-serif" fill="#f2d25a" textAnchor="middle">salvadoreño, fuera de ese mando</text>
        <path d="M540,870 L540,1040" stroke="#f2d25a" strokeWidth={5} strokeDasharray="14 12" /><path d="M500,950 L580,990 M580,950 L500,990" stroke="#ff6a5a" strokeWidth={8} /></g></g>}
    overlay={<Plaque title="Advertencia de las Naciones Unidas" at={10} />} />;
};
// A40 · 167.90 — while forces fought the gangs, questions grew: coordination, protection of civilians, a prolonged intervention
export const A40: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="a40" bg={PAP_NIGHT} bgDepth={0.8} vignette={0.45} keys={[{ f: 0, x: 380, y: 1500, zoom: 1.45 }, { f: 250, x: 700, y: 1250, zoom: 1.2, ease: 'inOutQuad' }]}
    bgExtra={<g>{[0, 1].map((i) => { const x = 1500 - ((f * (2 + i) + i * 600) % 1900); return <g key={i} transform={`translate(${x},${480 + i * 140}) scale(${0.08 + i * 0.03})`}><Helicopter x={0} y={0} body="#0c0e12" shade="#06080a" light="#1a1c22" spin={1} lights f={f + i * 5} /></g>; })}
      {Array.from({ length: 24 }, (_, i) => { const on = Math.sin(f * 0.03 + i * 1.7) > 0.2; return <rect key={i} x={100 + rr(i) * 900} y={1200 + rr(i + 3) * 700} width={14} height={18} fill={on ? '#ffd890' : '#1c1e24'} />; })}</g>}
    overlay={<svg width={1080} height={1920} style={{ position: 'absolute' }}>{['Coordinación militar', 'Protección de los civiles', 'Intervención prolongada'].map((t, i) => <g key={t} opacity={sm(f, 40 + i * 60, 60 + i * 60)}><rect x={150} y={1100 + i * 110} width={780} height={80} rx={14} fill="#0a0c12" opacity={0.8} /><text x={540} y={1153 + i * 110} fontSize={40} fontFamily="Georgia, serif" fill="#f2d25a" textAnchor="middle">¿{t}?</text></g>)}</svg>} />;
};
// A41 · 176.28 — destroying a property doesn't dismantle an organisation (wide on the ruins; a boy walks past, life continues)
export const A41: React.FC = () => {
  const f = useCurrentFrame(); const K = civilian(110); const d = f * 1.6;
  return <S8 p="a41" bg={RUINS} keys={[{ f: 0, x: 540, y: 1250, zoom: 1.0 }, { f: 225, x: 540, y: 1400, zoom: 1.2, ease: 'inOutQuad' }]}
    mg={<Who id="k" who={K} x={-150 + d} y={2050} s={0.55} f={f} seed={110} expr="listen" look={[6, -6]} st={{ body: { w: 0.9, h: 0.8 }, walk: walkPhase(d / 0.55), facing: 1, stride: 56, headTilt: -6 }} />}
    overlay={<InfoCard title="Destruir una propiedad" value="≠" source="no significa desmantelar una organización criminal" o={sm(f, 30, 50)} y={1320} />} />;
};
// A42 · 183.78 — end of November: expectations among residents, concern among international organisations (market day returns; patrol in the distance)
export const A42: React.FC = () => {
  const f = useCurrentFrame(); const V = civilian(120), B = civilian(121);
  return <S8 p="a42" bg={HT_STREET} keys={[{ f: 0, x: 700, y: 1700, zoom: 1.4 }, { f: 225, x: 420, y: 1660, zoom: 1.35, ease: 'linear' }]}
    mg={<g>
      {[0, 1, 2].map((i) => { const S = soldier(i + 8), d = f * 0.9 + i * 70; return <Who key={i} id={`s${i}`} who={S} x={420 + i * 70 + d * 0.3} y={1420 + i * 10} s={0.2} f={f} seed={i} expr="resolve" st={{ body: S.body, walk: walkPhase(d), facing: 1, stride: 50 }} />; })}
      <Who id="v" who={V} x={220} y={2150} s={0.78} f={f} seed={120} expr="moved" talk look={[8, 4]} st={mergeSt(talkSt(f, 120, 0.7), { body: V.body })} />
      <Who id="b" who={B} x={520} y={2180} s={0.74} f={f} seed={121} flip expr="listen" look={[-8, 6]} st={{ body: B.body, handL: [-180, -560], handR: [60, -480], gestL: 'open', gestR: 'hold', chest: -6 }} />
    </g>}
    overlay={<Plaque title="Finales de noviembre" subtitle="Expectativas en la población · preocupación internacional" at={14} />} />;
};
// A43 · 191.32 — what began with four men disappearing became a much bigger political and military bet (empty hangar, four caps)
export const A43: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="a43" bg={HANGAR} focus={0.4} keys={[{ f: 0, x: 540, y: 1800, zoom: 1.9 }, { f: 175, x: 540, y: 1650, zoom: 1.4, ease: 'inOutCubic' }]} vignette={0.35}
    mg={<g><g transform="translate(540,2100)"><rect x={-420} y={-30} width={840} height={30} fill="#7a6a58" stroke={INK7} strokeWidth={4} /><path d="M-400,0 L-400,180 M400,0 L400,180" stroke="#4a4a4e" strokeWidth={12} />
      {[-300, -100, 100, 300].map((x, i) => <g key={i} transform={`translate(${x},-30)`}><path d="M-70,0 C-70,-70 70,-70 70,0 Z" fill={TECHS[i].O.top} stroke={INK7} strokeWidth={4} /><path d="M40,-6 L110,4 L60,10 Z" fill={TECHS[i].O.topShade} stroke={INK7} strokeWidth={3} /></g>)}</g>
      <polygon points="300,1280 820,1280 1300,2600 -200,2600" fill="#fff8e0" opacity={0.08} /></g>}
    overlay={<Plaque title="Cuatro hombres" subtitle="El origen de esta historia" at={20} />} />;
};
// A44 · 197.18 — a post, a promise, a destroyed property (triptych)
export const A44: React.FC = () => {
  const f = useCurrentFrame(); const a = sm(f, 0, 20), b = sm(f, 30, 50), c = sm(f, 64, 84);
  return <S8 p="a44" keys={[{ f: 0, x: 540, y: 960, zoom: 1.0 }]} drift={0}
    mg={<g><rect x={-500} y={-500} width={2100} height={3000} fill="#0e1014" />
      <g opacity={a}><clipPath id="t1"><rect x={40} y={300} width={1000} height={420} rx={20} /></clipPath><g clipPath="url(#t1)"><rect x={40} y={300} width={1000} height={420} fill="#16181e" /><XPost x={240} y={330} w={600} f={f} lines={['(pregunta por la ubicación', ' y promete destruirla)']} label="Recreación" /></g></g>
      <g opacity={b}><clipPath id="t2"><rect x={40} y={750} width={1000} height={420} rx={20} /></clipPath><g clipPath="url(#t2)" transform="translate(0,0)"><rect x={40} y={750} width={1000} height={420} fill="#1e3a7a" /><text x={540} y={990} fontSize={70} fontFamily="Georgia, serif" fill="#ffffff" textAnchor="middle">Una promesa</text></g></g>
      <g opacity={c}><clipPath id="t3"><rect x={40} y={1200} width={1000} height={420} rx={20} /></clipPath><g clipPath="url(#t3)"><g transform="translate(-80,140) scale(1)"><Static k={RUINS} /></g></g><rect x={40} y={1200} width={1000} height={420} rx={20} fill="none" stroke="#f2d25a" strokeWidth={3} /></g></g>} />;
};
// A45 · 201.00 — none of that alone solves the problem; Haiti keeps trying to recover its security (rooftop at dusk, mother and son)
export const A45: React.FC = () => {
  const f = useCurrentFrame(); const M = civilian(2), K = civilian(60); const lean = sm(f, 40, 90);
  return <S8 p="a45" bg={PAP_DAY} bgDepth={0.75} tint={undefined} keys={[{ f: 0, x: 400, y: 1500, zoom: 1.3 }, { f: 195, x: 560, y: 1250, zoom: 1.05, ease: 'inOutCubic' }]}
    bgExtra={<g><rect x={-500} y={-500} width={2100} height={3000} fill="#ff9a5a" opacity={0.16} style={{ mixBlendMode: 'multiply' }} /></g>}
    fg={<g><Static k={ROOF_DAY} /><Who id="m" who={M} x={300} y={1750} s={0.7} f={f} seed={2} expr="calmConcern" look={[8, -4]} st={{ body: M.body, handR: [lerp(120, 200, lean), lerp(-430, -720, lean)], gestR: 'relax', chest: 2 }} />
      <Who id="k" who={K} x={450} y={1745} s={0.52} f={f} seed={60} expr="listen" look={[10, -8]} st={mergeSt(idle(f, 60, 'hang'), { body: { w: 0.9, h: 0.76 }, headTilt: -6 })} /></g>} fgDepth={1.2}
    overlay={<Plaque title="Haití" subtitle="Sigue buscando recuperar su seguridad" at={30} />} />;
};
// A46 · 207.52 — the real question is no longer whether Bukele can destroy a house (night window, reflection, thought)
export const A46: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="a46" bg={OFFICE_SV} focus={0.15} keys={[{ f: 0, x: 380, y: 1100, zoom: 1.85 }, { f: 108, x: 380, y: 1080, zoom: 2.0, ease: 'linear' }]} vignette={0.45}
    mg={<g><rect x={-500} y={-500} width={2100} height={3000} fill="#0a1024" opacity={0.45} /><Who id="bk" who={BK} x={380} y={2160} s={0.92} f={f} seed={7} light={[-0.8, -0.4]} expr="calmConcern" look={[-12, -2]} st={{ body: BK.body, headTilt: -2, handR: [60, -860], gestR: 'fist' }} /></g>} />;
};
// A47 · 211.12 — it is whether he can help give a whole country back its peace (Port-au-Prince at first light, crane up; fade)
export const A47: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="a47" bg={PAP_DAY} bgDepth={0.75} keys={[{ f: 0, x: 540, y: 1500, zoom: 1.25 }, { f: 95, x: 560, y: 1000, zoom: 1.0, ease: 'inOutCubic' }]}
    bgExtra={<g><rect x={-500} y={-500} width={2100} height={3000} fill="#ffd8a0" opacity={0.14} style={{ mixBlendMode: 'multiply' }} />{Array.from({ length: 5 }, (_, i) => { const t = ((f * 0.9 + i * 70) % 600) / 600; const bx = -100 + t * 1300, by = 560 + i * 30 - Math.sin(t * 5) * 30, w = Math.sin(f * 0.5 + i) * 7; return <path key={i} d={`M${bx - 12},${by + w} Q${bx - 5},${by - 5} ${bx},${by} Q${bx + 5},${by - 5} ${bx + 12},${by + w}`} stroke="#1c1c24" strokeWidth={2.5} fill="none" />; })}</g>} />;
};
void Car; void PAP_NIGHT; void rr;
