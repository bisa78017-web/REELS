// SHADO CLIPS V12 — bodies in bed. A lying figure is the standing rig rotated about the hip (head toward the pillow), with the
// head counter-rotated so the face stays readable on the pillow; a blanket drawn OVER the body follows its silhouette (shoulder,
// hip and knee bumps), and the visible hand (phone) is drawn on top of the blanket with Hand7. Nothing floats: the hip line sits
// on the mattress top, the head on the pillow.
import React from 'react';
import { INK7, P2 } from '../v7/GeometryV7';
import { Expr, Hand7, HandPose, Look7, Outfit7 } from '../v7/RigV7';
import { Stand7, StandingPerson } from '../v7/RigV7Motion';

/** Lying on the back/side, head to the LEFT. (hx, hy) = hip on the mattress line; headTilt counter-rotates the face (deg). */
export const LyingPerson: React.FC<{ id: string; hx: number; hy: number; s: number; L: Look7; O: Outfit7; body?: Stand7['body']; expr: Expr; look?: P2; blink?: number; headTilt?: number; light?: P2; st?: Stand7; f?: number; seed?: number; roll?: number }> =
  ({ id, hx, hy, s, L, O, body, expr, look, blink = 0, headTilt = 70, light = [0.4, -0.8], st = {}, f = 0, seed = 1, roll = 0 }) => {
    const BH = body?.h ?? 1;
    return <g transform={`rotate(${-90 + roll},${hx},${hy})`}>
      <StandingPerson id={id} x={hx} y={hy + 392 * BH * s} s={s} L={L} O={O} expr={expr} look={look} blink={blink} light={light} headFlip
        st={{ body, handL: [-110, -420], handR: [110, -420], gestL: 'relax', gestR: 'relax', ...st, headTilt: headTilt + (st.headTilt ?? 0) }} f={f} seed={seed} />
    </g>;
  };
/** Blanket over a lying body (head left): from the shoulders (x0) to past the feet (x1); top follows chest/hip/knee bumps.
 * breath (body units) lifts the chest bump; pull lifts the edge to the chin. */
export const Blanket: React.FC<{ x0: number; x1: number; top: number; s: number; c?: string; sh?: string; breath?: number; knees?: number; pattern?: boolean; drop?: number }> =
  ({ x0, x1, top, s, c = '#6a7a9a', sh = '#4a5a7a', breath = 0, knees = 0, pattern = true, drop = 230 }) => {
    // top = height of the blanket surface over the body (≈ body top); drop = how far it hangs down over the mattress side
    const L = x1 - x0, ch = 40 * s + breath, kn = (20 + knees * 120) * s;
    const d = `M${x0 - 20},${top + 60} C${x0 - 6},${top - ch} ${x0 + L * 0.2},${top - ch - 8} ${x0 + L * 0.34},${top - ch * 0.6} C${x0 + L * 0.46},${top - ch * 0.2} ${x0 + L * 0.56},${top - kn} ${x0 + L * 0.66},${top - kn} C${x0 + L * 0.78},${top - kn} ${x0 + L * 0.86},${top + 10 * s} ${x1},${top + 20 * s} C${x1 + 30},${top + 60} ${x1 + 30},${top + drop - 40} ${x1 + 20},${top + drop} C${x0 + L * 0.6},${top + drop + 16} ${x0 + L * 0.3},${top + drop - 10} ${x0 - 30},${top + drop} Z`;
    return <g>
      <path d={d} fill={c} stroke={INK7} strokeWidth={5} strokeLinejoin="round" />
      {pattern ? Array.from({ length: Math.floor(L / 70) }, (_, i) => <path key={i} d={`M${x0 + 30 + i * 70},${top + 20} q14,${drop * 0.4} 0,${drop * 0.8}`} stroke={sh} strokeWidth={5} fill="none" opacity={0.5} />) : null}
      <path d={`M${x0 - 20},${top + 60} C${x0 - 6},${top - ch} ${x0 + L * 0.2},${top - ch - 8} ${x0 + L * 0.34},${top - ch * 0.6}`} stroke="#ffffff" strokeOpacity={0.18} strokeWidth={8} fill="none" />
      <path d={`M${x0 - 24},${top + 54} C${x0 - 16},${top - ch + 6} ${x0 + 4},${top - ch - 8} ${x0 + 40},${top - ch - 6}`} stroke="#e8e6ec" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7} />
    </g>;
  };
/** A hand + phone on top of the blanket (the arm is under it): the phone screen lights the face. */
export const PhoneHand: React.FC<{ x: number; y: number; s: number; L: Look7; O: Outfit7; rot?: number; glow?: number; pose?: HandPose; screen?: string; children?: React.ReactNode; sleeve?: boolean }> = ({ x, y, s, L, O, rot = 0, glow = 1, pose = 'hold', screen = '#cfe4f4', children, sleeve = true }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    {sleeve ? <><path d="M40,70 C70,110 130,140 210,160" stroke={INK7} strokeWidth={66} strokeLinecap="round" fill="none" /><path d="M40,70 C70,110 130,140 210,160" stroke={O.top} strokeWidth={58} strokeLinecap="round" fill="none" />
    <path d="M60,100 C90,130 140,150 210,166" stroke={O.topShade} strokeWidth={18} strokeLinecap="round" fill="none" opacity={0.6} /><path d="M26,52 L52,84" stroke={O.topShade} strokeWidth={12} strokeLinecap="round" /></> : null}
    <g transform="rotate(-8)"><rect x={-42} y={-80} width={84} height={156} rx={12} fill="#16181c" stroke={INK7} strokeWidth={4} /><rect x={-35} y={-70} width={70} height={136} rx={6} fill={screen} opacity={0.35 + glow * 0.65} />{children}</g>
    <Hand7 x={18} y={40} rot={-20} s={1} c={L.skin} sh={L.skinShade} lt={L.skinLight} pose={pose} />
  </g>
);
