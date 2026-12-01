// SHADO CLIPS V8 — EPISODIO 07: ATRAPADOS BAJO LA MONTAÑA (Tham Luang, 2018). 234.0 s · 7021 frames · 1080×1920 · 30 fps.
// V8.2 painterly nature + LightRig over V7 rig and V6 depth stages; 51 narrative shots.
import React from 'react';
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { DocumentarySubtitles } from '../../v4/DocumentarySubtitles';
import { sec, Trans, TransIn } from '../ep06_banco_rio/ShotKit';
import { EP07_SUBTITLES, EP07_TOTAL_FRAMES } from './words';
import { S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21 } from './Scenes07A';
import { S22, S23, S24, S25, S26, S27, S28, S29, S30, S31, S32, S33, S34, S35, S36, S37, S38, S39 } from './Scenes07B';
import { S40, S41, S42, S43, S44, S45, S46, S47, S48, S49, S50, S51 } from './Scenes07C';

export const EP07_SHOTS: Array<[number, React.FC, Trans]> = [
  [0.0, S01, 'cut'], [6.2, S02, 'fade'], [9.8, S03, 'cut'], [14.9, S04, 'dip'], [19.0, S05, 'fade'], [23.1, S06, 'whip'],
  [25.9, S07, 'fade'], [32.65, S08, 'dip'], [34.6, S09, 'cut'], [36.3, S10, 'cut'], [39.7, S11, 'fade'], [44.75, S12, 'fade'],
  [48.8, S13, 'dip'], [53.2, S14, 'cut'], [56.85, S15, 'fade'], [60.1, S16, 'fade'], [64.8, S17, 'whip'], [67.05, S18, 'whip'],
  [69.7, S19, 'dip'], [75.2, S20, 'fade'], [76.6, S21, 'fade'], [79.6, S22, 'dip'], [86.3, S23, 'fade'], [91.0, S24, 'fade'],
  [95.2, S25, 'dip'], [102.75, S26, 'cut'], [105.8, S27, 'flash'], [111.5, S28, 'fade'], [113.9, S29, 'fade'], [117.7, S30, 'dip'],
  [120.3, S31, 'fade'], [124.15, S32, 'fade'], [126.6, S33, 'dip'], [135.45, S34, 'fade'], [140.3, S35, 'fade'], [150.1, S36, 'fade'],
  [156.8, S37, 'fade'], [162.9, S38, 'dip'], [167.45, S39, 'fade'], [171.2, S40, 'dip'], [177.8, S41, 'fade'], [186.75, S42, 'dip'],
  [190.05, S43, 'fade'], [196.9, S44, 'flash'], [198.9, S45, 'fade'], [202.5, S46, 'fade'], [207.9, S47, 'fade'], [212.8, S48, 'dip'],
  [218.0, S49, 'fade'], [220.1, S50, 'fade'], [227.5, S51, 'dip'],
];
export const LEN = 6;

const FadeOut: React.FC = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, [EP07_TOTAL_FRAMES - 45, EP07_TOTAL_FRAMES - 2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return <AbsoluteFill style={{ backgroundColor: '#030304', opacity: o, pointerEvents: 'none' }} />;
};

export const shotRange = (i: number): [number, number] => {
  const [t, , tr] = EP07_SHOTS[i];
  const start = sec(t), end = i + 1 < EP07_SHOTS.length ? sec(EP07_SHOTS[i + 1][0]) : EP07_TOTAL_FRAMES;
  return [Math.max(0, start - (tr === 'cut' ? 0 : LEN)), end];
};

export const Ep07ThamLuang: React.FC<{ audio?: string; subs?: boolean }> = ({ audio = 'audio/ep07_tham_luang_mix.mp3', subs = true }) => (
  <AbsoluteFill style={{ backgroundColor: '#050506' }}>
    {audio ? <Audio src={staticFile(audio)} /> : null}
    {EP07_SHOTS.map(([, C, tr], i) => {
      const [from, end] = shotRange(i);
      return (
        <Sequence key={i} from={from} durationInFrames={end - from} name={`S${String(i + 1).padStart(2, '0')}`}>
          <TransIn kind={tr} len={tr === 'dip' ? 10 : LEN}><C /></TransIn>
        </Sequence>
      );
    })}
    {subs ? <DocumentarySubtitles chunks={EP07_SUBTITLES} defaultYPct={81} /> : null}
    <FadeOut />
  </AbsoluteFill>
);

/** QA: frame k shows shot k at 55 % of its length (subtitles off). */
export const Ep07QA: React.FC = () => {
  const k = useCurrentFrame();
  const [from, end] = shotRange(k);
  const C = EP07_SHOTS[k][1];
  const local = Math.round((end - from) * 0.55);
  return <AbsoluteFill style={{ backgroundColor: '#000' }}><Sequence from={k - local}><C /></Sequence></AbsoluteFill>;
};

/** 20 s animated preview: nine slices from different sets and camera moves, each with its own slice of the final mix. */
export const PREVIEW_CLIPS: Array<[number, number, number]> = [ // [shot index, local start frame, length]
  [0, 0, 75], [6, 60, 60], [9, 20, 75], [12, 40, 66], [18, 30, 60], [21, 40, 66], [26, 20, 90], [32, 40, 60], [40, 70, 48],
];
export const PREVIEW_FRAMES = PREVIEW_CLIPS.reduce((a, c) => a + c[2], 0);
export const Ep07Preview20: React.FC = () => {
  let at = 0;
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      {PREVIEW_CLIPS.map(([i, st, len], k) => {
        const C = EP07_SHOTS[i][1], [from] = shotRange(i), from0 = at; at += len;
        return (
          <Sequence key={k} from={from0} durationInFrames={len}>
            <Audio src={staticFile('audio/ep07_tham_luang_mix.mp3')} startFrom={from + st} />
            <Sequence from={-st}><TransIn kind={k ? 'fade' : 'cut'} len={6}><C /></TransIn></Sequence>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
