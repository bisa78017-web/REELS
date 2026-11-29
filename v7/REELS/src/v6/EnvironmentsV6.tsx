import React from 'react';
import { DepthBG, DepthFG, DepthMG, INK_V6, AtmosphereParticlesV6 } from './DepthStageV6';

/**
 * SHADO CLIPS V6 — 3-LAYER SPATIAL DEPTH ENVIRONMENTS (BG / MG / FG)
 * Directly applies the spatial depth lessons from the 5 reference studies:
 *  - Overlapping occlusion (FG partially hides MG; MG overlaps BG)
 *  - Atmospheric perspective (BG loses contrast & saturates toward haze)
 *  - True scale hierarchy & perspective vanishing points
 *  - ZERO flat walls, ZERO repetitive identical trees!
 */

/* =========================================================================
 * REUSABLE ORGANIC TROPICAL FOLIAGE PRIMITIVES (Varied, Non-Repetitive!)
 * ========================================================================= */

const PalmSilhouette: React.FC<{
  x: number;
  y: number;
  scale?: number;
  fill: string;
  opacity?: number;
  flip?: boolean;
}> = ({ x, y, scale = 1, fill, opacity = 1, flip = false }) => (
  <g transform={`translate(${x}, ${y}) scale(${flip ? -scale : scale}, ${scale})`} opacity={opacity}>
    <path d="M 0 0 Q -8 -110 12 -210" fill="none" stroke={fill} strokeWidth={10} strokeLinecap="round" />
    <path d="M 12 -208 Q -42 -238 -92 -192 Q -46 -208 12 -198 Z" fill={fill} />
    <path d="M 12 -208 Q -20 -276 -74 -264 Q -28 -250 10 -202 Z" fill={fill} />
    <path d="M 12 -208 Q 22 -284 74 -266 Q 36 -250 14 -202 Z" fill={fill} />
    <path d="M 12 -208 Q 68 -244 106 -188 Q 58 -206 14 -198 Z" fill={fill} />
    <path d="M 12 -208 Q 52 -198 84 -146 Q 44 -176 12 -196 Z" fill={fill} />
    <path d="M 12 -208 Q -38 -196 -74 -146 Q -34 -176 10 -196 Z" fill={fill} />
  </g>
);

const ForegroundMonsteraLeaf: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rot?: number;
  fill?: string;
  rim?: string;
}> = ({ x, y, scale = 1, rot = 0, fill = '#0c1f19', rim = '#2d6346' }) => (
  <g transform={`translate(${x}, ${y}) rotate(${rot}) scale(${scale})`}>
    {/* Stem */}
    <path d="M 0 180 Q 8 90 0 0" fill="none" stroke={fill} strokeWidth={14} strokeLinecap="round" />
    {/* Broad split tropical leaf */}
    <path
      d="M 0 -170 C 48 -164 108 -124 128 -62 L 66 -54 L 136 -24 C 138 24 114 72 78 102 L 40 74 L 68 116 C 36 136 14 140 0 140 C -14 140 -36 136 -68 116 L -40 74 L -78 102 C -114 72 -138 24 -136 -24 L -66 -54 L -128 -62 C -108 -124 -48 -164 0 -170 Z"
      fill={fill}
      stroke={INK_V6}
      strokeWidth={6}
      strokeLinejoin="round"
    />
    {/* Subtle rim highlight & central vein */}
    <path d="M 0 -158 L 0 132" fill="none" stroke={rim} strokeWidth={5.5} opacity={0.55} />
    <path d="M -98 -96 Q -44 -144 0 -164 Q 46 -144 102 -92" fill="none" stroke={rim} strokeWidth={5} opacity={0.48} strokeLinecap="round" />
  </g>
);

const HangingLianas: React.FC<{ color?: string; accent?: string }> = ({
  color = '#121d16',
  accent = '#2a3d2b',
}) => (
  <g pointerEvents="none">
    <path d="M 140 -120 Q 170 140 135 420 Q 120 520 145 640" fill="none" stroke={color} strokeWidth={11} />
    <path d="M 188 -120 Q 210 90 190 290" fill="none" stroke={accent} strokeWidth={6} />
    <path d="M 860 -120 Q 830 180 865 510 Q 880 650 855 820" fill="none" stroke={color} strokeWidth={13} />
    <path d="M 915 -120 Q 940 160 910 390" fill="none" stroke={accent} strokeWidth={7} />
    {/* Hanging mossy tendrils at top canopy */}
    {Array.from({ length: 11 }).map((_, i) => {
      const tx = 240 + i * 62;
      const len = 110 + ((i * 53) % 150);
      return (
        <path
          key={i}
          d={`M ${tx} -90 Q ${tx + (i % 2 === 0 ? 12 : -12)} ${len * 0.5} ${tx} ${len}`}
          fill="none"
          stroke={i % 2 === 0 ? color : accent}
          strokeWidth={4 + (i % 3) * 1.5}
          opacity={0.78}
        />
      );
    })}
  </g>
);

/* =========================================================================
 * 1. EXTERIOR DEL AVIÓN & PAISAJE AÉREO DE LA AMAZONÍA (Ref. 1)
 * ========================================================================= */
export const AirplaneExteriorV6: React.FC<{
  frame: number;
  idPrefix: string;
  storm?: boolean;
  lightningFlash?: number; // 0..1
  fallingSeatMode?: boolean;
  children?: React.ReactNode;
}> = ({ frame, idPrefix, storm = true, lightningFlash = 0, fallingSeatMode = false, children }) => {
  const bank = Math.sin(frame * 0.08) * (storm ? 4.5 : 1.4);
  const turbY = Math.cos(frame * 0.24) * (storm ? 9 : 2);
  const propSpin = (frame * 47) % 360;

  return (
    <g>
      {/* LAYER 1: BACKGROUND — Storm sky + vast high-angle misty Amazon canopy + tiny waterfalls */}
      <DepthBG depth={0.34}>
        <rect x={-300} y={-300} width={1680} height={2520} fill={`url(#${idPrefix}_${storm ? 'skyStorm' : 'skyCabinWarm'})`} />

        {/* Brooding layered storm clouds (upper BG) */}
        <g opacity={storm ? 0.92 : 0.45}>
          <path d="M -260 220 Q 60 80 340 200 Q 620 60 940 190 Q 1180 90 1420 230 L 1420 -260 L -260 -260 Z" fill="#1e242b" />
          <path d="M -240 420 Q 120 260 440 380 Q 740 240 1080 360 Q 1260 280 1420 400 L 1420 120 L -240 120 Z" fill="#323b45" opacity={0.82} />
          <path d="M -200 560 Q 220 430 560 520 Q 860 420 1380 540 L 1380 280 L -200 280 Z" fill="#4f5b66" opacity={0.62} />
        </g>

        {/* Distant misty mountain ridges */}
        <path d="M -260 980 Q 80 860 390 930 Q 760 820 1120 900 L 1420 840 L 1420 1400 L -260 1400 Z" fill="#5e706e" opacity={0.55} />

        {/* High-angle Amazonian forest carpet far below (rich layered ridges + varied crowns + tiny waterfalls!) */}
        <g transform="translate(0, 980)">
          <rect x={-300} y={0} width={1680} height={1220} fill="#1f362c" />
          {/* Distant hazy mountain-jungle ridge */}
          <path d="M -280 90 Q 40 -20 340 70 Q 640 -40 960 60 Q 1180 0 1420 80 L 1420 420 L -280 420 Z" fill="#355246" opacity={0.85} />
          {/* Mid-forest darker terraced canopy ridge */}
          <path d="M -280 280 Q 120 140 420 260 Q 740 160 1040 270 L 1420 210 L 1420 680 L -280 680 Z" fill="#233d31" />
          {/* Winding distant silver river ribbon */}
          <path d="M 980 80 Q 820 290 930 510 Q 1030 720 850 980" fill="none" stroke="#9ec2be" strokeWidth={38} opacity={0.62} strokeLinecap="round" />
          <path d="M 980 80 Q 820 290 930 510 Q 1030 720 850 980" fill="none" stroke="#d8ecea" strokeWidth={12} opacity={0.48} strokeLinecap="round" />
          {/* Tiny vertical waterfalls in misty cliff */}
          <path d="M 190 360 L 184 650 M 206 372 L 204 640" stroke="#e2eff2" strokeWidth={6.5} opacity={0.68} />
          <path d="M 730 190 L 728 340" stroke="#e2eff2" strokeWidth={4.5} opacity={0.58} />
          {/* Organic irregular dense canopy clusters (varied tone & scale!) */}
          {Array.from({ length: 34 }).map((_, i) => {
            const cx = -200 + ((i * 157) % 1480);
            const cy = 50 + ((i * 97) % 880);
            const rx = 58 + (i % 5) * 26;
            const ry = 32 + (i % 4) * 14;
            const col = i % 4 === 0 ? '#162920' : i % 4 === 1 ? '#213b2e' : i % 4 === 2 ? '#2e4f3e' : '#3d614e';
            return <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} fill={col} opacity={0.9} />;
          })}
          {/* Low misty wisps hugging the jungle valleys */}
          <path d="M -220 340 Q 180 280 540 350 Q 880 290 1320 360" fill="none" stroke="#d9e5ea" strokeWidth={36} opacity={0.28} strokeLinecap="round" />
          <path d="M -180 620 Q 240 550 620 630 Q 940 560 1340 640" fill="none" stroke="#e2ecf0" strokeWidth={44} opacity={0.32} strokeLinecap="round" />
        </g>

        {/* Atmospheric mist veil separating deep forest below from the plane */}
        <rect x={-300} y={880} width={1680} height={1300} fill={`url(#${idPrefix}_stormMist)`} opacity={0.72} />

        {/* Lightning bolt in storm sky when flashing */}
        {lightningFlash > 0.15 && (
          <g opacity={lightningFlash}>
            <rect x={-300} y={-300} width={1680} height={2520} fill="#e6f2ff" opacity={lightningFlash * 0.42} />
            <path
              d="M 820 -80 L 740 240 L 800 260 L 670 620 L 710 635 L 590 940"
              fill="none"
              stroke="#ffffff"
              strokeWidth={14}
              strokeLinejoin="round"
            />
            <path
              d="M 740 240 L 630 430"
              fill="none"
              stroke="#d9efff"
              strokeWidth={6}
            />
          </g>
        )}
      </DepthBG>

      {/* LAYER 2: MIDGROUND — 1971 LANSA L-188 Electra turboprop airliner OR falling seat row */}
      <DepthMG>
        {!fallingSeatMode && (
          <g transform={`translate(540, ${840 + turbY}) rotate(${-14 + bank})`}>
            {/* Far right wing */}
            <path d="M 110 20 L 660 -95 L 680 -55 L 120 75 Z" fill="#77828c" stroke={INK_V6} strokeWidth={7} strokeLinejoin="round" />
            {/* Vertical tail fin & horizontal stabilizer */}
            <path d="M 270 -20 L 385 -225 L 430 -210 L 365 -10 Z" fill="#8b96a0" stroke={INK_V6} strokeWidth={7} strokeLinejoin="round" />
            <path d="M 335 -48 L 490 -96 L 496 -68 L 350 -14 Z" fill="#6d7882" stroke={INK_V6} strokeWidth={6} />
            {/* Main fuselage cylinder (strong 3/4 diagonal perspective) */}
            <path
              d="M -290 62 C -290 -18 -170 -76 -40 -74 L 340 -36 C 370 -30 375 26 335 42 L -35 128 C -175 152 -290 124 -290 62 Z"
              fill={`url(#${idPrefix}_planeMetal)`}
              stroke={INK_V6}
              strokeWidth={8}
            />
            {/* Red/navy 1971 airline cheatline stripe */}
            <path d="M -255 58 L 342 -4 L 338 14 L -252 78 Z" fill="#8f2d2b" opacity={0.85} />
            {/* Cockpit windshield */}
            <path d="M -188 -26 L -95 -46 L -80 -10 L -175 6 Z" fill="#1e2a36" stroke={INK_V6} strokeWidth={5.5} />
            {/* Cabin passenger windows */}
            {Array.from({ length: 8 }).map((_, w) => (
              <ellipse key={w} cx={-45 + w * 44} cy={-16 + w * 3.5} rx={11} ry={14} fill="#ffe9a8" stroke={INK_V6} strokeWidth={3.5} opacity={0.85} />
            ))}
            {/* Near left wing sweeping dramatically across frame! */}
            <path d="M -90 64 L -690 215 L -670 278 L -40 132 Z" fill={`url(#${idPrefix}_planeMetal)`} stroke={INK_V6} strokeWidth={8} strokeLinejoin="round" />
            {/* Lightning glow hitting the wing! */}
            {lightningFlash > 0.1 && (
              <path d="M -90 64 L -690 215 L -670 278 L -40 132 Z" fill="#fff5cc" opacity={lightningFlash * 0.72} />
            )}
            {/* Two turboprop engine nacelles + spinning blurred propeller discs */}
            {[-250, -470].map((ex, idx) => {
              const ey = idx === 0 ? 115 : 168;
              return (
                <g key={idx} transform={`translate(${ex}, ${ey})`}>
                  <ellipse cx={0} cy={0} rx={42} ry={34} fill="#3c444d" stroke={INK_V6} strokeWidth={6} />
                  <ellipse cx={-12} cy={4} rx={16} ry={14} fill="#1f252b" stroke={INK_V6} strokeWidth={4} />
                  {/* Spinning motion-blur prop disc */}
                  <ellipse cx={-26} cy={8} rx={18} ry={96} fill="rgba(220,232,240,0.22)" stroke="rgba(40,48,56,0.35)" strokeWidth={3} />
                  <g transform={`translate(-26, 8) rotate(${propSpin + idx * 90})`}>
                    <ellipse cx={0} cy={0} rx={9} ry={92} fill="rgba(25,30,36,0.52)" />
                  </g>
                </g>
              );
            })}
          </g>
        )}
        {children}
      </DepthMG>

      {/* LAYER 3: FOREGROUND — Sweeping translucent storm mist banks + diagonal rain streaks */}
      <DepthFG depth={1.60}>
        {/* Translucent cloud banks passing IN FRONT of fuselage/corners */}
        <path
          d={`M ${-260 + (frame * 6) % 240} 1520 Q 120 1360 440 1480 Q 780 1380 1240 1540 L 1240 2140 L -260 2140 Z`}
          fill="#d9e3eb"
          opacity={0.42}
        />
        <path
          d={`M ${-220 - (frame * 4) % 180} 260 Q 140 120 420 220 L 420 -200 L -220 -200 Z`}
          fill="#262e36"
          opacity={0.48}
        />
        {storm && <AtmosphereParticlesV6 frame={frame} mode="stormRain" />}
      </DepthFG>
    </g>
  );
};

/* =========================================================================
 * 2. INTERIOR DE CABINA DEL AVIÓN — Perspectiva de 1 punto de fuga (Ref. 2)
 * ========================================================================= */
export const AirplaneCabinV6: React.FC<{
  frame: number;
  idPrefix: string;
  storm?: boolean;
  lightningFlash?: number;
  fallingBags?: boolean;
  children?: React.ReactNode;
}> = ({ frame, idPrefix, storm = false, lightningFlash = 0, fallingBags = false, children }) => {
  const shakeX = storm ? Math.sin(frame * 0.65) * 9 : 0;
  const shakeY = storm ? Math.cos(frame * 0.8) * 7 : 0;
  const wallCol = storm ? '#545f6e' : '#96a0ab';
  const roofCol = storm ? '#38414d' : '#737d87';
  const winGlow = lightningFlash > 0.15 ? '#ffffff' : storm ? '#34495e' : '#fff2b8';

  return (
    <g transform={`translate(${shakeX}, ${shakeY})`}>
      {/* LAYER 1: BACKGROUND — 1-Point Perspective Cabin converging to cockpit door (540, 820) */}
      <DepthBG depth={0.42}>
        {/* Outer cabin shell */}
        <rect x={-260} y={-240} width={1600} height={2400} fill={roofCol} />
        {/* Curved side walls converging to vanishing point (620, 860) */}
        <polygon points="-180,220 580,760 580,1080 -180,1760" fill={wallCol} stroke={INK_V6} strokeWidth={6} />
        <polygon points="1260,220 660,760 660,1080 1260,1760" fill={wallCol} stroke={INK_V6} strokeWidth={6} />
        {/* Cabin aisle floor converging to far door */}
        <polygon points="480,1920 585,1030 655,1030 920,1920" fill="#2c333b" stroke={INK_V6} strokeWidth={6} />
        {/* Perspective light patches along the aisle floor (Ref 2!) */}
        {[0, 1, 2, 3].map((p) => {
          const yTop = 1080 + p * 175;
          const h = 75 + p * 30;
          const xL = 590 + p * 18;
          const w = 48 + p * 38;
          return (
            <polygon
              key={p}
              points={`${xL},${yTop} ${xL + w},${yTop} ${xL + w + 18},${yTop + h} ${xL - 8},${yTop + h}`}
              fill={storm ? '#6c8ba6' : '#ffd573'}
              opacity={storm ? 0.34 + lightningFlash * 0.5 : 0.78}
            />
          );
        })}

        {/* Far cockpit door */}
        <rect x={582} y={762} width={76} height={268} rx={12} fill="#252c36" stroke={INK_V6} strokeWidth={5} />

        {/* Overhead warm light strip converging in perspective (Ref 2!) */}
        <polygon points="-120,40 565,710 605,710 180,-120" fill={storm ? '#758fa3' : `url(#${idPrefix}_cabinGlow)`} opacity={storm ? 0.45 : 0.92} stroke={INK_V6} strokeWidth={5} />
        <polygon points="1200,40 675,710 635,710 900,-120" fill={storm ? '#758fa3' : `url(#${idPrefix}_cabinGlow)`} opacity={storm ? 0.35 : 0.85} stroke={INK_V6} strokeWidth={5} />

        {/* Receding oval airplane windows (left wall, shrinking toward vanishing point!) */}
        {[
          { x: 90, y: 780, rx: 112, ry: 145 },
          { x: 300, y: 810, rx: 72, ry: 96 },
          { x: 430, y: 830, rx: 46, ry: 64 },
          { x: 515, y: 844, rx: 28, ry: 40 },
        ].map((win, idx) => (
          <g key={idx}>
            <ellipse cx={win.x} cy={win.y} rx={win.rx + 12} ry={win.ry + 12} fill="#3c444f" stroke={INK_V6} strokeWidth={5} />
            <ellipse cx={win.x} cy={win.y} rx={win.rx} ry={win.ry} fill={winGlow} stroke={INK_V6} strokeWidth={5} />
            {!storm && idx < 2 && (
              <path d={`M ${win.x - win.rx} ${win.y + 38} Q ${win.x} ${win.y + 18} ${win.x + win.rx} ${win.y + 34} L ${win.x + win.rx} ${win.y + win.ry} L ${win.x - win.rx} ${win.y + win.ry} Z`} fill="#88b8a8" opacity={0.55} />
            )}
          </g>
        ))}

        {/* Distant receding passenger seat rows (smaller & darker toward back) */}
        {[0, 1, 2, 3].map((r) => {
          const sy = 960 + r * 54;
          const sc = 0.42 + r * 0.14;
          return (
            <g key={r} transform={`translate(${480 - r * 52}, ${sy}) scale(${sc})`} opacity={0.78 + r * 0.05}>
              <rect x={-90} y={-90} width={150} height={190} rx={36} fill="#364954" stroke={INK_V6} strokeWidth={7} />
              <rect x={68} y={-90} width={150} height={190} rx={36} fill="#3d525e" stroke={INK_V6} strokeWidth={7} />
            </g>
          );
        })}
      </DepthBG>

      {/* LAYER 2: MIDGROUND — Juliane & Mother Maria's row + window light shaft + falling luggage */}
      <DepthMG>
        {/* Midground seat row behind Juliane & Maria */}
        <g transform="translate(360, 1290)">
          <rect x={-260} y={-140} width={220} height={330} rx={54} fill="#3b5361" stroke={INK_V6} strokeWidth={8} />
          <rect x={-26} y={-140} width={220} height={330} rx={54} fill="#466070" stroke={INK_V6} strokeWidth={8} />
          <rect x={208} y={-140} width={220} height={330} rx={54} fill="#3b5361" stroke={INK_V6} strokeWidth={8} />
        </g>

        {/* Characters live RIGHT HERE in midground! */}
        {children}

        {/* Midground seat armrests & lap cushion edge anchoring characters firmly inside the seats */}
        <g transform="translate(360, 1420)">
          <rect x={-270} y={-8} width={710} height={68} rx={22} fill="#2c3d47" stroke={INK_V6} strokeWidth={7} />
          <rect x={-48} y={-44} width={26} height={92} rx={10} fill="#344652" stroke={INK_V6} strokeWidth={6} />
          <rect x={188} y={-44} width={26} height={92} rx={10} fill="#344652" stroke={INK_V6} strokeWidth={6} />
          <rect x={412} y={-44} width={26} height={92} rx={10} fill="#344652" stroke={INK_V6} strokeWidth={6} />
        </g>

        {/* Directional window light shaft cutting across midground passengers */}
        <polygon
          points="0,640 240,680 980,1480 420,1640"
          fill={lightningFlash > 0.15 ? '#ffffff' : storm ? '#8fb2cc' : '#ffe9a6'}
          opacity={lightningFlash > 0.15 ? lightningFlash * 0.48 : storm ? 0.14 : 0.22}
          pointerEvents="none"
        />

        {/* Falling overhead luggage during turbulence */}
        {fallingBags && (
          <g>
            <g transform={`translate(780, ${420 + (frame % 45) * 18}) rotate(${24 + frame * 3})`}>
              <rect x={-64} y={-44} width={128} height={88} rx={12} fill="#6e4830" stroke={INK_V6} strokeWidth={7} />
              <line x1={-28} y1={-44} x2={-28} y2={44} stroke="#3b2416" strokeWidth={7} />
              <line x1={28} y1={-44} x2={28} y2={44} stroke="#3b2416" strokeWidth={7} />
            </g>
            <g transform={`translate(240, ${310 + ((frame + 18) % 45) * 16}) rotate(${-18 - frame * 2.5})`}>
              <rect x={-52} y={-36} width={104} height={72} rx={10} fill="#4c5c4a" stroke={INK_V6} strokeWidth={6.5} />
            </g>
          </g>
        )}
      </DepthMG>

      {/* LAYER 3: FOREGROUND — Huge dark curved seatbacks in lower frame + ceiling ribs (Ref. 2!) */}
      <DepthFG depth={1.55}>
        {/* Giant foreground seatbacks partially occluding lower midground */}
        <g transform="translate(0, 1540)">
          <path
            d="M -140 80 C -140 -60 40 -90 190 -70 C 310 -50 370 40 370 180 L 370 520 L -140 520 Z"
            fill="#232d36"
            stroke={INK_V6}
            strokeWidth={10}
          />
          <path d="M -110 70 C -110 -40 40 -64 175 -48 C 280 -32 330 46 330 165" fill="none" stroke={storm ? '#556e85' : '#e8a855'} strokeWidth={12} opacity={0.72} />

          <path
            d="M 760 110 C 760 -30 920 -70 1090 -50 C 1220 -35 1290 60 1290 190 L 1290 520 L 760 520 Z"
            fill="#1f2830"
            stroke={INK_V6}
            strokeWidth={10}
          />
          <path d="M 790 105 C 790 -10 925 -45 1075 -30" fill="none" stroke={storm ? '#556e85' : '#e8a855'} strokeWidth={10} opacity={0.62} />
        </g>

        {/* Overhead curved fuselage structural ribs framing the top */}
        <path d="M -220 260 Q 540 -40 1300 260 L 1300 -240 L -220 -240 Z" fill="#232a33" opacity={0.74} stroke={INK_V6} strokeWidth={8} />
      </DepthFG>
    </g>
  );
};

/* =========================================================================
 * 3. SELVA AMAZÓNICA PROFUNDA — Capas orgánicas NO repetitivas (Ref. 3)
 * ========================================================================= */
export const AmazonJungleV6: React.FC<{
  frame: number;
  idPrefix: string;
  mood?: 'dayWarm' | 'deepHumid' | 'overcast';
  searchPlane?: boolean;
  children?: React.ReactNode;
}> = ({ frame, idPrefix, mood = 'dayWarm', searchPlane = false, children }) => {
  const skyGrad = mood === 'deepHumid' ? 'skyRiverMist' : 'skyJungleWarm';
  const farTreeCol = mood === 'deepHumid' ? '#589485' : '#8ab396';
  const midBackCol = mood === 'deepHumid' ? '#32665b' : '#4a7a62';
  const groundCol = mood === 'deepHumid' ? '#1c362c' : '#2c4734';

  return (
    <g>
      {/* LAYER 1: BACKGROUND — Glowing canopy sky + 3 staggered atmospheric depth bands (low contrast!) */}
      <DepthBG depth={0.35}>
        <rect x={-300} y={-300} width={1680} height={2520} fill={`url(#${idPrefix}_${skyGrad})`} />

        {/* Distant search plane tiny silhouette passing through high canopy opening */}
        {searchPlane && (
          <g transform={`translate(${180 + (frame * 5.2) % 820}, ${290 - (frame * 0.4) % 90}) rotate(-12) scale(0.45)`} opacity={0.55}>
            <path d="M -70 0 L 70 0 M -8 -45 L 18 45 M -55 -18 L -42 18" stroke="#2c3b36" strokeWidth={10} strokeLinecap="round" />
          </g>
        )}

        {/* Depth Band 1A (Farthest canopy & emergent palms — pale desaturated haze!) */}
        <g opacity={0.62}>
          <path d="M -260 1120 Q 20 820 260 940 Q 490 760 760 880 Q 1020 740 1380 960 L 1380 1500 L -260 1500 Z" fill={farTreeCol} />
          <PalmSilhouette x={610} y={960} scale={1.55} fill={farTreeCol} opacity={0.85} />
          <PalmSilhouette x={340} y={1040} scale={1.1} fill={farTreeCol} opacity={0.75} flip />
        </g>

        {/* Atmospheric mist veil #1 */}
        <rect x={-300} y={620} width={1680} height={920} fill={`url(#${idPrefix}_mistVeil)`} />

        {/* Depth Band 1B (Mid-far varied rainforest trees — slightly darker, still soft contrast) */}
        <g>
          <path d="M -260 1240 Q 140 940 380 1140 Q 590 1020 840 1120 Q 1120 960 1380 1180 L 1380 1760 L -260 1760 Z" fill={midBackCol} />
          <PalmSilhouette x={495} y={1260} scale={1.22} fill="#36614f" />
          <PalmSilhouette x={685} y={1220} scale={1.15} fill="#2e5445" flip />
          {/* Slender distant vertical trunks receding into mist */}
          {[220, 310, 445, 560, 740, 860].map((tx, i) => (
            <path
              key={i}
              d={`M ${tx} 1420 Q ${tx + (i % 2 === 0 ? 12 : -10)} 980 ${tx - 6} 520`}
              fill="none"
              stroke={midBackCol}
              strokeWidth={10 + (i % 3) * 5}
              opacity={0.68}
            />
          ))}
        </g>

        {/* Soft misty valley floor */}
        <rect x={-300} y={1140} width={1680} height={420} fill={`url(#${idPrefix}_mistVeil)`} opacity={0.62} />
      </DepthBG>

      {/* LAYER 2: MIDGROUND — Uneven mossy floor, roots, dappled sunbeams & Juliane living INSIDE */}
      <DepthMG>
        {/* Uneven mossy jungle trail & forest floor */}
        <path d="M -240 1380 Q 220 1310 540 1365 Q 860 1320 1340 1400 L 1340 2140 L -240 2140 Z" fill={groundCol} stroke={INK_V6} strokeWidth={7} />
        {/* Earthy walking path winding into midground */}
        <path d="M 380 1370 Q 530 1480 460 1650 Q 410 1790 610 1980 L 790 1980 Q 650 1790 680 1640 Q 700 1470 590 1365 Z" fill="#4f402e" opacity={0.78} />

        {/* Midground organic curved tree with buttress roots, side branch & leafy crown + mossy fallen log */}
        <g opacity={0.94}>
          <path d="M 65 1475 Q 130 1380 148 1120 Q 162 840 120 490 L 185 480 Q 218 840 220 1120 Q 238 1365 305 1470 Z" fill="#2a3a28" stroke={INK_V6} strokeWidth={7} />
          <path d="M 185 830 Q 290 770 385 795" fill="none" stroke="#2a3a28" strokeWidth={24} strokeLinecap="round" />
          <path d="M 275 740 Q 345 700 430 755 Q 375 820 295 810 Z" fill="#295238" stroke={INK_V6} strokeWidth={5} />
          <path d="M 760 1450 Q 820 1405 1040 1435 L 1060 1495 Q 840 1480 745 1505 Z" fill="#3e3325" stroke={INK_V6} strokeWidth={6} />
          <path d="M 780 1438 Q 880 1412 1010 1432" fill="none" stroke="#537d4a" strokeWidth={10} strokeLinecap="round" />
        </g>

        {/* Midground fern clusters behind character */}
        <path d="M 60 1480 Q 140 1340 280 1440 Q 180 1420 110 1510 Z" fill="#2b593c" stroke={INK_V6} strokeWidth={5} />
        <path d="M 800 1470 Q 940 1330 1060 1450 Q 950 1420 840 1500 Z" fill="#285238" stroke={INK_V6} strokeWidth={5} />

        {/* Hero character & props live RIGHT HERE in midground! */}
        {children}

        {/* Dappled diagonal sunlight shafts filtering through canopy */}
        <polygon points="320,-120 620,-120 960,1620 560,1620" fill={`url(#${idPrefix}_sunShaft)`} pointerEvents="none" />
        <polygon points="120,-120 260,-120 520,1480 280,1480" fill={`url(#${idPrefix}_sunShaft)`} opacity={0.65} pointerEvents="none" />
        <AtmosphereParticlesV6 frame={frame} mode="jungleMist" />
      </DepthMG>

      {/* LAYER 3: FOREGROUND — Massive dark framing trunks left/right + hanging lianas + giant bottom leaves (Ref. 3!) */}
      <DepthFG depth={1.58}>
        {/* Left massive leaning dark foreground trunk */}
        <path d="M -220 1380 Q -20 680 175 -160 L 295 -160 Q 120 690 -40 1420 Z" fill="#1a1612" stroke={INK_V6} strokeWidth={9} />
        <path d="M -40 1280 Q 95 690 250 -140" fill="none" stroke="#475c32" strokeWidth={9} opacity={0.55} />

        {/* Right massive vertical dark foreground trunk + secondary liana trunk */}
        <path d="M 920 2020 Q 935 1020 905 -160 L 1045 -160 Q 1065 1020 1095 2020 Z" fill="#171411" stroke={INK_V6} strokeWidth={9} />
        <path d="M 815 2020 Q 805 1040 825 -160" fill="none" stroke="#1b1814" strokeWidth={24} />

        {/* Top hanging lianas & foliage canopy arch */}
        <HangingLianas color="#101a13" accent="#253b27" />
        <path d="M -240 -140 L 1320 -140 L 1320 120 Q 960 220 740 90 Q 480 180 240 80 Q 40 210 -240 120 Z" fill="#0d1a14" opacity={0.92} />

        {/* Giant dark foreground tropical leaves framing bottom corners (occluding lower frame!) */}
        <ForegroundMonsteraLeaf x={65} y={1810} scale={1.75} rot={26} fill="#0e261c" rim="#5a8c45" />
        <ForegroundMonsteraLeaf x={295} y={1910} scale={1.35} rot={42} fill="#143324" rim="#6ba34e" />
        <ForegroundMonsteraLeaf x={1010} y={1820} scale={1.7} rot={-28} fill="#0c2119" rim="#4e7d3c" />
        <ForegroundMonsteraLeaf x={810} y={1925} scale={1.25} rot={-46} fill="#122b20" rim="#5f9147" />
      </DepthFG>
    </g>
  );
};

/* =========================================================================
 * 4. ARROYO Y RÍO EN TÚNEL VEGETAL — Perspectiva en «S» (Ref. 4)
 * ========================================================================= */
export const AmazonStreamRiverV6: React.FC<{
  frame: number;
  idPrefix: string;
  widerRiver?: boolean;
  children?: React.ReactNode;
}> = ({ frame, idPrefix, widerRiver = false, children }) => {
  const rippleShift = (frame * 2.2) % 60;

  return (
    <g>
      {/* LAYER 1: BACKGROUND — Luminous misty teal clearing far back between slender trunks (Ref. 4!) */}
      <DepthBG depth={0.34}>
        <rect x={-300} y={-300} width={1680} height={2520} fill={`url(#${idPrefix}_skyRiverMist)`} />

        {/* Bright hazy focal clearing at top-center */}
        <ellipse cx={540} cy={340} rx={290} ry={340} fill="#e8faf0" opacity={0.58} />

        {/* Distant receding vertical trunks fading into teal mist */}
        {[120, 215, 290, 385, 470, 610, 695, 790, 885, 970].map((tx, i) => {
          const dist = Math.abs(tx - 540) / 450;
          return (
            <path
              key={i}
              d={`M ${tx} 1260 Q ${tx + (i % 2 === 0 ? 10 : -10)} 680 ${tx - 4} -140`}
              fill="none"
              stroke={dist < 0.35 ? '#4e8a7d' : '#1b423c'}
              strokeWidth={10 + dist * 26}
              opacity={0.42 + dist * 0.48}
            />
          );
        })}

        {/* Distant canopy arches closing the upper tunnel */}
        <path d="M -240 -140 L 420 -140 Q 410 380 260 680 L -240 820 Z" fill="#13332f" opacity={0.82} />
        <path d="M 1320 -140 L 660 -140 Q 670 380 820 680 L 1320 820 Z" fill="#13332f" opacity={0.82} />
      </DepthBG>

      {/* LAYER 2: MIDGROUND — S-curve winding stream narrowing toward horizon + Juliane wading INSIDE! */}
      <DepthMG>
        {/* Organic curved mossy riverbanks (breaking any flat horizontal horizon!) */}
        <path d="M -240 1050 Q 140 940 460 1035 L 460 2140 L -240 2140 Z" fill="#112b25" />
        <path d="M 610 1030 Q 940 925 1320 1045 L 1320 2140 L 610 2140 Z" fill="#0f2621" />
        {/* Lush midground bank ferns & bushes softening the river edges */}
        <path d="M 160 1120 Q 280 990 420 1090 Q 340 1160 200 1180 Z" fill="#1b4a3a" stroke={INK_V6} strokeWidth={4.5} />
        <path d="M 660 1100 Q 800 970 950 1085 Q 860 1160 700 1170 Z" fill="#174234" stroke={INK_V6} strokeWidth={4.5} />

        {/* Winding S-curve stream / river (strong perspective funnel!) */}
        <path
          d={
            widerRiver
              ? 'M 490 1040 C 590 1140 360 1260 440 1420 C 520 1580 220 1740 140 2060 L 960 2060 C 900 1740 700 1560 660 1400 C 620 1260 670 1140 590 1040 Z'
              : 'M 510 1040 C 580 1130 430 1240 480 1390 C 530 1540 310 1700 240 2060 L 860 2060 C 810 1720 660 1540 620 1390 C 585 1250 640 1130 570 1040 Z'
          }
          fill={`url(#${idPrefix}_riverTeal)`}
          stroke={INK_V6}
          strokeWidth={6}
        />

        {/* Animated shimmering horizontal reflections on water surface (narrower at top, wider near camera!) */}
        {Array.from({ length: 12 }).map((_, r) => {
          const ry = 1090 + r * 72 + (rippleShift * (0.3 + r * 0.08)) % 45;
          const rw = 36 + r * 24;
          const rx = 535 + Math.sin(r * 0.9) * (18 + r * 4);
          return (
            <ellipse
              key={r}
              cx={rx}
              cy={ry}
              rx={rw}
              ry={3.5 + r * 0.4}
              fill="#a3e3d8"
              opacity={0.34 - r * 0.015}
            />
          );
        })}

        {/* Submerged mossy river stones */}
        <ellipse cx={395} cy={1590} rx={42} ry={16} fill="#1f3834" stroke={INK_V6} strokeWidth={4} />
        <ellipse cx={720} cy={1460} rx={36} ry={14} fill="#1f3834" stroke={INK_V6} strokeWidth={4} />

        {/* Characters & props live RIGHT HERE inside the stream! */}
        {children}

        <AtmosphereParticlesV6 frame={frame} mode="riverMotes" />
      </DepthMG>

      {/* LAYER 3: FOREGROUND — Asymmetric lush dark overhanging fronds creating a true organic tunnel (Ref. 4!) */}
      <DepthFG depth={1.62}>
        {/* Left riverbank dark framing palms & monstera (varied heights/angles — ZERO mirror symmetry!) */}
        <path d="M -180 1240 Q 90 1080 280 1210 Q 140 1210 -20 1320 Z" fill="#0c261e" stroke={INK_V6} strokeWidth={5} />
        <ForegroundMonsteraLeaf x={-10} y={1450} scale={1.65} rot={48} fill="#081b15" rim="#44a36b" />
        <ForegroundMonsteraLeaf x={115} y={1870} scale={1.9} rot={20} fill="#071712" rim="#3c8f5e" />

        {/* Right riverbank dark framing palms & monstera */}
        <path d="M 1260 1100 Q 970 970 790 1120 Q 930 1110 1110 1210 Z" fill="#0b241c" stroke={INK_V6} strokeWidth={5} />
        <ForegroundMonsteraLeaf x={1095} y={1360} scale={1.55} rot={-52} fill="#091d17" rim="#48a86f" />
        <ForegroundMonsteraLeaf x={1020} y={1790} scale={1.8} rot={-32} fill="#071712" rim="#3c8f5e" />

        {/* Top overhanging palm silhouette framing */}
        <HangingLianas color="#071411" accent="#14332a" />
      </DepthFG>
    </g>
  );
};

/* =========================================================================
 * 5. CABAÑA DE LOS TRABAJADORES & 6. ESTACIÓN CIENTÍFICA PANGUANA (Ref. 5)
 * ========================================================================= */
export const RiverCabinV6: React.FC<{
  frame: number;
  idPrefix: string;
  variant?: 'workersCabin' | 'panguana';
  night?: boolean;
  showBoat?: boolean;
  children?: React.ReactNode;
}> = ({ frame, idPrefix, variant = 'workersCabin', night = false, showBoat = true, children }) => {
  const isPanguana = variant === 'panguana';
  const waterWave = Math.sin(frame * 0.08) * 6;

  return (
    <g>
      {/* LAYER 1: BACKGROUND — Towering misty Amazonian canopy bathed in golden haze (Ref. 5!) */}
      <DepthBG depth={0.34}>
        <rect
          x={-300}
          y={-300}
          width={1680}
          height={2520}
          fill={night ? '#141e21' : `url(#${idPrefix}_skyGoldenHaze)`}
        />

        {/* Soft low-contrast billowing rainforest crowns receding into golden mist (ZERO geometric circles!) */}
        <g opacity={night ? 0.52 : 0.78}>
          {/* Far misty emergent forest ridge */}
          <path
            d="M -260 760 C -140 620 20 560 150 610 C 230 480 410 470 500 565 C 580 440 770 460 850 570 C 960 490 1160 520 1340 660 L 1340 1240 L -260 1240 Z"
            fill={night ? '#1c2e2b' : '#a8b88d'}
          />
          {/* Closer misty canopy layer with varied crown silhouettes */}
          <path
            d="M -260 960 C -90 800 90 740 240 810 C 340 700 520 710 640 815 C 760 690 960 715 1090 820 C 1180 760 1280 780 1340 840 L 1340 1420 L -260 1420 Z"
            fill={night ? '#152621' : '#71855b'}
          />
          <PalmSilhouette x={890} y={1080} scale={1.15} fill={night ? '#12211d' : '#586e46'} opacity={0.85} />
          <PalmSilhouette x={210} y={1100} scale={1.0} fill={night ? '#12211d' : '#5c7349'} opacity={0.82} flip />
        </g>

        {/* Warm atmospheric mist veil separating BG forest from cabin */}
        {!night && <rect x={-300} y={560} width={1680} height={820} fill={`url(#${idPrefix}_mistVeil)`} opacity={0.62} />}
      </DepthBG>

      {/* LAYER 2: MIDGROUND — Thatched cabin on stilts, wooden pier, reflective river & boat (Ref. 5!) */}
      <DepthMG>
        {/* Riverbank grass & water surface */}
        <path d="M -240 1160 L 1320 1160 L 1320 1360 L -240 1360 Z" fill={night ? '#16261e' : '#3a4f2d'} />
        <rect
          x={-240}
          y={1320}
          width={1560}
          height={820}
          fill={night ? '#0d1b1e' : `url(#${idPrefix}_riverGolden)`}
          stroke={INK_V6}
          strokeWidth={5}
        />

        {/* Warm rippled reflection of the cabin on the river water! */}
        <g opacity={night ? 0.25 : 0.42} transform={`translate(${waterWave * 0.5}, 0)`}>
          <polygon points="340,1360 760,1360 730,1740 370,1740" fill={night ? '#3b4a42' : '#9e7442'} />
          {Array.from({ length: 10 }).map((_, i) => (
            <line
              key={i}
              x1={320 - i * 14}
              y1={1395 + i * 38}
              x2={790 + i * 16}
              y2={1395 + i * 38}
              stroke={night ? '#63807c' : '#e6c281'}
              strokeWidth={4}
              opacity={0.45 - i * 0.03}
            />
          ))}
        </g>

        {/* Wooden Stilts & Pier Bridge */}
        <g stroke={INK_V6} strokeWidth={5.5}>
          {[220, 310, 400, 480, 580, 680, 770].map((px, i) => (
            <rect key={i} x={px} y={1185} width={16} height={195} fill="#4d3522" />
          ))}
          {/* Pier deck & railing */}
          <rect x={140} y={1210} width={340} height={18} fill={`url(#${idPrefix}_wood)`} />
          <line x1={140} y1={1158} x2={470} y2={1158} stroke="#6e4b30" strokeWidth={8} />
          {[160, 230, 300, 370, 440].map((rx, i) => (
            <line key={i} x1={rx} y1={1158} x2={rx} y2={1210} stroke="#593c26" strokeWidth={7} />
          ))}
        </g>

        {/* Main Stilt Cabin / Panguana Research Station */}
        <g transform="translate(560, 1080)">
          {/* Wooden cabin walls */}
          <rect x={-195} y={-60} width={390} height={180} fill={`url(#${idPrefix}_wood)`} stroke={INK_V6} strokeWidth={7} />
          {/* Doorway with warm lantern glow inside */}
          <rect x={-52} y={-20} width={88} height={140} fill={night ? '#3d2c1b' : '#2c2015'} stroke={INK_V6} strokeWidth={6} />
          <circle cx={-8} cy={22} r={14} fill="#ffd678" opacity={night ? 0.92 : 0.65} />
          <circle cx={-8} cy={22} r={34} fill="#ffcf6b" opacity={night ? 0.34 : 0.16} />
          {/* Cabin windows */}
          <rect x={68} y={-8} width={86} height={64} rx={4} fill={night ? '#e8b95b' : '#3b2e21'} stroke={INK_V6} strokeWidth={5.5} />
          <rect x={-158} y={-8} width={76} height={64} rx={4} fill={night ? '#e8b95b' : '#3b2e21'} stroke={INK_V6} strokeWidth={5.5} />
          {/* Porch railing */}
          <rect x={-215} y={88} width={430} height={36} fill="none" stroke="#593c26" strokeWidth={8} />
          {/* Steep pitched thatched palm roof (Ref. 5!) */}
          <polygon
            points="-265,-42 0,-278 265,-42 238,-22 -238,-22"
            fill={`url(#${idPrefix}_thatch)`}
            stroke={INK_V6}
            strokeWidth={8}
            strokeLinejoin="round"
          />
          {/* Panguana Scientific Station Wooden Sign (mounted cleanly high on thatched gable!) */}
          {isPanguana && (
            <g transform="translate(-148, -162)">
              <rect x={0} y={0} width={296} height={46} rx={6} fill="#3d2b1d" stroke={INK_V6} strokeWidth={5} />
              <text x={148} y={31} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={800} fontSize={23} letterSpacing={2} fill="#f2e4c4">
                PANGUANA · PERÚ
              </text>
            </g>
          )}
        </g>

        {/* Wooden dugout boat / canoe moored on river */}
        {showBoat && (
          <g transform={`translate(${620 + waterWave}, ${1445 + Math.cos(frame * 0.09) * 3})`}>
            <path d="M -110 0 Q 0 42 110 0 L 92 26 Q 0 54 -92 26 Z" fill="#5c3e26" stroke={INK_V6} strokeWidth={6} />
            <ellipse cx={0} cy={36} rx={124} ry={12} fill="none" stroke="rgba(240,214,165,0.45)" strokeWidth={3} />
          </g>
        )}

        {/* Characters live RIGHT HERE in midground! */}
        {children}

        <AtmosphereParticlesV6 frame={frame} mode={night ? 'nightFireflies' : 'goldenHaze'} />
      </DepthMG>

      {/* LAYER 3: FOREGROUND — Dark overhanging branches, palms & vines framing all corners (Ref. 5!) */}
      <DepthFG depth={1.58}>
        {/* Upper-left dark palm fronds & trunk */}
        <path d="M -220 1420 L -220 -160 L 140 -160 Q 70 420 20 960 Q -40 1240 -220 1420 Z" fill="#0d1c13" />
        <ForegroundMonsteraLeaf x={35} y={540} scale={1.45} rot={62} fill="#0e2116" rim="#6b8f48" />
        <ForegroundMonsteraLeaf x={10} y={1780} scale={1.7} rot={32} fill="#0b1a12" rim="#5b7d3d" />

        {/* Upper-right mossy overhanging tree branch with hanging vines */}
        <path d="M 1300 -140 L 1300 720 Q 1060 520 960 220 Q 880 20 680 -140 Z" fill="#121f14" stroke={INK_V6} strokeWidth={8} />
        <path d="M 980 240 Q 960 440 990 620 M 890 120 Q 875 310 895 480" fill="none" stroke="#2c3d22" strokeWidth={7} opacity={0.78} />
        <ForegroundMonsteraLeaf x={1050} y={1760} scale={1.72} rot={-30} fill="#0b1a12" rim="#5b7d3d" />
      </DepthFG>
    </g>
  );
};
