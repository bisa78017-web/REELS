import React from 'react';
import { INK_V3 } from './MaterialTextures';

/**
 * SHADO CLIPS — EnvironmentPropsV3 (1995–1999 Historical Period Assets Library)
 * Reusable, rich multi-layered props: CRT TV, Beige 90s PC, Green Banker's Lamp,
 * Analog Clock, Bookshelves, Organic Autumn Trees (ZERO triangles!), 90s Police Car & Sedan!
 */

/** Lush Organic Multi-Cloud Tree (ZERO geometric triangles — rich overlapping Bézier foliage + sunlit crown!) */
export const OrganicTreeV3: React.FC<{
  x: number;
  y: number;
  scale?: number;
  season?: 'green' | 'autumn';
}> = ({ x, y, scale = 1, season = 'green' }) => {
  const cols =
    season === 'autumn'
      ? ['#c94b28', '#e67e22', '#f2b830']
      : ['#2b663e', '#3e8a4e', '#64b054'];

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx={0} cy={8} rx={96} ry={22} fill="rgba(20,16,12,0.22)" />
      {/* Tapered organic trunk with branch forks */}
      <path
        d="M -22 4 C -18 -64 -16 -120 -26 -170 L 26 -170 C 16 -120 18 -64 22 4 Z"
        fill="#6e472b"
        stroke={INK_V3}
        strokeWidth={8}
        strokeLinejoin="round"
      />
      <path d="M -8 -110 L -52 -165 M 8 -125 L 48 -175" stroke="#6e472b" strokeWidth={16} strokeLinecap="round" />
      {/* Overlapping multi-tone organic foliage puffs */}
      <circle cx={-68} cy={-200} r={66} fill={cols[0]} stroke={INK_V3} strokeWidth={8} />
      <circle cx={68} cy={-196} r={64} fill={cols[0]} stroke={INK_V3} strokeWidth={8} />
      <circle cx={0} cy={-268} r={78} fill={cols[1]} stroke={INK_V3} strokeWidth={8} />
      <circle cx={-42} cy={-236} r={58} fill={cols[1]} />
      <circle cx={46} cy={-230} r={56} fill={cols[1]} />
      {/* Sunlit crown highlight puff */}
      <circle cx={-20} cy={-282} r={42} fill={cols[2]} opacity={0.85} />
    </g>
  );
};

/** 1995 Analog Wall Clock with live ticking hands */
export const WallClock90s: React.FC<{ x: number; y: number; scale?: number; hourAngle?: number; minAngle?: number }> = ({
  x,
  y,
  scale = 1,
  hourAngle = 60,
  minAngle = 140,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <circle r={48} fill="#5c3d28" stroke={INK_V3} strokeWidth={7} />
    <circle r={39} fill="#fdfaf0" stroke={INK_V3} strokeWidth={4} />
    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => {
      const r = (a * Math.PI) / 180;
      return (
        <line
          key={a}
          x1={Math.cos(r) * 29}
          y1={Math.sin(r) * 29}
          x2={Math.cos(r) * 35}
          y2={Math.sin(r) * 35}
          stroke={INK_V3}
          strokeWidth={a % 90 === 0 ? 4.5 : 2.5}
        />
      );
    })}
    <line x1={0} y1={0} x2={Math.cos((hourAngle * Math.PI) / 180) * 19} y2={Math.sin((hourAngle * Math.PI) / 180) * 19} stroke={INK_V3} strokeWidth={5.5} strokeLinecap="round" />
    <line x1={0} y1={0} x2={Math.cos((minAngle * Math.PI) / 180) * 27} y2={Math.sin((minAngle * Math.PI) / 180) * 27} stroke={INK_V3} strokeWidth={4} strokeLinecap="round" />
    <circle r={4.5} fill="#c9342b" />
  </g>
);

/** Classic Green Glass Banker's Desk Lamp (1995 Bank & Cornell Office) */
export const BankersLamp90s: React.FC<{ x: number; y: number; scale?: number; glow?: boolean }> = ({
  x,
  y,
  scale = 1,
  glow = true,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {glow && <ellipse cx={0} cy={-24} rx={120} ry={66} fill="rgba(255,232,140,0.34)" />}
    {/* Brass base & stem */}
    <ellipse cx={0} cy={0} rx={34} ry={10} fill="#d4a644" stroke={INK_V3} strokeWidth={5} />
    <rect x={-6} y={-78} width={12} height={76} fill="#d4a644" stroke={INK_V3} strokeWidth={5} />
    {/* Emerald green arched shade */}
    <path d="M -52 -66 C -48 -104 48 -104 52 -66 Z" fill="#2e8555" stroke={INK_V3} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -32 -84 Q 0 -94 30 -84" fill="none" stroke="rgba(190,255,210,0.6)" strokeWidth={6} strokeLinecap="round" />
  </g>
);

/** Chunky 1995 Beige CRT Desktop Computer Monitor + Keyboard (Cornell Office) */
export const ComputerCRT90s: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Base desktop tower unit */}
    <rect x={-94} y={-34} width={188} height={36} rx={5} fill="#d9d2c0" stroke={INK_V3} strokeWidth={6} />
    <rect x={28} y={-22} width={44} height={8} rx={2} fill="#5c5952" />
    <circle cx={-74} cy={-16} r={5} fill="#4caf50" />
    {/* Bulky CRT monitor case */}
    <rect x={-82} y={-158} width={164} height={124} rx={14} fill="#e6dfd0" stroke={INK_V3} strokeWidth={7} />
    {/* Curved CRT glass screen */}
    <rect x={-64} y={-140} width={128} height={88} rx={10} fill="#25415c" stroke={INK_V3} strokeWidth={5} />
    {/* Retro green/cyan text lines */}
    <line x1={-48} y1={-118} x2={34} y2={-118} stroke="#88e0a8" strokeWidth={5} strokeLinecap="round" />
    <line x1={-48} y1={-100} x2={46} y2={-100} stroke="#88e0a8" strokeWidth={5} strokeLinecap="round" />
    <line x1={-48} y1={-82} x2={16} y2={-82} stroke="#ffe066" strokeWidth={5} strokeLinecap="round" />
    <path d="M -54 -132 L -20 -132 L -54 -96 Z" fill="rgba(255,255,255,0.16)" />
  </g>
);

/** Full-Height Academic Mahogany Bookshelf packed with colorful books & folders */
export const BookshelfV3: React.FC<{ x: number; y: number; w?: number; h?: number }> = ({
  x,
  y,
  w = 340,
  h = 620,
}) => {
  const bookColors = ['#a83232', '#2c5282', '#356b48', '#c48b2b', '#5e406e', '#8c4a2b', '#3a6b73'];
  const rows = 4;
  const rowH = (h - 40) / rows;

  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x={0} y={0} width={w} height={h} rx={8} fill="#5e3a20" stroke={INK_V3} strokeWidth={9} />
      {Array.from({ length: rows }).map((_, r) => {
        const sy = 24 + r * rowH;
        return (
          <g key={r}>
            <rect x={14} y={sy} width={w - 28} height={rowH - 16} fill="#3d2413" />
            {/* Varied height/width books */}
            {Array.from({ length: 9 }).map((__, b) => {
              const bx = 20 + b * ((w - 48) / 9);
              const bw = (w - 56) / 9 - 2;
              const bh = rowH - 32 - ((r * 7 + b * 3) % 26);
              return (
                <rect
                  key={b}
                  x={bx}
                  y={sy + (rowH - 16) - bh}
                  width={bw}
                  height={bh}
                  rx={3}
                  fill={bookColors[(r * 5 + b * 2) % bookColors.length]}
                  stroke={INK_V3}
                  strokeWidth={3.5}
                />
              );
            })}
            {/* Wooden shelf plank */}
            <rect x={8} y={sy + rowH - 18} width={w - 16} height={16} fill="#8a5733" stroke={INK_V3} strokeWidth={5} />
          </g>
        );
      })}
    </g>
  );
};

/** 1995 Retro Boxy Sedan / Police Cruiser (with optional flashing red/blue lightbar!) */
export const Car90sV3: React.FC<{
  x: number;
  y: number;
  color?: string;
  police?: boolean;
  flashRed?: boolean;
  scale?: number;
}> = ({ x, y, color = '#4d6a87', police = false, flashRed = true, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <ellipse cx={0} cy={12} rx={210} ry={28} fill="rgba(16,12,10,0.34)" />
    {/* Flashing police lightbar */}
    {police && (
      <g transform="translate(-8, -148)">
        <circle cx={-18} cy={0} r={flashRed ? 96 : 36} fill="rgba(235,45,45,0.44)" />
        <circle cx={18} cy={0} r={!flashRed ? 96 : 36} fill="rgba(45,125,255,0.48)" />
        <rect x={-36} y={-10} width={36} height={20} rx={5} fill="#e53935" stroke={INK_V3} strokeWidth={5} />
        <rect x={0} y={-10} width={36} height={20} rx={5} fill="#2979ff" stroke={INK_V3} strokeWidth={5} />
      </g>
    )}
    {/* Classic 90s boxy sedan silhouette */}
    <path
      d="M -190 -34 L -184 -88 L -102 -96 L -66 -140 L 62 -140 L 106 -96 L 188 -86 L 194 -34 Z"
      fill={police ? '#1d2b45' : color}
      stroke={INK_V3}
      strokeWidth={9}
      strokeLinejoin="round"
    />
    {police && <rect x={-72} y={-92} width={144} height={54} fill="#f2f4f7" stroke={INK_V3} strokeWidth={5} />}
    {/* Windows */}
    <path d="M -88 -96 L -58 -130 L 54 -130 L 92 -96 Z" fill="#9bc2db" stroke={INK_V3} strokeWidth={6} strokeLinejoin="round" />
    <line x1={-4} y1={-130} x2={-4} y2={-96} stroke={INK_V3} strokeWidth={6} />
    {/* Headlight & taillight */}
    <rect x={176} y={-78} width={18} height={22} rx={4} fill="#fff4a8" stroke={INK_V3} strokeWidth={5} />
    <rect x={-194} y={-78} width={16} height={22} rx={4} fill="#e53935" stroke={INK_V3} strokeWidth={5} />
    {/* Wheels */}
    {[-112, 114].map((wx, i) => (
      <g key={i} transform={`translate(${wx}, -34)`}>
        <circle r={38} fill="#23252b" stroke={INK_V3} strokeWidth={7} />
        <circle r={17} fill="#cfd6de" stroke={INK_V3} strokeWidth={5} />
      </g>
    ))}
  </g>
);

