// QA for the second art pass (frame k = improved shot k at a local frame).
import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { A04 } from './ScenesAct1';
import { A01v2, A02v2, A15v2, A25v2, A29v2 } from './ScenesPass2';
export const QA2: Array<[React.FC, number]> = [[A01v2, 60], [A02v2, 45], [A04, 150], [A15v2, 40], [A15v2, 130], [A25v2, 40], [A25v2, 200], [A29v2, 100]];
export const Ep06QA2: React.FC = () => {
  const k = useCurrentFrame(); const [C, at] = QA2[Math.min(k, QA2.length - 1)];
  return <AbsoluteFill style={{ backgroundColor: '#000' }}><Sequence from={k - at}><C /></Sequence></AbsoluteFill>;
};
