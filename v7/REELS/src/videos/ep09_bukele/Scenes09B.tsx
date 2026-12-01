// Ep09 · Bloque B (62.3 – 133.6 s): la desaparición, el vehículo calcinado, los refuerzos, versiones, la publicación, la ONU, la operación.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK7 } from '../../v7/GeometryV7';
import { walkPhase } from '../../v7/RigV7Motion';
import { idle, lerp, mergeSt, rr, sm, talkSt } from '../../v9/KitV9';
import { Static } from '../../v9/StaticV9';
import { BUKELE, civilian, diplomat, journalist, police, salvadoran, soldier, WILSON } from '../../v10/CastV10';
import { PAP_NIGHT } from '../../v10/HaitiV10';
import { OFFICE_SV, ROOF_NIGHT } from '../../v10/SetsV10';
import { AIRBASE, BRIEFING, HT_STREET, PLAIN, VIGIL } from '../../v10/SetsV10b';
import { Car, Helicopter } from '../../v10/VehiclesV10';
import { Big, Phone, Plaque, S8, Who } from '../ep08_virus/Kit08';
import { Badge, InfoCard, PhoneCloseUp, RimSil, Smoke, XPost } from './Kit09';

const BK = BUKELE;
/** Podium redrawn in front of a speaker standing at the baked briefing lectern. */
export const Lectern: React.FC = () => <g transform="translate(540,1520)"><rect x={-360} y={-200} width={720} height={200} fill="#e8eaee" stroke={INK7} strokeWidth={5} /><rect x={-360} y={-210} width={720} height={24} fill="#c8ccd4" stroke={INK7} strokeWidth={4} />{[-160, 160].map((x) => <g key={x}><path d={`M${x},-210 L${x - 20},-290`} stroke="#2a2c30" strokeWidth={6} /><circle cx={x - 22} cy={-296} r={9} fill="#2a2c30" /></g>)}</g>;

// A17 · 62.32 — on 18 October they were attacked and disappeared (dusk on the plain: the armoured vehicle drives away; we never see the attack)
export const A17: React.FC = () => {
  const f = useCurrentFrame(); const t = sm(f, 0, 70), gone = sm(f, 70, 100);
  return <S8 p="a17" bg={PLAIN} keys={[{ f: 0, x: 540, y: 1500, zoom: 1.25 }, { f: 104, x: 560, y: 1380, zoom: 1.35, ease: 'inOutQuad' }]} vignette={0.4}
    mg={<g><g opacity={1 - gone}><Car x={lerp(620, 586, t)} y={lerp(2100, 1300, t)} s={lerp(0.7, 0.12, t)} kind="suv" c="#4a5240" wheel={f * 0.5} flip lights /></g>
      {gone > 0 ? <rect x={-500} y={-500} width={2100} height={3000} fill="#000" opacity={gone * 0.55} /> : null}</g>}
    overlay={<Plaque title="18 de octubre de 2026" subtitle="Cuatro técnicos atacados y desaparecidos" at={10} />} />;
};
// A18 · 65.80 — more than two weeks later, the vehicle was found completely burned (investigators, tape, no people inside)
export const A18: React.FC = () => {
  const f = useCurrentFrame(); const P = police(0), Q = police(1);
  return <S8 p="a18" bg={PLAIN} focus={0.8} keys={[{ f: 0, x: 560, y: 1700, zoom: 1.35 }, { f: 160, x: 500, y: 1660, zoom: 1.45, ease: 'linear' }]}
    mg={<g>
      <g transform="translate(560,1960) scale(0.9)"><path d="M-420,-80 C-420,-220 -380,-240 -320,-250 L-160,-390 L320,-390 L420,-250 C440,-240 440,-100 420,-80 Z" fill="#2a2622" stroke={INK7} strokeWidth={6} /><path d="M-150,-376 L310,-376 L380,-260 L-200,-260 Z" fill="#141210" /><path d="M-400,-120 L420,-120" stroke="#4a3a2a" strokeWidth={10} />{[-260, 260].map((x) => <g key={x}><circle cx={x} cy={-60} r={62} fill="#141210" /><circle cx={x} cy={-60} r={30} fill="#3a3430" /></g>)}{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${-300 + i * 70},-260 c10,-20 30,-20 40,0`} stroke="#5a4a3a" strokeWidth={4} fill="none" opacity={0.6} />)}</g>
      <Smoke x={620} y={1700} f={f + 500} s={0.35} c="#8a8480" />
      <path d="M-300,2150 L1400,2080" stroke="#f2c020" strokeWidth={10} /><path d="M-300,2150 L1400,2080" stroke="#1c1c20" strokeWidth={10} strokeDasharray="40 40" />
      <Who id="p1" who={P} x={160} y={2060} s={0.62} f={f} seed={1} expr="calmConcern" look={[10, 6]} st={mergeSt(talkSt(f, 1, 0.5), { body: P.body })} talk={f % 140 < 70} />
      <Who id="p2" who={Q} x={980} y={2020} s={0.58} f={f} seed={2} flip expr="resolve" look={[-10, 8]} st={{ body: Q.body, handR: [60, -660], handL: [-80, -640], gestR: 'hold', gestL: 'point', headTilt: 8 }} hold={<rect x={-40} y={-60} width={80} height={100} fill="#f4f2ea" stroke={INK7} strokeWidth={3} />} />
    </g>}
    overlay={<Plaque title="3 de noviembre de 2026" subtitle="Hallan el vehículo calcinado · Croix-des-Bouquets" at={12} />} />;
};
// A19 · 71.08 — of the four men, no trace (vigil: four empty frames, candles)
export const A19: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="a19" bg={VIGIL} keys={[{ f: 0, x: 540, y: 1150, zoom: 1.5 }, { f: 70, x: 540, y: 1180, zoom: 1.35, ease: 'inOutQuad' }]} vignette={0.4}
    mg={<g>{Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={-280 + i * 168} cy={1600 + Math.sin(f * 0.4 + i) * 2} rx={6} ry={11} fill="#ffcf6a" />)}</g>}
    overlay={<Plaque title="Cuatro técnicos desaparecidos" subtitle="Sin rastro de su paradero" at={8} />} />;
};
// A20 · 73.38 — Bukele's response changed the scale of the conflict (he puts the phone away and turns from the window)
export const A20: React.FC = () => {
  const f = useCurrentFrame(); const turn = sm(f, 20, 50);
  return <S8 p="a20" bg={OFFICE_SV} keys={[{ f: 0, x: 420, y: 1260, zoom: 1.2, rot: -1 }, { f: 82, x: 520, y: 1240, zoom: 1.32, rot: 1, ease: 'inOutCubic' }]}
    mg={<Who id="bk" who={BK} x={lerp(360, 460, turn)} y={2160} s={0.92} f={f} seed={7} light={[-0.8, -0.5]} expr="resolve" flip={turn > 0.5} look={[turn > 0.5 ? -8 : 10, 0]} st={{ body: BK.body, walk: turn > 0.05 && turn < 0.95 ? walkPhase(turn * 100 / 0.92) : undefined, facing: 1, stride: 50, handR: [lerp(70, 110, turn), lerp(-600, -420, turn)], gestR: 'hold', chest: lerp(0, -3, turn) }} />} />;
};
// A21 · 76.10 — reinforcements until ~2,500 personnel in Haiti (air base: columns of soldiers with gear; counter)
export const A21: React.FC = () => {
  const f = useCurrentFrame(); const n = Math.round(sm(f, 10, 110) * 2500);
  return <S8 p="a21" bg={AIRBASE} keys={[{ f: 0, x: 540, y: 1300, zoom: 1.0 }, { f: 160, x: 560, y: 1520, zoom: 1.2, ease: 'inOutCubic' }]}
    mg={<g>{Array.from({ length: 14 }, (_, i) => { const S = soldier(i + 3), row = i % 2, d = f * 1.4 + (i >> 1) * 150 + row * 40, s = 0.3 + row * 0.08; return <Who key={i} id={`s${i}`} who={S} x={-150 + d} y={1760 + row * 150} s={s} f={f} seed={i} expr="resolve" st={{ body: S.body, walk: walkPhase(d / s), facing: 1, stride: 62 }} />; })}</g>}
    overlay={<Big text={`≈${n.toLocaleString('es-ES')}`} sub="efectivos salvadoreños en Haití" y={600} o={sm(f, 5, 20)} />} />;
};
// A22 · 81.55 — a support mission became a large-scale military offensive (night: several helicopters' lights over the city)
export const A22: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="a22" bg={PAP_NIGHT} bgDepth={0.8} vignette={0.45} keys={[{ f: 0, x: 540, y: 900, zoom: 1.05 }, { f: 135, x: 600, y: 1050, zoom: 1.15, ease: 'inOutQuad' }]}
    bgExtra={<g>{[0, 1, 2].map((i) => { const x = 1400 - ((f * (3 + i) + i * 400) % 1900), y = 420 + i * 120 + Math.sin(f * 0.04 + i) * 14, sc = 0.08 + i * 0.03; return <g key={i}><g transform={`translate(${x},${y}) scale(${sc})`}><Helicopter x={0} y={0} body="#0c0e12" shade="#06080a" light="#1a1c22" spin={1} lights f={f + i * 7} /></g><polygon points={`${x + 20},${y + 30} ${x - 140},${y + 600} ${x + 160},${y + 600}`} fill="#dfefff" opacity={0.05} /></g>; })}</g>}
    overlay={<Badge />} />;
};
// A23 · 86.10 — meanwhile, the versions about the missing contradicted each other (split: official briefing ↔ shadowed claim)
export const A23: React.FC = () => {
  const f = useCurrentFrame(); const split = sm(f, 0, 24); const O = salvadoran(1);
  return <S8 p="a23" keys={[{ f: 0, x: 540, y: 960, zoom: 1.0 }]} drift={0}
    mg={<g>
      <clipPath id="a23l"><rect x={-500} y={-500} width={540 + 500} height={3000} /></clipPath><clipPath id="a23r"><rect x={540} y={-500} width={1100} height={3000} /></clipPath>
      <g clipPath="url(#a23l)" transform={`translate(${lerp(-300, 0, split)},0)`}><rect x={-500} y={-500} width={1100} height={3000} fill="#1e3a7a" /><rect x={-500} y={-500} width={1100} height={3000} fill="#ffffff" opacity={0.06} />
        <Who id="of" who={O} x={300} y={2200} s={1.0} f={f} seed={3} expr="resolve" look={[8, 0]} talk st={mergeSt(talkSt(f, 4, 0.6), { body: O.body })} /><Lectern /></g>
      <g clipPath="url(#a23r)" transform={`translate(${lerp(300, 0, split)},0)`}><rect x={540} y={-500} width={1100} height={3000} fill="#0a0c12" />
        <RimSil p="a23s" warm="#6a8ab8" dark="#0e0c12" dx={-5}><Who id="wj" who={WILSON} x={800} y={2300} s={1.1} f={f} seed={9} flip light={[0.8, -0.5]} st={{ body: WILSON.body }} /></RimSil></g>
      <line x1={540} y1={-500} x2={540} y2={2500} stroke="#f2d25a" strokeWidth={6} />
    </g>}
    overlay={<svg width={1080} height={1920} style={{ position: 'absolute' }}><text x={270} y={360} fontSize={36} fontFamily="Georgia, serif" fill="#ffffff" textAnchor="middle">Gobierno salvadoreño:</text><text x={270} y={410} fontSize={34} fontFamily="Georgia, serif" fill="#f2d25a" textAnchor="middle">«podrían seguir vivos»</text><text x={810} y={360} fontSize={36} fontFamily="Georgia, serif" fill="#ffffff" textAnchor="middle">Wilson Joseph:</text><text x={810} y={410} fontSize={34} fontFamily="Georgia, serif" fill="#ff9a8a" textAnchor="middle">afirma que murieron</text><text x={810} y={455} fontSize={26} fontFamily="Arial, sans-serif" fill="#a8b0bc" textAnchor="middle">(sin presentar pruebas)</text></svg>} />;
};
// A24 · 91.68 — Wilson Joseph claimed they were dead, without evidence (silhouette on the phone; claim card)
export const A24: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="a24" keys={[{ f: 0, x: 600, y: 1100, zoom: 1.5 }, { f: 130, x: 560, y: 1080, zoom: 1.6, ease: 'linear' }]} vignette={0.6}
    mg={<g><rect x={-500} y={-500} width={2100} height={3000} fill="#0a0c12" /><g opacity={0.45}><rect x={40} y={380} width={380} height={520} fill="#1c2a44" />{Array.from({ length: 13 }, (_, k) => <rect key={k} x={40} y={390 + k * 40} width={380} height={14} fill="#5a7aa8" opacity={0.5} />)}</g><RimSil p="a24s" warm="#6a8ab8" dark="#0e0c12" dx={-5}><Who id="wj" who={WILSON} x={560} y={2300} s={1.15} f={f} seed={9} light={[0.8, -0.5]} st={{ body: WILSON.body, handR: [60, -980], gestR: 'hold', headTilt: 6 }} hold={<Phone f={0} on={false} />} /></RimSil></g>}
    overlay={<InfoCard title="Declaración de Wilson Joseph" value="Sin pruebas" source="Afirmó que los técnicos habían muerto (AP) · no verificado" y={1300} o={sm(f, 30, 45)} />} />;
};
// A25 · 96.04 — and then a photograph appeared (the feed scrolls, a photo of a villa slides in)
export const A25: React.FC = () => {
  const f = useCurrentFrame(); const v = civilian(33);
  return <S8 p="a25" keys={[{ f: 0, x: 540, y: 980, zoom: 1.05 }, { f: 70, x: 540, y: 1000, zoom: 1.15, ease: 'inOutQuad' }]} vignette={0.4}
    mg={<g><rect x={-500} y={-500} width={2100} height={3000} fill="#16181e" /><PhoneCloseUp f={f} L={v.L} scroll={lerp(700, 0, sm(f, 5, 55))}><XPost x={0} y={40} w={580} f={f} name="Usuario de X" handle="@cuenta" lines={['Propiedad atribuida al jefe', 'de la 400 Mawozo']} photo label="Recreación · publicación del 6 de noviembre" /></PhoneCloseUp></g>} />;
};
// A26 · 98.40 — 6 November: a post showed a property attributed to the 400 Mawozo boss (push into the photo)
export const A26: React.FC = () => {
  const f = useCurrentFrame(); const v = civilian(33);
  return <S8 p="a26" keys={[{ f: 0, x: 540, y: 1000, zoom: 1.15 }, { f: 190, x: 540, y: 1180, zoom: 1.9, ease: 'inOutCubic' }]} vignette={0.4}
    mg={<g><rect x={-500} y={-500} width={2100} height={3000} fill="#16181e" /><PhoneCloseUp f={f} L={v.L}><XPost x={0} y={40} w={580} f={f} name="Usuario de X" handle="@cuenta" lines={['Propiedad atribuida al jefe', 'de la 400 Mawozo']} photo label="Recreación · publicación del 6 de noviembre" /></PhoneCloseUp></g>}
    overlay={<Plaque title="6 de noviembre de 2026" at={10} />} />;
};
// A27 · 104.88 — Bukele replied publicly in Haitian Creole asking for the location and promising to destroy it (typing the reply)
export const A27: React.FC = () => {
  const f = useCurrentFrame(); const k = sm(f, 10, 100);
  return <S8 p="a27" keys={[{ f: 0, x: 540, y: 1060, zoom: 1.2 }, { f: 145, x: 540, y: 1100, zoom: 1.32, ease: 'linear' }]} vignette={0.4}
    mg={<g><rect x={-500} y={-500} width={2100} height={3000} fill="#141820" /><PhoneCloseUp f={f} L={BK.L} typing scroll={lerp(0, 330, k)}><XPost x={0} y={40} w={580} f={f} name="Usuario de X" handle="@cuenta" lines={['Propiedad atribuida al jefe', 'de la 400 Mawozo']} photo reply={k > 0.3 ? ['(Responde en criollo haitiano:', ' pide la dirección exacta y', ' promete destruirla)'] : undefined} label="Recreación · respuesta parafraseada" /></PhoneCloseUp></g>} />;
};
// A28 · 109.84 — the post went viral (three viewers in different places react, each differently)
export const A28: React.FC = () => {
  const f = useCurrentFrame();
  const P = [civilian(80), salvadoran(5), journalist(1)];
  return <S8 p="a28" keys={[{ f: 0, x: 540, y: 960, zoom: 1.0 }]} drift={0.2}
    mg={<g>{P.map((w, i) => { const x0 = i * 360 - 0; return <g key={i}><clipPath id={`a28c${i}`}><rect x={x0 + 6} y={300} width={348} height={1320} rx={20} /></clipPath>
      <rect x={x0 + 6} y={300} width={348} height={1320} rx={20} fill={['#3a6a4a', '#2a4a7a', '#4a3a5a'][i]} />
      <g clipPath={`url(#a28c${i})`}><Who id={`v${i}`} who={w} x={x0 + 180} y={2050} s={0.95} f={f} seed={i + 20} flip={i === 2} expr={(['moved', 'startled', 'listen'] as const)[i]} look={[i === 2 ? -4 : 4, 12]} light={[0, -1]} st={{ body: (w as { body?: { w?: number; h?: number } }).body, handR: [40, -700], handL: [-50, -680], gestR: 'hold', gestL: 'hold', headTilt: 12 - (Math.sin(f * 0.1 + i) > 0.6 ? 10 : 0), chest: 6 }} hold={<Phone f={f} s={0.9} />} />
        <ellipse cx={x0 + 180} cy={1150} rx={130} ry={110} fill="#c8e8ff" opacity={0.1} /></g>
      <rect x={x0 + 6} y={300} width={348} height={1320} rx={20} fill="none" stroke="#f2d25a" strokeWidth={3} /></g>; })}
      <text x={540} y={1760} fontSize={70} fontFamily="Georgia, serif" fontWeight="bold" fill="#ffffff" textAnchor="middle" opacity={sm(f, 5, 20)}>VIRAL</text></g>} />;
};
// A29 · 111.66 — Wilson Joseph asked the UN to intervene and open a dialogue; the UN confirmed it had received his letter (briefing)
export const A29: React.FC = () => {
  const f = useCurrentFrame(); const D = diplomat(0);
  return <S8 p="a29" bg={BRIEFING} keys={[{ f: 0, x: 540, y: 1250, zoom: 1.05 }, { f: 180, x: 540, y: 1180, zoom: 1.25, ease: 'inOutQuad' }]}
    mg={<g><Who id="sp" who={D} x={540} y={1500} s={0.55} f={f} seed={4} expr="calmConcern" talk look={[0, 4]} st={mergeSt(talkSt(f, 6, 0.5), { body: D.body })} /><Lectern />
      <g transform="translate(700,1300) rotate(-6)"><rect x={-70} y={-48} width={140} height={96} fill="#f4f2ea" stroke={INK7} strokeWidth={3} /><path d="M-70,-48 L0,10 L70,-48" fill="none" stroke={INK7} strokeWidth={3} /></g></g>}
    fg={<g>{[0, 1, 2, 3].map((i) => { const J = journalist(i); return <Who key={i} id={`j${i}`} who={J} x={80 + i * 300} y={2650} s={0.72} f={f} seed={i + 30} look={[0, -6]} st={i % 2 ? { body: J.body, handR: [60, -700], gestR: 'hold', headTilt: 8 } : mergeSt(idle(f, i + 30, 'phone'), { body: J.body })} hold={i % 2 ? <Phone f={f} on={false} s={0.8} /> : undefined} />; })}</g>} fgDepth={1.2}
    overlay={<Plaque title="Naciones Unidas" subtitle="Confirma haber recibido la carta de Wilson Joseph" at={14} />} />;
};
// A30 · 117.64 — …but clarified that did not mean accepting his proposals (the letter is filed; statement card)
export const A30: React.FC = () => {
  const f = useCurrentFrame(); const D = diplomat(1); const file = sm(f, 40, 90);
  return <S8 p="a30" bg={BRIEFING} focus={0.3} keys={[{ f: 0, x: 600, y: 1300, zoom: 1.9 }, { f: 160, x: 560, y: 1320, zoom: 2.05, ease: 'linear' }]}
    mg={<g><Who id="of" who={D} x={480} y={2150} s={0.9} f={f} seed={8} expr="neutral" look={[10, 12]} st={{ body: D.body, handR: [lerp(120, 260, file), lerp(-560, -620, file)], gestR: 'hold', chest: 6, headTilt: 12 }}
      hold={<g transform={`rotate(${lerp(-10, 0, file)})`}><rect x={-60} y={-90} width={120} height={160} fill="#f4f2ea" stroke={INK7} strokeWidth={3} />{[0, 1, 2, 3, 4].map((k) => <rect key={k} x={-46} y={-70 + k * 26} width={80 + rr(k) * 12} height={6} fill="#8a8a90" />)}</g>} />
      <g transform="translate(760,1560)"><rect x={-140} y={-30} width={280} height={34} fill="#5a6a8a" stroke={INK7} strokeWidth={3} /><rect x={-150} y={4} width={300} height={10} fill="#3a4a6a" /></g></g>}
    overlay={<InfoCard title="Recibir la carta no implica" value="respaldar su contenido" source="Portavoz de la ONU · noviembre de 2026" y={1320} o={sm(f, 70, 85)} />} />;
};
// A31 · 123.06 — two days after the post, Haitian forces backed by Salvadoran troops attacked the property (distant night; no tactics shown)
export const A31: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="a31" bg={PLAIN} focus={0.85} vignette={0.5} keys={[{ f: 0, x: 540, y: 1150, zoom: 1.0 }, { f: 180, x: 600, y: 1100, zoom: 1.12, ease: 'inOutQuad' }]}
    mg={<g><rect x={-500} y={-500} width={2100} height={3000} fill="#050814" opacity={0.75} />
      <radialGradient id="a31f"><stop offset="0" stopColor="#ffd080" stopOpacity={0.85} /><stop offset="0.35" stopColor="#ff8a3a" stopOpacity={0.4} /><stop offset="1" stopColor="#ff6a2a" stopOpacity={0} /></radialGradient>
      <ellipse cx={760} cy={980} rx={360} ry={130} fill="url(#a31f)" opacity={0.6 + 0.4 * sm(f, 20, 60)} /><Smoke x={760} y={990} f={f + 700} s={0.9} c="#4a3e3c" glow="#ff9a4a" />
      {[0, 1].map((i) => { const x = 200 + ((f * (2.4 + i)) % 1200), y = 560 + i * 90; return <g key={i} transform={`translate(${x},${y}) scale(${0.06 + i * 0.02})`}><Helicopter x={0} y={0} body="#0c0e12" shade="#06080a" light="#1a1c22" spin={1} lights f={f + i * 9} flip /></g>; })}
      <g transform="translate(560,1700)"><Static k={ROOF_NIGHT} /></g></g>}
    overlay={<><Badge /><Plaque title="8 de noviembre de 2026" subtitle="Ataque a la propiedad atribuida a Wilson Joseph" at={14} /></>} />;
};
// A32 · 129.18 — Bukele later shared images of the operation and said he had kept his promise (posting the video)
export const A32: React.FC = () => {
  const f = useCurrentFrame(); const up = sm(f, 70, 90);
  return <S8 p="a32" bg={OFFICE_SV} focus={0.5} keys={[{ f: 0, x: 400, y: 1180, zoom: 1.6 }, { f: 132, x: 420, y: 1200, zoom: 1.45, ease: 'inOutQuad' }]}
    mg={<g><Who id="bk" who={BK} x={380} y={2160} s={0.92} f={f} seed={7} light={[-0.8, -0.5]} expr={up > 0.5 ? 'resolve' : 'listen'} look={[lerp(2, -10, up), lerp(16, 0, up)]} st={{ body: BK.body, handR: [70, lerp(-660, -560, up)], handL: [-20, -640], gestR: 'point', gestL: 'hold', headTilt: lerp(14, 0, up), chest: lerp(6, 0, up) }} hold={<Phone f={f} s={0.95} />} />
      <ellipse cx={420} cy={1260} rx={150} ry={120} fill="#c8e8ff" opacity={0.12 * (1 - up)} /></g>}
    overlay={<Plaque title="10 de noviembre de 2026" subtitle="Bukele difunde imágenes y dice haber cumplido su promesa" at={14} />} />;
};
void HT_STREET; void Big;
