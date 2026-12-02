// SHADO CLIPS V13 — two-character acting helpers. Positions are WORLD coords (mid layer, bgDepth 1 when touching furniture).
// The rule: closeness is shown by where eyes go, which way bodies lean and whether a hand arrives — not by the camera.
import { P2 } from '../v7/GeometryV7';
import { lerp } from '../v9/KitV9';

/** Eye vector for a head at (ax, ay) looking at (bx, by), in Look units (|x| ≤ 14, |y| ≤ 14). avert 0 = eye contact … 1 = looking away. */
export const lookAt = (ax: number, ay: number, bx: number, by: number, avert = 0, away: P2 = [0, 14]): P2 => {
  const dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy) || 1;
  const v: P2 = [(dx / d) * 14, Math.max(-12, Math.min(12, (dy / d) * 14))];
  return [lerp(v[0], away[0], avert), lerp(v[1], away[1], avert)];
};
/** Eye contact that breaks: holds contact, then slides away and only returns in short glances (seeded). */
export const evasiveGaze = (f: number, seed: number, toward: P2, away: P2, avoid: number): P2 => {
  const glance = avoid > 0.5 && Math.floor((f + seed * 17) / 46) % 3 === 0 && (f + seed * 17) % 46 < 10 ? 1 : 0;
  const k = Math.max(0, Math.min(1, avoid - glance * 0.8));
  return [lerp(toward[0], away[0], k), lerp(toward[1], away[1], k)];
};
/** Convert a WORLD point into a person's body units (for hand IK targets). */
export const toBody = (px: number, py: number, x: number, y: number, s: number): P2 => [(px - x) / s, (py - y) / s];
/** Lean toward (+1) or away (−1) from a partner on the right (+) or left (−): returns seatPose.lean. */
export const leanTo = (partnerOnRight: boolean, amount: number) => (partnerOnRight ? 1 : -1) * amount;
