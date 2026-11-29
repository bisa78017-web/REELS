// SHADO CLIPS V7 — EPISODIO 06: BANCO RÍO (Acassuso, 2006). 160.90 s · 4827 frames · 1080×1920 · 30 fps.
// V7 rig (organic shading, IK, blink/breath/talk) inside V6 depth stages; 35 narrative shots.
import React from 'react';
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { DocumentarySubtitles } from '../../v4/DocumentarySubtitles';
import { EP06_SUBTITLES, EP06_TOTAL_FRAMES } from './words';
import { A03, A04, A05, A06, A07, A08, A10, A11, A12 } from './ScenesAct1';
import { A13, A14, A17, A18, A20, A21, A22, A24 } from './ScenesAct2';
import { A26, A27, A28, A30, A32, A33, A34, A35 } from './ScenesAct3';
import { A09v3 as A09, A16v3 as A16, A19v3 as A19, A23v3 as A23, A31v3 as A31 } from './ScenesPass3';
import { A01v2 as A01, A02v2 as A02, A15v2 as A15, A25v2 as A25, A29v2 as A29 } from './ScenesPass2';
import { sec, Trans, TransIn } from './ShotKit';

export const EP06_SHOTS: Array<[number, React.FC, Trans]> = [
  [0.0, A01, 'cut'], [3.7, A02, 'dip'], [6.1, A03, 'fade'], [11.95, A04, 'fade'], [19.5, A05, 'dip'], [24.1, A06, 'fade'],
  [28.0, A07, 'fade'], [31.45, A08, 'whip'], [35.05, A09, 'dip'], [39.0, A10, 'fade'], [42.1, A11, 'cut'], [45.85, A12, 'fade'],
  [49.3, A13, 'fade'], [55.4, A14, 'whip'], [57.95, A15, 'dip'], [63.1, A16, 'fade'], [65.15, A17, 'fade'], [72.3, A18, 'dip'],
  [76.7, A19, 'fade'], [79.2, A20, 'fade'], [82.2, A21, 'fade'], [85.55, A22, 'dip'], [94.4, A23, 'fade'], [97.55, A24, 'fade'],
  [105.05, A25, 'fade'], [113.05, A26, 'fade'], [117.0, A27, 'fade'], [122.5, A28, 'dip'], [131.05, A29, 'fade'], [135.35, A30, 'fade'],
  [137.85, A31, 'fade'], [141.95, A32, 'fade'], [146.4, A33, 'whip'], [149.6, A34, 'dip'], [155.5, A35, 'cut'],
];
export const LEN = 6;

const FadeOut: React.FC = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, [EP06_TOTAL_FRAMES - 30, EP06_TOTAL_FRAMES - 2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return <AbsoluteFill style={{ backgroundColor: '#050406', opacity: o, pointerEvents: 'none' }} />;
};

export const Ep06BancoRio: React.FC<{ audio?: string }> = ({ audio = 'audio/ep06_robo_mix.mp3' }) => (
  <AbsoluteFill style={{ backgroundColor: '#0c0a0b' }}>
    <Audio src={staticFile(audio)} />
    {EP06_SHOTS.map(([t, C, tr], i) => {
      const start = sec(t), end = i + 1 < EP06_SHOTS.length ? sec(EP06_SHOTS[i + 1][0]) : EP06_TOTAL_FRAMES;
      const from = Math.max(0, start - (tr === 'cut' ? 0 : LEN));
      return (
        <Sequence key={i} from={from} durationInFrames={end - from} name={`A${String(i + 1).padStart(2, '0')}`}>
          <TransIn kind={tr} len={tr === 'dip' ? 10 : LEN}><C /></TransIn>
        </Sequence>
      );
    })}
    <DocumentarySubtitles chunks={EP06_SUBTITLES} defaultYPct={81} />
    <FadeOut />
  </AbsoluteFill>
);
