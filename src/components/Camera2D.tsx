import React, { createContext, useContext } from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface CamKey {
  f: number;
  x: number;     // world X at screen center (540)
  y: number;     // world Y at screen center (960)
  zoom: number;  // 1.0 = base, 1.45-2.1 = dramatic close-up!
  rot?: number;  // degrees
}

export interface ImpactKick {
  f: number;
  amp: number;   // px
  dur?: number;  // frames
}

export interface ZoomPunch {
  f: number;
  deltaZoom: number; // e.g. +0.18 elastic pop on key narrative beat!
  dur?: number;
}

interface CamState {
  cx: number;
  cy: number;
  zoom: number;
  rot: number;
}

const CamContext = createContext<CamState>({ cx: 540, cy: 960, zoom: 1, rot: 0 });

/**
 * ParallaxLayer: place inside <Camera2D> to give true 2.5D depth!
 * depth = 0.25 (far sky/horizon), 0.65 (midground buildings/trees), 1.0 (hero characters), 1.35 (foreground silhouettes/props)
 */
export const ParallaxLayer: React.FC<{
  depth?: number;
  originX?: number;
  originY?: number;
  children: React.ReactNode;
}> = ({ depth = 1.0, originX = 540, originY = 960, children }) => {
  const { cx, cy } = useContext(CamContext);
  const dx = (cx - originX) * (1 - depth);
  const dy = (cy - originY) * (1 - depth);
  return <g transform={`translate(${dx}, ${dy})`}>{children}</g>;
};

/**
 * Camera2D v2 — LIVING CAMERA ENGINE (ZERO frozen frames!)
 * Features:
 *  - Smooth cubic-eased keyframes for aggressive zooms (1.0x -> 2.1x) & fast pans
 *  - Continuous organic living drift (subtle handheld/cinema breathing so NO frame ever feels static)
 *  - Elastic spring ZoomPunch on key words / emotional reveals
 *  - ImpactKick shake on physical slams / impacts
 *  - Context broadcast for true multi-layer 2.5D <ParallaxLayer>
 */
export const Camera2D: React.FC<{
  keys: CamKey[];
  kicks?: ImpactKick[];
  punches?: ZoomPunch[];
  livingDrift?: number; // default 1.0 (set 0 to disable)
  vignette?: number;
  tint?: string;
  children: React.ReactNode;
}> = ({ keys, kicks = [], punches = [], livingDrift = 1.0, vignette = 0.24, tint, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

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
  let zoom = interpolate(frame, fs, zs, opts);
  let rot = interpolate(frame, fs, rs, opts);

  // 1) Continuous living cinema breathing (ZERO static/frozen shots ever!)
  if (livingDrift > 0) {
    cx += Math.sin(frame * 0.045) * 9 * livingDrift;
    cy += Math.cos(frame * 0.038) * 6 * livingDrift;
    zoom += Math.sin(frame * 0.032) * 0.018 * livingDrift;
    rot += Math.sin(frame * 0.029) * 0.45 * livingDrift;
  }

  // 2) Elastic spring ZoomPunch on story revelations / dramatic beats
  for (const p of punches) {
    const dt = frame - p.f;
    const dur = p.dur ?? 26;
    if (dt >= 0 && dt <= dur) {
      const s = spring({ frame: dt, fps, config: { damping: 11, stiffness: 210, mass: 0.55 } });
      const fade = dt > dur * 0.6 ? interpolate(dt, [dur * 0.6, dur], [1, 0], { extrapolateRight: 'clamp' }) : 1;
      zoom += p.deltaZoom * s * fade;
    }
  }

  // 3) ImpactKick camera shake on physical slams
  for (const k of kicks) {
    const dt = frame - k.f;
    const dur = k.dur ?? 12;
    if (dt >= 0 && dt < dur) {
      const decay = 1 - dt / dur;
      cx += Math.sin(dt * 2.8) * k.amp * decay;
      cy += Math.cos(dt * 3.6) * k.amp * 0.72 * decay;
    }
  }

  return (
    <CamContext.Provider value={{ cx, cy, zoom, rot }}>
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
              background: `radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 54%, rgba(18,14,10,${vignette}) 100%)`,
              pointerEvents: 'none',
            }}
          />
        )}
      </div>
    </CamContext.Provider>
  );
};
