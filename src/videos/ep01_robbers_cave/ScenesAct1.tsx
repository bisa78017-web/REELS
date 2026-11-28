import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { Camera2D } from '../../components/Camera2D';
import { INK_V2 } from '../../components/RigV2';
import { CampCharacter } from './RobbersRig';
import { CampBus1954, PineForestBg, TeamFlag, WoodenCabin } from './CampProps';

/** SCENE 1 (0–315 | 0.00–10.50s): Burning Rattlers Flag Hook + 11yo Boy + Flashback Strangers */
export const Scene01BurningHook: React.FC = () => {
  const frame = useCurrentFrame(); // 0..315
  const keys = [
    { f: 0,   x: 520, y: 1030, zoom: 1.08 }, // Burning flag on meadow grass!
    { f: 95,  x: 560, y: 1000, zoom: 1.24 }, // Push in toward burning flag & boy
    { f: 118, x: 740, y: 940,  zoom: 1.46 }, // "...quien encendió el fuego tiene apenas 11 años."
    { f: 175, x: 730, y: 930,  zoom: 1.54 },
    { f: 205, x: 540, y: 960,  zoom: 1.08 }, // Pull back + dreamy flashback bubble of strangers 1 week ago!
    { f: 315, x: 540, y: 940,  zoom: 1.15 },
  ];

  const bubbleAlpha = interpolate(frame, [195, 222, 300, 315], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <Camera2D keys={keys} vignette={0.32}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: 'visible' }}>
        <PineForestBg mood="dusk" scrollX={frame * 1.4} groundY={1290} idPrefix="s01" />

        {/* Subtle warm fire light pooled on the meadow grass */}
        <ellipse
          cx={380}
          cy={1380}
          rx={240 + Math.sin(frame * 0.45) * 18}
          ry={56}
          fill="rgba(255,140,40,0.34)"
        />

        {/* Burning Rattlers Flag lying across the grass! */}
        <TeamFlag team="rattlers" x={190} y={1395} scale={1.18} angle={62} burning />

        {/* 11-year-old Eagle boy holding lit matchstick with tense face */}
        <CampCharacter
          role="eagle"
          hair="blondeScallop"
          x={770}
          y={1370}
          scale={1.12}
          flip
          expr={frame < 180 ? 'tense' : 'curious'}
          pose="holdMatch"
          lookX={-0.8}
          skinTone="warm"
          idPrefix="s01_eagle"
          seed={1}
        />

        {/* Dreamy Flashback Bubble: "1 SEMANA ANTES" — both boys smiling peacefully as strangers! */}
        {bubbleAlpha > 0.02 && (
          <g opacity={bubbleAlpha} transform="translate(540, 560)">
            <rect x={-370} y={-230} width={740} height={430} rx={48} fill="#e8f6ff" stroke={INK_V2} strokeWidth={11} />
            <rect x={-185} y={-262} width={370} height={58} rx={16} fill="#ffe047" stroke={INK_V2} strokeWidth={7} />
            <text x={0} y={-222} textAnchor="middle" fontSize={32} fontWeight={900} fill={INK_V2} fontFamily="Arial, sans-serif">
              HACE 1 SEMANA
            </text>
            <CampCharacter role="rattler" hair="brownWave" x={-160} y={160} scale={0.76} expr="happy" pose="wave" skinTone="peach" idPrefix="s01_fb1" seed={2} />
            <CampCharacter role="eagle" hair="blondeScallop" x={160} y={160} scale={0.76} flip expr="happy" pose="wave" skinTone="warm" idPrefix="s01_fb2" seed={3} />
            {/* Question mark divider: didn't even know each other! */}
            <circle cx={0} cy={-20} r={44} fill="#ffffff" stroke={INK_V2} strokeWidth={7} />
            <text x={0} y={-2} textAnchor="middle" fontSize={54} fontWeight={900} fill="#2b5fa8" fontFamily="Arial, sans-serif">
              ?
            </text>
          </g>
        )}
      </svg>
    </Camera2D>
  );
};

/** SCENE 2 (315–660 | 10.50–22.00s): Oklahoma 1954 · Robbers Cave · Bus Arrives + Dr. Sherif & 22 Boys */
export const Scene02Oklahoma1954: React.FC = () => {
  const frame = useCurrentFrame(); // 0..345
  const busX = interpolate(frame, [0, 125], [-460, 440], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const wheelDeg = frame < 125 ? frame * 22 : 125 * 22;
  const boysWalk = frame > 130 ? (frame - 130) * 0.25 : 0;
  const boyShift = interpolate(frame, [130, 345], [0, 140], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const keys = [
    { f: 0,   x: 540, y: 940,  zoom: 1.0 },
    { f: 115, x: 540, y: 980,  zoom: 1.06 },
    { f: 155, x: 760, y: 1030, zoom: 1.28 }, // Push to Dr. Muzafer Sherif with clipboard!
    { f: 220, x: 640, y: 1050, zoom: 1.15 }, // Pan across happy well-adapted 11-12yo boys!
    { f: 345, x: 560, y: 1040, zoom: 1.18 },
  ];

  return (
    <Camera2D keys={keys} vignette={0.22}>
      <svg width={1280} height={1920} viewBox="0 0 1280 1920" style={{ overflow: 'visible' }}>
        <PineForestBg mood="day" scrollX={frame * 1.8} groundY={1260} idPrefix="s02" />

        {/* Dirt Camp Entrance Road */}
        <rect x={-400} y={1330} width={2200} height={220} fill="#c4a678" stroke={INK_V2} strokeWidth={8} />

        {/* Wooden Rustic Arch Sign: ROBBERS CAVE · OKLAHOMA 1954 */}
        <g transform="translate(540, 560)">
          <rect x={-350} y={-20} width={30} height={720} fill="#6b4423" stroke={INK_V2} strokeWidth={8} />
          <rect x={320} y={-20} width={30} height={720} fill="#6b4423" stroke={INK_V2} strokeWidth={8} />
          <rect x={-380} y={-100} width={760} height={150} rx={18} fill="#7d4f28" stroke={INK_V2} strokeWidth={10} />
          <rect x={-360} y={-82} width={720} height={114} rx={12} fill="#966336" stroke="#f2cf56" strokeWidth={5} />
          <text x={0} y={-32} textAnchor="middle" fontSize={44} fontWeight={900} fill="#ffffff" fontFamily="Arial, sans-serif">
            ROBBERS CAVE
          </text>
          <text x={0} y={18} textAnchor="middle" fontSize={34} fontWeight={900} fill="#ffe047" fontFamily="Arial, sans-serif">
            OKLAHOMA · VERANO 1954
          </text>
        </g>

        {/* Retro 1954 School Bus rolling in! */}
        <CampBus1954 x={busX} y={1445} wheelDeg={wheelDeg} scale={0.92} />

        {/* Dr. Muzafer Sherif observing & taking notes with clipboard */}
        <CampCharacter
          role="sherif"
          hair="sherifGray"
          x={885}
          y={1450}
          scale={1.06}
          flip
          expr="thoughtful"
          pose="clipboard"
          lookX={-0.6}
          skinTone="warm"
          idPrefix="s02_sherif"
          seed={4}
        />

        {/* Happy 11-12yo Boys walking in with TRUE 2-Bone IK! */}
        {frame > 120 && (
          <g>
            <CampCharacter
              role="rattler"
              hair="brownWave"
              x={210 + boyShift}
              y={1465}
              scale={0.86}
              expr="happy"
              pose="walk"
              walkPhase={boysWalk}
              skinTone="peach"
              idPrefix="s02_b1"
              seed={5}
            />
            <CampCharacter
              role="eagle"
              hair="blondeScallop"
              x={380 + boyShift * 0.9}
              y={1480}
              scale={0.88}
              expr="laugh"
              pose="walk"
              walkPhase={boysWalk + 1.4}
              skinTone="warm"
              idPrefix="s02_b2"
              seed={6}
            />
            <CampCharacter
              role="rattler"
              hair="auburnCurl"
              x={550 + boyShift * 0.8}
              y={1470}
              scale={0.84}
              expr="happy"
              pose="walk"
              walkPhase={boysWalk + 2.6}
              skinTone="tan"
              idPrefix="s02_b3"
              seed={7}
            />
          </g>
        )}

        {/* Crisp diegetic stat badge popping in on "22 chicos de 11 y 12 años" */}
        {frame >= 160 && (
          <g transform="translate(540, 820)">
            <rect x={-305} y={-44} width={610} height={88} rx={20} fill="#ffffff" stroke={INK_V2} strokeWidth={8} />
            <text x={0} y={13} textAnchor="middle" fontSize={36} fontWeight={900} fill="#2b5fa8" fontFamily="Arial, sans-serif">
              22 CHICOS · 11-12 AÑOS
            </text>
          </g>
        )}
      </svg>
    </Camera2D>
  );
};

/** SCENE 3 (660–1005 | 22.00–33.50s): Two Isolated Cabins Split-Screen — RATTLERS vs. EAGLES */
export const Scene03TwoCabins: React.FC = () => {
  const frame = useCurrentFrame(); // 0..345
  const flagRise = interpolate(frame, [150, 210], [180, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(1.4)),
  });

  const keys = [
    { f: 0,   x: 540, y: 960, zoom: 1.0 },
    { f: 140, x: 540, y: 960, zoom: 1.04 },
    { f: 250, x: 540, y: 960, zoom: 1.07 },
    { f: 345, x: 540, y: 960, zoom: 1.02 },
  ];

  return (
    <Camera2D keys={keys} vignette={0.2}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: 'visible' }}>
        <defs>
          <clipPath id="topHalf">
            <rect x={-100} y={-100} width={1280} height={1050} />
          </clipPath>
          <clipPath id="botHalf">
            <rect x={-100} y={960} width={1280} height={1100} />
          </clipPath>
        </defs>

        {/* TOP HALF: RATTLERS CABIN (RED TEAM) */}
        <g clipPath="url(#topHalf)">
          <PineForestBg mood="day" scrollX={frame * 1.2} groundY={760} idPrefix="s03_top" />
          <WoodenCabin x={355} y={845} scale={0.9} label={frame > 180 ? 'RATTLERS' : undefined} accent="#c9382b" />
          <g transform={`translate(0, ${flagRise})`}>
            <TeamFlag team="rattlers" x={665} y={825} scale={0.92} />
          </g>
          <CampCharacter role="rattler" hair="brownWave" x={580} y={875} scale={0.74} expr="happy" pose="wave" skinTone="peach" idPrefix="s03_r1" seed={8} />
          <CampCharacter role="rattler" hair="capRed" x={890} y={875} scale={0.74} flip expr="laugh" pose="stand" skinTone="tan" idPrefix="s03_r2" seed={9} />
        </g>

        {/* BOTTOM HALF: EAGLES CABIN (BLUE TEAM) */}
        <g clipPath="url(#botHalf)">
          <g transform="translate(0, 740)">
            <PineForestBg mood="day" scrollX={-frame * 1.2 + 200} groundY={760} idPrefix="s03_bot" />
            <WoodenCabin x={730} y={845} scale={0.9} label={frame > 180 ? 'EAGLES' : undefined} accent="#2b5fa8" />
            <g transform={`translate(0, ${flagRise})`}>
              <TeamFlag team="eagles" x={110} y={825} scale={0.92} />
            </g>
            <CampCharacter role="eagle" hair="blondeScallop" x={455} y={875} scale={0.74} expr="laugh" pose="wave" skinTone="warm" idPrefix="s03_e1" seed={10} />
            <CampCharacter role="eagle" hair="darkMessy" x={275} y={875} scale={0.74} expr="happy" pose="stand" skinTone="peach" idPrefix="s03_e2" seed={11} />
          </g>
        </g>

        {/* Thick forest divider bar between the two hidden camps! */}
        <rect x={-40} y={934} width={1160} height={38} fill="#1f3b2c" stroke={INK_V2} strokeWidth={9} />
        {/* Floating badge while they don't know about the other group */}
        {frame < 165 && (
          <g transform={`translate(540, ${953 + Math.sin(frame * 0.25) * 6})`}>
            <rect x={-295} y={-36} width={590} height={72} rx={36} fill="#ffe047" stroke={INK_V2} strokeWidth={8} />
            <text x={0} y={12} textAnchor="middle" fontSize={32} fontWeight={900} fill={INK_V2} fontFamily="Arial, sans-serif">
              SEPARADOS EN EL BOSQUE
            </text>
          </g>
        )}
      </svg>
    </Camera2D>
  );
};
