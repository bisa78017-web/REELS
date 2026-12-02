// SHADO CLIPS V13 — EPISODIO 13 (guion original): ¿Por qué te alejas de las personas que más quieres? 100.18 s · 3006 fr · 26 shots.
import React from 'react';
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { DocumentarySubtitles } from '../../v4/DocumentarySubtitles';
import { sec, Trans, TransIn } from '../ep06_banco_rio/ShotKit';
import { EP13_SUBTITLES, EP13_TOTAL_FRAMES } from './words';
import { E01, E02, E03, E04, E05, E06, E07, E08, E09, E10, E11, E12, E13, E14 } from './Scenes13A';
import { E15, E16, E17, E18, E19, E20, E21, E22, E23, E24, E25, E26 } from './Scenes13B';

export const EP13_SHOTS: Array<[number, React.FC, Trans]> = [
  [0, E01, 'cut'], [3.0, E02, 'cut'], [6.6, E03, 'fade'], [12.0, E04, 'cut'], [17.3, E05, 'dip'], [20.4, E06, 'fade'], [24.5, E07, 'fade'], [29.9, E08, 'cut'],
  [34.9, E09, 'fade'], [40.5, E10, 'dip'], [44.9, E11, 'cut'], [47.4, E12, 'fade'], [50.1, E13, 'fade'], [53.9, E14, 'fade'], [56.7, E15, 'dip'], [60.3, E16, 'cut'],
  [64.9, E17, 'fade'], [68.6, E18, 'fade'], [73.0, E19, 'dip'], [78.9, E20, 'cut'], [81.4, E21, 'fade'], [82.6, E22, 'fade'], [85.4, E23, 'fade'], [90.2, E24, 'dip'],
  [94.9, E25, 'fade'], [98.6, E26, 'fade'],
];
const LEN = 6;
export const shotRange13 = (i: number): [number, number] => { const [t] = EP13_SHOTS[i]; const start = sec(t), end = i + 1 < EP13_SHOTS.length ? sec(EP13_SHOTS[i + 1][0]) : EP13_TOTAL_FRAMES; return [Math.max(0, start - (t > 0 ? LEN : 0)), end]; };
const Outro: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{ backgroundColor: '#0c0810', opacity: interpolate(f, [EP13_TOTAL_FRAMES - 10, EP13_TOTAL_FRAMES - 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }), pointerEvents: 'none' }} />; };
export const Ep13Apego: React.FC<{ audio?: string; subs?: boolean }> = ({ audio = 'audio/ep13_apego_mix.mp3', subs = true }) => (
  <AbsoluteFill style={{ backgroundColor: '#050506' }}>
    {audio ? <Audio src={staticFile(audio)} /> : null}
    {EP13_SHOTS.map(([, C, tr], i) => { const [from, end] = shotRange13(i); return <Sequence key={i} from={from} durationInFrames={end - from} name={`E${String(i + 1).padStart(2, '0')}`}><TransIn kind={tr} len={tr === 'dip' ? 12 : LEN}><C /></TransIn></Sequence>; })}
    {subs ? <DocumentarySubtitles chunks={EP13_SUBTITLES} defaultYPct={82} /> : null}
    <Outro />
  </AbsoluteFill>
);
export const Ep13QA: React.FC = () => { const k = useCurrentFrame(); const [from, end] = shotRange13(k); const C = EP13_SHOTS[k][1]; return <AbsoluteFill style={{ backgroundColor: '#000' }}><Sequence from={k - Math.round((end - from) * 0.6)}><C /></Sequence></AbsoluteFill>; };
