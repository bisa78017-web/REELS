import React from 'react';
import { interpolate, Easing, useCurrentFrame } from 'remotion';

export interface CamKey {
  f: number;
  x: number;     // world X that sits at screen center (540)
  y: number;     // world Y that sits at screen center (960)
  zoom: number;  // 1 = 1:1
  rot?: number;  // degrees
}

export interface ImpactKick {
  f: number;
  amp: number;   // px
  dur?: number;  // frames
}

export const Camera2D: React.FC<{
  keys: CamKey[];
  kicks?: ImpactKick[];
  vignette?: number;
  tint?: string;
  children: React.ReactNode;
}> = ({ keys, kicks = [], vignette = 0.24, tint, children }) => {
  const frame = useCurrentFrame();

  const sorted = keys.length === 1 ? [keys[0], { ...keys[0], f: keys[0].f + 1 }] : keys;
  const fs = sorted.map((k) => k.f);
  const xs = sorted.map((k) => k.x);
  const ys = sorted.map((k) => k.y);
  const zs = sorted.map((k) => k.zoom);
  const rs = sorted.map((k) => k.rot ?? 0);

  const opts = {
    extrapolateLeft: 'clamp' as const,
    extrapolateRight: 'clamp' as const,
    easing: Easing.inOut(Easing.cubic),
  };

  let cx = interpolate(frame, fs, xs, opts);
  let cy = interpolate(frame, fs, ys, opts);
  const zoom = interpolate(frame, fs, zs, opts);
  const rot = interpolate(frame, fs, rs, opts);

  // Subtle impact shake only on deliberate story beats (e.g., briefcase slam!)
  for (const k of kicks) {
    const dt = frame - k.f;
    const dur = k.dur ?? 12;
    if (dt >= 0 && dt < dur) {
      const decay = 1 - dt / dur;
      cx += Math.sin(dt * 2.7) * k.amp * decay;
      cy += Math.cos(dt * 3.5) * k.amp * 0.7 * decay;
    }
  }

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        backgroundColor: '#1a1816',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          transformOrigin: '0 0',
          transform: `translate(540px, 960px) scale(${zoom}) rotate(${rot}deg) translate(${-cx}px, ${-cy}px)`,
          willChange: 'transform',
        }}
      >
        {children}
      </div>

      {tint && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: tint,
            pointerEvents: 'none',
          }}
        />
      )}

      {vignette > 0 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 56%, rgba(18,14,10,${vignette}) 100%)`,
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  );
};
