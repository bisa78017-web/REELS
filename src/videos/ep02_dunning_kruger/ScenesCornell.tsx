import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Camera2D, ParallaxLayer } from '../../components/Camera2D';
import { CharacterRigV3 } from '../../v3/CharacterRigV3';
import {
  BankersLamp90s,
  BookshelfV3,
  ComputerCRT90s,
  OrganicTreeV3,
  WallClock90s,
} from '../../v3/EnvironmentPropsV3';
import { DustMotesL6, INK_V3, MaterialDefsV3 } from '../../v3/MaterialTextures';

const W = 1080;
const H = 1920;

// =============================================================================
// ESCENA 11 — CAMPUS DE LA UNIVERSIDAD DE CORNELL (OTOÑO, TORRE DE LADRILLO)
// Frames 1491..1575 (dur = 84)
// =============================================================================
export const Scene11CornellCampus: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const badgePop = spring({ frame: frame - 6, fps, config: { damping: 14, stiffness: 200 } });

  return (
    <Camera2D
      keys={[
        { f: 0, x: 540, y: 950, zoom: 1.04, rot: -0.3 },
        { f: 84, x: 540, y: 920, zoom: 1.38, rot: 0.3 },
      ]}
      vignette={0.22}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <MaterialDefsV3 prefix="s11" />
        <defs>
          <linearGradient id="s11_sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4685bd" />
            <stop offset="65%" stopColor="#9ecae8" />
            <stop offset="100%" stopColor="#f5e6cc" />
          </linearGradient>
        </defs>

        {/* L0: Crisp Autumn Upstate NY Sky */}
        <ParallaxLayer depth={0.22}>
          <rect x={-180} y={-160} width={W + 360} height={H + 320} fill="url(#s11_sky)" />
          <g fill="rgba(255,252,244,0.85)">
            <ellipse cx={220 + frame * 0.45} cy={270} rx={190} ry={52} />
            <ellipse cx={860 + frame * 0.35} cy={340} rx={210} ry={56} />
          </g>
        </ParallaxLayer>

        {/* L1-L2: Iconic Cornell Red-Brick Clock Tower & Collegiate Gothic Hall */}
        <ParallaxLayer depth={0.62}>
          {/* Rolling Campus Lawn */}
          <path d="M -200 1230 Q 540 1175 1280 1230 L 1280 2060 L -200 2060 Z" fill="#5e8744" stroke={INK_V3} strokeWidth={8} />
          {/* Stone Campus Walkway in perspective */}
          <polygon points="445,1230 635,1230 850,1960 230,1960" fill="#cfc5b2" stroke={INK_V3} strokeWidth={7} />

          {/* Left & Right Brick Academic Wings */}
          <rect x={145} y={845} width={790} height={415} fill="url(#s11_brickRed)" stroke={INK_V3} strokeWidth={9} />
          <polygon points="110,855 540,705 970,855" fill="#465363" stroke={INK_V3} strokeWidth={9} strokeLinejoin="round" />

          {/* Central McGraw-Style Brick Clock Tower */}
          <rect x={432} y={400} width={216} height={855} fill="url(#s11_brickRed)" stroke={INK_V3} strokeWidth={9} />
          {/* Pointed Slate Gothic Spire */}
          <polygon points="414,405 540,170 666,405" fill="#3a4654" stroke={INK_V3} strokeWidth={9} strokeLinejoin="round" />
          <line x1={540} y1={170} x2={540} y2={118} stroke={INK_V3} strokeWidth={7} />
          <circle cx={540} cy={112} r={10} fill="#f2cf4b" stroke={INK_V3} strokeWidth={4} />

          {/* Tower Clock Face */}
          <WallClock90s x={540} y={530} scale={1.18} hourAngle={35} minAngle={240} />

          {/* Arched Gothic Windows & Main Wooden Entrance */}
          {[225, 325, 710, 810].map((wx, i) => (
            <path
              key={i}
              d={`M ${wx} 960 A 30 34 0 0 1 ${wx + 60} 960 L ${wx + 60} 1070 L ${wx} 1070 Z`}
              fill="#cfe3f2"
              stroke="#e8decb"
              strokeWidth={7}
            />
          ))}
          <path d="M 488 1120 A 52 58 0 0 1 592 1120 L 592 1255 L 488 1255 Z" fill="#4a2e1b" stroke="#dfd2bc" strokeWidth={8} />
        </ParallaxLayer>

        {/* L3-L4: Lush Organic Autumn Trees (ZERO triangles!) + Students Walking */}
        <ParallaxLayer depth={0.95}>
          <OrganicTreeV3 x={95} y={1360} scale={1.25} season="autumn" />
          <OrganicTreeV3 x={985} y={1350} scale={1.3} season="autumn" />
          <OrganicTreeV3 x={240} y={1295} scale={0.78} season="autumn" />
          <OrganicTreeV3 x={845} y={1285} scale={0.82} season="autumn" />

          {/* Two 90s Students strolling along the autumn walkway */}
          <CharacterRigV3
            role="studentCarefulA"
            x={385 + frame * 1.1}
            y={1490}
            scale={0.72}
            pose="walk"
            walkPhase={frame * 0.24}
            expr="satisfied"
            idPrefix="s11s1"
            seed={111}
          />
          <CharacterRigV3
            role="studentCarefulB"
            x={695 - frame * 0.9}
            y={1520}
            scale={0.76}
            flip={true}
            pose="walk"
            walkPhase={frame * 0.24 + 1.4}
            expr="curious"
            idPrefix="s11s2"
            seed={112}
          />
        </ParallaxLayer>

        {/* L6: Drifting Orange/Gold Autumn Leaves + Cornell Plaque */}
        <g pointerEvents="none">
          {Array.from({ length: 14 }).map((_, i) => {
            const lx = ((i * 173 + frame * (2.6 + (i % 3))) % 1240) - 80;
            const ly = ((i * 137 + frame * (3.2 + (i % 2))) % 1500) + 120;
            const rot = frame * (3 + (i % 4)) + i * 45;
            return (
              <ellipse
                key={i}
                cx={lx}
                cy={ly}
                rx={14}
                ry={7}
                fill={i % 2 === 0 ? '#e67e22' : '#c94b28'}
                stroke={INK_V3}
                strokeWidth={2.5}
                transform={`rotate(${rot} ${lx} ${ly})`}
              />
            );
          })}
        </g>

        <g transform={`translate(540, ${255 + (1 - badgePop) * -55}) scale(${0.86 + 0.14 * badgePop})`}>
          <rect x={-300} y={-50} width={600} height={100} rx={20} fill="#7d1f26" stroke="#f5d56b" strokeWidth={6} />
          <text x={0} y={12} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={34} letterSpacing={2} fill="#ffffff">
            UNIVERSIDAD DE CORNELL
          </text>
        </g>
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 12 — OFICINA ACADÉMICA DE DAVID DUNNING (PILOT STILL #4 — 1995 CRT PC!)
// Frames 1575..1791 (dur = 216)
// =============================================================================
export const Scene12DunningOffice: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cloudPop = spring({ frame: frame - 48, fps, config: { damping: 13, stiffness: 185 } });

  return (
    <Camera2D
      keys={[
        { f: 0, x: 540, y: 955, zoom: 1.02, rot: -0.3 },
        { f: 96, x: 540, y: 925, zoom: 1.14, rot: 0.2 },
        { f: 216, x: 540, y: 905, zoom: 1.24, rot: -0.2 },
      ]}
      punches={[{ f: 52, deltaZoom: 0.1, dur: 24 }]}
      vignette={0.28}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <MaterialDefsV3 prefix="s12" />

        {/* L0-L1: Warm Academic Cornell Office Walls, Window & Packed Bookshelves */}
        <ParallaxLayer depth={0.6}>
          <rect x={-160} y={-120} width={W + 320} height={H + 240} fill="#c4a682" />
          {/* Wood wainscot & upper paneling */}
          <rect x={-160} y={960} width={W + 320} height={1060} fill="url(#s12_woodPanel)" stroke={INK_V3} strokeWidth={8} />

          {/* Tall Office Window overlooking Autumn Cornell Trees (Right) */}
          <g transform="translate(650, 225)">
            <rect x={0} y={0} width={350} height={540} rx={8} fill="#b7d9f0" stroke="#633e22" strokeWidth={18} />
            {/* Autumn canopy outside window */}
            <circle cx={90} cy={420} r={110} fill="#d96b27" />
            <circle cx={260} cy={400} r={120} fill="#e89a2c" />
            <line x1={175} y1={0} x2={175} y2={540} stroke="#633e22" strokeWidth={12} />
            <line x1={0} y1={270} x2={350} y2={270} stroke="#633e22" strokeWidth={12} />
            <rect x={-12} y={-12} width={374} height={564} rx={10} fill="none" stroke={INK_V3} strokeWidth={8} />
          </g>

          {/* Packed Full-Height Mahogany Bookshelf (Left-Center) */}
          <BookshelfV3 x={28} y={240} w={370} h={740} />

          {/* Iconic Maroon CORNELL UNIVERSITY Pennant Banner! (Reference Panel 10!) */}
          <g transform="translate(425, 290)">
            <rect x={0} y={0} width={196} height={275} rx={6} fill="#8c1d24" stroke={INK_V3} strokeWidth={8} />
            <rect x={14} y={14} width={168} height={247} fill="none" stroke="#f5d56b" strokeWidth={4} />
            <text x={98} y={76} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={32} fill="#ffffff">
              CORNELL
            </text>
            <text x={98} y={108} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={700} fontSize={18} letterSpacing={2} fill="#f5d56b">
              UNIVERSITY
            </text>
            {/* Crest Shield */}
            <path d="M 60 132 L 136 132 L 136 186 Q 98 228 60 186 Z" fill="#f7f2e8" stroke={INK_V3} strokeWidth={5} />
            <path d="M 76 154 L 120 154 M 98 140 L 98 202" stroke="#8c1d24" strokeWidth={7} />
          </g>
        </ParallaxLayer>

        {/* L3-L4: DAVID DUNNING SEATED AT 1995 OAK DESK WITH CRT PC & BANKER'S LAMP */}
        <ParallaxLayer depth={1.0}>
          {/* High-back Leather Professor Chair */}
          <rect x={255} y={1020} width={250} height={310} rx={28} fill="#4a2b1a" stroke={INK_V3} strokeWidth={9} />

          {/* David Dunning seated comfortably BEHIND oak desk (behindDesk=true -> ZERO floating legs!) */}
          <CharacterRigV3
            role="dunning"
            x={375}
            y={1285}
            scale={1.36}
            pose="chinRub"
            behindDesk={true}
            expr={frame < 50 ? 'curious' : 'analytical'}
            lookX={2}
            lookY={-2}
            idPrefix="s12d"
            seed={121}
          />

          {/* Heavy Oak Professor Desk Foreground Slab */}
          <g transform="translate(540, 1270)">
            <rect x={-520} y={24} width={1040} height={500} rx={10} fill="#6b4123" stroke={INK_V3} strokeWidth={10} />
            <rect x={-555} y={-18} width={1110} height={50} rx={10} fill="#8f5a34" stroke={INK_V3} strokeWidth={9} />

            {/* 1995 Beige CRT Desktop Computer Monitor on Right Side of Desk! */}
            <ComputerCRT90s x={305} y={-12} scale={1.12} />

            {/* Classic Emerald Green Banker's Lamp on Far Left! */}
            <BankersLamp90s x={-375} y={-12} scale={1.08} glow={true} />

            {/* Open Pittsburgh Newspaper Headline on Desk */}
            <g transform="translate(-135, -6) rotate(-5)">
              <rect x={-115} y={-28} width={230} height={46} rx={4} fill="#f2eadc" stroke={INK_V3} strokeWidth={5} />
              <line x1={-95} y1={-12} x2={95} y2={-12} stroke={INK_V3} strokeWidth={5} />
              <line x1={-95} y1={4} x2={55} y2={4} stroke="#5c564e" strokeWidth={4} />
            </g>

            {/* Academic Nameplate Plaque positioned cleanly ABOVE the 79.5% subtitle safe zone! */}
            <rect x={-215} y={40} width={430} height={96} rx={14} fill="#fdf9ed" stroke={INK_V3} strokeWidth={7} />
            <text x={0} y={82} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={36} fill={INK_V3}>
              David Dunning
            </text>
            <text x={0} y={118} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={700} fontSize={25} fill="#6e2c35">
              Universidad de Cornell
            </text>
          </g>

          {/* Animated Thought Cloud showing Wheeler + "?" (100% inside camera frame!) */}
          {frame >= 44 && (
            <g transform={`translate(730, 645) scale(${0.55 + 0.45 * cloudPop})`}>
              <circle cx={-175} cy={145} r={18} fill="#fffdf7" stroke={INK_V3} strokeWidth={6} />
              <circle cx={-130} cy={100} r={28} fill="#fffdf7" stroke={INK_V3} strokeWidth={6} />
              <ellipse cx={0} cy={0} rx={198} ry={134} fill="#fffdf7" stroke={INK_V3} strokeWidth={9} />
              <defs>
                <clipPath id="s12_thoughtClip">
                  <ellipse cx={0} cy={0} rx={188} ry={124} />
                </clipPath>
              </defs>
              <g clipPath="url(#s12_thoughtClip)">
                <CharacterRigV3
                  role="wheeler"
                  x={-48}
                  y={315}
                  scale={0.8}
                  pose="stand"
                  expr="confused"
                  lemonJuice={true}
                  idPrefix="s12tw"
                  seed={122}
                />
              </g>
              <text x={102} y={40} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={132} fill="#8c1d24" stroke={INK_V3} strokeWidth={4}>
                ?
              </text>
            </g>
          )}
        </ParallaxLayer>

        {/* L6: Diagonal Warm Afternoon Window Sunbeam + Dust Motes */}
        <polygon points="650,225 1000,225 560,1360 120,1360" fill="url(#s12_sunShaft)" opacity={0.36} />
        <DustMotesL6 frame={frame} count={15} />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 13 — DUNNING Y JUSTIN KRUGER COLABORANDO EN EL ESTUDIO
// Frames 1791..1871 (dur = 80)
// =============================================================================
export const Scene13DunningKrugerCollab: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <Camera2D
      keys={[
        { f: 0, x: 540, y: 975, zoom: 1.04, rot: 0.3 },
        { f: 80, x: 540, y: 940, zoom: 1.34, rot: -0.3 },
      ]}
      punches={[{ f: 24, deltaZoom: 0.1, dur: 22 }]}
      vignette={0.26}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <MaterialDefsV3 prefix="s13" />

        {/* L0-L1: Academic Study with Twin Bookshelves & Research Chalkboard */}
        <ParallaxLayer depth={0.6}>
          <rect x={-160} y={-120} width={W + 320} height={H + 240} fill="#b89872" />
          <BookshelfV3 x={-30} y={240} w={340} h={840} />
          <BookshelfV3 x={770} y={240} w={340} h={840} />

          {/* Green Research Chalkboard in Center */}
          <g transform="translate(335, 310)">
            <rect x={0} y={0} width={410} height={470} rx={8} fill="#254736" stroke="#6e4425" strokeWidth={16} />
            <text x={205} y={76} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={30} fill="#eef7e8">
              ESTUDIO · 1999
            </text>
            <line x1={48} y1={102} x2={362} y2={102} stroke="rgba(255,255,255,0.45)" strokeWidth={4} />
            <text x={60} y={165} fontFamily="monospace" fontSize={26} fill="#ffe484">
              1. LÓGICA
            </text>
            <text x={60} y={220} fontFamily="monospace" fontSize={26} fill="#9ee6c2">
              2. GRAMÁTICA
            </text>
            <text x={60} y={275} fontFamily="monospace" fontSize={26} fill="#a8d8ff">
              3. HUMOR
            </text>
            {/* Chalk sketch arrows */}
            <path d="M 70 355 Q 205 320 335 375" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth={5} strokeDasharray="10 8" />
          </g>
        </ParallaxLayer>

        {/* L3-L4: DAVID DUNNING (Left) & JUSTIN KRUGER (Right) REVIEWING STUDY PAPER! */}
        <ParallaxLayer depth={1.0}>
          <CharacterRigV3
            role="dunning"
            x={305}
            y={1285}
            scale={1.26}
            pose="holdPaper"
            behindDesk={true}
            expr="curious"
            lookX={3}
            idPrefix="s13d"
            seed={131}
          />
          <CharacterRigV3
            role="kruger"
            x={775}
            y={1285}
            scale={1.26}
            flip={true}
            pose="holdPaper"
            behindDesk={true}
            expr="analytical"
            lookX={-3}
            idPrefix="s13k"
            seed={132}
          />

          {/* Shared Research Paper Sheet held between them! */}
          <g transform={`translate(540, ${1165 + Math.sin(frame * 0.14) * 5}) rotate(-2)`}>
            <rect x={-125} y={-95} width={250} height={190} rx={8} fill="#fcf9f0" stroke={INK_V3} strokeWidth={7} />
            <line x1={-90} y1={-55} x2={90} y2={-55} stroke={INK_V3} strokeWidth={6} />
            <line x1={-90} y1={-22} x2={68} y2={-22} stroke="#5c626e" strokeWidth={5} />
            <line x1={-90} y1={10} x2={82} y2={10} stroke="#5c626e" strokeWidth={5} />
            <line x1={-90} y1={42} x2={45} y2={42} stroke="#8c1d24" strokeWidth={5} />
          </g>

          {/* Study Table Foreground + Nameplates positioned cleanly ABOVE subtitle zone! */}
          <g transform="translate(540, 1270)">
            <rect x={-520} y={24} width={1040} height={500} rx={10} fill="#5e3a20" stroke={INK_V3} strokeWidth={10} />
            <rect x={-555} y={-18} width={1110} height={48} rx={10} fill="#8a5733" stroke={INK_V3} strokeWidth={9} />
            <BankersLamp90s x={-425} y={-14} scale={0.92} glow={true} />
            {/* Stack of research folders */}
            <rect x={345} y={-44} width={140} height={28} rx={4} fill="#d9bc84" stroke={INK_V3} strokeWidth={5} />
            <rect x={355} y={-70} width={130} height={26} rx={4} fill="#b8d0db" stroke={INK_V3} strokeWidth={5} />

            {/* Crisp Nameplates above subtitle safe zone */}
            <rect x={-410} y={40} width={340} height={70} rx={12} fill="#fdf9ed" stroke={INK_V3} strokeWidth={7} />
            <text x={-240} y={88} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={34} fill={INK_V3}>
              David Dunning
            </text>
            <rect x={70} y={40} width={340} height={70} rx={12} fill="#fdf9ed" stroke={INK_V3} strokeWidth={7} />
            <text x={240} y={88} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={34} fill={INK_V3}>
              Justin Kruger
            </text>
          </g>
        </ParallaxLayer>

        <DustMotesL6 frame={frame} count={14} />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 14 — AULA UNIVERSITARIA DE EXÁMENES (PILOT STILL #5 — 3 PRUEBAS!)
// Frames 1871..1974 (dur = 103)
// =============================================================================
export const Scene14ExamHall: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const b1 = spring({ frame: frame - 36, fps, config: { damping: 12, stiffness: 220 } });
  const b2 = spring({ frame: frame - 52, fps, config: { damping: 12, stiffness: 220 } });
  const b3 = spring({ frame: frame - 68, fps, config: { damping: 12, stiffness: 220 } });

  return (
    <Camera2D
      keys={[
        { f: 0, x: 540, y: 965, zoom: 1.02, rot: -0.3 },
        { f: 52, x: 540, y: 945, zoom: 1.1, rot: 0.2 },
        { f: 103, x: 540, y: 930, zoom: 1.16, rot: 0 },
      ]}
      punches={[{ f: 44, deltaZoom: 0.08, dur: 22 }]}
      vignette={0.24}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <MaterialDefsV3 prefix="s14" />

        {/* L0-L1: Classic Cornell Lecture Hall Wall, Tall Sunlit Windows & Chalkboard */}
        <ParallaxLayer depth={0.55}>
          <rect x={-160} y={-120} width={W + 320} height={H + 240} fill="#e8ddc8" />
          {/* Dark Oak Wainscot */}
          <rect x={-160} y={890} width={W + 320} height={1120} fill="#7d5232" stroke={INK_V3} strokeWidth={8} />
          {/* Tall Left Lecture Hall Windows */}
          {[45, 865].map((wx, i) => (
            <g key={i} transform={`translate(${wx}, 195)`}>
              <rect x={0} y={0} width={175} height={520} rx={6} fill="#cde6f7" stroke="#633e22" strokeWidth={14} />
              <line x1={88} y1={0} x2={88} y2={520} stroke="#633e22" strokeWidth={8} />
              <line x1={0} y1={175} x2={175} y2={175} stroke="#633e22" strokeWidth={8} />
              <line x1={0} y1={350} x2={175} y2={350} stroke="#633e22" strokeWidth={8} />
            </g>
          ))}
          {/* Center Green Chalkboard */}
          <rect x={255} y={240} width={570} height={415} rx={8} fill="#254a38" stroke="#5e3a20" strokeWidth={16} />
          <text x={540} y={325} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={32} fill="#f2f7ec">
            EVALUACIÓN UNIVERSITARIA
          </text>
          <line x1={320} y1={355} x2={760} y2={355} stroke="rgba(255,255,255,0.45)" strokeWidth={4} />
          <WallClock90s x={540} y={145} scale={0.92} hourAngle={280} minAngle={45 + frame * 0.6} />
        </ParallaxLayer>

        {/* L2-L4: TIERED ROWS OF 5 DIFFERENTIATED 1995 STUDENTS WRITING EXAMS! */}
        <ParallaxLayer depth={0.95}>
          {/* BACK ROW (3 students behind rear wooden bench) */}
          <CharacterRigV3 role="studentCarefulA" x={235} y={1025} scale={0.84} pose="writeExam" expr="concentrated" idPrefix="s14b1" seed={141} />
          <CharacterRigV3 role="studentCarefulB" x={540} y={1025} scale={0.84} pose="writeExam" expr="serious" idPrefix="s14b2" seed={142} />
          <CharacterRigV3 role="citizen" x={845} y={1025} scale={0.84} flip={true} pose="writeExam" expr="concentrated" idPrefix="s14b3" seed={143} />

          {/* Back Row Continuous Wooden Desk Bench */}
          <rect x={-40} y={1005} width={1160} height={145} fill="#8a5a34" stroke={INK_V3} strokeWidth={8} />
          <rect x={-60} y={985} width={1200} height={32} fill="#b57d4a" stroke={INK_V3} strokeWidth={7} />
          {/* Exam Sheets on Back Row */}
          {[225, 535, 835].map((px, i) => (
            <rect key={i} x={px - 52} y={988} width={104} height={24} rx={3} fill="#fffdf5" stroke={INK_V3} strokeWidth={4} />
          ))}

          {/* FRONT ROW (2 hero students closer to camera!) */}
          <CharacterRigV3 role="studentConfident" x={325} y={1365} scale={1.16} pose="writeExam" expr="satisfied" idPrefix="s14f1" seed={144} />
          <CharacterRigV3 role="studentCarefulA" x={765} y={1365} scale={1.16} flip={true} pose="writeExam" expr="concentrated" sweat={true} idPrefix="s14f2" seed={145} />

          {/* Front Row Continuous Wooden Desk Foreground Slab */}
          <rect x={-60} y={1345} width={1200} height={380} fill="#6b4223" stroke={INK_V3} strokeWidth={10} />
          <rect x={-80} y={1315} width={1240} height={46} fill="#a36c3e" stroke={INK_V3} strokeWidth={9} />
          {/* Front Exam Booklets & Yellow #2 Pencils */}
          {[320, 760].map((px, i) => (
            <g key={i} transform={`translate(${px}, 1335)`}>
              <rect x={-85} y={-14} width={170} height={30} rx={4} fill="#fffdf5" stroke={INK_V3} strokeWidth={5} />
              <line x1={-55} y1={-4} x2={55} y2={-4} stroke="#4f5866" strokeWidth={4} />
              <line x1={-55} y1={7} x2={30} y2={7} stroke="#4f5866" strokeWidth={4} />
            </g>
          ))}
        </ParallaxLayer>

        {/* L6: THREE POPPING ANIMATED TEST CATEGORY CARDS ("LÓGICA", "GRAMÁTICA", "HUMOR") — 100% uncropped! */}
        <g>
          {[
            { label: 'LÓGICA', icon: '🧩', col: '#2d68a6', x: 265, pop: b1 },
            { label: 'GRAMÁTICA', icon: '✍️', col: '#2e7d52', x: 540, pop: b2 },
            { label: 'HUMOR', icon: '😄', col: '#d47c24', x: 815, pop: b3 },
          ].map((b, i) => (
            <g key={i} transform={`translate(${b.x}, ${515 + (1 - b.pop) * 45}) scale(${b.pop})`}>
              <rect x={-118} y={-60} width={236} height={120} rx={20} fill={b.col} stroke={INK_V3} strokeWidth={7.5} />
              <rect x={-106} y={-48} width={212} height={96} rx={12} fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth={3} />
              <text x={0} y={-4} textAnchor="middle" fontSize={40}>
                {b.icon}
              </text>
              <text x={0} y={40} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={900} fontSize={27} fill="#ffffff">
                {b.label}
              </text>
            </g>
          ))}
        </g>

        <polygon points="45,195 220,195 560,1380 180,1380" fill="url(#s14_sunShaft)" opacity={0.34} />
        <DustMotesL6 frame={frame} count={14} />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 15 — LOS MÁS CONFIADOS ("TOP 10% SEGÚN ELLOS") VS LOS CUIDADOSOS
// Frames 1974..2078 (dur = 104)
// =============================================================================
export const Scene15OverconfidentVsCareful: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const trophyPop = spring({ frame: frame - 34, fps, config: { damping: 11, stiffness: 210 } });

  return (
    <Camera2D
      keys={[
        { f: 0, x: 540, y: 970, zoom: 1.04, rot: -0.3 },
        { f: 104, x: 535, y: 925, zoom: 1.22, rot: 0.2 },
      ]}
      punches={[{ f: 38, deltaZoom: 0.1, dur: 24 }]}
      vignette={0.26}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <MaterialDefsV3 prefix="s15" />

        {/* L0-L1: Classroom Background */}
        <ParallaxLayer depth={0.55}>
          <rect x={-160} y={-120} width={W + 320} height={H + 240} fill="#e8ddc8" />
          <rect x={-160} y={880} width={W + 320} height={1120} fill="#7d5232" stroke={INK_V3} strokeWidth={8} />
          <rect x={160} y={240} width={760} height={380} rx={8} fill="#254a38" stroke="#5e3a20" strokeWidth={14} />
        </ParallaxLayer>

        {/* L2: Background Row of Diligent, Worried Students Double-Checking */}
        <ParallaxLayer depth={0.8}>
          <CharacterRigV3 role="studentCarefulA" x={190} y={1080} scale={0.92} pose="writeExam" expr="worried" sweat={true} idPrefix="s15c1" seed={151} />
          <CharacterRigV3 role="studentCarefulB" x={895} y={1080} scale={0.92} flip={true} pose="writeExam" expr="concentrated" sweat={true} idPrefix="s15c2" seed={152} />
          <rect x={-60} y={1060} width={1200} height={135} fill="#8a5a34" stroke={INK_V3} strokeWidth={8} />
          <rect x={-80} y={1040} width={1240} height={32} fill="#b57d4a" stroke={INK_V3} strokeWidth={7} />
        </ParallaxLayer>

        {/* L3-L4: OVERCONFIDENT HERO STUDENT LEANING BACK SMUGLY WITH RED X's ON EXAM! */}
        <ParallaxLayer depth={1.0}>
          <CharacterRigV3
            role="studentConfident"
            x={495}
            y={1405}
            scale={1.42}
            pose="leanBackSmug"
            expr={frame < 34 ? 'arrogantSmirk' : 'euphoric'}
            lookX={2}
            lookY={-4}
            idPrefix="s15hero"
            seed={153}
          />

          {/* Foreground Student Desk + Graded Exam Sheet covered in Red X Errors! */}
          <g transform="translate(540, 1385)">
            <rect x={-520} y={24} width={1040} height={460} fill="#6b4223" stroke={INK_V3} strokeWidth={10} />
            <rect x={-560} y={-20} width={1120} height={54} rx={8} fill="#a36c3e" stroke={INK_V3} strokeWidth={9} />
            {/* Exam Paper with Bold Red X Marks & "F" */}
            <g transform="translate(30, -8) rotate(-4)">
              <rect x={-165} y={-34} width={330} height={58} rx={6} fill="#fffdf5" stroke={INK_V3} strokeWidth={6} />
              <text x={-95} y={6} fontFamily="Arial, sans-serif" fontWeight={900} fontSize={40} fill="#d62828">
                ✕ ✕ ✕
              </text>
              <text x={95} y={8} fontFamily="Georgia, serif" fontWeight={900} fontSize={42} fill="#d62828">
                12/100
              </text>
            </g>
          </g>

          {/* Sparkling Golden Trophy Thought Cloud: "Top 10% (según ellos)" — 100% inside camera frame! */}
          {frame >= 30 && (
            <g transform={`translate(640, 585) scale(${0.55 + 0.45 * trophyPop})`}>
              <circle cx={-125} cy={170} r={18} fill="#fffdf7" stroke={INK_V3} strokeWidth={6} />
              <circle cx={-88} cy={126} r={28} fill="#fffdf7" stroke={INK_V3} strokeWidth={6} />
              <rect x={-230} y={-105} width={460} height={206} rx={62} fill="#fffdf5" stroke={INK_V3} strokeWidth={10} />
              {/* Golden Trophy Icon */}
              <g transform="translate(-142, -4) scale(0.88)">
                <path d="M -38 -52 L 38 -52 L 28 8 Q 0 32 -28 8 Z" fill="#f5c838" stroke={INK_V3} strokeWidth={7} />
                <path d="M -38 -38 C -64 -38 -64 4 -30 4" fill="none" stroke="#f5c838" strokeWidth={10} />
                <path d="M 38 -38 C 64 -38 64 4 30 4" fill="none" stroke="#f5c838" strokeWidth={10} />
                <rect x={-10} y={20} width={20} height={24} fill="#d9a520" stroke={INK_V3} strokeWidth={5} />
                <rect x={-34} y={42} width={68} height={18} rx={4} fill="#8a5a24" stroke={INK_V3} strokeWidth={5} />
              </g>
              <text x={58} y={-12} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={900} fontSize={52} fill={INK_V3}>
                Top 10%
              </text>
              <text x={58} y={44} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={700} fontSize={32} fill="#6e655c">
                (según ellos)
              </text>
            </g>
          )}
        </ParallaxLayer>

        <DustMotesL6 frame={frame} count={12} />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 16 — INFOGRAFÍA ANIMADA: PERCENTIL 62 VS PERCENTIL 12 (CERO %)
// Frames 2078..2226 (dur = 148)
// =============================================================================
export const Scene16Percentiles: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftCard = spring({ frame: frame - 6, fps, config: { damping: 14, stiffness: 180 } });
  const rightCard = spring({ frame: frame - 78, fps, config: { damping: 13, stiffness: 195 } });

  const pct62 = Math.round(interpolate(frame, [16, 62], [0, 62], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }));
  const pct12 = Math.round(interpolate(frame, [84, 122], [62, 12], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }));

  const bar62W = interpolate(frame, [16, 62], [0, 340 * 0.62], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  const bar12W = interpolate(frame, [84, 122], [340 * 0.62, 340 * 0.12], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });

  return (
    <Camera2D
      keys={[
        { f: 0, x: 540, y: 940, zoom: 1.02, rot: -0.2 },
        { f: 74, x: 485, y: 910, zoom: 1.12, rot: 0.3 },
        { f: 148, x: 560, y: 910, zoom: 1.16, rot: 0 },
      ]}
      punches={[
        { f: 38, deltaZoom: 0.1, dur: 20 },
        { f: 86, deltaZoom: 0.14, dur: 24 },
      ]}
      vignette={0.22}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <MaterialDefsV3 prefix="s16" />

        {/* L0: Warm Academic Drafting Paper Background with Subtle Grid */}
        <rect x={-160} y={-160} width={W + 320} height={H + 320} fill="#f4efe2" />
        <g stroke="rgba(90,82,70,0.09)" strokeWidth={3}>
          {Array.from({ length: 16 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 80} y1={-120} x2={i * 80} y2={H + 120} />
          ))}
          {Array.from({ length: 26 }).map((_, i) => (
            <line key={`h${i}`} x1={-120} y1={i * 80} x2={W + 120} y2={i * 80} />
          ))}
        </g>

        {/* Top Academic Header */}
        <g transform="translate(540, 265)">
          <rect x={-390} y={-62} width={780} height={124} rx={22} fill="#232a36" stroke={INK_V3} strokeWidth={8} />
          <text x={0} y={-4} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={44} fill="#f5cf5b">
            ESTUDIO DUNNING-KRUGER
          </text>
          <text x={0} y={40} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={700} fontSize={28} fill="#dbe4f0">
            Cuartil inferior · Estimación vs. Resultado real
          </text>
        </g>

        {/* LEFT CARD: LO QUE CREÍAN — PERCENTIL 62 (Green Header, Reference Panel 13!) */}
        <g transform={`translate(295, ${920 + (1 - leftCard) * 120}) scale(${0.86 + 0.14 * leftCard})`}>
          <rect x={-225} y={-445} width={450} height={890} rx={32} fill="#ffffff" stroke={INK_V3} strokeWidth={10} />
          {/* Green Card Header */}
          <path d="M -225 -413 Q -225 -445 -193 -445 L 193 -445 Q 225 -445 225 -413 L 225 -320 L -225 -320 Z" fill="#2e8b57" stroke={INK_V3} strokeWidth={10} />
          <text x={0} y={-368} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={900} fontSize={42} fill="#ffffff">
            LO QUE CREÍAN
          </text>

          {/* Smug Student Portrait inside Card */}
          <defs>
            <clipPath id="s16_c1">
              <circle cx={0} cy={-140} r={130} />
            </clipPath>
          </defs>
          <circle cx={0} cy={-140} r={134} fill="#e6f5ec" stroke={INK_V3} strokeWidth={8} />
          <g clipPath="url(#s16_c1)">
            <CharacterRigV3 role="studentConfident" x={0} y={245} scale={0.92} pose="stand" expr="euphoric" idPrefix="s16p1" seed={161} />
          </g>

          {/* Strictly "Percentil 62" (NEVER %!) */}
          <text x={0} y={90} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={900} fontSize={46} fill={INK_V3}>
            Percentil
          </text>
          <text x={0} y={235} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={900} fontSize={148} fill="#257a49">
            {pct62}
          </text>

          {/* Animated Green Percentile Progress Bar */}
          <rect x={-170} y={295} width={340} height={64} rx={18} fill="#e3ebe6" stroke={INK_V3} strokeWidth={7} />
          <rect x={-170} y={295} width={Math.max(16, bar62W)} height={64} rx={16} fill="#34a853" stroke={INK_V3} strokeWidth={6} />
          <text x={0} y={405} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={700} fontSize={26} fill="#57635c">
            «Por encima del promedio»
          </text>
        </g>

        {/* RIGHT CARD: LA REALIDAD — PERCENTIL 12 (Crimson Header, Reference Panel 13!) */}
        {frame >= 74 && (
          <g transform={`translate(785, ${920 + (1 - rightCard) * 140}) scale(${0.86 + 0.14 * rightCard})`}>
            <rect x={-225} y={-445} width={450} height={890} rx={32} fill="#ffffff" stroke={INK_V3} strokeWidth={10} />
            {/* Crimson Card Header */}
            <path d="M -225 -413 Q -225 -445 -193 -445 L 193 -445 Q 225 -445 225 -413 L 225 -320 L -225 -320 Z" fill="#c93030" stroke={INK_V3} strokeWidth={10} />
            <text x={0} y={-368} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={900} fontSize={42} fill="#ffffff">
              LA REALIDAD
            </text>

            {/* Shocked Student Portrait inside Card */}
            <defs>
              <clipPath id="s16_c2">
                <circle cx={0} cy={-140} r={130} />
              </clipPath>
            </defs>
            <circle cx={0} cy={-140} r={134} fill="#fae6e6" stroke={INK_V3} strokeWidth={8} />
            <g clipPath="url(#s16_c2)">
              <CharacterRigV3 role="studentConfident" x={0} y={245} scale={0.92} pose="stand" expr="extremeShock" sweat={true} idPrefix="s16p2" seed={162} />
            </g>

            {/* Strictly "Percentil 12" (NEVER %!) */}
            <text x={0} y={90} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={900} fontSize={46} fill={INK_V3}>
              Percentil
            </text>
            <text x={0} y={235} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={900} fontSize={148} fill="#c93030">
              {pct12}
            </text>

            {/* Animated Crimson Percentile Bar */}
            <rect x={-170} y={295} width={340} height={64} rx={18} fill="#f2e4e4" stroke={INK_V3} strokeWidth={7} />
            <rect x={-170} y={295} width={Math.max(24, bar12W)} height={64} rx={16} fill="#d63031" stroke={INK_V3} strokeWidth={6} />
            <text x={0} y={405} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={700} fontSize={26} fill="#7d4a4a">
              «Muy por debajo del resto»
            </text>
          </g>
        )}

        {/* Center VS Badge */}
        {frame >= 82 && (
          <g transform="translate(540, 885)">
            <circle r={48} fill="#f5cf5b" stroke={INK_V3} strokeWidth={8} />
            <text x={0} y={15} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={900} fontSize={40} fill={INK_V3}>
              VS
            </text>
          </g>
        )}
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 17 — METÁFORA VISUAL: LA REGLA ROTA (LA HABILIDAD QUE LES FALTABA)
// Frames 2226..2334 (dur = 108)
// =============================================================================
export const Scene17MissingSkillMetaphor: React.FC = () => {
  const frame = useCurrentFrame();
  const rulerWobble = Math.sin(frame * 0.16) * 5;

  return (
    <Camera2D
      keys={[
        { f: 0, x: 540, y: 950, zoom: 1.04, rot: -0.4 },
        { f: 108, x: 540, y: 910, zoom: 1.38, rot: 0.4 },
      ]}
      punches={[{ f: 48, deltaZoom: 0.12, dur: 24 }]}
      vignette={0.38}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <MaterialDefsV3 prefix="s17" />
        <defs>
          <radialGradient id="s17_bg" cx="50%" cy="44%" r="62%">
            <stop offset="0%" stopColor="#263d5e" />
            <stop offset="100%" stopColor="#101a2b" />
          </radialGradient>
        </defs>

        {/* L0-L1: Midnight Navy Editorial Blueprint Background */}
        <ParallaxLayer depth={0.4}>
          <rect x={-160} y={-160} width={W + 320} height={H + 320} fill="url(#s17_bg)" />
          <g stroke="rgba(130,190,255,0.12)" strokeWidth={3}>
            {Array.from({ length: 14 }).map((_, i) => (
              <line key={`v${i}`} x1={i * 90} y1={-120} x2={i * 90} y2={H + 120} />
            ))}
            {Array.from({ length: 24 }).map((_, i) => (
              <line key={`h${i}`} x1={-120} y1={i * 90} x2={W + 120} y2={i * 90} />
            ))}
          </g>
        </ParallaxLayer>

        {/* L2-L4: GIANT FLOATING ERROR PAGE + CHARACTER WITH BROKEN RULER */}
        <ParallaxLayer depth={1.0}>
          {/* Giant Glowing Exam Blueprint full of Red Errors on Right */}
          <g transform="translate(745, 760) rotate(6)">
            <rect x={-185} y={-285} width={370} height={540} rx={16} fill="#f7f2e4" stroke={INK_V3} strokeWidth={10} />
            {[
              { y: -180, ok: false },
              { y: -70, ok: false },
              { y: 40, ok: false },
              { y: 150, ok: false },
            ].map((row, i) => (
              <g key={i}>
                <line x1={-135} y1={row.y} x2={60} y2={row.y} stroke="#4a5568" strokeWidth={12} strokeLinecap="round" />
                <text x={112} y={row.y + 18} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={900} fontSize={54} fill="#e03131">
                  ✕
                </text>
              </g>
            ))}
          </g>

          {/* Character holding a BROKEN YELLOW RULER trying to measure mistakes they can't see! */}
          <CharacterRigV3
            role="studentConfident"
            x={355}
            y={1440}
            scale={1.38}
            pose="measureBroken"
            expr="confused"
            lookX={4}
            lookY={-3}
            sweat={true}
            idPrefix="s17c"
            seed={171}
          />

          {/* Broken Yellow Wooden Ruler snapped in half in mid-air! */}
          <g transform={`translate(515, 1020) rotate(${-18 + rulerWobble})`}>
            {/* Left unbroken half */}
            <path d="M -170 -30 L 35 -30 L 18 -10 L 42 12 L 24 30 L -170 30 Z" fill="#f5c838" stroke={INK_V3} strokeWidth={8} strokeLinejoin="round" />
            {[-140, -105, -70, -35, 0].map((tx, i) => (
              <line key={i} x1={tx} y1={-30} x2={tx} y2={-6} stroke={INK_V3} strokeWidth={5} />
            ))}
            {/* Snapped right half floating/tilted away */}
            <g transform="translate(88, 36) rotate(26)">
              <path d="M -22 -30 L 135 -30 L 135 30 L -34 30 L -14 10 L -36 -8 Z" fill="#f5c838" stroke={INK_V3} strokeWidth={8} strokeLinejoin="round" />
              {[10, 45, 80, 110].map((tx, i) => (
                <line key={i} x1={tx} y1={-30} x2={tx} y2={-6} stroke={INK_V3} strokeWidth={5} />
              ))}
            </g>
          </g>

          {/* Concept Callout */}
          <g transform="translate(540, 305)">
            <rect x={-410} y={-62} width={820} height={124} rx={22} fill="rgba(16,24,38,0.88)" stroke="#f5c838" strokeWidth={6} />
            <text x={0} y={-4} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={900} fontSize={40} fill="#f5c838">
              SIN LA HABILIDAD PARA MEDIR...
            </text>
            <text x={0} y={42} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={700} fontSize={32} fill="#e2ecf7">
              los propios errores son invisibles
            </text>
          </g>
        </ParallaxLayer>

        <DustMotesL6 frame={frame} count={16} color="rgba(255,228,128,0.52)" />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 18 — GRAN FINAL: EFECTO DUNNING-KRUGER (CEREBRO ? + PODIO #1!)
// Frames 2334..2512 (dur = 178)
// =============================================================================
export const Scene18GrandFinale: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titlePop = spring({ frame: frame - 8, fps, config: { damping: 13, stiffness: 185 } });
  const podiumPop = spring({ frame: frame - 26, fps, config: { damping: 14, stiffness: 170 } });
  const brainPulse = 0.96 + 0.05 * Math.sin(frame * 0.14);

  return (
    <Camera2D
      keys={[
        { f: 0, x: 540, y: 950, zoom: 1.03, rot: -0.2 },
        { f: 88, x: 540, y: 930, zoom: 1.1, rot: 0.2 },
        { f: 178, x: 540, y: 915, zoom: 1.14, rot: 0 },
      ]}
      punches={[
        { f: 16, deltaZoom: 0.08, dur: 22 },
        { f: 84, deltaZoom: 0.07, dur: 24 },
      ]}
      vignette={0.34}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <MaterialDefsV3 prefix="s18" />
        <defs>
          <linearGradient id="s18_bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#14223b" />
            <stop offset="52%" stopColor="#1f355c" />
            <stop offset="100%" stopColor="#2c2445" />
          </linearGradient>
          <radialGradient id="s18_sunBurst" cx="50%" cy="62%" r="48%">
            <stop offset="0%" stopColor="#ffe57f" stopOpacity={0.5} />
            <stop offset="60%" stopColor="#f5a623" stopOpacity={0.14} />
            <stop offset="100%" stopColor="#f5a623" stopOpacity={0} />
          </radialGradient>
        </defs>

        {/* L0: Rich Midnight-Sapphire Editorial Backdrop + Golden Sunburst behind #1 Podium */}
        <rect x={-160} y={-160} width={W + 320} height={H + 320} fill="url(#s18_bg)" />
        <circle cx={540} cy={1120} r={520} fill="url(#s18_sunBurst)" />

        {/* Subtle rotating light rays behind proud #1 podium */}
        <g transform={`translate(540, 1110) rotate(${frame * 0.25})`} opacity={0.18}>
          {Array.from({ length: 12 }).map((_, i) => (
            <polygon
              key={i}
              points="0,0 -44,-540 44,-540"
              fill="#ffe47a"
              transform={`rotate(${i * 30})`}
            />
          ))}
        </g>

        {/* L2: TOP HALF — GLOWING BRAIN SILHOUETTE + "?" + AUTHORITATIVE TITLE — 100% framed! */}
        <ParallaxLayer depth={0.75}>
          <g transform={`translate(540, ${380 + (1 - titlePop) * -60}) scale(${0.88 + 0.12 * titlePop})`}>
            {/* Neon Cyan Head Silhouette + Warm Glowing Brain + Golden "?" */}
            <g transform={`translate(-270, 10) scale(${brainPulse * 0.88})`}>
              <path
                d="M -68 125 L -68 72 C -106 44 -116 -22 -84 -78 C -56 -126 18 -140 72 -106 C 118 -78 124 -8 96 42 L 106 72 L 76 82 L 72 125 Z"
                fill="rgba(22,42,74,0.85)"
                stroke="#63d6ff"
                strokeWidth={8}
                strokeLinejoin="round"
              />
              {/* Glowing Orange Brain Cloud */}
              <path
                d="M -54 -22 C -68 -60 -36 -96 4 -90 C 32 -104 72 -80 68 -42 C 88 -18 68 24 32 22 C 6 38 -42 26 -54 -22 Z"
                fill="#ff8f32"
                stroke="#ffd87a"
                strokeWidth={5}
              />
              {/* Big Golden Question Mark */}
              <text x={38} y={62} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={132} fill="#ffe047" stroke={INK_V3} strokeWidth={5}>
                ?
              </text>
            </g>

            {/* Authoritative Bold Title with generous L/R safe margins */}
            <text x={112} y={-24} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={50} fill="#ffe047">
              EFECTO
            </text>
            <text x={112} y={36} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={50} fill="#ffffff">
              DUNNING-KRUGER
            </text>
            <line x1={-125} y1={64} x2={350} y2={64} stroke="#63d6ff" strokeWidth={5} strokeLinecap="round" />
            <text x={112} y={108} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={700} fontSize={26} fill="#cce6ff">
              La ilusión de saber lo que ignoramos
            </text>
          </g>
        </ParallaxLayer>

        {/* L3-L4: LOWER HALF — PROUD #1 PODIUM + PUZZLED ONLOOKERS (Reference Panel 15!) */}
        <ParallaxLayer depth={1.0}>
          {/* Ground platform */}
          <rect x={-160} y={1395} width={W + 320} height={620} fill="#1b182e" stroke={INK_V3} strokeWidth={8} />

          {/* Bewildered Onlooker Left + "?" */}
          <CharacterRigV3
            role="studentCarefulA"
            x={210}
            y={1445}
            scale={1.06}
            pose="stand"
            expr="confused"
            lookX={4}
            lookY={-3}
            idPrefix="s18l"
            seed={181}
          />
          <text x={165} y={960} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={94} fill="#ffe047" stroke={INK_V3} strokeWidth={5}>
            ?
          </text>

          {/* Bewildered Onlooker Right + "?" */}
          <CharacterRigV3
            role="dunning"
            x={870}
            y={1445}
            scale={1.06}
            flip={true}
            pose="chinRub"
            expr="curious"
            lookX={-4}
            lookY={-3}
            idPrefix="s18r"
            seed={182}
          />
          <text x={915} y={960} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={94} fill="#ffe047" stroke={INK_V3} strokeWidth={5}>
            ?
          </text>

          {/* PROUD #1 GOLDEN PODIUM + OVERCONFIDENT CHARACTER ON TOP! */}
          <g transform={`translate(540, ${1445 + (1 - podiumPop) * 180})`}>
            {/* Character standing proudly with hands on hips atop Podium #1! */}
            <CharacterRigV3
              role="studentConfident"
              x={0}
              y={-215}
              scale={1.2}
              pose="podiumProud"
              expr="euphoric"
              lookY={-2}
              idPrefix="s18p"
              seed={183}
            />
            {/* Wooden / Gold Podium Block #1 */}
            <rect x={-155} y={-220} width={310} height={225} rx={12} fill="#d99a26" stroke={INK_V3} strokeWidth={10} />
            <rect x={-172} y={-236} width={344} height={36} rx={8} fill="#f5c842" stroke={INK_V3} strokeWidth={8} />
            <text x={0} y={-68} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={140} fill={INK_V3}>
              1
            </text>
          </g>
        </ParallaxLayer>

        <DustMotesL6 frame={frame} count={18} color="rgba(255,232,128,0.65)" />
      </svg>
    </Camera2D>
  );
};
