import React from 'react';
import { INK_V5 } from './MaterialsV5';

/**
 * SHADO CLIPS V5 — 19TH-CENTURY PARIS ARCHITECTURE & PSYCHOLOGICAL METAPHOR ASSETS
 * Haussmann facades, gas streetlamps, fiacre carriage, vintage anatomical etchings,
 * untouched meal still-life, brass oil lamp, suspended pocket clocks & hollow silhouette metaphor!
 */

/** Authentic 1880s Paris Haussmann Building with Mansard Roof & Wrought-Iron Juliette Balconies */
export const HaussmannBuildingV5: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  sideW?: number;
  sideDir?: 1 | -1;
  matPrefix: string;
}> = ({ x, y, w = 290, h = 640, sideW = 74, sideDir = 1, matPrefix }) => {
  const mansardH = 115;
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Slate Mansard Roof + Chimneys */}
      <polygon points={`-10,${-h} 26,${-h - mansardH} ${w - 26},${-h - mansardH} ${w + 10},${-h}`} fill="#3b4554" stroke={INK_V5} strokeWidth={7} strokeLinejoin="round" />
      <rect x={44} y={-h - mansardH - 42} width={28} height={46} fill="#9e9588" stroke={INK_V5} strokeWidth={5} />
      <rect x={w - 76} y={-h - mansardH - 36} width={28} height={40} fill="#9e9588" stroke={INK_V5} strokeWidth={5} />
      {/* Dormer roof windows */}
      {[w * 0.28, w * 0.68].map((dx, i) => (
        <rect key={i} x={dx - 18} y={-h - mansardH + 34} width={36} height={58} rx={4} fill="#505d6e" stroke="#b8b0a2" strokeWidth={5} />
      ))}

      {/* Main Limestone Facade */}
      <rect x={0} y={-h} width={w} height={h} fill={`url(#${matPrefix}_haussmann)`} stroke={INK_V5} strokeWidth={7} />
      {/* Oblique Shaded Side Wall */}
      <polygon
        points={
          sideDir === 1
            ? `${w},${-h} ${w + sideW},${-h + 38} ${w + sideW},-16 ${w},0`
            : `0,${-h} ${-sideW},${-h + 38} ${-sideW},-16 0,0`
        }
        fill="#8f8a7e"
        stroke={INK_V5}
        strokeWidth={7}
        strokeLinejoin="round"
      />

      {/* Classic Horizontal Stone Cornices + Tall French Windows + Wrought-Iron Balconies */}
      {[0.28, 0.56, 0.82].map((fr, r) => {
        const wy = -h * fr;
        return (
          <g key={r}>
            <line x1={-6} y1={wy + 118} x2={w + 6} y2={wy + 118} stroke="#8f897e" strokeWidth={8} />
            {[w * 0.16, w * 0.58].map((wx, c) => (
              <g key={c} transform={`translate(${wx}, ${wy})`}>
                <rect x={0} y={0} width={w * 0.25} height={112} fill={r === 1 && c === 0 ? '#75664e' : '#313a47'} stroke={INK_V5} strokeWidth={5} />
                <line x1={w * 0.125} y1={0} x2={w * 0.125} y2={112} stroke="#b8b0a2" strokeWidth={3.5} />
                <line x1={0} y1={56} x2={w * 0.25} y2={56} stroke="#b8b0a2" strokeWidth={3.5} />
                {/* Wrought-iron Juliette balcony */}
                <rect x={-6} y={76} width={w * 0.25 + 12} height={38} fill="none" stroke="#1e2024" strokeWidth={4.5} />
                <line x1={w * 0.08} y1={76} x2={w * 0.08} y2={114} stroke="#1e2024" strokeWidth={3} />
                <line x1={w * 0.17} y1={76} x2={w * 0.17} y2={114} stroke="#1e2024" strokeWidth={3} />
              </g>
            ))}
          </g>
        );
      })}
      {/* Ground Archway Door */}
      <path d={`M ${w * 0.34} -112 A ${w * 0.16} 44 0 0 1 ${w * 0.66} -112 L ${w * 0.66} 0 L ${w * 0.34} 0 Z`} fill="#382820" stroke={INK_V5} strokeWidth={7} />
    </g>
  );
};

/** Ornate 1880s Parisian Cast-Iron Gas Streetlamp ("Réverbère") */
export const ParisGasLampV5: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <circle cx={0} cy={-480} r={105} fill="rgba(247,214,140,0.28)" />
    <path d="M -16 0 L -8 -435 L 8 -435 L 16 0 Z" fill="#232928" stroke={INK_V5} strokeWidth={5} />
    <rect x={-24} y={-24} width={48} height={24} rx={5} fill="#2d3433" stroke={INK_V5} strokeWidth={5} />
    {/* Hexagonal glass gas lantern */}
    <polygon points="-24,-435 24,-435 34,-505 -34,-505" fill="#f7dfa0" stroke={INK_V5} strokeWidth={5.5} />
    <polygon points="-40,-505 40,-505 0,-544" fill="#232928" stroke={INK_V5} strokeWidth={5.5} />
    <circle cx={0} cy={-472} r={9} fill="#fff9d6" />
  </g>
);

/** 19th-Century Parisian Horse-Drawn Closed Coach ("Fiacre") */
export const Carriage1880V5: React.FC<{ x: number; y: number; scale?: number; flip?: boolean }> = ({
  x,
  y,
  scale = 1,
  flip = false,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${(flip ? -1 : 1) * scale}, ${scale})`}>
    <ellipse cx={-20} cy={10} rx={210} ry={22} fill="rgba(16,18,24,0.34)" />
    {/* Coach cabin */}
    <path d="M -140 -52 L -126 -175 L 20 -175 L 34 -52 Z" fill="#252830" stroke={INK_V5} strokeWidth={7} strokeLinejoin="round" />
    <rect x={-96} y={-152} width={88} height={64} rx={6} fill="#6b7a8c" stroke={INK_V5} strokeWidth={5} />
    {/* Coachman seat & lantern */}
    <path d="M 34 -100 L 92 -118 L 88 -52 L 34 -52 Z" fill="#1e2026" stroke={INK_V5} strokeWidth={6} />
    <circle cx={88} cy={-124} r={10} fill="#f7d690" stroke={INK_V5} strokeWidth={4} />
    {/* Stylized Horse Silhouette pulling carriage */}
    <path
      d="M 102 -84 L 185 -96 L 218 -144 L 246 -138 L 236 -112 L 210 -86 L 216 -24 L 200 -24 L 194 -62 L 144 -60 L 140 -22 L 124 -22 L 128 -68 Z"
      fill="#2e2420"
      stroke={INK_V5}
      strokeWidth={6}
      strokeLinejoin="round"
    />
    {/* Spoked Wooden Wheels */}
    {[-106, 26].map((wx, i) => (
      <g key={i} transform={`translate(${wx}, -42)`}>
        <circle r={42} fill="none" stroke="#2a2420" strokeWidth={10} />
        <circle r={10} fill="#52463c" />
        {[0, 45, 90, 135].map((a) => (
          <line key={a} x1={Math.cos((a * Math.PI) / 180) * -38} y1={Math.sin((a * Math.PI) / 180) * -38} x2={Math.cos((a * Math.PI) / 180) * 38} y2={Math.sin((a * Math.PI) / 180) * 38} stroke="#3b322c" strokeWidth={4} />
        ))}
      </g>
    ))}
  </g>
);

/** Vintage 1880s Framed Neurological / Anatomical Wall Engraving (Tasteful & Non-Graphic!) */
export const AnatomicalChartV5: React.FC<{ x: number; y: number; w?: number; h?: number; variant?: 'brain' | 'torso' }> = ({
  x,
  y,
  w = 220,
  h = 285,
  variant = 'brain',
}) => (
  <g transform={`translate(${x}, ${y})`}>
    <rect x={0} y={0} width={w} height={h} rx={5} fill="#422f22" stroke={INK_V5} strokeWidth={7} />
    <rect x={16} y={16} width={w - 32} height={h - 32} fill="#e6dec8" stroke="#8c7a62" strokeWidth={3} />
    <text x={w / 2} y={48} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={17} fill="#4a3e32">
      {variant === 'brain' ? 'Planche IV · Cerveau' : 'Anatomie · 1880'}
    </text>
    {variant === 'brain' ? (
      <g transform={`translate(${w / 2}, ${h * 0.52})`} fill="none" stroke="#5c4b3c" strokeWidth={3.5}>
        <path d="M -52 6 C -64 -38 -28 -68 10 -62 C 44 -66 72 -34 62 8 C 68 38 36 52 8 44 C -24 52 -58 38 -52 6 Z" fill="rgba(165,136,105,0.22)" />
        <path d="M -32 -24 Q -6 -44 20 -26 M -26 6 Q 4 -10 34 8 M -8 -48 L -4 34" />
      </g>
    ) : (
      <g transform={`translate(${w / 2}, ${h * 0.54})`} fill="none" stroke="#5c4b3c" strokeWidth={3}>
        <ellipse cx={0} cy={-56} rx={24} ry={28} />
        <path d="M -34 -24 L 34 -24 L 28 64 L -28 64 Z" />
        <line x1={0} y1={-24} x2={0} y2={62} strokeDasharray="6 6" />
        <path d="M -20 -4 Q 0 12 20 -4 M -22 18 Q 0 32 22 18" />
      </g>
    )}
    <line x1={38} y1={h - 42} x2={w - 38} y2={h - 42} stroke="#8c7a62" strokeWidth={2} />
  </g>
);

/** 1880s Brass Study Oil Lamp with Warm Chiaroscuro Halo */
export const OilLamp1880V5: React.FC<{ x: number; y: number; scale?: number; matPrefix: string }> = ({
  x,
  y,
  scale = 1,
  matPrefix,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <circle cx={0} cy={-95} r={240} fill={`url(#${matPrefix}_lampWarm)`} />
    <ellipse cx={0} cy={0} rx={42} ry={12} fill="#b58d46" stroke={INK_V5} strokeWidth={5.5} />
    <path d="M -28 -4 C -36 -44 36 -44 28 -4 Z" fill="#c99f54" stroke={INK_V5} strokeWidth={5.5} />
    {/* Frosted glass chimney */}
    <path d="M -16 -44 C -24 -84 -12 -128 -10 -164 L 10 -164 C 12 -128 24 -84 16 -44 Z" fill="rgba(255,244,210,0.82)" stroke={INK_V5} strokeWidth={4.5} />
    {/* Classic curved banker/oil shade */}
    <path d="M -68 -74 C -54 -132 54 -132 68 -74 Z" fill="#3a5e4d" stroke={INK_V5} strokeWidth={6} />
    <circle cx={0} cy={-74} r={10} fill="#fff8cc" />
  </g>
);

/** Untouched 1880s Simple Meal Still-Life (Emotional Center of Escena 06 & 09!) */
export const UntouchedMealV5: React.FC<{ x: number; y: number; scale?: number; steamOpacity?: number; frame?: number }> = ({
  x,
  y,
  scale = 1,
  steamOpacity = 0.45,
  frame = 0,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Subtle linen napkin */}
    <polygon points="-145,16 145,16 165,-20 -125,-20" fill="#d9d1c2" stroke={INK_V5} strokeWidth={5} />
    {/* Porcelain Plate */}
    <ellipse cx={0} cy={-6} rx={104} ry={28} fill="#f2ece0" stroke={INK_V5} strokeWidth={6} />
    <ellipse cx={0} cy={-8} rx={74} ry={18} fill="#e6decb" stroke="#b5aa98" strokeWidth={3} />
    {/* Simple untouched crusty French bread roll & porcelain broth bowl */}
    <ellipse cx={-34} cy={-16} rx={36} ry={18} fill="#b8844c" stroke={INK_V5} strokeWidth={5} />
    <path d="M -46 -22 L -22 -14" stroke="#785028" strokeWidth={3.5} />
    <path d="M 10 -14 C 14 14 78 14 82 -14 Z" fill="#eae4d8" stroke={INK_V5} strokeWidth={5.5} />
    <ellipse cx={46} cy={-14} rx={36} ry={10} fill="#c49d5e" stroke={INK_V5} strokeWidth={4} />
    {/* Silver spoon resting untouched beside plate */}
    <line x1={122} y1={-16} x2={132} y2={14} stroke="#9ea6b0" strokeWidth={6} strokeLinecap="round" />
    <ellipse cx={120} cy={-22} rx={9} ry={13} fill="#bfc7d1" stroke={INK_V5} strokeWidth={3.5} />
    {/* Faint delicate fading steam showing the meal was left to go cold */}
    {steamOpacity > 0.02 && (
      <g opacity={steamOpacity}>
        <path d={`M 36 -30 Q ${26 + Math.sin(frame * 0.08) * 8} -64 40 -96`} fill="none" stroke="#f0ebe0" strokeWidth={5} strokeLinecap="round" />
        <path d={`M 56 -28 Q ${66 - Math.sin(frame * 0.08) * 8} -60 52 -90`} fill="none" stroke="#f0ebe0" strokeWidth={4} strokeLinecap="round" />
      </g>
    )}
  </g>
);

/** Suspended 19th-Century Pocket Watch / Clock Face for Escena 08 ("Creía ser eterna") */
export const SuspendedClockV5: React.FC<{ x: number; y: number; r?: number; angle?: number; opacity?: number }> = ({
  x,
  y,
  r = 68,
  angle = 0,
  opacity = 0.85,
}) => (
  <g transform={`translate(${x}, ${y}) rotate(${angle})`} opacity={opacity}>
    <circle cx={0} cy={-r - 14} r={12} fill="none" stroke="#b5945b" strokeWidth={5} />
    <circle r={r} fill="#252a33" stroke="#b5945b" strokeWidth={7} />
    <circle r={r * 0.84} fill="#e6decb" stroke={INK_V5} strokeWidth={4} />
    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => {
      const rd = (a * Math.PI) / 180;
      return (
        <line
          key={a}
          x1={Math.cos(rd) * r * 0.64}
          y1={Math.sin(rd) * r * 0.64}
          x2={Math.cos(rd) * r * 0.78}
          y2={Math.sin(rd) * r * 0.78}
          stroke={INK_V5}
          strokeWidth={a % 90 === 0 ? 4 : 2}
        />
      );
    })}
    {/* Frozen hands — time halted! */}
    <line x1={0} y1={0} x2={-r * 0.34} y2={-r * 0.34} stroke={INK_V5} strokeWidth={5} strokeLinecap="round" />
    <line x1={0} y1={0} x2={r * 0.52} y2={-r * 0.14} stroke={INK_V5} strokeWidth={3.5} strokeLinecap="round" />
    <circle r={4.5} fill="#8f2d2d" />
  </g>
);

/**
 * SIGNATURE V5 PSYCHOLOGICAL METAPHOR — ELEGANT HOLLOW SILHOUETTE ("PIEL Y HUESOS" / "EXISTENCIA VACÍA")
 * Refined, non-graphic, museum-grade silhouette whose interior reveals a starry/misty hollow void
 * while subtle chalk-line anatomical symbols dissolve or vanish!
 */
export const HollowSilhouetteMetaphorV5: React.FC<{
  x: number;
  y: number;
  scale?: number;
  frame: number;
  fadeOrgans?: number; // 0 = faint anatomical outlines visible, 1 = completely hollow empty void!
  showRibs?: boolean;
  breathVapor?: boolean;
}> = ({ x, y, scale = 1, frame, fadeOrgans = 0.6, showRibs = true, breathVapor = false }) => {
  const breathe = Math.sin(frame * 0.065) * 3.5;
  const organOp = Math.max(0.06, 1 - fadeOrgans);
  const vaporT = (frame % 96) / 96;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Soft Ethereal Rim Halo */}
      <ellipse cx={0} cy={-260} rx={195} ry={340} fill="rgba(165,195,225,0.12)" />

      {/* Outer Translucent Human Silhouette Shell (Head + Neck + Slender Torso + Long Skirt) */}
      <path
        d={`M 0 ${-540 + breathe} C 64 ${-540 + breathe} 96 ${-490 + breathe} 92 ${-428 + breathe} C 88 ${-372 + breathe} 52 ${-344 + breathe} 26 ${-336 + breathe} L 26 ${-304 + breathe} C 86 ${-294 + breathe} 102 ${-245 + breathe} 94 ${-155 + breathe} L 122 140 L -122 140 L -94 ${-155 + breathe} C -102 ${-245 + breathe} -86 ${-294 + breathe} -26 ${-304 + breathe} L -26 ${-336 + breathe} C -52 ${-344 + breathe} -88 ${-372 + breathe} -92 ${-428 + breathe} C -96 ${-490 + breathe} -64 ${-540 + breathe} 0 ${-540 + breathe} Z`}
        fill="rgba(12, 16, 24, 0.78)"
        stroke="#dce6f0"
        strokeWidth={6}
        strokeLinejoin="round"
      />

      {/* Delicate Victorian Hair Bun Contour */}
      <circle cx={-88} cy={-432 + breathe} r={26} fill="rgba(14,18,28,0.85)" stroke="#c7d5e3" strokeWidth={5} />

      {/* Hollow Interior Depth Dashed Frame */}
      <path
        d={`M -62 ${-276 + breathe} C -70 ${-160 + breathe} -60 -20 -72 108 L 72 108 C 60 -20 70 ${-160 + breathe} 62 ${-276 + breathe} Z`}
        fill="rgba(6, 9, 14, 0.72)"
        stroke="rgba(195,212,230,0.28)"
        strokeWidth={3}
        strokeDasharray="10 10"
      />

      {/* Delicate Chalk-White Symbolic Anatomical Etchings Fading Out (ZERO GORE!) */}
      <g opacity={organOp} fill="none" stroke="#c9d9e8" strokeWidth={3.5} strokeLinecap="round">
        {/* Brain symbol dissolving inside head */}
        <path d={`M -34 ${-452 + breathe} C -42 ${-486 + breathe} -8 ${-504 + breathe} 18 ${-492 + breathe} C 42 ${-486 + breathe} 48 ${-454 + breathe} 32 ${-434 + breathe} C 12 ${-426 + breathe} -24 ${-430 + breathe} -34 ${-452 + breathe} Z`} strokeDasharray="8 6" />
        {/* Delicate symbolic ribcage lines ("solo piel y huesos") */}
        {showRibs && (
          <g stroke="#d9cfbc" opacity={0.85}>
            <line x1={0} y1={-280 + breathe} x2={0} y2={-110 + breathe} strokeWidth={4} />
            {[-255, -225, -195, -165, -135].map((ry, i) => (
              <path
                key={i}
                d={`M ${-56 + i * 3} ${ry + breathe} Q 0 ${ry + 18 + breathe} ${56 - i * 3} ${ry + breathe}`}
                strokeWidth={3.5}
              />
            ))}
          </g>
        )}
        {/* Faint dashed stomach silhouette vanishing to emptiness */}
        <path d={`M -16 ${-96 + breathe} C 26 ${-100 + breathe} 38 ${-54 + breathe} 6 ${-42 + breathe} C -22 ${-36 + breathe} -30 ${-70 + breathe} -16 ${-96 + breathe} Z`} strokeDasharray="7 7" stroke="#c9a66b" />
      </g>

      {/* Faint Cold Breath Vapor rising gracefully from serene silhouette ("mientras sigues respirando"!) */}
      {breathVapor && (
        <g transform={`translate(76, ${-398 + breathe})`} opacity={Math.sin(vaporT * Math.PI) * 0.62}>
          <ellipse cx={vaporT * 74} cy={-vaporT * 36} rx={16 + vaporT * 34} ry={9 + vaporT * 18} fill="#e8f3fc" />
          <ellipse cx={vaporT * 116} cy={-vaporT * 52} rx={12 + vaporT * 26} ry={7 + vaporT * 14} fill="#cde0f2" opacity={0.6} />
        </g>
      )}
    </g>
  );
};
