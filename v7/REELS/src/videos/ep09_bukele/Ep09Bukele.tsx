// SHADO CLIPS V10 — EPISODIO 09: BUKELE Y LA CRISIS DE HAITÍ. 214.28 s · 6429 frames · 1080×1920 · 30 fps · 47 shots.
import React from 'react';
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { DocumentarySubtitles } from '../../v4/DocumentarySubtitles';
import { sec, Trans, TransIn } from '../ep06_banco_rio/ShotKit';
import { EP09_SUBTITLES, EP09_TOTAL_FRAMES } from './words';
import { A01, A02, A03, A04, A05, A06, A07, A08, A09, A10, A11, A12, A13, A14, A15, A16 } from './Scenes09A';
import { A17, A18, A19, A20, A21, A22, A23, A24, A25, A26, A27, A28, A29, A30, A31, A32 } from './Scenes09B';
import { A33, A34, A35, A36, A37, A38, A39, A40, A41, A42, A43, A44, A45, A46, A47 } from './Scenes09C';

export const EP09_SHOTS: Array<[number, React.FC, Trans]> = [
  [0, A01, 'cut'], [3.86, A02, 'whip'], [8.4, A03, 'dip'], [11.32, A04, 'fade'], [16.46, A05, 'cut'], [18.82, A06, 'fade'], [22.74, A07, 'dip'], [25.92, A08, 'fade'],
  [29.04, A09, 'cut'], [33.84, A10, 'dip'], [37.48, A11, 'fade'], [40.66, A12, 'cut'], [46.76, A13, 'fade'], [51.52, A14, 'dip'], [56.42, A15, 'fade'], [59.26, A16, 'cut'],
  [62.32, A17, 'dip'], [65.8, A18, 'fade'], [71.08, A19, 'dip'], [73.38, A20, 'fade'], [76.1, A21, 'whip'], [81.55, A22, 'dip'], [86.1, A23, 'cut'], [91.68, A24, 'fade'],
  [96.04, A25, 'dip'], [98.4, A26, 'cut'], [104.88, A27, 'fade'], [109.84, A28, 'flash'], [111.66, A29, 'dip'], [117.64, A30, 'fade'], [123.06, A31, 'dip'], [129.18, A32, 'fade'],
  [133.58, A33, 'dip'], [138.24, A34, 'fade'], [141.82, A35, 'dip'], [149.74, A36, 'whip'], [153.2, A37, 'fade'], [157.1, A38, 'fade'], [162.38, A39, 'dip'], [167.9, A40, 'fade'],
  [176.28, A41, 'dip'], [183.78, A42, 'fade'], [191.32, A43, 'dip'], [197.18, A44, 'fade'], [201.0, A45, 'fade'], [207.52, A46, 'dip'], [211.12, A47, 'fade'],
];
const LEN = 6;
export const shotRange9 = (i: number): [number, number] => {
  const [t, , tr] = EP09_SHOTS[i];
  const start = sec(t), end = i + 1 < EP09_SHOTS.length ? sec(EP09_SHOTS[i + 1][0]) : EP09_TOTAL_FRAMES;
  return [Math.max(0, start - (tr === 'cut' ? 0 : LEN)), end];
};
const FadeOut: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{ backgroundColor: '#030304', opacity: interpolate(f, [EP09_TOTAL_FRAMES - 40, EP09_TOTAL_FRAMES - 2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }), pointerEvents: 'none' }} />; };
export const Ep09Bukele: React.FC<{ audio?: string; subs?: boolean }> = ({ audio = 'audio/ep09_bukele_mix.mp3', subs = true }) => (
  <AbsoluteFill style={{ backgroundColor: '#050506' }}>
    {audio ? <Audio src={staticFile(audio)} /> : null}
    {EP09_SHOTS.map(([, C, tr], i) => { const [from, end] = shotRange9(i);
      return <Sequence key={i} from={from} durationInFrames={end - from} name={`A${String(i + 1).padStart(2, '0')}`}><TransIn kind={tr} len={tr === 'dip' ? 10 : LEN}><C /></TransIn></Sequence>; })}
    {subs ? <DocumentarySubtitles chunks={EP09_SUBTITLES} defaultYPct={81} /> : null}
    <FadeOut />
  </AbsoluteFill>
);
export const Ep09QA: React.FC = () => { const k = useCurrentFrame(); const [from, end] = shotRange9(k); const C = EP09_SHOTS[k][1];
  return <AbsoluteFill style={{ backgroundColor: '#000' }}><Sequence from={k - Math.round((end - from) * 0.6)}><C /></Sequence></AbsoluteFill>; };
/** 15 s preview of the most complex scenes (each slice keeps its own mix + subtitles). */
export const PREVIEW9: Array<[number, number, number]> = [[2, 20, 75], [14, 30, 75], [21, 40, 75], [27, 10, 45], [30, 60, 90], [39, 80, 90]];
export const PREVIEW9_FRAMES = PREVIEW9.reduce((a, c) => a + c[2], 0);
export const Ep09Preview15: React.FC = () => { let at = 0;
  return <AbsoluteFill style={{ backgroundColor: '#000' }}>{PREVIEW9.map(([i, st, len], k) => { const C = EP09_SHOTS[i][1], [from] = shotRange9(i), a = at; at += len;
    return <Sequence key={k} from={a} durationInFrames={len}><Audio src={staticFile('audio/ep09_bukele_mix.mp3')} startFrom={from + st} /><Sequence from={-st}><C /></Sequence><Sequence from={-(from + st)}><DocumentarySubtitles chunks={EP09_SUBTITLES} defaultYPct={81} /></Sequence></Sequence>; })}</AbsoluteFill>; };
