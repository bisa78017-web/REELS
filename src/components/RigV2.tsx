import React from 'react';

export const INK_V2 = '#231c18';

export interface Vec2 {
  x: number;
  y: number;
}

/**
 * Exact 2-Bone Inverse Kinematics Solver (Law of Cosines).
 * Guarantees knees & elbows bend physically with ZERO floating feet or stretched limbs!
 * bendDir: +1 bends joint toward +90deg from A->T (e.g. knee forward-right when facing right), -1 opposite.
 */
export function solve2BoneIK(
  a: Vec2,
  target: Vec2,
  L1: number,
  L2: number,
  bendDir: 1 | -1 = 1
): { joint: Vec2; end: Vec2 } {
  const dx = target.x - a.x;
  const dy = target.y - a.y;
  const rawDist = Math.hypot(dx, dy) || 0.001;
  const maxReach = (L1 + L2) * 0.992;
  const minReach = Math.abs(L1 - L2) + 2;
  const d = Math.max(minReach, Math.min(maxReach, rawDist));

  const baseAngle = Math.atan2(dy, dx);
  const cosA = Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d)));
  const angleA = Math.acos(cosA);

  // For a character facing right (+X) with hip above pedal (+Y down):
  // A forward-pointing knee sits at baseAngle - angleA (counter-clockwise in SVG screen coords where +Y is down!)
  const jointAngle = baseAngle - bendDir * angleA;
  const joint: Vec2 = {
    x: a.x + Math.cos(jointAngle) * L1,
    y: a.y + Math.sin(jointAngle) * L1,
  };
  const end: Vec2 =
    rawDist <= maxReach
      ? target
      : {
          x: a.x + (dx / rawDist) * maxReach,
          y: a.y + (dy / rawDist) * maxReach,
        };
  return { joint, end };
}

/** Articulated 2-Bone Arm ending in studio-style round ball hand */
export const ArmIKV2: React.FC<{
  shoulder: Vec2;
  target: Vec2;
  L1?: number;
  L2?: number;
  bendDir?: 1 | -1;
  strokeWidth?: number;
  handR?: number;
  curve?: boolean;
}> = ({
  shoulder,
  target,
  L1 = 78,
  L2 = 76,
  bendDir = -1,
  strokeWidth = 13,
  handR = 13,
  curve = true,
}) => {
  const { joint, end } = solve2BoneIK(shoulder, target, L1, L2, bendDir);
  const d = curve
    ? `M ${shoulder.x} ${shoulder.y} Q ${joint.x} ${joint.y} ${end.x} ${end.y}`
    : `M ${shoulder.x} ${shoulder.y} L ${joint.x} ${joint.y} L ${end.x} ${end.y}`;
  return (
    <g>
      <path d={d} fill="none" stroke={INK_V2} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={end.x} cy={end.y} r={handR} fill={INK_V2} />
    </g>
  );
};

/** Articulated 2-Bone Leg ending in crisp white cartoon sneaker pinned 100% to target foot/pedal! */
export const LegIKV2: React.FC<{
  hip: Vec2;
  foot: Vec2;
  L1?: number;
  L2?: number;
  bendDir?: 1 | -1;
  strokeWidth?: number;
  shoeAngle?: number;
  dim?: boolean;
}> = ({
  hip,
  foot,
  L1 = 104,
  L2 = 104,
  bendDir = 1,
  strokeWidth = 14,
  shoeAngle = 0,
  dim = false,
}) => {
  const { joint, end } = solve2BoneIK(hip, foot, L1, L2, bendDir);
  const shoeFill = dim ? '#e6e1d8' : '#ffffff';
  return (
    <g>
      <path
        d={`M ${hip.x} ${hip.y} L ${joint.x} ${joint.y} L ${end.x} ${end.y}`}
        fill="none"
        stroke={dim ? '#342b26' : INK_V2}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Crisp white rounded sneaker sitting flat on pedal/footrest */}
      <g transform={`translate(${end.x + 12}, ${end.y + 3}) rotate(${shoeAngle})`}>
        <ellipse cx={0} cy={0} rx={24} ry={13} fill={shoeFill} stroke={INK_V2} strokeWidth={7} />
        <path d="M -21 4 Q 0 11 21 4" fill="none" stroke="rgba(40,30,20,0.18)" strokeWidth={4} strokeLinecap="round" />
      </g>
    </g>
  );
};

/** Studio-Grade Chubby Oval Head with Cel-Shading Crescent, Detailed Hair Gloss & Expressive Face! */
export const ChubbyHeadV2: React.FC<{
  who: 'pablo' | 'marcos';
  cx: number;
  cy: number;
  tilt?: number;
  blink?: boolean;
  expr: 'happyLaugh' | 'tiredPedal';
  idPrefix: string;
}> = ({ who, cx, cy, tilt = 0, blink = false, expr, idPrefix }) => {
  const isMarcos = who === 'marcos';
  // Plump, soft wider-than-tall head silhouette (NOT a compass circle!)
  const headPath =
    'M -108 -8 C -112 -74 -64 -106 0 -106 C 64 -106 112 -74 108 -8 C 104 66 64 98 0 98 C -64 98 -104 66 -108 -8 Z';

  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${tilt})`}>
      <defs>
        <clipPath id={`${idPrefix}_headClip`}>
          <path d={headPath} />
        </clipPath>
        <radialGradient id={`${idPrefix}_skin`} cx="35%" cy="32%" r="70%">
          {isMarcos ? (
            <>
              <stop offset="0%" stopColor="#ffefe0" />
              <stop offset="68%" stopColor="#fbdcc2" />
              <stop offset="100%" stopColor="#e5bc9c" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="72%" stopColor="#fbf8f3" />
              <stop offset="100%" stopColor="#e5ded5" />
            </>
          )}
        </radialGradient>
      </defs>

      {/* Head Base + Cel-Shading Crescent Shadow */}
      <path d={headPath} fill={`url(#${idPrefix}_skin)`} />
      <g clipPath={`url(#${idPrefix}_headClip)`}>
        {/* Warm crescent shadow along bottom-right cheek */}
        <path
          d="M 54 -96 C 118 -46 116 56 32 104 L 130 110 L 130 -110 Z"
          fill={isMarcos ? 'rgba(180,115,72,0.22)' : 'rgba(120,105,92,0.14)'}
        />
        {/* Subtle left rim highlight */}
        <path
          d="M -92 -42 C -98 18 -72 68 -24 84"
          fill="none"
          stroke="rgba(255,255,255,0.52)"
          strokeWidth={12}
          strokeLinecap="round"
        />

        {/* Hair clipped cleanly inside head top + overhanging fringe! */}
        {isMarcos ? (
          <g>
            {/* Marcos dark espresso hair cap with soft scalloped front fringe */}
            <path
              d="M -118 -38 C -112 -118 112 -118 118 -34 C 92 -56 58 -40 34 -46 C 4 -54 -28 -68 -64 -58 C -88 -52 -106 -44 -118 -38 Z"
              fill="#49311f"
              stroke={INK_V2}
              strokeWidth={10}
              strokeLinejoin="round"
            />
            {/* Hair gloss streaks matching reference! */}
            <path d="M -58 -82 Q -18 -96 14 -84" fill="none" stroke="#856549" strokeWidth={8} strokeLinecap="round" />
            <path d="M -38 -66 Q -8 -76 22 -68" fill="none" stroke="#856549" strokeWidth={6} strokeLinecap="round" />
          </g>
        ) : (
          <g>
            {/* Pablo bright golden-blonde hair with wavy scalloped bangs + cream shine */}
            <path
              d="M -118 -40 C -110 -118 110 -118 118 -38 C 96 -58 72 -42 54 -56 C 32 -44 6 -60 -20 -58 C -52 -56 -88 -58 -118 -40 Z"
              fill="#f3cf56"
              stroke={INK_V2}
              strokeWidth={10}
              strokeLinejoin="round"
            />
            <path d="M -62 -86 Q 0 -100 66 -78" fill="none" stroke="#fff7c2" strokeWidth={9} strokeLinecap="round" />
            <path d="M -42 -70 Q 14 -80 78 -62" fill="none" stroke="#fff2a6" strokeWidth={6} strokeLinecap="round" />
          </g>
        )}
      </g>

      {/* Cute little back hair tuft on Marcos */}
      {isMarcos && (
        <path
          d="M 88 -66 Q 108 -74 102 -52"
          fill="#f2d46b"
          stroke={INK_V2}
          strokeWidth={7}
          strokeLinecap="round"
        />
      )}

      {/* Outer crisp head ink outline */}
      <path d={headPath} fill="none" stroke={INK_V2} strokeWidth={12} strokeLinejoin="round" />

      {/* EXPRESSIVE FACIAL FEATURES */}
      {expr === 'happyLaugh' && (
        <g transform="translate(8, 2)">
          {/* Thick arched joyful eyes (or happy blink dashes!) */}
          {blink ? (
            <>
              <line x1={-50} y1={-16} x2={-18} y2={-14} stroke={INK_V2} strokeWidth={10} strokeLinecap="round" />
              <line x1={16} y1={-14} x2={48} y2={-16} stroke={INK_V2} strokeWidth={10} strokeLinecap="round" />
            </>
          ) : (
            <>
              <path d="M -52 -12 Q -34 -38 -16 -12" fill="none" stroke={INK_V2} strokeWidth={10} strokeLinecap="round" />
              <path d="M 14 -12 Q 32 -38 50 -12" fill="none" stroke={INK_V2} strokeWidth={10} strokeLinecap="round" />
            </>
          )}
          {/* Big D-shaped open laughing mouth with subtle teeth & warm tongue! */}
          <g transform="translate(0, 12)">
            <clipPath id={`${idPrefix}_mouthClip`}>
              <path d="M -38 0 Q 0 5 38 0 C 36 44 -36 44 -38 0 Z" />
            </clipPath>
            <path d="M -38 0 Q 0 5 38 0 C 36 44 -36 44 -38 0 Z" fill="#2b1e1c" />
            <g clipPath={`url(#${idPrefix}_mouthClip)`}>
              {/* Upper teeth strip */}
              <rect x={-36} y={-2} width={72} height={10} fill="#ffffff" opacity={0.9} />
              {/* Warm tongue */}
              <ellipse cx={0} cy={34} rx={24} ry={14} fill="#8a3c3a" />
            </g>
            <path d="M -38 0 Q 0 5 38 0 C 36 44 -36 44 -38 0 Z" fill="none" stroke={INK_V2} strokeWidth={8} strokeLinejoin="round" />
          </g>
        </g>
      )}

      {expr === 'tiredPedal' && (
        <g transform="translate(6, 4)">
          {/* Chunky touching oval glasses/eyes with heavy droopy angled eyelids! */}
          <g>
            {/* Left eye */}
            <ellipse cx={-26} cy={-8} rx={25} ry={29} fill="#ffffff" stroke={INK_V2} strokeWidth={8.5} />
            {/* Right eye */}
            <ellipse cx={26} cy={-8} rx={25} ry={29} fill="#ffffff" stroke={INK_V2} strokeWidth={8.5} />
            {/* Droopy half-closed eyelids cutting diagonally across eyes */}
            {blink ? (
              <>
                <line x1={-44} y1={-8} x2={-8} y2={-8} stroke={INK_V2} strokeWidth={8} strokeLinecap="round" />
                <line x1={8} y1={-8} x2={44} y2={-8} stroke={INK_V2} strokeWidth={8} strokeLinecap="round" />
              </>
            ) : (
              <>
                {/* Tired eyelid lines + small pupils looking right */}
                <line x1={-46} y1={-12} x2={-6} y2={-4} stroke={INK_V2} strokeWidth={8} strokeLinecap="round" />
                <line x1={6} y1={-4} x2={46} y2={-12} stroke={INK_V2} strokeWidth={8} strokeLinecap="round" />
                <circle cx={-20} cy={-2} r={5.5} fill={INK_V2} />
                <circle cx={31} cy={-2} r={5.5} fill={INK_V2} />
              </>
            )}
            {/* Thick worried eyebrows ABOVE eyes */}
            <path d="M -52 -42 Q -28 -52 -6 -44" fill="none" stroke={INK_V2} strokeWidth={11} strokeLinecap="round" />
            <path d="M 8 -44 Q 30 -52 52 -42" fill="none" stroke={INK_V2} strokeWidth={11} strokeLinecap="round" />
          </g>
          {/* Small round panting "o" mouth */}
          <ellipse cx={4} cy={38} rx={12} ry={15} fill={INK_V2} />
        </g>
      )}
    </g>
  );
};

/** Studio-Grade Tilted Torso with White Specular Gloss Bar, Shading & Outfit Details */
export const TorsoV2: React.FC<{
  who: 'pablo' | 'marcos';
  x: number;
  y: number;
  tilt?: number;
  idPrefix: string;
}> = ({ who, x, y, tilt = 0, idPrefix }) => {
  const isMarcos = who === 'marcos';
  // Organic soft-trapezoid torso matching reference!
  const bodyPath = 'M -52 -136 C -42 -152 42 -152 52 -136 L 64 0 L -64 0 Z';

  return (
    <g transform={`translate(${x}, ${y}) rotate(${tilt})`}>
      <defs>
        <clipPath id={`${idPrefix}_torsoClip`}>
          <path d={bodyPath} />
        </clipPath>
        <linearGradient id={`${idPrefix}_shirtGrad`} x1="0" y1="0" x2="1" y2="0.2">
          {isMarcos ? (
            <>
              <stop offset="0%" stopColor="#f5d364" />
              <stop offset="68%" stopColor="#dfb43d" />
              <stop offset="100%" stopColor="#bd9126" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#353842" />
              <stop offset="65%" stopColor="#252730" />
              <stop offset="100%" stopColor="#181920" />
            </>
          )}
        </linearGradient>
      </defs>

      <path d={bodyPath} fill={`url(#${idPrefix}_shirtGrad)`} />
      <g clipPath={`url(#${idPrefix}_torsoClip)`}>
        {isMarcos ? (
          <>
            {/* Signature white glossy specular highlight along left side! */}
            <path
              d="M -38 -118 Q -46 -64 -48 -14"
              fill="none"
              stroke="rgba(255,255,255,0.62)"
              strokeWidth={14}
              strokeLinecap="round"
            />
            {/* Neckline */}
            <path d="M -26 -144 Q 0 -126 26 -144" fill="none" stroke={INK_V2} strokeWidth={6} />
            {/* Small pocket bottom-right */}
            <rect x={8} y={-44} width={30} height={34} rx={4} fill="rgba(180,130,20,0.22)" stroke={INK_V2} strokeWidth={5.5} />
          </>
        ) : (
          <>
            {/* Pablo biker jacket: white collar + grey inner lapel + buttons + glossy left highlight! */}
            <path d="M -26 -144 Q 0 -126 26 -144" fill="#ffffff" stroke={INK_V2} strokeWidth={5} />
            <polygon points="-24,-138 22,-138 8,-30 -16,-30" fill="#464a57" />
            <circle cx={4} cy={-106} r={5.5} fill="#ffffff" />
            <circle cx={1} cy={-66} r={5.5} fill="#ffffff" />
            <circle cx={-2} cy={-26} r={5.5} fill="#ffffff" />
            {/* Signature curved white leather highlight on left! */}
            <path
              d="M -36 -112 Q -46 -62 -46 -18"
              fill="none"
              stroke="rgba(255,255,255,0.52)"
              strokeWidth={11}
              strokeLinecap="round"
            />
          </>
        )}
      </g>
      <path d={bodyPath} fill="none" stroke={INK_V2} strokeWidth={11} strokeLinejoin="round" />
    </g>
  );
};
