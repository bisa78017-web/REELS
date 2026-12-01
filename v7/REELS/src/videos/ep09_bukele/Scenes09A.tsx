// Ep09 · Bloque A (0 – 62.3 s): gancho, geografía, crisis haitiana, 400 Mawozo, contingente y técnicos.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK7 } from '../../v7/GeometryV7';
import { walkPhase } from '../../v7/RigV7Motion';
import { idle, lerp, mergeSt, rr, sm, talkSt } from '../../v9/KitV9';
import { Static } from '../../v9/StaticV9';
import { BUKELE, civilian, soldier, TECHS, WILSON } from '../../v10/CastV10';
import { PAP_DAY, PAP_NIGHT } from '../../v10/HaitiV10';
import { HANGAR, OFFICE_SV, ROOF_NIGHT } from '../../v10/SetsV10';
import { AIRBASE, HT_STREET_CRISIS, MAP, MAP_PROJ, PLAIN } from '../../v10/SetsV10b';
import { Helicopter } from '../../v10/VehiclesV10';
import { Phone, Plaque, S8, Who } from '../ep08_virus/Kit08';
import { V3Hangar } from './ValidationV10';
import { Badge, InfoCard, MapRoute, PhoneCloseUp, RimSil, Smoke, XPost } from './Kit09';

const BK = BUKELE;
// A01 · 0.0 — it all began with a post on social media (macro: the post scrolls into view in someone's hands)
export const A01: React.FC = () => {
  const f = useCurrentFrame(); const viewer = civilian(31);
  return <S8 p="a01" keys={[{ f: 0, x: 540, y: 1000, zoom: 1.18, rot: -2 }, { f: 110, x: 540, y: 960, zoom: 1.0, rot: 0, ease: 'outCubic' }]} vignette={0.35}
    mg={<g><rect x={-500} y={-500} width={2100} height={3000} fill="#141820" /><ellipse cx={540} cy={1000} rx={700} ry={900} fill="#2a3a5a" opacity={0.35} />
      <PhoneCloseUp f={f} L={viewer.L} scroll={lerp(260, 0, sm(f, 6, 50))}><XPost x={0} y={40} w={580} f={f} lines={['¿Dónde está esta casa?', '(pregunta por la ubicación', ' y promete destruirla)']} photo /></PhoneCloseUp></g>} />;
};
// A02 · 3.86 — Bukele asked where a crime boss's house was and promised to destroy it (office at dusk, typing, then looks up)
export const A02: React.FC = () => {
  const f = useCurrentFrame(); const up = sm(f, 80, 100), type = Math.sin(f * 1.3) * 5 * (1 - up);
  return <S8 p="a02" bg={OFFICE_SV} focus={0.7} keys={[{ f: 0, x: 300, y: 1300, zoom: 1.35, rot: 1 }, { f: 130, x: 460, y: 1260, zoom: 1.2, rot: 0, ease: 'inOutCubic' }]}
    mg={<g><Who id="bk" who={BK} x={360} y={2160} s={0.92} f={f} seed={7} light={[-0.8, -0.5]} expr={up > 0.5 ? 'resolve' : 'listen'} look={[lerp(4, -10, up), lerp(16, 2, up)]}
      st={{ body: BK.body, handR: [70 + type, lerp(-660, -580, up)], handL: [-20, lerp(-640, -520, up)], gestR: up > 0.5 ? 'hold' : 'point', gestL: 'hold', headTilt: lerp(14, 0, up), chest: lerp(6, -2, up), weight: 1 }} hold={<Phone f={f} s={0.95} />} /></g>}
    fg={<g><polygon points="760,2050 1500,1880 1500,2700 760,2700" fill="#4a2e1a" /><polygon points="760,2050 1500,1880 1500,1910 760,2080" fill="#6a4628" /></g>} fgDepth={1.2}
    overlay={<Plaque title="Nayib Bukele" subtitle="Presidente de El Salvador" at={14} />} />;
};
// A03 · 8.40 — two days later the property was attacked (distant night: glow and smoke over the hills; residents watch)
export const A03: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="a03" bg={PAP_NIGHT} bgDepth={0.8} vignette={0.45} keys={[{ f: 0, x: 700, y: 1000, zoom: 1.4 }, { f: 85, x: 600, y: 1080, zoom: 1.15, ease: 'inOutCubic' }]}
    bgExtra={<g><radialGradient id="a03fire"><stop offset="0" stopColor="#ffd080" stopOpacity={0.8} /><stop offset="0.35" stopColor="#ff8a3a" stopOpacity={0.4} /><stop offset="1" stopColor="#ff6a2a" stopOpacity={0} /></radialGradient><ellipse cx={860} cy={940} rx={480} ry={180} fill="url(#a03fire)" /><Smoke x={860} y={950} f={f + 300} s={1.1} c="#5a4846" glow="#ff9a4a" /></g>}
    fg={<g><Static k={ROOF_NIGHT} /><RimSil p="a03s">{[0, 1].map((i) => { const W = civilian(40 + i); return <Who key={i} id={`r${i}`} who={W} x={[220, 470][i]} y={[1720, 1708][i]} s={[0.66, 0.54][i]} f={f} seed={40 + i} light={[0.9, -0.3]} st={i ? mergeSt(idle(f, 41, 'cross'), { body: W.body }) : { body: W.body, handR: [80, -860], gestR: 'point', chest: -4 }} />; })}</RimSil></g>} fgDepth={1.25}
    overlay={<Badge />} />;
};
// A04 · 11.32 — but the house was not in El Salvador: it was in Haiti, more than 1,000 km away (map, route draws)
export const A04: React.FC = () => {
  const f = useCurrentFrame(); const t = sm(f, 40, 120);
  const [sx, sy] = MAP_PROJ(-89.19, 13.69), [hx, hy] = MAP_PROJ(-72.34, 18.54);
  return <S8 p="a04" bg={MAP} bgDepth={1} drift={0} keys={[{ f: 0, x: sx + 100, y: sy - 60, zoom: 2.2 }, { f: 40, x: sx + 160, y: sy - 80, zoom: 2.0, ease: 'inOutQuad' }, { f: 140, x: (sx + hx) / 2, y: (sy + hy) / 2 - 60, zoom: 1.0, ease: 'inOutCubic' }]}
    mg={<MapRoute t={t} f={f} />} />;
};
// A05 · 16.46 — and what was Bukele really after in another country? (close portrait, window light, slow push)
export const A05: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="a05" bg={OFFICE_SV} focus={0.2} keys={[{ f: 0, x: 380, y: 1080, zoom: 2.0 }, { f: 75, x: 390, y: 1060, zoom: 2.15, ease: 'linear' }]} vignette={0.35}
    mg={<Who id="bk" who={BK} x={380} y={2160} s={0.92} f={f} seed={7} light={[-0.8, -0.4]} expr="calmConcern" look={[-10, 0]} st={{ body: BK.body, headTilt: 3, chest: -2 }} />} />;
};
// A06 · 18.82 — to understand it, back to 18 October 2026 (rewind: the map recentres on Haiti, date card)
export const A06: React.FC = () => {
  const f = useCurrentFrame(); const [hx, hy] = MAP_PROJ(-72.34, 18.54);
  return <S8 p="a06" bg={MAP} bgDepth={1} drift={0} keys={[{ f: 0, x: hx - 200, y: hy + 60, zoom: 1.2 }, { f: 110, x: hx - 20, y: hy, zoom: 3.4, ease: 'inOutCubic' }]}
    mg={<g><circle cx={hx} cy={hy} r={10 + 30 * ((f * 0.03) % 1)} fill="none" stroke="#ff6a4a" strokeWidth={4} opacity={1 - ((f * 0.03) % 1)} /><circle cx={hx} cy={hy} r={9} fill="#ff6a4a" stroke="#fff" strokeWidth={3} /></g>}
    overlay={<InfoCard title="Haití" value="18 oct 2026" source="Inicio de los hechos narrados" y={1240} o={sm(f, 10, 25)} />} />;
};
// A07 · 22.74 — Haiti is living one of the worst crises in its recent history (aerial over Port-au-Prince, smoke columns)
export const A07: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="a07" bg={PAP_DAY} bgDepth={0.85} keys={[{ f: 0, x: 420, y: 1250, zoom: 1.25 }, { f: 100, x: 680, y: 1150, zoom: 1.15, ease: 'inOutQuad' }]}
    bgExtra={<g><Smoke x={1000} y={1050} f={f} s={0.7} c="#5a5a60" /><Smoke x={240} y={980} f={f + 150} s={0.5} c="#6a6a6e" /><Smoke x={620} y={1250} f={f + 90} s={0.45} c="#5a5a5e" /></g>}
    overlay={<Plaque title="Haití" subtitle="Una de las peores crisis de su historia reciente" at={10} />} />;
};
// A08 · 25.92 — gangs control much of the capital (shutters down, a woman hurries her son along the empty street)
export const A08: React.FC = () => {
  const f = useCurrentFrame(); const M = civilian(2), K = civilian(60); const d = 260 + f * 3.2;
  return <S8 p="a08" bg={HT_STREET_CRISIS} keys={[{ f: 0, x: 540, y: 1500, zoom: 1.2 }, { f: 95, x: 600, y: 1560, zoom: 1.28, ease: 'linear' }]}
    mg={<g>
      <Who id="m" who={M} x={-120 + d} y={2150} s={0.72} f={f} seed={2} expr="worried" look={[10, -2]} st={{ body: M.body, walk: walkPhase(d / 0.72), facing: 1, stride: 70, handL: [-160, -560], gestL: 'hold', chest: 6 }} />
      <Who id="k" who={K} x={-260 + d} y={2190} s={0.56} f={f} seed={60} expr="startled" look={[6, -8]} st={{ body: { w: 0.9, h: 0.76 }, walk: walkPhase(d / 0.56 + 1), facing: 1, stride: 70, handR: [190, -520], gestR: 'hold' }} />
      <Who id="o" who={civilian(61)} x={1000} y={1760} s={0.42} f={f} seed={61} flip expr="worried" look={[-8, 0]} st={mergeSt(idle(f, 61, 'cross'), { body: civilian(61).body })} />
    </g>}
    overlay={<Plaque title="Puerto Príncipe" subtitle="Gran parte de la capital bajo control de pandillas" at={12} />} />;
};
// A09 · 29.04 — thousands of families have left their homes (displaced people walk with their belongings, each at their own pace)
export const A09: React.FC = () => {
  const f = useCurrentFrame();
  const G = [0, 1, 2, 3, 4].map((i) => ({ i, who: civilian(70 + i), x0: 760 + i * 150 + rr(i) * 80, y: 1820 + i * 90, sp: 1.2 + rr(i + 3) * 0.9 }));
  return <S8 p="a09" bg={HT_STREET_CRISIS} focus={0.85} keys={[{ f: 0, x: 700, y: 1600, zoom: 1.15 }, { f: 145, x: 480, y: 1640, zoom: 1.2, ease: 'linear' }]}
    mg={<g>{G.map((q) => { const s = 0.36 + (q.y - 1700) / 1500, d = f * q.sp;
      const load = q.i % 3 === 0 ? <g transform="translate(-80,-1280)"><rect x={-110} y={-80} width={220} height={110} rx={16} fill={['#3a7ab0', '#c83a3a', '#e8a020'][q.i % 3]} stroke={INK7} strokeWidth={4} /></g> : q.i % 3 === 1 ? <rect x={-60} y={0} width={120} height={140} rx={12} fill="#5a4a3a" stroke={INK7} strokeWidth={3} /> : undefined;
      return <Who key={q.i} id={`d${q.i}`} who={q.who} x={q.x0 - d} y={q.y} s={s} f={f} seed={q.i + 70} flip expr={q.i % 2 ? 'worried' : 'downcast'} look={[-8, 4]}
        st={{ body: q.who.body, walk: walkPhase(d / s), facing: -1, stride: 56 + q.i * 4, handR: q.i % 3 === 0 ? [40, -1150] : q.i % 3 === 1 ? [140, -420] : undefined, handL: q.i % 3 === 0 ? [-60, -1150] : undefined, gestR: 'hold', gestL: 'hold' }}
        hold={q.i % 3 === 1 ? load : undefined} holdL={q.i % 3 === 0 ? load : undefined} />; })}</g>}
    overlay={<Plaque title="Miles de familias desplazadas" at={16} />} />;
};
// A10 · 33.84 — among the most powerful groups: 400 Mawozo (the Cul-de-Sac plain at night, a lone lit doorway)
export const A10: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="a10" bg={PLAIN} focus={0.9} vignette={0.55} keys={[{ f: 0, x: 540, y: 1250, zoom: 1.0 }, { f: 110, x: 560, y: 1300, zoom: 1.2, ease: 'inOutQuad' }]}
    mg={<g><rect x={-500} y={-500} width={2100} height={3000} fill="#060a16" opacity={0.72} />
      <g transform="translate(880,1500)"><rect x={-160} y={-220} width={320} height={220} fill="#1c1a18" stroke={INK7} strokeWidth={4} /><rect x={-40} y={-150} width={80} height={150} fill="#ffb860" opacity={0.85} /><polygon points="-40,0 40,0 140,200 -140,200" fill="#ffb860" opacity={0.18} /></g>
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={-300 + rr(i) * 1800} cy={-200 + rr(i + 4) * 900} r={1 + rr(i + 2) * 1.5} fill="#ffffff" opacity={0.4 + 0.3 * Math.sin(f * 0.1 + i)} />)}</g>}
    overlay={<Plaque title="400 Mawozo" subtitle="Croix-des-Bouquets · noreste de Puerto Príncipe" at={12} />} />;
};
// A11 · 37.48 — led by Wilson Joseph, "Lanmò Sanjou" (only ever in partial shadow; no glorification)
export const A11: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="a11" keys={[{ f: 0, x: 540, y: 1000, zoom: 1.5 }, { f: 95, x: 540, y: 980, zoom: 1.62, ease: 'linear' }]} vignette={0.6}
    mg={<g><rect x={-500} y={-500} width={2100} height={3000} fill="#0a0c12" /><g opacity={0.5}><rect x={640} y={420} width={420} height={560} fill="#1c2a44" />{Array.from({ length: 14 }, (_, k) => <rect key={k} x={640} y={430 + k * 40} width={420} height={14} fill="#5a7aa8" opacity={0.5} />)}<rect x={640} y={420} width={420} height={560} fill="none" stroke="#2a3448" strokeWidth={14} /></g><radialGradient id="a11l" cx="0.7" cy="0.3" r="0.6"><stop offset="0" stopColor="#3a4a6a" stopOpacity={0.6} /><stop offset="1" stopColor="#0a0c12" stopOpacity={0} /></radialGradient><rect x={-500} y={-500} width={2100} height={3000} fill="url(#a11l)" />
      <RimSil p="a11s" warm="#6a8ab8" dark="#0e0c12" dx={-5} dy={-2}><Who id="wj" who={WILSON} x={540} y={2350} s={1.15} f={f} seed={9} light={[0.8, -0.5]} st={{ body: WILSON.body, headTilt: -2, chest: 2 }} /></RimSil></g>}
    overlay={<Plaque title="Wilson Joseph" subtitle="Alias «Lanmò Sanjou» · líder de 400 Mawozo" at={14} />} />;
};
// A12 · 40.66 — wanted by the United States, reward up to $1 million (verified info card over the dark silhouette)
export const A12: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="a12" keys={[{ f: 0, x: 540, y: 980, zoom: 1.62 }, { f: 180, x: 540, y: 1000, zoom: 1.4, ease: 'inOutQuad' }]} vignette={0.6}
    mg={<g><rect x={-500} y={-500} width={2100} height={3000} fill="#0a0c12" /><g opacity={0.45}><rect x={640} y={420} width={420} height={560} fill="#1c2a44" />{Array.from({ length: 14 }, (_, k) => <rect key={k} x={640} y={430 + k * 40} width={420} height={14} fill="#5a7aa8" opacity={0.5} />)}</g><RimSil p="a12s" warm="#6a8ab8" dark="#0e0c12" dx={-5} dy={-2}><Who id="wj" who={WILSON} x={540} y={2350} s={1.15} f={f} seed={9} light={[0.8, -0.5]} st={{ body: WILSON.body, headTilt: 2 }} /></RimSil></g>}
    overlay={<InfoCard title="Recompensa ofrecida por EE. UU." value="hasta 1 M USD" source="Departamento de Estado · por información para su captura (2022)" o={sm(f, 15, 30)} y={1260} />} />;
};
// A13 · 46.76 — what was about to happen would turn the crisis into an international conflict (map: lines converge on Haiti)
export const A13: React.FC = () => {
  const f = useCurrentFrame(); const t = sm(f, 10, 110); const [hx, hy] = MAP_PROJ(-72.34, 18.54);
  return <S8 p="a13" bg={MAP} bgDepth={1} drift={0} keys={[{ f: 0, x: hx - 120, y: hy + 40, zoom: 1.6 }, { f: 140, x: 560, y: 1060, zoom: 1.0, ease: 'inOutCubic' }]}
    mg={<g><MapRoute t={t} f={f} label="De crisis local a conflicto internacional" /></g>} />;
};
// A14 · 51.52 — El Salvador had sent a military contingent to an international security mission (air base at dawn, boarding)
export const A14: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="a14" bg={AIRBASE} keys={[{ f: 0, x: 380, y: 1650, zoom: 1.3 }, { f: 145, x: 640, y: 1600, zoom: 1.2, ease: 'linear' }]}
    mg={<g>{Array.from({ length: 7 }, (_, i) => { const S = soldier(i), d = f * (1.6 + (i % 3) * 0.2) + i * 120, s = 0.42 + (i % 3) * 0.06; return <Who key={i} id={`s${i}`} who={S} x={-200 + (d % 1200)} y={1820 + (i % 3) * 120} s={s} f={f} seed={i} expr="resolve" look={[8, 0]}
      st={{ body: S.body, walk: walkPhase(d / s), facing: 1, stride: 66, handR: [140, -420], gestR: 'hold' }} hold={<rect x={-20} y={0} width={110} height={140} rx={16} fill="#4a5038" stroke={INK7} strokeWidth={3} />} />; })}</g>}
    overlay={<Plaque title="Contingente salvadoreño" subtitle="Misión internacional de apoyo a la seguridad de Haití" at={14} />} />;
};
// A15 · 56.42 — among them, four aviation technicians (the approved hangar shot)
export { V3Hangar as A15 };
// A16 · 59.26 — their job was keeping the helicopters operational (detail: hands, wrench and checklist; rack focus)
export const A16: React.FC = () => {
  const f = useCurrentFrame(); const [A, B] = TECHS; const rack = sm(f, 40, 70);
  return <S8 p="a16" bg={HANGAR} focus={0} keys={[{ f: 0, x: 520, y: 1500, zoom: 2.4 }, { f: 90, x: 620, y: 1480, zoom: 2.2, ease: 'inOutQuad' }]}
    mg={<g>
      <g opacity={1 - rack * 0.4}><Helicopter x={300} y={2140} s={1.3} open={1} rotor={0.4} f={f} /></g>
      <Who id="ta" who={A} x={520} y={1684} s={0.4} f={f} seed={1} light={[0.2, -1]} expr="resolve" look={[10, 6]} st={{ body: A.body, handR: [230 + Math.sin(f * 0.25) * 10, -640], handL: [150, -580], gestR: 'fist', gestL: 'hold', headTilt: 8, chest: 10 }} hold={<g transform={`rotate(${-70 + Math.sin(f * 0.25) * 10})`}><rect x={-6} y={-10} width={12} height={90} rx={4} fill="#a8acb4" stroke={INK7} strokeWidth={2.5} /></g>} />
      <Who id="tb" who={B} x={760} y={1990} s={0.5} f={f} seed={2} flip light={[0.2, -1]} expr="listen" look={[-6, 10]} st={{ body: B.body, handL: [-40, -640], handR: [80, -600], gestL: 'hold', gestR: 'point', headTilt: 12, chest: 6 }} holdL={<g><rect x={-60} y={-80} width={120} height={150} rx={10} fill="#1c1e22" stroke={INK7} strokeWidth={3} /><rect x={-50} y={-70} width={100} height={128} fill="#5ab0d8" />{[0, 1, 2, 3].map((k) => <rect key={k} x={-40} y={-58 + k * 28} width={k < Math.floor(f / 25) ? 70 : 30} height={10} fill={k < Math.floor(f / 25) ? '#3ad07a' : '#e8f4f8'} />)}</g>} />
    </g>} />;
};
void PAP_NIGHT; void talkSt;
