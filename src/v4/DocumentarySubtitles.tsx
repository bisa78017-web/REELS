import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SubChunk } from '../components/Subtitles';

/**
 * SHADO CLIPS V4 — DOCUMENTARY SUBTITLES & EDITORIAL PLAQUES
 * Sober, dignified documentary typography (Section 13 of Master System V4):
 * - Crisp white sans-serif, subtle dark outline + restrained translucent dark capsule
 * - Warm muted gold keyword accent (#f2cf66)
 * - Max 2 lines, safe zone y = 81%
 * - Discreet documentary lower-thirds / date plaques (ZERO comic balloons!)
 */
export const DocumentarySubtitles: React.FC<{ chunks: SubChunk[]; defaultYPct?: number }> = ({
  chunks,
  defaultYPct = 81,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const active = chunks.find((c) => frame >= c.startFrame && frame <= c.endFrame);
  if (!active) return null;

  const fadeIn = interpolate(frame - active.startFrame, [0, 5], [0, 1], { extrapolateRight: 'clamp' });
  const yPct = active.yPct ?? defaultYPct;

  const renderText = () => {
    if (!active.highlight) return active.text;
    const idx = active.text.toLowerCase().indexOf(active.highlight.toLowerCase());
    if (idx === -1) return active.text;
    const before = active.text.slice(0, idx);
    const match = active.text.slice(idx, idx + active.highlight.length);
    const after = active.text.slice(idx + active.highlight.length);
    return (
      <>
        {before}
        <span style={{ color: '#f2cf66' }}>{match}</span>
        {after}
      </>
    );
  };

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: `${yPct}%`,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        pointerEvents: 'none',
        padding: '0 76px',
        zIndex: 60,
        opacity: fadeIn,
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(14, 15, 18, 0.76)',
          border: '2px solid rgba(255, 250, 240, 0.14)',
          borderRadius: 16,
          padding: '13px 28px',
          boxShadow: '0px 8px 24px rgba(0, 0, 0, 0.42)',
          maxWidth: '92%',
        }}
      >
        <div
          style={{
            fontFamily: '"Segoe UI", "Montserrat", Arial, sans-serif',
            fontWeight: 800,
            fontSize: 48,
            lineHeight: 1.18,
            textAlign: 'center',
            color: '#f8f6f2',
            letterSpacing: '-0.2px',
            textShadow: '0px 2px 6px rgba(0, 0, 0, 0.72)',
          }}
        >
          {renderText()}
        </div>
      </div>
    </div>
  );
};

/** Discreet Documentary Date / Place / Name Plaque (left-aligned editorial bar!) */
export const DocPlaqueSVG: React.FC<{
  title: string;
  subtitle?: string;
  x?: number;
  y?: number;
  startFrame?: number;
  frameOverride?: number;
}> = ({ title, subtitle, x = 86, y = 210, startFrame = 6, frameOverride }) => {
  const rawFrame = useCurrentFrame();
  const frame = frameOverride ?? rawFrame;
  const { fps } = useVideoConfig();
  const s = frameOverride !== undefined ? 1 : spring({ frame: frame - startFrame, fps, config: { damping: 16, stiffness: 160 } });
  const op = frameOverride !== undefined ? 1 : interpolate(frame - startFrame, [0, 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <g transform={`translate(${x + (1 - s) * -36}, ${y})`} opacity={op}>
      <rect x={0} y={0} width={8} height={subtitle ? 104 : 62} fill="#e6be5c" />
      <rect x={8} y={0} width={subtitle ? 715 : 590} height={subtitle ? 104 : 62} rx={6} fill="rgba(18, 20, 24, 0.84)" />
      <text x={32} y={42} fontFamily="Georgia, serif" fontWeight={900} fontSize={29} letterSpacing={1.0} fill="#f8f6f2">
        {title}
      </text>
      {subtitle && (
        <text x={32} y={82} fontFamily='"Segoe UI", Arial, sans-serif' fontWeight={600} fontSize={24} letterSpacing={0.6} fill="#e6be5c">
          {subtitle}
        </text>
      )}
    </g>
  );
};
