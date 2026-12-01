// Ep08 · Acto 2 (80 – 151 s): la pandemia, la vida en pantallas, los sanitarios, Karikó y el ARN mensajero.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK7 } from '../../v7/GeometryV7';
import { SeatedPerson } from '../../v7/RigV7';
import { blinkAt, breathePose, StandingPerson, walkPhase } from '../../v7/RigV7Motion';
import { GLOBE, HOUSEWIN } from '../../v9/ExteriorsV9';
import { citizen, idle, lerp, medic, mergeSt, rr, sm, talkSt } from '../../v9/KitV9';
import { Antibody, CellMembrane, MicroScene, MRNA, SpikeProtein, Virion } from '../../v9/MicroV9';
import { AIRPORT, CLASS, HOME, ICU, PRESS } from '../../v9/RoomsV9';
import { COAT, HOSPITAL_BG2, KARIKO, LAB_BG2 } from '../../v9/SetsV9';
import { P_HUG } from '../ep06_banco_rio/Cast';
import { Spread } from './Scenes08A';
import { Big, Phone, Plaque, S8, Who } from './Kit08';

export const SPEAKER = { L: { ...citizen(5, 'africa').L, hair: 'buzz' as const, glasses: true, hairBase: '#1a1210' }, O: { ...citizen(5, 'africa').O, top: '#2a2e3a', topShade: '#16181e', topLight: '#4a4e5a', inner: '#e8e8ee', innerShade: '#b8b8c0', tie: '#7a2a3a' } };
/** Podium redrawn in front of the speaker (the baked one sits behind him). */
export const Podium: React.FC = () => <g transform="translate(540,1380)"><path d="M-130,0 L-110,-330 L110,-330 L130,0 Z" fill="#e8e8e2" stroke={INK7} strokeWidth={5} /><path d="M-110,-330 L-104,-200 L104,-200 L110,-330 Z" fill="#000" opacity={0.06} /><rect x={-120} y={-350} width={240} height={30} fill="#c8c8c0" stroke={INK7} strokeWidth={4} /><path d="M-20,-350 L-50,-430 M20,-350 L50,-430" stroke="#2a2c30" strokeWidth={6} /><circle cx={-50} cy={-436} r={10} fill="#2a2c30" /><circle cx={50} cy={-436} r={10} fill="#2a2c30" /></g>;
export const WEISSMAN = { L: { ...citizen(1, 'europe').L, hair: 'husbandGrey' as const, hairBase: '#9a928a', glasses: true, mask: undefined }, O: COAT('#3a5a7a', '#243a52') };
const Journalists: React.FC<{ f: number; n?: number }> = ({ f, n = 7 }) => <g>{Array.from({ length: n }, (_, i) => { const r = Math.floor(i / 4), x = 160 + (i % 4) * 250 + r * 120, y = 2480 + r * 200, s = 0.62 + r * 0.14;
  return <Who key={i} id={`j${i}`} who={citizen(100 + i, ['europe', 'africa', 'eastAsia', 'latam'][i % 4] as 'europe')} x={x} y={y} s={s} f={f} seed={i} look={[0, -6]} st={i % 3 === 0 ? { handR: [60, -700 + Math.sin(f * 0.6 + i) * 6], handL: [-60, -690], gestR: 'hold', gestL: 'hold', headTilt: 10 } : idle(f, i, 'hang')} />; })}</g>;

// S21 · 80.02 — and then came 11 March 2020 (press room, the speaker arrives at the podium)
export const S21: React.FC = () => {
  const f = useCurrentFrame(); const arrive = sm(f, 0, 50);
  return <S8 p="e21" bg={PRESS} keys={[{ f: 0, x: 540, y: 1300, zoom: 1.05 }, { f: 90, x: 540, y: 1080, zoom: 1.3, ease: 'inOutCubic' }]}
    mg={<g><Who id="sp" who={SPEAKER} x={lerp(900, 560, arrive)} y={1380} s={0.55} f={f} seed={3} flip={arrive < 1} expr="resolve" look={[0, 2]} st={arrive < 1 ? { walk: walkPhase(arrive * 340 / 0.55), facing: -1, stride: 50 } : { handL: [-150, -620], handR: [150, -620], gestL: 'relax', gestR: 'relax' }} />{arrive > 0.85 ? <Podium /> : null}</g>}
    fg={<Journalists f={f} />} overlay={<Plaque title="11 de marzo de 2020" subtitle="Organización Mundial de la Salud · Ginebra" at={14} />} />;
};
// S22 · 83.0 — WHO: the outbreak could be characterized as a pandemic (camera flashes, reporters type)
export const S22: React.FC = () => {
  const f = useCurrentFrame(); const flash = [20, 34, 61, 88, 101].some((k) => f >= k && f < k + 3);
  return <S8 p="e22" bg={PRESS} focus={0.7} keys={[{ f: 0, x: 560, y: 1020, zoom: 1.9 }, { f: 170, x: 540, y: 1060, zoom: 1.7, ease: 'inOutQuad' }]}
    mg={<g><Who id="sp" who={SPEAKER} x={560} y={1380} s={0.55} f={f} seed={3} expr="resolve" talk look={[0, 4]} st={mergeSt(talkSt(f, 4, 0.6))} /><Podium /></g>}
    fg={<g><Journalists f={f} />{flash ? <rect x={-3000} y={-3000} width={7000} height={8000} fill="#ffffff" opacity={0.35} /> : null}</g>}
    overlay={f > 60 ? <Big text="PANDEMIA" o={sm(f, 60, 80)} y={420} /> : null} />;
};
// S23 · 88.86 — within weeks our way of life changed completely (flight arcs fade, the planet slows)
export const S23: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="e23" bg={GLOBE} bgDepth={0.95} keys={[{ f: 0, x: 540, y: 1000, zoom: 1.0, rot: 0 }, { f: 100, x: 540, y: 1000, zoom: 1.12, rot: -3, ease: 'inOutQuad' }]}
    mg={<Spread f={f} t={1} dim={sm(f, 10, 80)} links={1} />} />;
};
// S24 · 92.2 — airports practically empty (a cleaner, a single traveller, boards of cancellations)
export const S24: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="e24" bg={AIRPORT} keys={[{ f: 0, x: 540, y: 1250, zoom: 1.0 }, { f: 80, x: 560, y: 1380, zoom: 1.15, ease: 'inOutQuad' }]}
    bgExtra={<g>{Array.from({ length: 6 }, (_, r) => <rect key={r} x={420} y={436 + r * 28} width={80} height={18} fill="#ff3b3b" opacity={0.8} />)}</g>}
    mg={<g>
      <Who id="cl" who={{ ...citizen(110, 'eastAsia', { mask: 1 }), O: { ...citizen(110, 'eastAsia').O, top: '#4a6a8a', topShade: '#2e4a66', topLight: '#6a8aaa', inner: '#4a6a8a' } }} x={300} y={1800} s={0.62} f={f} seed={1} expr="neutral" look={[4, 14]} st={{ handR: [160 + Math.sin(f * 0.15) * 70, -500], handL: [60 + Math.sin(f * 0.15) * 70, -620], gestR: 'hold', gestL: 'hold', chest: 10, headTilt: 14, hipShift: Math.sin(f * 0.15) * 14 }}
        hold={<g transform={`rotate(${20 + Math.sin(f * 0.15) * 10})`}><path d="M0,0 L60,520" stroke="#8a6a4a" strokeWidth={10} /><rect x={30} y={500} width={90} height={30} fill="#4a6a8a" stroke={INK7} strokeWidth={3} /></g>} />
      <Who id="tr" who={citizen(111, 'europe', { mask: 1 })} x={1100 - f * 2} y={1600} s={0.42} f={f} seed={2} flip st={{ walk: walkPhase(f * 2 / 0.42), facing: -1, stride: 60 }} />
    </g>}
    overlay={<Plaque title="Aeropuertos casi vacíos" subtitle="Primavera de 2020" at={10} />} />;
};
// S25 · 94.86 — schools closed (the last teacher switches off the light)
export const S25: React.FC = () => {
  const f = useCurrentFrame(); const off = sm(f, 30, 34);
  return <S8 p="e25" bg={CLASS} keys={[{ f: 0, x: 420, y: 1350, zoom: 1.2 }, { f: 50, x: 520, y: 1300, zoom: 1.12, ease: 'inOutQuad' }]}
    mg={<g><Who id="te" who={citizen(120, 'latam')} x={980} y={1880} s={0.85} f={f} seed={1} flip expr="downcast" look={[-10, 4]} st={{ handR: [lerp(200, 240, sm(f, 10, 28)), lerp(-500, -900, sm(f, 10, 28))], gestR: 'point', chest: -4, headTilt: -6 }} hold={<g />} /><rect x={-3000} y={-3000} width={7000} height={8000} fill="#0a0c14" opacity={off * 0.35} /></g>}
    overlay={<Plaque title="Escuelas cerradas" at={10} />} />;
};
// S26 · 96.4 — millions began working from home (parent on a call, child doing homework on a tablet)
export const S26: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="e26" bg={HOME} keys={[{ f: 0, x: 600, y: 1700, zoom: 1.45 }, { f: 88, x: 480, y: 1640, zoom: 1.35, ease: 'inOutQuad' }]}
    mg={<g>
      <Who id="pa" who={citizen(130, 'latam')} x={420} y={2150} s={0.92} f={f} seed={1} expr="listen" talk look={[6, 8]} st={mergeSt(talkSt(f, 1, 0.5), { chest: 8, headTilt: 8 })} />
      <SeatedPerson id="ki" x={820} y={2120} s={0.55} L={citizen(131, 'latam').L} O={citizen(131, 'latam').O} pose={breathePose({ ...P_HUG, hands: 'free', elL: [-130, -330], wrL: [-40, -360], elR: [120, -330], wrR: [40, -370 + Math.sin(f * 0.4) * 6], headTilt: -16, gestL: 'hold', gestR: 'point' }, f, 3)} expr="listen" look={[-4, 14]} light={[0.6, -0.6]} blink={blinkAt(f, 3)} headFlip />
    </g>}
    fg={<g><rect x={-500} y={2060} width={2100} height={800} fill="#a07a50" /><rect x={-500} y={2060} width={2100} height={22} fill="#c09a6a" /><g transform="translate(300,2060) skewX(-8)"><rect x={-130} y={-170} width={260} height={160} rx={8} fill="#2a2c30" stroke={INK7} strokeWidth={4} /><rect x={-120} y={-160} width={240} height={140} fill="#9fd0e8" />{[0, 1, 2, 3].map((i) => <rect key={i} x={-112 + (i % 2) * 118} y={-152 + Math.floor(i / 2) * 68} width={110} height={62} fill={['#4a6a8a', '#8a5a4a', '#5a7a5a', '#6a5a8a'][i]} />)}</g><g transform="translate(860,2050) rotate(-12)"><rect x={-90} y={-14} width={180} height={14} fill="#1c1e22" /></g></g>} />;
};
/** Video-call grid: each tile is a live person seen from the chest up. */
const Tiles: React.FC<{ f: number; ids: number[]; x: number; y: number; w: number; h: number; cols: number; seedBase?: number }> = ({ f, ids, x, y, w, h, cols, seedBase = 0 }) => {
  const rows = Math.ceil(ids.length / cols), tw = w / cols, th = h / rows;
  return <g>{ids.map((id, i) => { const tx = x + (i % cols) * tw, ty = y + Math.floor(i / cols) * th, region = (['latam', 'europe', 'africa', 'eastAsia'] as const)[id % 4], who = citizen(id, region), s = th / 520;
    return <g key={i}><clipPath id={`tl${i}_${seedBase}`}><rect x={tx + 4} y={ty + 4} width={tw - 8} height={th - 8} rx={8} /></clipPath><rect x={tx + 4} y={ty + 4} width={tw - 8} height={th - 8} rx={8} fill={['#d8c8b0', '#c8d4dc', '#d4c8d8', '#c8dcc8'][i % 4]} />
      <g clipPath={`url(#tl${i}_${seedBase})`}><rect x={tx} y={ty + th * 0.1} width={tw * 0.3} height={th * 0.5} fill="#ffffff" opacity={0.25} /><StandingPerson id={`tp${i}_${seedBase}`} x={tx + tw / 2} y={ty + th + 600 * s} s={s} L={who.L} O={who.O} expr={i % 3 ? 'listen' : 'moved'} light={[-0.5, -0.8]} headFlip={i % 2 === 0} st={i % 2 ? talkSt(f, i + seedBase, 0.4) : idle(f, i, 'hang')} blink={blinkAt(f, i)} f={f} seed={i} /></g>
      <rect x={tx + 4} y={ty + 4} width={tw - 8} height={th - 8} rx={8} fill="none" stroke={i === Math.floor(f / 40) % ids.length ? '#5aff9a' : INK7} strokeWidth={4} /></g>; })}</g>;
};
// S27 · 99.3 — a screen became classroom, office and family meeting point (macro on the laptop grid)
export const S27: React.FC = () => {
  const f = useCurrentFrame(); const page = f < 45 ? 0 : f < 90 ? 1 : 2;
  return <S8 p="e27" keys={[{ f: 0, x: 540, y: 960, zoom: 1.1 }, { f: 145, x: 540, y: 960, zoom: 1.2, ease: 'linear' }]}
    mg={<g><rect x={-500} y={-500} width={2100} height={2900} fill="#2a2c30" /><rect x={60} y={420} width={960} height={1080} rx={20} fill="#16181c" stroke={INK7} strokeWidth={6} />
      <Tiles f={f} ids={[[200, 201, 202, 203, 204, 205], [210, 211, 212, 213], [220, 221, 222, 223]][page]} x={90} y={450} w={900} h={1020} cols={2} seedBase={page} /></g>}
    overlay={<Plaque title={['Salón de clases', 'Oficina', 'Encuentro familiar'][page]} at={2} />} />;
};
// S28 · 104.18 — birthdays celebrated at a distance (grandparents sing on the tablet, the child blows the candles)
export const S28: React.FC = () => {
  const f = useCurrentFrame(); const blow = sm(f, 40, 52), out = f > 52;
  return <S8 p="e28" bg={HOME} focus={0.4} keys={[{ f: 0, x: 540, y: 1600, zoom: 1.6 }, { f: 70, x: 560, y: 1620, zoom: 1.75, ease: 'inOutQuad' }]}
    mg={<g>
      <Who id="ch" who={citizen(140, 'latam')} x={380} y={2300} s={0.95} f={f} seed={1} expr={out ? 'moved' : 'listen'} look={[10, 6]} st={{ chest: blow * 10, headTilt: blow * 8, handL: [-60, -620], handR: [60, -620], gestL: out ? 'open' : 'relax', gestR: out ? 'open' : 'relax' }} />
      <g transform="translate(560,1820)"><rect x={-110} y={-80} width={220} height={80} rx={10} fill="#f4e0c8" stroke={INK7} strokeWidth={4} /><rect x={-110} y={-80} width={220} height={20} fill="#e8a0b8" />{[-50, 0, 50].map((x) => <g key={x}><rect x={x - 5} y={-120} width={10} height={40} fill={['#5aa0e8', '#f2c020', '#e84a3a'][(x + 50) / 50]} />{!out ? <ellipse cx={x} cy={-128 + Math.sin(f * 0.6 + x) * 2} rx={6} ry={11} fill="#ffcf6a" transform={`skewX(${blow * 30})`} /> : <path d={`M${x},-128 q6,-20 -2,-40`} stroke="#c8c8c8" strokeWidth={3} fill="none" opacity={0.7} />}</g>)}</g>
      <g transform="translate(860,1640) rotate(6)"><rect x={-150} y={-210} width={300} height={220} rx={16} fill="#1c1e22" stroke={INK7} strokeWidth={5} /><Tiles f={f} ids={[150, 151]} x={-140} y={-200} w={280} h={200} cols={2} seedBase={9} /></g>
    </g>} />;
};
// S29 · 106.42 — hugs had to wait (hands meet through the window glass)
export const S29: React.FC = () => {
  const f = useCurrentFrame(); const reach = sm(f, 10, 50);
  const g = citizen(160, 'europe'), gm = { ...g, L: { ...g.L, hair: 'bun' as const, hairBase: '#c8c0b8', glasses: true } };
  return <S8 p="e29" bg={HOUSEWIN} keys={[{ f: 0, x: 540, y: 1250, zoom: 1.2 }, { f: 85, x: 540, y: 1180, zoom: 1.4, ease: 'inOutQuad' }]}
    mg={<g>
      <clipPath id="e29w"><rect x={150} y={450} width={780} height={1040} /></clipPath>
      <g clipPath="url(#e29w)"><Who id="gm" who={gm} x={640} y={1980} s={0.82} f={f} seed={1} flip expr="moved" look={[-8, 6]} st={{ handL: [lerp(-120, -260, reach), lerp(-500, -900, reach)], gestL: 'open', chest: -4, headTilt: -6 }} /></g>
      <rect x={150} y={450} width={780} height={1040} fill="#dff0ff" opacity={0.18} /><path d="M200,500 L520,1400 M300,480 L560,1100" stroke="#ffffff" strokeOpacity={0.25} strokeWidth={30} />
      <Who id="ki" who={citizen(161, 'europe')} x={300} y={2300} s={0.95} f={f} seed={2} expr="moved" look={[8, -10]} st={{ handR: [lerp(100, 230, reach), lerp(-500, -1060, reach)], gestR: 'open', chest: 4, headTilt: -14 }} />
    </g>} />;
};
// S30 · 109.28 — doctors and nurses worked exhausting shifts caring for patients (ICU)
export const S30: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="e30" bg={ICU} focus={0.8} keys={[{ f: 0, x: 380, y: 1700, zoom: 1.55 }, { f: 150, x: 640, y: 1640, zoom: 1.45, ease: 'linear' }]}
    mg={<g>
      <Who id="n1" who={medic(3, 'latam', 2)} x={300} y={2050} s={0.95} f={f} seed={1} expr="worried" look={[8, 14]} st={{ handR: [200, -600], handL: [80, -620], gestR: 'open', gestL: 'relax', chest: 14, headTilt: 14 }} />
      <Who id="n2" who={medic(4, 'europe', 2)} x={760 - f * 0.8} y={1960} s={0.88} f={f} seed={2} flip expr="calmConcern" st={{ walk: walkPhase(f * 0.8 / 0.88), facing: -1, stride: 50, handR: [140, -540], gestR: 'hold' }} />
    </g>}
    overlay={<Plaque title="Jornadas agotadoras" at={14} />} />;
};
// S31 · 114.48 — many risked their own health to protect others (a nurse rests, mask marks on her face)
export const S31: React.FC = () => {
  const f = useCurrentFrame(); const off = sm(f, 20, 60), hand = sm(f, 70, 100);
  const n = medic(5, 'europe', 1);
  return <S8 p="e31" bg={HOSPITAL_BG2} focus={0.2} keys={[{ f: 0, x: 520, y: 1100, zoom: 1.6 }, { f: 120, x: 540, y: 1140, zoom: 1.75, ease: 'inOutQuad' }]}
    mg={<g>
      <SeatedPerson id="nu" x={520} y={2050} s={1.15} L={{ ...n.L, mask: off > 0.5 ? undefined : n.L.mask }} O={n.O} pose={breathePose({ ...P_HUG, hands: 'free', elL: [-140, -420], wrL: [lerp(-40, -90, off), lerp(-460, -680, off)], elR: [140, -420], wrR: [lerp(40, 120, off), lerp(-460, -760, off)], headTilt: lerp(10, -6, off), gestL: 'hold', gestR: 'hold' }, f, 2, 2)} expr="downcast" look={[0, 6]} light={[-0.6, -0.6]} blink={Math.max(off * 0.6, blinkAt(f, 2))} />
      {off > 0.5 ? <path d="M430,1120 C470,1150 560,1150 600,1120" stroke="#c87a6a" strokeWidth={6} fill="none" opacity={0.7} /> : null}
      <Who id="co" who={medic(6, 'africa', 1)} x={880} y={2200} s={1.05} f={f} seed={3} flip expr="calmConcern" look={[-8, 10]} st={{ handL: [lerp(-120, -330, hand), lerp(-500, -720, hand)], gestL: 'open', chest: hand * 10, headTilt: 10 }} />
    </g>} />;
};
// S32 · 118.44 — humanity needed an answer (dawn creeping over the globe)
export const S32: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="e32" bg={GLOBE} bgDepth={0.95} keys={[{ f: 0, x: 540, y: 1000, zoom: 1.2 }, { f: 75, x: 540, y: 1050, zoom: 1.05, ease: 'inOutQuad' }]}
    mg={<g><ellipse cx={540 + 600} cy={1000} rx={300 * sm(f, 0, 70) + 20} ry={700} fill="#ffd8a0" opacity={0.35} /><circle cx={540} cy={1000} r={604} fill="none" stroke="#ffd8a0" strokeWidth={10 * sm(f, 0, 70)} strokeDasharray="600 3000" transform="rotate(-40,540,1000)" opacity={0.8} /></g>} />;
};
// S33 · 120.86 — part of it had been developing for decades in a lab (1990s: CRT, notebooks, sepia memory)
export const S33: React.FC = () => {
  const f = useCurrentFrame();
  return <S8 p="e33" bg={LAB_BG2} keys={[{ f: 0, x: 400, y: 1420, zoom: 1.4 }, { f: 120, x: 640, y: 1380, zoom: 1.35, ease: 'linear' }]}
    mg={<g>
      <rect x={-500} y={-500} width={2100} height={3000} fill="#8a6a3a" opacity={0.22} style={{ mixBlendMode: 'multiply' }} />
      <Who id="ky" who={{ ...KARIKO, L: { ...KARIKO.L, hairBase: '#8a6a44' } }} x={460} y={2130} s={1.0} f={f} seed={6} expr="listen" look={[10, 12]} st={{ handR: [160, -620], handL: [-40, -600], gestR: 'hold', gestL: 'hold', chest: 6, headTilt: 12 }}
        hold={<g transform="rotate(-6)"><rect x={-12} y={-150} width={26} height={170} rx={10} fill="#e8eaee" stroke={INK7} strokeWidth={4} /><rect x={-6} y={-178 + Math.max(0, Math.sin(f * 0.12)) ** 3 * 16} width={14} height={30} rx={5} fill="#3a6ac8" stroke={INK7} strokeWidth={3} /></g>} />
      <g transform="translate(860,1560)"><rect x={-110} y={-200} width={220} height={190} rx={18} fill="#d8d0bc" stroke={INK7} strokeWidth={4} /><rect x={-90} y={-180} width={180} height={130} rx={10} fill="#1c3a2a" />{[0, 1, 2, 3].map((r) => <rect key={r} x={-80} y={-170 + r * 28} width={50 + rr(r) * 90} height={10} fill="#5aff9a" opacity={0.7} />)}</g>
    </g>}
    fg={<g><rect x={-500} y={1700} width={2100} height={60} fill="#1c1e22" /><rect x={-500} y={1760} width={2100} height={800} fill="#8a7860" /></g>}
    overlay={<Plaque title="Décadas de investigación" subtitle="ARN mensajero" at={14} />} />;
};
// S34 · 124.98 — Katalin Karikó, Hungarian scientist, devoted her career to messenger RNA
export { W4Kariko as S34 } from './ValidationV9';
// S35 · 131.1 — for years she struggled to obtain funding and recognition (night, a letter, she goes back to work)
export const S35: React.FC = () => {
  const f = useCurrentFrame(); const read = sm(f, 0, 30) * (1 - sm(f, 90, 110)), back = sm(f, 100, 130);
  return <S8 p="e35" bg={LAB_BG2} focus={0.6} keys={[{ f: 0, x: 520, y: 1260, zoom: 1.6 }, { f: 130, x: 560, y: 1300, zoom: 1.45, ease: 'inOutQuad' }]}
    mg={<g>
      <rect x={-500} y={-500} width={2100} height={2900} fill="#0a1020" opacity={0.45} />
      <Who id="kk" who={KARIKO} x={520} y={2140} s={1.0} f={f} seed={6} expr={read > 0.5 ? 'downcast' : 'resolve'} look={[2, lerp(14, 0, back)]} st={{ handR: [lerp(60, 160, back), lerp(-700, -600, back)], handL: [lerp(-60, -140, back), lerp(-700, -560, back)], gestR: 'hold', gestL: 'hold', chest: lerp(6, 0, back), headTilt: lerp(14, 2, back), shrug: read * 14 }}
        hold={read > 0.2 ? <g transform="rotate(-80)"><rect x={-70} y={-150} width={140} height={190} fill="#f4f2ea" stroke={INK7} strokeWidth={3} />{[0, 1, 2, 3, 4, 5].map((r) => <rect key={r} x={-56} y={-130 + r * 24} width={90 + rr(r) * 20} height={6} fill="#8a8a90" />)}</g> : undefined} />
      <ellipse cx={540} cy={1180} rx={420} ry={360} fill="#ffe8b0" opacity={0.14} />
      {Array.from({ length: 30 }, (_, i) => { const y = ((f * 9 + i * 97) % 1100) + 120; return <line key={i} x1={-200 + i * 22} y1={y} x2={-204 + i * 22} y2={y + 30} stroke="#9ab0d0" strokeWidth={2} opacity={0.4} />; })}
    </g>}
    fg={<g><rect x={-500} y={1700} width={2100} height={60} fill="#1c1e22" /><rect x={-500} y={1760} width={2100} height={800} fill="#5a5040" /><g transform="translate(860,1700)"><path d="M-40,0 L40,0 L20,-60 L-20,-60 Z" fill="#2a2c30" /><path d="M0,-60 L-60,-160 L20,-200" stroke="#2a2c30" strokeWidth={8} fill="none" /><path d="M10,-210 L70,-170 L40,-150 Z" fill="#c8a040" /><circle cx={30} cy={-150} r={70} fill="#ffe8b0" opacity={0.25} /></g></g>}
    overlay={<Plaque title="Años sin financiación ni reconocimiento" at={14} />} />;
};
// S36 · 135.32 — she kept going alongside other scientists, among them Drew Weissman
export const S36: React.FC = () => {
  const f = useCurrentFrame(); const turn = sm(f, 40, 60);
  return <S8 p="e36" bg={LAB_BG2} focus={0.8} keys={[{ f: 0, x: 380, y: 1320, zoom: 1.35 }, { f: 110, x: 640, y: 1300, zoom: 1.35, ease: 'inOutCubic' }]}
    mg={<g>
      <Who id="kk" who={KARIKO} x={380} y={2160} s={0.98} f={f} seed={6} expr="resolve" talk={f < 50} look={[10, 2]} st={mergeSt(talkSt(f, 6, 0.6), { chest: 3 })} />
      <Who id="dw" who={WEISSMAN} x={780} y={2170} s={1.0} f={f} seed={7} flip expr={turn > 0.5 ? 'moved' : 'listen'} talk={f > 60} look={[-10, 2]} st={turn > 0.5 ? mergeSt(talkSt(f, 7, 0.5)) : mergeSt(idle(f, 7, 'chin'))} />
    </g>}
    overlay={f > 40 ? <Plaque title="Drew Weissman" subtitle="Inmunólogo" at={44} /> : null} />;
};
// S37 · 139.16 — mRNA: instructions that teach the immune system to recognise a threat (conceptual)
export const S37: React.FC = () => {
  const f = useCurrentFrame(); const enter = sm(f, 0, 60), make = sm(f, 60, 140);
  return <S8 p="e37" keys={[{ f: 0, x: 540, y: 900, zoom: 1.1 }, { f: 140, x: 540, y: 1100, zoom: 1.05, ease: 'inOutQuad' }]} vignette={0.35}
    mg={<g>
      <MicroScene f={f + 600} hero={[-900, -900, 10]} />
      <CellMembrane f={f} y={1250} />
      <g transform={`translate(${lerp(-200, 540, enter)},${lerp(500, 1050, enter)})`}><circle r={110} fill="#f2d25a" opacity={0.25} stroke="#f2d25a" strokeWidth={6} /><MRNA x={-80} y={0} len={160} f={f} t={1} /></g>
      {make > 0 ? <MRNA x={200} y={1650} len={640} f={f} t={make} /> : null}
      {Array.from({ length: 7 }, (_, i) => { const k = sm(f, 70 + i * 10, 110 + i * 10); return k > 0 ? <SpikeProtein key={i} x={100 + i * 140} y={lerp(1600, 1240, k) + Math.sin(i) * 10} s={1.4} rot={(i - 3) * 6} /> : null; })}
    </g>}
    overlay={<Plaque title="ARN mensajero" subtitle="Instrucciones para fabricar la proteína de la espiga" at={10} />} />;
};
// S38 · 143.66 — …to recognise certain threats (antibodies recognise the spike)
export const S38: React.FC = () => {
  const f = useCurrentFrame(); const bind = sm(f, 10, 60);
  return <S8 p="e38" keys={[{ f: 0, x: 540, y: 960, zoom: 1.2 }, { f: 75, x: 560, y: 940, zoom: 1.35, ease: 'inOutQuad' }]} vignette={0.35}
    mg={<g>
      <MicroScene f={f + 900} hero={[540, 960, 240]} />
      {Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * Math.PI * 2 + 0.3, r0 = 900, r1 = 330, r = lerp(r0, r1, bind); return <Antibody key={i} x={540 + Math.cos(a) * r} y={960 + Math.sin(a) * r} s={1.3} rot={(a * 180) / Math.PI - 90 + 180} />; })}
    </g>}
    overlay={<Plaque title="El sistema inmunitario" subtitle="aprende a reconocer la proteína de la espiga" at={10} />} />;
};

void Phone; void Big; void Virion; void HOME; void lerp;
