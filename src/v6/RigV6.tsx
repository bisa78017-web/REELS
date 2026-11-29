import React from 'react';
import { useCurrentFrame } from 'remotion';
import { solve2BoneIK, Vec2 } from '../components/RigV2';
import { INK_V6 } from './DepthStageV6';

/**
 * SHADO CLIPS V6 — RIG MAESTRO (PRESERVED 2D CHARACTER IDENTITY!)
 * Same proportions, round cel-shaded head, thick clean ink outline & 2-bone IK limbs
 * as RigV31 / RigV5 — ZERO character style change!
 * Cast for Episode 05 (Juliane Koepcke — "Sigue el agua"):
 *  - juliane: 17y German-Peruvian teen (blonde shoulder hair, 1971 light summer dress or Panguana field shirt)
 *      * Respectful, non-graphic survival state: one white sandal + one bare foot, subtle arm wrap, mild swollen left eye
 *  - motherMaria: Maria Koepcke (warm travel cardigan, chestnut bob)
 *  - fatherHans: Hans-Wilhelm Koepcke (khaki field shirt, glasses, beard)
 *  - worker1 / worker2: Peruvian river workers (cotton shirts, compassionate expressions)
 *  - passenger: background/midground 1971 airliner passengers
 */

export type V6Role = 'juliane' | 'motherMaria' | 'fatherHans' | 'worker1' | 'worker2' | 'passenger';

export type V6Emotion =
  | 'dazed'
  | 'fear'
  | 'determination'
  | 'curiosity'
  | 'relief'
  | 'exhausted'
  | 'gentle'
  | 'serious';

export type V6View = 'front' | 'threeQuarter' | 'profile' | 'back';

export type V6Action =
  | 'stand'
  | 'walkJungle'
  | 'wadeRiver'
  | 'sitPlane'
  | 'holdHandsPlane'
  | 'wakeUpGround'
  | 'callOut'
  | 'holdCandy'
  | 'pointRiver'
  | 'teachField'
  | 'restCabin'
  | 'paddleBoat'
  | 'waveHelp';

export interface RigV6Props {
  role: V6Role;
  outfit?: 'flight' | 'survived' | 'panguana' | 'biologist';
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  view?: V6View;
  emotion?: V6Emotion;
  action?: V6Action;
  behindFurniture?: boolean;
  inWater?: boolean; // clips/wraps ankles in river ripples so character sits INSIDE water!
  missingSandal?: boolean; // Juliane's iconic single white sandal
  swollenEye?: boolean; // subtle, non-graphic slight swelling on left eye
  armWrap?: boolean; // subtle non-graphic arm scrape/wrap
  walkPhase?: number;
  lookX?: number;
  lookY?: number;
  headTilt?: number;
  idPrefix: string;
  seed?: number;
}

interface CharStyleV6 {
  skin: [string, string, string];
  top: [string, string];
  collar: string;
  bottom: string;
  isDress?: boolean;
  hair: 'julianeBlonde' | 'julianeBun' | 'mariaBob' | 'hansField' | 'workerDark' | 'passengerShort';
  glasses?: boolean;
  heightMod?: number;
}

function getV6Style(role: V6Role, outfit?: RigV6Props['outfit']): CharStyleV6 {
  if (role === 'juliane') {
    const skin: [string, string, string] = ['#fae3d2', '#e8c4aa', '#c99c7e'];
    if (outfit === 'panguana') {
      return {
        skin,
        top: ['#d9c99e', '#bfa977'],
        collar: '#f2ead4',
        bottom: '#4f5d47',
        hair: 'julianeBlonde',
        glasses: true,
        heightMod: 0.88,
      };
    }
    if (outfit === 'biologist') {
      return {
        skin,
        top: ['#5f785c', '#475e45'],
        collar: '#ede8dc',
        bottom: '#3a4236',
        hair: 'julianeBun',
        glasses: true,
        heightMod: 0.98,
      };
    }
    if (outfit === 'survived') {
      return {
        // 1971 sleeveless light sky-cream summer dress, slightly damp/earthy from jungle
        skin,
        top: ['#cfd9d6', '#a8b5b0'],
        collar: '#e3e8e4',
        bottom: '#9aa8a4',
        isDress: true,
        hair: 'julianeBlonde',
        glasses: false, // lost glasses in the crash!
        heightMod: 0.93,
      };
    }
    // Clean Christmas flight dress (Dec 24, 1971)
    return {
      skin,
      top: ['#dcebf2', '#b8d2de'],
      collar: '#f7fbfc',
      bottom: '#b8d2de',
      isDress: true,
      hair: 'julianeBlonde',
      glasses: true,
      heightMod: 0.93,
    };
  }

  const map: Record<Exclude<V6Role, 'juliane'>, CharStyleV6> = {
    motherMaria: {
      skin: ['#f5dccb', '#e0bfa8', '#bd957a'],
      top: ['#7d5863', '#5e4049'],
      collar: '#f5efe6',
      bottom: '#4a353c',
      isDress: true,
      hair: 'mariaBob',
      heightMod: 0.98,
    },
    fatherHans: {
      skin: ['#f2d6c2', '#dab59b', '#b58b6e'],
      top: ['#b8a47c', '#998660'],
      collar: '#efe7d5',
      bottom: '#4a473a',
      hair: 'hansField',
      glasses: true,
      heightMod: 1.05,
    },
    worker1: {
      skin: ['#c78d65', '#a66f4b', '#7d4f32'],
      top: ['#d9cfb8', '#bdb197'],
      collar: '#ebe3d3',
      bottom: '#38454f',
      hair: 'workerDark',
      heightMod: 1.02,
    },
    worker2: {
      skin: ['#bd835c', '#9c6643', '#75482b'],
      top: ['#597368', '#40574d'],
      collar: '#e3ebe7',
      bottom: '#3d372e',
      hair: 'workerDark',
      heightMod: 1.0,
    },
    passenger: {
      skin: ['#e3b99b', '#c79878', '#9e7052'],
      top: ['#55606e', '#3e4752'],
      collar: '#ece7dd',
      bottom: '#2b3038',
      hair: 'passengerShort',
      heightMod: 1.0,
    },
  };
  return map[role];
}

const ArmV6: React.FC<{
  shoulder: Vec2;
  target: Vec2;
  bendDir: 1 | -1;
  sleeve: string;
  skin: string;
  sleeveless?: boolean;
  armWrap?: boolean;
}> = ({ shoulder, target, bendDir, sleeve, skin, sleeveless, armWrap }) => {
  const { joint: elbow } = solve2BoneIK(shoulder, target, 56, 54, bendDir);
  return (
    <g>
      <path
        d={`M ${shoulder.x} ${shoulder.y} L ${elbow.x} ${elbow.y} L ${target.x} ${target.y}`}
        fill="none"
        stroke={INK_V6}
        strokeWidth={20.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={`M ${shoulder.x} ${shoulder.y} L ${elbow.x} ${elbow.y} L ${target.x} ${target.y}`}
        fill="none"
        stroke={sleeveless ? skin : sleeve}
        strokeWidth={11.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Subtle non-graphic bandage/cloth wrap on upper arm when surviving */}
      {armWrap && (
        <path
          d={`M ${(shoulder.x + elbow.x) * 0.52} ${(shoulder.y + elbow.y) * 0.52} L ${elbow.x} ${elbow.y}`}
          fill="none"
          stroke="#e3dfd5"
          strokeWidth={13}
          strokeLinecap="butt"
        />
      )}
      <circle cx={target.x + (bendDir > 0 ? 4 : -4)} cy={target.y + 1} r={10} fill={skin} stroke={INK_V6} strokeWidth={4.8} />
    </g>
  );
};

const LegV6: React.FC<{
  hip: Vec2;
  foot: Vec2;
  L1: number;
  L2: number;
  col: string;
  skin: string;
  bareLeg?: boolean;
  barefoot?: boolean;
  whiteSandal?: boolean;
  dim?: boolean;
}> = ({ hip, foot, L1, L2, col, skin, bareLeg, barefoot, whiteSandal, dim }) => {
  const { joint: knee } = solve2BoneIK(hip, foot, L1, L2, 1);
  return (
    <g opacity={dim ? 0.88 : 1}>
      <path
        d={`M ${hip.x} ${hip.y} L ${knee.x} ${knee.y} L ${foot.x} ${foot.y}`}
        fill="none"
        stroke={INK_V6}
        strokeWidth={22.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={`M ${hip.x} ${hip.y} L ${knee.x} ${knee.y} L ${foot.x} ${foot.y}`}
        fill="none"
        stroke={bareLeg ? skin : col}
        strokeWidth={12.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {barefoot ? (
        <ellipse cx={foot.x + 8} cy={foot.y + 4} rx={16} ry={7.5} fill={skin} stroke={INK_V6} strokeWidth={4.8} />
      ) : whiteSandal ? (
        <g>
          <ellipse cx={foot.x + 9} cy={foot.y + 4} rx={17} ry={8} fill={skin} stroke={INK_V6} strokeWidth={4.6} />
          <path d={`M ${foot.x - 6} ${foot.y + 8} L ${foot.x + 25} ${foot.y + 8}`} stroke="#edece6" strokeWidth={5.5} strokeLinecap="round" />
          <path d={`M ${foot.x + 2} ${foot.y + 1} L ${foot.x + 14} ${foot.y + 8}`} stroke="#edece6" strokeWidth={4} strokeLinecap="round" />
        </g>
      ) : (
        <ellipse cx={foot.x + 10} cy={foot.y + 4} rx={18.5} ry={9} fill="#26211e" stroke={INK_V6} strokeWidth={5} />
      )}
    </g>
  );
};

const HairV6: React.FC<{ type: CharStyleV6['hair']; view: V6View; damp?: boolean }> = ({ type, view, damp }) => {
  const blonde = damp ? '#c29b4d' : '#dfb968';
  const blondeHi = damp ? '#d6b46b' : '#f5d993';

  if (view === 'back') {
    if (type === 'julianeBlonde') {
      return (
        <g>
          <path
            d="M -98 -18 C -104 -86 -56 -116 0 -114 C 56 -116 104 -86 98 -18 L 106 86 Q 54 106 0 98 Q -54 106 -106 86 Z"
            fill={blonde}
            stroke={INK_V6}
            strokeWidth={8}
            strokeLinejoin="round"
          />
          <path d="M -52 -64 Q 0 -86 52 -64" fill="none" stroke={blondeHi} strokeWidth={6} strokeLinecap="round" />
        </g>
      );
    }
    if (type === 'julianeBun') {
      return (
        <g>
          <ellipse cx={0} cy={-12} rx={96} ry={92} fill="#d9b262" stroke={INK_V6} strokeWidth={8} />
          <circle cx={0} cy={18} r={34} fill="#c9a255" stroke={INK_V6} strokeWidth={7.5} />
          <path d="M -50 -62 Q 0 -84 50 -62" fill="none" stroke="#f5d993" strokeWidth={6} strokeLinecap="round" />
        </g>
      );
    }
    return <ellipse cx={0} cy={-12} rx={96} ry={92} fill={type === 'hansField' ? '#8c7e6c' : type === 'mariaBob' ? '#5e4031' : '#26211e'} stroke={INK_V6} strokeWidth={8} />;
  }

  if (type === 'julianeBlonde') {
    if (view === 'profile') {
      return (
        <g>
          <path
            d="M -96 4 C -108 -62 -64 -116 10 -112 C 58 -108 82 -80 80 -50 C 48 -64 14 -60 -16 -36 C -38 -16 -46 28 -44 76 L -98 68 Z"
            fill={blonde}
            stroke={INK_V6}
            strokeWidth={8}
            strokeLinejoin="round"
          />
          <path d="M -68 -54 Q -20 -88 36 -74" fill="none" stroke={blondeHi} strokeWidth={6} strokeLinecap="round" />
        </g>
      );
    }
    return (
      <g>
        {/* Back wavy shoulder hair behind neck */}
        <path d="M -96 -6 L -108 78 Q -64 96 -42 74 L -48 10 Z" fill="#b38b40" stroke={INK_V6} strokeWidth={7.5} />
        <path d="M 96 -6 L 108 78 Q 64 96 42 74 L 48 10 Z" fill="#b38b40" stroke={INK_V6} strokeWidth={7.5} />
        {/* Top parted 1971 blonde hair */}
        <path
          d="M -100 8 C -106 -70 -58 -116 0 -114 C 58 -116 106 -70 100 8 C 82 -34 46 -56 8 -50 C -34 -56 -82 -34 -100 8 Z"
          fill={blonde}
          stroke={INK_V6}
          strokeWidth={8}
          strokeLinejoin="round"
        />
        <path d="M -64 -68 Q -28 -94 -6 -76" fill="none" stroke={blondeHi} strokeWidth={6} strokeLinecap="round" />
        <path d="M 14 -76 Q 42 -94 70 -66" fill="none" stroke={blondeHi} strokeWidth={6} strokeLinecap="round" />
      </g>
    );
  }

  if (type === 'julianeBun') {
    return (
      <g>
        <circle cx={-88} cy={-26} r={30} fill="#c9a255" stroke={INK_V6} strokeWidth={7.5} />
        <path
          d="M -98 4 C -104 -68 -58 -114 0 -112 C 58 -114 104 -68 98 4 C 80 -34 48 -56 2 -52 C -46 -56 -80 -34 -98 4 Z"
          fill="#d9b262"
          stroke={INK_V6}
          strokeWidth={8}
        />
      </g>
    );
  }

  if (type === 'mariaBob') {
    return (
      <g>
        <path d="M -96 0 L -102 62 Q -68 74 -48 56 L -50 12 Z" fill="#4f3427" stroke={INK_V6} strokeWidth={7.5} />
        <path d="M 96 0 L 102 62 Q 68 74 48 56 L 50 12 Z" fill="#4f3427" stroke={INK_V6} strokeWidth={7.5} />
        <path
          d="M -100 6 C -106 -68 -56 -114 0 -112 C 56 -114 106 -68 100 6 C 82 -32 48 -56 4 -52 C -42 -56 -82 -32 -100 6 Z"
          fill="#634334"
          stroke={INK_V6}
          strokeWidth={8}
        />
        <path d="M -60 -66 Q 0 -92 60 -66" fill="none" stroke="#8c6451" strokeWidth={5.5} strokeLinecap="round" />
      </g>
    );
  }

  if (type === 'hansField') {
    return (
      <g>
        <path
          d="M -100 -18 C -104 -82 -56 -116 4 -114 C 62 -112 104 -78 100 -18 C 76 -50 42 -58 2 -54 C -38 -50 -74 -58 -100 -18 Z"
          fill="#8f816f"
          stroke={INK_V6}
          strokeWidth={8}
        />
        <path d="M -52 -80 Q 2 -96 52 -78" fill="none" stroke="#bdb09f" strokeWidth={6} strokeLinecap="round" />
      </g>
    );
  }

  // workerDark / passengerShort
  return (
    <g>
      <path
        d="M -100 -16 C -104 -82 -56 -116 2 -114 C 62 -112 104 -78 100 -16 C 76 -48 42 -58 2 -54 C -38 -50 -74 -58 -100 -16 Z"
        fill="#241e1b"
        stroke={INK_V6}
        strokeWidth={8}
      />
      <path d="M -50 -78 Q 0 -94 50 -76" fill="none" stroke="#473e39" strokeWidth={5.5} strokeLinecap="round" />
    </g>
  );
};

export const RigV6: React.FC<RigV6Props> = ({
  role,
  outfit = 'survived',
  x,
  y,
  scale = 1,
  flip = false,
  view = 'threeQuarter',
  emotion = 'determination',
  action = 'stand',
  behindFurniture = false,
  inWater = false,
  missingSandal = false,
  swollenEye = false,
  armWrap = false,
  walkPhase = 0,
  lookX = 0,
  lookY = 0,
  headTilt = 0,
  idPrefix,
  seed = 11,
}) => {
  const frame = useCurrentFrame();
  const st = getV6Style(role, outfit);
  const hMod = st.heightMod ?? 1.0;

  // Natural gentle breathing & blink
  const breathe = Math.sin(frame * 0.08 + seed) * 2.6;
  const blinkMod = 125 + (seed % 37);
  const blink = (frame + seed * 17) % blinkMod > blinkMod - 5;

  const isWalking = action === 'walkJungle' || action === 'wadeRiver';
  const wp = walkPhase || (isWalking ? frame * (action === 'wadeRiver' ? 0.12 : 0.17) : 0);
  const bob = isWalking ? Math.abs(Math.sin(wp)) * -7 : breathe;

  const hipL: Vec2 = { x: -20, y: 12 };
  const hipR: Vec2 = { x: 20, y: 12 };
  let footL: Vec2 = { x: -26, y: 146 };
  let footR: Vec2 = { x: 26, y: 146 };

  if (isWalking) {
    const stride = action === 'wadeRiver' ? 28 : 38;
    const lift = action === 'wadeRiver' ? 12 : 20;
    footL = { x: -16 + Math.sin(wp) * stride, y: 146 - Math.max(0, Math.cos(wp)) * lift };
    footR = { x: 16 - Math.sin(wp) * stride, y: 146 - Math.max(0, -Math.cos(wp)) * lift };
  } else if (action === 'sitPlane' || action === 'holdHandsPlane' || action === 'paddleBoat' || action === 'restCabin') {
    footL = { x: -18, y: 128 };
    footR = { x: 22, y: 128 };
  } else if (action === 'wakeUpGround') {
    footL = { x: -46, y: 128 };
    footR = { x: 38, y: 134 };
  }

  const shL: Vec2 = { x: -50, y: -74 + bob };
  const shR: Vec2 = { x: 50, y: -74 + bob };
  let handL: Vec2 = { x: -66, y: 14 + bob };
  let handR: Vec2 = { x: 66, y: 14 + bob };

  if (isWalking) {
    const sw = Math.sin(wp) * 24;
    handL = { x: -56 - sw, y: 10 + bob };
    handR = { x: 56 + sw, y: 10 + bob };
  } else if (action === 'holdHandsPlane') {
    handL = { x: -48, y: 6 + bob };
    handR = { x: 88, y: -6 + bob };
  } else if (action === 'sitPlane') {
    handL = { x: -34, y: 18 + bob };
    handR = { x: 34, y: 18 + bob };
  } else if (action === 'wakeUpGround') {
    handL = { x: -82, y: 26 + bob };
    handR = { x: 26, y: -112 + bob }; // hand touching temple/forehead
  } else if (action === 'callOut') {
    handL = { x: -32, y: -102 + bob };
    handR = { x: 38, y: -100 + bob };
  } else if (action === 'holdCandy') {
    handL = { x: -54, y: 8 + bob };
    handR = { x: 42, y: -18 + bob };
  } else if (action === 'pointRiver' || action === 'teachField') {
    handL = { x: -58, y: 14 + bob };
    handR = { x: 108, y: -56 + bob };
  } else if (action === 'paddleBoat') {
    const stroke = Math.sin(frame * 0.14) * 18;
    handL = { x: -16 + stroke, y: -22 + bob };
    handR = { x: 64 + stroke, y: 14 + bob };
  } else if (action === 'waveHelp') {
    const wv = Math.sin(frame * 0.22) * 16;
    handL = { x: -56, y: 12 + bob };
    handR = { x: 82 + wv, y: -148 + bob };
  } else if (action === 'restCabin') {
    handL = { x: -24, y: 14 + bob };
    handR = { x: 24, y: 14 + bob };
  }

  const headCx = 0;
  const headCy = -182 + bob;
  const px = Math.max(-6, Math.min(6, lookX * 2));
  const py = Math.max(-5, Math.min(5, lookY * 1.8));
  const shiftX = view === 'threeQuarter' ? 12 : view === 'profile' ? 38 : 0;

  const headPath =
    view === 'profile'
      ? 'M -80 -8 C -84 -68 -42 -100 10 -98 C 62 -96 86 -60 88 -14 C 94 4 96 16 86 24 C 82 62 50 92 -6 92 C -58 92 -80 54 -80 -8 Z'
      : 'M -94 -8 C -98 -68 -56 -100 0 -100 C 56 -100 98 -68 94 -8 C 90 58 54 92 0 92 C -54 92 -90 58 -94 -8 Z';

  const browMap: Record<V6Emotion, [number, number, number, number]> = {
    dazed:         [-42, -36, -36, -42],
    fear:          [-46, -34, -34, -46],
    determination: [-38, -30, -30, -38],
    curiosity:     [-44, -40, -38, -44],
    relief:        [-44, -42, -42, -44],
    exhausted:     [-34, -40, -40, -34],
    gentle:        [-42, -42, -42, -42],
    serious:       [-38, -35, -35, -38],
  };
  const [bLy1, bLy2, bRy1, bRy2] = browMap[emotion];

  const renderMouth = () => {
    const mx = view === 'profile' ? 24 : 0;
    switch (emotion) {
      case 'relief':
      case 'gentle':
        return <path d={`M ${mx - 18} 34 Q ${mx} 48 ${mx + 18} 34`} fill="none" stroke={INK_V6} strokeWidth={5.5} strokeLinecap="round" />;
      case 'fear':
        return <ellipse cx={mx} cy={40} rx={12} ry={14} fill="#5c2d2d" stroke={INK_V6} strokeWidth={5} />;
      case 'dazed':
      case 'exhausted':
        return <path d={`M ${mx - 14} 40 Q ${mx} 35 ${mx + 14} 40`} fill="none" stroke={INK_V6} strokeWidth={5} strokeLinecap="round" />;
      case 'determination':
      case 'serious':
        return <path d={`M ${mx - 16} 38 L ${mx + 16} 36`} fill="none" stroke={INK_V6} strokeWidth={5.5} strokeLinecap="round" />;
      default:
        return <path d={`M ${mx - 14} 38 Q ${mx} 42 ${mx + 14} 38`} fill="none" stroke={INK_V6} strokeWidth={5.2} strokeLinecap="round" />;
    }
  };

  const sleeveless = role === 'juliane' && (outfit === 'flight' || outfit === 'survived');

  return (
    <g transform={`translate(${x}, ${y}) scale(${flip ? -scale : scale}, ${scale * hMod})`}>
      <defs>
        <radialGradient id={`${idPrefix}_sk`} cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor={st.skin[0]} />
          <stop offset="68%" stopColor={st.skin[1]} />
          <stop offset="100%" stopColor={st.skin[2]} />
        </radialGradient>
        <linearGradient id={`${idPrefix}_tp`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={st.top[0]} />
          <stop offset="100%" stopColor={st.top[1]} />
        </linearGradient>
      </defs>

      {/* Ground contact shadow (anchors character into the environment!) */}
      {!behindFurniture && !inWater && (
        <ellipse cx={0} cy={154} rx={58} ry={14} fill="rgba(12,20,16,0.42)" />
      )}

      {/* Legs (with Juliane's iconic single white sandal when surviving!) */}
      {!behindFurniture && (
        <g>
          <LegV6
            hip={hipL}
            foot={footL}
            L1={70}
            L2={70}
            col={st.bottom}
            skin={st.skin[1]}
            bareLeg={st.isDress}
            whiteSandal={role === 'juliane' && (missingSandal || outfit === 'flight')}
            dim
          />
          <LegV6
            hip={hipR}
            foot={footR}
            L1={70}
            L2={70}
            col={st.bottom}
            skin={st.skin[1]}
            bareLeg={st.isDress}
            barefoot={role === 'juliane' && missingSandal}
            whiteSandal={role === 'juliane' && !missingSandal && outfit === 'flight'}
          />
          {/* Water ripples wrapping around ankles when wading inside the stream! */}
          {inWater && (
            <g>
              <ellipse cx={0} cy={128} rx={72} ry={16} fill="rgba(18,54,54,0.68)" />
              <ellipse cx={0} cy={126} rx={62 + Math.sin(frame * 0.14) * 6} ry={11} fill="none" stroke="rgba(185,235,226,0.58)" strokeWidth={3.5} />
              <ellipse cx={0} cy={134} rx={86 + Math.cos(frame * 0.11) * 8} ry={14} fill="none" stroke="rgba(145,210,202,0.34)" strokeWidth={2.5} />
            </g>
          )}
        </g>
      )}

      {/* Back arm */}
      <ArmV6 shoulder={shL} target={handL} bendDir={-1} sleeve={st.top[1]} skin={st.skin[1]} sleeveless={sleeveless} />

      {/* Torso / 1971 Dress */}
      {st.isDress ? (
        <g>
          <path
            d={`M -48 ${-82 + bob} L 48 ${-82 + bob} L 64 ${58 + bob} Q 0 ${70 + bob} -64 ${58 + bob} Z`}
            fill={`url(#${idPrefix}_tp)`}
            stroke={INK_V6}
            strokeWidth={7.5}
            strokeLinejoin="round"
          />
          {/* Subtle damp/mud hem detail when surviving */}
          {outfit === 'survived' && (
            <path
              d={`M -59 ${36 + bob} Q -18 ${46 + bob} 24 ${38 + bob} Q 46 ${44 + bob} 62 ${36 + bob} L 64 ${58 + bob} Q 0 ${70 + bob} -64 ${58 + bob} Z`}
              fill="rgba(54,64,46,0.38)"
            />
          )}
          {/* Simple collar */}
          <path d={`M -26 ${-82 + bob} Q 0 ${-64 + bob} 26 ${-82 + bob}`} fill="none" stroke={st.collar} strokeWidth={7} strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <path
            d={`M -52 ${-82 + bob} L 52 ${-82 + bob} L 46 ${24 + bob} L -46 ${24 + bob} Z`}
            fill={`url(#${idPrefix}_tp)`}
            stroke={INK_V6}
            strokeWidth={7.5}
            strokeLinejoin="round"
          />
          <path d={`M -22 ${-82 + bob} L 0 ${-54 + bob} L 22 ${-82 + bob}`} fill={st.collar} stroke={INK_V6} strokeWidth={5} strokeLinejoin="round" />
          {/* Field shirt pocket */}
          <rect x={12} y={-48 + bob} width={22} height={22} rx={3} fill="rgba(0,0,0,0.08)" stroke={INK_V6} strokeWidth={3.5} />
        </g>
      )}

      {/* Front arm */}
      <ArmV6 shoulder={shR} target={handR} bendDir={1} sleeve={st.top[0]} skin={st.skin[0]} sleeveless={sleeveless} armWrap={armWrap} />

      {/* Candy bag prop when action === 'holdCandy' */}
      {action === 'holdCandy' && (
        <g transform={`translate(${handR.x + 12}, ${handR.y - 6}) rotate(-10)`}>
          <path d="M -22 -24 L 22 -24 L 28 32 Q 0 42 -28 32 Z" fill="rgba(245,250,252,0.72)" stroke={INK_V6} strokeWidth={4.5} />
          <circle cx={-8} cy={6} r={9} fill="#d95b5b" stroke={INK_V6} strokeWidth={3} />
          <circle cx={10} cy={12} r={9} fill="#e8b84b" stroke={INK_V6} strokeWidth={3} />
          <circle cx={2} cy={-4} r={8} fill="#5ca86e" stroke={INK_V6} strokeWidth={3} />
        </g>
      )}

      {/* Head */}
      <g transform={`translate(${headCx}, ${headCy}) rotate(${headTilt})`}>
        {/* Neck */}
        <rect x={-16} y={76} width={32} height={28} rx={10} fill={st.skin[2]} stroke={INK_V6} strokeWidth={6} />
        {/* Head volume */}
        <path d={headPath} fill={`url(#${idPrefix}_sk)`} stroke={INK_V6} strokeWidth={8} strokeLinejoin="round" />

        {/* Facial features (hidden on back view) */}
        {view !== 'back' && (
          <g transform={`translate(${shiftX}, 0)`}>
            {/* Left eye (slightly swollen/narrowed when surviving — respectful & non-graphic!) */}
            {view !== 'profile' && (
              <g>
                <line x1={-46} y1={bLy1} x2={-16} y2={bLy2} stroke={INK_V6} strokeWidth={6} strokeLinecap="round" />
                {blink || swollenEye ? (
                  <g>
                    {swollenEye && <ellipse cx={-30} cy={-8} rx={22} ry={13} fill="rgba(166,112,108,0.34)" />}
                    <path d="M -44 -10 Q -30 -4 -16 -10" fill="none" stroke={INK_V6} strokeWidth={5.5} strokeLinecap="round" />
                  </g>
                ) : (
                  <g>
                    <ellipse cx={-30} cy={-10} rx={15} ry={17} fill="#ffffff" stroke={INK_V6} strokeWidth={5.2} />
                    <circle cx={-28 + px} cy={-9 + py} r={6.8} fill="#211915" />
                    <circle cx={-31 + px} cy={-13 + py} r={2.5} fill="#ffffff" />
                  </g>
                )}
              </g>
            )}

            {/* Right eye */}
            <g>
              <line x1={14} y1={bRy1} x2={46} y2={bRy2} stroke={INK_V6} strokeWidth={6} strokeLinecap="round" />
              {blink ? (
                <path d="M 16 -10 Q 30 -3 44 -10" fill="none" stroke={INK_V6} strokeWidth={5.5} strokeLinecap="round" />
              ) : (
                <g>
                  <ellipse cx={30} cy={-10} rx={15} ry={17} fill="#ffffff" stroke={INK_V6} strokeWidth={5.2} />
                  <circle cx={32 + px} cy={-9 + py} r={6.8} fill="#211915" />
                  <circle cx={29 + px} cy={-13 + py} r={2.5} fill="#ffffff" />
                </g>
              )}
            </g>

            {/* Glasses (Juliane before crash / as biologist, and father Hans) */}
            {st.glasses && (
              <g fill="rgba(235,245,250,0.16)" stroke="#3d352e" strokeWidth={4.5}>
                {view !== 'profile' && <rect x={-50} y={-28} width={40} height={34} rx={10} />}
                <rect x={10} y={-28} width={40} height={34} rx={10} />
                {view !== 'profile' && <line x1={-10} y1={-12} x2={10} y2={-12} />}
              </g>
            )}

            {/* Nose */}
            <path d={`M ${view === 'profile' ? 42 : 2} 6 Q ${view === 'profile' ? 50 : 8} 16 ${view === 'profile' ? 38 : -1} 20`} fill="none" stroke={INK_V6} strokeWidth={4.2} strokeLinecap="round" />

            {/* Subtle father beard */}
            {role === 'fatherHans' && (
              <path d="M -52 30 Q 0 88 52 30 Q 34 62 0 64 Q -34 62 -52 30 Z" fill="#827565" stroke={INK_V6} strokeWidth={5} />
            )}

            {renderMouth()}
          </g>
        )}

        <HairV6 type={st.hair} view={view} damp={outfit === 'survived'} />
      </g>
    </g>
  );
};
