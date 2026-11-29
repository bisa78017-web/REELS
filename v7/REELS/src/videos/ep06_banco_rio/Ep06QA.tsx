// QA composition: frame k renders shot k at a chosen local frame (one bundle, many stills).
import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { A01, A02, A03, A04, A05, A06, A07, A08, A09, A10, A11, A12 } from './ScenesAct1';
import { A13, A14, A15, A16, A17, A18, A19, A20, A21, A22, A23, A24 } from './ScenesAct2';
import { A25, A26, A27, A28, A29, A30, A31, A32, A33, A34, A35 } from './ScenesAct3';

export const QA_SHOTS: Array<[React.FC, number]> = [
  [A01, 70], [A02, 40], [A03, 150], [A04, 60], [A05, 70], [A06, 60], [A07, 60], [A08, 60], [A09, 60], [A10, 60], [A11, 60], [A12, 80],
  [A13, 60], [A14, 40], [A15, 90], [A16, 30], [A17, 100], [A18, 70], [A19, 30], [A20, 40], [A21, 50], [A22, 120], [A23, 50], [A24, 100],
  [A25, 110], [A26, 80], [A27, 120], [A28, 120], [A29, 80], [A30, 40], [A31, 100], [A32, 80], [A33, 60], [A34, 120], [A35, 120],
];
export const Ep06QA: React.FC = () => {
  const k = useCurrentFrame();
  const [C, at] = QA_SHOTS[Math.min(k, QA_SHOTS.length - 1)];
  return <AbsoluteFill style={{ backgroundColor: '#000' }}><Sequence from={k - at}><C /></Sequence></AbsoluteFill>;
};
