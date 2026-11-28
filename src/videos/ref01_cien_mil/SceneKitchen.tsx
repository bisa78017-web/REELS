import React from 'react';
import { interpolate, Easing, useCurrentFrame } from 'remotion';
import { Camera2D, CamKey, ImpactKick } from '../../components/Camera2D';
import { Character, INK } from '../../components/Characters';
import { Briefcase, FlyingBills, FriendshipPhoto } from '../../components/Props2D';

type KitchenMode = 'offer' | 'imagineIntro' | 'decision';

export const SceneKitchen: React.FC<{ mode: KitchenMode }> = ({ mode }) => {
  const frame = useCurrentFrame(); // local frame inside Sequence

  // Water droplet cycle falling into the metal leak bucket on the wooden floor
  const dropT = (frame % 42) / 42;
  const dropY = 740 + dropT * dropT * 610;

  let keys: CamKey[] = [];
  let kicks: ImpactKick[] = [];

  // Default states
  let marcosExpr: React.ComponentProps<typeof Character>['expr'] = 'amazed';
  let marcosArm: React.ComponentProps<typeof Character>['armPose'] = 'onTable';
  let marcosLookX = 0.6;
  let tophatExpr: React.ComponentProps<typeof Character>['expr'] = 'smirk';
  let tophatArm: React.ComponentProps<typeof Character>['armPose'] = 'present';
  let tophatX = 1395;
  let tophatScale = 1.08;
  let tophatVisible = true;
  let leftCaseOpen = 1;
  let rightCaseOpen = 1;
  let showTableCases = true;
  let billsBurst1 = 0;
  let billsBurst2 = 0;
  let doorOpen = 0;

  if (mode === 'offer') {
    // Local frames 0..534 (0.00s .. 17.80s)
    keys = [
      { f: 0,   x: 1030, y: 1020, zoom: 1.24 }, // Marcos + both open briefcases + bills flying!
      { f: 64,  x: 1050, y: 1015, zoom: 1.26 },
      { f: 72,  x: 1340, y: 985,  zoom: 1.38 }, // "con una condición:" -> Top-Hat Man finger up!
      { f: 106, x: 1350, y: 980,  zoom: 1.42 },
      { f: 114, x: 1190, y: 1075, zoom: 1.78 }, // "Su mejor amigo recibiría el doble." -> Zoom Pablo's polaroid briefcase!
      { f: 184, x: 1185, y: 1065, zoom: 1.70 },
      { f: 194, x: 1130, y: 1015, zoom: 1.12 }, // "El hombre de la chistera abrió dos maletines."
      { f: 266, x: 1150, y: 1010, zoom: 1.14 },
      { f: 274, x: 1340, y: 1005, zoom: 1.28 }, // "Si dices que no, nadie cobra nada."
      { f: 342, x: 1350, y: 1000, zoom: 1.32 },
      { f: 350, x: 895,  y: 1020, zoom: 1.42 }, // "Con 100.000 Marcos..." -> hopeful close-up
      { f: 388, x: 895,  y: 1020, zoom: 1.44 },
      { f: 398, x: 760,  y: 1060, zoom: 1.04 }, // "...dejaría por fin el piso de alquiler." -> reveal leak bucket & radiator!
      { f: 446, x: 780,  y: 1055, zoom: 1.08 },
      { f: 454, x: 965,  y: 1025, zoom: 1.40 }, // "Pero no podía dejar de mirar el otro maletín."
      { f: 534, x: 1015, y: 1020, zoom: 1.54 },
    ];

    billsBurst1 = interpolate(frame, [6, 58], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    billsBurst2 = interpolate(frame, [202, 260], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

    if (frame < 70) {
      marcosExpr = 'amazed';
      marcosLookX = 0.7;
    } else if (frame < 192) {
      tophatArm = 'pointUp';
      tophatExpr = 'serious';
      marcosExpr = 'neutral';
    } else if (frame < 272) {
      tophatArm = 'present';
      tophatExpr = 'smirk';
      marcosExpr = 'amazed';
    } else if (frame < 348) {
      tophatArm = 'present';
      tophatExpr = frame % 12 < 6 ? 'talking' : 'serious';
      marcosExpr = 'frown';
    } else if (frame < 448) {
      marcosExpr = 'happy';
      marcosLookX = 0.3;
    } else {
      marcosExpr = frame > 480 ? 'jealous' : 'frown';
      marcosLookX = 1.0;
    }
  } else if (mode === 'imagineIntro') {
    // Local frames 0..70 (33.40s .. 35.75s)
    keys = [
      { f: 0,  x: 920, y: 1020, zoom: 1.28 },
      { f: 70, x: 900, y: 1010, zoom: 1.44 },
    ];
    marcosExpr = 'amazed';
    marcosLookX = 0.2;
  } else {
    // mode === 'decision': local frames 0..165 (38.70s .. 44.20s)
    keys = [
      { f: 0,   x: 900,  y: 1020, zoom: 1.30 }, // "Cerró el maletín:"
      { f: 44,  x: 920,  y: 1015, zoom: 1.38 },
      { f: 52,  x: 910,  y: 1010, zoom: 1.26 }, // "No."
      { f: 74,  x: 910,  y: 1010, zoom: 1.28 },
      { f: 82,  x: 1320, y: 985,  zoom: 1.22 }, // "El hombre de la chistera se tocó el sombrero"
      { f: 132, x: 1340, y: 985,  zoom: 1.24 },
      { f: 138, x: 1680, y: 1015, zoom: 0.96 }, // "...y se fue." -> walking out the door with both closed cases!
      { f: 165, x: 1710, y: 1015, zoom: 0.94 },
    ];
    kicks = [{ f: 18, amp: 16, dur: 12 }];

    leftCaseOpen = interpolate(frame, [10, 20], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.in(Easing.cubic),
    });
    rightCaseOpen = interpolate(frame, [74, 86], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

    if (frame < 50) {
      marcosExpr = 'grit';
      marcosArm = 'onTable';
    } else if (frame < 80) {
      marcosExpr = 'coldNo';
      marcosLookX = 0.6;
    } else if (frame < 135) {
      marcosExpr = 'coldNo';
      tophatExpr = 'gentleSmile';
      tophatArm = 'tipHat';
    } else {
      showTableCases = false;
      tophatExpr = 'gentleSmile';
      tophatArm = 'carryCases';
      tophatX = interpolate(frame, [135, 165], [1690, 1740], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
      tophatScale = 0.94;
      doorOpen = 1;
    }
  }

  return (
    <Camera2D keys={keys} kicks={kicks} vignette={0.26}>
      <svg width={2200} height={1920} viewBox="0 0 2200 1920" style={{ overflow: 'visible' }}>
        <defs>
          {/* Mint-green vertical striped apartment wallpaper */}
          <pattern id="mintStripe" width={64} height={64} patternUnits="userSpaceOnUse">
            <rect width={64} height={64} fill="#a9cbb8" />
            <rect width={32} height={64} fill="#9bc0ac" />
          </pattern>
          {/* Red & white checkered tablecloth */}
          <pattern id="checkerCloth" width={52} height={52} patternUnits="userSpaceOnUse">
            <rect width={52} height={52} fill="#fff7f7" />
            <rect width={26} height={26} fill="#e87a7a" />
            <rect x={26} y={26} width={26} height={26} fill="#e87a7a" />
            <rect x={26} y={0} width={26} height={26} fill="#f7c8c8" />
            <rect x={0} y={26} width={26} height={26} fill="#f7c8c8" />
          </pattern>
          {/* Warm pendant lamp light cone */}
          <linearGradient id="lampBeam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff8d6" stopOpacity={0.44} />
            <stop offset="100%" stopColor="#fff8d6" stopOpacity={0} />
          </linearGradient>
          {/* Night sky gradient */}
          <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#162147" />
            <stop offset="100%" stopColor="#2e4178" />
          </linearGradient>
        </defs>

        {/* Extended Back wall & Wooden Floor (ZERO black bars at any zoom!) */}
        <rect x={-400} y={-600} width={3000} height={1940} fill="url(#mintStripe)" />
        {/* Baseboard trim */}
        <rect x={-400} y={1300} width={3000} height={42} fill="#d6d0c4" stroke={INK} strokeWidth={5} />

        {/* Wooden plank floor */}
        <rect x={-400} y={1340} width={3000} height={1180} fill="#8c6239" />
        {[1410, 1490, 1580, 1680, 1790].map((fy, i) => (
          <line key={i} x1={0} y1={fy} x2={2200} y2={fy} stroke="#634224" strokeWidth={4} />
        ))}

        {/* LEFT: Night Window with Full Moon & City Skyline */}
        <g transform="translate(360, 560)">
          <rect x={0} y={0} width={280} height={360} rx={8} fill="url(#nightSky)" stroke="#f2eee6" strokeWidth={18} />
          <rect x={-10} y={-10} width={300} height={380} rx={10} fill="none" stroke={INK} strokeWidth={8} />
          {/* Full moon */}
          <circle cx={210} cy={76} r={34} fill="#fff7d6" />
          <circle cx={210} cy={76} r={48} fill="rgba(255,247,214,0.18)" />
          {/* City silhouettes & lit apartment windows */}
          <rect x={16} y={200} width={74} height={154} fill="#1b264d" />
          <rect x={102} y={160} width={86} height={194} fill="#151f40" />
          <rect x={196} y={220} width={68} height={134} fill="#1d2b54" />
          {[
            [30, 220], [56, 220], [30, 256], [56, 286],
            [118, 184], [150, 184], [118, 224], [150, 256], [118, 290],
            [212, 240], [238, 272],
          ].map(([wx, wy], i) => (
            <rect key={i} x={wx} y={wy} width={16} height={22} rx={2} fill="#ffe066" />
          ))}
          {/* Window sill */}
          <rect x={-22} y={356} width={324} height={24} rx={6} fill="#ede8de" stroke={INK} strokeWidth={7} />
          {/* Cute potted cactus on sill */}
          <g transform="translate(232, 356)">
            <path d="M -22 0 L -16 -36 L 16 -36 L 22 0 Z" fill="#d96b38" stroke={INK} strokeWidth={6} />
            <rect x={-12} y={-88} width={24} height={54} rx={12} fill="#5ca853" stroke={INK} strokeWidth={6} />
            <path d="M 12 -62 L 24 -62 L 24 -76" fill="none" stroke="#5ca853" strokeWidth={12} strokeLinecap="round" />
            <path d="M 12 -62 L 24 -62 L 24 -76" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          </g>
        </g>

        {/* White Ribbed Radiator below window */}
        <g transform="translate(380, 1020)">
          {Array.from({ length: 8 }).map((_, i) => (
            <rect key={i} x={i * 32} y={0} width={26} height={170} rx={12} fill="#ebeae6" stroke={INK} strokeWidth={6} />
          ))}
          <rect x={-8} y={26} width={266} height={14} rx={6} fill="#d6d5d0" stroke={INK} strokeWidth={5} />
          <rect x={-8} y={132} width={266} height={14} rx={6} fill="#d6d5d0" stroke={INK} strokeWidth={5} />
        </g>

        {/* Metal Leak Bucket on Wooden Floor + Falling Water Droplet ("piso de alquiler") */}
        <g transform="translate(540, 1372)">
          <ellipse cx={0} cy={6} rx={48} ry={12} fill="rgba(0,0,0,0.22)" />
          <path d="M -38 -62 L 38 -62 L 30 0 L -30 0 Z" fill="#9eaab8" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <ellipse cx={0} cy={-62} rx={38} ry={9} fill="#6ea7d4" stroke={INK} strokeWidth={5} />
        </g>
        <path
          d={`M 540 ${dropY - 18} C 547 ${dropY - 6} 547 ${dropY + 4} 540 ${dropY + 4} C 533 ${dropY + 4} 533 ${dropY - 6} 540 ${dropY - 18} Z`}
          fill="#6ec6ff"
          opacity={dropT < 0.92 ? 0.9 : 0}
        />

        {/* Framed Friendship Photo of Marcos & Pablo */}
        <FriendshipPhoto x={1210} y={670} scale={0.92} />

        {/* Hanging Orange Pendant Lamp + Soft Light Cone */}
        <g transform="translate(970, 440)">
          <polygon points="-24,250 24,250 260,820 -260,820" fill="url(#lampBeam)" />
          <line x1={0} y1={-440} x2={0} y2={195} stroke={INK} strokeWidth={6} />
          <path d="M -74 252 Q 0 170 74 252 Z" fill="#e6744c" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          <circle cx={0} cy={256} r={18} fill="#fff7cc" stroke={INK} strokeWidth={5} />
        </g>

        {/* White Refrigerator on right */}
        <g transform="translate(1480, 740)">
          <rect x={0} y={0} width={220} height={600} rx={16} fill="#edf0f5" stroke={INK} strokeWidth={8} />
          <line x1={0} y1={190} x2={220} y2={190} stroke={INK} strokeWidth={7} />
          <rect x={24} y={96} width={14} height={68} rx={7} fill="#aeb8c4" stroke={INK} strokeWidth={4} />
          <rect x={24} y={230} width={14} height={96} rx={7} fill="#aeb8c4" stroke={INK} strokeWidth={4} />
          {/* Sticky note with magnet */}
          <rect x={112} y={240} width={66} height={74} rx={3} fill="#fff9c4" stroke={INK} strokeWidth={4} />
          <circle cx={145} cy={246} r={7} fill="#e53935" />
          <line x1={124} y1={266} x2={166} y2={266} stroke="#8c8c8c" strokeWidth={3} />
          <line x1={124} y1={282} x2={160} y2={282} stroke="#8c8c8c" strokeWidth={3} />
        </g>

        {/* Apartment Exit Door on far right (for Top-Hat Man leaving!) */}
        <g transform="translate(1780, 720)">
          <rect x={0} y={0} width={210} height={620} rx={6} fill={doorOpen ? '#242c3d' : '#7a5230'} stroke={INK} strokeWidth={9} />
          {!doorOpen && <circle cx={34} cy={320} r={12} fill="#f2c94c" stroke={INK} strokeWidth={5} />}
        </g>

        {/* CHARACTERS BEHIND TABLE */}
        {/* Marcos seated on left side of table */}
        <Character
          who="marcos"
          x={820}
          y={1145}
          scale={1.0}
          seated
          expr={marcosExpr}
          armPose={marcosArm}
          lookX={marcosLookX}
          seed={1}
        />

        {/* Top-Hat Man standing right of table (or leaving at door!) */}
        {tophatVisible && (
          <Character
            who="tophat"
            x={tophatX}
            y={1355}
            scale={tophatScale}
            expr={tophatExpr}
            armPose={tophatArm}
            seed={3}
          />
        )}

        {/* Carrying both closed briefcases when leaving */}
        {mode === 'decision' && !showTableCases && (
          <g>
            <Briefcase x={tophatX - 64} y={1225} scale={0.55} open={0} />
            <Briefcase x={tophatX + 64} y={1225} scale={0.55} open={0} />
          </g>
        )}

        {/* DINING TABLE WITH RED/WHITE CHECKERED TABLECLOTH (strictly in front of Marcos -> ZERO clipping!) */}
        <g transform="translate(760, 1135)">
          {/* Table legs */}
          <rect x={36} y={160} width={24} height={150} fill="#6e4423" stroke={INK} strokeWidth={7} />
          <rect x={540} y={160} width={24} height={150} fill="#6e4423" stroke={INK} strokeWidth={7} />
          {/* Tabletop surface */}
          <polygon points="0,0 600,0 572,-34 28,-34" fill="#fff6f6" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          {/* Checkered cloth drape */}
          <rect x={0} y={0} width={600} height={175} rx={6} fill="url(#checkerCloth)" stroke={INK} strokeWidth={8} />
          <rect x={0} y={0} width={600} height={18} fill="rgba(0,0,0,0.12)" />
        </g>

        {/* TWO BRIEFCASES ON THE TABLE */}
        {showTableCases && (
          <g>
            {/* Left briefcase: Marcos's 100.000 */}
            <Briefcase x={945} y={1125} scale={0.95} open={leftCaseOpen} doubleStacks={false} />
            {/* Right briefcase: Pablo's 200.000 + Polaroid PABLO! */}
            <Briefcase x={1185} y={1125} scale={0.95} open={rightCaseOpen} doubleStacks pabloPhoto overflowBills={rightCaseOpen > 0.5} />
          </g>
        )}

        {/* Flying Euro Bills Particle Bursts! */}
        <FlyingBills x={1060} y={1020} progress={billsBurst1} count={16} />
        <FlyingBills x={1160} y={1020} progress={billsBurst2} count={14} />
      </svg>
    </Camera2D>
  );
};
