import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface SubChunk {
  text: string;
  startFrame: number;
  endFrame: number;
  highlight?: string; // optional substring rendered in warm yellow!
}

export const Subtitles: React.FC<{ chunks: SubChunk[] }> = ({ chunks }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const active = chunks.find((c) => frame >= c.startFrame && frame <= c.endFrame);
  if (!active) return null;

  const pop = spring({
    frame: frame - active.startFrame,
    fps,
    config: { damping: 14, stiffness: 260, mass: 0.45 },
  });
  const scale = 0.86 + 0.14 * pop;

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
        <span style={{ color: '#ffe047' }}>{match}</span>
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
        top: '71.5%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        pointerEvents: 'none',
        padding: '0 64px',
        zIndex: 50,
      }}
    >
      <div
        style={{
          fontFamily: '"Arial Rounded MT Bold", "Montserrat", "Segoe UI", Arial, sans-serif',
          fontWeight: 900,
          fontSize: 64,
          lineHeight: 1.12,
          textAlign: 'center',
          color: '#ffffff',
          transform: `scale(${scale})`,
          WebkitTextStroke: '14px #1f1a17',
          paintOrder: 'stroke fill',
          textShadow: '0px 8px 18px rgba(0, 0, 0, 0.48)',
          letterSpacing: '-0.5px',
        }}
      >
        {renderText()}
      </div>
    </div>
  );
};
