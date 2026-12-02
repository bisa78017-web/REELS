// Ep12 kit: staging helpers for the one-room episode (reuses V11/V12 systems; nothing rebuilt).
import React from 'react';
import { INK7 } from '../../v7/GeometryV7';
import { Hand7 } from '../../v7/RigV7';
import { ELIAN } from '../../v12/CastV12';

export { at, Plaque, S8, Wash } from '../ep11_alerta/Kit11';
export { BedFront, Loop } from './ValidationEp12';
const EL = ELIAN;

/** Desk chair under a seated person facing RIGHT (toward the desk): seat top = 1560 − 238·s. */
export const DeskChair: React.FC<{ x: number; s: number }> = ({ x, s }) => {
  const top = 1560 - 238 * s;
  return <g><rect x={x - 100} y={top} width={190} height={22} rx={6} fill="#4a4a52" stroke={INK7} strokeWidth={4} /><rect x={x - 118} y={top - 250} width={26} height={270} rx={10} fill="#4a4a52" stroke={INK7} strokeWidth={4} />
    <path d={`M${x - 10},${top + 22} L${x - 10},1530 M${x - 90},1560 L${x + 70},1560`} stroke="#2a2a30" strokeWidth={12} strokeLinecap="round" /></g>;
};
/** Blanket wrapped around the shoulders of a seated person (drawn after the body). x/y = SeatedPerson origin, s = its scale. */
export const BlanketCape: React.FC<{ x: number; y: number; s: number; off?: number }> = ({ x, y, s, off = 0 }) => off >= 1 ? null : (
  <g transform={`translate(${x},${y + off * 260 * s}) scale(${s})`} opacity={1 - off * 0.3}>
    {/* two flaps hugging the shoulders, open in front (hands and chest visible), folds falling to the hips */}
    <path d="M-40,-650 C-110,-668 -170,-640 -186,-590 C-206,-500 -196,-380 -178,-262 C-150,-246 -112,-246 -92,-262 C-96,-380 -90,-500 -70,-560 C-60,-600 -48,-630 -40,-650 Z" fill="#6a7a9a" stroke={INK7} strokeWidth={6} strokeLinejoin="round" />
    <path d="M40,-650 C110,-668 170,-640 186,-590 C206,-500 196,-380 178,-262 C150,-246 112,-246 92,-262 C96,-380 90,-500 70,-560 C60,-600 48,-630 40,-650 Z" fill="#6a7a9a" stroke={INK7} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-70,-660 C-30,-676 30,-676 70,-660" stroke="#6a7a9a" strokeWidth={34} fill="none" strokeLinecap="round" /><path d="M-70,-668 C-30,-684 30,-684 70,-668" stroke="#e8e6ec" strokeWidth={10} fill="none" strokeLinecap="round" />
    {[-150, -118, 118, 150].map((k) => <path key={k} d={`M${k},-560 q${k > 0 ? 8 : -8},150 0,290`} stroke="#4a5a7a" strokeWidth={5} fill="none" opacity={0.55} />)}
  </g>
);
/** Phone screen content (inside PhoneHand, phone units: screen ≈ 70×136 centred at 0,−2). */
export const ChatScreen: React.FC<{ f: number; mode: 'read' | 'reply'; t0?: number }> = ({ f, mode, t0 = 0 }) => {
  const k = f - t0, typing = mode === 'read' ? (k > 30 && k < 70 ? 1 : 0) : 1, sent = mode === 'reply' && k > 46;
  const chars = mode === 'reply' ? Math.max(0, Math.min(26, Math.floor((k - 6) / 1.4))) : mode === 'read' && k > 30 && k < 70 ? Math.min(10, Math.floor((k - 30) / 3)) - (k > 56 ? Math.floor((k - 56) / 1.2) : 0) : 0;
  const closed = mode === 'read' && k > 78;
  if (closed) return <g><rect x={-35} y={-70} width={70} height={136} rx={6} fill="#2a3a5a" />{Array.from({ length: 8 }, (_, i) => <rect key={i} x={-28 + (i % 4) * 16} y={-56 + Math.floor(i / 4) * 18} width={11} height={11} rx={3} fill={['#e8a04a', '#5a9a6a', '#4a7ab0', '#c86a6a'][i % 4]} />)}</g>;
  return <g>
    <rect x={-35} y={-70} width={70} height={14} fill="#e8eef4" /><circle cx={-26} cy={-63} r={5} fill="#d8a878" /><text x={-18} y={-60} fontSize={7} fontFamily="Arial" fill="#2a2a2a" fontWeight={700}>Clara</text>
    <rect x={-31} y={-48} width={52} height={22} rx={6} fill="#ffffff" stroke="#c8d0d8" strokeWidth={0.8} /><text x={-28} y={-40} fontSize={5.6} fontFamily="Arial" fill="#2a2a2a">¿Te apetece un café</text><text x={-28} y={-32} fontSize={5.6} fontFamily="Arial" fill="#2a2a2a">esta semana? ☕</text>
    {sent ? <g><rect x={-12} y={-20} width={44} height={16} rx={6} fill="#9be08a" /><text x={-9} y={-10} fontSize={5.6} fontFamily="Arial" fill="#1a3a1a">¡Sí! ¿El sábado?</text><text x={22} y={-1} fontSize={5} fill="#4a8ab0">✓✓</text></g> : null}
    {typing && chars > 0 && !sent ? <g><rect x={-33} y={44} width={66} height={14} rx={6} fill="#ffffff" stroke="#c8d0d8" strokeWidth={0.8} /><text x={-30} y={53} fontSize={5.6} fontFamily="Arial" fill="#2a2a2a">{(mode === 'reply' ? '¡Sí! ¿El sábado?' : 'Hola, perdona').slice(0, chars)}</text></g> : null}
    <rect x={-35} y={60} width={70} height={6} fill="#c8d0d8" />
  </g>;
};
/** A to-do list on paper (big insert or on the desk). items written progressively (write 0..n), ticks 0..n. */
export const ListPaper: React.FC<{ items: string[]; write: number; ticks?: number; s?: number }> = ({ items, write, ticks = 0, s = 1 }) => (
  <g transform={`scale(${s})`}><rect x={-140} y={-170} width={280} height={340} fill="#fbf6d8" stroke={INK7} strokeWidth={3} transform="rotate(-3)" />
    {items.map((it, i) => { const vis = Math.max(0, Math.min(1, write - i)); return <g key={i} opacity={vis > 0 ? 1 : 0}><rect x={-118} y={-130 + i * 56} width={24} height={24} fill="none" stroke="#3a3a4a" strokeWidth={3} />
      {ticks > i ? <path d={`M-114,${-118 + i * 56} l7,9 l14,-18`} stroke="#3a8a4a" strokeWidth={5} fill="none" /> : null}
      <text x={-82} y={-110 + i * 56} fontSize={30} fontFamily="'Comic Sans MS', 'Segoe Print', cursive" fill="#2a3a5a" clipPath={undefined}>{it.slice(0, Math.ceil(it.length * vis))}</text></g>; })}
  </g>
);
/** The visible hand (for cenital/top views): sleeve + hand on the blanket. */
export const TopHand: React.FC<{ x: number; y: number; rot: number; s?: number; pose?: 'relax' | 'hold' | 'open' }> = ({ x, y, rot, s = 1, pose = 'relax' }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><path d="M0,0 L0,-170" stroke={INK7} strokeWidth={66} strokeLinecap="round" /><path d="M0,0 L0,-170" stroke={EL.O.top} strokeWidth={58} strokeLinecap="round" /><path d="M-24,-10 L24,-10" stroke={EL.O.topShade} strokeWidth={12} />
    <Hand7 x={0} y={10} rot={0} s={1} c={EL.L.skin} sh={EL.L.skinShade} lt={EL.L.skinLight} pose={pose} /></g>
);
/** Moving window-light patch on the bed seen from above (cenital timelapse). k: 0..1 across the day. */
export const TopLight: React.FC<{ k: number; o: number; c?: string }> = ({ k, o, c = '#fff0c8' }) => o > 0.01 ? (
  <g style={{ mixBlendMode: 'screen' }} opacity={o}>{[0, 1].map((i) => { const x = -300 + k * 1400 + i * 260; return <polygon key={i} points={`${x},-200 ${x + 200},-200 ${x + 520},2600 ${x + 320},2600`} fill={c} opacity={0.5} />; })}</g>) : null;
