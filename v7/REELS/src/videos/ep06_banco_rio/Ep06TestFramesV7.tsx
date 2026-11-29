// SHADO CLIPS V7 — Ep06 "Banco Río" art test: frame 0 = 3/4 close-up under the desk, frame 1 = wide with husband + employee.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { DepthBG, DepthFG, DepthMG, DepthStageV6 } from '../../v6/DepthStageV6';
import { DefsV7, MatteGrain } from '../../v7/GeometryV7';
import { EMPLOYEE, HUSBAND, MARIA, OUT_EMPLOYEE, OUT_HUSBAND, OUT_MARIA, Pose7, SeatedPerson } from '../../v7/RigV7';
import { HallBG, HallCounter, HallFG, HallLight, UnderDeskBG, UnderDeskFG, UnderDeskLight } from '../../v7/BankSetsV7';
import { Tube } from '../../v7/GeometryV7';
import { RestHand } from '../../v7/RigV7';

const POSE_MARIA_HUG: Pose7 = {
  hipL: [-60, -58], hipR: [60, -58], kneeL: [-84, -262], kneeR: [38, -276], ankleL: [-108, -40], ankleR: [50, -40],
  shL: [-104, -410], shR: [100, -410], elL: [-152, -250], elR: [128, -244], wrL: [-48, -292], wrR: [6, -298],
  headAt: [-14, -684], headTilt: -4, hands: 'clasp',
};

const ShotCloseUp: React.FC = () => {
  const p = 'e6a';
  const light: [number, number] = [0.92, -0.35];
  return (
    <DepthStageV6 idPrefix={p} keys={[{ f: 0, x: 545, y: 900, zoom: 1.3 }]} livingDrift={0} vignette={0.36}>
      <DefsV7 p={p} />
      <DepthBG depth={0.4}><UnderDeskBG p={p} /></DepthBG>
      <DepthMG>
        {/* her handbag on the floor beside her */}
        <g transform="translate(150,1640)">
          <path d="M-110,0 C-120,-120 -90,-170 0,-176 C90,-170 120,-120 110,0 Z" fill="#7a3b2c" stroke="#2b1b16" strokeWidth={6} />
          <path d="M-60,-170 C-50,-260 50,-260 60,-170" fill="none" stroke="#2b1b16" strokeWidth={10} />
          <path d="M-100,-20 C-104,-100 -80,-150 -20,-160" fill="none" stroke="#a65a44" strokeWidth={8} opacity={0.7} />
        </g>
        <SeatedPerson id="mvA" x={560} y={1938} s={1.62} L={MARIA} O={OUT_MARIA} pose={POSE_MARIA_HUG} expr="worried" look={[-9, -3]} light={light} />
        <UnderDeskLight p={p} />
      </DepthMG>
      <DepthFG depth={1.58}><UnderDeskFG p={p} /></DepthFG>
      <MatteGrain p={p} o={0.05} />
    </DepthStageV6>
  );
};

const ShotWide: React.FC = () => {
  const p = 'e6b';
  const light: [number, number] = [-0.86, -0.5];
  const husbandPose: Pose7 = {
    hipL: [-64, -60], hipR: [64, -60], kneeL: [-150, -250], kneeR: [96, -236], ankleL: [-176, -38], ankleR: [140, -34],
    shL: [-110, -414], shR: [110, -414], elL: [-188, -290], elR: [196, -322], wrL: [-140, -266], wrR: [262, -300],
    headAt: [6, -686], headTilt: 5, hands: 'kneeRest', armRBehind: true,
  };
  const employeePose: Pose7 = {
    hipL: [-66, -60], hipR: [66, -60], kneeL: [-124, -296], kneeR: [116, -292], ankleL: [-128, -40], ankleR: [124, -40],
    shL: [-106, -414], shR: [106, -414], elL: [-118, -336], elR: [112, -334], wrL: [-34, -262], wrR: [34, -264],
    headAt: [-10, -684], headTilt: -9, hands: 'hang',
  };
  const mariaPose: Pose7 = { ...POSE_MARIA_HUG, headTilt: -7, headAt: [-18, -688] };
  return (
    <DepthStageV6 idPrefix={p} keys={[{ f: 0, x: 560, y: 1180, zoom: 1.34 }]} livingDrift={0} vignette={0.3}>
      <DefsV7 p={p} />
      <DepthBG depth={0.4}><HallBG p={p} /></DepthBG>
      <DepthMG>
        <HallCounter p={p} />
        <g transform="translate(0,2792) scale(1,-1)" opacity={0.11} filter={`url(#${p}_dof9)`}>
          <SeatedPerson id="husR" x={292} y={1392} s={0.53} L={HUSBAND} O={OUT_HUSBAND} pose={husbandPose} expr="calmConcern" light={light} headFlip />
          <SeatedPerson id="mvR" x={548} y={1388} s={0.5} L={MARIA} O={OUT_MARIA} pose={mariaPose} expr="worried" light={light} />
          <SeatedPerson id="empR" x={820} y={1394} s={0.5} L={EMPLOYEE} O={OUT_EMPLOYEE} pose={employeePose} expr="downcast" light={light} />
        </g>
        {/* soft cast shadows of the three on the counter front (light from the left) */}
        <g filter={`url(#${p}_soft)`} opacity={0.42}>
          <ellipse cx={380} cy={1160} rx={120} ry={150} fill="#1b1014" />
          <ellipse cx={640} cy={1150} rx={110} ry={160} fill="#1b1014" />
          <ellipse cx={900} cy={1160} rx={110} ry={150} fill="#1b1014" />
        </g>
        <SeatedPerson id="hus" x={292} y={1392} s={0.53} L={HUSBAND} O={OUT_HUSBAND} pose={husbandPose} expr="calmConcern" look={[-8, 3]} light={light} headFlip />
        <SeatedPerson id="mvB" x={548} y={1388} s={0.5} L={MARIA} O={OUT_MARIA} pose={mariaPose} expr="worried" look={[-10, 1]} light={light} />
        {/* husband reaches over: a steadying hand on her near shoulder (drawn after her) */}
        <g transform="translate(292,1392) scale(0.53)">
          <Tube pts={[[100, -380, 37], [196, -322, 33], [262, -300, 29]]} fill={OUT_HUSBAND.top} shade={OUT_HUSBAND.topShade} light={OUT_HUSBAND.topLight} L={light} sw={5.5} />
          <Tube pts={[[262, -300, 29], [318, -350, 26], [370, -392, 22]]} fill={OUT_HUSBAND.top} shade={OUT_HUSBAND.topShade} light={OUT_HUSBAND.topLight} L={light} sw={5.5} />
          <RestHand x={392} y={-404} rot={-28} s={0.92} c={HUSBAND.skin} sh={HUSBAND.skinShade} lt={HUSBAND.skinLight} />
        </g>
        <SeatedPerson id="emp" x={820} y={1394} s={0.5} L={EMPLOYEE} O={OUT_EMPLOYEE} pose={employeePose} expr="downcast" look={[-4, 9]} light={light} />
        <HallLight p={p} />
      </DepthMG>
      <DepthFG depth={1.58}><HallFG p={p} /></DepthFG>
      <MatteGrain p={p} o={0.05} />
    </DepthStageV6>
  );
};

export const Ep06TestFramesV7: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ backgroundColor: '#14100f' }}>{f === 0 ? <ShotCloseUp /> : <ShotWide />}</AbsoluteFill>;
};
