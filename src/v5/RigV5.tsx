import React from 'react';
import { useCurrentFrame } from 'remotion';
import { solve2BoneIK, Vec2 } from '../components/RigV2';
import { INK_V5 } from './MaterialsV5';

/**
 * SHADO CLIPS V5 — 19TH-CENTURY FRENCH PSYCHOLOGICAL RIG (PARIS 1880–1897)
 * Characters:
 *  - Mademoiselle X: pale, fragile, disturbingly calm & rationally convinced (NOT panicked!)
 *  - Dr. Jules Cotard (1880/1882): serious French neurologist, analytical curiosity & quiet astonishment
 *  - Dr. Jules Séglas (1897): distinguished French psychiatrist naming "Síndrome de Cotard"
 *  - Period Parisian passersby for layered 1880 street depth
 */

export type V5Role = 'mademoiselleX' | 'cotard' | 'seglas' | 'parisianGentleman' | 'parisianLady';

export type V5Emotion =
  | 'eerieSerenity'
  | 'coldLogic'
  | 'emptiness'
  | 'clinicalObserve'
  | 'perplexed'
  | 'reflective'
  | 'solemn';

export type V5View = 'front' | 'threeQuarter' | 'profile' | 'back';

export type V5Action =
  | 'sitCalmHandsLap'
  | 'sitIndifferent'
  | 'writeQuill'
  | 'holdNotebook'
  | 'standSerene'
  | 'inspectSelf'
  | 'walkParis'
  | 'portrait';

export interface RigV5Props {
  role: V5Role;
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  view?: V5View;
  emotion?: V5Emotion;
  action?: V5Action;
  behindFurniture?: boolean;
  walkPhase?: number;
  lookX?: number;
  lookY?: number;
  headTilt?: number;
  breathVapor?: boolean; // Subtle translucent cold breath vapor for "eternal" & "still breathing" scenes!
  idPrefix: string;
  seed?: number;
}

interface CharV5Style {
  skin: [string, string, string];
  coat: [string, string];
  waistcoat: string;
  collar: string;
  bottom: string;
  hair: 'victorianBun' | 'cotardBeard' | 'seglasGray' | 'topHat' | 'bonnet';
  glasses?: boolean;
  cameo?: boolean;
  pocketChain?: boolean;
  slender?: boolean;
}

const V5_STYLES: Record<V5Role, CharV5Style> = {
  mademoiselleX: {
    // Porcelain pale ivory complexion — unsettlingly serene & fragile
    skin: ['#faf4ec', '#ece2d6', '#cbc0b2'],
    coat: ['#38323b', '#262129'],
    waistcoat: '#2e2932',
    collar: '#e8e0d2',
    bottom: '#242029',
    hair: 'victorianBun',
    cameo: true,
    slender: true,
  },
  cotard: {
    skin: ['#f5e4d4', '#e3c7ae', '#bfa084'],
    coat: ['#272c36', '#1b1f26'],
    waistcoat: '#3d3935',
    collar: '#f2ece1',
    bottom: '#1f232b',
    hair: 'cotardBeard',
    pocketChain: true,
  },
  seglas: {
    skin: ['#f2e2d4', '#dec4ad', '#ba9b82'],
    coat: ['#3b2a30', '#291c21'],
    waistcoat: '#4a433e',
    collar: '#f5efe6',
    bottom: '#232226',
    hair: 'seglasGray',
    glasses: true,
    pocketChain: true,
  },
  parisianGentleman: {
    skin: ['#edd9c7', '#d4baa3', '#b3957c'],
    coat: ['#2c3038', '#1f2229'],
    waistcoat: '#423c36',
    collar: '#ebe4d8',
    bottom: '#21242b',
    hair: 'topHat',
  },
  parisianLady: {
    skin: ['#f5e6da', '#e0cab8', '#bda490'],
    coat: ['#424b59', '#2e3540'],
    waistcoat: '#39414f',
    collar: '#efe8dc',
    bottom: '#2c323d',
    hair: 'bonnet',
    slender: true,
  },
};

const ArmV5: React.FC<{ shoulder: Vec2; target: Vec2; bendDir: 1 | -1; sleeve: string; skin: string; cuff?: boolean }> = ({
  shoulder,
  target,
  bendDir,
  sleeve,
  skin,
  cuff = true,
}) => {
  const { joint: elbow } = solve2BoneIK(shoulder, target, 56, 54, bendDir);
  return (
    <g>
      <path
        d={`M ${shoulder.x} ${shoulder.y} L ${elbow.x} ${elbow.y} L ${target.x} ${target.y}`}
        fill="none"
        stroke={INK_V5}
        strokeWidth={21}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={`M ${shoulder.x} ${shoulder.y} L ${elbow.x} ${elbow.y} L ${target.x} ${target.y}`}
        fill="none"
        stroke={sleeve}
        strokeWidth={11.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {cuff && <circle cx={target.x} cy={target.y} r={11} fill="#e8e0d2" stroke={INK_V5} strokeWidth={4.5} />}
      <circle cx={target.x + (bendDir > 0 ? 4 : -4)} cy={target.y + 1} r={10.5} fill={skin} stroke={INK_V5} strokeWidth={5} />
    </g>
  );
};

const LegV5: React.FC<{ hip: Vec2; foot: Vec2; L1: number; L2: number; col: string; dim?: boolean }> = ({
  hip,
  foot,
  L1,
  L2,
  col,
  dim = false,
}) => {
  const { joint: knee } = solve2BoneIK(hip, foot, L1, L2, 1);
  return (
    <g opacity={dim ? 0.88 : 1}>
      <path d={`M ${hip.x} ${hip.y} L ${knee.x} ${knee.y} L ${foot.x} ${foot.y}`} fill="none" stroke={INK_V5} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M ${hip.x} ${hip.y} L ${knee.x} ${knee.y} L ${foot.x} ${foot.y}`} fill="none" stroke={col} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx={foot.x + 10} cy={foot.y + 4} rx={19} ry={9.5} fill="#1d1a1e" stroke={INK_V5} strokeWidth={5.5} />
    </g>
  );
};

const HairV5: React.FC<{ type: CharV5Style['hair']; view: V5View }> = ({ type, view }) => {
  if (view === 'back') {
    if (type === 'victorianBun') {
      return (
        <g>
          <ellipse cx={0} cy={-12} rx={96} ry={94} fill="#362824" stroke={INK_V5} strokeWidth={8.5} />
          <circle cx={0} cy={30} r={34} fill="#2e211e" stroke={INK_V5} strokeWidth={8} />
          <path d="M -52 -56 Q 0 -78 52 -56" fill="none" stroke="#5c4640" strokeWidth={6} strokeLinecap="round" />
        </g>
      );
    }
    return <ellipse cx={0} cy={-12} rx={98} ry={94} fill={type === 'seglasGray' ? '#7a7e85' : '#2b2421'} stroke={INK_V5} strokeWidth={8.5} />;
  }

  if (view === 'profile') {
    if (type === 'victorianBun') {
      return (
        <g>
          {/* Low tidy 1880s Victorian chignon bun at nape */}
          <circle cx={-94} cy={14} r={34} fill="#2e211e" stroke={INK_V5} strokeWidth={8} />
          <path
            d="M -92 14 C -106 -52 -66 -112 8 -108 C 56 -106 84 -78 82 -48 C 50 -62 10 -60 -20 -36 C -42 -16 -52 16 -58 46 C -76 42 -88 30 -92 14 Z"
            fill="#382925"
            stroke={INK_V5}
            strokeWidth={8.5}
            strokeLinejoin="round"
          />
          <path d="M -68 -54 Q -24 -86 34 -74" fill="none" stroke="#614a44" strokeWidth={6} strokeLinecap="round" />
        </g>
      );
    }
    return (
      <g>
        <path
          d="M -94 12 C -106 -54 -68 -114 8 -110 C 56 -108 82 -82 80 -54 C 48 -68 12 -66 -18 -40 C -40 -20 -46 10 -50 40 C -72 40 -88 28 -94 12 Z"
          fill={type === 'seglasGray' ? '#7a7e85' : '#2e2520'}
          stroke={INK_V5}
          strokeWidth={8.5}
        />
      </g>
    );
  }

  switch (type) {
    case 'victorianBun':
      return (
        <g>
          {/* Subtle Victorian side chignon peeking at back */}
          <circle cx={-94} cy={8} r={28} fill="#2c201d" stroke={INK_V5} strokeWidth={8} />
          {/* Center-parted sleek 1880s dark chestnut hair */}
          <path
            d="M -100 6 C -106 -68 -58 -114 0 -112 C 58 -114 106 -68 100 6 C 84 -32 52 -56 4 -52 C -46 -56 -84 -32 -100 6 Z"
            fill="#382925"
            stroke={INK_V5}
            strokeWidth={8.5}
            strokeLinejoin="round"
          />
          <line x1={0} y1={-110} x2={0} y2={-52} stroke="#211815" strokeWidth={4} />
          <path d="M -66 -66 Q -34 -92 -10 -78" fill="none" stroke="#614a44" strokeWidth={6} strokeLinecap="round" />
          <path d="M 10 -78 Q 34 -92 66 -66" fill="none" stroke="#614a44" strokeWidth={6} strokeLinecap="round" />
        </g>
      );
    case 'cotardBeard':
      return (
        <g>
          <path
            d="M -102 -18 C -106 -86 -56 -118 4 -116 C 64 -114 106 -80 102 -18 C 78 -52 44 -60 2 -54 C -38 -48 -74 -58 -102 -18 Z"
            fill="#2d241f"
            stroke={INK_V5}
            strokeWidth={8.5}
          />
          <path d="M -56 -82 Q -4 -98 50 -80" fill="none" stroke="#594a42" strokeWidth={6.5} strokeLinecap="round" />
        </g>
      );
    case 'seglasGray':
      return (
        <g>
          <path
            d="M -102 -20 C -104 -84 -58 -116 2 -114 C 64 -112 106 -80 102 -20 C 78 -54 44 -62 4 -58 C -38 -54 -74 -62 -102 -20 Z"
            fill="#7a7f87"
            stroke={INK_V5}
            strokeWidth={8.5}
          />
          <path d="M -54 -84 Q 0 -100 54 -82" fill="none" stroke="#bcc2cc" strokeWidth={6.5} strokeLinecap="round" />
        </g>
      );
    case 'topHat':
      return (
        <g>
          <rect x={-72} y={-196} width={144} height={120} rx={6} fill="#1d1e24" stroke={INK_V5} strokeWidth={8} />
          <rect x={-72} y={-96} width={144} height={18} fill="#3d3530" />
          <ellipse cx={0} cy={-74} rx={114} ry={18} fill="#25272e" stroke={INK_V5} strokeWidth={7} />
        </g>
      );
    default:
      // 1880s Parisian bonnet
      return (
        <g>
          <path d="M -98 -24 C -102 -104 102 -104 98 -24 C 52 -56 -52 -56 -98 -24 Z" fill="#3b4252" stroke={INK_V5} strokeWidth={8.5} />
          <path d="M -96 -46 Q 0 -64 96 -46" fill="none" stroke="#b59460" strokeWidth={7} />
        </g>
      );
  }
};

const HeadV5: React.FC<{
  style: CharV5Style;
  role: V5Role;
  view: V5View;
  emotion: V5Emotion;
  cx: number;
  cy: number;
  tilt: number;
  blink: boolean;
  lookX: number;
  lookY: number;
  breathVapor: boolean;
  frame: number;
  idPrefix: string;
}> = ({ style, role, view, emotion, cx, cy, tilt, blink, lookX, lookY, breathVapor, frame, idPrefix }) => {
  const headPath =
    view === 'profile'
      ? 'M -82 -8 C -86 -70 -44 -102 10 -100 C 64 -98 88 -62 90 -14 C 96 4 98 16 88 24 C 84 64 52 94 -6 94 C -60 94 -82 56 -82 -8 Z'
      : 'M -96 -8 C -100 -70 -58 -102 0 -102 C 58 -102 100 -70 96 -8 C 92 60 56 94 0 94 C -56 94 -92 60 -96 -8 Z';

  const px = Math.max(-6.5, Math.min(6.5, lookX * 2.0));
  const py = Math.max(-5, Math.min(5, lookY * 1.8));
  const shiftX = view === 'threeQuarter' ? 12 : view === 'profile' ? 38 : 0;

  // Restrained, hauntingly subtle brow expressions
  const browMap: Record<V5Emotion, [number, number, number, number]> = {
    eerieSerenity:   [-42, -41, -42, -41], // Flat, hauntingly tranquil!
    coldLogic:       [-40, -37, -42, -38],
    emptiness:       [-44, -44, -44, -44],
    clinicalObserve: [-38, -32, -42, -36], // Subtle analytical asymmetry
    perplexed:       [-46, -38, -36, -42],
    reflective:      [-40, -35, -40, -35],
    solemn:          [-36, -43, -36, -43],
  };
  const [bLy1, bLy2, bRy1, bRy2] = browMap[emotion];
  const vaporCycle = (frame % 90) / 90;

  const renderMouth = () => {
    const mx = view === 'profile' ? 24 : 0;
    switch (emotion) {
      case 'eerieSerenity':
        // Faint, unsettlingly peaceful closed curve — ZERO panic!
        return <path d={`M ${mx - 15} 36 Q ${mx} 39 ${mx + 15} 36`} fill="none" stroke={INK_V5} strokeWidth={5.5} strokeLinecap="round" />;
      case 'coldLogic':
      case 'emptiness':
        return <line x1={mx - 14} y1={37} x2={mx + 14} y2={37} stroke={INK_V5} strokeWidth={5.5} strokeLinecap="round" />;
      case 'perplexed':
        return <path d={`M ${mx - 14} 38 Q ${mx} 34 ${mx + 14} 39`} fill="none" stroke={INK_V5} strokeWidth={6} strokeLinecap="round" />;
      case 'solemn':
        return <path d={`M ${mx - 15} 40 Q ${mx} 34 ${mx + 15} 40`} fill="none" stroke={INK_V5} strokeWidth={6} strokeLinecap="round" />;
      default:
        return <path d={`M ${mx - 14} 37 Q ${mx} 36 ${mx + 14} 37`} fill="none" stroke={INK_V5} strokeWidth={6} strokeLinecap="round" />;
    }
  };

  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${tilt})`}>
      <defs>
        <clipPath id={`${idPrefix}_hc5`}>
          <path d={headPath} />
        </clipPath>
        <radialGradient id={`${idPrefix}_sk5`} cx="35%" cy="32%" r="72%">
          <stop offset="0%" stopColor={style.skin[0]} />
          <stop offset="68%" stopColor={style.skin[1]} />
          <stop offset="100%" stopColor={style.skin[2]} />
        </radialGradient>
      </defs>

      <path d={headPath} fill={`url(#${idPrefix}_sk5)`} />
      <g clipPath={`url(#${idPrefix}_hc5)`}>
        {/* Deep moody cel-shading shadow crescent */}
        <path d="M 42 -96 C 102 -40 100 58 20 98 L 122 100 L 122 -106 Z" fill="rgba(30,36,48,0.2)" />
        <path d="M -82 -34 C -88 18 -60 62 -18 76" fill="none" stroke="rgba(255,252,245,0.45)" strokeWidth={9} strokeLinecap="round" />

        {/* Distinguished 19th-Century French Beard for Cotard & Séglas */}
        {role === 'cotard' && (
          <path d="M -68 38 C -56 96 56 96 68 38 C 44 64 -44 64 -68 38 Z" fill="#2d241f" stroke={INK_V5} strokeWidth={4.5} />
        )}
        {role === 'seglas' && (
          <path d="M -42 54 C -24 94 24 94 42 54 C 18 72 -18 72 -42 54 Z" fill="#7a7f87" stroke={INK_V5} strokeWidth={4} />
        )}
      </g>
      <path d={headPath} fill="none" stroke={INK_V5} strokeWidth={8.5} strokeLinejoin="round" />

      <HairV5 type={style.hair} view={view} />

      {view !== 'back' && (
        <g transform={`translate(${shiftX}, 2)`}>
          {view === 'profile' ? (
            <g>
              {blink ? (
                <line x1={8} y1={-12} x2={30} y2={-12} stroke={INK_V5} strokeWidth={6} strokeLinecap="round" />
              ) : (
                <>
                  <ellipse cx={20} cy={-12} rx={13} ry={16} fill="#fcfaf7" stroke={INK_V5} strokeWidth={5.5} />
                  <circle cx={23 + px * 0.5} cy={-11 + py * 0.5} r={5.8} fill={INK_V5} />
                  <circle cx={21 + px * 0.5} cy={-14 + py * 0.5} r={2} fill="#ffffff" />
                  {/* Subtle serene heavy upper eyelid for Mademoiselle X */}
                  {role === 'mademoiselleX' && <line x1={6} y1={-22} x2={34} y2={-20} stroke={INK_V5} strokeWidth={5} strokeLinecap="round" />}
                </>
              )}
              <line x1={6} y1={bRy2} x2={34} y2={bRy1} stroke={INK_V5} strokeWidth={6.5} strokeLinecap="round" />
              {renderMouth()}
            </g>
          ) : (
            <g>
              {/* Faint delicate under-eye fatigue tint for Mademoiselle X */}
              {role === 'mademoiselleX' && (
                <g opacity={0.28} stroke="#6c7587" strokeWidth={4} fill="none">
                  <path d="M -36 10 Q -23 16 -10 10" />
                  <path d="M 10 10 Q 23 16 36 10" />
                </g>
              )}
              {blink ? (
                <g stroke={INK_V5} strokeWidth={6.5} strokeLinecap="round">
                  <line x1={-38} y1={-12} x2={-10} y2={-12} />
                  <line x1={10} y1={-12} x2={38} y2={-12} />
                </g>
              ) : (
                <g>
                  <ellipse cx={-23} cy={-12} rx={16.5} ry={17} fill="#fcfaf7" stroke={INK_V5} strokeWidth={6} />
                  <ellipse cx={23} cy={-12} rx={16.5} ry={17} fill="#fcfaf7" stroke={INK_V5} strokeWidth={6} />
                  <circle cx={-22 + px} cy={-11 + py} r={6.2} fill={INK_V5} />
                  <circle cx={24 + px} cy={-11 + py} r={6.2} fill={INK_V5} />
                  <circle cx={-25 + px} cy={-14 + py} r={2.2} fill="#ffffff" />
                  <circle cx={21 + px} cy={-14 + py} r={2.2} fill="#ffffff" />
                  {/* Eerie calm half-lowered lids on Mademoiselle X! */}
                  {role === 'mademoiselleX' && (emotion === 'eerieSerenity' || emotion === 'emptiness') && (
                    <g stroke={INK_V5} strokeWidth={5.5} strokeLinecap="round">
                      <line x1={-40} y1={-22} x2={-6} y2={-21} />
                      <line x1={6} y1={-21} x2={40} y2={-22} />
                    </g>
                  )}
                </g>
              )}
              <g stroke={INK_V5} strokeWidth={7} strokeLinecap="round">
                <line x1={-40} y1={bLy1} x2={-8} y2={bLy2} />
                <line x1={8} y1={bRy2} x2={40} y2={bRy1} />
              </g>
              {style.glasses && (
                <g>
                  <circle cx={-23} cy={-12} r={21} fill="rgba(220,235,245,0.16)" stroke="#3b3630" strokeWidth={4.5} />
                  <circle cx={23} cy={-12} r={21} fill="rgba(220,235,245,0.16)" stroke="#3b3630" strokeWidth={4.5} />
                  <path d="M -2 -14 Q 0 -20 2 -14" fill="none" stroke="#3b3630" strokeWidth={4.5} />
                </g>
              )}
              {(role === 'cotard' || role === 'seglas') && (
                <path
                  d="M -26 24 Q 0 14 26 24 Q 10 30 0 25 Q -10 30 -26 24 Z"
                  fill={role === 'seglas' ? '#7a7f87' : '#2d241f'}
                  stroke={INK_V5}
                  strokeWidth={4}
                />
              )}
              {renderMouth()}
            </g>
          )}
        </g>
      )}

      {/* Subtle Ethereal Cold Breath Vapor ("mientras sigues respirando" / "creía ser eterna") */}
      {breathVapor && (
        <g transform={`translate(${view === 'profile' ? 92 : 18}, 36)`} opacity={Math.sin(vaporCycle * Math.PI) * 0.55}>
          <ellipse cx={vaporCycle * 52} cy={-vaporCycle * 22} rx={14 + vaporCycle * 28} ry={8 + vaporCycle * 16} fill="#e8f2fa" />
          <ellipse cx={vaporCycle * 86} cy={-vaporCycle * 34} rx={10 + vaporCycle * 22} ry={6 + vaporCycle * 12} fill="#d6e6f5" opacity={0.65} />
        </g>
      )}
    </g>
  );
};

export const RigV5: React.FC<RigV5Props> = ({
  role,
  x,
  y,
  scale = 1,
  flip = false,
  view = 'threeQuarter',
  emotion = 'eerieSerenity',
  action = 'sitCalmHandsLap',
  behindFurniture = false,
  walkPhase = 0,
  lookX = 0,
  lookY = 0,
  headTilt = 0,
  breathVapor = false,
  idPrefix,
  seed = 1,
}) => {
  const frame = useCurrentFrame();
  const style = V5_STYLES[role];
  // Slow, haunting, noticeable calm breathing rhythm
  const breathe = Math.sin(frame * 0.068 + seed * 1.7) * 3.2;
  // Mademoiselle X blinks VERY rarely (adds eerie serenity!)
  const blinkMod = role === 'mademoiselleX' ? 190 : 124;
  const blinkCyc = (frame + seed * 53) % blinkMod;
  const blink = blinkCyc >= blinkMod - 4 && blinkCyc <= blinkMod - 1;

  const legH = 176;
  const bodyH = 158;
  const isSeatedLike =
    behindFurniture ||
    action === 'sitCalmHandsLap' ||
    action === 'sitIndifferent' ||
    action === 'writeQuill' ||
    action === 'portrait';

  let torsoTilt = 0;
  let hipY = isSeatedLike ? -22 : -legH;
  if (action === 'writeQuill') torsoTilt = 11;
  else if (action === 'walkParis') {
    torsoTilt = 4;
    hipY += Math.abs(Math.cos(walkPhase)) * -6;
  } else if (action === 'inspectSelf') torsoTilt = 5;

  const rad = (torsoTilt * Math.PI) / 180;
  const sinT = Math.sin(rad);
  const cosT = Math.cos(rad);
  const rotPt = (lx: number, ly: number): Vec2 => ({
    x: lx * cosT - ly * sinT,
    y: hipY + lx * sinT + ly * cosT,
  });

  const shW = view === 'profile' ? 20 : style.slender ? 36 : 44;
  const shY = -bodyH * 0.78;
  const shoulderFar = { x: rotPt(-shW, shY).x, y: rotPt(-shW, shY).y + breathe * 0.45 };
  const shoulderNear = { x: rotPt(shW, shY).x, y: rotPt(shW, shY).y + breathe * 0.45 };
  const headCenter = { x: rotPt(0, -(bodyH + 76)).x, y: rotPt(0, -(bodyH + 76)).y + breathe };

  let footFar: Vec2 = { x: -22, y: -12 };
  let footNear: Vec2 = { x: 22, y: -12 };
  if (action === 'walkParis' && walkPhase !== 0) {
    footFar = { x: Math.sin(walkPhase + Math.PI) * 34, y: -12 - Math.max(0, Math.cos(walkPhase + Math.PI)) * 12 };
    footNear = { x: Math.sin(walkPhase) * 34, y: -12 - Math.max(0, Math.cos(walkPhase)) * 12 };
  }
  const legSeg = action === 'walkParis' && walkPhase !== 0 ? legH * 0.525 : (legH - 12) * 0.503;

  // Restrained, graceful 19th-century gestures
  let handFar: Vec2 = { x: shoulderFar.x - 16, y: shoulderFar.y + 98 };
  let handNear: Vec2 = { x: shoulderNear.x + 16, y: shoulderNear.y + 98 };

  if (action === 'sitCalmHandsLap' || action === 'sitIndifferent') {
    handFar = { x: -12, y: hipY - 12 };
    handNear = { x: 14, y: hipY - 10 };
  } else if (action === 'writeQuill') {
    handFar = { x: shoulderFar.x + 36, y: shoulderFar.y + 78 };
    handNear = { x: shoulderNear.x + 62 + Math.sin(frame * 0.35) * 6, y: shoulderNear.y + 82 };
  } else if (action === 'holdNotebook') {
    handFar = { x: shoulderFar.x + 48, y: shoulderFar.y + 48 };
    handNear = { x: shoulderNear.x + 34, y: shoulderNear.y + 52 };
  } else if (action === 'inspectSelf') {
    handFar = { x: shoulderFar.x - 14, y: shoulderFar.y + 92 };
    handNear = { x: 8, y: shoulderNear.y + 42 };
  } else if (action === 'portrait') {
    handFar = { x: shoulderFar.x - 18, y: shoulderFar.y + 116 };
    handNear = { x: shoulderNear.x + 18, y: shoulderNear.y + 116 };
  }

  const torsoW = view === 'profile' ? 34 : style.slender ? 44 : 54;
  const torsoPath = `M ${-torsoW} ${-bodyH + 12} C ${-torsoW * 0.72} ${-bodyH - 8} ${torsoW * 0.72} ${-bodyH - 8} ${torsoW} ${-bodyH + 12} C ${torsoW * 1.12} ${-bodyH * 0.4} ${torsoW * 1.08} -10 ${torsoW} 0 L ${-torsoW} 0 C ${-torsoW * 1.08} -10 ${-torsoW * 1.12} ${-bodyH * 0.4} ${-torsoW} ${-bodyH + 12} Z`;
  const sx = (flip ? -1 : 1) * scale;
  const sy = scale;

  return (
    <g transform={`translate(${x}, ${y}) scale(${sx}, ${sy})`}>
      <defs>
        <clipPath id={`${idPrefix}_tc5`}>
          <path d={torsoPath} />
        </clipPath>
        <linearGradient id={`${idPrefix}_cg5`} x1="0" y1="0" x2="1" y2="0.2">
          <stop offset="0%" stopColor={style.coat[0]} />
          <stop offset="100%" stopColor={style.coat[1]} />
        </linearGradient>
      </defs>

      {!isSeatedLike && <ellipse cx={0} cy={5} rx={62} ry={14} fill="rgba(12,12,16,0.32)" />}

      <ArmV5 shoulder={shoulderFar} target={handFar} bendDir={-1} sleeve={style.coat[1]} skin={style.skin[1]} />

      {!isSeatedLike &&
        (style.slender ? (
          // Elegant 1880s long dark Victorian dress skirt!
          <path
            d={`M -44 ${hipY - 4} L 44 ${hipY - 4} L 68 0 L -68 0 Z`}
            fill={style.bottom}
            stroke={INK_V5}
            strokeWidth={8.5}
            strokeLinejoin="round"
          />
        ) : (
          <>
            <LegV5 hip={{ x: -18, y: hipY }} foot={footFar} L1={legSeg} L2={legSeg} col={style.bottom} dim />
            <LegV5 hip={{ x: 18, y: hipY }} foot={footNear} L1={legSeg} L2={legSeg} col={style.bottom} />
          </>
        ))}

      {/* Period 1880s French Jacket / Victorian Bodice */}
      <g transform={`translate(0, ${hipY + breathe * 0.35}) rotate(${torsoTilt})`}>
        <path d={torsoPath} fill={`url(#${idPrefix}_cg5)`} />
        <g clipPath={`url(#${idPrefix}_tc5)`}>
          {view !== 'back' && (
            <>
              <polygon points="-18,-156 18,-156 0,-82" fill={style.collar} stroke={INK_V5} strokeWidth={4} />
              {style.cameo && (
                <ellipse cx={0} cy={-136} rx={9} ry={12} fill="#d6c5a3" stroke="#7d6442" strokeWidth={3.5} />
              )}
              {style.pocketChain && (
                <path d="M -28 -54 Q 0 -30 28 -54" fill="none" stroke="#c9a66b" strokeWidth={4} />
              )}
            </>
          )}
          <path d={`M ${-torsoW + 9} ${-bodyH + 22} Q ${-torsoW + 4} ${-bodyH * 0.45} ${-torsoW + 7} -14`} fill="none" stroke="rgba(245,240,230,0.24)" strokeWidth={8} strokeLinecap="round" />
        </g>
        <path d={torsoPath} fill="none" stroke={INK_V5} strokeWidth={8.5} strokeLinejoin="round" />
      </g>

      <HeadV5
        style={style}
        role={role}
        view={view}
        emotion={emotion}
        cx={headCenter.x}
        cy={headCenter.y}
        tilt={torsoTilt * 0.4 + headTilt}
        blink={blink}
        lookX={lookX}
        lookY={lookY}
        breathVapor={breathVapor}
        frame={frame}
        idPrefix={idPrefix}
      />

      <ArmV5 shoulder={shoulderNear} target={handNear} bendDir={1} sleeve={style.coat[0]} skin={style.skin[1]} />

      {/* Period 1880s Dip Pen / Clinical Notebook Props attached directly to hands */}
      {action === 'writeQuill' && (
        <g transform={`translate(${handNear.x + 8}, ${handNear.y - 6}) rotate(-28)`}>
          <line x1={0} y1={16} x2={26} y2={-64} stroke="#2a2420" strokeWidth={5.5} strokeLinecap="round" />
          <path d="M 12 -28 Q 36 -58 46 -78 Q 20 -66 8 -34 Z" fill="#ebe4d5" stroke={INK_V5} strokeWidth={3.5} />
        </g>
      )}
      {action === 'holdNotebook' && (
        <g transform={`translate(${handNear.x + 24}, ${handNear.y - 8}) rotate(-10)`}>
          <rect x={-42} y={-52} width={84} height={104} rx={5} fill="#4a2e22" stroke={INK_V5} strokeWidth={6} />
          <rect x={-32} y={-42} width={64} height={84} fill="#ebe2ce" stroke={INK_V5} strokeWidth={3.5} />
          <line x1={-22} y1={-22} x2={22} y2={-22} stroke="#595046" strokeWidth={3.5} />
          <line x1={-22} y1={-4} x2={16} y2={-4} stroke="#595046" strokeWidth={3.5} />
          <line x1={-22} y1={14} x2={20} y2={14} stroke="#595046" strokeWidth={3.5} />
        </g>
      )}
    </g>
  );
};
