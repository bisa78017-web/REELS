// Ep06 shot kit: one wrapper per shot on top of DepthStageV6 (Camera2D + 3 depth planes) + V7 defs.
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { CamKey, ImpactKick, ZoomPunch } from '../../components/Camera2D';
import { DepthBG, DepthFG, DepthMG, DepthStageV6 } from '../../v6/DepthStageV6';
import { DefsV7, MatteGrain } from '../../v7/GeometryV7';

export const FPS = 30;
export const sec = (s: number) => Math.round(s * FPS);

export const Shot: React.FC<{
  p: string; keys: CamKey[]; kicks?: ImpactKick[]; punches?: ZoomPunch[]; vignette?: number; tint?: string; drift?: number;
  defs?: React.ReactNode; bg?: React.ReactNode; bgDepth?: number; mg: React.ReactNode; fg?: React.ReactNode; fgDepth?: number; overlay?: React.ReactNode;
}> = ({ p, keys, kicks, punches, vignette = 0.3, tint, drift = 0.3, defs, bg, bgDepth = 0.4, mg, fg, fgDepth = 1.58, overlay }) => (
  <AbsoluteFill>
    <DepthStageV6 idPrefix={p} keys={keys} kicks={kicks} punches={punches} livingDrift={drift} vignette={vignette * 0.6} tint={tint}>
      <DefsV7 p={p} />
      {defs}
      {bg ? <DepthBG depth={bgDepth}>{bg}</DepthBG> : null}
      <DepthMG>{mg}</DepthMG>
      {fg ? <DepthFG depth={fgDepth}>{fg}</DepthFG> : null}
      <MatteGrain p={p} o={0.045} />
    </DepthStageV6>
    {overlay}
  </AbsoluteFill>
);

/** Transition-in wrapper for a sequence: crossfade / dip / flash / whip. */
export type Trans = 'cut' | 'fade' | 'dip' | 'flash' | 'whip';
export const TransIn: React.FC<{ kind: Trans; len?: number; children: React.ReactNode }> = ({ kind, len = 8, children }) => {
  const f = useCurrentFrame();
  if (kind === 'cut') return <AbsoluteFill>{children}</AbsoluteFill>;
  const t = interpolate(f, [0, len], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  if (kind === 'fade') return <AbsoluteFill style={{ opacity: t }}>{children}</AbsoluteFill>;
  if (kind === 'whip') {
    const x = (1 - t) * 240, blur = (1 - t) * 26;
    return <AbsoluteFill style={{ opacity: Math.min(1, t * 2.5), transform: `translateX(${x}px)`, filter: blur > 0.5 ? `blur(${blur}px)` : undefined }}>{children}</AbsoluteFill>;
  }
  if (kind === 'dip') return <AbsoluteFill>{children}<AbsoluteFill style={{ backgroundColor: '#07060a', opacity: 1 - t }} /></AbsoluteFill>;
  return <AbsoluteFill>{children}<AbsoluteFill style={{ backgroundColor: '#fff8ea', opacity: (1 - t) * 0.95 }} /></AbsoluteFill>;
};

export const ramp = (f: number, a: number, b: number) => Math.max(0, Math.min(1, (f - a) / Math.max(1, b - a)));
export const smooth = (f: number, a: number, b: number) => { const t = ramp(f, a, b); return t * t * (3 - 2 * t); };

/** Dust motes drifting through a light volume. */
export const Dust: React.FC<{ f: number; x: number; y: number; w: number; h: number; n?: number; c?: string; seed?: number }> = ({ f, x, y, w, h, n = 30, c = '#fff1d6', seed = 1 }) => (
  <g>
    {Array.from({ length: Math.round(n * 0.45) }, (_, i) => {
      const r1 = Math.abs(Math.sin(i * 12.9898 + seed) * 43758.5) % 1, r2 = Math.abs(Math.sin(i * 78.233 + seed) * 43758.5) % 1;
      const px = x + ((r1 * w + f * (0.4 + r2 * 0.6)) % w), py = y + ((r2 * h - f * 0.25 * (0.5 + r1)) % h + h) % h;
      return <circle key={i} cx={px} cy={py} r={1.5 + r1 * 2.2} fill={c} opacity={0.25 + 0.4 * Math.abs(Math.sin(f * 0.05 + i))} />;
    })}
  </g>
);
