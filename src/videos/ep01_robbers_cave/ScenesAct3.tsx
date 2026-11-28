import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { Camera2D } from '../../components/Camera2D';
import { INK_V2 } from '../../components/RigV2';
import { CampCharacter } from './RobbersRig';
import { CampBus1954, FoodTruckMud, PineForestBg } from './CampProps';

/** SCENE 9 (1680–1874 | 56.00–62.45s): Sherif Secretly Blocks Water Valve -> Dry Faucet -> Truck Stuck in Mud! */
export const Scene09Sabotage: React.FC = () => {
  const frame = useCurrentFrame(); // 0..194
  const isTruck = frame >= 122;

  if (!isTruck) {
    const valveRot = interpolate(frame, [45, 92], [0, 320], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const dropY = interpolate(frame, [90, 122], [1165, 1345], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

    return (
      <Camera2D
        keys={[
          { f: 0,   x: 540, y: 980, zoom: 1.04 },
          { f: 78,  x: 610, y: 970, zoom: 1.24 }, // Close on Sherif shutting red valve!
          { f: 122, x: 640, y: 980, zoom: 1.32 },
        ]}
        kicks={[{ f: 52, amp: 10, dur: 10 }]}
        vignette={0.32}
      >
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: 'visible' }}>
          <PineForestBg mood="dusk" scrollX={frame * 0.8} groundY={1310} idPrefix="s09_w" />

          {/* Big Camp Steel Water Tank & Pipe */}
          <rect x={540} y={560} width={380} height={460} rx={24} fill="#7d8c99" stroke={INK_V2} strokeWidth={10} />
          <text x={730} y={760} textAnchor="middle" fontSize={48} fontWeight={900} fill="#ffffff" fontFamily="Arial, sans-serif">
            AGUA
          </text>
          <rect x={685} y={1020} width={78} height={310} fill="#63707a" stroke={INK_V2} strokeWidth={9} />
          {/* Faucet spout on right */}
          <path d="M 763 1110 L 875 1110 Q 905 1110 905 1148 L 905 1170" fill="none" stroke="#63707a" strokeWidth={28} strokeLinecap="round" />
          <path d="M 763 1110 L 875 1110 Q 905 1110 905 1148 L 905 1170" fill="none" stroke={INK_V2} strokeWidth={7} strokeLinecap="round" />
          {/* Last lonely water drop */}
          {frame >= 88 && (
            <path d={`M 905 ${dropY - 22} C 918 ${dropY - 4} 918 ${dropY + 12} 905 ${dropY + 12} C 892 ${dropY + 12} 892 ${dropY - 4} 905 ${dropY - 22} Z`} fill="#6ec6ff" stroke={INK_V2} strokeWidth={5} />
          )}

          {/* Rotating Red Metal Valve Wheel! */}
          <g transform={`translate(724, 1135) rotate(${valveRot})`}>
            <circle r={66} fill="none" stroke="#d13b2e" strokeWidth={22} />
            <circle r={66} fill="none" stroke={INK_V2} strokeWidth={6} />
            <line x1={-60} y1={0} x2={60} y2={0} stroke="#d13b2e" strokeWidth={16} />
            <line x1={0} y1={-60} x2={0} y2={60} stroke="#d13b2e" strokeWidth={16} />
            <circle r={18} fill="#cfd8dc" stroke={INK_V2} strokeWidth={6} />
          </g>

          {/* Dr. Sherif secretly closing the valve */}
          <CampCharacter role="sherif" hair="sherifGray" x={455} y={1390} scale={1.06} expr="sneaky" pose="stand" lookX={0.8} skinTone="warm" idPrefix="s09_sh" seed={28} />
        </svg>
      </Camera2D>
    );
  }

  // FOOD TRUCK STUCK IN MUD (122..194)
  const lf = frame - 122;
  return (
    <Camera2D
      keys={[
        { f: 122, x: 540, y: 1020, zoom: 1.06 },
        { f: 194, x: 540, y: 1000, zoom: 1.18 },
      ]}
      kicks={[{ f: 132, amp: 14, dur: 12 }]}
      vignette={0.28}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: 'visible' }}>
        <PineForestBg mood="dusk" scrollX={260} groundY={1260} idPrefix="s09_t" />
        {/* Deep Brown Mud Pit */}
        <ellipse cx={540} cy={1425} rx={470} ry={108} fill="#6b4423" stroke={INK_V2} strokeWidth={9} />
        <ellipse cx={520} cy={1435} rx={360} ry={66} fill="#543318" />
        {/* Tilted Provision Truck Spinning Wheels in Mud! */}
        <FoodTruckMud x={545} y={1425} tilt={-8 + Math.sin(lf * 0.9) * 1.6} wheelDeg={lf * 36} mudSplash scale={1.14} />
      </svg>
    </Camera2D>
  );
};

/** SCENE 10 (1874–1932 | 62.45–64.40s): DRAMATIC SILENCE DROP — "Nadie podía ganar esa sed." */
export const Scene10ThirstSilence: React.FC = () => {
  const frame = useCurrentFrame(); // 0..58
  return (
    <Camera2D
      keys={[
        { f: 0,  x: 540, y: 980, zoom: 1.14 },
        { f: 58, x: 540, y: 960, zoom: 1.24 },
      ]}
      vignette={0.3}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: 'visible' }}>
        <PineForestBg mood="hotSun" scrollX={frame * 0.6} groundY={1290} idPrefix="s10" />
        {/* Shimmering Heat Waves */}
        {[580, 670, 760].map((hy, i) => (
          <path
            key={i}
            d={`M 160 ${hy} Q 350 ${hy - 22 + Math.sin(frame * 0.25 + i) * 12} 540 ${hy} T 920 ${hy}`}
            fill="none"
            stroke="rgba(255,250,210,0.52)"
            strokeWidth={8}
            strokeLinecap="round"
          />
        ))}
        {/* Rattler & Eagle boy side-by-side panting thirsty with empty upside-down canteens! */}
        <CampCharacter role="rattler" hair="brownWave" x={335} y={1380} scale={1.08} expr="thirsty" pose="thirstyHold" sweat lookX={0.6} skinTone="peach" idPrefix="s10_r" seed={29} />
        <CampCharacter role="eagle" hair="blondeScallop" x={745} y={1380} scale={1.08} flip expr="thirsty" pose="thirstyHold" sweat lookX={-0.6} skinTone="warm" idPrefix="s10_e" seed={30} />
      </svg>
    </Camera2D>
  );
};

/** SCENE 11 (1932–2112 | 64.40–70.40s): CLIMAX — BOTH TEAMS PULLING TOGETHER ON THE SAME ROPE + WATER RESTORED! */
export const Scene11PullTogether: React.FC = () => {
  const frame = useCurrentFrame(); // 0..180
  const isWaterSplash = frame >= 134;

  if (!isWaterSplash) {
    const truckPullX = interpolate(frame, [0, 134], [0, 290], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    });
    const truckTilt = interpolate(frame, [0, 95], [-9, 0], { extrapolateRight: 'clamp' });
    const pullPh = frame * 0.36;

    return (
      <Camera2D
        keys={[
          { f: 0,   x: 560, y: 1020, zoom: 1.02 },
          { f: 80,  x: 680, y: 1010, zoom: 1.08 },
          { f: 134, x: 760, y: 1000, zoom: 1.12 },
        ]}
        vignette={0.2}
      >
        <svg width={1400} height={1920} viewBox="0 0 1400 1920" style={{ overflow: 'visible' }}>
          <PineForestBg mood="day" scrollX={truckPullX * 0.6} groundY={1270} idPrefix="s11_p" />

          {/* Mud Pit behind truck */}
          <ellipse cx={260} cy={1425} rx={300} ry={80} fill="#6b4423" stroke={INK_V2} strokeWidth={8} />

          {/* Provision Truck pulling FREE out of mud! */}
          <FoodTruckMud x={260 + truckPullX} y={1420} tilt={truckTilt} wheelDeg={frame * 14} mudSplash={frame < 75} scale={0.94} />

          {/* SAME TUG-OF-WAR ROPE tied from truck front bumper right through ALL 4 boys' gripping hands! */}
          <line
            x1={490 + truckPullX}
            y1={1366}
            x2={1220 + truckPullX * 0.6}
            y2={1260 + Math.sin(pullPh) * 4}
            stroke="#c99b53"
            strokeWidth={20}
          />
          <line
            x1={490 + truckPullX}
            y1={1366}
            x2={1220 + truckPullX * 0.6}
            y2={1260 + Math.sin(pullPh) * 4}
            stroke={INK_V2}
            strokeWidth={5}
            strokeDasharray="16 12"
          />

          {/* RED RATTLERS & BLUE EAGLES ALTERNATING SIDE-BY-SIDE PULLING TOGETHER (TRUE 2-Bone IK leaning back away from truck!) */}
          <CampCharacter role="rattler" hair="brownWave" x={665 + truckPullX * 0.6} y={1425} scale={0.92} flip expr="effort" pose="tugPull" pullPhase={pullPh} sweat skinTone="peach" idPrefix="s11_r1" seed={31} />
          <CampCharacter role="eagle" hair="blondeScallop" x={815 + truckPullX * 0.6} y={1425} scale={0.92} flip expr="effort" pose="tugPull" pullPhase={pullPh + 0.3} sweat skinTone="warm" idPrefix="s11_e1" seed={32} />
          <CampCharacter role="rattler" hair="capRed" x={965 + truckPullX * 0.6} y={1425} scale={0.92} flip expr="happy" pose="tugPull" pullPhase={pullPh + 0.6} skinTone="tan" idPrefix="s11_r2" seed={33} />
          <CampCharacter role="eagle" hair="darkMessy" x={1115 + truckPullX * 0.6} y={1425} scale={0.92} flip expr="happy" pose="tugPull" pullPhase={pullPh + 0.9} skinTone="peach" idPrefix="s11_e2" seed={34} />
        </svg>
      </Camera2D>
    );
  }

  // WATER RESTORED CELEBRATION (134..180)!
  const lf = frame - 134;
  return (
    <Camera2D
      keys={[
        { f: 134, x: 540, y: 980, zoom: 1.08 },
        { f: 180, x: 540, y: 960, zoom: 1.16 },
      ]}
      vignette={0.18}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: 'visible' }}>
        <PineForestBg mood="day" scrollX={300} groundY={1290} idPrefix="s11_w" />
        {/* Sparkling Blue Water Gushing From Restored Pipe! */}
        <rect x={495} y={1140} width={90} height={240} fill="#63707a" stroke={INK_V2} strokeWidth={8} />
        <path
          d={`M 540 1140 C ${480 - Math.sin(lf * 0.6) * 20} 820 ${600 + Math.cos(lf * 0.6) * 20} 820 540 1140`}
          fill="#5ec6ff"
          stroke={INK_V2}
          strokeWidth={7}
        />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const t = ((lf * 0.08 + i * 0.17) % 1);
          const ang = -Math.PI * 0.8 + i * 0.32;
          return (
            <circle
              key={i}
              cx={540 + Math.cos(ang) * t * 240}
              cy={1020 + Math.sin(ang) * t * 220 + t * t * 180}
              r={12 + (1 - t) * 10}
              fill="#99e2ff"
              stroke={INK_V2}
              strokeWidth={4}
            />
          );
        })}
        {/* Rattler & Eagle celebrating together! */}
        <CampCharacter role="rattler" hair="brownWave" x={275} y={1395} scale={1.0} expr="laugh" pose="wave" skinTone="peach" idPrefix="s11_c1" seed={35} />
        <CampCharacter role="eagle" hair="blondeScallop" x={805} y={1395} scale={1.0} flip expr="laugh" pose="wave" skinTone="warm" idPrefix="s11_c2" seed={36} />
      </svg>
    </Camera2D>
  );
};

/** SCENE 12 (2112–2458 | 70.40–81.92s): Golden Friends Walk -> Realistic Conflict Theory Infographic + Bus Home! */
export const Scene12Conclusion: React.FC = () => {
  const frame = useCurrentFrame(); // 0..346
  const isConcept = frame >= 122;

  if (!isConcept) {
    return (
      <Camera2D
        keys={[
          { f: 0,   x: 540, y: 990, zoom: 1.06 },
          { f: 122, x: 540, y: 970, zoom: 1.16 },
        ]}
        vignette={0.22}
      >
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: 'visible' }}>
          <PineForestBg mood="golden" scrollX={frame * 16} groundY={1290} idPrefix="s12_g" />
          {/* Same Rattler & Eagle boy walking side-by-side smiling as friends with TRUE 2-Bone IK! */}
          <CampCharacter role="rattler" hair="brownWave" x={375} y={1395} scale={1.02} expr="happy" pose="walk" walkPhase={frame * 0.24} lookX={0.5} skinTone="peach" idPrefix="s12_f1" seed={37} />
          <CampCharacter role="eagle" hair="blondeScallop" x={695} y={1395} scale={1.02} expr="laugh" pose="walk" walkPhase={frame * 0.24 + 1.2} lookX={-0.5} skinTone="warm" idPrefix="s12_f2" seed={38} />
        </svg>
      </Camera2D>
    );
  }

  // PSYCHOLOGY CONCEPT BOARD: TEORÍA DEL CONFLICTO REALISTA + BUS DRIVING HOME! (122..346)
  const lf = frame - 122;
  const cardPop = interpolate(lf, [0, 18], [0.82, 1], { extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.4)) });
  const shiftCommon = interpolate(lf, [92, 124], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const busOutX = interpolate(lf, [110, 224], [-320, 1280], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <Camera2D
      keys={[
        { f: 122, x: 540, y: 950, zoom: 1.0 },
        { f: 346, x: 540, y: 940, zoom: 1.05 },
      ]}
      vignette={0.24}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: 'visible' }}>
        <PineForestBg mood="golden" scrollX={400 + lf * 2.2} groundY={1290} idPrefix="s12_end" />

        {/* Yellow School Bus Driving Home Together in Background */}
        {lf > 100 && <CampBus1954 x={busOutX} y={1395} wheelDeg={lf * 18} scale={0.78} />}

        {/* Animated Psychology Concept Board (Upper-Middle Safe Zone, NEVER overlaps subtitles at 79.5%!) */}
        <g transform={`translate(540, 680) scale(${cardPop})`}>
          <rect x={-430} y={-270} width={860} height={510} rx={32} fill="#fdf9ef" stroke={INK_V2} strokeWidth={11} />
          <rect x={-430} y={-270} width={860} height={116} rx={28} fill="#26221e" stroke={INK_V2} strokeWidth={8} />
          <text x={0} y={-196} textAnchor="middle" fontSize={40} fontWeight={900} fill="#ffe047" fontFamily="Arial, sans-serif">
            TEORÍA DEL CONFLICTO REALISTA
          </text>

          {/* Row 1: COMPETENCIA -> ENEMIGOS */}
          <g transform="translate(0, -68)" opacity={1 - shiftCommon * 0.45}>
            <rect x={-370} y={-48} width={310} height={96} rx={18} fill="#d13b2e" stroke={INK_V2} strokeWidth={7} />
            <text x={-215} y={12} textAnchor="middle" fontSize={34} fontWeight={900} fill="#ffffff" fontFamily="Arial, sans-serif">
              COMPETENCIA
            </text>
            <path d="M -32 0 L 38 0 M 14 -24 L 42 0 L 14 24" fill="none" stroke={INK_V2} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
            <rect x={60} y={-48} width={310} height={96} rx={18} fill="#4a4e57" stroke={INK_V2} strokeWidth={7} />
            <text x={215} y={12} textAnchor="middle" fontSize={34} fontWeight={900} fill="#ffe047" fontFamily="Arial, sans-serif">
              ENEMIGOS
            </text>
          </g>

          {/* Row 2: META COMÚN -> ALIADOS (lights up warmly!) */}
          <g transform={`translate(0, 108) scale(${0.92 + shiftCommon * 0.1})`} opacity={0.35 + shiftCommon * 0.65}>
            <rect x={-370} y={-48} width={310} height={96} rx={18} fill="#2b61b0" stroke={INK_V2} strokeWidth={7} />
            <text x={-215} y={12} textAnchor="middle" fontSize={34} fontWeight={900} fill="#ffffff" fontFamily="Arial, sans-serif">
              META COMÚN
            </text>
            <path d="M -32 0 L 38 0 M 14 -24 L 42 0 L 14 24" fill="none" stroke={INK_V2} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
            <rect x={60} y={-48} width={310} height={96} rx={18} fill="#3d8b52" stroke={INK_V2} strokeWidth={7} />
            <text x={215} y={12} textAnchor="middle" fontSize={34} fontWeight={900} fill="#ffe047" fontFamily="Arial, sans-serif">
              ALIADOS
            </text>
          </g>
        </g>

        {/* Dr. Muzafer Sherif thoughtfully concluding on lower left */}
        <CampCharacter role="sherif" hair="sherifGray" x={235} y={1420} scale={0.96} expr="thoughtful" pose="clipboard" lookX={0.5} skinTone="warm" idPrefix="s12_sh" seed={39} />
      </svg>
    </Camera2D>
  );
};
