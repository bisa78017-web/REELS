// SHADO CLIPS V12 — EPISODIO 11 (PSICOLOGÍA EMOCIONAL): Cuando tu infancia te enseñó a vivir en alerta. 97.34 s · 2921 fr · 29 shots.
import React from 'react';
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { DocumentarySubtitles } from '../../v4/DocumentarySubtitles';
import { sec, Trans, TransIn } from '../ep06_banco_rio/ShotKit';
import { EP11_SUBTITLES, EP11_TOTAL_FRAMES } from './words';
import { C01, C02, C03, C04, C05, C06, C07, C08, C09, C10, C11, C12, C13, C14, C15, C16 } from './Scenes11A';
import { C17, C18, C19, C20, C21, C22, C23, C24, C25, C26, C27, C28, C29 } from './Scenes11B';

export const EP11_SHOTS: Array<[number, React.FC, Trans]> = [
  [0, C01, 'cut'], [3.2, C02, 'cut'], [5.18, C03, 'fade'], [9.5, C04, 'fade'], [12.6, C05, 'fade'], [20.4, C06, 'fade'], [25.6, C07, 'dip'],
  [29.0, C08, 'cut'], [31.9, C09, 'flash'], [33.0, C10, 'cut'], [34.2, C11, 'fade'], [39.5, C12, 'cut'], [41.5, C13, 'dip'], [43.1, C14, 'cut'],
  [45.0, C15, 'cut'], [46.9, C16, 'fade'], [52.2, C17, 'fade'], [56.4, C18, 'fade'], [60.4, C19, 'dip'], [62.8, C20, 'fade'], [66.8, C21, 'dip'],
  [71.8, C22, 'fade'], [75.0, C23, 'dip'], [79.6, C24, 'dip'], [83.3, C25, 'fade'], [85.3, C26, 'fade'], [87.8, C27, 'fade'], [90.2, C28, 'fade'], [93.6, C29, 'fade'],
];
const LEN = 6;
export const shotRange11 = (i: number): [number, number] => { const [t, , tr] = EP11_SHOTS[i]; const start = sec(t), end = i + 1 < EP11_SHOTS.length ? sec(EP11_SHOTS[i + 1][0]) : EP11_TOTAL_FRAMES; return [Math.max(0, start - (t > 0 ? LEN : 0)), end]; };
const FadeOut: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{ backgroundColor: '#1a1006', opacity: interpolate(f, [EP11_TOTAL_FRAMES - 22, EP11_TOTAL_FRAMES - 2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }), pointerEvents: 'none' }} />; };
export const Ep11Alerta: React.FC<{ audio?: string; subs?: boolean }> = ({ audio = 'audio/ep11_alerta_mix.mp3', subs = true }) => (
  <AbsoluteFill style={{ backgroundColor: '#050506' }}>
    {audio ? <Audio src={staticFile(audio)} /> : null}
    {EP11_SHOTS.map(([, C, tr], i) => { const [from, end] = shotRange11(i); return <Sequence key={i} from={from} durationInFrames={end - from} name={`C${String(i + 1).padStart(2, '0')}`}><TransIn kind={tr} len={tr === 'dip' ? 12 : LEN}><C /></TransIn></Sequence>; })}
    {subs ? <DocumentarySubtitles chunks={EP11_SUBTITLES} defaultYPct={82} /> : null}
    <FadeOut />
  </AbsoluteFill>
);
/** QA: frame k = a still at 60 % of shot k. */
export const Ep11QA: React.FC = () => { const k = useCurrentFrame(); const [from, end] = shotRange11(k); const C = EP11_SHOTS[k][1]; return <AbsoluteFill style={{ backgroundColor: '#000' }}><Sequence from={k - Math.round((end - from) * 0.6)}><C /></Sequence></AbsoluteFill>; };
