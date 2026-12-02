// SHADO CLIPS V11 — emotional acting helpers: seated poses built from intentions (lean, hands, breath, shrug), organic
// blinks/micro-movements with per-character rhythm, and "thought" rendering (translucent imagined figures, fading words).
import React from 'react';
import { HandPose, Pose7 } from '../v7/RigV7';
import { ik2 } from '../v7/RigV7Motion';

type P2 = [number, number];
/** Seated-on-a-chair pose from intentions. lean > 0 = toward screen right; fwd > 0 = toward the table (shoulders lower, head forward). */
export const seatPose = (o: { lean?: number; fwd?: number; wrL?: P2; wrR?: P2; headTilt?: number; shrug?: number; breath?: number; gestL?: HandPose; gestR?: HandPose; slump?: number }): Pose7 => {
  const lean = o.lean ?? 0, fwd = o.fwd ?? 0, sh = (o.shrug ?? 0) - (o.slump ?? 0) * 30, br = o.breath ?? 0;
  const shY = -594 + fwd * 40 - sh - br, cx = lean * 40 + fwd * 10;
  const shL: P2 = [cx - 104, shY + (o.slump ?? 0) * 10], shR: P2 = [cx + 100, shY + (o.slump ?? 0) * 10];
  const wrL: P2 = o.wrL ?? [-56, -392], wrR: P2 = o.wrR ?? [4, -396];
  return {
    hipL: [-62, -250], hipR: [62, -250], kneeL: [-72, -236], kneeR: [66, -236], ankleL: [-84, -40], ankleR: [76, -40],
    shL, shR, elL: ik2(shL, wrL, 165, 150, 1), elR: ik2(shR, wrR, 165, 150, -1), wrL, wrR,
    headAt: [cx - 12 + fwd * 16, shY - 274 + fwd * 18 + (o.slump ?? 0) * 20], headTilt: o.headTilt ?? -3, hands: 'free', gestL: o.gestL ?? 'relax', gestR: o.gestR ?? 'relax',
  };
};
/** Organic blink: irregular intervals per seed, occasional double blink, slower lids when sad. */
export const blinkOrganic = (f: number, seed: number, sad = 0): number => {
  const period = 70 + ((seed * 37) % 50), ph = (f + seed * 23) % period, dur = 5 + sad * 4;
  const b = ph < dur ? Math.sin((ph / dur) * Math.PI) : 0;
  const dbl = (Math.floor((f + seed * 23) / period) % 4 === 1) && ph > dur + 2 && ph < dur * 2 + 2 ? Math.sin(((ph - dur - 2) / dur) * Math.PI) : 0;
  return Math.max(b, dbl);
};
/** Breathing amplitude (shoulder rise), slower and deeper when anxious/sad. */
export const breathe = (f: number, seed: number, rate = 1, depth = 1) => Math.sin((f + seed * 11) * 0.09 * rate) * 5 * depth;
/** Saccadic gaze: holds a target, then jumps; amp in eye units. */
export const gaze = (f: number, seed: number, base: P2, amp = 4): P2 => {
  const k = Math.floor((f + seed * 13) / (24 + (seed % 3) * 10));
  return [base[0] + (((k * 7919 + seed) % 7) - 3) / 3 * amp, base[1] + (((k * 104729 + seed) % 5) - 2) / 2 * amp * 0.5];
};
/** Imagined presence: translucent, cool-tinted copy of a character (cheap flood filter + opacity, no blur). */
export const Ghost: React.FC<{ id: string; o?: number; c?: string; warm?: boolean; children: React.ReactNode }> = ({ id, o = 0.35, c = '#9ac0ff', warm, children }) => (
  <g opacity={o}>
    <defs><filter id={`${id}_g`} x="-10%" y="-10%" width="120%" height="120%"><feColorMatrix type="matrix" values={warm ? "0.55 0.3 0.1 0 0.12  0.35 0.4 0.1 0 0.06  0.15 0.2 0.25 0 0  0 0 0 1 0" : "0.25 0.25 0.25 0 0  0.3 0.3 0.3 0 0.08  0.4 0.4 0.4 0 0.25  0 0 0 1 0"} /></filter></defs>
    <g filter={`url(#${id}_g)`}>{children}</g>
    <g opacity={0.25} style={{ mixBlendMode: 'screen' }}><rect x={-2000} y={-2000} width={0} height={0} fill={c} /></g>
  </g>
);
/** A thought fragment: words that fade in, drift and dissolve (time-windowed). */
export const ThoughtWord: React.FC<{ text: string; x: number; y: number; f: number; t0: number; dur?: number; size?: number; c?: string }> = ({ text, x, y, f, t0, dur = 60, size = 40, c = '#cfe0ff' }) => {
  const t = (f - t0) / dur; if (t < 0 || t > 1) return null;
  const o = Math.sin(t * Math.PI) * 0.85;
  return <text x={x + t * 20} y={y - t * 30} fontSize={size} fontFamily="Georgia, serif" fontStyle="italic" fill={c} opacity={o} letterSpacing={1}>{text}</text>;
};
/** V12 secondary motion for hand targets: a slow, per-character drift (body units) so arms never freeze in place. Add to wr/hand targets. */
export const sway = (f: number, seed: number, amp = 8): P2 => [Math.sin(f * 0.043 + seed * 1.3) * amp + Math.sin(f * 0.11 + seed) * amp * 0.3, Math.sin(f * 0.037 + seed * 2.1) * amp * 0.7];
export const addP = (a: P2, b: P2): P2 => [a[0] + b[0], a[1] + b[1]];
/** V12 seat integration: SeatedPerson y so the hips rest ON a surface whose top is at seatTop (sink = cushion give, body units). */
export const seatY = (seatTop: number, s: number, sink = 12) => seatTop + (250 - sink) * s;
