// SHADO CLIPS V7 — motion layer for the V7 rig: procedural blink / breath / talk, 2-bone IK, walk cycle
// without foot sliding, standing characters, new cast looks and a seated-crowd generator.
import React from 'react';
import { INK7, P2, TP, Tube } from './GeometryV7';
import { CollarV9, HoodBackV11, HoodV11, Expr, Hand7, HandPose, Head7, Lit, Look7, NeckV9, Outfit7, Pose7, Shoe } from './RigV7';

// ---------------------------------------------------------------- procedural life
/** 0..1 lid closure; natural irregular blinks per seed (6-frame blink). */
export const blinkAt = (f: number, seed = 1): number => {
  const period = 96 + ((seed * 37) % 61);
  const ph = (f + seed * 23) % period;
  if (ph < 0) return 0;
  return ph < 3 ? ph / 3 : ph < 6 ? (6 - ph) / 3 : 0;
};
/** Breath offset in body units (chest rise). */
export const breathAt = (f: number, seed = 1, amp = 1): number => Math.sin((f + seed * 17) * 0.105) * 4 * amp;
/** Pseudo speech mouth opening (for on-screen talkers; narration is off-screen). */
export const talkAt = (f: number, seed = 1, on = true): number => {
  if (!on) return 0;
  const a = Math.sin(f * 0.62 + seed) * 0.5 + 0.5, b = Math.sin(f * 0.23 + seed * 2) * 0.5 + 0.5;
  const pause = Math.sin(f * 0.07 + seed) > 0.75 ? 0 : 1;
  return Math.max(0, a * b * 1.1 - 0.12) * pause;
};
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const ease = (t: number) => { const x = clamp01(t); return x * x * (3 - 2 * x); };
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const lerpP = (a: P2, b: P2, t: number): P2 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
/** Interpolate two seated poses (all joints). */
export const lerpPose = (a: Pose7, b: Pose7, t: number): Pose7 => {
  const o: Record<string, unknown> = { ...a };
  (Object.keys(a) as (keyof Pose7)[]).forEach((k) => {
    const va = a[k], vb = b[k];
    if (Array.isArray(va) && Array.isArray(vb)) o[k] = lerpP(va as P2, vb as P2, t);
    else if (typeof va === 'number' && typeof vb === 'number') o[k] = lerp(va, vb, t);
    else o[k] = t < 0.5 ? va : vb;
  });
  return o as unknown as Pose7;
};
/** Add breathing to a seated pose (shoulders + head rise, elbows follow a little). */
export const breathePose = (p: Pose7, f: number, seed = 1, amp = 1): Pose7 => {
  const b = breathAt(f, seed, amp);
  const up = (q: P2, k: number): P2 => [q[0], q[1] - b * k];
  return { ...p, shL: up(p.shL, 1), shR: up(p.shR, 1), elL: up(p.elL, 0.5), elR: up(p.elR, 0.5), headAt: up(p.headAt, 1.1) };
};

// ---------------------------------------------------------------- IK
/** 2-bone IK: returns the middle joint. bend = +1/-1 chooses the side of the bend. */
export const ik2 = (a: P2, b: P2, l1: number, l2: number, bend: number): P2 => {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const d = Math.max(1, Math.min(l1 + l2 - 0.5, Math.hypot(dx, dy)));
  const base = Math.atan2(dy, dx);
  const ang = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
  const t = base + bend * ang;
  return [a[0] + Math.cos(t) * l1, a[1] + Math.sin(t) * l1];
};

// ---------------------------------------------------------------- hands
export const HandMitt: React.FC<{ x: number; y: number; rot?: number; s?: number; c: string; sh: string; flip?: boolean }> = ({ x, y, rot = 0, s = 1, c, sh, flip }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${(flip ? -1 : 1) * s},${s})`}>
    <path d="M-20,-14 C-22,-30 18,-32 24,-16 C30,0 28,26 14,34 C0,40 -18,34 -22,18 C-26,6 -24,-4 -20,-14 Z" fill={c} />
    <path d="M-22,10 C-10,22 10,24 26,12 C24,26 14,36 0,36 C-14,34 -22,24 -22,10 Z" fill={sh} />
    <path d="M-20,-8 C-36,-12 -42,4 -30,12 C-24,16 -18,12 -18,6" fill={c} stroke={INK7} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-2,18 L-2,30 M10,16 L12,28" stroke={sh} strokeWidth={3} strokeLinecap="round" />
    <path d="M-20,-14 C-22,-30 18,-32 24,-16 C30,0 28,26 14,34 C0,40 -18,34 -22,18 C-26,6 -24,-4 -20,-14 Z" fill="none" stroke={INK7} strokeWidth={4.5} strokeLinejoin="round" />
  </g>
);

// ---------------------------------------------------------------- standing / walking person
export interface Stand7 {
  walk?: number;      // walk phase (radians) — derive from distance: phase = dist * PI / (2*stride)
  stride?: number;    // half foot travel (body units)
  facing?: 1 | -1;    // direction of travel (+1 = screen right)
  handL?: P2; handR?: P2; // IK hand targets (body units) override the arm swing
  hipShift?: number;  // weight shift
  lean?: number;      // degrees, whole body
  headTilt?: number;
  chest?: number;     // V9: upper-body rotation (deg) around the hips — bows, twists, reactions
  shrug?: number;     // V9: shoulders up (body units)
  gestL?: HandPose; gestR?: HandPose; // V9: hand shapes
  weight?: number;    // V9: -1 = weight on left leg, +1 = right (other knee relaxes); default from hipShift
  body?: { w?: number; h?: number }; // V10: build (w: 0.85 slim … 1.25 heavy) and height (h: 0.75 child … 1.1 tall)
}
/** Phase for a walk with no foot sliding. */
export const walkPhase = (dist: number, stride = 70) => (dist * Math.PI) / (2 * stride);

export const StandingPerson: React.FC<{
  id: string; x: number; y: number; s: number; L: Look7; O: Outfit7; st?: Stand7; expr: Expr; look?: P2; light: P2;
  headFlip?: boolean; blink?: number; talk?: number; wet?: boolean; sil?: string; hold?: React.ReactNode; holdL?: React.ReactNode; f?: number; seed?: number;
}> = ({ id, x, y, s, L, O, st = {}, expr, look, light, headFlip, blink = 0, talk = 0, wet, sil, hold, holdL, f = 0, seed = 1 }) => {
  const facing = st.facing ?? 1, stride = st.stride ?? 70;
  const walking = st.walk !== undefined;
  const ph = st.walk ?? 0;
  const b = breathAt(f, seed, walking ? 0.4 : 1);
  const bob = walking ? -Math.abs(Math.cos(ph)) * 10 + 5 : 0;
  const BW = st.body?.w ?? 1, BH = st.body?.h ?? 1;
  const hipY = -392 * BH + bob, hipX = (st.hipShift ?? 0);
  const shY = hipY - 324 * BH - b - (st.shrug ?? 0), cx = hipX * 0.5;
  const shL: P2 = [cx - 104 * BW, shY], shR: P2 = [cx + 104 * BW, shY];
  const hipL: P2 = [hipX - 36 * BW, hipY], hipR: P2 = [hipX + 36 * BW, hipY];
  // feet: V9 legs are near-straight when standing; weight on one leg relaxes the other knee (contrapposto)
  const w = st.weight ?? Math.max(-1, Math.min(1, (st.hipShift ?? 0) / 14));
  const foot = (side: number): P2 => {
    if (!walking) { const relax = Math.max(0, -side * w); return [side * 46 * BW + hipX * 0.7 - side * relax * 6 + relax * hipX * 0.2, -relax * 6]; }
    const q = ph + (side > 0 ? Math.PI : 0);
    return [side * 22 + facing * stride * Math.sin(q), -Math.max(0, Math.cos(q)) * 34];
  };
  const fL = foot(-1), fR = foot(1);
  const kneeL = ik2(hipL, [fL[0], fL[1] - 26], 188 * BH, 180 * BH, facing > 0 ? -1 : 1);
  const kneeR = ik2(hipR, [fR[0], fR[1] - 26], 188 * BH, 180 * BH, facing > 0 ? -1 : 1);
  const swing = walking ? Math.sin(ph) * stride * 0.55 * facing : 0;
  const hL: P2 = st.handL ?? [shL[0] - 16 - swing, hipY - 18 + (walking ? Math.abs(swing) * 0.2 : 0)];
  const hR: P2 = st.handR ?? [shR[0] + 16 + swing, hipY - 18 + (walking ? Math.abs(swing) * 0.2 : 0)];
  const elL = ik2(shL, hL, 160 * BH, 150 * BH, 1), elR = ik2(shR, hR, 160 * BH, 150 * BH, -1);
  const lit: Lit = ((light[0] < 0) !== !!headFlip) ? 'far' : 'near';
  const sw = 5.5;
  const topY = shY;
  const torso = `M${shL[0] - 16},${shL[1] + 22} C${shL[0] - 20},${topY - 34} ${cx - 84},${topY - 54} ${cx - 62},${topY - 58} C${cx - 40},${topY - 20} ${cx + 40},${topY - 20} ${cx + 62},${topY - 58} C${cx + 84},${topY - 54} ${shR[0] + 20},${topY - 34} ${shR[0] + 16},${shR[1] + 22} C${shR[0] + 22},${topY + 140} ${hipR[0] + 46},${hipY - 90} ${hipR[0] + 40},${hipY + 30} L${hipL[0] - 40},${hipY + 30} C${hipL[0] - 46},${hipY - 90} ${shL[0] - 22},${topY + 140} ${shL[0] - 16},${shL[1] + 22} Z`;
  const shadeX = light[0] < 0 ? 1 : -1;
  const TW = Math.sqrt(BW);
  const legT = (h: P2, k: P2, a: P2): TP[] => [[h[0], h[1], 50 * TW], [k[0], k[1], 40 * TW], [a[0], a[1] - 26, 30]];
  const armU = (sh: P2, e: P2): TP[] => [[sh[0], sh[1] + 24, 36 * TW], [e[0], e[1], 29 * TW]];
  const armF = (e: P2, h: P2): TP[] => [[e[0], e[1], 29 * TW], [h[0], h[1], 22]];
  const tilt = st.headTilt ?? 0;
  const HK = 0.9 * (L.headK ?? 1);
  const headAt: P2 = [cx + (headFlip ? 6 : -6), shY - 40 - 241 + (st.shrug ?? 0) * 0.6 + (0.9 - HK) * 190];
  const chest = (st.chest ?? 0) + (walking ? -Math.sin(ph) * 1.5 * facing : 0);
  const fang = (e: P2, h: P2) => (Math.atan2(h[1] - e[1], h[0] - e[0]) * 180) / Math.PI - 90;
  const body = (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${st.lean ?? 0},0,-400)`}>
      <ellipse cx={-light[0] * 140} cy={4} rx={190} ry={22} fill="#120c10" opacity={0.16} transform={`skewX(${-light[0] * 40})`} />
      <ellipse cx={0} cy={2} rx={110} ry={16} fill="#120c10" opacity={0.4} />
      {[facing > 0 ? -1 : 1, facing > 0 ? 1 : -1].map((side) => {
        const h = side < 0 ? hipL : hipR, k = side < 0 ? kneeL : kneeR, fo = side < 0 ? fL : fR;
        return <g key={side}>
          <Tube pts={legT(h, k, fo)} fill={O.bottom} shade={O.bottomShade} light={O.bottomLight} L={light} sw={sw} />
          <Shoe x={fo[0] + facing * 14} y={fo[1] + 6} c={O.shoe} sh={O.shoeShade} flip={facing < 0} w={0.95} />
        </g>;
      })}
      {O.skirt ? (() => { const kn = (kneeL[1] + kneeR[1]) / 2, len = kn - hipY + 60 * BH, sw2 = walking ? Math.sin(ph) * 14 : 0; const d = `M${hipL[0] - 44 * BW},${hipY - 10} L${hipR[0] + 44 * BW},${hipY - 10} L${hipR[0] + 84 * BW + sw2},${hipY + len} C${cx + 30},${hipY + len + 14} ${cx - 30},${hipY + len + 14} ${hipL[0] - 84 * BW + sw2},${hipY + len} Z`;
        return <g><path d={d} fill={O.skirt} /><path d={`M${cx + (light[0] < 0 ? 10 : -10)},${hipY} L${cx + (light[0] < 0 ? 40 : -40) + sw2},${hipY + len + 8} L${(light[0] < 0 ? hipR[0] + 84 * BW : hipL[0] - 84 * BW) + sw2},${hipY + len} L${light[0] < 0 ? hipR[0] + 44 * BW : hipL[0] - 44 * BW},${hipY - 10} Z`} fill={O.skirtShade ?? '#000'} opacity={O.skirtShade ? 0.9 : 0.2} />
          {[-1, 0, 1].map((k) => <path key={k} d={`M${cx + k * 34},${hipY + 10} L${cx + k * 52 + sw2},${hipY + len}`} stroke="#000" strokeOpacity={0.18} strokeWidth={4} />)}<path d={d} fill="none" stroke={INK7} strokeWidth={sw} strokeLinejoin="round" /></g>; })() : null}
      <g transform={`rotate(${chest},${cx},${hipY})`}>
        <g transform={`translate(${headAt[0]},${headAt[1]}) rotate(${tilt}) scale(${HK})`}>
          <Head7 id={id} L={L} expr={expr} look={look} lit={lit} flip={headFlip} layer="back" noNeck />
        </g>
        <HoodBackV11 O={O} cx={cx} topY={topY} />
        <NeckV9 id={id} L={L} headAt={headAt} tilt={tilt} flip={headFlip} cx={cx} topY={topY} shadeX={shadeX} k={HK} />
        <Tube pts={armU(shL, elL)} fill={O.top} shade={O.topShade} light={O.topLight} L={light} sw={sw} />
        <Tube pts={armU(shR, elR)} fill={O.top} shade={O.topShade} light={O.topLight} L={light} sw={sw} />
        <clipPath id={`${id}_st`}><path d={torso} /></clipPath>
        <path d={torso} fill={O.top} />
        <g clipPath={`url(#${id}_st)`}>
          <path d={`M${cx + shadeX * 14},${topY - 80} C${cx + shadeX * 70},${topY + 80} ${cx + shadeX * 60},${hipY - 100} ${cx + shadeX * 96},${hipY + 40} L${cx + shadeX * 400},${hipY + 40} L${cx + shadeX * 400},${topY - 80} Z`} fill={O.topShade} opacity={0.9} />
          {O.inner !== O.top ? <path d={`M${cx - 46},${topY - 40} L${cx},${topY + 70} L${cx + 46},${topY - 40} Z`} fill={O.inner} /> : null}
          {O.tie ? <path d={`M${cx - 12},${topY - 30} L${cx + 12},${topY - 30} L${cx + 18},${topY + 150} L${cx},${topY + 180} L${cx - 18},${topY + 150} Z`} fill={O.tie} stroke={INK7} strokeWidth={3.5} /> : null}
          {O.inner !== O.top ? <path d={`M${cx - 46},${topY - 40} L${cx - 4},${topY + 76} L${cx - 8},${hipY + 30} M${cx + 46},${topY - 40} L${cx + 4},${topY + 76} L${cx + 8},${hipY + 30}`} fill="none" stroke={O.topShade} strokeWidth={7} strokeLinecap="round" /> : null}
          <path d={`M${shL[0] + 10},${topY + 60} C${cx - 50},${topY + 120} ${cx - 40},${hipY - 120} ${cx - 60},${hipY - 30}`} fill="none" stroke={O.topShade} strokeWidth={5} opacity={0.5} />
          {O.camo ? Array.from({ length: 26 }, (_, i) => { const px = cx - 130 + ((i * 53) % 260), py = topY - 60 + ((i * 97) % (hipY - topY + 80)); return <path key={`cm${i}`} d={`M${px},${py} c18,-10 40,-4 44,10 c4,14 -20,22 -34,16 c-14,-6 -26,-14 -10,-26 z`} fill={O.camo![i % 3]} opacity={0.85} />; }) : null}
          <rect x={cx - 120} y={hipY - 40} width={240} height={26} fill={O.bottomShade} opacity={0.6} />
          {O.badge ? <g><rect x={cx + 30} y={topY + 60} width={40} height={30} rx={4} fill="#d9b24a" stroke={INK7} strokeWidth={3} /><path d={`M${cx - 70},${topY + 40} L${cx - 30},${topY + 40}`} stroke="#9fb0c9" strokeWidth={8} /></g> : null}
          <path d={`M${cx - shadeX * 110},${topY - 40} C${cx - shadeX * 80},${topY - 52} ${cx - shadeX * 40},${topY - 58} ${cx - shadeX * 14},${topY - 56}`} fill="none" stroke={O.topLight} strokeWidth={9} strokeLinecap="round" opacity={0.8} />
        </g>
        <path d={torso} fill="none" stroke={INK7} strokeWidth={sw} strokeLinejoin="round" />
        <CollarV9 O={O} cx={cx} topY={topY} />
        <HoodV11 O={O} cx={cx} topY={topY} />
        {O.vest || O.pressVest ? (() => { const vc = O.pressVest ? '#2a4a7a' : O.vest!, vs = O.vestShade ?? '#000'; const d = `M${cx - 96 * BW},${topY + 20} C${cx - 70},${topY - 30} ${cx - 54},${topY - 20} ${cx - 40},${topY + 40} L${cx + 40},${topY + 40} C${cx + 54},${topY - 20} ${cx + 70},${topY - 30} ${cx + 96 * BW},${topY + 20} L${cx + 92 * BW},${hipY - 20} L${cx - 92 * BW},${hipY - 20} Z`;
          return <g><path d={d} fill={vc} /><path d={d} fill={vs} opacity={O.vestShade ? 0 : 0.0} />{O.pressVest ? <><rect x={cx - 70} y={topY + 90} width={140} height={44} rx={6} fill="#f4f4f0" /><text x={cx} y={topY + 124} fontSize={34} fontFamily="Arial Black, Arial, sans-serif" fontWeight="bold" fill="#1c2a44" textAnchor="middle">PRESS</text></> :
            [-1, 1].map((sd) => <g key={sd}>{[0, 1].map((k) => <rect key={k} x={cx + sd * 30 + (sd < 0 ? -60 : 0) + k * 0} y={topY + 140 + k * 84} width={60} height={70} rx={8} fill="#000" opacity={0.2} stroke={INK7} strokeWidth={2.5} />)}</g>)}
            <path d={d} fill="none" stroke={INK7} strokeWidth={sw} strokeLinejoin="round" /></g>; })() : null}
        {O.lanyard ? <g><path d={`M${cx - 40},${topY - 40} L${cx - 6},${topY + 150} L${cx + 6},${topY + 150} L${cx + 40},${topY - 40}`} fill="none" stroke={O.lanyard} strokeWidth={8} /><rect x={cx - 34} y={topY + 146} width={68} height={86} rx={6} fill="#f8f8f4" stroke={INK7} strokeWidth={3} /><rect x={cx - 24} y={topY + 160} width={48} height={12} fill={O.lanyard} /></g> : null}
        <g transform={`translate(${headAt[0]},${headAt[1]}) rotate(${tilt}) scale(${HK})`}>
          <Head7 id={id} L={L} expr={expr} look={look} lit={lit} flip={headFlip} layer="front" blink={blink} talk={talk} wet={wet} noNeck />
        </g>
        <Tube pts={armF(elL, hL)} fill={O.top} shade={O.topShade} light={O.topLight} L={light} sw={sw} />
        <Tube pts={armF(elR, hR)} fill={O.top} shade={O.topShade} light={O.topLight} L={light} sw={sw} />
        {holdL ? <g transform={`translate(${hL[0]},${hL[1]})`}>{holdL}</g> : null}
        <Hand7 x={hL[0]} y={hL[1] - 6} rot={fang(elL, hL)} c={L.skin} sh={L.skinShade} lt={L.skinLight} pose={st.gestL ?? (holdL ? "hold" : "relax")} flip s={1.12} />
        {hold ? <g transform={`translate(${hR[0]},${hR[1]})`}>{hold}</g> : null}
        <Hand7 x={hR[0]} y={hR[1] - 6} rot={fang(elR, hR)} c={L.skin} sh={L.skinShade} lt={L.skinLight} pose={st.gestR ?? (hold ? "hold" : "relax")} s={1.12} />
      </g>
    </g>
  );
  if (!sil) return body;
  return <g filter={`url(#${sil})`}>{body}</g>;
};

// ---------------------------------------------------------------- cast
const look = (o: Partial<Look7> & Pick<Look7, 'hair' | 'hairBase' | 'hairShade' | 'hairLight'>, skin = 0): Look7 => {
  const SK = [
    { skin: '#eab79a', skinShade: '#b9776e', skinDeep: '#8e5558', skinLight: '#ffe1c8', blush: '#e2836f', lip: '#b8605e' },
    { skin: '#d9a181', skinShade: '#a8695d', skinDeep: '#7b4848', skinLight: '#f6cfb0', blush: '#d0735f', lip: '#a35a52' },
    { skin: '#c98c6a', skinShade: '#965a4d', skinDeep: '#6c3d3a', skinLight: '#eab792', blush: '#c86a55', lip: '#94524a' },
    { skin: '#f0c8ac', skinShade: '#c48a7c', skinDeep: '#9a6262', skinLight: '#ffe8d4', blush: '#e89080', lip: '#c06a68' },
    { skin: '#a8714f', skinShade: '#7a4a3a', skinDeep: '#56302c', skinLight: '#d39b76', blush: '#b35e48', lip: '#80463e' },
  ][skin % 5];
  return { ...SK, iris: '#4a3022', ...o } as Look7;
};
export const POLICE_A = look({ hair: 'cap', hairBase: '#2a1a14', hairShade: '#150c09', hairLight: '#4d3328', iris: '#3a2418' }, 2);
export const POLICE_B = look({ hair: 'cap', hairBase: '#3d2a20', hairShade: '#1f140f', hairLight: '#5d4030', mustache: true }, 1);
export const INVESTIGATOR = look({ hair: 'employeeShort', hairBase: '#4a4440', hairShade: '#2a2522', hairLight: '#8a827a', glasses: false }, 3);
export const ALICIA = look({ hair: 'bob', hairBase: '#7a3a22', hairShade: '#4a2014', hairLight: '#b9693f', earring: true, iris: '#5b4a2a' }, 3);
export const VICTIM = look({ hair: 'bun', hairBase: '#c9c2ba', hairShade: '#8f8780', hairLight: '#efe9e2', glasses: true }, 0);
export const OFFICER_W = look({ hair: 'bob', hairBase: '#1f1512', hairShade: '#0f0a08', hairLight: '#4a3328' }, 2);

const out = (top: string, topShade: string, topLight: string, inner: string, innerShade: string, bottom: string, bottomShade: string, bottomLight: string, shoe = '#2a1f1a', extra: Partial<Outfit7> = {}): Outfit7 =>
  ({ top, topShade, topLight, inner, innerShade, bottom, bottomShade, bottomLight, shoe, shoeShade: '#120c0a', ...extra });
export const OUT_POLICE = out('#26324f', '#141c31', '#3f5078', '#b9c7dc', '#8494ad', '#1c2438', '#0f1424', '#323d5a', '#111', { badge: true });
export const OUT_INVEST = out('#6b5a48', '#463a2e', '#8f7c66', '#e8e2d6', '#b8ad9c', '#3a3a40', '#222228', '#55555d', '#2a1f1a', { tie: '#2c3e5c' });
export const OUT_ALICIA = out('#9b4f5a', '#66303a', '#c27984', '#efe4d6', '#c2b19c', '#34384c', '#1d2030', '#4f5571', '#4a2a20');
export const OUT_VICTIM = out('#7d6a8f', '#4f4160', '#a594b5', '#f2ede4', '#c9c0b2', '#4a4038', '#2c2520', '#6a5d52', '#3a2a22');
export const OUT_OFFICER_W = out('#2e3d5c', '#1a2338', '#4a5d86', '#dfe6f0', '#a9b5c6', '#1f2638', '#11161f', '#353f58', '#111');

/** Seated-crowd generator: varied hostages (looks, outfits, poses). Deterministic by index. */
const HAIRS: Array<[Look7['hair'], string, string, string]> = [
  ['mariaWavy', '#2a1a14', '#140b08', '#5a3a2a'], ['employeeShort', '#3a2a20', '#1a110d', '#6a4a38'], ['husbandGrey', '#bfb8ae', '#857c74', '#e8e2d8'],
  ['bob', '#c9a05a', '#8a6a30', '#ecd08a'], ['bun', '#5a4a40', '#352a24', '#8a7466'], ['employeeShort', '#1a1210', '#0a0706', '#3a2a22'], ['bob', '#3a2218', '#1e110b', '#6a4030'],
];
const TOPS: Array<[string, string, string]> = [['#8a4f3f', '#5a2f24', '#b77a68'], ['#4a6a8a', '#2c4258', '#7896b4'], ['#6f7a4a', '#454d2c', '#99a470'], ['#a88a5a', '#73592f', '#cfb487'], ['#5a4a6e', '#382c48', '#82729a'], ['#c9c4b8', '#8f8a7e', '#ece8de'], ['#3a5a52', '#223a34', '#5f8a7e']];
export const crowdLook = (i: number): { L: Look7; O: Outfit7 } => {
  const h = HAIRS[i % HAIRS.length], t = TOPS[(i * 3 + 1) % TOPS.length];
  const L = look({ hair: h[0], hairBase: h[1], hairShade: h[2], hairLight: h[3], glasses: i % 5 === 2, mustache: i % 6 === 3 && h[0] !== 'bob' && h[0] !== 'bun' && h[0] !== 'mariaWavy' }, (i * 2 + 1) % 5);
  const O = out(t[0], t[1], t[2], '#e9e2d4', '#bdb3a2', ['#2f3550', '#4a3a30', '#3a3f46', '#5a4a3a'][i % 4], ['#1c2036', '#2a2019', '#22262c', '#352a20'][i % 4], ['#4d5579', '#6a5648', '#5a6068', '#7a6650'][i % 4]);
  return { L, O };
};
export const crowdPose = (i: number): Pose7 => {
  const v = i % 3;
  const base: Pose7 = {
    hipL: [-60, -58], hipR: [60, -58], kneeL: [-84, -262], kneeR: [38, -276], ankleL: [-108, -40], ankleR: [50, -40],
    shL: [-104, -410], shR: [100, -410], elL: [-152, -250], elR: [128, -244], wrL: [-48, -292], wrR: [6, -298],
    headAt: [-14, -684], headTilt: -4, hands: 'clasp',
  };
  if (v === 1) return { ...base, kneeL: [-130, -240], kneeR: [104, -232], ankleL: [-160, -38], ankleR: [140, -34], elL: [-188, -290], elR: [180, -280], wrL: [-140, -262], wrR: [124, -254], hands: 'kneeRest', headTilt: 4 };
  if (v === 2) return { ...base, kneeL: [-124, -296], kneeR: [116, -292], ankleL: [-128, -40], ankleR: [124, -40], elL: [-118, -336], elR: [112, -334], wrL: [-34, -262], wrR: [34, -264], hands: 'hang', headTilt: -9 };
  return base;
};
export const crowdExpr = (i: number): Expr => (['worried', 'downcast', 'listen', 'calmConcern', 'worried', 'downcast', 'neutral'] as Expr[])[i % 7];
