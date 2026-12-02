// SHADO CLIPS V12 — EPISODIO 12 (PSICOLOGÍA EMOCIONAL): ¿Por qué cada vez tienes menos ganas de salir de casa? 137.23 s · 4117 fr · 30 shots.
import React from 'react';
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { DocumentarySubtitles } from '../../v4/DocumentarySubtitles';
import { sec, Trans, TransIn } from '../ep06_banco_rio/ShotKit';
import { EP12_SUBTITLES, EP12_TOTAL_FRAMES } from './words';
import { D01, D02, D03, D04, D05, D06, D07, D08, D09, D10, D11, D12, D13, D14, D15, D16, D17 } from './Scenes12A';
import { D18, D19, D20, D21, D22, D23, D24, D25, D26, D27, D28, D29, D30 } from './Scenes12B';

export const EP12_SHOTS: Array<[number, React.FC, Trans]> = [
  [0, D01, 'cut'], [2.6, D02, 'cut'], [6.8, D03, 'dip'], [10.0, D04, 'cut'], [12.6, D05, 'fade'], [17.0, D06, 'dip'], [23.0, D07, 'fade'], [27.3, D08, 'fade'],
  [31.9, D09, 'dip'], [37.4, D10, 'cut'], [41.7, D11, 'cut'], [46.5, D12, 'fade'], [53.4, D13, 'fade'], [57.1, D14, 'dip'], [61.3, D15, 'fade'], [67.9, D16, 'fade'],
  [73.4, D17, 'dip'], [77.3, D18, 'fade'], [81.0, D19, 'fade'], [91.8, D20, 'cut'], [93.9, D21, 'fade'], [98.0, D22, 'fade'], [104.0, D23, 'fade'], [110.2, D24, 'cut'],
  [112.0, D25, 'cut'], [113.8, D26, 'cut'], [116.4, D27, 'cut'], [118.8, D28, 'fade'], [122.4, D29, 'fade'], [129.5, D30, 'fade'],
];
const LEN = 6;
export const shotRange12 = (i: number): [number, number] => { const [t] = EP12_SHOTS[i]; const start = sec(t), end = i + 1 < EP12_SHOTS.length ? sec(EP12_SHOTS[i + 1][0]) : EP12_TOTAL_FRAMES; return [Math.max(0, start - (t > 0 ? LEN : 0)), end]; };
const Outro: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{ backgroundColor: '#fff2dc', opacity: interpolate(f, [EP12_TOTAL_FRAMES - 26, EP12_TOTAL_FRAMES - 2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }), pointerEvents: 'none' }} />; };
export const Ep12Casa: React.FC<{ audio?: string; subs?: boolean }> = ({ audio = 'audio/ep12_casa_mix.mp3', subs = true }) => (
  <AbsoluteFill style={{ backgroundColor: '#050506' }}>
    {audio ? <Audio src={staticFile(audio)} /> : null}
    {EP12_SHOTS.map(([, C, tr], i) => { const [from, end] = shotRange12(i); return <Sequence key={i} from={from} durationInFrames={end - from} name={`D${String(i + 1).padStart(2, '0')}`}><TransIn kind={tr} len={tr === 'dip' ? 12 : LEN}><C /></TransIn></Sequence>; })}
    {subs ? <DocumentarySubtitles chunks={EP12_SUBTITLES} defaultYPct={82} /> : null}
    <Outro />
  </AbsoluteFill>
);
export const Ep12QA: React.FC = () => { const k = useCurrentFrame(); const [from, end] = shotRange12(k); const C = EP12_SHOTS[k][1]; return <AbsoluteFill style={{ backgroundColor: '#000' }}><Sequence from={k - Math.round((end - from) * 0.6)}><C /></Sequence></AbsoluteFill>; };
