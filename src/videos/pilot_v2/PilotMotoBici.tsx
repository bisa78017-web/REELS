import React from 'react';
import { AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { ArmIKV2, ChubbyHeadV2, INK_V2, LegIKV2, TorsoV2 } from '../../components/RigV2';
import { SubChunk, Subtitles } from '../../components/Subtitles';

export const PILOT_FPS = 30;
export const PILOT_FRAMES = 89; // 2.95s exact match to pilot_moto_bici.mp3!

const PILOT_SUBS: SubChunk[] = [
  { text: 'A los', startFrame: 4, endFrame: 13 },
  { text: 'dieciocho,', startFrame: 14, endFrame: 32 },
  { text: 'una moto', startFrame: 33, endFrame: 52, highlight: 'moto' },
  { text: 'contra', startFrame: 53, endFrame: 66 },
  { text: 'su bici.', startFrame: 67, endFrame: 88 },
];

/** Spinning 5- or 6-spoke thick cartoon tire with metallic rim & hubcap */
const WheelV2: React.FC<{ cx: number; cy: number; r: number; angleDeg: number; spokes?: number }> = ({
  cx,
  cy,
  r,
  angleDeg,
  spokes = 5,
}) => (
  <g transform={`translate(${cx}, ${cy})`}>
    {/* Outer thick rubber tire */}
    <circle r={r} fill="#262426" stroke={INK_V2} strokeWidth={7} />
    {/* Inner metallic rim */}
    <circle r={r * 0.66} fill="#e6e8ec" stroke={INK_V2} strokeWidth={6} />
    {/* Spinning spokes */}
    <g transform={`rotate(${angleDeg})`}>
      {Array.from({ length: spokes }).map((_, i) => {
        const a = (i / spokes) * Math.PI * 2;
        return (
          <line
            key={i}
            x1={0}
            y1={0}
            x2={Math.cos(a) * r * 0.64}
            y2={Math.sin(a) * r * 0.64}
            stroke="#5a5e66"
            strokeWidth={6}
            strokeLinecap="round"
          />
        );
      })}
    </g>
    {/* Subtle top-left rim sheen */}
    <path
      d={`M ${-r * 0.48} ${-r * 0.34} A ${r * 0.56} ${r * 0.56} 0 0 1 ${r * 0.32} ${-r * 0.46}`}
      fill="none"
      stroke="rgba(255,255,255,0.65)"
      strokeWidth={7}
      strokeLinecap="round"
    />
    {/* Center hub */}
    <circle r={r * 0.17} fill="#cfd5de" stroke={INK_V2} strokeWidth={5} />
  </g>
);

/** Continuous Parallax Street Background: Alternating Tan & Lavender Facades, Shaded Doors, Windows & Perspective Sidewalk! */
const ParallaxStreetV2: React.FC<{ scrollX: number }> = ({ scrollX }) => {
  // Repeating 1440px street block (Tan house w/ brown door + White pillar + Lavender house w/ door & blue window)
  const blockW = 1440;
  const wallOffset = -(scrollX * 0.68) % blockW;
  const tileSpacing = 330;
  const groundOffset = -scrollX % tileSpacing;

  return (
    <g>
      <defs>
        <linearGradient id="tanWallG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c4a67c" />
          <stop offset="100%" stopColor="#ddc29a" />
        </linearGradient>
        <linearGradient id="lavWallG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9f94ab" />
          <stop offset="100%" stopColor="#bfb5c9" />
        </linearGradient>
        <linearGradient id="doorWoodG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6c4524" />
          <stop offset="50%" stopColor="#865831" />
          <stop offset="100%" stopColor="#603d1f" />
        </linearGradient>
        <linearGradient id="winGlassG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d8e9f0" />
          <stop offset="100%" stopColor="#92aebd" />
        </linearGradient>
        <linearGradient id="sidewalkG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ebe6da" />
          <stop offset="100%" stopColor="#d7d0c2" />
        </linearGradient>
      </defs>

      {/* Scrolling Building Facades (0..1120 Y) */}
      {[-1, 0, 1, 2].map((idx) => {
        const bx = wallOffset + idx * blockW;
        return (
          <g key={idx} transform={`translate(${bx}, 0)`}>
            {/* Building A: Warm Tan Plaster + Rounded Brown Door + Gold Doorknob */}
            <rect x={0} y={-200} width={720} height={1320} fill="url(#tanWallG)" />
            <rect x={235} y={240} width={310} height={880} rx={22} fill="url(#doorWoodG)" stroke={INK_V2} strokeWidth={11} />
            <circle cx={492} cy={712} r={24} fill="#f2d46b" stroke={INK_V2} strokeWidth={7} />
            <circle cx={486} cy={705} r={7} fill="#fff9d6" />

            {/* White Architectural Trim Pillar separating buildings */}
            <rect x={695} y={-200} width={52} height={1320} fill="#f0ede6" stroke={INK_V2} strokeWidth={10} />

            {/* Building B: Cool Lavender-Grey Plaster + Brown Door + Soft-Lit Glass Window */}
            <rect x={747} y={-200} width={693} height={1320} fill="url(#lavWallG)" />
            <rect x={818} y={240} width={285} height={880} rx={22} fill="url(#doorWoodG)" stroke={INK_V2} strokeWidth={11} />
            <circle cx={1055} cy={712} r={23} fill="#f2d46b" stroke={INK_V2} strokeWidth={7} />
            {/* Soft-lit blue-grey window */}
            <g transform="translate(1165, 220)">
              <rect x={0} y={0} width={220} height={310} rx={12} fill="url(#winGlassG)" stroke={INK_V2} strokeWidth={11} />
              <line x1={110} y1={0} x2={110} y2={310} stroke={INK_V2} strokeWidth={8} />
              <rect x={16} y={16} width={44} height={278} fill="rgba(255,255,255,0.28)" />
            </g>
            {/* Dark vertical drainpipe on right edge */}
            <rect x={1412} y={-200} width={28} height={1320} fill="#5c606b" stroke={INK_V2} strokeWidth={8} />
          </g>
        );
      })}

      {/* Perspective Cream Sidewalk (Y = 1120 .. 1690) */}
      <rect x={-100} y={1120} width={1280} height={570} fill="url(#sidewalkG)" />
      {/* Scrolling angled sidewalk tile joints! */}
      {Array.from({ length: 7 }).map((_, i) => {
        const tx = groundOffset + i * tileSpacing;
        return (
          <line
            key={i}
            x1={tx}
            y1={1120}
            x2={tx - 110}
            y2={1690}
            stroke="rgba(75,65,55,0.22)"
            strokeWidth={9}
          />
        );
      })}
      {/* Wall-to-sidewalk baseboard shadow & crisp ink line */}
      <rect x={-100} y={1120} width={1280} height={24} fill="rgba(35,28,24,0.14)" />
      <line x1={-100} y1={1120} x2={1180} y2={1120} stroke={INK_V2} strokeWidth={11} />

      {/* Curb edge + concrete lip + dark asphalt street bottom */}
      <line x1={-100} y1={1690} x2={1180} y2={1690} stroke={INK_V2} strokeWidth={11} />
      <rect x={-100} y={1696} width={1280} height={105} fill="#c0b8a9" />
      <line x1={-100} y1={1800} x2={1180} y2={1800} stroke={INK_V2} strokeWidth={10} />
      <rect x={-100} y={1804} width={1280} height={240} fill="#46454a" />
    </g>
  );
};

/** PABLO ON HIS RED MOTORCYCLE (Real IK Leg on Footrest, Spinning 5-Spoke Wheels, Exhaust Smoke & Speed Streaks!) */
const PabloOnMotoV2: React.FC<{ x: number; y: number; wheelDeg: number; frame: number }> = ({
  x,
  y,
  wheelDeg,
  frame,
}) => {
  // Subtle lively engine rumble vibration!
  const vibeY = Math.sin(frame * 1.9) * 3.5;
  const waveAngle = Math.sin(frame * 0.42) * 28;
  const blink = (frame >= 18 && frame <= 21) || (frame >= 44 && frame <= 46);

  // Anchor coordinates in local vehicle space (origin = center of road contact line between wheels)
  const hip = { x: -24, y: -232 + vibeY };
  const footrest = { x: 46, y: -102 + vibeY };
  const shoulderL = { x: -56, y: -324 + vibeY };
  const shoulderR = { x: 26, y: -322 + vibeY };
  const gripTarget = { x: 148, y: -266 + vibeY };
  const waveTarget = { x: -168 + waveAngle * 0.5, y: -430 - Math.abs(waveAngle) * 0.4 + vibeY };

  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <linearGradient id="motoBodyG" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#df4e42" />
          <stop offset="68%" stopColor="#c93c30" />
          <stop offset="100%" stopColor="#992920" />
        </linearGradient>
        <linearGradient id="mufflerG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#cfd6de" />
          <stop offset="55%" stopColor="#939aa6" />
          <stop offset="100%" stopColor="#656b75" />
        </linearGradient>
        <radialGradient id="headlightG" cx="38%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#fffef0" />
          <stop offset="70%" stopColor="#f5ebb8" />
          <stop offset="100%" stopColor="#c7ba81" />
        </radialGradient>
      </defs>

      {/* Soft grounded shadow */}
      <ellipse cx={10} cy={12} rx={365} ry={46} fill="rgba(30,24,18,0.22)" />

      {/* Exhaust smoke puffs trailing behind muffler */}
      {[0, 1, 2, 3].map((i) => {
        const t = ((frame * 0.085 + i * 0.25) % 1);
        const px = -295 - t * 220;
        const py = -86 - Math.sin(t * Math.PI) * 34 + (i % 2) * 14;
        const pr = 20 + t * 38;
        return (
          <circle
            key={i}
            cx={px}
            cy={py}
            r={pr}
            fill="rgba(255,255,255,0.58)"
            opacity={(1 - t) * 0.72}
          />
        );
      })}

      {/* White speed lines */}
      <g stroke="rgba(255,255,255,0.82)" strokeWidth={7} strokeLinecap="round">
        <line x1={-460 - (frame % 12) * 12} y1={-170} x2={-330 - (frame % 12) * 12} y2={-170} />
        <line x1={-420 - ((frame + 5) % 12) * 12} y1={-110} x2={-310 - ((frame + 5) % 12) * 12} y2={-110} />
      </g>

      {/* Far arm waving behind torso (gentle upward cartoon arc matching p04!) */}
      <ArmIKV2 shoulder={shoulderL} target={waveTarget} L1={88} L2={84} bendDir={-1} strokeWidth={14} handR={15} />

      {/* Wheels */}
      <WheelV2 cx={-215} cy={-95} r={96} angleDeg={wheelDeg} spokes={5} />
      <WheelV2 cx={238} cy={-95} r={96} angleDeg={wheelDeg} spokes={5} />

      {/* Front angled fork & T-handlebar */}
      <g transform={`translate(0, ${vibeY})`}>
        <line x1={238} y1={-95} x2={160} y2={-278} stroke={INK_V2} strokeWidth={14} strokeLinecap="round" />
        <line x1={160} y1={-278} x2={212} y2={-360} stroke={INK_V2} strokeWidth={13} strokeLinecap="round" />
        <line x1={174} y1={-360} x2={252} y2={-360} stroke={INK_V2} strokeWidth={14} strokeLinecap="round" />

        {/* Iconic Red Trapezoid Motorcycle Fairing */}
        <path
          d="M -258 -124 L -134 -248 L 132 -248 L 222 -142 L 24 -94 L -162 -104 Z"
          fill="url(#motoBodyG)"
          stroke={INK_V2}
          strokeWidth={10}
          strokeLinejoin="round"
        />
        {/* Crisp top highlight along fairing */}
        <path d="M -120 -234 L 118 -234" stroke="rgba(255,180,165,0.45)" strokeWidth={9} strokeLinecap="round" />

        {/* Thick Black Padded Seat */}
        <rect x={-186} y={-284} width={256} height={54} rx={27} fill="#2a292d" stroke={INK_V2} strokeWidth={9} />
        <path d="M -154 -268 L 36 -268" stroke="rgba(255,255,255,0.18)" strokeWidth={8} strokeLinecap="round" />

        {/* Chrome Metallic Muffler Exhaust */}
        <rect x={-308} y={-114} width={144} height={32} rx={12} fill="url(#mufflerG)" stroke={INK_V2} strokeWidth={8} />

        {/* Glowing Round Headlight */}
        <circle cx={232} cy={-246} r={28} fill="url(#headlightG)" stroke={INK_V2} strokeWidth={8} />
      </g>

      {/* Pablo's Torso (tilted forward in leather jacket!) */}
      <TorsoV2 who="pablo" x={-26} y={-236 + vibeY} tilt={12} idPrefix="pabloMoto" />

      {/* Pablo's Near Leg with TRUE 2-Bone IK resting right on the footrest! */}
      <LegIKV2 hip={hip} foot={footrest} L1={108} L2={106} bendDir={1} strokeWidth={14} shoeAngle={4} />

      {/* Pablo's Near Arm gripping the handlebar (gentle forward arch matching p04!) */}
      <ArmIKV2 shoulder={shoulderR} target={gripTarget} L1={86} L2={84} bendDir={1} strokeWidth={14} handR={15} />

      {/* Pablo's Plump Joyful Head */}
      <ChubbyHeadV2 who="pablo" cx={14} cy={-445 + vibeY} tilt={11} blink={blink} expr="happyLaugh" idPrefix="pabloMoto" />
    </g>
  );
};

/** MARCOS ON HIS BLUE BICYCLE (TRUE Dual-Leg 2-Bone IK Pedaling Pinned to Crank Pedals + Spinning Spokes!) */
const MarcosOnBikeV2: React.FC<{ x: number; y: number; wheelDeg: number; pedalRad: number; frame: number }> = ({
  x,
  y,
  wheelDeg,
  pedalRad,
  frame,
}) => {
  // Subtle physical body effort bobbing synced to every pedal half-stroke!
  const pedalBob = Math.sin(pedalRad * 2) * 5;
  const blink = frame >= 77 && frame <= 79;

  // Exact bottom-bracket crank hub in local bicycle space
  const crank = { x: -16, y: -95 };
  const crankR = 46;
  const nearPedal = {
    x: crank.x + Math.cos(pedalRad) * crankR,
    y: crank.y + Math.sin(pedalRad) * crankR,
  };
  const farPedal = {
    x: crank.x + Math.cos(pedalRad + Math.PI) * crankR,
    y: crank.y + Math.sin(pedalRad + Math.PI) * crankR,
  };

  // Exact hip & shoulder anchors on tilted torso
  const hipFar = { x: -58, y: -252 + pedalBob };
  const hipNear = { x: -46, y: -248 + pedalBob };
  const shoulderBack = { x: -72, y: -346 + pedalBob };
  const shoulderFront = { x: 24, y: -336 + pedalBob };
  const barGrip = { x: 148, y: -288 + pedalBob * 0.2 };
  const backHand = { x: -196, y: -318 + Math.sin(pedalRad) * 14 + pedalBob };

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Soft grounded shadow */}
      <ellipse cx={6} cy={12} rx={340} ry={44} fill="rgba(30,24,18,0.22)" />

      {/* Far arm stretching back for balance (gentle upward arch matching su bici!) */}
      <ArmIKV2 shoulder={shoulderBack} target={backHand} L1={78} L2={74} bendDir={1} strokeWidth={14} handR={15} />

      {/* FAR LEG (behind bike frame) — TRUE 2-BONE IK PINNED TO FAR PEDAL! */}
      <LegIKV2 hip={hipFar} foot={farPedal} L1={108} L2={108} bendDir={1} strokeWidth={13} dim />

      {/* Wheels (6 spinning spokes!) */}
      <WheelV2 cx={-216} cy={-96} r={96} angleDeg={wheelDeg} spokes={6} />
      <WheelV2 cx={216} cy={-96} r={96} angleDeg={wheelDeg} spokes={6} />

      {/* Classic Sky-Blue Tubular Steel Diamond Frame (double-stroked crisp cel tubes!) */}
      <g strokeLinecap="round" strokeLinejoin="round">
        {/* Crank arm to far pedal */}
        <line x1={crank.x} y1={crank.y} x2={farPedal.x} y2={farPedal.y} stroke="#4a4e57" strokeWidth={9} />

        {/* Outer dark outlines of diamond tubes */}
        <g stroke={INK_V2} strokeWidth={24} fill="none">
          <line x1={-216} y1={-96} x2={-16} y2={-95} />
          <line x1={-216} y1={-96} x2={-78} y2={-246} />
          <line x1={-78} y1={-246} x2={-16} y2={-95} />
          <line x1={-78} y1={-246} x2={156} y2={-246} />
          <line x1={-16} y1={-95} x2={156} y2={-246} />
        </g>
        {/* Inner sky-blue steel tube fill */}
        <g stroke="#68a7cf" strokeWidth={13} fill="none">
          <line x1={-216} y1={-96} x2={-16} y2={-95} />
          <line x1={-216} y1={-96} x2={-78} y2={-246} />
          <line x1={-78} y1={-246} x2={-16} y2={-95} />
          <line x1={-78} y1={-246} x2={156} y2={-246} />
          <line x1={-16} y1={-95} x2={156} y2={-246} />
        </g>

        {/* Front black fork + handlebar stem + T-bar */}
        <line x1={216} y1={-96} x2={144} y2={-344} stroke={INK_V2} strokeWidth={14} />
        <line x1={118} y1={-344} x2={198} y2={-344} stroke={INK_V2} strokeWidth={15} />

        {/* Saddle post & black bicycle seat */}
        <line x1={-78} y1={-246} x2={-92} y2={-278} stroke={INK_V2} strokeWidth={13} />
        <ellipse cx={-92} cy={-276} rx={42} ry={15} fill="#2a292d" stroke={INK_V2} strokeWidth={8} />

        {/* Central crank chainring + near crank arm */}
        <circle cx={crank.x} cy={crank.y} r={22} fill="#8a929e" stroke={INK_V2} strokeWidth={6} />
        <line x1={crank.x} y1={crank.y} x2={nearPedal.x} y2={nearPedal.y} stroke={INK_V2} strokeWidth={9} />
      </g>

      {/* Marcos's Tilted Yellow Shirt Torso (with glossy white highlight + pocket!) */}
      <TorsoV2 who="marcos" x={-40} y={-246 + pedalBob} tilt={16} idPrefix="marcosBike" />

      {/* NEAR LEG (in front of frame!) — TRUE 2-BONE IK PINNED 100% TO NEAR PEDAL! */}
      <LegIKV2 hip={hipNear} foot={nearPedal} L1={108} L2={108} bendDir={1} strokeWidth={14} />

      {/* Near arm gripping handlebar (gentle forward arch matching su bici!) */}
      <ArmIKV2 shoulder={shoulderFront} target={barGrip} L1={84} L2={82} bendDir={1} strokeWidth={14} handR={15} />

      {/* Marcos's Plump Peach Head with Tired Droopy Eyes */}
      <ChubbyHeadV2 who="marcos" cx={12} cy={-452 + pedalBob} tilt={14} blink={blink} expr="tiredPedal" idPrefix="marcosBike" />
    </g>
  );
};

export const PilotMotoBici: React.FC = () => {
  const frame = useCurrentFrame(); // 0..88

  // Smooth continuous street scroll velocity: fast with Pablo on moto -> eases slightly slower with Marcos pedaling!
  const scrollX =
    frame < 56
      ? frame * 46
      : 56 * 46 + (frame - 56) * 26;

  // Pablo stays hero-centered until f46, then rockets off the right edge leaving speed streaks & exhaust!
  const pabloX =
    frame < 46
      ? 520 + Math.sin(frame * 0.14) * 14
      : interpolate(frame, [46, 60], [520, 1520], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.in(Easing.cubic),
        });

  // Marcos enters smoothly from the left right as Pablo zooms away ("contra su bici.")!
  const marcosX = interpolate(frame, [52, 68, 88], [-320, 505, 555], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // Wheel & pedal kinematics tied directly to real motion!
  const motoWheelDeg = frame * 28;
  const bikeWheelDeg = frame * 16;
  const pedalRad = frame * 0.34; // ~1.6 full crank revolutions per second!

  // Dynamic living camera (hero 1:1 scale filling ~84% width matching p04 & su bici!)
  const camZoom = interpolate(frame, [0, 44, 58, 88], [1.20, 1.27, 1.19, 1.27], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.sin),
  });
  const camY = interpolate(frame, [0, 44, 58, 88], [1165, 1145, 1165, 1145], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Big burst of white speed streaks + smoke right as Pablo leaves Marcos in the dust (f48..f66)!
  const dustAlpha = interpolate(frame, [46, 54, 66], [0, 0.85, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#262426', overflow: 'hidden' }}>
      <Audio src={staticFile('audio/pilot_moto_bici.mp3')} />

      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          transformOrigin: '0 0',
          transform: `translate(540px, 960px) scale(${camZoom}) translate(-540px, ${-camY}px)`,
        }}
      >
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: 'visible' }}>
          <ParallaxStreetV2 scrollX={scrollX} />

          {/* Transition exhaust cloud & horizontal speed streaks when Pablo leaves Marcos behind! */}
          {dustAlpha > 0.01 && (
            <g opacity={dustAlpha}>
              {[520, 650, 790, 930].map((cx, i) => (
                <circle
                  key={i}
                  cx={cx - (frame - 48) * 14}
                  cy={1380 + (i % 2) * 28}
                  r={52 + (i % 3) * 18}
                  fill="rgba(255,255,255,0.42)"
                />
              ))}
              <g stroke="rgba(255,255,255,0.88)" strokeWidth={8} strokeLinecap="round">
                <line x1={480} y1={1050} x2={1080} y2={1050} />
                <line x1={380} y1={1130} x2={1080} y2={1130} />
                <line x1={420} y1={1220} x2={1080} y2={1220} />
                <line x1={320} y1={1310} x2={1080} y2={1310} />
              </g>
            </g>
          )}

          {/* Pablo zooming ahead on Red Motorcycle */}
          {pabloX < 1500 && <PabloOnMotoV2 x={pabloX} y={1440} wheelDeg={motoWheelDeg} frame={frame} />}

          {/* Marcos pedaling furiously with REAL 2-Bone IK on Blue Bicycle */}
          {frame >= 50 && (
            <MarcosOnBikeV2 x={marcosX} y={1450} wheelDeg={bikeWheelDeg} pedalRad={pedalRad} frame={frame} />
          )}
        </svg>
      </div>

      {/* Subtle warm film vignette matching original! */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 52%, rgba(20,16,12,0.28) 100%)',
          pointerEvents: 'none',
        }}
      />

      <Subtitles chunks={PILOT_SUBS} />
    </AbsoluteFill>
  );
};
