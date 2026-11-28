import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK_V2 } from '../../components/RigV2';

export type SkyMood = 'day' | 'dusk' | 'night' | 'golden' | 'hotSun';

const SKY_PALETTE: Record<SkyMood, [string, string, string, string, string, string]> = {
  // [skyTop, skyBot, ridgeFar, pineMid, grassTop, grassBot]
  day:    ['#4ca6e8', '#c6ecff', '#5d9b8c', '#2e6b4e', '#6cb84c', '#4f9135'],
  dusk:   ['#242854', '#c96b4b', '#3a3452', '#22362d', '#496e39', '#314f26'],
  night:  ['#0f1633', '#23335e', '#1a2442', '#132422', '#27422c', '#1a2e1e'],
  golden: ['#4f5ea8', '#ffba73', '#6b5e7a', '#2f573d', '#7da842', '#557d2c'],
  hotSun: ['#e68838', '#ffe49e', '#b87e4c', '#5e733b', '#9ca847', '#788530'],
};

/** Multi-layer Parallax Pine Forest Background (Robbers Cave State Park, Oklahoma 1954!) */
export const PineForestBg: React.FC<{ mood: SkyMood; scrollX?: number; groundY?: number; idPrefix: string }> = ({
  mood,
  scrollX = 0,
  groundY = 1280,
  idPrefix,
}) => {
  const [skyTop, skyBot, ridgeFar, pineMid, grassTop, grassBot] = SKY_PALETTE[mood];
  const farOff = -(scrollX * 0.25) % 900;
  const midOff = -(scrollX * 0.52) % 640;

  return (
    <g>
      <defs>
        <linearGradient id={`${idPrefix}_sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="100%" stopColor={skyBot} />
        </linearGradient>
        <linearGradient id={`${idPrefix}_grass`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={grassTop} />
          <stop offset="100%" stopColor={grassBot} />
        </linearGradient>
      </defs>

      {/* Extended sky so ZERO black bars at any zoom */}
      <rect x={-600} y={-600} width={3400} height={groundY + 700} fill={`url(#${idPrefix}_sky)`} />

      {/* Moon or Scorching Sun */}
      {mood === 'night' && (
        <g transform="translate(860, 290)">
          <circle r={88} fill="rgba(255,248,214,0.16)" />
          <circle r={58} fill="#fff7d6" />
        </g>
      )}
      {mood === 'hotSun' && (
        <g transform="translate(540, 320)">
          <circle r={170} fill="rgba(255,235,140,0.28)" />
          <circle r={105} fill="#fff4a3" stroke="#f5a623" strokeWidth={8} />
        </g>
      )}
      {(mood === 'day' || mood === 'golden') && (
        <g opacity={0.85}>
          <ellipse cx={260 + farOff * 0.3} cy={270} rx={120} ry={44} fill="#ffffff" />
          <ellipse cx={330 + farOff * 0.3} cy={245} rx={80} ry={38} fill="#ffffff" />
          <ellipse cx={840 + farOff * 0.3} cy={350} rx={135} ry={46} fill="#ffffff" />
        </g>
      )}

      {/* Far Oklahoma Mountain Ridges (parallax 0.25x) */}
      {[-1, 0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M ${farOff + i * 900} ${groundY} L ${farOff + i * 900 + 260} ${groundY - 380} L ${farOff + i * 900 + 540} ${groundY - 210} L ${farOff + i * 900 + 760} ${groundY - 410} L ${farOff + i * 900 + 960} ${groundY} Z`}
          fill={ridgeFar}
        />
      ))}

      {/* Midground Tall Pine Trees (parallax 0.52x) */}
      {[-1, 0, 1, 2, 3].map((i) => {
        const bx = midOff + i * 640;
        return (
          <g key={i}>
            {[
              [bx + 70, 1.05],
              [bx + 210, 0.84],
              [bx + 390, 1.15],
              [bx + 540, 0.9],
            ].map(([tx, sc], k) => (
              <g key={k} transform={`translate(${tx}, ${groundY}) scale(${sc})`}>
                <rect x={-16} y={-90} width={32} height={96} fill="#4f3524" stroke={INK_V2} strokeWidth={6} />
                <polygon points="0,-390 -96,-220 96,-220" fill={pineMid} stroke={INK_V2} strokeWidth={7} strokeLinejoin="round" />
                <polygon points="0,-310 -116,-140 116,-140" fill={pineMid} stroke={INK_V2} strokeWidth={7} strokeLinejoin="round" />
                <polygon points="0,-220 -132,-70 132,-70" fill={pineMid} stroke={INK_V2} strokeWidth={7} strokeLinejoin="round" />
              </g>
            ))}
          </g>
        );
      })}

      {/* Lush Camp Ground Meadow */}
      <rect x={-600} y={groundY} width={3400} height={1300} fill={`url(#${idPrefix}_grass)`} stroke={INK_V2} strokeWidth={9} />
    </g>
  );
};

/** 1954 Rustic Timber Camp Cabin */
export const WoodenCabin: React.FC<{
  x: number;
  y: number;
  scale?: number;
  label?: string;
  accent?: string;
  nightGlow?: boolean;
}> = ({ x, y, scale = 1, label, accent = '#c9382b', nightGlow = false }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <ellipse cx={0} cy={10} rx={270} ry={28} fill="rgba(20,16,12,0.24)" />
    {/* Chimney */}
    <rect x={120} y={-385} width={54} height={125} fill="#7d6e65" stroke={INK_V2} strokeWidth={8} />
    {/* Horizontal timber wall */}
    <rect x={-230} y={-240} width={460} height={240} rx={6} fill="#9c6a3e" stroke={INK_V2} strokeWidth={9} />
    {[-195, -150, -105, -60].map((ly, i) => (
      <line key={i} x1={-228} y1={ly} x2={228} y2={ly} stroke="#734b29" strokeWidth={5} />
    ))}
    {/* Pitched roof */}
    <polygon points="-275,-230 0,-395 275,-230" fill="#5e3a21" stroke={INK_V2} strokeWidth={10} strokeLinejoin="round" />
    {/* Door */}
    <rect x={-135} y={-168} width={104} height={168} rx={6} fill="#6b4322" stroke={INK_V2} strokeWidth={8} />
    <circle cx={-52} cy={-82} r={9} fill="#f2d46b" stroke={INK_V2} strokeWidth={4} />
    {/* Window */}
    <rect
      x={40}
      y={-172}
      width={126}
      height={102}
      rx={6}
      fill={nightGlow ? '#ffe885' : '#9ad0eb'}
      stroke={INK_V2}
      strokeWidth={8}
    />
    <line x1={103} y1={-172} x2={103} y2={-70} stroke={INK_V2} strokeWidth={6} />
    <line x1={40} y1={-121} x2={166} y2={-121} stroke={INK_V2} strokeWidth={6} />
    {/* Team Name Plaque above door */}
    {label && (
      <g transform="translate(0, -278)">
        <rect x={-110} y={-28} width={220} height={52} rx={8} fill={accent} stroke={INK_V2} strokeWidth={7} />
        <text x={0} y={10} textAnchor="middle" fontSize={30} fontWeight={900} fill="#ffffff" fontFamily="Arial, sans-serif">
          {label}
        </text>
      </g>
    )}
  </g>
);

/** Animated Team Flag (Rattlers Red or Eagles Blue) with Optional Roaring Flames & Rising Embers! */
export const TeamFlag: React.FC<{
  team: 'rattlers' | 'eagles';
  x: number;
  y: number;
  scale?: number;
  angle?: number;
  burning?: boolean;
}> = ({ team, x, y, scale = 1, angle = 0, burning = false }) => {
  const frame = useCurrentFrame();
  const wave = Math.sin(frame * 0.24) * 14;
  const col = team === 'rattlers' ? '#d13b2e' : '#2b61b0';
  const label = team === 'rattlers' ? 'RATTLERS' : 'EAGLES';

  return (
    <g transform={`translate(${x}, ${y}) rotate(${angle}) scale(${scale})`}>
      {/* Wooden flagpole */}
      <rect x={-8} y={-260} width={16} height={268} rx={6} fill="#8a5a32" stroke={INK_V2} strokeWidth={6} />
      <circle cx={0} cy={-266} r={14} fill="#f2cf56" stroke={INK_V2} strokeWidth={5} />

      {/* Waving flag cloth */}
      <path
        d={`M 8 -248 Q 92 ${-262 + wave} 188 ${-244 - wave * 0.6} L 188 ${-132 - wave * 0.6} Q 92 ${-148 + wave} 8 -136 Z`}
        fill={col}
        stroke={INK_V2}
        strokeWidth={7}
        strokeLinejoin="round"
      />
      <text x={96} y={-182 + wave * 0.35} textAnchor="middle" fontSize={26} fontWeight={900} fill="#ffe873" fontFamily="Arial, sans-serif">
        {label}
      </text>

      {/* ROARING ANIMATED CARTOON FIRE + RISING EMBERS! */}
      {burning && (
        <g transform="translate(115, -155)">
          {/* Warm fire glow halo */}
          <circle cx={0} cy={-30} r={115 + Math.sin(frame * 0.45) * 10} fill="rgba(255,140,30,0.28)" />
          {/* Rising dark smoke */}
          {[0, 1, 2].map((i) => {
            const t = ((frame * 0.04 + i * 0.33) % 1);
            return (
              <circle
                key={i}
                cx={-18 + Math.sin(t * 5 + i) * 26}
                cy={-90 - t * 180}
                r={26 + t * 38}
                fill="rgba(50,45,48,0.42)"
                opacity={1 - t}
              />
            );
          })}
          {/* Outer red-orange flames */}
          <path
            d={`M -68 20 C -78 -42 -36 -84 -10 ${-132 + Math.sin(frame * 0.5) * 16} C 8 -86 24 -106 42 ${-124 + Math.cos(frame * 0.55) * 16} C 74 -70 76 -22 64 20 Z`}
            fill="#ff5722"
            stroke={INK_V2}
            strokeWidth={7}
            strokeLinejoin="round"
          />
          {/* Mid golden-orange flame */}
          <path
            d={`M -44 20 C -48 -24 -18 -58 4 ${-96 + Math.cos(frame * 0.6) * 14} C 26 -54 46 -26 42 20 Z`}
            fill="#ffa726"
          />
          {/* Hot bright yellow core */}
          <path
            d={`M -22 20 C -22 -12 -6 -34 2 ${-58 + Math.sin(frame * 0.7) * 10} C 16 -32 22 -8 20 20 Z`}
            fill="#fff176"
          />
          {/* Glowing floating embers */}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const t = ((frame * 0.055 + i * 0.17) % 1);
            return (
              <circle
                key={i}
                cx={-55 + i * 24 + Math.sin(t * 7 + i) * 18}
                cy={-40 - t * 220}
                r={5 + (1 - t) * 5}
                fill="#ffe066"
                opacity={1 - t}
              />
            );
          })}
        </g>
      )}
    </g>
  );
};

/** Retro 1954 Yellow School Bus driving kids into / out of Robbers Cave! */
export const CampBus1954: React.FC<{ x: number; y: number; wheelDeg: number; scale?: number }> = ({
  x,
  y,
  wheelDeg,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const bounce = Math.sin(frame * 0.9) * 3.5;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx={0} cy={14} rx={360} ry={38} fill="rgba(22,18,14,0.26)" />
      <g transform={`translate(0, ${bounce})`}>
        {/* Main yellow retro bus body */}
        <path
          d="M -320 -46 L -320 -224 Q -320 -258 -286 -258 L 195 -258 Q 228 -258 238 -210 L 248 -148 L 320 -138 Q 340 -132 340 -106 L 340 -46 Z"
          fill="#f2b82e"
          stroke={INK_V2}
          strokeWidth={10}
          strokeLinejoin="round"
        />
        {/* Glossy white highlight strip on roof */}
        <line x1={-282} y1={-236} x2={182} y2={-236} stroke="rgba(255,255,255,0.52)" strokeWidth={12} strokeLinecap="round" />
        {/* Black vintage school bus stripe */}
        <rect x={-316} y={-114} width={562} height={26} fill="#26221e" />
        <text x={-40} y={-95} textAnchor="middle" fontSize={19} fontWeight={900} fill="#ffe066" fontFamily="Arial, sans-serif" letterSpacing="2">
          ROBBERS CAVE · 1954
        </text>
        {/* Windows with excited kids peeking out! */}
        {[-275, -185, -95, -5, 85].map((wx, i) => (
          <g key={i} transform={`translate(${wx}, -220)`}>
            <rect x={0} y={0} width={72} height={80} rx={8} fill="#bfe3f7" stroke={INK_V2} strokeWidth={7} />
            {/* Mini happy kid silhouette inside */}
            <circle cx={36} cy={52} r={22} fill="#fbdcc2" stroke={INK_V2} strokeWidth={5} />
            <path d="M 14 48 C 16 26 56 26 58 48 Z" fill={i % 2 === 0 ? '#4b3220' : '#f3cf56'} stroke={INK_V2} strokeWidth={4} />
            <path d="M 28 58 Q 36 66 44 58" fill="none" stroke={INK_V2} strokeWidth={4} strokeLinecap="round" />
          </g>
        ))}
        {/* Windshield & headlight */}
        <path d="M 176 -220 L 222 -220 L 236 -144 L 176 -144 Z" fill="#a8d8f0" stroke={INK_V2} strokeWidth={7} strokeLinejoin="round" />
        <circle cx={332} cy={-94} r={16} fill="#fff7b0" stroke={INK_V2} strokeWidth={6} />
        <rect x={-338} y={-62} width={34} height={22} rx={6} fill="#cfd8dc" stroke={INK_V2} strokeWidth={6} />
        <rect x={324} y={-62} width={34} height={22} rx={6} fill="#cfd8dc" stroke={INK_V2} strokeWidth={6} />
      </g>
      {/* Spinning bus wheels */}
      {[-195, 210].map((wx, i) => (
        <g key={i} transform={`translate(${wx}, -42)`}>
          <circle r={54} fill="#262426" stroke={INK_V2} strokeWidth={7} />
          <circle r={28} fill="#dfe4ea" stroke={INK_V2} strokeWidth={5} />
          <g transform={`rotate(${wheelDeg})`}>
            {[0, 72, 144, 216, 288].map((a) => (
              <line key={a} x1={0} y1={0} x2={Math.cos((a * Math.PI) / 180) * 26} y2={Math.sin((a * Math.PI) / 180) * 26} stroke="#5a5e66" strokeWidth={5} />
            ))}
          </g>
          <circle r={9} fill="#9ea7b3" />
        </g>
      ))}
    </g>
  );
};

/** 1954 Olive Provision Truck Stuck in Mud ("COMIDA") — pulls free in Climax! */
export const FoodTruckMud: React.FC<{
  x: number;
  y: number;
  tilt?: number;
  wheelDeg: number;
  mudSplash?: boolean;
  scale?: number;
}> = ({ x, y, tilt = 0, wheelDeg, mudSplash = false, scale = 1 }) => {
  const frame = useCurrentFrame();
  return (
    <g transform={`translate(${x}, ${y}) rotate(${tilt}) scale(${scale})`}>
      {/* Cargo box */}
      <rect x={-230} y={-235} width={295} height={185} rx={10} fill="#5e7d4b" stroke={INK_V2} strokeWidth={10} />
      <rect x={-216} y={-220} width={266} height={22} fill="rgba(255,255,255,0.22)" />
      <rect x={-196} y={-172} width={226} height={62} rx={8} fill="#f7eed6" stroke={INK_V2} strokeWidth={6} />
      <text x={-83} y={-129} textAnchor="middle" fontSize={36} fontWeight={900} fill="#3c522e" fontFamily="Arial, sans-serif">
        COMIDA
      </text>
      {/* Cab */}
      <path
        d="M 65 -210 L 145 -210 L 178 -140 L 232 -128 Q 246 -122 246 -98 L 246 -50 L 65 -50 Z"
        fill="#4d693c"
        stroke={INK_V2}
        strokeWidth={10}
        strokeLinejoin="round"
      />
      <path d="M 88 -192 L 138 -192 L 160 -138 L 88 -138 Z" fill="#b4def5" stroke={INK_V2} strokeWidth={7} strokeLinejoin="round" />
      <circle cx={238} cy={-94} r={15} fill="#fff7b0" stroke={INK_V2} strokeWidth={6} />
      {/* Tow hook on front bumper */}
      <circle cx={256} cy={-56} r={12} fill="#cfd8dc" stroke={INK_V2} strokeWidth={6} />

      {/* Spinning wheels + mud splatter */}
      {[-135, 165].map((wx, i) => (
        <g key={i} transform={`translate(${wx}, -44)`}>
          <circle r={54} fill="#262426" stroke={INK_V2} strokeWidth={7} />
          <circle r={26} fill="#c8d0d8" stroke={INK_V2} strokeWidth={5} />
          <g transform={`rotate(${wheelDeg})`}>
            {[0, 90, 180, 270].map((a) => (
              <line key={a} x1={0} y1={0} x2={Math.cos((a * Math.PI) / 180) * 24} y2={Math.sin((a * Math.PI) / 180) * 24} stroke="#5a5e66" strokeWidth={6} />
            ))}
          </g>
        </g>
      ))}

      {/* Splashing mud blobs when stuck! */}
      {mudSplash && (
        <g>
          {[0, 1, 2, 3, 4].map((i) => {
            const t = ((frame * 0.14 + i * 0.2) % 1);
            const mx = -180 - t * 140;
            const my = -30 - Math.sin(t * Math.PI) * 95 + (i % 2) * 18;
            return <circle key={i} cx={mx} cy={my} r={10 + (1 - t) * 10} fill="#6e4726" stroke={INK_V2} strokeWidth={4} opacity={1 - t} />;
          })}
        </g>
      )}
    </g>
  );
};
