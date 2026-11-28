import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface SubChunk {
  text: string;
  startFrame: number;
  endFrame: number;
  highlight?: string; // optional keyword highlighted in bright warm gold!
  yPct?: number;      // optional vertical override (default 79.5% — safe below characters & above platform UI!)
}

export const Subtitles: React.FC<{ chunks: SubChunk[]; defaultYPct?: number }> = ({
  chunks,
  defaultYPct = 79.5,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const active = chunks.find((c) => frame >= c.startFrame && frame <= c.endFrame);
  if (!active) return null;

  const pop = spring({
    frame: frame - active.startFrame,
    fps,
    config: { damping: 15, stiffness: 280, mass: 0.42 },
  });
  const scale = 0.88 + 0.12 * pop;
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
        top: `${yPct}%`,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        pointerEvents: 'none',
        padding: '0 72px',
        zIndex: 60,
      }}
    >
      {/* High-contrast dark pill badge — crystal clear readability, NEVER covers characters! */}
      <div
        style={{
          transform: `scale(${scale})`,
          backgroundColor: 'rgba(16, 14, 13, 0.86)',
          border: '3px solid rgba(255, 255, 255, 0.16)',
          borderRadius: 24,
          padding: '14px 32px',
          boxShadow: '0px 10px 28px rgba(0, 0, 0, 0.48)',
          maxWidth: '92%',
        }}
      >
        <div
          style={{
            fontFamily: '"Arial Rounded MT Bold", "Montserrat", "Segoe UI", Arial, sans-serif',
            fontWeight: 900,
            fontSize: 56,
            lineHeight: 1.15,
            textAlign: 'center',
            color: '#ffffff',
            letterSpacing: '-0.4px',
            textShadow: '0px 3px 6px rgba(0, 0, 0, 0.55)',
          }}
        >
          {renderText()}
        </div>
      </div>
    </div>
  );
};
