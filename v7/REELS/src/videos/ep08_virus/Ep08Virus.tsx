// SHADO CLIPS V9 — EPISODIO 08: EL VIRUS QUE DETUVO AL MUNDO. 231.76 s · 6953 frames · 1080×1920 · 30 fps · 54 shots.
import React from 'react';
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { DocumentarySubtitles } from '../../v4/DocumentarySubtitles';
import { sec, Trans, TransIn } from '../ep06_banco_rio/ShotKit';
import { EP08_SUBTITLES, EP08_TOTAL_FRAMES } from './words';
import { S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20 } from './Scenes08A';
import { S21, S22, S23, S24, S25, S26, S27, S28, S29, S30, S31, S32, S33, S34, S35, S36, S37, S38 } from './Scenes08B';
import { S39, S40, S41, S42, S43, S44, S45, S46, S47, S48, S49, S50, S51, S52, S53, S54 } from './Scenes08C';

export const EP08_SHOTS: Array<[number, React.FC, Trans]> = [
  [0.0, S01, 'cut'], [6.0, S02, 'fade'], [8.96, S03, 'dip'], [14.24, S04, 'fade'], [17.44, S05, 'fade'], [22.1, S06, 'dip'], [27.46, S07, 'whip'], [30.98, S08, 'fade'],
  [35.8, S09, 'cut'], [37.3, S10, 'flash'], [39.36, S11, 'dip'], [44.56, S12, 'whip'], [48.66, S13, 'dip'], [52.24, S14, 'fade'], [56.58, S15, 'fade'], [61.88, S16, 'cut'],
  [64.86, S17, 'dip'], [68.76, S18, 'cut'], [72.24, S19, 'dip'], [75.08, S20, 'fade'], [80.02, S21, 'dip'], [83.0, S22, 'cut'], [88.86, S23, 'fade'], [92.2, S24, 'fade'],
  [94.86, S25, 'cut'], [96.4, S26, 'fade'], [99.3, S27, 'cut'], [104.18, S28, 'fade'], [106.42, S29, 'fade'], [109.28, S30, 'dip'], [114.48, S31, 'fade'], [118.44, S32, 'dip'],
  [120.86, S33, 'fade'], [124.98, S34, 'fade'], [131.1, S35, 'dip'], [135.32, S36, 'fade'], [139.16, S37, 'flash'], [143.66, S38, 'cut'], [146.2, S39, 'fade'], [151.5, S40, 'dip'],
  [155.78, S41, 'fade'], [163.44, S42, 'dip'], [167.86, S43, 'fade'], [173.94, S44, 'fade'], [180.38, S45, 'dip'], [186.44, S46, 'fade'], [189.46, S47, 'dip'], [195.46, S48, 'fade'],
  [199.26, S49, 'fade'], [210.36, S50, 'fade'], [215.48, S51, 'fade'], [218.46, S52, 'cut'], [222.48, S53, 'fade'], [227.26, S54, 'fade'],
];
const LEN = 6;
export const shotRange8 = (i: number): [number, number] => {
  const [t, , tr] = EP08_SHOTS[i];
  const start = sec(t), end = i + 1 < EP08_SHOTS.length ? sec(EP08_SHOTS[i + 1][0]) : EP08_TOTAL_FRAMES;
  return [Math.max(0, start - (tr === 'cut' ? 0 : LEN)), end];
};
const FadeOut: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ backgroundColor: '#030304', opacity: interpolate(f, [EP08_TOTAL_FRAMES - 50, EP08_TOTAL_FRAMES - 2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }), pointerEvents: 'none' }} />;
};
export const Ep08Virus: React.FC<{ audio?: string; subs?: boolean }> = ({ audio = 'audio/ep08_virus_mix.mp3', subs = true }) => (
  <AbsoluteFill style={{ backgroundColor: '#050506' }}>
    {audio ? <Audio src={staticFile(audio)} /> : null}
    {EP08_SHOTS.map(([, C, tr], i) => { const [from, end] = shotRange8(i);
      return <Sequence key={i} from={from} durationInFrames={end - from} name={`S${String(i + 1).padStart(2, '0')}`}><TransIn kind={tr} len={tr === 'dip' ? 10 : LEN}><C /></TransIn></Sequence>; })}
    {subs ? <DocumentarySubtitles chunks={EP08_SUBTITLES} defaultYPct={81} /> : null}
    <FadeOut />
  </AbsoluteFill>
);
/** QA: frame k = shot k at 60 % of its length. */
export const Ep08QA: React.FC = () => {
  const k = useCurrentFrame(); const [from, end] = shotRange8(k); const C = EP08_SHOTS[k][1];
  return <AbsoluteFill style={{ backgroundColor: '#000' }}><Sequence from={k - Math.round((end - from) * 0.6)}><C /></Sequence></AbsoluteFill>;
};
/** 20 s preview: slices of contrasting shots, each with its own slice of the final mix and subtitles. */
export const PREVIEW8: Array<[number, number, number]> = [[0, 20, 60], [4, 40, 54], [7, 40, 54], [14, 60, 54], [19, 60, 54], [26, 30, 54], [30, 40, 54], [36, 40, 54], [41, 40, 54], [48, 70, 54], [53, 40, 54]];
export const PREVIEW8_FRAMES = PREVIEW8.reduce((a, c) => a + c[2], 0);
export const Ep08Preview20: React.FC = () => {
  let at = 0;
  return <AbsoluteFill style={{ backgroundColor: '#000' }}>{PREVIEW8.map(([i, st, len], k) => { const C = EP08_SHOTS[i][1], [from] = shotRange8(i), a = at; at += len;
    return <Sequence key={k} from={a} durationInFrames={len}><Audio src={staticFile('audio/ep08_virus_mix.mp3')} startFrom={from + st} /><Sequence from={-st}><C /></Sequence>
      <Sequence from={-(from + st)}><DocumentarySubtitles chunks={EP08_SUBTITLES} defaultYPct={81} /></Sequence></Sequence>; })}</AbsoluteFill>;
};
