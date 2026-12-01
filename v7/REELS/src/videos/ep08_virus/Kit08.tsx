// Ep08 shot kit: Shot wrapper with baked backgrounds in the BG depth plane, person helper, plaques, laptop/phone props.
import React from 'react';
import { CamKey } from '../../components/Camera2D';
import { INK7 } from '../../v7/GeometryV7';
import { Expr } from '../../v7/RigV7';
import { blinkAt, Stand7, StandingPerson, talkAt } from '../../v7/RigV7Motion';
import { Person } from '../../v9/KitV9';
import { Static } from '../../v9/StaticV9';
import { Shot } from '../ep06_banco_rio/ShotKit';

export { Plaque } from '../ep07_tham_luang/Kit07';
export { sec, Trans, TransIn } from '../ep06_banco_rio/ShotKit';

/** Shot with a baked static background (optionally rack-focused) + live mid/fore layers. */
export const S8: React.FC<{ p: string; keys: CamKey[]; bg?: string; focus?: number; bgExtra?: React.ReactNode; mg?: React.ReactNode; fg?: React.ReactNode; overlay?: React.ReactNode; vignette?: number; tint?: string; bgDepth?: number; fgDepth?: number; drift?: number }> =
  ({ p, keys, bg, focus = 1, bgExtra, mg, fg, overlay, vignette = 0.22, tint, bgDepth = 0.88, fgDepth = 1.3, drift = 0.15 }) => (
    <Shot p={p} keys={keys} vignette={vignette} tint={tint} drift={drift} bgDepth={bgDepth} fgDepth={fgDepth}
      bg={bg || bgExtra ? <g>{bg ? <Static k={bg} focus={focus} /> : null}{bgExtra}</g> : undefined} mg={mg ?? <g />} fg={fg} overlay={overlay} />
  );

/** Person helper: StandingPerson with sane defaults (blink, seed, light). */
export const Who: React.FC<{ id: string; who: Person; x: number; y: number; s: number; f: number; st?: Stand7; expr?: Expr; look?: [number, number]; flip?: boolean; light?: [number, number]; talk?: boolean; seed?: number; hold?: React.ReactNode; holdL?: React.ReactNode }> =
  ({ id, who, x, y, s, f, st, expr = 'neutral', look, flip, light = [-0.6, -0.8], talk, seed = 1, hold, holdL }) => (
    <StandingPerson id={id} x={x} y={y} s={s} L={who.L} O={who.O} st={st} expr={expr} look={look} headFlip={flip} light={light} blink={blinkAt(f, seed)} talk={talk ? talkAt(f, seed, true) : 0} f={f} seed={seed} hold={hold} holdL={holdL} />
  );

export const Phone: React.FC<{ f: number; s?: number; on?: boolean }> = ({ f, s = 1, on = true }) => (
  <g transform={`scale(${s}) rotate(-8) translate(-50,-150)`}>
    <rect x={0} y={0} width={100} height={190} rx={14} fill="#16181c" stroke={INK7} strokeWidth={5} />
    <rect x={7} y={12} width={86} height={166} rx={6} fill={on ? '#dff2e8' : '#1c2028'} />
    {on ? [0, 1, 2, 3].map((i) => <rect key={i} x={i % 2 ? 30 : 14} y={26 + i * 34} width={Math.min(56, Math.max(0, (f - i * 14) * 2))} height={22} rx={8} fill={i % 2 ? '#9be08a' : '#ffffff'} stroke="#7aa08a" strokeWidth={1.5} />) : null}
  </g>
);
export const Suitcase: React.FC<{ c?: string }> = ({ c = '#2a5aa8' }) => (
  <g><path d="M0,0 L0,40" stroke="#3a3c44" strokeWidth={8} /><rect x={-50} y={40} width={100} height={150} rx={14} fill={c} stroke={INK7} strokeWidth={4} /><path d="M-30,50 L-30,180 M30,50 L30,180" stroke="#000" strokeOpacity={0.2} strokeWidth={6} /><circle cx={-34} cy={196} r={8} fill="#1c1c20" /><circle cx={34} cy={196} r={8} fill="#1c1c20" /></g>
);
export const Bag: React.FC<{ c?: string }> = ({ c = '#e8e4da' }) => (
  <g><path d="M-20,0 C-20,-20 20,-20 20,0" stroke={INK7} strokeWidth={4} fill="none" /><path d="M-36,0 L36,0 L44,90 L-44,90 Z" fill={c} stroke={INK7} strokeWidth={4} /></g>
);
/** Pseudo-HUD counter for figures stated in the narration only. */
export const Big: React.FC<{ text: string; sub?: string; o?: number; y?: number }> = ({ text, sub, o = 1, y = 1380 }) => (
  <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, opacity: o }}>
    <text x={540} y={y} fontSize={150} fontFamily="Georgia, serif" fontWeight="bold" fill="#ffffff" textAnchor="middle" stroke="#0a0a0e" strokeWidth={10} paintOrder="stroke">{text}</text>
    {sub ? <text x={540} y={y + 70} fontSize={44} fontFamily="Georgia, serif" fill="#f2d25a" textAnchor="middle" stroke="#0a0a0e" strokeWidth={6} paintOrder="stroke">{sub}</text> : null}
  </svg>
);
