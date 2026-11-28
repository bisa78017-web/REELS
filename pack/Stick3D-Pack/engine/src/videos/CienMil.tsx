// "Cien mil" — 1:1 rebuild of the reference (flat 2D vector), synced to voiceover.mp3 / cm_words.json (71.33 s, untrimmed).
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import "@fontsource/nunito/900.css";
import "@fontsource/nunito/800.css";
import { Cam, Key, Guy, Case, Bills, HeldCase, Bundle, Spark, clamp, lerp, ramp, back, eio, sr, words, INK, ChairBack } from "../cm/lib";
import {
  Defs, KitchenBG, KitchenTable, HallBG, ClassBG, Desk, Exam, Sky, Lawn, Fence, House, Flowers, Grill, Apartment, PingTable, Car, Balloon, Moto, Bike,
  CafeInterior, CafeCups, CafeFacade, CF,
} from "../cm/sets";

export const CM_FPS = 30;
export const CM_FRAMES = 2141;
const T = 1 / 30;

const Shot: React.FC<{ t: number; keys: Key[]; shake?: number; children: React.ReactNode }> = ({ t, keys, shake, children }) =>
  <Cam t={t} keys={keys} shake={shake}>{children}</Cam>;

// ================= KITCHEN =================
type KState = { marcos: Partial<React.ComponentProps<typeof Guy>>; hat: Partial<React.ComponentProps<typeof Guy>>; lid1?: number; lid2?: number; fill2?: number; cases?: boolean; doorOpen?: number; hatX?: number };
const Kitchen: React.FC<{ t: number; st: KState; extra?: React.ReactNode; front?: React.ReactNode }> = ({ t, st, extra, front }) => <g>
  <KitchenBG t={t} doorOpen={st.doorOpen ?? 0} />
  <Guy who="hat" x={st.hatX ?? 700} y={1080} t={t} seed={2} {...st.hat} />
  <ChairBack x={110} y={900} s={1.25} />
  <Guy who="marcos" x={105} y={985} s={1.18} t={t} seed={1} legs="none" armR={[100, -130]} armL={[-82, -108]} {...st.marcos} />
  <KitchenTable />
  {st.cases !== false && <>
    <Case x={300} y={830} w={150} t={t} open={st.lid1 ?? 1} seed={1} />
    <Case x={480} y={830} w={150} t={t} open={st.lid2 ?? 1} fill={st.fill2 ?? 1} photo seed={5} />
  </>}
  {extra}
  {front}
</g>;

// 0.00 – 2.25  "A Marcos le ofrecieron cien mil euros"
const S01 = (t: number) => {
  const won = t >= 1.08;
  return <Shot t={t} keys={[[0, 255, 680, 1.45], [2.25, 280, 675, 1.58]]}>
    <Kitchen t={t} st={{
      marcos: won ? { eyes: "happy", mouth: "grin", look: [0, 0] } : { eyes: "wide", mouth: "o", brows: "up" },
      hat: { eyes: "half", mouth: "smirk" },
    }} extra={<>
      <Bills t={t} t0={1.08} x={300} y={700} n={18} seed={3} floorY={1060} up={1.1} />
      <Bills t={t} t0={1.12} x={480} y={700} n={18} seed={9} floorY={1060} up={1.1} side={0.4} />
    </>} />
  </Shot>;
};
// 2.25 – 3.72  "con una condición"
const S02 = (t: number) => {
  const raise = back(ramp(t, 2.45, 2.85));
  const wag = t > 2.85 ? Math.sin((t - 2.85) * 9) * 10 : 0;
  return <Shot t={t} keys={[[2.25, 650, 600, 2.0], [3.72, 670, 570, 2.25]]}>
    <Kitchen t={t} st={{ marcos: { eyes: "open", mouth: "o", look: [6, -2] }, hat: { eyes: "half", mouth: "smirk", brows: "flat", armL: [lerp(-62, -92 + wag, raise), lerp(-200, -470, raise)] } }}
      front={raise > 0.6 ? <circle cx={700 - 92 + wag} cy={1080 - 470 - 26} r={7} fill="#2a1f1c" /> : null} />
  </Shot>;
};
// 3.72 – 6.38  "Su mejor amigo recibiría el doble"
const S03 = (t: number) => {
  const dbl = ramp(t, 5.44, 5.75);
  return <Shot t={t} keys={[[3.72, 485, 660, 2.75], [5.4, 485, 665, 3.0], [5.62, 485, 650, 2.6], [6.38, 485, 620, 2.55]]}>
    <Kitchen t={t} st={{ marcos: { eyes: "open", look: [8, 0], mouth: "o" }, hat: { eyes: "half", mouth: "smirk" }, fill2: 1 + back(dbl) * 1.0 }}
      extra={<>
        <Bills t={t} t0={5.46} x={480} y={640} n={14} seed={21} floorY={1060} spread={0.7} up={0.8} />
        {dbl > 0 && <text x={540} y={600} fontFamily="Nunito" fontWeight={900} fontSize={44} fill="#ffd23f" stroke={INK} strokeWidth={8} paintOrder="stroke" opacity={1 - ramp(t, 6.0, 6.3)} transform={`rotate(-8,540,600) scale(1)`}>x2</text>}
      </>} />
  </Shot>;
};
// 6.38 – 9.05  "El hombre de la chistera abrió dos maletines"
const S04 = (t: number) => {
  const reach = ramp(t, 6.9, 7.3) * (1 - ramp(t, 7.6, 8.0));
  const pop = t < 7.38 ? 0.86 : 0.86 + 0.14 * back(ramp(t, 7.38, 7.62), 3);
  return <Shot t={t} keys={[[6.38, 430, 700, 1.22], [9.05, 450, 675, 1.34]]}>
    <Kitchen t={t} st={{
      marcos: t < 7.38 ? { eyes: "open", look: [8, 0], mouth: "flat" } : { eyes: "wide", mouth: "o", brows: "up", look: [6, 2] },
      hat: { eyes: "half", mouth: "smirk", armL: [lerp(-62, -230, reach), lerp(-200, -420, reach)] }, lid1: pop, lid2: pop,
    }} extra={<>
      <Bills t={t} t0={7.4} x={300} y={720} n={16} seed={31} floorY={1080} spread={0.8} up={0.6} side={-0.3} />
      <Bills t={t} t0={7.45} x={480} y={720} n={16} seed={37} floorY={1080} spread={0.8} up={0.6} side={0.5} />
    </>} />
  </Shot>;
};
// 9.05 – 11.55  "Si dices que no, nadie cobra nada"
const S05 = (t: number) => {
  const up = back(ramp(t, 10.1, 10.35)) * (1 - ramp(t, 11.1, 11.4));
  const wag = Math.sin((t - 10.3) * 14) * 14 * up;
  return <Shot t={t} keys={[[9.05, 560, 600, 1.75], [11.55, 585, 580, 1.92]]}>
    <Kitchen t={t} st={{ marcos: { eyes: "open", look: [8, 0], mouth: "wavy", brows: "worried" }, hat: { eyes: "half", mouth: "smirk", brows: "flat", talk: true, armL: [lerp(-62, -100 + wag, up), lerp(-200, -440, up)] } }}
      front={up > 0.6 ? <circle cx={700 - 100 + wag} cy={1080 - 440 - 26} r={7} fill="#2a1f1c" /> : null} />
  </Shot>;
};
// 11.55 – 14.85  "Con cien mil Marcos dejaría por fin el piso de alquiler"
const S06 = (t: number) =>
  <Shot t={t} keys={[[11.55, 175, 660, 2.15], [13.75, 190, 655, 2.3], [14.35, 160, 730, 0.95], [14.85, 160, 730, 0.92]]}>
    <Kitchen t={t} st={{ marcos: t < 13.9 ? { eyes: "closed", mouth: "smile", brows: "up" } : { eyes: "open", mouth: "smile", look: [-6, -3] }, hat: { eyes: "half", mouth: "flat" }, hatX: 760 }}
      extra={t < 13.8 ? <g opacity={ramp(t, 11.8, 12.2) * (1 - ramp(t, 13.5, 13.8))}>
        {/* dream bubble: a little house of his own */}
        <circle cx={205} cy={600} r={9} fill="#fff" stroke={INK} strokeWidth={3} /><circle cx={232} cy={570} r={14} fill="#fff" stroke={INK} strokeWidth={3} />
        <ellipse cx={285} cy={515} rx={66} ry={46} fill="#fff" stroke={INK} strokeWidth={4} />
        <g transform="translate(285,540) scale(0.12)"><House x={-280} y={0} /></g>
      </g> : null} />
  </Shot>;
// 14.85 – 17.90  "pero no podía dejar de mirar el otro maletín"
const S07 = (t: number) => {
  const ang = t >= 16.95;
  return <Shot t={t} keys={[[14.85, 215, 675, 1.75], [16.9, 235, 670, 1.88], [17.15, 320, 655, 2.35], [17.9, 330, 652, 2.42]]}>
    <Kitchen t={t} st={{ marcos: { eyes: ang ? "half" : "open", look: [8, 1], brows: ang ? "angry" : "flat", mouth: ang ? "frown" : "flat", lean: ang ? 4 : 0 }, hat: { eyes: "half", mouth: "smirk" } }}
      extra={ang ? <g opacity={0.5 + 0.5 * Math.sin(t * 8)}><Spark x={470} y={610} r={10} /><Spark x={500} y={680} r={7} /></g> : null} />
  </Shot>;
};

// ================= FLASHBACKS =================
// 17.90 – 20.90 "Pablo siempre había ido un paso por delante" — corridor walk
const S08 = (t: number) => {
  const d = (t - 17.9) * 70; const ahead = eio(ramp(t, 19.6, 20.2)) * 150;
  const mx = 160 + d, px = 400 + d + ahead;
  const behind = t > 19.88;
  return <Shot t={t} keys={[[17.9, 320, 800, 1.18], [20.9, 320 + 3 * 70 + 60, 800, 1.2]]}>
    <HallBG />
    <Guy who="ymarcos" x={mx} y={1090} s={1.15} t={t} legs="walk" walk={d * 0.045} seed={1} eyes={behind ? "half" : "happy"} look={[8, 0]} mouth={behind ? "flat" : "smile"} armL={[-74 + Math.sin(d * 0.045) * 18, -96]} armR={[74 - Math.sin(d * 0.045) * 18, -96]} />
    <Guy who="ypablo" x={px} y={1090} s={1.15} t={t} legs="walk" walk={(d + ahead) * 0.045 + 1.2} seed={3} eyes="happy" mouth="grin" armL={[-74 + Math.sin(d * 0.045 + 1) * 18, -96]} armR={[74 - Math.sin(d * 0.045 + 1) * 18, -96]} />
  </Shot>;
};
// 20.90 – 23.45 "En el colegio, un nueve contra su siete"
const S09 = (t: number) => {
  const p9 = back(ramp(t, 21.85, 22.15)); const m7 = back(ramp(t, 22.6, 22.9));
  return <Shot t={t} keys={[[20.9, 360, 640, 1.0], [21.78, 365, 660, 1.06], [22.02, 560, 760, 1.85], [22.5, 565, 760, 1.92], [22.72, 400, 780, 1.6], [23.45, 395, 780, 1.66]]}>
    <ClassBG />
    <Guy who="ymarcos" x={200} y={1010} t={t} seed={1} legs="none" eyes={t > 22.6 ? "down" : "open"} look={[0, 4]} brows={t > 22.6 ? "worried" : "none"} mouth={t > 22.6 ? "frown" : "flat"}
      armR={m7 > 0 ? [lerp(70, 120, m7), lerp(-110, -200, m7)] : [70, -110]} armL={[-70, -110]} />
    <Guy who="ypablo" x={540} y={1010} t={t} seed={3} legs="none" eyes={t > 21.85 ? "happy" : "open"} mouth={t > 21.85 ? "grin" : "smile"}
      armR={p9 > 0 ? [lerp(70, 120, p9), lerp(-110, -230, p9)] : [70, -110]} armL={[-70, -110]} />
    <Desk x={200} y={900} /><Desk x={540} y={900} />
    <Exam x={lerp(230, 330, m7)} y={lerp(890, 770, m7)} grade="7" r={lerp(80, -6, m7)} s={lerp(0.45, 0.85, m7)} />
    <Exam x={lerp(570, 680, p9)} y={lerp(890, 720, p9)} grade="9" r={lerp(80, 8, p9)} s={lerp(0.45, 0.95, p9)} />
    <rect x={320} y={880} width={40} height={10} rx={3} fill="#ffd23f" stroke={INK} strokeWidth={3} transform="rotate(-10,340,885)" />
  </Shot>;
};
// 23.45 – 26.20 "A los dieciocho una moto contra su bici"
const S10 = (t: number) => {
  const wave = t > 24.6 ? Math.sin((t - 24.6) * 10) * 20 : 0;
  return <Shot t={t} keys={[[23.45, 420, 760, 1.25], [24.95, 440, 770, 1.32], [25.4, 1150, 770, 1.32], [26.2, 1160, 770, 1.38]]}>
    <HallBG />
    <Moto x={420} y={1120} />
    <Guy who="pablo" x={380} y={1040} t={t} seed={3} legs="ride" eyes="happy" mouth="grin" armL={[230, -130]} armR={t > 24.6 ? [80 + wave, -330] : [190, -140]} />
    <Bike x={1150} y={1120} />
    <Guy who="ymarcos" x={1090} y={980} t={t} seed={1} legs="pedal" eyes={t > 25.5 ? "half" : "open"} brows={t > 25.5 ? "worried" : "none"} mouth="frown" armL={[150, -118]} armR={[175, -120]} />
  </Shot>;
};
// 26.20 – 29.45 "A los treinta, una casa con jardín contra su piso"
const S11 = (t: number) => {
  const split = eio(ramp(t, 28.2, 28.55));
  const wave = Math.sin(t * 9) * 22;
  return <g>
    <Shot t={t} keys={[[26.2, 300, 700, 1.05], [28.15, 330, 700, 1.12], [28.55, 330, 1130, 0.78], [29.45, 330, 1130, 0.8]]}>
      <Sky /><Lawn y={1000} />
      <House x={-120} y={1000} />
      <Fence x0={440} x1={1300} y={1000} /><Grill x={1050} y={1000} /><Flowers x={150} y={1060} />
      <Guy who="pablo" x={470} y={1120} t={t} seed={3} eyes="happy" mouth="grin" armR={[95 + wave, -320]} />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={520 + i * 60} cy={1150 + (i % 2) * 30} r={8} fill={["#ffd23f", "#e74c8b", "#fff", "#f08a3c"][i]} stroke={INK} strokeWidth={3} />)}
    </Shot>
    {split > 0 && <g transform={`translate(0,${lerp(1280, 640, split)})`}>
      <rect x={0} y={0} width={720} height={660} fill="#8d939d" />
      <g transform="translate(-30,-60) scale(0.95)"><Apartment t={t} /></g>
      <rect x={0} y={-6} width={720} height={12} fill="#fff" stroke={INK} strokeWidth={4} />
    </g>}
  </g>;
};
// 29.45 – 33.60 "Y Pablo se reía, sin mala idea. ¿Otra vez segundo, Marcos?"
const S12 = (t: number) => {
  const T0 = 29.45, per = 0.9; const k = ((t - T0) / per) % 1; const leg = Math.floor((t - T0) / per) % 2;
  const ax = 230, bx = 500; const bxp = leg === 0 ? lerp(ax, bx, k) : lerp(bx, ax, k);
  const by = 1000 - Math.sin(k * Math.PI) * 120 + (k > 0.5 ? 0 : 0);
  const hitA = leg === 1 ? clamp(1 - Math.abs(k - 1) * 4) : clamp(1 - k * 4);
  return <Shot t={t} keys={[[29.45, 360, 830, 1.15], [31.9, 365, 840, 1.25], [33.6, 400, 835, 1.34]]}>
    <Sky /><Lawn y={1040} /><Fence x0={-500} x1={1300} y={1040} />
    <Guy who="marcos" x={150} y={1200} t={t} seed={1} eyes={t > 31.9 ? "half" : "open"} look={[6, 0]} mouth={t > 31.9 ? "teeth" : "flat"} brows={t > 31.9 ? "angry" : "none"} armR={[90 + hitA * 10, -150]} />
    <circle cx={150 + 90 + hitA * 10 + 10} cy={1200 - 160} r={22} fill="#e2353b" stroke={INK} strokeWidth={4} />
    <Guy who="pablo" x={580} y={1200} t={t} seed={3} eyes="happy" mouth={t > 31.9 ? "grin" : "laugh"} talk={t > 31.9} armL={[-90, -150]} armR={[60, -320 + Math.sin(t * 10) * 10]} />
    <circle cx={580 - 100} cy={1200 - 160} r={22} fill="#e2353b" stroke={INK} strokeWidth={4} />
    <PingTable x={360} y={1090} />
    <circle cx={bxp} cy={by} r={11} fill="#3b82f6" stroke={INK} strokeWidth={3} />
  </Shot>;
};
// 33.60 – 35.85 "se imaginó el próximo cumpleaños"  (back in the kitchen)
const S13 = (t: number) =>
  <Shot t={t} keys={[[33.6, 185, 655, 2.4], [35.85, 175, 682, 2.65]]}>
    <Kitchen t={t} st={{ marcos: { eyes: "line", mouth: "o", brows: "up", noBlink: true }, hat: { eyes: "half", mouth: "smirk" } }}
      extra={<g opacity={ramp(t, 34.3, 34.7)}><circle cx={215} cy={600} r={8} fill="#fff" stroke={INK} strokeWidth={3} /><circle cx={240} cy={575} r={12} fill="#fff" stroke={INK} strokeWidth={3} />
        <Balloon x={280} y={530} c="#e74c8b" t={t} i={1} /></g>} />
  </Shot>;
// 35.85 – 38.85 "Pablo con un coche nuevo y él aplaudiendo"
const S14 = (t: number) => {
  const jump = Math.abs(Math.sin(t * 6)) * 16; const clap = Math.abs(Math.sin(t * 11));
  return <Shot t={t} keys={[[35.85, 320, 760, 1.15], [37.05, 380, 770, 1.2], [37.5, 930, 790, 1.38], [38.85, 940, 790, 1.44]]}>
    <Sky /><Lawn y={1000} />
    <House x={-300} y={1000} />
    <g transform="translate(-260,560)"><rect x={0} y={0} width={420} height={80} rx={8} fill="#fff" stroke={INK} strokeWidth={5} />
      <text x={210} y={58} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={52} fill="#e74c8b">FELIZ CUMPLE</text></g>
    <path d="M-300,470 Q300,560 1300,470" fill="none" stroke="#555" strokeWidth={3} />
    {Array.from({ length: 16 }, (_, i) => { const x = -280 + i * 100, y = 470 + Math.sin((i / 16) * Math.PI) * 70; return <path key={i} d={`M${x - 26},${y} L${x + 26},${y} L${x},${y + 46} Z`} fill={["#ffd23f", "#3b82f6", "#e74c8b", "#2fbf71"][i % 4]} stroke={INK} strokeWidth={3} />; })}
    <Balloon x={300} y={380} c="#ffd23f" t={t} i={0} /><Balloon x={380} y={340} c="#e74c8b" t={t} i={1} /><Balloon x={1150} y={360} c="#3b82f6" t={t} i={2} /><Balloon x={1230} y={400} c="#e74c8b" t={t} i={3} />
    <Car x={600} y={1130} />
    <Guy who="girl" x={10} y={1130 - jump * 0.5} t={t} seed={4} eyes="happy" mouth="grin" armL={[-80, -300]} armR={[80, -300]} />
    <Guy who="pablo" x={200} y={1130 - jump} t={t} seed={3} party eyes="happy" mouth="laugh" armL={[-90, -330]} armR={[90, -330]} />
    <Guy who="marcos" x={940} y={1130} t={t} seed={1} party eyes="half" brows="worried" mouth="teeth" armL={[-10 - clap * 26, -150]} armR={[10 + clap * 26, -150]} />
    <Guy who="girl2" x={1130} y={1130} t={t} seed={6} eyes="happy" mouth="grin" armL={[-12 - clap * 24, -150]} armR={[12 + clap * 24, -150]} />
    {Array.from({ length: 50 }, (_, i) => { const x = -300 + sr(i) * 1600, y = ((t - 35.85) * (90 + sr(i + 3) * 80) + sr(i + 7) * 900) % 900 + 250; return <rect key={i} x={x + Math.sin(t * 3 + i) * 12} y={y} width={10} height={6} fill={["#ffd23f", "#3b82f6", "#e74c8b", "#2fbf71"][i % 4]} transform={`rotate(${t * 200 + i * 40},${x},${y})`} />; })}
  </Shot>;
};

// ================= BACK IN THE KITCHEN =================
// 38.85 – 41.15 "Cerró el maletín. «No»."
const S15 = (t: number) => {
  const close = eio(ramp(t, 38.95, 39.32)); const lid = 1 - close;
  const reach = ramp(t, 38.85, 38.98) * (1 - ramp(t, 39.5, 39.8));
  const slam = t > 39.32 && t < 39.6 ? (1 - ramp(t, 39.32, 39.6)) * 3 : 0;
  const no = t >= 40.4;
  return <Shot t={t} keys={[[38.85, 260, 685, 1.75], [40.3, 265, 682, 1.84], [40.45, 165, 658, 2.5], [41.15, 160, 684, 2.62]]} shake={slam}>
    <Kitchen t={t} st={{
      marcos: no ? { eyes: "half", brows: "angry", mouth: "frown", look: [4, 0] } : { eyes: "squint", mouth: "teeth", brows: "angry", armR: [lerp(100, 175, reach), lerp(-140, -260 + close * 120, reach)] },
      hat: { eyes: "open", mouth: "o", brows: "up" }, lid1: lid, lid2: lid,
    }} />
  </Shot>;
};
// 41.15 – 44.40 "El hombre de la chistera se tocó el sombrero y se fue."
const S16 = (t: number) => {
  const tip = back(ramp(t, 42.3, 42.55)) * (1 - ramp(t, 42.95, 43.15));
  const reach = ramp(t, 43.15, 43.35); const lift = eio(ramp(t, 43.35, 43.62));
  const wx = eio(ramp(t, 43.62, 44.7)) * 560; const hx = 700 + wx;
  const holdL: [number, number] = [-70, -230], holdR: [number, number] = [70, -230];
  // case handle world positions on the table
  const c2 = [480 - hx, 750 - 1080 - 18], c1 = [300 - hx, 750 - 1080 - 18];
  const aL: [number, number] = reach < 1 ? [lerp(-62, c2[0], reach), lerp(-200, c2[1], reach)] : [lerp(c2[0], holdL[0], lift), lerp(c2[1], holdL[1], lift)];
  const aR: [number, number] = reach < 1 ? [lerp(62, c1[0], reach), lerp(-200, c1[1], reach)] : [lerp(c1[0], holdR[0], lift), lerp(c1[1], holdR[1], lift)];
  const grabbed = reach >= 1;
  return <Shot t={t} keys={[[41.15, 640, 580, 1.95], [42.95, 650, 565, 2.05], [43.3, 760, 700, 1.05], [44.4, 900, 700, 1.02]]}>
    <Kitchen t={t} st={{
      marcos: { eyes: "half", brows: "angry", mouth: "frown", look: [8, 0] },
      hat: t < 43.15 ? { eyes: "dot", mouth: "smile", armL: tip > 0 ? [lerp(-62, -95, tip), lerp(-200, -455, tip)] : undefined }
        : { eyes: "dot", mouth: "smile", armL: aL, armR: aR, legs: wx > 0 ? "walk" : "stand", walk: wx * 0.04, children: grabbed ? <><HeldCase x={aL[0]} y={aL[1]} /><HeldCase x={aR[0]} y={aR[1]} /></> : null },
      hatX: hx, lid1: 0, lid2: 0, cases: !grabbed, doorOpen: eio(ramp(t, 43.3, 43.6)),
    }} />
  </Shot>;
};

// ================= CAFÉ =================
const cafeState = (t: number) => {
  const blue = ramp(t, 54.9, 55.5) * (1 - ramp(t, 61.9, 62.6));
  const m: Partial<React.ComponentProps<typeof Guy>> =
    t < 47.9 ? { eyes: "happy", mouth: "smile" }
      : t < 48.75 ? { eyes: "open", mouth: "smile", look: [8, 0] }
        : t < 54.3 ? { eyes: "wide", mouth: "o", look: [8, 0], brows: "up" }
          : t < 56.05 ? { eyes: "wide", mouth: "bigo", look: [6, 0], brows: "up", blue }
            : t < 57.3 ? { eyes: "half", mouth: "flat", talk: true, look: [6, 0], blue }
              : t < 61.9 ? { eyes: "open", mouth: "flat", look: [8, 0], blue }
                : t < 65.9 ? { eyes: "half", mouth: "frown", look: [6, 0], blue }
                  : { eyes: "half", mouth: "frown", brows: "angry", look: [6, 0] };
  const p: Partial<React.ComponentProps<typeof Guy>> =
    t < 46.6 ? { eyes: "open", mouth: "smile", look: [-6, 0] }
      : t < 49.7 ? { eyes: "open", mouth: "wavy", brows: "worried", sweat: true, look: [-4, 2] }
        : t < 54.3 ? { eyes: "wide", mouth: "wavy", brows: "worried", sweat: true, talk: true, look: [-6, 0] }
          : t < 57.6 ? { eyes: "open", mouth: "wavy", brows: "worried", sweat: true, look: [-8, 0] }
            : t < 59.0 ? { eyes: "down", mouth: "frown", brows: "worried", sweat: true }
              : t < 61.9 ? { eyes: "half", mouth: "frown", brows: "worried", sweat: true, talk: true }
                : t < 65.9 ? { eyes: "half", mouth: "frown", brows: "worried" }
                  : { eyes: "half", mouth: "frown", brows: "angry", look: [-6, 0] };
  return { m, p };
};
const Ghost: React.FC<{ t: number }> = ({ t }) => {
  const o = ramp(t, 63.15, 63.6) * (1 - ramp(t, 65.9, 66.7));
  if (o <= 0) return null;
  const rise = ramp(t, 65.9, 66.7) * 40; const grow = ramp(t, 63.2, 64.6);
  return <g opacity={o * 0.85} transform={`translate(0,${-rise})`}>
    {[290, 430].map((cx, j) => <g key={cx}>
      {Array.from({ length: 2 + Math.round(grow * 4) }, (_, r) => [0, 1].map((c) => <Bundle key={`${r}${c}`} x={cx - 22 + c * 44} y={CF.tableY - 12 - r * 11} w={38} r={(sr(r + c + j) - 0.5) * 6} />))}
      <Spark x={cx + 30} y={CF.tableY - 60 - grow * 40} r={6 + 3 * Math.sin(t * 6 + j)} />
      {t > 64.6 && <text x={cx} y={CF.tableY - 100 - grow * 30} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={22} fill="#ffd23f" stroke={INK} strokeWidth={5} paintOrder="stroke" opacity={ramp(t, 64.6, 64.9)}>300.000 €</text>}
    </g>)}
  </g>;
};
const Cafe: React.FC<{ t: number; facade: number; hat?: React.ReactNode }> = ({ t, facade, hat }) => {
  const { m, p } = cafeState(t);
  return <g>
    <CafeInterior t={t} fg={<><CafeCups t={t} second={ramp(t, 47.95, 48.4)} /><Ghost t={t} /></>}>
      <Guy who="marcos" x={CF.mX} y={CF.sit} s={CF.s} t={t} seed={1} legs="none" armR={[95, -128]} armL={[-80, -110]} {...m} />
      <Guy who="pablo" x={CF.pX} y={CF.sit} s={CF.s} t={t} seed={3} legs="none" armL={[-95, -128]} armR={[80, -110]} {...p} />
    </CafeInterior>
    <CafeFacade t={t} o={facade} />
    {hat}
  </g>;
};
const facadeFor = (t: number, keys: Key[]) => { const z = keysZ(t, keys); return clamp((1.55 - z) / 0.3); };
const keysZ = (t: number, keys: Key[]) => {
  if (t <= keys[0][0]) return keys[0][3];
  for (let i = 0; i < keys.length - 1; i++) { const a = keys[i], b = keys[i + 1]; if (t <= b[0]) return lerp(a[3], b[3], eio(ramp(t, a[0], b[0]))); }
  return keys[keys.length - 1][3];
};
const CafeShot = (keys: Key[], hat?: (t: number) => React.ReactNode) => (t: number) =>
  <Shot t={t} keys={keys}><Cafe t={t} facade={facadeFor(t, keys)} hat={hat?.(t)} /></Shot>;

const K17: Key[] = [[44.4, 360, 700, 1.0], [45.25, 360, 690, 1.02], [45.95, 360, 735, 2.05], [46.55, 360, 740, 2.1], [47.05, 420, 760, 2.7], [47.9, 425, 762, 2.8]];
const K18: Key[] = [[47.9, 370, 830, 3.1], [48.7, 360, 828, 3.15], [48.85, 320, 800, 3.0], [49.7, 318, 800, 3.05]];
const K19: Key[] = [[49.7, 452, 790, 3.3], [53.25, 452, 782, 3.65], [53.5, 360, 805, 2.35], [54.25, 360, 805, 2.4]];
const K20: Key[] = [[54.25, 268, 795, 3.25], [55.3, 266, 788, 3.75], [57.25, 266, 786, 3.85]];
const K21: Key[] = [[57.25, 455, 790, 3.4], [61.05, 455, 784, 3.75], [61.3, 360, 805, 2.35], [61.9, 360, 805, 2.38]];
const K22: Key[] = [[61.9, 360, 808, 2.3], [64.6, 360, 812, 2.5], [65.9, 360, 806, 2.3], [67.15, 360, 800, 2.3]];
const K23: Key[] = [[67.15, 360, 790, 2.2], [68.25, 360, 700, 1.0], [71.4, 360, 700, 0.97]];
const finalHat = (t: number) => {
  const k = eio(ramp(t, 67.85, 69.7)); const x = lerp(-180, 360, k);
  const walking = t > 67.85 && t < 69.7;
  const smile = t > 69.6;
  return <Guy who="hat" x={x} y={1300} s={0.88} t={t} seed={2} legs={walking ? "walk" : "stand"} walk={x * 0.05} eyes={smile ? "dot" : "half"} mouth="smile"
    armL={[-70, -230]} armR={[70, -230]}><HeldCase x={-70} y={-230} /><HeldCase x={70} y={-230} /></Guy>;
};

// ================= TIMELINE =================
type S = { t0: number; f: (t: number) => React.ReactNode };
const SHOTS: S[] = [
  { t0: 0, f: S01 }, { t0: 2.25, f: S02 }, { t0: 3.72, f: S03 }, { t0: 6.38, f: S04 }, { t0: 9.05, f: S05 }, { t0: 11.55, f: S06 }, { t0: 14.85, f: S07 },
  { t0: 17.9, f: S08 }, { t0: 20.9, f: S09 }, { t0: 23.45, f: S10 }, { t0: 26.2, f: S11 }, { t0: 29.45, f: S12 }, { t0: 33.6, f: S13 }, { t0: 35.85, f: S14 },
  { t0: 38.85, f: S15 }, { t0: 41.15, f: S16 },
  { t0: 44.4, f: CafeShot(K17) }, { t0: 47.9, f: CafeShot(K18) }, { t0: 49.7, f: CafeShot(K19) }, { t0: 54.25, f: CafeShot(K20) },
  { t0: 57.25, f: CafeShot(K21) }, { t0: 61.9, f: CafeShot(K22) }, { t0: 67.15, f: CafeShot(K23, finalHat) },
];
const FADE = 0.17;

// ================= CAPTIONS =================
const DISPLAY: Record<number, string> = {};
const YELLOW = new Set<number>();
(() => {
  const map: Record<string, string> = { "100": "cien", ".000": "mil", ".000.": "mil.", "300": "trescientos", "9": "nueve", "7.": "siete.", "18": "dieciocho,", "30,": "treinta,", "condición.": "condición:", "maletines.": "maletines:", "soltó.": "soltó:", "helado.": "helado:", "mirada.": "mirada:", "cumpleaños.": "cumpleaños:" };
  const at = (w: string, a: number) => words.findIndex((x) => x.w === w && Math.abs(x.a - a) < 0.05);
  words.forEach((w, i) => { DISPLAY[i] = map[w.w] ?? w.w; });
  const set = (w: string, a: number, s: string) => { const i = at(w, a); if (i >= 0) DISPLAY[i] = s; };
  set("Si", 9.1, "«Si"); set("nada.", 10.76, "nada»."); set("maletín.", 39.36, "maletín:"); set("Otra", 31.94, "«¿Otra"); set("Marcos,", 32.88, "Marcos?»."); set("No.", 40.46, "«No».");
  set("Ayer", 49.76, "«Ayer"); set("doble.", 53.5, "doble»."); set("¿Y", 56.1, "«¿Y"); set("dijiste?", 56.42, "dijiste?»."); set("Que", 59.06, "«Que"); set("ti.", 61.22, "ti».");
  [["nadie", 10.26], ["otro", 16.98], ["9", 22.0], ["moto", 24.72], ["jardín", 27.86], ["delante.", 20.08], ["aplaudiendo.", 37.76], ["No.", 40.46], ["fue.", 43.68], ["doble.", 53.5], ["doble.", 5.44], ["más.", 69.82], ["300", 64.64], [".000.", 64.94]]
    .forEach(([w, a]) => { const i = at(String(w), Number(a)); if (i >= 0) YELLOW.add(i); });
})();
type G = { idx: number[]; a: number };
const GROUPS: G[] = (() => {
  const g: G[] = []; let cur: number[] = [];
  const flush = () => { if (cur.length) { g.push({ idx: cur, a: words[cur[0]].a }); cur = []; } };
  words.forEach((_, i) => {
    const txt = DISPLAY[i];
    if (txt.startsWith("«") && cur.length) flush();
    cur.push(i);
    const chars = cur.map((j) => DISPLAY[j]).join(" ").length;
    const next = DISPLAY[i + 1];
    if (/[.,:;?!»]$/.test(txt) || cur.length === 3 || (cur.length === 2 && chars >= 8) || (next && chars + next.length + 1 > 15)) flush();
  });
  flush(); return g;
})();
const Captions: React.FC<{ t: number }> = ({ t }) => {
  let gi = -1; for (let i = 0; i < GROUPS.length; i++) if (t >= GROUPS[i].a - 0.03) gi = i;
  if (gi < 0) return null;
  const g = GROUPS[gi]; const last = words[g.idx[g.idx.length - 1]];
  const nextA = GROUPS[gi + 1]?.a ?? 999; if (t > last.b + 0.9 && t < nextA - 0.03) return null;
  const k = clamp((t - g.a + 0.03) / 0.13); const sc = lerp(0.72, 1, back(k, 2.4));
  return <div style={{ position: "absolute", left: 20, right: 20, top: 846, textAlign: "center", fontFamily: "Nunito", fontWeight: 900, fontSize: 52, lineHeight: 1.05, letterSpacing: -0.5, color: "#fff", WebkitTextStroke: "10px #111", paintOrder: "stroke fill", transform: `scale(${sc})`, textShadow: "0 5px 0 rgba(0,0,0,.45)" }}>
    {g.idx.map((i, n) => <span key={i} style={{ color: YELLOW.has(i) ? "#ffd02a" : "#fff" }}>{n ? " " : ""}{DISPLAY[i]}</span>)}
  </div>;
};

export const CienMil: React.FC = () => {
  const f = useCurrentFrame(); const t = f * T;
  let cur = 0; for (let i = 0; i < SHOTS.length; i++) if (t >= SHOTS[i].t0) cur = i;
  const fadeK = cur > 0 ? clamp((t - SHOTS[cur].t0) / FADE) : 1;
  return <AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("voiceover.mp3")} />
    <svg width={720} height={1280} viewBox="0 0 720 1280" style={{ position: "absolute" }}>
      <Defs />
      {fadeK < 1 && <g>{SHOTS[cur - 1].f(t)}</g>}
      <g opacity={fadeK}>{SHOTS[cur].f(t)}</g>
      <rect width={720} height={1280} fill="url(#vig)" />
    </svg>
    <Captions t={t} />
  </AbsoluteFill>;
};
