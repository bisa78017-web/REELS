import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { Camera2D } from '../../components/Camera2D';
import { INK_V2 } from '../../components/RigV2';
import { CampCharacter } from './RobbersRig';
import { PineForestBg, TeamFlag, WoodenCabin } from './CampProps';

/** SCENE 4 (1005–1317 | 33.50–43.90s): Sherif's Tournament — Trophy + Baseball + Fierce Tug-of-War IK! */
export const Scene04Tournament: React.FC = () => {
  const frame = useCurrentFrame(); // 0..312
  const phase = frame < 96 ? 'trophy' : frame < 156 ? 'baseball' : 'tug';

  if (phase === 'trophy') {
    return (
      <Camera2D
        keys={[
          { f: 0,  x: 540, y: 960, zoom: 1.04 },
          { f: 96, x: 540, y: 940, zoom: 1.18 },
        ]}
        vignette={0.22}
      >
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: 'visible' }}>
          <PineForestBg mood="day" scrollX={frame * 1.4} groundY={1310} idPrefix="s04_tr" />

          {/* Rotating Sunburst behind Golden Trophy */}
          <g transform={`translate(640, 860) rotate(${frame * 1.5})`} opacity={0.35}>
            {Array.from({ length: 10 }).map((_, i) => (
              <polygon key={i} points="0,0 -26,-340 26,-340" fill="#ffe066" transform={`rotate(${i * 36})`} />
            ))}
          </g>

          {/* Dr. Sherif blowing whistle with expanding sound rings */}
          <CampCharacter role="sherif" hair="sherifGray" x={270} y={1395} scale={1.08} expr="calm" pose="whistle" skinTone="warm" idPrefix="s04_sh" seed={12} />
          {[0, 1, 2].map((i) => {
            const t = ((frame * 0.1 + i * 0.33) % 1);
            return (
              <path
                key={i}
                d={`M ${390 + t * 110} ${930 - t * 40} Q ${420 + t * 130} 960 ${390 + t * 110} ${990 + t * 40}`}
                fill="none"
                stroke="#ffffff"
                strokeWidth={7}
                opacity={1 - t}
              />
            );
          })}

          {/* Golden Camp Trophy on Pedestal ("SOLO 1 GANADOR") */}
          <g transform="translate(690, 1390)">
            <rect x={-135} y={-190} width={270} height={190} rx={12} fill="#7a4f2b" stroke={INK_V2} strokeWidth={9} />
            <rect x={-155} y={-210} width={310} height={32} rx={8} fill="#9c6a3e" stroke={INK_V2} strokeWidth={8} />
            <rect x={-110} y={-125} width={220} height={64} rx={10} fill="#d13b2e" stroke={INK_V2} strokeWidth={6} />
            <text x={0} y={-84} textAnchor="middle" fontSize={26} fontWeight={900} fill="#ffe047" fontFamily="Arial, sans-serif">
              SOLO 1 GANADOR
            </text>
            {/* Trophy Cup */}
            <g transform={`translate(0, ${-215 + Math.sin(frame * 0.18) * 6})`}>
              <rect x={-64} y={-24} width={128} height={24} rx={6} fill="#3d2c1d" stroke={INK_V2} strokeWidth={7} />
              <rect x={-16} y={-88} width={32} height={66} fill="#f2bf30" stroke={INK_V2} strokeWidth={7} />
              <path d="M -88 -236 L 88 -236 C 84 -128 46 -84 0 -84 C -46 -84 -84 -128 -88 -236 Z" fill="#ffd647" stroke={INK_V2} strokeWidth={9} />
              {/* Handles */}
              <path d="M -84 -214 C -132 -214 -132 -140 -66 -140" fill="none" stroke="#f2bf30" strokeWidth={14} strokeLinecap="round" />
              <path d="M 84 -214 C 132 -214 132 -140 66 -140" fill="none" stroke="#f2bf30" strokeWidth={14} strokeLinecap="round" />
              <path d="M -52 -212 L -34 -124" stroke="rgba(255,255,255,0.6)" strokeWidth={12} strokeLinecap="round" />
            </g>
          </g>
        </svg>
      </Camera2D>
    );
  }

  if (phase === 'baseball') {
    const lf = frame - 96; // 0..60
    const ballX = interpolate(lf, [0, 22, 60], [820, 380, 1280]);
    const ballY = interpolate(lf, [0, 22, 60], [1160, 1140, 620]);
    return (
      <Camera2D
        keys={[
          { f: 96,  x: 540, y: 1020, zoom: 1.08 },
          { f: 156, x: 580, y: 980,  zoom: 1.16 },
        ]}
        vignette={0.22}
      >
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: 'visible' }}>
          <PineForestBg mood="day" scrollX={lf * 14} groundY={1270} idPrefix="s04_bb" />
          <ellipse cx={540} cy={1420} rx={480} ry={90} fill="#c4a678" stroke={INK_V2} strokeWidth={7} />
          <CampCharacter role="rattler" hair="capRed" x={270} y={1420} scale={1.06} expr="effort" pose="batSwing" skinTone="peach" idPrefix="s04_bat" seed={13} />
          <CampCharacter role="eagle" hair="capBlue" x={820} y={1410} scale={1.0} flip expr="angry" pose="stand" skinTone="warm" idPrefix="s04_pit" seed={14} />
          {/* Flying baseball with speed trail */}
          <line x1={ballX - 110} y1={ballY + 35} x2={ballX} y2={ballY} stroke="rgba(255,255,255,0.8)" strokeWidth={12} strokeLinecap="round" />
          <circle cx={ballX} cy={ballY} r={22} fill="#ffffff" stroke={INK_V2} strokeWidth={6} />
          <path d={`M ${ballX - 10} ${ballY - 14} Q ${ballX} ${ballY} ${ballX - 10} ${ballY + 14}`} fill="none" stroke="#d13b2e" strokeWidth={4} />
        </svg>
      </Camera2D>
    );
  }

  // FIERCE TUG-OF-WAR (156..312): Red Rattlers left vs. Blue Eagles right with TRUE 2-Bone IK!
  const lf = frame - 156;
  const tugShift = Math.sin(lf * 0.28) * 32;
  const pullPh = lf * 0.42;

  return (
    <Camera2D
      keys={[
        { f: 156, x: 540, y: 1040, zoom: 1.04 },
        { f: 245, x: 540, y: 1020, zoom: 1.15 },
        { f: 312, x: 540, y: 1010, zoom: 1.22 },
      ]}
      kicks={[{ f: 288, amp: 14, dur: 10 }]}
      vignette={0.26}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: 'visible' }}>
        <PineForestBg mood="day" scrollX={120 + tugShift * 0.5} groundY={1260} idPrefix="s04_tg" />

        {/* ZERO-SUM RULE VISUAL ABOVE: +1 GANADOR vs 0 PERDEDOR */}
        <g transform={`translate(540, 560) rotate(${Math.sin(lf * 0.14) * 9})`}>
          <line x1={-290} y1={0} x2={290} y2={0} stroke={INK_V2} strokeWidth={14} strokeLinecap="round" />
          <polygon points="0,0 -34,62 34,62" fill="#70553c" stroke={INK_V2} strokeWidth={7} />
          <rect x={-350} y={-92} width={220} height={74} rx={16} fill="#ffe047" stroke={INK_V2} strokeWidth={7} />
          <text x={-240} y={-44} textAnchor="middle" fontSize={32} fontWeight={900} fill={INK_V2} fontFamily="Arial, sans-serif">
            GANADOR
          </text>
          <rect x={130} y={-92} width={220} height={74} rx={16} fill="#4a4e57" stroke={INK_V2} strokeWidth={7} />
          <text x={240} y={-44} textAnchor="middle" fontSize={32} fontWeight={900} fill="#ffffff" fontFamily="Arial, sans-serif">
            NADA (0)
          </text>
        </g>

        {/* Taut Vibrating Tug-of-War Rope with Red Center Ribbon */}
        <line
          x1={-40}
          y1={1228 + Math.sin(lf * 1.4) * 3}
          x2={1120}
          y2={1228 - Math.sin(lf * 1.4) * 3}
          stroke="#c99b53"
          strokeWidth={22}
        />
        <line
          x1={-40}
          y1={1228 + Math.sin(lf * 1.4) * 3}
          x2={1120}
          y2={1228 - Math.sin(lf * 1.4) * 3}
          stroke={INK_V2}
          strokeWidth={5}
          strokeDasharray="18 14"
        />
        <path d={`M ${540 + tugShift} 1228 L ${524 + tugShift} 1295 L ${556 + tugShift} 1295 Z`} fill="#d13b2e" stroke={INK_V2} strokeWidth={5} />

        {/* RATTLERS pulling left */}
        <CampCharacter role="rattler" hair="brownWave" x={290 + tugShift} y={1415} scale={0.95} expr="effort" pose="tugPull" pullPhase={pullPh} sweat skinTone="peach" idPrefix="s04_r1" seed={15} />
        <CampCharacter role="rattler" hair="capRed" x={115 + tugShift} y={1415} scale={0.92} expr="furious" pose="tugPull" pullPhase={pullPh + 0.5} skinTone="tan" idPrefix="s04_r2" seed={16} />

        {/* EAGLES pulling right */}
        <CampCharacter role="eagle" hair="blondeScallop" x={790 + tugShift} y={1415} scale={0.95} flip expr="effort" pose="tugPull" pullPhase={pullPh + Math.PI} sweat skinTone="warm" idPrefix="s04_e1" seed={17} />
        <CampCharacter role="eagle" hair="darkMessy" x={965 + tugShift} y={1415} scale={0.92} flip expr="furious" pose="tugPull" pullPhase={pullPh + Math.PI + 0.5} skinTone="peach" idPrefix="s04_e2" seed={18} />
      </svg>
    </Camera2D>
  );
};

/** SCENE 5 (1317–1380 | 43.90–46.00s): Insults Clash in Wooden Camp Mess Hall */
export const Scene05MessHallInsults: React.FC = () => {
  const frame = useCurrentFrame(); // 0..63
  return (
    <Camera2D
      keys={[
        { f: 0,  x: 540, y: 980, zoom: 1.06 },
        { f: 63, x: 540, y: 970, zoom: 1.18 },
      ]}
      kicks={[{ f: 14, amp: 12, dur: 10 }]}
      vignette={0.28}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: 'visible' }}>
        {/* Warm rustic timber mess hall interior */}
        <rect x={-300} y={-300} width={1680} height={1750} fill="#d6b485" />
        {[260, 460, 660, 860, 1060].map((ly, i) => (
          <line key={i} x1={-300} y1={ly} x2={1380} y2={ly} stroke="#b38d5b" strokeWidth={5} />
        ))}
        <rect x={-300} y={1360} width={1680} height={800} fill="#875c34" stroke={INK_V2} strokeWidth={8} />

        {/* Hanging Camp Lamp */}
        <line x1={540} y1={0} x2={540} y2={420} stroke={INK_V2} strokeWidth={7} />
        <path d="M 455 470 Q 540 390 625 470 Z" fill="#c94b34" stroke={INK_V2} strokeWidth={8} />

        {/* Rattlers left vs Eagles right shouting cleanly BEHIND mess hall tables! */}
        <CampCharacter role="rattler" hair="brownWave" x={235} y={1425} scale={0.98} expr="furious" pose="shout" lookX={0.9} skinTone="peach" idPrefix="s05_r1" seed={19} />
        <CampCharacter role="eagle" hair="blondeScallop" x={845} y={1425} scale={0.98} flip expr="furious" pose="shout" lookX={-0.9} skinTone="warm" idPrefix="s05_e1" seed={20} />

        {/* Mess hall tables strictly in front of lower bodies -> ZERO standing on tables! */}
        <rect x={-40} y={1265} width={440} height={140} rx={10} fill="#9c6a3e" stroke={INK_V2} strokeWidth={9} />
        <rect x={680} y={1265} width={440} height={140} rx={10} fill="#9c6a3e" stroke={INK_V2} strokeWidth={9} />

        {/* Comic Anger Speech Clashes & Lightning Bolt in Center! */}
        <g transform={`translate(540, ${840 + Math.sin(frame * 0.6) * 10})`}>
          <polygon points="10,-90 -36,8 8,8 -22,94 48,-12 4,-12" fill="#ffe047" stroke={INK_V2} strokeWidth={8} strokeLinejoin="round" />
        </g>
        <g transform={`translate(350, ${700 + Math.sin(frame * 0.5) * 8})`}>
          <rect x={-105} y={-44} width={210} height={82} rx={24} fill="#ffffff" stroke={INK_V2} strokeWidth={7} />
          <text x={0} y={14} textAnchor="middle" fontSize={44} fontWeight={900} fill="#d13b2e" fontFamily="Arial, sans-serif">
            #@!%!!
          </text>
        </g>
        <g transform={`translate(730, ${700 - Math.sin(frame * 0.5) * 8})`}>
          <rect x={-105} y={-44} width={210} height={82} rx={24} fill="#ffffff" stroke={INK_V2} strokeWidth={7} />
          <text x={0} y={14} textAnchor="middle" fontSize={44} fontWeight={900} fill="#2b5fa8" fontFamily="Arial, sans-serif">
            !#%@!!
          </text>
        </g>
      </svg>
    </Camera2D>
  );
};

/** SCENE 6 (1380–1452 | 46.00–48.40s): Moonlit Night Raids on Cabins with Sweeping Flashlights! */
export const Scene06NightRaids: React.FC = () => {
  const frame = useCurrentFrame(); // 0..72
  const runX = interpolate(frame, [0, 72], [110, 590]);
  const sweep = Math.sin(frame * 0.25) * 20;

  return (
    <Camera2D
      keys={[
        { f: 0,  x: 520, y: 1000, zoom: 1.04 },
        { f: 72, x: 600, y: 1000, zoom: 1.12 },
      ]}
      vignette={0.38}
    >
      <svg width={1160} height={1920} viewBox="0 0 1160 1920" style={{ overflow: 'visible' }}>
        <PineForestBg mood="night" scrollX={frame * 6} groundY={1270} idPrefix="s06" />
        <WoodenCabin x={820} y={1345} scale={1.02} label="EAGLES" accent="#2b5fa8" nightGlow />

        {/* Pillows & Feathers flying out of raided cabin window! */}
        {[0, 1, 2].map((i) => {
          const t = ((frame * 0.06 + i * 0.33) % 1);
          return (
            <g key={i} transform={`translate(${890 - t * 220}, ${1170 - Math.sin(t * Math.PI) * 140}) rotate(${t * 280})`} opacity={1 - t * 0.6}>
              <rect x={-38} y={-22} width={76} height={44} rx={16} fill="#ffffff" stroke={INK_V2} strokeWidth={6} />
            </g>
          );
        })}

        {/* Sweeping yellow flashlight beam */}
        <g transform={`translate(${runX + 70}, 1190) rotate(${sweep})`}>
          <polygon points="0,-16 420,-135 420,115 0,16" fill="rgba(255,244,150,0.28)" />
        </g>

        {/* Stealthy Rattler boys running with TRUE 2-Bone IK! */}
        <CampCharacter role="rattler" hair="brownWave" x={runX} y={1390} scale={0.94} expr="sneaky" pose="run" walkPhase={frame * 0.45} skinTone="peach" idPrefix="s06_r1" seed={21} />
        <CampCharacter role="rattler" hair="capRed" x={runX - 170} y={1380} scale={0.88} expr="angry" pose="run" walkPhase={frame * 0.45 + 1.5} skinTone="tan" idPrefix="s06_r2" seed={22} />
      </svg>
    </Camera2D>
  );
};

/** SCENE 7 (1452–1602 | 48.40–53.40s): Burning Flag Escalation -> Socks Stuffed With Rocks! */
export const Scene07BurnAndSocks: React.FC = () => {
  const frame = useCurrentFrame(); // 0..150
  const isSocks = frame >= 66;

  if (!isSocks) {
    return (
      <Camera2D
        keys={[
          { f: 0,  x: 540, y: 1020, zoom: 1.15 },
          { f: 66, x: 520, y: 1000, zoom: 1.32 },
        ]}
        vignette={0.34}
      >
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: 'visible' }}>
          <PineForestBg mood="night" scrollX={frame * 2} groundY={1300} idPrefix="s07_f" />
          <TeamFlag team="rattlers" x={310} y={1365} scale={1.22} angle={18} burning />
          <CampCharacter role="eagle" hair="blondeScallop" x={765} y={1385} scale={1.1} flip expr="furious" pose="holdMatch" lookX={-0.8} skinTone="warm" idPrefix="s07_e" seed={23} />
        </svg>
      </Camera2D>
    );
  }

  // SOCKS STUFFED WITH ROCKS (66..150)
  const lf = frame - 66;
  const rockDrop = (lf % 26) / 26;
  return (
    <Camera2D
      keys={[
        { f: 66,  x: 540, y: 980, zoom: 1.06 },
        { f: 150, x: 540, y: 970, zoom: 1.24 },
      ]}
      vignette={0.36}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: 'visible' }}>
        {/* Moody nocturnal cabin interior */}
        <rect x={-300} y={-300} width={1680} height={2500} fill="#2f2a38" />
        {/* Bunk bed blanket & pillow */}
        <rect x={80} y={1140} width={920} height={420} rx={24} fill="#5e4332" stroke={INK_V2} strokeWidth={10} />
        <rect x={140} y={1020} width={330} height={150} rx={44} fill="#f2efe9" stroke={INK_V2} strokeWidth={9} />

        {/* Close-up Rattler boy filling striped white sock with heavy grey pebbles! */}
        <CampCharacter role="rattler" hair="darkMessy" x={310} y={1200} scale={0.96} expr="tense" pose="seated" lookX={0.8} skinTone="peach" idPrefix="s07_sk" seed={24} />

        {/* Giant Iconic Camp Sock Bulging With Rocks! */}
        <g transform="translate(690, 1020) rotate(-14)">
          {/* Falling grey rock dropping into sock opening */}
          <ellipse cx={-28} cy={-260 + rockDrop * 130} rx={36} ry={28} fill="#8a929e" stroke={INK_V2} strokeWidth={7} />
          {/* Striped white sock top */}
          <rect x={-76} y={-150} width={114} height={210} rx={18} fill="#f7f5f0" stroke={INK_V2} strokeWidth={10} />
          <rect x={-72} y={-118} width={106} height={18} fill="#d13b2e" />
          <rect x={-72} y={-84} width={106} height={18} fill="#d13b2e" />
          {/* Heavy bulging rock-filled sock foot */}
          <path
            d="M -76 40 C -84 140 -10 196 96 178 C 166 164 172 86 112 52 L 38 30 Z"
            fill="#ebe6dc"
            stroke={INK_V2}
            strokeWidth={10}
            strokeLinejoin="round"
          />
          {/* Bulging rock contours inside cloth */}
          <circle cx={62} cy={112} r={42} fill="#8a929e" stroke={INK_V2} strokeWidth={6} opacity={0.85} />
          <circle cx={-8} cy={126} r={34} fill="#727a85" stroke={INK_V2} strokeWidth={6} opacity={0.85} />
          <circle cx={104} cy={128} r={28} fill="#9aa2ad" stroke={INK_V2} strokeWidth={6} opacity={0.85} />
        </g>
      </svg>
    </Camera2D>
  );
};

/** SCENE 8 (1602–1680 | 53.40–56.00s): Shared Meal Turns Into Total Food Fight Chaos! */
export const Scene08FoodFight: React.FC = () => {
  const frame = useCurrentFrame(); // 0..78
  return (
    <Camera2D
      keys={[
        { f: 0,  x: 540, y: 980, zoom: 1.04 },
        { f: 78, x: 540, y: 970, zoom: 1.14 },
      ]}
      kicks={[{ f: 18, amp: 14, dur: 12 }, { f: 48, amp: 12, dur: 10 }]}
      vignette={0.26}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: 'visible' }}>
        <rect x={-300} y={-300} width={1680} height={1750} fill="#d6b485" />
        <rect x={-300} y={1360} width={1680} height={800} fill="#875c34" stroke={INK_V2} strokeWidth={8} />

        {/* Crooked ironic "PAZ" banner above */}
        <g transform={`translate(540, 560) rotate(${4 + Math.sin(frame * 0.4) * 3})`}>
          <rect x={-160} y={-44} width={320} height={84} rx={14} fill="#ffffff" stroke={INK_V2} strokeWidth={8} />
          <text x={0} y={16} textAnchor="middle" fontSize={46} fontWeight={900} fill="#3d8b52" fontFamily="Arial, sans-serif">
            PAZ
          </text>
        </g>

        {/* Sherif ducking BEHIND shared mess table while Rattlers & Eagles throw food! */}
        <CampCharacter role="sherif" hair="sherifGray" x={540} y={1425} scale={0.94} expr="tense" pose="clipboard" sweat skinTone="warm" idPrefix="s08_sh" seed={25} />
        <CampCharacter role="rattler" hair="brownWave" x={200} y={1425} scale={0.94} expr="furious" pose="shout" skinTone="peach" idPrefix="s08_r" seed={26} />
        <CampCharacter role="eagle" hair="blondeScallop" x={880} y={1425} scale={0.94} flip expr="furious" pose="shout" skinTone="warm" idPrefix="s08_e" seed={27} />

        {/* Long shared mess table cleanly in front of lower bodies! */}
        <rect x={40} y={1265} width={1000} height={140} rx={12} fill="#9c6a3e" stroke={INK_V2} strokeWidth={9} />

        {/* Flying Food Projectiles! */}
        {[0, 1, 2, 3, 4].map((i) => {
          const t = ((frame * 0.055 + i * 0.2) % 1);
          const dir = i % 2 === 0 ? 1 : -1;
          const fx = dir === 1 ? 220 + t * 660 : 860 - t * 660;
          const fy = 980 - Math.sin(t * Math.PI) * 260 + (i % 3) * 40;
          return (
            <g key={i} transform={`translate(${fx}, ${fy}) rotate(${t * 360 * dir})`}>
              {i % 2 === 0 ? (
                <ellipse rx={36} ry={16} fill="#f2d680" stroke={INK_V2} strokeWidth={6} />
              ) : (
                <circle r={24} fill="#d14b34" stroke={INK_V2} strokeWidth={6} />
              )}
            </g>
          );
        })}
      </svg>
    </Camera2D>
  );
};
