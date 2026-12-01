// Anatomy QA board for the V9 rig: neck/collar under tilts and flips, hands, contrapposto, walking, seated.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { DefsV7 } from '../v7/GeometryV7';
import { SeatedPerson } from '../v7/RigV7';
import { breathePose, StandingPerson, walkPhase } from '../v7/RigV7Motion';
import { BOYS, COACH } from '../v8/CastV8';
import { ADULTS } from '../v8/SetsV8';
import { P_HUG } from '../videos/ep06_banco_rio/Cast';

export const RigTestV9: React.FC = () => {
  const f = useCurrentFrame();
  const A = ADULTS[1], M = ADULTS[0];
  return (
    <AbsoluteFill style={{ backgroundColor: '#cfc8bc' }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <DefsV7 p="rt" />
        <StandingPerson id="a" x={200} y={900} s={0.62} L={A.L} O={A.O} expr="listen" light={[-0.6, -0.8]} look={[6, 0]} st={{ headTilt: -14, hipShift: 14, handR: [200, -820], gestR: 'open', handL: [-120, -420] }} f={f} />
        <StandingPerson id="b" x={540} y={900} s={0.62} L={M.L} O={M.O} expr="worried" light={[-0.6, -0.8]} headFlip look={[-6, 0]} st={{ headTilt: 12, chest: -6, handL: [-60, -900], gestL: 'point', handR: [80, -560], gestR: 'fist', weight: -1 }} f={f} />
        <StandingPerson id="c" x={880} y={900} s={0.62} L={COACH.L} O={COACH.O} expr="resolve" light={[-0.6, -0.8]} look={[6, 0]} st={{ walk: walkPhase(f * 3 + 40), facing: 1 }} f={f} />
        <StandingPerson id="d" x={300} y={1860} s={0.9} L={BOYS[3].L} O={BOYS[3].O} expr="moved" light={[0.6, -0.8]} look={[-4, 0]} headFlip st={{ headTilt: -10, shrug: 30, handL: [-40, -760], handR: [40, -760], gestL: 'open', gestR: 'open' }} f={f} />
        <SeatedPerson id="e" x={760} y={1800} s={0.8} L={ADULTS[6].L} O={ADULTS[6].O} pose={breathePose({ ...P_HUG, headTilt: 10 }, f, 2)} expr="listen" light={[-0.6, -0.8]} look={[4, 6]} />
      </svg>
    </AbsoluteFill>
  );
};
