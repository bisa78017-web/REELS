// Ep07 shot kit: V8 Shot wrapper (NatureDefs always present), props and helpers shared by all scenes.
import React from 'react';
import { CamKey } from '../../components/Camera2D';
import { DocPlaqueSVG } from '../../v4/DocumentarySubtitles';
import { INK7 } from '../../v7/GeometryV7';
import { NatureDefs, Pt } from '../../v8/NatureV8';
import { Shot } from '../ep06_banco_rio/ShotKit';

export { sec, ramp, smooth, Dust } from '../ep06_banco_rio/ShotKit';

export const V8: React.FC<{
  p: string; f: number; keys: CamKey[]; bg?: React.ReactNode; bgDepth?: number; mg: React.ReactNode; fg?: React.ReactNode; fgDepth?: number; overlay?: React.ReactNode;
  vignette?: number; tint?: string; drift?: number;
}> = ({ p, f, keys, bg, bgDepth = 0.5, mg, fg, fgDepth, overlay, vignette = 0.14, tint, drift = 0.15 }) => (
  <Shot p={p} keys={keys} vignette={vignette} tint={tint} drift={drift} defs={<NatureDefs p={p} f={f} />} bg={bg} bgDepth={bgDepth} mg={mg} fg={fg} fgDepth={fgDepth} overlay={overlay} />
);

export const Plaque: React.FC<{ title: string; subtitle?: string; at?: number; y?: number }> = ({ title, subtitle, at = 10, y }) => (
  <svg width={1080} height={1920} style={{ position: 'absolute' }}><DocPlaqueSVG title={title} subtitle={subtitle} startFrame={at} y={y} /></svg>
);

/** Flashlight held in a hand (body units). Pointing angle in degrees. */
export const Torch: React.FC<{ a?: number; on?: boolean }> = ({ a = 0, on = true }) => (
  <g transform={`rotate(${a})`}>
    <rect x={-10} y={-22} width={110} height={44} rx={12} fill="#2a2c30" stroke={INK7} strokeWidth={6} />
    <rect x={92} y={-30} width={36} height={60} rx={8} fill="#3a3d44" stroke={INK7} strokeWidth={6} />
    <ellipse cx={128} cy={0} rx={8} ry={24} fill={on ? '#fff6d0' : '#8a8a80'} />
  </g>
);
/** World position of a StandingPerson hand target (body units → world). */
export const handW = (x: number, y: number, s: number, h: Pt): Pt => [x + h[0] * s, y + h[1] * s];

/** Folded stretcher / closed equipment case (no procedure shown). */
export const Case: React.FC<{ x: number; y: number; w?: number; c?: string }> = ({ x, y, w = 160, c = '#c8402f' }) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-w / 2} y={-w * 0.55} width={w} height={w * 0.55} rx={14} fill={c} stroke={INK7} strokeWidth={5} />
    <rect x={-w / 2} y={-w * 0.55} width={w} height={w * 0.12} rx={8} fill="#000" opacity={0.18} />
    <rect x={-w * 0.15} y={-w * 0.66} width={w * 0.3} height={w * 0.12} rx={6} fill="none" stroke={INK7} strokeWidth={5} />
    <path d={`M${-w * 0.08},${-w * 0.3} h${w * 0.16} M0,${-w * 0.38} v${w * 0.16}`} stroke="#fff" strokeWidth={8} />
  </g>
);

/** Clean fade-to-black curtain inside a shot (for "light out" moments). */
export const Dark: React.FC<{ o: number; c?: string }> = ({ o, c = '#020304' }) => <rect x={-3000} y={-3000} width={8000} height={9000} fill={c} opacity={o} />;
