// Ep11 kit: props and staging helpers shared by Scenes11A/B (reuses ValidationV12 props; nothing rebuilt).
// Physical integration rule (V12): when a character touches baked furniture, the shot uses bgDepth={1} so the baked set and the
// mid layer share coordinates exactly; depth comes from the foreground layer instead.
import React from 'react';
import { INK7, P2 } from '../../v7/GeometryV7';
import { Look7 } from '../../v7/RigV7';
import { Role } from '../../v11/CastV11';

export { Bear, floorPose, Mug, TableFG, ToyCar } from './ValidationV12';
export { Plaque, S8 } from '../ep08_virus/Kit08';
export { RimSil } from '../ep09_bukele/Kit09';

/** Local frame for a narration time t (s) in a shot starting at t0 (fade-in of 6 frames). */
export const at = (t0: number) => (t: number) => (t - t0) * 30 + (t0 > 0 ? 6 : 0);

/** Armchair for the mid layer (therapy room, any set without one): seat top at y - 200 (s = 1). */
export const Armchair: React.FC<{ x: number; y: number; s?: number; c?: string; sh?: string; flip?: boolean; part?: 'back' | 'front' }> = ({ x, y, s = 1, c = '#8a9a7a', sh = '#6a7a5c', flip, part = 'back' }) => (
  <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
    {part === 'back' ? <g><path d="M-230,-120 C-240,-440 -200,-480 0,-480 C200,-480 240,-440 230,-120 Z" fill={c} stroke={INK7} strokeWidth={6} /><path d="M-170,-430 C-60,-450 60,-450 170,-430" stroke="#fff" strokeOpacity={0.15} strokeWidth={10} fill="none" />
      <rect x={-190} y={-200} width={380} height={110} rx={30} fill={sh} stroke={INK7} strokeWidth={5} /><path d="M-200,-90 L-180,0 M200,-90 L180,0" stroke="#3a2a1a" strokeWidth={14} /></g>
      : <g><rect x={-270} y={-270} width={90} height={250} rx={36} fill={c} stroke={INK7} strokeWidth={5} /><rect x={180} y={-270} width={90} height={250} rx={36} fill={c} stroke={INK7} strokeWidth={5} /></g>}
  </g>
);
/** The child's bed in the mid layer (frame + quilt over the legs). quiltY lifts the quilt edge (pulled up to the chin). */
export const KidQuilt: React.FC<{ quiltY?: number; x0?: number; x1?: number }> = ({ quiltY = 0, x0 = -420, x1 = 640 }) => (
  <g>
    <rect x={x0} y={1560} width={x1 - x0} height={140} fill="#6a4a32" stroke={INK7} strokeWidth={5} />
    <path d={`M${x0},${1470 - quiltY} C${x0 + 220},${1440 - quiltY} ${x0 + 480},${1470 - quiltY * 0.9} ${x0 + 620},${1450 - quiltY * 0.7} C${x0 + 720},${1440 - quiltY * 0.4} ${x0 + 840},${1470} ${x0 + 940},${1468} C${x1 - 60},1468 ${x1 - 20},1490 ${x1},1520 L${x1},1580 L${x0},1580 Z`} fill="#4a5a8a" stroke={INK7} strokeWidth={5} />
    {Array.from({ length: 10 }, (_, i) => <path key={i} transform={`translate(${x0 + 60 + i * 100},${1510 + (i % 2) * 30 - (i < 6 ? quiltY * 0.6 : 0)}) scale(0.9)`} d="M0,-14 L4,-4 L14,-4 L6,3 L9,14 L0,7 L-9,14 L-6,3 L-14,-4 L-4,-4 Z" fill="#e8d890" opacity={0.85} />)}
  </g>
);
/** Warm light falling through a doorway onto a face/body: additive stripe in the mid layer (screen blend, no filters). */
export const LightStripe: React.FC<{ pts: string; o?: number; c?: string }> = ({ pts, o = 0.3, c = '#ffcf8a' }) => <polygon points={pts} fill={c} opacity={o} style={{ mixBlendMode: 'screen' }} />;
/** Emotional "ripple" from a source (phone notification, a person): concentric rings that expand and fade. */
export const Ripple: React.FC<{ x: number; y: number; f: number; t0: number; c: string; r?: number; dur?: number; w?: number }> = ({ x, y, f, t0, c, r = 160, dur = 40, w = 4 }) => {
  const t = (f - t0) / dur; if (t < 0 || t > 1.6) return null;
  return <g>{[0, 0.3, 0.6].map((d, i) => { const k = t - d; if (k < 0 || k > 1) return null; return <circle key={i} cx={x} cy={y} r={20 + k * r} fill="none" stroke={c} strokeWidth={w * (1 - k)} opacity={(1 - k) * 0.7} />; })}</g>;
};
/** A colour wash that grades the whole frame (mood shift inside a shot) — multiply rect, cheap. */
export const Wash: React.FC<{ c: string; o: number }> = ({ c, o }) => o > 0.002 ? <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}><rect width={1080} height={1920} fill={c} opacity={o} style={{ mixBlendMode: 'multiply' }} /></svg> : null;
/** Smartphone held in a hand (screen glow optional). */
export const Phone11: React.FC<{ glow?: number; rot?: number; s?: number }> = ({ glow = 0.8, rot = -10, s = 1 }) => (
  <g transform={`rotate(${rot}) scale(${s})`}><rect x={-38} y={-70} width={76} height={140} rx={11} fill="#16181c" stroke={INK7} strokeWidth={4} /><rect x={-32} y={-60} width={64} height={120} rx={5} fill="#cfe4f4" opacity={0.4 + glow * 0.6} />{glow > 0 ? <ellipse cx={0} cy={-150} rx={150} ry={110} fill="#cfe4f4" opacity={0.1 * glow} /> : null}</g>
);
/** Drawing on paper (the child's gift). */
export const Drawing: React.FC<{ rot?: number }> = ({ rot = 0 }) => (
  <g transform={`rotate(${rot})`}><rect x={-60} y={-44} width={120} height={88} fill="#fbf8f0" stroke={INK7} strokeWidth={3} /><path d="M-40,24 L-40,-4 L-14,-24 L12,-4 L12,24 Z" fill="none" stroke="#d8584a" strokeWidth={4} /><circle cx={36} cy={-20} r={11} fill="#f2c020" /><path d="M-50,30 L50,30" stroke="#5a9a4a" strokeWidth={5} /></g>
);
/** Plate of food. */
export const Plate: React.FC = () => (
  <g><ellipse cx={0} cy={0} rx={90} ry={20} fill="#f4f0e8" stroke={INK7} strokeWidth={3} /><ellipse cx={-10} cy={-8} rx={44} ry={12} fill="#d89a4a" /><circle cx={30} cy={-10} r={10} fill="#5a9a4a" /><circle cx={-36} cy={-12} r={8} fill="#c84a3a" /></g>
);
/** Laptop open on a lap/table. */
export const Laptop: React.FC<{ glow?: number }> = ({ glow = 1 }) => (
  <g><path d="M-90,0 L90,0 L100,12 L-100,12 Z" fill="#8a8e96" stroke={INK7} strokeWidth={3} /><path d="M-80,0 L-70,-110 L70,-110 L80,0 Z" fill="#2a2c32" stroke={INK7} strokeWidth={3} /><path d="M-70,-8 L-62,-100 L62,-100 L70,-8 Z" fill="#dfe8f2" opacity={0.6 + glow * 0.4} /><ellipse cx={0} cy={-60} rx={160} ry={120} fill="#cfe4f4" opacity={0.08 * glow} /></g>
);
/** Notebook (therapist). */
export const Notebook: React.FC = () => (
  <g transform="rotate(-8)"><rect x={-50} y={-66} width={100} height={132} rx={4} fill="#5a6a7a" stroke={INK7} strokeWidth={3} /><rect x={-44} y={-60} width={88} height={120} fill="#f4f0e4" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-34,${-40 + i * 20} L34,${-40 + i * 20}`} stroke="#a8b0c0" strokeWidth={2} />)}</g>
);
export const offset = (p: P2, d: P2): P2 => [p[0] + d[0], p[1] + d[1]];

/** Supporting roles for the adult world (colleagues, therapist). */
const base = { hairShade: '#0a0707', hairLight: '#5a4636', iris: '#3a2416' };
export const MARCO: Role = { L: { skin: '#e8c0a0', skinShade: '#b88a74', skinDeep: '#8a5a50', skinLight: '#fbe0c8', blush: '#e09080', lip: '#b06a60', ...base, hair: 'buzz', hairBase: '#5a4a3a', beard: '#5a4a3a', headK: 0.92 } as Look7, O: { top: '#3a4a6a', topShade: '#24304a', topLight: '#5a6a8a', inner: '#e8e4da', innerShade: '#b8b4aa', bottom: '#2a2c34', bottomShade: '#16171c', bottomLight: '#4a4c56', shoe: '#2a1c14', shoeShade: '#140c08', tie: '#8a3a3a' }, body: { w: 1.12, h: 1.04 } };
export const INES: Role = { L: { skin: '#f0d0b4', skinShade: '#c49a84', skinDeep: '#9a6a5e', skinLight: '#fff0e0', blush: '#e8a090', lip: '#c07070', ...base, hair: 'bun', hairBase: '#8a7a70', hairLight: '#b8aaa0', glasses: true, headK: 0.92 } as Look7, O: { top: '#7a9a7a', topShade: '#5a7a5a', topLight: '#9aba98', inner: '#efe6d6', innerShade: '#c4b8a4', bottom: '#4a4a52', bottomShade: '#2c2c32', bottomLight: '#6a6a74', shoe: '#5a3a2a', shoeShade: '#3a2418' }, body: { w: 0.98, h: 0.98 } };
