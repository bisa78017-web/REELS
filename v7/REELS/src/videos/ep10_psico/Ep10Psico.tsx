// SHADO CLIPS V11 — EPISODIO 10 (PSICOLOGÍA EMOCIONAL): ¿Por qué te quedas callado cuando algo te duele? 92.31 s · 2770 fr · 21 shots.
import React from 'react';
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { DocumentarySubtitles } from '../../v4/DocumentarySubtitles';
import { sec, Trans, TransIn } from '../ep06_banco_rio/ShotKit';
import { EP10_SUBTITLES, EP10_TOTAL_FRAMES } from './words';
import { B01, B02, B03, B04, B05, B06, B07, B08, B09, B10, B11, B12, B13, B14, B15, B16, B17, B18, B19, B20, B21 } from './Scenes10';

export const EP10_SHOTS: Array<[number, React.FC, Trans]> = [
  [0, B01, 'cut'], [5.64, B02, 'fade'], [10.26, B03, 'fade'], [15.72, B04, 'dip'], [20.04, B05, 'fade'], [22.56, B06, 'fade'], [25.38, B07, 'dip'],
  [28.22, B08, 'fade'], [30.88, B09, 'fade'], [35.42, B10, 'fade'], [39.1, B11, 'dip'], [43.1, B12, 'fade'], [46.38, B13, 'fade'], [50.92, B14, 'dip'],
  [57.62, B15, 'fade'], [62.84, B16, 'dip'], [68.22, B17, 'fade'], [72.34, B18, 'dip'], [77.22, B19, 'fade'], [82.38, B20, 'fade'], [86.74, B21, 'fade'],
];
const LEN = 6;
export const shotRange10 = (i: number): [number, number] => { const [t, , tr] = EP10_SHOTS[i]; const start = sec(t), end = i + 1 < EP10_SHOTS.length ? sec(EP10_SHOTS[i + 1][0]) : EP10_TOTAL_FRAMES; return [Math.max(0, start - (tr === 'cut' ? 0 : LEN)), end]; };
const FadeOut: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{ backgroundColor: '#140c06', opacity: interpolate(f, [EP10_TOTAL_FRAMES - 30, EP10_TOTAL_FRAMES - 2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }), pointerEvents: 'none' }} />; };
export const Ep10Psico: React.FC<{ audio?: string; subs?: boolean }> = ({ audio = 'audio/ep10_psico_mix.mp3', subs = true }) => (
  <AbsoluteFill style={{ backgroundColor: '#050506' }}>
    {audio ? <Audio src={staticFile(audio)} /> : null}
    {EP10_SHOTS.map(([, C, tr], i) => { const [from, end] = shotRange10(i); return <Sequence key={i} from={from} durationInFrames={end - from} name={`B${String(i + 1).padStart(2, '0')}`}><TransIn kind={tr} len={tr === 'dip' ? 12 : LEN}><C /></TransIn></Sequence>; })}
    {subs ? <DocumentarySubtitles chunks={EP10_SUBTITLES} defaultYPct={82} /> : null}
    <FadeOut />
  </AbsoluteFill>
);
export const Ep10QA: React.FC = () => { const k = useCurrentFrame(); const [from, end] = shotRange10(k); const C = EP10_SHOTS[k][1]; return <AbsoluteFill style={{ backgroundColor: '#000' }}><Sequence from={k - Math.round((end - from) * 0.6)}><C /></Sequence></AbsoluteFill>; };
export const PREVIEW10: Array<[number, number, number]> = [[11, 10, 100], [12, 20, 80], [18, 6, 120], [14, 20, 150]];
export const PREVIEW10_FRAMES = PREVIEW10.reduce((a, c) => a + c[2], 0);
export const Ep10Preview15: React.FC = () => { let at = 0;
  return <AbsoluteFill style={{ backgroundColor: '#000' }}>{PREVIEW10.map(([i, st, len], k) => { const C = EP10_SHOTS[i][1], [from] = shotRange10(i), a = at; at += len;
    return <Sequence key={k} from={a} durationInFrames={len}><Audio src={staticFile('audio/ep10_psico_mix.mp3')} startFrom={from + st} /><Sequence from={-st}><C /></Sequence><Sequence from={-(from + st)}><DocumentarySubtitles chunks={EP10_SUBTITLES} defaultYPct={82} /></Sequence></Sequence>; })}</AbsoluteFill>; };
