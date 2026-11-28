import React from 'react';
import { useCurrentFrame } from 'remotion';
import { ArmIKV2, INK_V2, LegIKV2, Vec2 } from '../../components/RigV2';

export type CampRole = 'rattler' | 'eagle' | 'sherif';
export type HairStyle = 'brownWave' | 'blondeScallop' | 'darkMessy' | 'auburnCurl' | 'capRed' | 'capBlue' | 'sherifGray';

export type CampExpr =
  | 'calm'
  | 'happy'
  | 'laugh'
  | 'curious'
  | 'tense'
  | 'angry'
  | 'furious'
  | 'sneaky'
  | 'thirsty'
  | 'effort'
  | 'thoughtful';

export type CampPose =
  | 'stand'
  | 'walk'
  | 'run'
  | 'tugPull'     // leaned back pulling tug-of-war rope with TRUE 2-Bone IK!
  | 'holdMatch'   // holding burning matchstick over flag
  | 'clipboard'   // Dr. Sherif observing & taking notes
  | 'whistle'     // Dr. Sherif blowing whistle
  | 'shout'       // fists up arguing in mess hall
  | 'thirstyHold' // holding upside-down empty canteen
  | 'wave'        // celebrating / high-five
  | 'batSwing'    // baseball batter swing!
  | 'seated';     // seated behind mess hall table

export interface CampCharProps {
  role: CampRole;
  hair: HairStyle;
  x: number;
  y: number; // feet baseline
  scale?: number;
  flip?: boolean;
  expr?: CampExpr;
  pose?: CampPose;
  walkPhase?: number;
  pullPhase?: number;
  lookX?: number;
  sweat?: boolean;
  skinTone?: 'peach' | 'warm' | 'tan';
  idPrefix: string;
  seed?: number;
}

const SKIN_STOPS = {
  peach: ['#fff0e2', '#fbdcc2', '#e4ba99'],
  warm: ['#ffffff', '#fbf6ef', '#e5dcd1'],
  tan: ['#fae2c8', '#e8c19a', '#c99c72'],
};

const SHIRT_STOPS: Record<CampRole, [string, string, string]> = {
  rattler: ['#e24c3e', '#c9382b', '#9c251b'],
  eagle: ['#3d7ad1', '#2b5fa8', '#1d437a'],
  sherif: ['#8a6c50', '#70553c', '#523c28'],
};

const CampHead: React.FC<{
  role: CampRole;
  hair: HairStyle;
  expr: CampExpr;
  cx: number;
  cy: number;
  tilt: number;
  blink: boolean;
  lookX: number;
  sweat: boolean;
  skinTone: 'peach' | 'warm' | 'tan';
  idPrefix: string;
}> = ({ role, hair, expr, cx, cy, tilt, blink, lookX, sweat, skinTone, idPrefix }) => {
  const headPath =
    'M -102 -8 C -106 -72 -62 -102 0 -102 C 62 -102 106 -72 102 -8 C 98 62 62 94 0 94 C -62 94 -98 62 -102 -8 Z';
  const [s0, s1, s2] = SKIN_STOPS[skinTone];
  const px = lookX * 7;

  const renderHair = () => {
    switch (hair) {
      case 'blondeScallop':
        return (
          <g>
            <path
              d="M -112 -36 C -106 -112 106 -112 112 -36 C 90 -56 68 -40 50 -54 C 28 -42 4 -58 -20 -56 C -50 -54 -84 -54 -112 -36 Z"
              fill="#f3cf56"
              stroke={INK_V2}
              strokeWidth={10}
              strokeLinejoin="round"
            />
            <path d="M -56 -82 Q 0 -96 62 -74" fill="none" stroke="#fff7c2" strokeWidth={8} strokeLinecap="round" />
            <path d="M -38 -66 Q 12 -76 70 -58" fill="none" stroke="#fff1a6" strokeWidth={5.5} strokeLinecap="round" />
          </g>
        );
      case 'darkMessy':
        return (
          <g>
            <path
              d="M -112 -34 C -108 -114 108 -114 112 -34 C 86 -54 64 -34 38 -52 C 12 -36 -18 -60 -48 -46 C -76 -36 -96 -46 -112 -34 Z"
              fill="#2f2521"
              stroke={INK_V2}
              strokeWidth={10}
              strokeLinejoin="round"
            />
            <path d="M -52 -82 Q -8 -94 34 -80" fill="none" stroke="#63534b" strokeWidth={8} strokeLinecap="round" />
          </g>
        );
      case 'auburnCurl':
        return (
          <g>
            <path
              d="M -112 -34 C -106 -114 106 -114 112 -34 C 86 -54 58 -40 30 -52 C 0 -40 -30 -56 -60 -46 C -84 -38 -98 -44 -112 -34 Z"
              fill="#a84c28"
              stroke={INK_V2}
              strokeWidth={10}
              strokeLinejoin="round"
            />
            <path d="M -50 -80 Q -4 -94 42 -78" fill="none" stroke="#d97b52" strokeWidth={8} strokeLinecap="round" />
          </g>
        );
      case 'capRed':
      case 'capBlue': {
        const capCol = hair === 'capRed' ? '#c9382b' : '#2b5fa8';
        const capHi = hair === 'capRed' ? '#ee6a5c' : '#5e96e0';
        return (
          <g>
            <path
              d="M -104 -36 C -100 -116 100 -116 104 -36 Z"
              fill={capCol}
              stroke={INK_V2}
              strokeWidth={10}
              strokeLinejoin="round"
            />
            <path d="M -58 -84 Q -10 -98 38 -82" fill="none" stroke={capHi} strokeWidth={9} strokeLinecap="round" />
            {/* Cap brim sticking right */}
            <path d="M -104 -36 Q 20 -48 134 -24 Q 60 -16 -104 -30 Z" fill={capCol} stroke={INK_V2} strokeWidth={9} strokeLinejoin="round" />
          </g>
        );
      }
      case 'sherifGray':
        return (
          <g>
            <path
              d="M -108 -34 C -102 -114 102 -114 108 -34 C 78 -62 34 -68 -8 -60 C -46 -52 -78 -56 -108 -34 Z"
              fill="#5d626b"
              stroke={INK_V2}
              strokeWidth={10}
              strokeLinejoin="round"
            />
            <path d="M -54 -84 Q 0 -98 52 -82" fill="none" stroke="#a6adb8" strokeWidth={9} strokeLinecap="round" />
          </g>
        );
      default:
        // brownWave (exact approved Marcos style!)
        return (
          <g>
            <path
              d="M -112 -36 C -106 -114 106 -114 112 -34 C 86 -54 54 -38 30 -44 C 2 -52 -28 -66 -62 -56 C -84 -50 -100 -42 -112 -36 Z"
              fill="#4b3220"
              stroke={INK_V2}
              strokeWidth={10}
              strokeLinejoin="round"
            />
            <path d="M -56 -80 Q -16 -94 18 -82" fill="none" stroke="#856549" strokeWidth={8} strokeLinecap="round" />
            <path d="M -36 -64 Q -6 -74 24 -66" fill="none" stroke="#856549" strokeWidth={6} strokeLinecap="round" />
          </g>
        );
    }
  };

  const renderEyes = () => {
    if (expr === 'happy' || expr === 'laugh') {
      if (blink) {
        return (
          <g stroke={INK_V2} strokeWidth={10} strokeLinecap="round">
            <line x1={-48} y1={-12} x2={-16} y2={-12} />
            <line x1={16} y1={-12} x2={48} y2={-12} />
          </g>
        );
      }
      return (
        <g fill="none" stroke={INK_V2} strokeWidth={10} strokeLinecap="round">
          <path d="M -50 -10 Q -32 -34 -14 -10" />
          <path d="M 14 -10 Q 32 -34 50 -10" />
        </g>
      );
    }
    if (expr === 'effort') {
      return (
        <g fill="none" stroke={INK_V2} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round">
          <path d="M -46 -22 L -18 -10 L -46 2" />
          <path d="M 46 -22 L 18 -10 L 46 2" />
        </g>
      );
    }
    if (blink) {
      return (
        <g stroke={INK_V2} strokeWidth={9} strokeLinecap="round">
          <line x1={-46} y1={-10} x2={-14} y2={-10} />
          <line x1={14} y1={-10} x2={46} y2={-10} />
        </g>
      );
    }
    return (
      <g>
        {/* Expressive large cartoon eyes */}
        <ellipse cx={-26} cy={-10} rx={22} ry={25} fill="#ffffff" stroke={INK_V2} strokeWidth={8} />
        <ellipse cx={26} cy={-10} rx={22} ry={25} fill="#ffffff" stroke={INK_V2} strokeWidth={8} />
        <circle cx={-24 + px} cy={-8} r={expr === 'furious' || expr === 'angry' ? 8 : 7} fill={INK_V2} />
        <circle cx={28 + px} cy={-8} r={expr === 'furious' || expr === 'angry' ? 8 : 7} fill={INK_V2} />
        <circle cx={-27 + px} cy={-12} r={2.5} fill="#ffffff" />
        <circle cx={25 + px} cy={-12} r={2.5} fill="#ffffff" />

        {/* Brows matching emotion */}
        {(expr === 'angry' || expr === 'furious' || expr === 'tense') && (
          <g stroke={INK_V2} strokeWidth={11} strokeLinecap="round">
            <line x1={-52} y1={-42} x2={-6} y2={-24} />
            <line x1={52} y1={-42} x2={6} y2={-24} />
          </g>
        )}
        {expr === 'sneaky' && (
          <g stroke={INK_V2} strokeWidth={10} strokeLinecap="round">
            <path d="M -50 -36 Q -26 -28 -6 -32" fill="none" />
            <path d="M 6 -32 Q 26 -28 50 -36" fill="none" />
          </g>
        )}
        {(expr === 'thirsty' || expr === 'curious' || expr === 'thoughtful') && (
          <g stroke={INK_V2} strokeWidth={10} strokeLinecap="round" fill="none">
            <path d="M -50 -38 Q -28 -48 -8 -40" />
            <path d="M 8 -40 Q 28 -48 50 -38" />
          </g>
        )}
        {expr === 'thirsty' && (
          <g stroke={INK_V2} strokeWidth={7} strokeLinecap="round">
            <line x1={-46} y1={-14} x2={-6} y2={-8} />
            <line x1={6} y1={-8} x2={46} y2={-14} />
          </g>
        )}
      </g>
    );
  };

  const renderMouth = () => {
    switch (expr) {
      case 'laugh':
        return (
          <g transform="translate(0, 14)">
            <path d="M -34 0 Q 0 5 34 0 C 32 38 -32 38 -34 0 Z" fill="#2b1e1c" stroke={INK_V2} strokeWidth={7} />
            <rect x={-26} y={2} width={52} height={8} rx={3} fill="#ffffff" />
            <ellipse cx={0} cy={27} rx={18} ry={10} fill="#963e3c" />
          </g>
        );
      case 'happy':
      case 'sneaky':
        return <path d="M -24 22 Q 0 42 24 22" fill="none" stroke={INK_V2} strokeWidth={8.5} strokeLinecap="round" />;
      case 'furious':
        return (
          <g transform="translate(0, 18)">
            <path d="M -32 22 C -30 -8 30 -8 32 22 Z" fill="#2b1e1c" stroke={INK_V2} strokeWidth={7} strokeLinejoin="round" />
            <rect x={-22} y={3} width={44} height={7} rx={2} fill="#ffffff" />
          </g>
        );
      case 'angry':
      case 'tense':
        return <path d="M -22 36 Q 0 20 22 36" fill="none" stroke={INK_V2} strokeWidth={8.5} strokeLinecap="round" />;
      case 'effort':
        return (
          <g transform="translate(0, 22)">
            <rect x={-28} y={-8} width={56} height={24} rx={10} fill="#ffffff" stroke={INK_V2} strokeWidth={7} />
            <line x1={-26} y1={4} x2={26} y2={4} stroke={INK_V2} strokeWidth={5} />
            <line x1={-10} y1={-8} x2={-10} y2={16} stroke={INK_V2} strokeWidth={4.5} />
            <line x1={10} y1={-8} x2={10} y2={16} stroke={INK_V2} strokeWidth={4.5} />
          </g>
        );
      case 'thirsty':
        return (
          <g transform="translate(0, 22)">
            <ellipse cx={0} cy={8} rx={15} ry={18} fill="#2b1e1c" stroke={INK_V2} strokeWidth={6} />
            <ellipse cx={0} cy={22} rx={11} ry={12} fill="#e06c75" stroke={INK_V2} strokeWidth={5} />
          </g>
        );
      case 'curious':
        return <ellipse cx={4} cy={30} rx={11} ry={13} fill={INK_V2} />;
      default:
        return <path d="M -18 28 Q 2 34 20 26" fill="none" stroke={INK_V2} strokeWidth={8} strokeLinecap="round" />;
    }
  };

  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${tilt})`}>
      <defs>
        <clipPath id={`${idPrefix}_hc`}>
          <path d={headPath} />
        </clipPath>
        <radialGradient id={`${idPrefix}_sk`} cx="36%" cy="32%" r="70%">
          <stop offset="0%" stopColor={s0} />
          <stop offset="68%" stopColor={s1} />
          <stop offset="100%" stopColor={s2} />
        </radialGradient>
      </defs>

      <path d={headPath} fill={`url(#${idPrefix}_sk)`} />
      <g clipPath={`url(#${idPrefix}_hc)`}>
        {/* Cel-shading crescent shadow */}
        <path d="M 52 -94 C 114 -44 112 54 30 98 L 128 104 L 128 -108 Z" fill="rgba(160,108,72,0.18)" />
        {/* Crisp left highlight */}
        <path d="M -86 -38 C -92 16 -68 64 -22 80" fill="none" stroke="rgba(255,255,255,0.52)" strokeWidth={11} strokeLinecap="round" />
        {hair !== 'capRed' && hair !== 'capBlue' && renderHair()}
      </g>

      <path d={headPath} fill="none" stroke={INK_V2} strokeWidth={11.5} strokeLinejoin="round" />
      {(hair === 'capRed' || hair === 'capBlue') && renderHair()}

      {renderEyes()}
      {renderMouth()}

      {/* Dr. Muzafer Sherif signature 1954 round glasses + neat gray mustache! */}
      {role === 'sherif' && (
        <g>
          <circle cx={-26} cy={-10} r={28} fill="rgba(210,240,255,0.22)" stroke="#3d352e" strokeWidth={5.5} />
          <circle cx={26} cy={-10} r={28} fill="rgba(210,240,255,0.22)" stroke="#3d352e" strokeWidth={5.5} />
          <line x1={2} y1={-10} x2={-2} y2={-10} stroke="#3d352e" strokeWidth={5.5} />
          <path d="M -32 22 Q 0 10 32 22 Q 14 30 0 24 Q -14 30 -32 22 Z" fill="#5d626b" stroke={INK_V2} strokeWidth={5} />
        </g>
      )}

      {sweat && (
        <path
          d="M 74 -44 C 88 -24 88 -6 74 -6 C 60 -6 60 -24 74 -44 Z"
          fill="#6ec6ff"
          stroke={INK_V2}
          strokeWidth={5.5}
        />
      )}
    </g>
  );
};

export const CampCharacter: React.FC<CampCharProps> = ({
  role,
  hair,
  x,
  y,
  scale = 1,
  flip = false,
  expr = 'calm',
  pose = 'stand',
  walkPhase = 0,
  pullPhase = 0,
  lookX = 0,
  sweat = false,
  skinTone = 'peach',
  idPrefix,
  seed = 1,
}) => {
  const frame = useCurrentFrame();
  const isSherif = role === 'sherif';
  const breathe = Math.sin(frame * 0.1 + seed * 1.9) * 3;
  const blinkCyc = (frame + seed * 41) % 108;
  const blink = blinkCyc >= 102 && blinkCyc <= 105;

  const legH = isSherif ? 168 : 138;
  const bodyH = isSherif ? 160 : 138;
  const [c0, c1, c2] = SHIRT_STOPS[role];

  // Dynamic body lean & bob based on pose!
  let torsoTilt = 0;
  let hipX = 0;
  let hipY = pose === 'seated' ? -24 : -legH;

  if (pose === 'walk') {
    torsoTilt = 7;
    hipY += Math.abs(Math.cos(walkPhase)) * -10;
  } else if (pose === 'run') {
    torsoTilt = 18;
    hipY += Math.abs(Math.cos(walkPhase)) * -16;
  } else if (pose === 'tugPull') {
    // Leaned HARD backward pulling rope with physical effort heave!
    const heave = Math.sin(pullPhase) * 9;
    torsoTilt = -24 - heave * 0.45;
    hipX = -18 - heave;
    hipY = -legH + 18;
  } else if (pose === 'thirstyHold') {
    torsoTilt = 10;
    hipY += 6;
  } else if (pose === 'batSwing') {
    torsoTilt = -10 + Math.sin(frame * 0.35) * 20;
  }

  // Foot target positions for TRUE 2-Bone IK!
  let footFar: Vec2 = { x: -24, y: -12 };
  let footNear: Vec2 = { x: 24, y: -12 };
  if (pose === 'walk' || pose === 'run') {
    const stride = pose === 'run' ? 66 : 46;
    const lift = pose === 'run' ? 38 : 22;
    footFar = {
      x: Math.sin(walkPhase + Math.PI) * stride,
      y: -12 - Math.max(0, Math.cos(walkPhase + Math.PI)) * lift,
    };
    footNear = {
      x: Math.sin(walkPhase) * stride,
      y: -12 - Math.max(0, Math.cos(walkPhase)) * lift,
    };
  } else if (pose === 'tugPull') {
    // Planted wide bracing heels firmly against ground!
    footFar = { x: -58, y: -12 };
    footNear = { x: 52, y: -12 };
  }

  // Exact SVG clockwise rotation matrix around hip (hipX, hipY):
  // A local torso point (lx, ly) rotated by +torsoTilt degrees maps to:
  //   wx = hipX + lx * cos(rad) - ly * sin(rad)
  //   wy = hipY + lx * sin(rad) + ly * cos(rad)
  const rad = (torsoTilt * Math.PI) / 180;
  const sinT = Math.sin(rad);
  const cosT = Math.cos(rad);
  const rotPt = (lx: number, ly: number): Vec2 => ({
    x: hipX + lx * cosT - ly * sinT,
    y: hipY + lx * sinT + ly * cosT,
  });

  const shY = -bodyH * 0.74;
  const shoulderFarRaw = rotPt(-36, shY);
  const shoulderNearRaw = rotPt(36, shY);
  const headCenterRaw = rotPt(0, -(bodyH + 74));

  const shoulderFar: Vec2 = { x: shoulderFarRaw.x, y: shoulderFarRaw.y + breathe * 0.45 };
  const shoulderNear: Vec2 = { x: shoulderNearRaw.x, y: shoulderNearRaw.y + breathe * 0.45 };
  const headCenter: Vec2 = { x: headCenterRaw.x, y: headCenterRaw.y + breathe };

  // Natural leg segment lengths (relaxed nearly-straight when standing; crisp athletic bend only when walking/running/tugging!)
  const isDynamicLegs = pose === 'walk' || pose === 'run' || pose === 'tugPull';
  const legSeg = isDynamicLegs ? legH * 0.525 : (legH - 12) * 0.503;

  // Arm IK targets per pose!
  let handFar: Vec2 = { x: shoulderFar.x - 36, y: shoulderFar.y + 88 };
  let handNear: Vec2 = { x: shoulderNear.x + 36, y: shoulderNear.y + 88 };
  if (pose === 'walk' || pose === 'run') {
    const sw = Math.sin(walkPhase) * (pose === 'run' ? 58 : 34);
    handFar = { x: shoulderFar.x + sw, y: shoulderFar.y + 78 - Math.abs(sw) * 0.2 };
    handNear = { x: shoulderNear.x - sw, y: shoulderNear.y + 78 - Math.abs(sw) * 0.2 };
  } else if (pose === 'tugPull') {
    const heave = Math.sin(pullPhase) * 14;
    handFar = { x: 118 - heave, y: hipY - 56 };
    handNear = { x: 78 - heave, y: hipY - 50 };
  } else if (pose === 'holdMatch') {
    handFar = { x: shoulderFar.x - 28, y: shoulderFar.y + 86 };
    handNear = { x: shoulderNear.x + 92, y: shoulderNear.y + 18 + Math.sin(frame * 0.2) * 5 };
  } else if (pose === 'clipboard') {
    handFar = { x: shoulderFar.x + 68, y: shoulderFar.y + 34 };
    handNear = { x: shoulderNear.x + 56, y: shoulderNear.y + 30 + Math.sin(frame * 0.4) * 8 };
  } else if (pose === 'whistle') {
    handFar = { x: shoulderFar.x - 30, y: shoulderFar.y + 82 };
    handNear = { x: headCenter.x + 34, y: headCenter.y + 34 };
  } else if (pose === 'shout') {
    const shake = Math.sin(frame * 0.55 + seed) * 14;
    handFar = { x: shoulderFar.x - 62, y: shoulderFar.y - 62 + shake };
    handNear = { x: shoulderNear.x + 76, y: shoulderNear.y - 68 - shake };
  } else if (pose === 'wave') {
    const w = Math.sin(frame * 0.35 + seed) * 28;
    handFar = { x: shoulderFar.x - 32, y: shoulderFar.y + 82 };
    handNear = { x: shoulderNear.x + 62 + w, y: shoulderNear.y - 94 };
  } else if (pose === 'thirstyHold') {
    handFar = { x: shoulderFar.x - 24, y: shoulderFar.y + 82 };
    handNear = { x: shoulderNear.x + 84, y: shoulderNear.y - 12 + Math.sin(frame * 0.25) * 6 };
  } else if (pose === 'batSwing') {
    handFar = { x: shoulderNear.x + 48, y: shoulderNear.y - 26 };
    handNear = { x: shoulderNear.x + 56, y: shoulderNear.y - 18 };
  } else if (pose === 'seated') {
    handFar = { x: shoulderFar.x - 34, y: shoulderFar.y + 66 };
    handNear = { x: shoulderNear.x + 68, y: shoulderNear.y + 38 + Math.sin(frame * 0.4 + seed) * 14 };
  }

  const bodyPath = `M -50 ${-bodyH + 10} C -40 ${-bodyH - 8} 40 ${-bodyH - 8} 50 ${-bodyH + 10} L 60 0 L -60 0 Z`;

  return (
    <g transform={`translate(${x}, ${y}) scale(${flip ? -scale : scale}, ${scale})`}>
      <defs>
        <clipPath id={`${idPrefix}_tc`}>
          <path d={bodyPath} />
        </clipPath>
        <linearGradient id={`${idPrefix}_tg`} x1="0" y1="0" x2="1" y2="0.2">
          <stop offset="0%" stopColor={c0} />
          <stop offset="68%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </linearGradient>
      </defs>

      {/* Ground contact shadow */}
      {pose !== 'seated' && <ellipse cx={hipX * 0.4} cy={4} rx={68} ry={15} fill="rgba(26,20,14,0.24)" />}

      {/* FAR ARM */}
      <ArmIKV2 shoulder={shoulderFar} target={handFar} L1={64} L2={62} bendDir={-1} strokeWidth={13} handR={13} />

      {/* LEGS WITH TRUE 2-BONE IK (natural relaxed stance when standing, real knee bend when moving/tugging!) */}
      {pose !== 'seated' && (
        <>
          <LegIKV2
            hip={{ x: hipX - 20, y: hipY }}
            foot={footFar}
            L1={legSeg}
            L2={legSeg}
            bendDir={1}
            strokeWidth={13}
            dim
          />
          <LegIKV2
            hip={{ x: hipX + 18, y: hipY }}
            foot={footNear}
            L1={legSeg}
            L2={legSeg}
            bendDir={1}
            strokeWidth={14}
          />
        </>
      )}

      {/* TILTED TORSO WITH WHITE SPECULAR HIGHLIGHT & TEAM INSIGNIA */}
      <g transform={`translate(${hipX}, ${hipY + breathe * 0.4}) rotate(${torsoTilt})`}>
        <path d={bodyPath} fill={`url(#${idPrefix}_tg)`} />
        <g clipPath={`url(#${idPrefix}_tc)`}>
          {/* Signature white specular highlight bar on left side! */}
          <path
            d={`M -36 ${-bodyH + 26} Q -44 ${-bodyH * 0.45} -46 -12`}
            fill="none"
            stroke="rgba(255,255,255,0.52)"
            strokeWidth={13}
            strokeLinecap="round"
          />
          {role === 'sherif' ? (
            <>
              <polygon points="-24,-154 24,-154 0,-86" fill="#f7f5f0" stroke={INK_V2} strokeWidth={4} />
              <polygon points="-8,-146 8,-146 11,-90 0,-76 -11,-90" fill="#a82820" stroke={INK_V2} strokeWidth={4} />
              <line x1={0} y1={-76} x2={0} y2={-4} stroke="#3d2c1d" strokeWidth={5} />
              <circle cx={-16} cy={-54} r={5} fill="#3d2c1d" />
              <circle cx={-16} cy={-24} r={5} fill="#3d2c1d" />
            </>
          ) : (
            <>
              {/* Camp crew neckline + team crest badge (always un-mirrored even when flip=true!) */}
              <path d={`M -24 ${-bodyH + 4} Q 0 ${-bodyH + 22} 24 ${-bodyH + 4}`} fill="none" stroke={INK_V2} strokeWidth={6} />
              <g transform={`translate(20, ${-bodyH * 0.48}) scale(${flip ? -1 : 1}, 1)`}>
                <circle cx={0} cy={0} r={16} fill="#ffe066" stroke={INK_V2} strokeWidth={4.5} />
                <text x={0} y={7} textAnchor="middle" fontSize={20} fontWeight={900} fill={INK_V2} fontFamily="Arial, sans-serif">
                  {role === 'rattler' ? 'R' : 'E'}
                </text>
              </g>
            </>
          )}
        </g>
        <path d={bodyPath} fill="none" stroke={INK_V2} strokeWidth={10.5} strokeLinejoin="round" />
      </g>

      {/* CHUBBY CEL-SHADED HEAD */}
      <CampHead
        role={role}
        hair={hair}
        expr={expr}
        cx={headCenter.x}
        cy={headCenter.y}
        tilt={torsoTilt * 0.65}
        blink={blink}
        lookX={lookX}
        sweat={sweat}
        skinTone={skinTone}
        idPrefix={idPrefix}
      />

      {/* NEAR ARM + CONTEXTUAL HELD PROPS! */}
      <ArmIKV2 shoulder={shoulderNear} target={handNear} L1={66} L2={64} bendDir={1} strokeWidth={13.5} handR={14} />

      {/* Burning matchstick held by Eagle boy in Hook */}
      {pose === 'holdMatch' && (
        <g transform={`translate(${handNear.x + 8}, ${handNear.y - 6}) rotate(22)`}>
          <rect x={0} y={-5} width={54} height={10} rx={4} fill="#d9a66c" stroke={INK_V2} strokeWidth={4} />
          <circle cx={56} cy={0} r={8} fill="#b71c1c" stroke={INK_V2} strokeWidth={3} />
          <path
            d={`M 56 -6 C 46 -26 56 -48 64 -26 C 68 -14 62 -6 56 -6 Z`}
            fill="#ff9800"
            stroke="#e65100"
            strokeWidth={3}
            transform={`scale(${0.92 + Math.sin(frame * 0.6) * 0.14})`}
          />
          <ellipse cx={58} cy={-16} rx={5} ry={10} fill="#fff176" />
        </g>
      )}

      {/* Clipboard held by Dr. Sherif */}
      {pose === 'clipboard' && (
        <g transform={`translate(${handFar.x + 12}, ${handFar.y - 14}) rotate(-8)`}>
          <rect x={-32} y={-44} width={64} height={84} rx={6} fill="#9e6b3d" stroke={INK_V2} strokeWidth={6} />
          <rect x={-24} y={-32} width={48} height={64} fill="#ffffff" stroke={INK_V2} strokeWidth={3.5} />
          <rect x={-14} y={-48} width={28} height={12} rx={3} fill="#b0bec5" stroke={INK_V2} strokeWidth={4} />
          <line x1={-16} y1={-16} x2={16} y2={-16} stroke="#78909c" strokeWidth={4} />
          <line x1={-16} y1={-2} x2={16} y2={-2} stroke="#78909c" strokeWidth={4} />
          <line x1={-16} y1={12} x2={8} y2={12} stroke="#78909c" strokeWidth={4} />
        </g>
      )}

      {/* Upside-down empty canteen ("Nadie podía ganar esa sed.") */}
      {pose === 'thirstyHold' && (
        <g transform={`translate(${handNear.x + 16}, ${handNear.y + 8}) rotate(155)`}>
          <circle cx={0} cy={0} r={26} fill="#7d8f69" stroke={INK_V2} strokeWidth={6} />
          <rect x={-8} y={-36} width={16} height={14} rx={3} fill="#cfd8dc" stroke={INK_V2} strokeWidth={5} />
          {/* One tiny empty air puff / dust drop */}
          <circle cx={0} cy={-50 - (frame % 18) * 1.5} r={4} fill="#81d4fa" opacity={1 - (frame % 18) / 18} />
        </g>
      )}

      {/* Baseball bat */}
      {pose === 'batSwing' && (
        <g transform={`translate(${handNear.x}, ${handNear.y}) rotate(${-50 + Math.sin(frame * 0.45) * 75})`}>
          <path d="M 0 -6 L 132 -16 C 142 -16 142 16 132 16 L 0 6 Z" fill="#d49b57" stroke={INK_V2} strokeWidth={6} />
        </g>
      )}
    </g>
  );
};
