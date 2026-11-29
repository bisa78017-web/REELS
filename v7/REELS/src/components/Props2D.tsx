import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK } from './Characters';

/** Brown Leather Briefcase (Open with crimson lining, gold bill stacks & optional Pablo Polaroid, or Closed!) */
export const Briefcase: React.FC<{
  x: number;
  y: number;
  scale?: number;
  open?: number; // 0 = closed, 1 = fully open
  doubleStacks?: boolean;
  pabloPhoto?: boolean;
  overflowBills?: boolean;
}> = ({ x, y, scale = 1, open = 1, doubleStacks = false, pabloPhoto = false, overflowBills = false }) => {
  const frame = useCurrentFrame();
  const lidH = 112 * open;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Open crimson inner lid */}
      {open > 0.05 && (
        <g>
          <rect
            x={-98}
            y={-76 - lidH}
            width={196}
            height={lidH}
            rx={10}
            fill="#cc362b"
            stroke={INK}
            strokeWidth={8}
          />
          {/* Subtle lid inner gloss */}
          <path d={`M -90 ${-74 - lidH} L 88 ${-74 - lidH} L 88 ${-74 - lidH * 0.45} L -90 ${-74 - lidH * 0.65} Z`} fill="rgba(255,150,120,0.22)" />
          {/* Twinkling sparkles inside red lid */}
          <g fill="#fff2a6" opacity={0.85}>
            <path d={`M -58 ${-110 - lidH * 0.35} l 4 -10 l 4 10 l 10 4 l -10 4 l -4 10 l -4 -10 l -10 -4 z`} />
            <path d={`M 10 ${-132 - lidH * 0.25} l 3 -7 l 3 7 l 7 3 l -7 3 l -3 7 l -3 -7 l -7 -3 z`} />
          </g>
          {/* Polaroid photo of PABLO taped inside the right briefcase lid! */}
          {pabloPhoto && open > 0.6 && (
            <g transform={`translate(44, ${-72 - lidH * 0.56}) rotate(5)`}>
              <rect x={-26} y={-32} width={52} height={64} rx={3} fill="#ffffff" stroke={INK} strokeWidth={4} />
              <rect x={-20} y={-26} width={40} height={38} fill="#cce8ff" stroke={INK} strokeWidth={2.5} />
              {/* Mini Pablo inside photo */}
              <circle cx={0} cy={-12} r={9} fill="#ffffff" stroke={INK} strokeWidth={2.5} />
              <path d="M -9 -15 C -8 -24 8 -24 9 -15 Z" fill="#f5ce47" stroke={INK} strokeWidth={2} />
              <rect x={-7} y={-2} width={14} height={14} rx={5} fill="#2e4f8f" stroke={INK} strokeWidth={2} />
              <text x={0} y={24} textAnchor="middle" fontSize={10} fontWeight={900} fontFamily="Arial, sans-serif" fill={INK}>
                PABLO
              </text>
            </g>
          )}
        </g>
      )}

      {/* Money stacks sitting inside the open case */}
      {open > 0.1 && (
        <g>
          {[-68, -22, 24, 68].map((bx, i) => (
            <g key={i} transform={`translate(${bx}, -78)`}>
              {/* Bottom layer */}
              <rect x={-21} y={-20} width={42} height={22} rx={3} fill="#f2c94c" stroke={INK} strokeWidth={4} />
              <rect x={-6} y={-20} width={12} height={22} fill="#e67e22" />
              {/* Second layer if double! */}
              {doubleStacks && (
                <>
                  <rect x={-21} y={-40} width={42} height={22} rx={3} fill="#f7d665" stroke={INK} strokeWidth={4} />
                  <rect x={-6} y={-40} width={12} height={22} fill="#d35400" />
                </>
              )}
            </g>
          ))}
          {overflowBills && (
            <g>
              {[-40, 12, 54].map((bx, i) => (
                <g key={i} transform={`translate(${bx}, ${-108 - (i % 2) * 14}) rotate(${(i - 1) * 16 + Math.sin(frame * 0.12 + i) * 4})`}>
                  <rect x={-24} y={-12} width={48} height={24} rx={3} fill="#f4cf58" stroke={INK} strokeWidth={4} />
                  <circle cx={0} cy={0} r={5} fill="#d49b24" />
                </g>
              ))}
            </g>
          )}
        </g>
      )}

      {/* Lower brown leather case body */}
      <rect x={-100} y={-78} width={200} height={82} rx={10} fill="#8a5229" stroke={INK} strokeWidth={8} />
      <rect x={-96} y={-74} width={192} height={18} rx={4} fill="#a66738" />
      {/* Gold latches & handle */}
      <rect x={-66} y={-82} width={20} height={16} rx={3} fill="#f2c94c" stroke={INK} strokeWidth={4} />
      <rect x={46} y={-82} width={20} height={16} rx={3} fill="#f2c94c" stroke={INK} strokeWidth={4} />
      <path d="M -22 -78 C -22 -96 22 -96 22 -78" fill="none" stroke="#5e3418" strokeWidth={8} strokeLinecap="round" />
    </g>
  );
};

/** Animated Flying Golden Euro Bills Burst! */
export const FlyingBills: React.FC<{ x: number; y: number; progress: number; count?: number }> = ({
  x,
  y,
  progress,
  count = 14,
}) => {
  if (progress <= 0 || progress >= 1) return null;
  return (
    <g transform={`translate(${x}, ${y})`}>
      {Array.from({ length: count }).map((_, i) => {
        const angle = -Math.PI * 0.85 + (i / (count - 1)) * Math.PI * 0.72;
        const speed = 150 + (i % 4) * 55;
        const bx = Math.cos(angle) * speed * progress;
        const by = Math.sin(angle) * speed * progress + 120 * progress * progress;
        const rot = (i * 47 + progress * 240) * (i % 2 === 0 ? 1 : -1);
        const alpha = progress < 0.75 ? 1 : (1 - progress) / 0.25;
        return (
          <g key={i} transform={`translate(${bx}, ${by}) rotate(${rot})`} opacity={alpha}>
            <rect x={-26} y={-13} width={52} height={26} rx={3} fill="#f7d358" stroke={INK} strokeWidth={4} />
            <rect x={-8} y={-13} width={16} height={26} fill="#e09a2b" />
          </g>
        );
      })}
    </g>
  );
};

/** Steaming White Cafe Cup & Saucer */
export const CoffeeCup: React.FC<{ x: number; y: number; scale?: number; seed?: number }> = ({
  x,
  y,
  scale = 1,
  seed = 0,
}) => {
  const frame = useCurrentFrame();
  const s1 = ((frame * 0.8 + seed * 19) % 40) / 40;
  const s2 = ((frame * 0.8 + seed * 19 + 20) % 40) / 40;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Steam curls */}
      <path
        d={`M -8 ${-36 - s1 * 34} Q -18 ${-52 - s1 * 34} -4 ${-68 - s1 * 34}`}
        fill="none"
        stroke="rgba(255,255,255,0.72)"
        strokeWidth={5}
        strokeLinecap="round"
        opacity={Math.sin(s1 * Math.PI)}
      />
      <path
        d={`M 10 ${-36 - s2 * 34} Q 20 ${-52 - s2 * 34} 6 ${-68 - s2 * 34}`}
        fill="none"
        stroke="rgba(255,255,255,0.65)"
        strokeWidth={5}
        strokeLinecap="round"
        opacity={Math.sin(s2 * Math.PI)}
      />
      {/* Saucer */}
      <ellipse cx={0} cy={0} rx={34} ry={8} fill="#e8e4dc" stroke={INK} strokeWidth={5} />
      {/* Handle */}
      <path d="M 22 -26 C 36 -26 36 -8 20 -8" fill="none" stroke={INK} strokeWidth={6} />
      {/* Cup body */}
      <path d="M -24 -32 L 24 -32 L 18 -4 Q 0 2 -18 -4 Z" fill="#ffffff" stroke={INK} strokeWidth={5.5} strokeLinejoin="round" />
      {/* Coffee surface */}
      <ellipse cx={0} cy={-30} rx={21} ry={5} fill="#5c3620" stroke={INK} strokeWidth={3} />
    </g>
  );
};

/** Framed Wall Photo of Marcos & Pablo Hugging */
export const FriendshipPhoto: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <rect x={-72} y={-88} width={144} height={176} rx={6} fill="#b57d46" stroke={INK} strokeWidth={8} />
    <rect x={-56} y={-72} width={112} height={144} fill="#f4e6c8" stroke={INK} strokeWidth={5} />
    {/* Mini Marcos left */}
    <circle cx={-20} cy={-26} r={22} fill="#fff" stroke={INK} strokeWidth={5} />
    <path d="M -42 -32 C -40 -52 0 -52 2 -32 Z" fill="#573d29" stroke={INK} strokeWidth={4} />
    <path d="M -28 -18 Q -20 -10 -12 -18" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    <rect x={-34} y={0} width={28} height={46} rx={12} fill="#f2bc38" stroke={INK} strokeWidth={5} />
    {/* Mini Pablo right */}
    <circle cx={22} cy={-22} r={22} fill="#fff" stroke={INK} strokeWidth={5} />
    <path d="M 0 -28 C 2 -48 42 -48 44 -28 Z" fill="#f5ce47" stroke={INK} strokeWidth={4} />
    <path d="M 14 -14 Q 22 -6 30 -14" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
    <rect x={8} y={4} width={28} height={46} rx={12} fill="#2e4f8f" stroke={INK} strokeWidth={5} />
  </g>
);

/** Red Motorcycle (Pablo at 18!) */
export const RedMoto: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Wheels */}
    <circle cx={-96} cy={-44} r={44} fill="#2b2d34" stroke={INK} strokeWidth={9} />
    <circle cx={-96} cy={-44} r={20} fill="#cfd6e0" stroke={INK} strokeWidth={5} />
    <circle cx={104} cy={-44} r={44} fill="#2b2d34" stroke={INK} strokeWidth={9} />
    <circle cx={104} cy={-44} r={20} fill="#cfd6e0" stroke={INK} strokeWidth={5} />
    {/* Exhaust pipe */}
    <rect x={-146} y={-56} width={76} height={18} rx={9} fill="#aeb7c4" stroke={INK} strokeWidth={6} />
    {/* Sleek red body */}
    <path
      d="M -110 -52 L -66 -124 L 46 -124 L 106 -52 L 54 -38 L -66 -38 Z"
      fill="#d93829"
      stroke={INK}
      strokeWidth={9}
      strokeLinejoin="round"
    />
    {/* Seat */}
    <rect x={-52} y={-136} width={74} height={20} rx={10} fill="#262830" stroke={INK} strokeWidth={6} />
    {/* Handlebars & headlight */}
    <path d="M 56 -124 L 84 -168 L 108 -164" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
    <circle cx={98} cy={-124} r={14} fill="#fff3a8" stroke={INK} strokeWidth={6} />
  </g>
);

/** Blue Bicycle (Marcos at 18!) */
export const BlueBike: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <circle cx={-84} cy={-44} r={42} fill="none" stroke={INK} strokeWidth={11} />
    <circle cx={-84} cy={-44} r={34} fill="none" stroke="#cfd8e3" strokeWidth={4} />
    <circle cx={84} cy={-44} r={42} fill="none" stroke={INK} strokeWidth={11} />
    <circle cx={84} cy={-44} r={34} fill="none" stroke="#cfd8e3" strokeWidth={4} />
    {/* Frame */}
    <path d="M -84 -44 L -12 -44 L 44 -116 L -44 -116 Z" fill="none" stroke="#3674b5" strokeWidth={10} strokeLinejoin="round" />
    <line x1={84} y1={-44} x2={44} y2={-138} stroke="#3674b5" strokeWidth={10} strokeLinecap="round" />
    <line x1={32} y1={-138} x2={68} y2={-138} stroke={INK} strokeWidth={10} strokeLinecap="round" />
    {/* Saddle */}
    <rect x={-62} y={-126} width={38} height={14} rx={7} fill="#262830" stroke={INK} strokeWidth={5} />
  </g>
);

/** Red Birthday Car with Giant Golden Ribbon Bow */
export const BirthdayCar: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Body */}
    <path
      d="M -165 -36 L -150 -98 L -76 -104 L -32 -148 L 80 -148 L 130 -98 L 172 -88 L 172 -36 Z"
      fill="#d93829"
      stroke={INK}
      strokeWidth={9}
      strokeLinejoin="round"
    />
    {/* Windows */}
    <path d="M -62 -102 L -26 -138 L 72 -138 L 114 -102 Z" fill="#b8e4fa" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {/* Giant golden gift ribbon & bow */}
    <rect x={-16} y={-104} width={28} height={68} fill="#f7cf48" stroke={INK} strokeWidth={5} />
    <ellipse cx={-32} cy={-122} rx={30} ry={16} transform="rotate(-20 -32 -122)" fill="#f7cf48" stroke={INK} strokeWidth={6} />
    <ellipse cx={26} cy={-122} rx={30} ry={16} transform="rotate(20 26 -122)" fill="#f7cf48" stroke={INK} strokeWidth={6} />
    <circle cx={-2} cy={-114} r={14} fill="#e6a817" stroke={INK} strokeWidth={6} />
    {/* Wheels */}
    <circle cx={-96} cy={-34} r={34} fill="#262830" stroke={INK} strokeWidth={8} />
    <circle cx={-96} cy={-34} r={14} fill="#dfe6ee" />
    <circle cx={102} cy={-34} r={34} fill="#262830" stroke={INK} strokeWidth={8} />
    <circle cx={102} cy={-34} r={14} fill="#dfe6ee" />
  </g>
);
