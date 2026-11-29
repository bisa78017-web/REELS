import React from 'react';
import { useCurrentFrame } from 'remotion';
import { solve2BoneIK, Vec2 } from '../components/RigV2';
import { INK_V3 } from './MaterialTextures';

export type V3Role =
  | 'wheeler'
  | 'dunning'
  | 'kruger'
  | 'teller'
  | 'cop'
  | 'anchor'
  | 'studentConfident'
  | 'studentCarefulA'
  | 'studentCarefulB'
  | 'citizen';

export type V3Expr =
  | 'arrogantSmirk'
  | 'satisfied'
  | 'concentrated'
  | 'euphoric'
  | 'confused'
  | 'incredulous'
  | 'extremeShock'
  | 'ashamed'
  | 'analytical'
  | 'curious'
  | 'serious'
  | 'worried'
  | 'talking';

export type V3Pose =
  | 'stand'
  | 'walk'
  | 'strut'         // overconfident bank exit swagger!
  | 'holdLemon'     // eureka holding lemon up!
  | 'holdPolaroid'  // snapping instant camera!
  | 'holdPhoto'     // admiring blank Polaroid!
  | 'chinRub'       // analytical / thinking hand on chin!
  | 'handsHead'     // teller shocked hands on cheeks!
  | 'handcuffed'    // Wheeler arrested, hands forward!
  | 'escort'        // police officer holding Wheeler's arm!
  | 'seated'        // seated at interrogation / desk / exam!
  | 'writeExam'     // writing diligently at desk!
  | 'leanBackSmug'  // overconfident student leaning back smiling!
  | 'holdPaper'     // Dunning & Kruger reviewing paper!
  | 'measureBroken' // holding broken ruler metaphor!
  | 'podiumProud';  // hands on hips proud on #1 podium!

export interface CharV3Props {
  role: V3Role;
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  expr?: V3Expr;
  pose?: V3Pose;
  view?: 'threeQuarter' | 'profile';
  walkPhase?: number;
  lookX?: number;
  lookY?: number;
  headTilt?: number;
  lemonJuice?: boolean; // Wheeler's glistening yellow lemon juice drops!
  behindDesk?: boolean; // Omits legs & seats hip cleanly behind desks/counters for ANY pose!
  squash?: number;      // e.g. 0.05 = slight bounce squash
  sweat?: boolean;
  idPrefix: string;
  seed?: number;
}

interface RoleStyle {
  skin: [string, string, string];
  jacket: [string, string];
  shirt: string;
  tie?: string;
  pants: string;
  hairType: 'wheelerCurly' | 'dunningGray' | 'krugerDark' | 'tellerBun' | 'copCap' | 'anchorNeat' | 'stuBrown' | 'stuDark' | 'stuAuburn';
  glasses?: boolean;
  beard?: boolean;
}

const ROLE_STYLES: Record<V3Role, RoleStyle> = {
  wheeler: {
    skin: ['#fff1e2', '#fbdcc0', '#e3b895'],
    jacket: ['#8a5733', '#663e22'],
    shirt: '#ede0c6',
    pants: '#2c313d',
    hairType: 'wheelerCurly',
  },
  dunning: {
    skin: ['#fff0e4', '#f7d8c1', '#dbb498'],
    jacket: ['#6e2c35', '#4f1e25'],
    shirt: '#f7f3eb',
    tie: '#2b405c',
    pants: '#2b2d34',
    hairType: 'dunningGray',
    glasses: true,
    beard: true,
  },
  kruger: {
    skin: ['#fff0e2', '#f8dac0', '#deb798'],
    jacket: ['#385446', '#263b30'],
    shirt: '#ffffff',
    pants: '#2c313d',
    hairType: 'krugerDark',
  },
  teller: {
    skin: ['#ffefe4', '#f8d8c2', '#ddb399'],
    jacket: ['#675599', '#4b3d75'],
    shirt: '#ffffff',
    pants: '#2d2d38',
    hairType: 'tellerBun',
  },
  cop: {
    skin: ['#fce9d8', '#edc7a6', '#cfa27e'],
    jacket: ['#243a63', '#192947'],
    shirt: '#7ca2d6',
    tie: '#152036',
    pants: '#1a2740',
    hairType: 'copCap',
  },
  anchor: {
    skin: ['#fff0e2', '#f7d9bf', '#dcb495'],
    jacket: ['#424b59', '#2f3642'],
    shirt: '#ffffff',
    tie: '#c9342b',
    pants: '#2a2e38',
    hairType: 'anchorNeat',
  },
  studentConfident: {
    skin: ['#fff1e2', '#fbdcc0', '#e0b592'],
    jacket: ['#e6b635', '#bf901d'],
    shirt: '#ffffff',
    pants: '#2e3545',
    hairType: 'stuBrown',
  },
  studentCarefulA: {
    skin: ['#f8e0c8', '#e3be99', '#c49972'],
    jacket: ['#3d6b99', '#2b4f73'],
    shirt: '#eef4fa',
    pants: '#2b303a',
    hairType: 'stuDark',
    glasses: true,
  },
  studentCarefulB: {
    skin: ['#ffefe4', '#f6d6c0', '#d8b095'],
    jacket: ['#b85848', '#8f3f32'],
    shirt: '#fff9f0',
    pants: '#343138',
    hairType: 'stuAuburn',
  },
  citizen: {
    skin: ['#fae2cc', '#e6c09d', '#c79c76'],
    jacket: ['#4e7862', '#375746'],
    shirt: '#f5efe2',
    pants: '#2e323c',
    hairType: 'stuDark',
  },
};

/** Articulated V3 Arm with expressive small cartoon hand (palm + thumb/curl) */
const ArmV3: React.FC<{
  shoulder: Vec2;
  target: Vec2;
  L1?: number;
  L2?: number;
  bendDir?: 1 | -1;
  sleeveCol?: string;
  skinCol?: string;
}> = ({ shoulder, target, L1 = 68, L2 = 66, bendDir = 1, sleeveCol, skinCol = '#fbdcc0' }) => {
  const { joint, end } = solve2BoneIK(shoulder, target, L1, L2, bendDir);
  const dx = end.x - joint.x;
  const dy = end.y - joint.y;
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI;

  return (
    <g>
      {/* Upper sleeve stroke for richer clothing volume */}
      {sleeveCol && (
        <path
          d={`M ${shoulder.x} ${shoulder.y} Q ${joint.x} ${joint.y} ${end.x} ${end.y}`}
          fill="none"
          stroke={INK_V3}
          strokeWidth={22}
          strokeLinecap="round"
        />
      )}
      <path
        d={`M ${shoulder.x} ${shoulder.y} Q ${joint.x} ${joint.y} ${end.x} ${end.y}`}
        fill="none"
        stroke={sleeveCol || INK_V3}
        strokeWidth={sleeveCol ? 11 : 12.5}
        strokeLinecap="round"
      />
      {/* Small expressive cartoon hand (palm oval + subtle thumb) */}
      <g transform={`translate(${end.x}, ${end.y}) rotate(${ang})`}>
        <ellipse cx={6} cy={0} rx={14} ry={11} fill={skinCol} stroke={INK_V3} strokeWidth={5.5} />
        <ellipse cx={4} cy={-9} rx={6.5} ry={5} fill={skinCol} stroke={INK_V3} strokeWidth={4.5} />
      </g>
    </g>
  );
};

/** Articulated V3 Leg with pants stroke & clean oval shoe */
const LegV3: React.FC<{
  hip: Vec2;
  foot: Vec2;
  L1: number;
  L2: number;
  pantsCol: string;
  dim?: boolean;
}> = ({ hip, foot, L1, L2, pantsCol, dim = false }) => {
  const { joint, end } = solve2BoneIK(hip, foot, L1, L2, 1);
  return (
    <g>
      <path
        d={`M ${hip.x} ${hip.y} L ${joint.x} ${joint.y} L ${end.x} ${end.y}`}
        fill="none"
        stroke={INK_V3}
        strokeWidth={22}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={`M ${hip.x} ${hip.y} L ${joint.x} ${joint.y} L ${end.x} ${end.y}`}
        fill="none"
        stroke={dim ? '#1f232c' : pantsCol}
        strokeWidth={11}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Detailed oval shoe */}
      <g transform={`translate(${end.x + 12}, ${end.y + 4})`}>
        <ellipse cx={0} cy={0} rx={24} ry={12} fill={dim ? '#3b2b22' : '#573b2c'} stroke={INK_V3} strokeWidth={6} />
        <path d="M -18 5 Q 0 10 18 5" fill="none" stroke="#e6dfd5" strokeWidth={3.5} strokeLinecap="round" />
      </g>
    </g>
  );
};

/** Sculpted Multi-Layered Hair (NEVER simple semicircles — organic curls, volume, bangs & gloss!) */
const HairV3: React.FC<{ type: RoleStyle['hairType'] }> = ({ type }) => {
  switch (type) {
    case 'wheelerCurly':
      // Iconic voluminous curly chestnut hair (matches user's storyboard!)
      return (
        <g>
          <path
            d="M -114 -16 C -130 -52 -118 -92 -86 -102 C -72 -128 -26 -134 2 -118 C 34 -134 80 -122 92 -96 C 122 -84 128 -44 110 -14 C 98 -44 74 -48 54 -62 C 30 -44 -2 -62 -28 -54 C -56 -44 -86 -52 -114 -16 Z"
            fill="#694225"
            stroke={INK_V3}
            strokeWidth={10}
            strokeLinejoin="round"
          />
          <path d="M -78 -86 Q -48 -114 -12 -96" fill="none" stroke="#996840" strokeWidth={8} strokeLinecap="round" />
          <path d="M 14 -102 Q 52 -114 80 -84" fill="none" stroke="#996840" strokeWidth={8} strokeLinecap="round" />
          <path d="M -44 -68 Q -6 -82 32 -68" fill="none" stroke="#a8764d" strokeWidth={6} strokeLinecap="round" />
        </g>
      );
    case 'dunningGray':
      // Professor David Dunning: neat silver-gray wavy sweep with volume
      return (
        <g>
          <path
            d="M -112 -22 C -114 -88 -66 -124 4 -120 C 70 -116 116 -84 112 -22 C 92 -56 54 -68 18 -64 C -24 -60 -78 -72 -112 -22 Z"
            fill="#8b929e"
            stroke={INK_V3}
            strokeWidth={10}
            strokeLinejoin="round"
          />
          <path d="M -68 -88 Q -10 -110 54 -88" fill="none" stroke="#d5dbe3" strokeWidth={9} strokeLinecap="round" />
          <path d="M -46 -68 Q 10 -84 68 -66" fill="none" stroke="#c3cad4" strokeWidth={6} strokeLinecap="round" />
        </g>
      );
    case 'krugerDark':
      // Justin Kruger: young researcher dark wavy tousled hair
      return (
        <g>
          <path
            d="M -110 -24 C -122 -74 -84 -128 -20 -122 C 18 -134 78 -124 102 -84 C 120 -66 118 -38 106 -20 C 86 -54 56 -56 32 -66 C 4 -50 -30 -66 -58 -52 C -82 -44 -96 -42 -110 -24 Z"
            fill="#2d2420"
            stroke={INK_V3}
            strokeWidth={10}
            strokeLinejoin="round"
          />
          <path d="M -60 -92 Q -12 -110 38 -94" fill="none" stroke="#61524b" strokeWidth={8} strokeLinecap="round" />
        </g>
      );
    case 'tellerBun':
      return (
        <g>
          {/* Back bun */}
          <circle cx={96} cy={-48} r={34} fill="#5e3a24" stroke={INK_V3} strokeWidth={9} />
          <path
            d="M -108 -18 C -110 -96 -52 -122 4 -120 C 68 -118 110 -84 108 -18 C 78 -56 34 -68 -12 -58 C -54 -48 -84 -52 -108 -18 Z"
            fill="#69422a"
            stroke={INK_V3}
            strokeWidth={10}
            strokeLinejoin="round"
          />
          <path d="M -60 -86 Q -6 -104 48 -84" fill="none" stroke="#996848" strokeWidth={8} strokeLinecap="round" />
        </g>
      );
    case 'copCap':
      return (
        <g>
          <path d="M -104 -46 L -112 -96 Q 0 -132 112 -96 L 104 -46 Z" fill="#1e3154" stroke={INK_V3} strokeWidth={9.5} strokeLinejoin="round" />
          {/* Visor brim */}
          <path d="M -108 -46 Q 0 -28 118 -46 Q 50 -62 -108 -46 Z" fill="#141d2e" stroke={INK_V3} strokeWidth={8} />
          {/* Gold police cap badge */}
          <polygon points="0,-102 14,-86 8,-66 -8,-66 -14,-86" fill="#f2cf4b" stroke={INK_V3} strokeWidth={4.5} />
        </g>
      );
    case 'stuAuburn':
      return (
        <g>
          <path
            d="M -110 -22 C -110 -96 -54 -124 0 -122 C 64 -120 112 -86 110 -22 C 80 -54 44 -64 6 -58 C -38 -50 -78 -58 -110 -22 Z"
            fill="#9e4526"
            stroke={INK_V3}
            strokeWidth={10}
            strokeLinejoin="round"
          />
          <path d="M -56 -88 Q -4 -106 48 -86" fill="none" stroke="#d4724e" strokeWidth={8} strokeLinecap="round" />
        </g>
      );
    case 'stuDark':
      return (
        <g>
          <path
            d="M -108 -26 C -106 -102 -50 -124 4 -122 C 62 -120 108 -90 108 -26 C 78 -56 36 -66 -14 -60 C -58 -54 -84 -52 -108 -26 Z"
            fill="#292424"
            stroke={INK_V3}
            strokeWidth={10}
            strokeLinejoin="round"
          />
          <path d="M -54 -88 Q -2 -104 46 -86" fill="none" stroke="#595050" strokeWidth={8} strokeLinecap="round" />
        </g>
      );
    default:
      // stuBrown / anchorNeat
      return (
        <g>
          <path
            d="M -110 -24 C -108 -100 -54 -124 2 -122 C 64 -120 110 -88 110 -24 C 82 -56 44 -48 16 -62 C -18 -48 -68 -66 -110 -24 Z"
            fill="#573a24"
            stroke={INK_V3}
            strokeWidth={10}
            strokeLinejoin="round"
          />
          <path d="M -58 -88 Q -8 -104 44 -86" fill="none" stroke="#8a6242" strokeWidth={8} strokeLinecap="round" />
        </g>
      );
  }
};

/** Asymmetrical Expressive Face System (independent eyebrows, movable pupils, blinking, lemon juice sheen!) */
const FaceV3: React.FC<{
  style: RoleStyle;
  expr: V3Expr;
  cx: number;
  cy: number;
  tilt: number;
  blink: boolean;
  lookX: number;
  lookY: number;
  lemonJuice: boolean;
  sweat: boolean;
  view: 'threeQuarter' | 'profile';
  frame: number;
  idPrefix: string;
}> = ({ style, expr, cx, cy, tilt, blink, lookX, lookY, lemonJuice, sweat, view, frame, idPrefix }) => {
  // Organic plump chubby oval Bézier head silhouette (NEVER a compass circle!)
  const headPath =
    view === 'profile'
      ? 'M -92 -10 C -96 -74 -54 -106 8 -104 C 72 -102 106 -64 102 -4 C 98 64 62 96 -2 96 C -64 96 -90 60 -92 -10 Z'
      : 'M -108 -8 C -112 -74 -66 -106 0 -106 C 66 -106 112 -74 108 -8 C 104 66 64 98 0 98 C -64 98 -104 66 -108 -8 Z';

  const shiftX = view === 'profile' ? 24 : 8;
  // Clamped pupil offsets so pupils ALWAYS stay crisp inside sclera with clean white margin!
  const px = Math.max(-9, Math.min(9, lookX * 2.4));
  const py = Math.max(-7, Math.min(7, lookY * 2.0));

  // Independent eyebrow presets: [L_y1, L_y2, R_y1, R_y2] for true asymmetry!
  const browMap: Record<V3Expr, [number, number, number, number]> = {
    arrogantSmirk: [-46, -34, -52, -48], // Left lowered smugly, right cocked high!
    satisfied:     [-48, -44, -48, -44],
    concentrated:  [-38, -28, -38, -28],
    euphoric:      [-56, -50, -56, -50],
    confused:      [-52, -42, -36, -42], // Asymmetric confusion!
    incredulous:   [-54, -44, -54, -44],
    extremeShock:  [-60, -50, -60, -50],
    ashamed:       [-38, -48, -38, -48],
    analytical:    [-44, -36, -52, -46], // Dunning classic skeptical analysis!
    curious:       [-52, -46, -46, -44],
    serious:       [-38, -30, -38, -30],
    worried:       [-36, -48, -36, -48],
    talking:       [-46, -42, -48, -44],
  };
  const [bLy1, bLy2, bRy1, bRy2] = browMap[expr];
  const dripAnim = (frame * 0.45) % 24;

  const renderMouth = () => {
    switch (expr) {
      case 'arrogantSmirk':
        // Huge smug toothy grin matching Wheeler's hook!
        return (
          <g transform="translate(4, 24)">
            <path d="M -42 -4 Q 0 8 46 -10 C 42 32 -36 32 -42 -4 Z" fill="#ffffff" stroke={INK_V3} strokeWidth={7.5} strokeLinejoin="round" />
            <line x1={-36} y1={10} x2={38} y2={6} stroke={INK_V3} strokeWidth={4.5} />
            <line x1={-14} y1={-1} x2={-14} y2={22} stroke={INK_V3} strokeWidth={4} />
            <line x1={12} y1={-2} x2={12} y2={21} stroke={INK_V3} strokeWidth={4} />
          </g>
        );
      case 'satisfied':
      case 'euphoric':
        return (
          <path
            d={expr === 'euphoric' ? 'M -36 22 Q 0 58 38 20' : 'M -30 28 Q 2 48 34 22'}
            fill="none"
            stroke={INK_V3}
            strokeWidth={9}
            strokeLinecap="round"
          />
        );
      case 'extremeShock':
        return (
          <g transform="translate(2, 34)">
            <ellipse cx={0} cy={4} rx={22} ry={26} fill="#2b1e1c" stroke={INK_V3} strokeWidth={7.5} />
            <ellipse cx={0} cy={20} rx={14} ry={10} fill="#b54848" />
          </g>
        );
      case 'incredulous':
        return <ellipse cx={2} cy={38} rx={15} ry={18} fill="#2b1e1c" stroke={INK_V3} strokeWidth={7} />;
      case 'confused':
      case 'worried':
        return <path d="M -22 40 Q -6 28 8 36 Q 18 42 26 32" fill="none" stroke={INK_V3} strokeWidth={8} strokeLinecap="round" />;
      case 'ashamed':
      case 'serious':
        return <path d="M -22 40 Q 0 28 24 40" fill="none" stroke={INK_V3} strokeWidth={8.5} strokeLinecap="round" />;
      case 'concentrated':
      case 'analytical':
        return <path d="M -18 36 Q 2 34 20 38" fill="none" stroke={INK_V3} strokeWidth={8} strokeLinecap="round" />;
      case 'talking':
        return <ellipse cx={2} cy={36} rx={15} ry={11 + Math.sin(frame * 0.7) * 5} fill="#2b1e1c" stroke={INK_V3} strokeWidth={6.5} />;
      default:
        return <path d="M -20 34 Q 2 44 22 32" fill="none" stroke={INK_V3} strokeWidth={8} strokeLinecap="round" />;
    }
  };

  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${tilt})`}>
      <defs>
        <clipPath id={`${idPrefix}_hc3`}>
          <path d={headPath} />
        </clipPath>
        <radialGradient id={`${idPrefix}_sk3`} cx="35%" cy="32%" r="72%">
          <stop offset="0%" stopColor={style.skin[0]} />
          <stop offset="68%" stopColor={style.skin[1]} />
          <stop offset="100%" stopColor={style.skin[2]} />
        </radialGradient>
      </defs>

      <path d={headPath} fill={`url(#${idPrefix}_sk3)`} />
      <g clipPath={`url(#${idPrefix}_hc3)`}>
        {/* Soft cel-shading crescent shadow on bottom-right */}
        <path d="M 52 -96 C 118 -42 116 58 28 104 L 136 108 L 136 -112 Z" fill="rgba(165,105,68,0.19)" />
        {/* Ambient left rim highlight */}
        <path d="M -90 -36 C -96 20 -68 68 -20 84" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth={12} strokeLinecap="round" />

        {/* WHEELER'S SIGNATURE GLISTENING LEMON JUICE GLAZE & DRIPS ON FACE! */}
        {lemonJuice && (
          <g>
            {/* Wet translucent yellow-gold sheen across cheeks & forehead */}
            <path
              d="M -104 -32 C -70 -10 -58 38 -72 86 L -114 90 Z"
              fill="rgba(252, 224, 60, 0.52)"
            />
            <path
              d="M 54 -28 C 86 -16 102 36 88 86 L 116 86 L 116 -40 Z"
              fill="rgba(252, 224, 60, 0.44)"
            />
            {/* Dripping translucent lemon droplets sliding down cheeks & chin! */}
            <path
              d={`M -66 -12 C -54 14 -54 34 -66 34 C -78 34 -78 14 -66 -12 Z`}
              fill="rgba(255, 232, 72, 0.84)"
              stroke="#d9a616"
              strokeWidth={3.5}
              transform={`translate(0, ${dripAnim * 0.45})`}
            />
            <path
              d={`M 68 8 C 78 28 78 44 68 44 C 58 44 58 28 68 8 Z`}
              fill="rgba(255, 232, 72, 0.82)"
              stroke="#d9a616"
              strokeWidth={3.5}
              transform={`translate(0, ${((dripAnim + 11) % 24) * 0.4})`}
            />
            <path
              d={`M -16 58 C -6 76 -6 90 -16 90 C -26 90 -26 76 -16 58 Z`}
              fill="rgba(255, 232, 72, 0.85)"
              stroke="#d9a616"
              strokeWidth={3.5}
            />
            {/* Wet bright specular gleams on juice */}
            <ellipse cx={-70} cy={14} rx={4} ry={9} fill="#ffffff" opacity={0.8} />
            <ellipse cx={64} cy={28} rx={3.5} ry={7} fill="#ffffff" opacity={0.8} />
          </g>
        )}

        {/* Academic trimmed beard/goatee for Professor Dunning */}
        {style.beard && (
          <path
            d="M -64 46 C -48 92 48 92 64 46 C 46 66 -46 66 -64 46 Z"
            fill="#8b929e"
            stroke={INK_V3}
            strokeWidth={5}
          />
        )}
      </g>

      {/* Crisp warm-black head outline */}
      <path d={headPath} fill="none" stroke={INK_V3} strokeWidth={11.5} strokeLinejoin="round" />

      {/* Sculpted volumetric hair */}
      <HairV3 type={style.hairType} />

      {/* Facial features shifted slightly for 3/4 or profile look */}
      <g transform={`translate(${shiftX}, 2)`}>
        {/* Eyes */}
        {blink ? (
          <g stroke={INK_V3} strokeWidth={9} strokeLinecap="round">
            <line x1={-46} y1={-12} x2={-12} y2={-12} />
            <line x1={12} y1={-12} x2={46} y2={-12} />
          </g>
        ) : expr === 'satisfied' || expr === 'euphoric' ? (
          <g fill="none" stroke={INK_V3} strokeWidth={9.5} strokeLinecap="round">
            <path d="M -48 -10 Q -30 -32 -12 -10" />
            <path d="M 12 -10 Q 30 -32 48 -10" />
          </g>
        ) : (
          <g>
            <ellipse cx={-26} cy={-12} rx={22} ry={expr === 'extremeShock' ? 29 : 24} fill="#ffffff" stroke={INK_V3} strokeWidth={7.5} />
            <ellipse cx={26} cy={-12} rx={22} ry={expr === 'extremeShock' ? 29 : 24} fill="#ffffff" stroke={INK_V3} strokeWidth={7.5} />
            <circle cx={-24 + px} cy={-11 + py} r={expr === 'extremeShock' ? 6 : 8} fill={INK_V3} />
            <circle cx={28 + px} cy={-11 + py} r={expr === 'extremeShock' ? 6 : 8} fill={INK_V3} />
            <circle cx={-27 + px} cy={-15 + py} r={2.8} fill="#ffffff" />
            <circle cx={25 + px} cy={-15 + py} r={2.8} fill="#ffffff" />
            {/* Smug half-lids for Wheeler's arrogant smirk */}
            {expr === 'arrogantSmirk' && (
              <>
                <path d="M -48 -24 L -4 -18" stroke={INK_V3} strokeWidth={8.5} strokeLinecap="round" />
                <path d="M 4 -24 L 48 -20" stroke={INK_V3} strokeWidth={8.5} strokeLinecap="round" />
              </>
            )}
          </g>
        )}

        {/* Independent Asymmetrical Eyebrows! */}
        <g stroke={INK_V3} strokeWidth={10.5} strokeLinecap="round">
          <line x1={-50} y1={bLy1} x2={-8} y2={bLy2} />
          <line x1={8} y1={bRy2} x2={50} y2={bRy1} />
        </g>

        {/* Glasses for Dunning / Careful Student */}
        {style.glasses && (
          <g>
            <rect x={-54} y={-38} width={50} height={46} rx={14} fill="rgba(220,242,255,0.2)" stroke="#231b17" strokeWidth={6} />
            <rect x={4} y={-38} width={50} height={46} rx={14} fill="rgba(220,242,255,0.2)" stroke="#231b17" strokeWidth={6} />
            <line x1={-4} y1={-14} x2={4} y2={-14} stroke="#231b17" strokeWidth={6} />
          </g>
        )}

        {/* Mustache for Professor Dunning */}
        {style.beard && (
          <path d="M -28 24 Q 0 12 28 24 Q 10 30 0 25 Q -10 30 -28 24 Z" fill="#8b929e" stroke={INK_V3} strokeWidth={4.5} />
        )}

        {renderMouth()}
      </g>

      {sweat && (
        <path
          d="M 80 -38 C 94 -18 94 0 80 0 C 66 0 66 -18 80 -38 Z"
          fill="#76ccff"
          stroke={INK_V3}
          strokeWidth={5.5}
        />
      )}
    </g>
  );
};

/**
 * SHADO CLIPS — CharacterRigV3
 * Proportions: Head ~39%, Torso ~28%, Legs ~33%, Torso width ~60% of head width!
 */
export const CharacterRigV3: React.FC<CharV3Props> = ({
  role,
  x,
  y,
  scale = 1,
  flip = false,
  expr = 'arrogantSmirk',
  pose = 'stand',
  view = 'threeQuarter',
  walkPhase = 0,
  lookX = 0,
  lookY = 0,
  headTilt = 0,
  lemonJuice = false,
  behindDesk = false,
  squash = 0,
  sweat = false,
  idPrefix,
  seed = 1,
}) => {
  const frame = useCurrentFrame();
  const style = ROLE_STYLES[role];
  const breathe = Math.sin(frame * 0.095 + seed * 2.1) * 3;
  const blinkCyc = (frame + seed * 43) % 112;
  const blink = blinkCyc >= 107 && blinkCyc <= 110;

  // V3 Proportions: Total height ≈ 515px -> Head ~204px (40%), Torso ~146px (28%), Legs ~165px (32%)
  const legH = 165;
  const bodyH = 146;
  const isSeatedLike = behindDesk || pose === 'seated' || pose === 'writeExam' || pose === 'leanBackSmug';

  let torsoTilt = 0;
  let hipX = 0;
  let hipY = isSeatedLike ? -24 : -legH;

  if (pose === 'walk') {
    torsoTilt = 6;
    hipY += Math.abs(Math.cos(walkPhase)) * -10;
  } else if (pose === 'strut') {
    torsoTilt = -8 + Math.sin(walkPhase) * 5;
    hipY += Math.abs(Math.cos(walkPhase)) * -13;
  } else if (pose === 'leanBackSmug') {
    torsoTilt = -16;
  } else if (pose === 'writeExam') {
    torsoTilt = 14;
  } else if (pose === 'handcuffed') {
    torsoTilt = 8;
  }

  // Exact SVG clockwise rotation matrix around hip
  const rad = (torsoTilt * Math.PI) / 180;
  const sinT = Math.sin(rad);
  const cosT = Math.cos(rad);
  const rotPt = (lx: number, ly: number): Vec2 => ({
    x: hipX + lx * cosT - ly * sinT,
    y: hipY + lx * sinT + ly * cosT,
  });

  const shY = -bodyH * 0.76;
  const shoulderFarRaw = rotPt(-42, shY);
  const shoulderNearRaw = rotPt(42, shY);
  const headCenterRaw = rotPt(0, -(bodyH + 80));

  const shoulderFar = { x: shoulderFarRaw.x, y: shoulderFarRaw.y + breathe * 0.45 };
  const shoulderNear = { x: shoulderNearRaw.x, y: shoulderNearRaw.y + breathe * 0.45 };
  const headCenter = { x: headCenterRaw.x, y: headCenterRaw.y + breathe };

  // Natural leg kinematics
  let footFar: Vec2 = { x: -26, y: -12 };
  let footNear: Vec2 = { x: 26, y: -12 };
  const isWalking = pose === 'walk' || pose === 'strut';
  if (isWalking) {
    const stride = pose === 'strut' ? 56 : 44;
    const lift = pose === 'strut' ? 28 : 20;
    footFar = { x: Math.sin(walkPhase + Math.PI) * stride, y: -12 - Math.max(0, Math.cos(walkPhase + Math.PI)) * lift };
    footNear = { x: Math.sin(walkPhase) * stride, y: -12 - Math.max(0, Math.cos(walkPhase)) * lift };
  }
  const legSeg = isWalking ? legH * 0.525 : (legH - 12) * 0.503;

  // Expressive Arm IK targets per pose!
  let handFar: Vec2 = { x: shoulderFar.x - 30, y: shoulderFar.y + 92 };
  let handNear: Vec2 = { x: shoulderNear.x + 30, y: shoulderNear.y + 92 };

  if (isWalking) {
    const sw = Math.sin(walkPhase) * 44;
    handFar = { x: shoulderFar.x + sw, y: shoulderFar.y + 82 };
    handNear = { x: shoulderNear.x - sw, y: shoulderNear.y + 82 };
  } else if (pose === 'holdLemon') {
    handFar = { x: shoulderFar.x - 24, y: shoulderFar.y + 86 };
    handNear = { x: shoulderNear.x + 76, y: shoulderNear.y - 38 + Math.sin(frame * 0.16) * 6 };
  } else if (pose === 'holdPolaroid') {
    handFar = { x: shoulderFar.x + 86, y: shoulderFar.y - 16 };
    handNear = { x: shoulderNear.x + 56, y: shoulderNear.y - 14 };
  } else if (pose === 'holdPhoto') {
    handFar = { x: shoulderFar.x + 44, y: shoulderFar.y + 42 };
    handNear = { x: shoulderNear.x + 72, y: shoulderNear.y + 22 };
  } else if (pose === 'chinRub') {
    handFar = { x: shoulderFar.x - 22, y: shoulderFar.y + 84 };
    handNear = { x: headCenter.x + 22, y: headCenter.y + 72 };
  } else if (pose === 'handsHead') {
    handFar = { x: headCenter.x - 74, y: headCenter.y + 28 };
    handNear = { x: headCenter.x + 74, y: headCenter.y + 28 };
  } else if (pose === 'handcuffed') {
    handFar = { x: hipX + 44, y: hipY - 22 };
    handNear = { x: hipX + 54, y: hipY - 18 };
  } else if (pose === 'escort') {
    handFar = { x: shoulderFar.x - 24, y: shoulderFar.y + 86 };
    handNear = { x: shoulderNear.x + 88, y: shoulderNear.y + 42 };
  } else if (pose === 'seated') {
    handFar = { x: shoulderFar.x + 22, y: shoulderFar.y + 72 };
    handNear = { x: shoulderNear.x + 36, y: shoulderNear.y + 68 };
  } else if (pose === 'writeExam') {
    handFar = { x: shoulderFar.x + 32, y: shoulderFar.y + 78 };
    handNear = { x: shoulderNear.x + 48 + Math.sin(frame * 0.6) * 8, y: shoulderNear.y + 82 };
  } else if (pose === 'leanBackSmug') {
    handFar = { x: headCenter.x - 94, y: headCenter.y + 8 };
    handNear = { x: headCenter.x + 94, y: headCenter.y + 8 };
  } else if (pose === 'holdPaper') {
    handFar = { x: shoulderFar.x + 56, y: shoulderFar.y + 34 };
    handNear = { x: shoulderNear.x + 52, y: shoulderNear.y + 38 };
  } else if (pose === 'measureBroken') {
    handFar = { x: shoulderFar.x - 42, y: shoulderFar.y + 18 };
    handNear = { x: shoulderNear.x + 76, y: shoulderNear.y - 12 };
  } else if (pose === 'podiumProud') {
    handFar = { x: hipX - 54, y: hipY - 18 };
    handNear = { x: hipX + 54, y: hipY - 18 };
  }

  // Organic curved compact jacket torso (width ~60% of head width!)
  const torsoPath = `M -54 ${-bodyH + 10} C -42 ${-bodyH - 10} 42 ${-bodyH - 10} 54 ${-bodyH + 10} C 64 ${-bodyH * 0.4} 62 -10 56 0 L -56 0 C -62 -10 -64 ${-bodyH * 0.4} -54 ${-bodyH + 10} Z`;
  const sx = (flip ? -1 : 1) * scale * (1 + squash);
  const sy = scale * (1 - squash);

  return (
    <g transform={`translate(${x}, ${y}) scale(${sx}, ${sy})`}>
      <defs>
        <clipPath id={`${idPrefix}_tc3`}>
          <path d={torsoPath} />
        </clipPath>
        <linearGradient id={`${idPrefix}_jg3`} x1="0" y1="0" x2="1" y2="0.2">
          <stop offset="0%" stopColor={style.jacket[0]} />
          <stop offset="100%" stopColor={style.jacket[1]} />
        </linearGradient>
      </defs>

      {/* Contact floor shadow */}
      {!isSeatedLike && (
        <ellipse cx={hipX * 0.3} cy={5} rx={72} ry={16} fill="rgba(22,16,12,0.26)" />
      )}

      {/* Far Arm */}
      <ArmV3 shoulder={shoulderFar} target={handFar} bendDir={-1} sleeveCol={style.jacket[1]} skinCol={style.skin[1]} />

      {/* Legs with real 2-Bone IK */}
      {!isSeatedLike && (
        <>
          <LegV3 hip={{ x: hipX - 20, y: hipY }} foot={footFar} L1={legSeg} L2={legSeg} pantsCol={style.pants} dim />
          <LegV3 hip={{ x: hipX + 20, y: hipY }} foot={footNear} L1={legSeg} L2={legSeg} pantsCol={style.pants} />
        </>
      )}

      {/* Organic Jacket Torso with Lapels, Collar, Specular Highlight & Tie/Badge */}
      <g transform={`translate(${hipX}, ${hipY + breathe * 0.4}) rotate(${torsoTilt})`}>
        <path d={torsoPath} fill={`url(#${idPrefix}_jg3)`} />
        <g clipPath={`url(#${idPrefix}_tc3)`}>
          {/* Signature white specular environmental highlight bar on left edge! */}
          <path
            d={`M -40 ${-bodyH + 22} Q -48 ${-bodyH * 0.45} -46 -12`}
            fill="none"
            stroke="rgba(255,255,255,0.42)"
            strokeWidth={13}
            strokeLinecap="round"
          />
          {/* Inner shirt V */}
          <polygon points="-26,-146 26,-146 0,-72" fill={style.shirt} stroke={INK_V3} strokeWidth={5} />
          {/* Jacket lapels */}
          <path d="M -26 -144 L -4 -76 L -40 -106 Z" fill={style.jacket[1]} stroke={INK_V3} strokeWidth={4.5} strokeLinejoin="round" />
          <path d="M 26 -144 L 4 -76 L 40 -106 Z" fill={style.jacket[1]} stroke={INK_V3} strokeWidth={4.5} strokeLinejoin="round" />
          {/* Tie if academic / police / anchor */}
          {style.tie && (
            <polygon points="-7,-138 7,-138 11,-78 0,-64 -11,-78" fill={style.tie} stroke={INK_V3} strokeWidth={4} />
          )}
          {/* Police gold chest badge */}
          {role === 'cop' && (
            <polygon points="24,-108 35,-98 31,-82 17,-82 13,-98" fill="#f2cf4b" stroke={INK_V3} strokeWidth={4} />
          )}
          {/* Subtle pocket */}
          <rect x={14} y={-44} width={28} height={24} rx={4} fill="rgba(0,0,0,0.14)" stroke={INK_V3} strokeWidth={4.5} />
        </g>
        <path d={torsoPath} fill="none" stroke={INK_V3} strokeWidth={10} strokeLinejoin="round" />
      </g>

      {/* Head V3 */}
      <FaceV3
        style={style}
        expr={expr}
        cx={headCenter.x}
        cy={headCenter.y}
        tilt={torsoTilt * 0.55 + headTilt}
        blink={blink}
        lookX={lookX}
        lookY={lookY}
        lemonJuice={lemonJuice}
        sweat={sweat}
        view={view}
        frame={frame}
        idPrefix={idPrefix}
      />

      {/* Near Arm */}
      <ArmV3 shoulder={shoulderNear} target={handNear} bendDir={1} sleeveCol={style.jacket[0]} skinCol={style.skin[1]} />

      {/* CONTEXTUAL HELD PROPS ATTACHED DIRECTLY TO HAND IK TARGETS! */}
      {pose === 'holdLemon' && (
        <g transform={`translate(${handNear.x + 12}, ${handNear.y - 16}) rotate(-18)`}>
          <ellipse cx={0} cy={0} rx={36} ry={25} fill="#fae03c" stroke={INK_V3} strokeWidth={7} />
          <circle cx={-36} cy={0} r={8} fill="#fae03c" stroke={INK_V3} strokeWidth={5} />
          <circle cx={36} cy={0} r={8} fill="#fae03c" stroke={INK_V3} strokeWidth={5} />
          <path d="M -18 -10 Q 0 -18 18 -10" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth={7} strokeLinecap="round" />
        </g>
      )}

      {pose === 'holdPolaroid' && (
        <g transform={`translate(${handNear.x + 34}, ${handNear.y - 10})`}>
          {/* Chunky 1995 Black Polaroid Instant Camera */}
          <rect x={-52} y={-38} width={104} height={74} rx={12} fill="#2b2d34" stroke={INK_V3} strokeWidth={7} />
          <rect x={-52} y={14} width={104} height={22} rx={6} fill="#464b57" stroke={INK_V3} strokeWidth={6} />
          {/* Rainbow Polaroid stripe */}
          <line x1={-40} y1={4} x2={40} y2={4} stroke="#f2cf4b" strokeWidth={5} />
          {/* Center glass lens */}
          <circle cx={0} cy={-8} r={20} fill="#18202c" stroke="#cfd8dc" strokeWidth={5} />
          <circle cx={-5} cy={-13} r={5} fill="rgba(255,255,255,0.65)" />
          {/* Flash bar on top */}
          <rect x={16} y={-50} width={30} height={16} rx={4} fill="#fff7cc" stroke={INK_V3} strokeWidth={5} />
        </g>
      )}

      {pose === 'handcuffed' && (
        <g transform={`translate(${handNear.x - 4}, ${handNear.y + 4})`}>
          <circle cx={-12} cy={0} r={14} fill="none" stroke="#cfd8dc" strokeWidth={6} />
          <circle cx={14} cy={0} r={14} fill="none" stroke="#cfd8dc" strokeWidth={6} />
          <line x1={-2} y1={0} x2={4} y2={0} stroke="#9ea7b3" strokeWidth={5} />
        </g>
      )}
    </g>
  );
};

