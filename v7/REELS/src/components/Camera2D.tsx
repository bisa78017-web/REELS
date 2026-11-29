import React, { createContext, useContext } from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export type CamEase = 'inOutCubic' | 'outCubic' | 'inOutQuad' | 'outQuad' | 'linear';

export interface CamKey {
  f: number;
  x: number;     // world X at screen center (540)
  y: number;     // world Y at screen center (960)
  zoom: number;  // 1.0 = base, 1.45-2.1 = dramatic close-up!
  rot?: number;  // degrees
  ease?: CamEase; // easing applied when arriving at this keyframe from the previous one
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

const EASE_MAP: Record<CamEase, (t: number) => number> = {
  inOutCubic: Easing.inOut(Easing.cubic),
  outCubic: Easing.out(Easing.cubic),
  inOutQuad: Easing.inOut(Easing.quad),
  outQuad: Easing.out(Easing.quad),
  linear: (t: number) => t,
};

function sampleSegment(frame: number, sorted: CamKey[]): { cx: number; cy: number; zoom: number; rot: number } {
  if (frame <= sorted[0].f) {
    return { cx: sorted[0].x, cy: sorted[0].y, zoom: sorted[0].zoom, rot: sorted[0].rot ?? 0 };
  }
  const last = sorted[sorted.length - 1];
  if (frame >= last.f) {
    return { cx: last.x, cy: last.y, zoom: last.zoom, rot: last.rot ?? 0 };
  }
  for (let i = 0; i < sorted.length - 1; i++) {
    const a = sorted[i];
    const b = sorted[i + 1];
    if (frame >= a.f && frame <= b.f) {
      const span = Math.max(1, b.f - a.f);
      const rawT = (frame - a.f) / span;
      const fn = EASE_MAP[b.ease ?? 'inOutCubic'];
      const t = fn(rawT);
      return {
        cx: a.x + (b.x - a.x) * t,
        cy: a.y + (b.y - a.y) * t,
        zoom: a.zoom + (b.zoom - a.zoom) * t,
        rot: (a.rot ?? 0) + ((b.rot ?? 0) - (a.rot ?? 0)) * t,
      };
    }
  }
  return { cx: last.x, cy: last.y, zoom: last.zoom, rot: last.rot ?? 0 };
}

/**
 * Helper for V6 Narrative Camera Choreography:
 *  1) Cut-in tight close-up on face / key beat
 *  2) Measured partial pull-back (opens context without going flat/wide)
 *  3) Smooth linear guided traversal across the frame following script logic
 */
export function buildNarrativeCam(cfg: {
  dur: number;
  faceX: number;
  faceY: number;
  faceZoom?: number;
  pullZoom?: number;
  pullAt?: number; // fraction of dur (default 0.20)
  endX: number;
  endY: number;
  endZoom?: number;
  midX?: number;
  midY?: number;
  midZoom?: number;
  rotStart?: number;
  rotEnd?: number;
}): CamKey[] {
  const fPull = Math.max(18, Math.min(Math.round(cfg.dur * (cfg.pullAt ?? 0.20)), Math.max(24, cfg.dur - 36)));
  const fEnd = Math.max(fPull + 24, cfg.dur);
  const fZoom = cfg.faceZoom ?? 1.82;
  const pZoom = cfg.pullZoom ?? 1.38;
  const eZoom = cfg.endZoom ?? Math.max(1.18, pZoom - 0.14);
  const r0 = cfg.rotStart ?? 0;
  const r1 = cfg.rotEnd ?? 0;

  if (cfg.midX !== undefined && cfg.midY !== undefined && fEnd - fPull > 48) {
    const fMid = Math.round(fPull + (fEnd - fPull) * 0.52);
    return [
      { f: 0, x: cfg.faceX, y: cfg.faceY, zoom: fZoom, rot: r0 },
      { f: fPull, x: cfg.faceX + (cfg.midX - cfg.faceX) * 0.25, y: cfg.faceY + (cfg.midY - cfg.faceY) * 0.25, zoom: pZoom, rot: r0 * 0.5, ease: 'outCubic' },
      { f: fMid, x: cfg.midX, y: cfg.midY, zoom: cfg.midZoom ?? (pZoom + eZoom) * 0.5, rot: r1 * 0.5, ease: 'linear' },
      { f: fEnd, x: cfg.endX, y: cfg.endY, zoom: eZoom, rot: r1, ease: 'linear' },
    ];
  }

  return [
    { f: 0, x: cfg.faceX, y: cfg.faceY, zoom: fZoom, rot: r0 },
    { f: fPull, x: cfg.faceX + (cfg.endX - cfg.faceX) * 0.18, y: cfg.faceY + (cfg.endY - cfg.faceY) * 0.18, zoom: pZoom, rot: r0 * 0.4, ease: 'outCubic' },
    { f: fEnd, x: cfg.endX, y: cfg.endY, zoom: eZoom, rot: r1, ease: 'linear' },
  ];
}

/**
 * ParallaxLayer: place inside <Camera2D> to give true 2.5D depth!
 * depth = 0.25–0.45 (far background), 1.0 (midground hero characters), 1.40–1.75 (foreground framing elements)
 * zoomParallax > 0 adds real optical zoom separation (FG grows/pushes past lens faster, BG recedes).
 */
export const ParallaxLayer: React.FC<{
  depth?: number;
  originX?: number;
  originY?: number;
  zoomParallax?: number;
  children: React.ReactNode;
}> = ({ depth = 1.0, originX = 540, originY = 960, zoomParallax = 0, children }) => {
  const { cx, cy, zoom } = useContext(CamContext);
  const dx = (cx - originX) * (1 - depth);
  const dy = (cy - originY) * (1 - depth);
  if (zoomParallax > 0 && depth !== 1.0) {
    const zScale = Math.max(0.72, Math.min(1.48, 1 + (zoom - 1) * (depth - 1) * zoomParallax));
    return (
      <g
        transform={`translate(${originX + dx}, ${originY + dy}) scale(${zScale}) translate(${-originX}, ${-originY})`}
      >
        {children}
      </g>
    );
  }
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
  const hasSegmentEase = sorted.some((k) => k.ease !== undefined);

  let cx: number;
  let cy: number;
  let zoom: number;
  let rot: number;

  if (hasSegmentEase) {
    const sampled = sampleSegment(frame, sorted);
    cx = sampled.cx;
    cy = sampled.cy;
    zoom = sampled.zoom;
    rot = sampled.rot;
  } else {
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

    cx = interpolate(frame, fs, xs, opts);
    cy = interpolate(frame, fs, ys, opts);
    zoom = interpolate(frame, fs, zs, opts);
    rot = interpolate(frame, fs, rs, opts);
  }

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
