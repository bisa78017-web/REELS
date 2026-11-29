import React from 'react';
import { useCurrentFrame } from 'remotion';
import { solve2BoneIK, Vec2 } from '../components/RigV2';
import { INK_V4 } from './MaterialsV2';

/**
 * SHADO CLIPS V4 — RIG MAESTRO V3.1 + CHARACTER ACTING ENGINE V1
 * Documentary-dignity 2D stylized characters with:
 * - Authentic Afro-Peruvian & diverse Peruvian identities (ZERO clones, ZERO generic peach skin!)
 * - 3 recognizable age stages for María Elena Moyano: teen (12y), young (25y), adult (33y)
 * - TRUE 4-VIEW SYSTEM: 'front' | 'threeQuarter' | 'profile' | 'back' (breaks frontality!)
 * - 8 sober documentary emotions (NO grotesque cartoon exaggerations!)
 * - Physical object-contact acting (stirPot, pourMilk, megaphoneFist, writeLedger, carryMat, holdFlag, embrace, etc.)
 */

export type V4Role =
  | 'mariaElena'
  | 'madreAndina'
  | 'vecinaTejida'
  | 'dirigenteMayor'
  | 'madreJoven'
  | 'padreVES'
  | 'ninoGustavo'
  | 'ninoDavid'
  | 'ninoComedor'
  | 'anciano'
  | 'trabajador';

export type V4Emotion =
  | 'hope'
  | 'solidarity'
  | 'determination'
  | 'concentration'
  | 'concern'
  | 'firmness'
  | 'maternal'
  | 'serenity';

export type V4View = 'front' | 'threeQuarter' | 'profile' | 'back';

export type V4Action =
  | 'stand'
  | 'walkSlow'
  | 'walkDetermined'
  | 'stirPot'
  | 'pourMilk'
  | 'writeLedger'
  | 'megaphoneFist'
  | 'carryMat'
  | 'carryChild'
  | 'holdFlag'
  | 'listenActive'
  | 'embrace'
  | 'sitQuiet'
  | 'carryCoffin'
  | 'holdFlowers'
  | 'prepFood'
  | 'portrait';

export interface RigV31Props {
  role: V4Role;
  ageStage?: 'teen' | 'young' | 'adult'; // Specifically shapes María Elena (12y / 25y / 33y)
  outfit?: 'marchStripes' | 'municipal' | 'comedor' | 'beach' | 'home' | 'teenVES';
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  view?: V4View;
  emotion?: V4Emotion;
  action?: V4Action;
  behindFurniture?: boolean;
  walkPhase?: number;
  lookX?: number;
  lookY?: number;
  headTilt?: number;
  idPrefix: string;
  seed?: number;
}

interface PersonVisual {
  skin: [string, string, string];
  top: [string, string];
  shirt: string;
  bottom: string;
  hair: 'afroShort' | 'braidsAndean' | 'bunDark' | 'wavyGrayStreak' | 'shoulderWavy' | 'shortCurlyDark' | 'kidAfro' | 'kidStraight' | 'grayShort';
  hasLliclla?: boolean;
  hasStripes?: boolean;
  hasKnitBand?: boolean;
  glasses?: boolean;
  earring?: boolean;
  heightMod?: number;
}

function getVisualStyle(role: V4Role, ageStage: 'teen' | 'young' | 'adult', outfit?: RigV31Props['outfit']): PersonVisual {
  if (role === 'mariaElena') {
    // Authentic Afro-Peruvian dark-brown warm complexion + natural short curly Afro (Photos 2 & 4!)
    const baseSkin: [string, string, string] = ['#8c573c', '#6b3f28', '#472717'];
    if (ageStage === 'teen') {
      return {
        skin: baseSkin,
        top: ['#d9c7a8', '#bda784'],
        shirt: '#f4efe6',
        bottom: '#3a4a5e',
        hair: 'afroShort',
        heightMod: 0.84,
      };
    }
    if (ageStage === 'young' || outfit === 'comedor') {
      return {
        skin: baseSkin,
        top: ['#8f4d3b', '#6e3728'],
        shirt: '#f0e6d8',
        bottom: '#2c3038',
        hair: 'afroShort',
        earring: true,
        heightMod: 0.96,
      };
    }
    if (outfit === 'municipal') {
      return {
        skin: baseSkin,
        top: ['#32445c', '#233145'],
        shirt: '#f7f3eb',
        bottom: '#252930',
        hair: 'afroShort',
        earring: true,
        heightMod: 1.0,
      };
    }
    if (outfit === 'beach') {
      return {
        skin: baseSkin,
        top: ['#e6b655', '#c99738'],
        shirt: '#fff7e6',
        bottom: '#2d4a66',
        hair: 'afroShort',
        earring: true,
        heightMod: 1.0,
      };
    }
    if (outfit === 'home') {
      return {
        skin: baseSkin,
        top: ['#594b54', '#3f343b'],
        shirt: '#e8dfd5',
        bottom: '#2b282c',
        hair: 'afroShort',
        heightMod: 1.0,
      };
    }
    // Iconic Marcha por la Paz horizontal-striped shirt with rolled sleeves (Photo 4!)
    return {
      skin: baseSkin,
      top: ['#ede6d8', '#d4cbb8'],
      shirt: '#f5efe6',
      bottom: '#2c3340',
      hair: 'afroShort',
      hasStripes: true,
      earring: true,
      heightMod: 1.0,
    };
  }

  const map: Record<Exclude<V4Role, 'mariaElena'>, PersonVisual> = {
    madreAndina: {
      skin: ['#d9a27c', '#ba825d', '#915e3d'],
      top: ['#a84839', '#823428'],
      shirt: '#f5ead8',
      bottom: '#4f3a36',
      hair: 'braidsAndean',
      hasLliclla: true,
      heightMod: 0.94,
    },
    vecinaTejida: {
      skin: ['#e3b998', '#c79875', '#9e7050'],
      top: ['#6c584c', '#524137'],
      shirt: '#efe7da',
      bottom: '#34363d',
      hair: 'bunDark',
      hasKnitBand: true,
      heightMod: 0.95,
    },
    dirigenteMayor: {
      skin: ['#c9926b', '#a87450', '#805334'],
      top: ['#3b5e54', '#2a453d'],
      shirt: '#f7f2e8',
      bottom: '#2d3138',
      hair: 'wavyGrayStreak',
      glasses: true,
      earring: true,
      heightMod: 0.97,
    },
    madreJoven: {
      skin: ['#d49d77', '#b57e58', '#8c5c3b'],
      top: ['#466b85', '#335066'],
      shirt: '#f7f1e6',
      bottom: '#2f3542',
      hair: 'shoulderWavy',
      heightMod: 0.94,
    },
    padreVES: {
      skin: ['#bf8863', '#9e6a47', '#784c2e'],
      top: ['#7d5f47', '#5e4532'],
      shirt: '#e8dcc8',
      bottom: '#2d333b',
      hair: 'shortCurlyDark',
      heightMod: 1.04,
    },
    ninoGustavo: {
      skin: ['#9c6648', '#7d4d34', '#593420'],
      top: ['#42789e', '#305c7a'],
      shirt: '#ffffff',
      bottom: '#2d3647',
      hair: 'kidAfro',
      heightMod: 0.66,
    },
    ninoDavid: {
      skin: ['#946044', '#75472f', '#522f1d'],
      top: ['#c9823a', '#a36426'],
      shirt: '#fff5e6',
      bottom: '#343d4d',
      hair: 'kidAfro',
      heightMod: 0.58,
    },
    ninoComedor: {
      skin: ['#d9a682', '#bd8864', '#946342'],
      top: ['#5a8255', '#42633e'],
      shirt: '#f5efe6',
      bottom: '#323842',
      hair: 'kidStraight',
      heightMod: 0.62,
    },
    anciano: {
      skin: ['#c7926d', '#a67350', '#7d5234'],
      top: ['#66635b', '#4d4a44'],
      shirt: '#ebe5d8',
      bottom: '#2b2c30',
      hair: 'grayShort',
      glasses: true,
      heightMod: 0.95,
    },
    trabajador: {
      skin: ['#c99068', '#a8704b', '#805132'],
      top: ['#52697d', '#3b4e5e'],
      shirt: '#e6dfd1',
      bottom: '#2c3038',
      hair: 'shortCurlyDark',
      heightMod: 1.02,
    },
  };
  return map[role];
}

const ArmV4: React.FC<{
  shoulder: Vec2;
  target: Vec2;
  bendDir: 1 | -1;
  sleeveCol: string;
  skinCol: string;
  forearmRolled?: boolean;
}> = ({ shoulder, target, bendDir, sleeveCol, skinCol, forearmRolled = false }) => {
  const { joint: elbow } = solve2BoneIK(shoulder, target, 54, 52, bendDir);
  return (
    <g>
      {/* Upper sleeve */}
      <line x1={shoulder.x} y1={shoulder.y} x2={elbow.x} y2={elbow.y} stroke={INK_V4} strokeWidth={24} strokeLinecap="round" />
      <line x1={shoulder.x} y1={shoulder.y} x2={elbow.x} y2={elbow.y} stroke={sleeveCol} strokeWidth={13} strokeLinecap="round" />
      {/* Forearm (rolled sleeve shows bare forearm like Photo 2 & Photo 4!) */}
      <line x1={elbow.x} y1={elbow.y} x2={target.x} y2={target.y} stroke={INK_V4} strokeWidth={22} strokeLinecap="round" />
      <line
        x1={elbow.x}
        y1={elbow.y}
        x2={target.x}
        y2={target.y}
        stroke={forearmRolled ? skinCol : sleeveCol}
        strokeWidth={11.5}
        strokeLinecap="round"
      />
      {/* Natural hand */}
      <circle cx={target.x} cy={target.y} r={12.5} fill={skinCol} stroke={INK_V4} strokeWidth={6} />
    </g>
  );
};

const LegV4: React.FC<{ hip: Vec2; foot: Vec2; L1: number; L2: number; pantsCol: string; dim?: boolean }> = ({
  hip,
  foot,
  L1,
  L2,
  pantsCol,
  dim = false,
}) => {
  const { joint: knee } = solve2BoneIK(hip, foot, L1, L2, 1);
  return (
    <g opacity={dim ? 0.88 : 1}>
      <path d={`M ${hip.x} ${hip.y} L ${knee.x} ${knee.y} L ${foot.x} ${foot.y}`} fill="none" stroke={INK_V4} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M ${hip.x} ${hip.y} L ${knee.x} ${knee.y} L ${foot.x} ${foot.y}`} fill="none" stroke={pantsCol} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx={foot.x + 11} cy={foot.y + 4} rx={21} ry={10.5} fill="#2b2624" stroke={INK_V4} strokeWidth={6} />
    </g>
  );
};

/** Authentic Sculpted Peruvian & Afro-Peruvian Hair Library across All 4 Views */
const HairV4: React.FC<{ type: PersonVisual['hair']; view: V4View }> = ({ type, view }) => {
  if (view === 'back') {
    if (type === 'afroShort' || type === 'kidAfro') {
      return (
        <g>
          <path
            d="M -112 24 C -132 -18 -124 -76 -88 -102 C -62 -134 -12 -140 16 -128 C 56 -138 100 -116 112 -74 C 132 -40 124 14 96 42 C 62 66 -62 66 -96 42 C -106 36 -110 30 -112 24 Z"
            fill="#1f1a18"
            stroke={INK_V4}
            strokeWidth={9}
            strokeLinejoin="round"
          />
          <path d="M -76 -54 Q -24 -94 36 -74" fill="none" stroke="#423936" strokeWidth={7} strokeLinecap="round" />
          <path d="M -54 -14 Q 8 -34 68 -10" fill="none" stroke="#3b3330" strokeWidth={6} strokeLinecap="round" />
        </g>
      );
    }
    if (type === 'braidsAndean') {
      return (
        <g>
          <ellipse cx={0} cy={-10} rx={104} ry={98} fill="#1f1b1a" stroke={INK_V4} strokeWidth={9} />
          {/* Two authentic dark braids hanging down back! */}
          <path d="M -46 66 C -54 115 -42 162 -48 205" fill="none" stroke="#1f1b1a" strokeWidth={24} strokeLinecap="round" />
          <path d="M 46 66 C 54 115 42 162 48 205" fill="none" stroke="#1f1b1a" strokeWidth={24} strokeLinecap="round" />
          <circle cx={-48} cy={196} r={9} fill="#c93b34" stroke={INK_V4} strokeWidth={4} />
          <circle cx={48} cy={196} r={9} fill="#c93b34" stroke={INK_V4} strokeWidth={4} />
        </g>
      );
    }
    return (
      <g>
        <ellipse cx={0} cy={-12} rx={104} ry={96} fill={type === 'grayShort' ? '#8c9096' : '#26201d'} stroke={INK_V4} strokeWidth={9} />
        {type === 'bunDark' && <circle cx={0} cy={38} r={34} fill="#26201d" stroke={INK_V4} strokeWidth={8} />}
        <path d="M -58 -60 Q 0 -86 58 -58" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth={7} strokeLinecap="round" />
      </g>
    );
  }

  if (view === 'profile') {
    if (type === 'afroShort' || type === 'kidAfro') {
      // Iconic María Elena profile Afro silhouette (Photo 2 center!)
      return (
        <g>
          <path
            d="M -112 22 C -132 -16 -124 -68 -94 -94 C -76 -128 -26 -138 14 -124 C 52 -128 84 -102 82 -68 C 60 -78 24 -76 -4 -58 C -28 -42 -42 -12 -46 24 C -68 38 -96 42 -112 22 Z"
            fill="#1f1a18"
            stroke={INK_V4}
            strokeWidth={9}
            strokeLinejoin="round"
          />
          <path d="M -92 -48 Q -58 -94 -12 -86" fill="none" stroke="#453c38" strokeWidth={7} strokeLinecap="round" />
          <path d="M -68 -14 Q -46 -50 -14 -48" fill="none" stroke="#3b322f" strokeWidth={6} strokeLinecap="round" />
        </g>
      );
    }
    return (
      <g>
        <path
          d="M -104 18 C -114 -48 -78 -114 4 -112 C 58 -110 88 -82 86 -54 C 56 -68 18 -68 -12 -44 C -36 -22 -48 16 -52 50 C -74 52 -96 42 -104 18 Z"
          fill={type === 'grayShort' ? '#8c9096' : '#26201d'}
          stroke={INK_V4}
          strokeWidth={9}
          strokeLinejoin="round"
        />
        {type === 'braidsAndean' && (
          <path d="M -78 48 C -86 105 -74 152 -82 192" fill="none" stroke="#1f1b1a" strokeWidth={22} strokeLinecap="round" />
        )}
      </g>
    );
  }

  // Front & ThreeQuarter views
  switch (type) {
    case 'afroShort':
    case 'kidAfro':
      // María Elena's signature natural voluminous short curly black Afro (Photo 4!)
      return (
        <g>
          <path
            d="M -114 -4 C -132 -38 -122 -80 -90 -96 C -76 -128 -36 -140 -2 -128 C 32 -142 74 -130 88 -98 C 122 -84 132 -42 114 -6 C 102 -36 82 -52 56 -52 C 32 -66 2 -68 -20 -56 C -48 -68 -80 -58 -96 -36 C -104 -26 -108 -14 -114 -4 Z"
            fill="#1f1a18"
            stroke={INK_V4}
            strokeWidth={9}
            strokeLinejoin="round"
          />
          <path d="M -86 -66 Q -54 -104 -18 -90" fill="none" stroke="#473d39" strokeWidth={7} strokeLinecap="round" />
          <path d="M 10 -100 Q 48 -116 78 -84" fill="none" stroke="#473d39" strokeWidth={7} strokeLinecap="round" />
          <path d="M -42 -76 Q 0 -92 38 -74" fill="none" stroke="#3c3330" strokeWidth={5.5} strokeLinecap="round" />
        </g>
      );
    case 'braidsAndean':
      return (
        <g>
          <path d="M -88 38 C -98 92 -90 144 -94 182" fill="none" stroke="#1f1b1a" strokeWidth={20} strokeLinecap="round" />
          <path d="M 88 38 C 98 92 90 144 94 182" fill="none" stroke="#1f1b1a" strokeWidth={20} strokeLinecap="round" />
          <path
            d="M -108 -12 C -112 -84 -58 -120 0 -118 C 60 -116 112 -82 108 -12 C 80 -50 38 -64 2 -52 C -38 -64 -80 -50 -108 -12 Z"
            fill="#1f1b1a"
            stroke={INK_V4}
            strokeWidth={9}
            strokeLinejoin="round"
          />
          <line x1={0} y1={-114} x2={0} y2={-54} stroke="#4f433e" strokeWidth={3.5} />
        </g>
      );
    case 'bunDark':
      return (
        <g>
          <circle cx={96} cy={-46} r={32} fill="#26201d" stroke={INK_V4} strokeWidth={8.5} />
          <path
            d="M -106 -14 C -108 -90 -54 -118 2 -116 C 64 -114 108 -82 106 -14 C 76 -50 36 -62 -10 -54 C -52 -46 -82 -48 -106 -14 Z"
            fill="#26201d"
            stroke={INK_V4}
            strokeWidth={9}
            strokeLinejoin="round"
          />
        </g>
      );
    case 'wavyGrayStreak':
      return (
        <g>
          <path
            d="M -112 2 C -122 -64 -76 -122 -4 -120 C 66 -118 120 -72 112 2 C 90 -36 66 -54 32 -56 C -8 -62 -56 -56 -88 -26 C -98 -16 -106 -8 -112 2 Z"
            fill="#2b2726"
            stroke={INK_V4}
            strokeWidth={9}
            strokeLinejoin="round"
          />
          <path d="M -68 -80 Q -12 -106 54 -80" fill="none" stroke="#a6abb3" strokeWidth={8} strokeLinecap="round" />
        </g>
      );
    case 'shoulderWavy':
      return (
        <g>
          <path
            d="M -108 66 C -118 -20 -98 -116 0 -118 C 98 -116 118 -20 108 66 L 84 62 C 88 2 76 -48 34 -56 C -8 -66 -58 -58 -84 -24 C -94 4 -90 36 -84 62 Z"
            fill="#2d231f"
            stroke={INK_V4}
            strokeWidth={9}
            strokeLinejoin="round"
          />
        </g>
      );
    case 'grayShort':
      return (
        <g>
          <path
            d="M -106 -20 C -106 -86 -58 -118 4 -116 C 66 -114 108 -82 106 -20 C 80 -54 42 -62 0 -58 C -42 -54 -76 -62 -106 -20 Z"
            fill="#8e949c"
            stroke={INK_V4}
            strokeWidth={9}
            strokeLinejoin="round"
          />
          <path d="M -56 -84 Q 0 -102 54 -82" fill="none" stroke="#d5dbe0" strokeWidth={7} strokeLinecap="round" />
        </g>
      );
    default:
      // shortCurlyDark / kidStraight
      return (
        <g>
          <path
            d="M -106 -18 C -110 -88 -58 -120 2 -118 C 66 -116 110 -84 106 -18 C 78 -52 44 -58 8 -54 C -32 -48 -74 -58 -106 -18 Z"
            fill="#241e1b"
            stroke={INK_V4}
            strokeWidth={9}
            strokeLinejoin="round"
          />
          <path d="M -54 -84 Q -4 -100 48 -84" fill="none" stroke="#524641" strokeWidth={7} strokeLinecap="round" />
        </g>
      );
  }
};

/** Sober Documentary Head & Facial Expressions (4 True Views, ZERO comic caricature!) */
const HeadV4: React.FC<{
  style: PersonVisual;
  view: V4View;
  emotion: V4Emotion;
  cx: number;
  cy: number;
  tilt: number;
  blink: boolean;
  lookX: number;
  lookY: number;
  idPrefix: string;
}> = ({ style, view, emotion, cx, cy, tilt, blink, lookX, lookY, idPrefix }) => {
  // Organic contoured head shape per view
  const headPath =
    view === 'profile'
      ? 'M -86 -8 C -92 -72 -46 -104 12 -102 C 66 -100 94 -64 96 -14 C 102 4 104 16 94 24 C 90 66 56 96 -6 96 C -64 96 -86 58 -86 -8 Z'
      : 'M -102 -8 C -106 -72 -62 -104 0 -104 C 62 -104 106 -72 102 -8 C 98 62 60 96 0 96 C -60 96 -98 62 -102 -8 Z';

  // Clamped pupil movement so pupils NEVER clip into eye border!
  const px = Math.max(-7, Math.min(7, lookX * 2.1));
  const py = Math.max(-5, Math.min(5, lookY * 1.8));
  const shiftX = view === 'threeQuarter' ? 14 : view === 'profile' ? 42 : 0;

  // Sober, dignified documentary eyebrow presets: [Ly1, Ly2, Ry1, Ry2]
  const browMap: Record<V4Emotion, [number, number, number, number]> = {
    hope:          [-46, -42, -46, -42],
    solidarity:    [-44, -40, -44, -40],
    determination: [-38, -30, -38, -30],
    concentration: [-38, -33, -40, -34],
    concern:       [-34, -44, -34, -44],
    firmness:      [-37, -30, -39, -31],
    maternal:      [-46, -44, -46, -44],
    serenity:      [-44, -42, -44, -42],
  };
  const [bLy1, bLy2, bRy1, bRy2] = browMap[emotion];

  const renderMouth = () => {
    const mx = view === 'profile' ? 28 : 0;
    switch (emotion) {
      case 'hope':
      case 'maternal':
      case 'solidarity':
        return <path d={`M ${mx - 22} 34 Q ${mx} 48 ${mx + 22} 32`} fill="none" stroke={INK_V4} strokeWidth={6.5} strokeLinecap="round" />;
      case 'serenity':
        return <path d={`M ${mx - 18} 36 Q ${mx} 42 ${mx + 18} 35`} fill="none" stroke={INK_V4} strokeWidth={6} strokeLinecap="round" />;
      case 'determination':
      case 'firmness':
        return <path d={`M ${mx - 18} 38 Q ${mx} 34 ${mx + 20} 37`} fill="none" stroke={INK_V4} strokeWidth={7} strokeLinecap="round" />;
      case 'concern':
        return <path d={`M ${mx - 18} 41 Q ${mx} 32 ${mx + 18} 41`} fill="none" stroke={INK_V4} strokeWidth={6.5} strokeLinecap="round" />;
      default: // concentration
        return <line x1={mx - 14} y1={37} x2={mx + 14} y2={37} stroke={INK_V4} strokeWidth={6.5} strokeLinecap="round" />;
    }
  };

  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${tilt})`}>
      <defs>
        <clipPath id={`${idPrefix}_hc4`}>
          <path d={headPath} />
        </clipPath>
        <radialGradient id={`${idPrefix}_sk4`} cx="36%" cy="32%" r="72%">
          <stop offset="0%" stopColor={style.skin[0]} />
          <stop offset="65%" stopColor={style.skin[1]} />
          <stop offset="100%" stopColor={style.skin[2]} />
        </radialGradient>
      </defs>

      {/* Head Volume */}
      <path d={headPath} fill={`url(#${idPrefix}_sk4)`} />
      <g clipPath={`url(#${idPrefix}_hc4)`}>
        {/* Soft cel-shading shadow crescent */}
        <path d="M 48 -96 C 110 -40 108 58 24 100 L 130 102 L 130 -108 Z" fill="rgba(42,20,10,0.22)" />
        {/* Warm documentary rim highlight on sunlit cheek */}
        <path d="M -86 -34 C -92 18 -64 64 -20 78" fill="none" stroke="rgba(255,244,225,0.34)" strokeWidth={10} strokeLinecap="round" />
      </g>
      <path d={headPath} fill="none" stroke={INK_V4} strokeWidth={9.5} strokeLinejoin="round" />

      {/* Small dignified ear on profile/3-4 + optional gold hoop earring for María Elena */}
      {view === 'profile' && (
        <g transform="translate(-26, 6)">
          <ellipse cx={0} cy={0} rx={12} ry={17} fill={style.skin[1]} stroke={INK_V4} strokeWidth={6} />
          {style.earring && <circle cx={0} cy={20} r={6} fill="none" stroke="#e5bd5a" strokeWidth={3.5} />}
        </g>
      )}
      {view !== 'profile' && view !== 'back' && style.earring && (
        <>
          <circle cx={-98} cy={18} r={5.5} fill="none" stroke="#e5bd5a" strokeWidth={3.5} />
          <circle cx={98} cy={18} r={5.5} fill="none" stroke="#e5bd5a" strokeWidth={3.5} />
        </>
      )}

      {/* Hair sculpted for exact view! */}
      <HairV4 type={style.hair} view={view} />

      {/* Facial features (omitted completely when view === 'back'!) */}
      {view !== 'back' && (
        <g transform={`translate(${shiftX}, 2)`}>
          {view === 'profile' ? (
            <g>
              {blink ? (
                <line x1={10} y1={-12} x2={34} y2={-12} stroke={INK_V4} strokeWidth={7} strokeLinecap="round" />
              ) : (
                <>
                  <ellipse cx={22} cy={-12} rx={14} ry={18} fill="#fdfaf5" stroke={INK_V4} strokeWidth={6} />
                  <circle cx={26 + px * 0.5} cy={-11 + py * 0.6} r={6.5} fill={INK_V4} />
                  <circle cx={23 + px * 0.5} cy={-14 + py * 0.6} r={2.2} fill="#ffffff" />
                </>
              )}
              <line x1={6} y1={bRy2} x2={38} y2={bRy1} stroke={INK_V4} strokeWidth={8} strokeLinecap="round" />
              {renderMouth()}
            </g>
          ) : (
            <g>
              {blink ? (
                <g stroke={INK_V4} strokeWidth={7.5} strokeLinecap="round">
                  <line x1={-40} y1={-12} x2={-12} y2={-12} />
                  <line x1={12} y1={-12} x2={40} y2={-12} />
                </g>
              ) : (
                <g>
                  <ellipse cx={-24} cy={-12} rx={18} ry={19} fill="#fdfaf5" stroke={INK_V4} strokeWidth={6.5} />
                  <ellipse cx={24} cy={-12} rx={18} ry={19} fill="#fdfaf5" stroke={INK_V4} strokeWidth={6.5} />
                  <circle cx={-23 + px} cy={-11 + py} r={7} fill={INK_V4} />
                  <circle cx={25 + px} cy={-11 + py} r={7} fill={INK_V4} />
                  <circle cx={-26 + px} cy={-14 + py} r={2.4} fill="#ffffff" />
                  <circle cx={22 + px} cy={-14 + py} r={2.4} fill="#ffffff" />
                </g>
              )}
              <g stroke={INK_V4} strokeWidth={8.5} strokeLinecap="round">
                <line x1={-44} y1={bLy1} x2={-8} y2={bLy2} />
                <line x1={8} y1={bRy2} x2={44} y2={bRy1} />
              </g>
              {style.glasses && (
                <g>
                  <rect x={-48} y={-34} width={44} height={40} rx={12} fill="rgba(230,245,255,0.18)" stroke={INK_V4} strokeWidth={5} />
                  <rect x={4} y={-34} width={44} height={40} rx={12} fill="rgba(230,245,255,0.18)" stroke={INK_V4} strokeWidth={5} />
                  <line x1={-4} y1={-14} x2={4} y2={-14} stroke={INK_V4} strokeWidth={5} />
                </g>
              )}
              {renderMouth()}
            </g>
          )}
        </g>
      )}
    </g>
  );
};

export const RigV31: React.FC<RigV31Props> = ({
  role,
  ageStage = 'adult',
  outfit,
  x,
  y,
  scale = 1,
  flip = false,
  view = 'threeQuarter',
  emotion = 'determination',
  action = 'stand',
  behindFurniture = false,
  walkPhase = 0,
  lookX = 0,
  lookY = 0,
  headTilt = 0,
  idPrefix,
  seed = 1,
}) => {
  const frame = useCurrentFrame();
  const style = getVisualStyle(role, ageStage, outfit);
  const breathe = Math.sin(frame * 0.08 + seed * 1.9) * 2.4;
  const blinkCyc = (frame + seed * 51) % 126;
  const blink = blinkCyc >= 121 && blinkCyc <= 124;

  const hMod = style.heightMod ?? 1.0;
  const legH = 172;
  const bodyH = 152;
  const isSeatedLike = behindFurniture || action === 'sitQuiet' || action === 'writeLedger';

  let torsoTilt = 0;
  let hipX = 0;
  let hipY = isSeatedLike ? -22 : -legH;

  const isWalking = action === 'walkSlow' || action === 'walkDetermined' || action === 'carryMat' || action === 'carryChild' || action === 'holdFlag' || action === 'carryCoffin';
  if (action === 'walkDetermined' || action === 'holdFlag') {
    torsoTilt = 7;
    hipY += Math.abs(Math.cos(walkPhase)) * -9;
  } else if (action === 'walkSlow' || action === 'carryMat' || action === 'carryChild' || action === 'carryCoffin') {
    torsoTilt = 4;
    hipY += Math.abs(Math.cos(walkPhase)) * -6;
  } else if (action === 'stirPot' || action === 'pourMilk' || action === 'writeLedger') {
    torsoTilt = 14;
  } else if (action === 'megaphoneFist') {
    torsoTilt = -6;
  } else if (action === 'listenActive') {
    torsoTilt = 5;
  }

  const rad = (torsoTilt * Math.PI) / 180;
  const sinT = Math.sin(rad);
  const cosT = Math.cos(rad);
  const rotPt = (lx: number, ly: number): Vec2 => ({
    x: hipX + lx * cosT - ly * sinT,
    y: hipY + lx * sinT + ly * cosT,
  });

  const shW = view === 'profile' ? 22 : 42;
  const shY = -bodyH * 0.76;
  const shoulderFar = { x: rotPt(-shW, shY).x, y: rotPt(-shW, shY).y + breathe * 0.4 };
  const shoulderNear = { x: rotPt(shW, shY).x, y: rotPt(shW, shY).y + breathe * 0.4 };
  const headCenter = { x: rotPt(0, -(bodyH + 78)).x, y: rotPt(0, -(bodyH + 78)).y + breathe };

  // Leg kinematics with organic stride & weight transfer
  let footFar: Vec2 = { x: view === 'profile' ? -18 : -24, y: -12 };
  let footNear: Vec2 = { x: view === 'profile' ? 20 : 24, y: -12 };
  if (isWalking && walkPhase !== 0) {
    const stride = action === 'walkDetermined' ? 48 : 34;
    const lift = action === 'walkDetermined' ? 20 : 14;
    footFar = { x: Math.sin(walkPhase + Math.PI) * stride, y: -12 - Math.max(0, Math.cos(walkPhase + Math.PI)) * lift };
    footNear = { x: Math.sin(walkPhase) * stride, y: -12 - Math.max(0, Math.cos(walkPhase)) * lift };
  }
  const legSeg = isWalking && walkPhase !== 0 ? legH * 0.525 : (legH - 12) * 0.503;

  // Physical Object-Contact Acting IK targets!
  let handFar: Vec2 = { x: shoulderFar.x - 24, y: shoulderFar.y + 92 };
  let handNear: Vec2 = { x: shoulderNear.x + 24, y: shoulderNear.y + 92 };
  const stirOsc = Math.sin(frame * 0.16) * 14;

  switch (action) {
    case 'walkSlow':
    case 'walkDetermined': {
      const sw = Math.sin(walkPhase) * (action === 'walkDetermined' ? 38 : 24);
      handFar = { x: shoulderFar.x + sw, y: shoulderFar.y + 84 };
      handNear = { x: shoulderNear.x - sw, y: shoulderNear.y + 84 };
      break;
    }
    case 'stirPot':
      handFar = { x: shoulderFar.x + 64 + stirOsc, y: shoulderFar.y + 52 };
      handNear = { x: shoulderNear.x + 86 + stirOsc, y: shoulderNear.y + 42 };
      break;
    case 'pourMilk':
      handFar = { x: shoulderFar.x + 48, y: shoulderFar.y + 48 };
      handNear = { x: shoulderNear.x + 84, y: shoulderNear.y + 18 + Math.sin(frame * 0.12) * 5 };
      break;
    case 'writeLedger':
      handFar = { x: shoulderFar.x + 34, y: shoulderFar.y + 72 };
      handNear = { x: shoulderNear.x + 58 + Math.sin(frame * 0.45) * 7, y: shoulderNear.y + 76 };
      break;
    case 'megaphoneFist':
      // Iconic Photo 4: right fist raised clearly high & left of head, left hand gripping megaphone!
      handFar = { x: headCenter.x - 118, y: headCenter.y - 146 + Math.sin(frame * 0.1) * 5 };
      handNear = { x: headCenter.x + 76, y: headCenter.y + 42 };
      break;
    case 'carryMat':
      handFar = { x: shoulderFar.x - 18, y: shoulderFar.y - 44 };
      handNear = { x: shoulderNear.x + 28, y: shoulderNear.y - 48 };
      break;
    case 'prepFood':
      handFar = { x: shoulderFar.x + 36, y: shoulderFar.y + 68 };
      handNear = { x: shoulderNear.x + 56, y: shoulderNear.y + 62 + Math.sin(frame * 0.14) * 5 };
      break;
    case 'portrait':
      handFar = { x: shoulderFar.x - 24, y: shoulderFar.y + 115 };
      handNear = { x: shoulderNear.x + 24, y: shoulderNear.y + 115 };
      break;
    case 'carryChild':
      handFar = { x: shoulderFar.x - 8, y: shoulderFar.y - 42 };
      handNear = { x: shoulderNear.x + 8, y: shoulderNear.y - 42 };
      break;
    case 'holdFlag':
      handFar = { x: shoulderFar.x + 44, y: shoulderFar.y + 30 };
      handNear = { x: shoulderNear.x + 56, y: shoulderNear.y - 26 + Math.sin(frame * 0.12) * 4 };
      break;
    case 'embrace':
      handFar = { x: shoulderFar.x - 56, y: shoulderFar.y + 64 };
      handNear = { x: shoulderNear.x + 58, y: shoulderNear.y + 64 };
      break;
    case 'carryCoffin':
      handFar = { x: shoulderFar.x + 14, y: shoulderFar.y - 54 };
      handNear = { x: shoulderNear.x + 18, y: shoulderNear.y - 58 };
      break;
    case 'holdFlowers':
      handFar = { x: shoulderFar.x + 32, y: shoulderFar.y + 48 };
      handNear = { x: shoulderNear.x + 42, y: shoulderNear.y + 42 };
      break;
    case 'sitQuiet':
      handFar = { x: shoulderFar.x + 18, y: shoulderFar.y + 74 };
      handNear = { x: shoulderNear.x + 26, y: shoulderNear.y + 70 };
      break;
    default:
      break;
  }

  const torsoW = view === 'profile' ? 40 : 54;
  const torsoPath = `M ${-torsoW} ${-bodyH + 10} C ${-torsoW * 0.78} ${-bodyH - 10} ${torsoW * 0.78} ${-bodyH - 10} ${torsoW} ${-bodyH + 10} C ${torsoW * 1.15} ${-bodyH * 0.42} ${torsoW * 1.1} -10 ${torsoW} 0 L ${-torsoW} 0 C ${-torsoW * 1.1} -10 ${-torsoW * 1.15} ${-bodyH * 0.42} ${-torsoW} ${-bodyH + 10} Z`;
  const sx = (flip ? -1 : 1) * scale * hMod;
  const sy = scale * hMod;
  const rolled = action === 'stirPot' || action === 'megaphoneFist' || style.hasStripes;

  return (
    <g transform={`translate(${x}, ${y}) scale(${sx}, ${sy})`}>
      <defs>
        <clipPath id={`${idPrefix}_tc4`}>
          <path d={torsoPath} />
        </clipPath>
        <linearGradient id={`${idPrefix}_tg4`} x1="0" y1="0" x2="1" y2="0.2">
          <stop offset="0%" stopColor={style.top[0]} />
          <stop offset="100%" stopColor={style.top[1]} />
        </linearGradient>
      </defs>

      {/* Contact ground shadow */}
      {!isSeatedLike && <ellipse cx={hipX * 0.2} cy={5} rx={68} ry={15} fill="rgba(24,18,14,0.28)" />}

      {/* Far Arm */}
      <ArmV4 shoulder={shoulderFar} target={handFar} bendDir={-1} sleeveCol={style.top[1]} skinCol={style.skin[1]} forearmRolled={rolled} />

      {/* Legs */}
      {!isSeatedLike && (
        <>
          <LegV4 hip={{ x: hipX - 18, y: hipY }} foot={footFar} L1={legSeg} L2={legSeg} pantsCol={style.bottom} dim />
          <LegV4 hip={{ x: hipX + 18, y: hipY }} foot={footNear} L1={legSeg} L2={legSeg} pantsCol={style.bottom} />
        </>
      )}

      {/* Torso (with authentic stripes / knit / Andean lliclla!) */}
      <g transform={`translate(${hipX}, ${hipY + breathe * 0.35}) rotate(${torsoTilt})`}>
        <path d={torsoPath} fill={style.hasStripes ? `url(#${idPrefix}_st)` : `url(#${idPrefix}_tg4)`} />
        {style.hasStripes && (
          <defs>
            <pattern id={`${idPrefix}_st`} width={24} height={22} patternUnits="userSpaceOnUse">
              <rect width={24} height={22} fill="#ede6d8" />
              <rect x={0} y={0} width={24} height={9} fill="#3a3532" />
            </pattern>
          </defs>
        )}
        <g clipPath={`url(#${idPrefix}_tc4)`}>
          {style.hasKnitBand && (
            <>
              <rect x={-70} y={-102} width={140} height={18} fill="#d9cfc0" />
              <rect x={-70} y={-84} width={140} height={10} fill="#a8553b" />
            </>
          )}
          {view !== 'back' && (
            <polygon points="-20,-150 20,-150 0,-96" fill={style.shirt} stroke={INK_V4} strokeWidth={4} />
          )}
          {/* Subtle left rim highlight */}
          <path d={`M ${-torsoW + 10} ${-bodyH + 22} Q ${-torsoW + 4} ${-bodyH * 0.45} ${-torsoW + 8} -14`} fill="none" stroke="rgba(255,250,238,0.28)" strokeWidth={9} strokeLinecap="round" />
          {/* Traditional Andean Lliclla wrap across shoulder/back (Photo 2!) */}
          {style.hasLliclla && (
            <path d="M -56 -136 C -14 -88 34 -78 64 -116 L 64 -26 C 24 -8 -24 -12 -56 -48 Z" fill="#9e2f2b" stroke={INK_V4} strokeWidth={5} />
          )}
        </g>
        <path d={torsoPath} fill="none" stroke={INK_V4} strokeWidth={9} strokeLinejoin="round" />
      </g>

      {/* Head V4 */}
      <HeadV4
        style={style}
        view={view}
        emotion={emotion}
        cx={headCenter.x}
        cy={headCenter.y}
        tilt={torsoTilt * 0.45 + headTilt}
        blink={blink}
        lookX={lookX}
        lookY={lookY}
        idPrefix={idPrefix}
      />

      {/* Near Arm */}
      <ArmV4 shoulder={shoulderNear} target={handNear} bendDir={1} sleeveCol={style.top[0]} skinCol={style.skin[1]} forearmRolled={rolled} />

      {/* CONTEXTUAL PHYSICAL PROPS ATTACHED DIRECTLY TO HANDS! */}
      {action === 'megaphoneFist' && (
        <g transform={`translate(${handNear.x + 12}, ${handNear.y - 34}) rotate(-10)`}>
          {/* Classic 1992 Bullhorn Megaphone (Photo 4!) */}
          <rect x={-16} y={6} width={18} height={42} rx={5} fill="#363940" stroke={INK_V4} strokeWidth={5.5} />
          <path d="M -28 -20 L 82 -52 L 82 26 L -28 2 Z" fill="#e6e2d8" stroke={INK_V4} strokeWidth={7} strokeLinejoin="round" />
          <ellipse cx={82} cy={-13} rx={16} ry={40} fill="#464b54" stroke={INK_V4} strokeWidth={6} />
          <ellipse cx={82} cy={-13} rx={6} ry={15} fill="#d6d2c8" />
        </g>
      )}

      {action === 'holdFlag' && (
        <g transform={`translate(${handNear.x}, ${handNear.y})`}>
          <line x1={0} y1={85} x2={4} y2={-235} stroke="#6b4b2e" strokeWidth={9} strokeLinecap="round" />
          {/* Animated White Peace Flag fluttering organically in the coastal breeze! */}
          <path
            d={`M 4 -232 Q ${76} ${-246 + Math.sin(frame * 0.16 + seed) * 14} ${148} ${-226 + Math.cos(frame * 0.16 + seed) * 12} L ${144} ${-134 + Math.cos(frame * 0.16 + seed) * 12} Q ${74} ${-150 + Math.sin(frame * 0.16 + seed) * 14} 4 -140 Z`}
            fill="#faf8f2"
            stroke={INK_V4}
            strokeWidth={6.5}
            strokeLinejoin="round"
          />
          <path d={`M 26 -196 Q 76 ${-205 + Math.sin(frame * 0.16 + seed) * 10} 122 -188`} fill="none" stroke="rgba(165,160,152,0.45)" strokeWidth={4} />
        </g>
      )}

      {action === 'stirPot' && (
        <line
          x1={handNear.x}
          y1={handNear.y}
          x2={handNear.x + 28}
          y2={handNear.y + 92}
          stroke="#754d2b"
          strokeWidth={10}
          strokeLinecap="round"
        />
      )}

      {action === 'pourMilk' && (
        <g transform={`translate(${handNear.x + 14}, ${handNear.y - 6}) rotate(26)`}>
          <path d="M -26 -24 L 22 -24 L 16 26 L -20 26 Z" fill="#cfd6de" stroke={INK_V4} strokeWidth={5.5} />
          {/* Flowing white milk stream! */}
          <path d="M 22 -14 Q 36 22 30 68" fill="none" stroke="#fffef9" strokeWidth={9} strokeLinecap="round" />
        </g>
      )}

      {action === 'carryMat' && (
        <g transform={`translate(${headCenter.x + 14}, ${headCenter.y - 102}) rotate(-10)`}>
          <rect x={-135} y={-24} width={270} height={46} rx={16} fill="#bfa068" stroke={INK_V4} strokeWidth={7} />
          <line x1={-75} y1={-24} x2={-75} y2={22} stroke="#705128" strokeWidth={5} />
          <line x1={75} y1={-24} x2={75} y2={22} stroke="#705128" strokeWidth={5} />
        </g>
      )}

      {action === 'holdFlowers' && (
        <g transform={`translate(${handNear.x + 8}, ${handNear.y - 12})`}>
          <path d="M -12 34 L 0 -6 L 14 34" fill="none" stroke="#3c6e40" strokeWidth={6} />
          <circle cx={-10} cy={-12} r={11} fill="#fffdf7" stroke={INK_V4} strokeWidth={4} />
          <circle cx={8} cy={-18} r={11} fill="#f2d680" stroke={INK_V4} strokeWidth={4} />
          <circle cx={16} cy={-4} r={10} fill="#e6e2dc" stroke={INK_V4} strokeWidth={4} />
        </g>
      )}
    </g>
  );
};
