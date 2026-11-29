import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Camera2D, ParallaxLayer } from '../../components/Camera2D';
import { CharacterRigV3 } from '../../v3/CharacterRigV3';
import { BankersLamp90s, Car90sV3, OrganicTreeV3, WallClock90s } from '../../v3/EnvironmentPropsV3';
import { DustMotesL6, INK_V3, MaterialDefsV3 } from '../../v3/MaterialTextures';

const W = 1080;
const H = 1920;

// =============================================================================
// ESCENA 01 — HOOK: WHEELER SALE DEL BANCO BAÑADO EN LIMÓN Y SONRÍE AL CCTV
// Frames 0..161 (dur = 161)
// =============================================================================
export const Scene01BankExitHook: React.FC = () => {
  const frame = useCurrentFrame();
  const walkP = frame * 0.24;
  const wheelerX = interpolate(frame, [0, 85, 161], [340, 540, 565], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const stopped = frame >= 86;
  const recBlink = Math.floor(frame / 14) % 2 === 0;
  const secStr = String(8 + Math.floor(frame / 30)).padStart(2, '0');

  return (
    <Camera2D
      keys={[
        { f: 0, x: 520, y: 980, zoom: 1.04, rot: -0.6 },
        { f: 78, x: 540, y: 950, zoom: 1.24, rot: 0.4 },
        { f: 120, x: 555, y: 910, zoom: 1.48, rot: -0.3 },
        { f: 161, x: 560, y: 890, zoom: 1.62, rot: 0.2 },
      ]}
      punches={[
        { f: 42, deltaZoom: 0.12, dur: 24 },
        { f: 92, deltaZoom: 0.16, dur: 28 },
      ]}
      vignette={0.28}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <MaterialDefsV3 prefix="s1" />
        <defs>
          <linearGradient id="s1_sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6eaad8" />
            <stop offset="65%" stopColor="#b9dcf2" />
            <stop offset="100%" stopColor="#f5e6cc" />
          </linearGradient>
          <linearGradient id="s1_marbleCol" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f7f1e3" />
            <stop offset="55%" stopColor="#e5d9c3" />
            <stop offset="100%" stopColor="#bfa98e" />
          </linearGradient>
        </defs>

        {/* L0: Sky & distant city skyline */}
        <ParallaxLayer depth={0.25}>
          <rect x={-180} y={-180} width={W + 360} height={H + 360} fill="url(#s1_sky)" />
          <g opacity={0.42} fill="#89a5bc">
            <rect x={-80} y={560} width={150} height={600} />
            <rect x={95} y={480} width={180} height={680} />
            <rect x={850} y={510} width={170} height={650} />
            <rect x={1010} y={580} width={140} height={580} />
          </g>
          {/* Soft painterly clouds */}
          <g fill="rgba(255,253,245,0.82)">
            <ellipse cx={210 + frame * 0.25} cy={220} rx={170} ry={46} />
            <ellipse cx={860 + frame * 0.18} cy={280} rx={190} ry={52} />
          </g>
        </ParallaxLayer>

        {/* L1-L2: Grand 1995 Pittsburgh Bank Limestone Facade */}
        <ParallaxLayer depth={0.7}>
          {/* Main bank stone building */}
          <rect x={70} y={320} width={940} height={1040} fill="url(#s1_stoneBank)" stroke={INK_V3} strokeWidth={10} />
          {/* Classical Triangular Pediment */}
          <polygon points="30,340 540,145 1050,340" fill="#dfd2bc" stroke={INK_V3} strokeWidth={10} strokeLinejoin="round" />
          <polygon points="105,322 540,178 975,322" fill="#cbbba2" stroke={INK_V3} strokeWidth={6} strokeLinejoin="round" />

          {/* Gold BANCO frieze sign */}
          <rect x={165} y={348} width={750} height={116} rx={8} fill="#2d3a4a" stroke={INK_V3} strokeWidth={8} />
          <rect x={180} y={362} width={720} height={88} rx={4} fill="none" stroke="#e5b842" strokeWidth={4} />
          <text
            x={540}
            y={430}
            textAnchor="middle"
            fontFamily="Georgia, serif"
            fontWeight={900}
            fontSize={72}
            letterSpacing={16}
            fill="#f5cf5b"
            stroke={INK_V3}
            strokeWidth={3}
          >
            BANCO
          </text>

          {/* Grand Fluted Columns */}
          {[125, 250, 830, 955].map((cx, i) => (
            <g key={i} transform={`translate(${cx}, 468)`}>
              <rect x={-38} y={0} width={76} height={860} fill="url(#s1_marbleCol)" stroke={INK_V3} strokeWidth={8} />
              <line x1={-16} y1={16} x2={-16} y2={844} stroke="rgba(120,96,70,0.35)" strokeWidth={4} />
              <line x1={0} y1={16} x2={0} y2={844} stroke="rgba(120,96,70,0.35)" strokeWidth={4} />
              <line x1={16} y1={16} x2={16} y2={844} stroke="rgba(120,96,70,0.35)" strokeWidth={4} />
              <rect x={-50} y={-18} width={100} height={30} rx={4} fill="#ece2ce" stroke={INK_V3} strokeWidth={7} />
              <rect x={-52} y={836} width={104} height={34} rx={4} fill="#d6c6ae" stroke={INK_V3} strokeWidth={7} />
            </g>
          ))}

          {/* Deep Bank Entryway & Open Brass/Glass Doors */}
          <rect x={335} y={530} width={410} height={780} fill="#2c2420" stroke={INK_V3} strokeWidth={9} />
          {/* Warm interior bank glow behind doorway */}
          <rect x={352} y={548} width={376} height={748} fill="#7d5838" opacity={0.55} />
          {/* Swing glass/wood doors pushed open */}
          <path d="M 340 540 L 420 578 L 420 1280 L 340 1300 Z" fill="#5e3a22" stroke={INK_V3} strokeWidth={7} />
          <path d="M 740 540 L 660 578 L 660 1280 L 740 1300 Z" fill="#5e3a22" stroke={INK_V3} strokeWidth={7} />

          {/* Corner Mounted 1995 CCTV Camera looking straight at Wheeler! */}
          <g transform="translate(882, 515) rotate(22)">
            <rect x={-10} y={-10} width={58} height={16} fill="#5c6470" stroke={INK_V3} strokeWidth={5} />
            <rect x={-88} y={-24} width={96} height={48} rx={10} fill="#e6e9ed" stroke={INK_V3} strokeWidth={7} />
            <rect x={-104} y={-16} width={22} height={32} rx={4} fill="#252a33" stroke={INK_V3} strokeWidth={6} />
            <circle cx={-74} cy={-10} r={6} fill={recBlink ? '#ff3333' : '#781d1d'} />
          </g>

          {/* Marble Steps & Sidewalk */}
          <rect x={-120} y={1310} width={W + 240} height={60} fill="#d9cebc" stroke={INK_V3} strokeWidth={8} />
          <rect x={-120} y={1370} width={W + 240} height={68} fill="#c7b9a5" stroke={INK_V3} strokeWidth={8} />
          <rect x={-120} y={1438} width={W + 240} height={660} fill="#9e9990" stroke={INK_V3} strokeWidth={8} />
          <rect x={-120} y={1438} width={W + 240} height={46} fill="url(#s1_aoDown)" />

          {/* Lush organic trees peeking at edges (ZERO triangles!) */}
          <OrganicTreeV3 x={-25} y={1435} scale={0.92} season="green" />
          <OrganicTreeV3 x={1105} y={1435} scale={0.92} season="green" />
        </ParallaxLayer>

        {/* L3-L4: HERO CHARACTER — MCARTHUR WHEELER strutting out glistening with lemon juice! */}
        <ParallaxLayer depth={1.0}>
          {/* Classic brown canvas cash bag in Wheeler's left hand */}
          <g transform={`translate(${wheelerX - 110}, ${1415 + Math.sin(walkP) * 8}) rotate(${stopped ? -4 : Math.sin(walkP) * 9})`}>
            <path
              d="M -38 -18 C -58 20 -52 92 0 96 C 52 92 58 20 38 -18 Z"
              fill="#d9bc8c"
              stroke={INK_V3}
              strokeWidth={8}
            />
            <path d="M -24 -20 L -32 -46 L 32 -46 L 24 -20 Z" fill="#c4a26e" stroke={INK_V3} strokeWidth={7} />
            <line x1={-28} y1={-20} x2={28} y2={-20} stroke="#8a5a32" strokeWidth={8} strokeLinecap="round" />
            <text x={0} y={56} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={54} fill="#3f6e3a">
              $
            </text>
          </g>

          <CharacterRigV3
            role="wheeler"
            x={wheelerX}
            y={1495}
            scale={1.48}
            pose={stopped ? 'stand' : 'strut'}
            walkPhase={walkP}
            expr={frame < 84 ? 'arrogantSmirk' : 'euphoric'}
            lookX={frame < 75 ? 3 : 0}
            lookY={frame < 75 ? -2 : -5}
            headTilt={stopped ? -6 : 4}
            lemonJuice={true}
            idPrefix="s1w"
            seed={11}
          />

          {/* Sparkles around Wheeler's "invisible" lemon-coated face */}
          {frame > 34 && (
            <g opacity={0.85}>
              {[
                { x: wheelerX - 145, y: 845, r: 16 },
                { x: wheelerX + 150, y: 890, r: 20 },
                { x: wheelerX + 115, y: 760, r: 13 },
              ].map((sp, i) => {
                const s = 0.65 + 0.45 * Math.sin(frame * 0.22 + i * 2.1);
                return (
                  <path
                    key={i}
                    transform={`translate(${sp.x}, ${sp.y}) scale(${s})`}
                    d={`M 0 ${-sp.r} Q 0 0 ${sp.r} 0 Q 0 0 0 ${sp.r} Q 0 0 ${-sp.r} 0 Q 0 0 0 ${-sp.r} Z`}
                    fill="#fff7a8"
                    stroke={INK_V3}
                    strokeWidth={3.5}
                  />
                );
              })}
            </g>
          )}
        </ParallaxLayer>

        {/* L5: Foreground Silhouetted Security/Camera Frame Corners (depth = 1.32) */}
        <ParallaxLayer depth={1.32}>
          <g opacity={0.92}>
            <path d="M -80 1120 L 115 1175 L 95 1390 L -80 1440 Z" fill="#1e1c21" stroke={INK_V3} strokeWidth={8} />
            <circle cx={102} cy={1282} r={54} fill="#2c313d" stroke={INK_V3} strokeWidth={8} />
            <circle cx={102} cy={1282} r={28} fill="#141821" />
            <path d="M 1160 1120 L 965 1175 L 985 1390 L 1160 1440 Z" fill="#1e1c21" stroke={INK_V3} strokeWidth={8} />
            <circle cx={978} cy={1282} r={54} fill="#2c313d" stroke={INK_V3} strokeWidth={8} />
            <circle cx={978} cy={1282} r={28} fill="#141821" />
          </g>
        </ParallaxLayer>

        {/* L6: Subtle Sunbeam + Floating Dust + Authentic 1995 CCTV REC HUD */}
        <polygon points="0,0 520,0 1080,1260 440,1260" fill="url(#s1_sunShaft)" opacity={0.45} />
        <DustMotesL6 frame={frame} count={14} />

        {/* Subtle CCTV Corner Reticles & REC indicator */}
        <g opacity={interpolate(frame, [70, 95], [0.22, 0.92], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}>
          <path d="M 76 155 L 76 95 L 145 95" fill="none" stroke="#ffffff" strokeWidth={6} />
          <path d="M 1004 155 L 1004 95 L 935 95" fill="none" stroke="#ffffff" strokeWidth={6} />
          <path d="M 76 1765 L 76 1825 L 145 1825" fill="none" stroke="#ffffff" strokeWidth={6} />
          <path d="M 1004 1765 L 1004 1825 L 935 1825" fill="none" stroke="#ffffff" strokeWidth={6} />
          <rect x={92} y={114} width={166} height={54} rx={10} fill="rgba(18,16,18,0.72)" />
          <circle cx={124} cy={141} r={12} fill={recBlink ? '#ff3b30' : '#6e1915'} />
          <text x={148} y={152} fontFamily="monospace" fontWeight={900} fontSize={32} fill="#ffffff">
            REC
          </text>
          <text x={988} y={150} textAnchor="end" fontFamily="monospace" fontWeight={700} fontSize={26} fill="#fff8dc">
            19-04-1995 14:12:{secStr}
          </text>
        </g>
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 02 — PITTSBURGH, ABRIL DE 1995 (PANORAMA CON PUENTES AMARILLOS)
// Frames 161..236 (dur = 75)
// =============================================================================
export const Scene02Pittsburgh1995: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titlePop = spring({ frame: frame - 4, fps, config: { damping: 14, stiffness: 210 } });

  return (
    <Camera2D
      keys={[
        { f: 0, x: 430, y: 940, zoom: 1.08, rot: -0.4 },
        { f: 75, x: 650, y: 965, zoom: 1.32, rot: 0.4 },
      ]}
      vignette={0.22}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <MaterialDefsV3 prefix="s2" />
        <defs>
          <linearGradient id="s2_sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3572b0" />
            <stop offset="48%" stopColor="#82b8de" />
            <stop offset="78%" stopColor="#f7cf92" />
            <stop offset="100%" stopColor="#f5ad78" />
          </linearGradient>
          <linearGradient id="s2_river" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#467aa6" />
            <stop offset="50%" stopColor="#2f5880" />
            <stop offset="100%" stopColor="#1e3b59" />
          </linearGradient>
        </defs>

        {/* L0: Golden-Hour Pittsburgh Sky + Clouds */}
        <ParallaxLayer depth={0.2}>
          <rect x={-220} y={-180} width={W + 440} height={H + 360} fill="url(#s2_sky)" />
          <circle cx={870} cy={620} r={140} fill="rgba(255,244,194,0.45)" />
          <g fill="rgba(255,250,240,0.84)">
            <ellipse cx={160 + frame * 0.6} cy={360} rx={220} ry={58} />
            <ellipse cx={760 + frame * 0.4} cy={420} rx={260} ry={66} />
          </g>
        </ParallaxLayer>

        {/* L1: Distant Pittsburgh Hills & Downtown Skyline */}
        <ParallaxLayer depth={0.45}>
          <path d="M -220 1120 Q 180 940 580 1060 T 1340 1020 L 1340 1320 L -220 1320 Z" fill="#5e7894" />
          {/* Iconic Pittsburgh Skyline Silhouettes (PPG Glass Spire, US Steel Tower, Gulf Tower) */}
          <g stroke={INK_V3} strokeWidth={6} strokeLinejoin="round">
            <rect x={-40} y={760} width={115} height={440} fill="#7d8ea3" />
            <rect x={95} y={640} width={96} height={560} fill="#a3826c" />
            <polygon points="95,640 143,580 191,640" fill="#a3826c" />
            <rect x={220} y={710} width={130} height={490} fill="#6f8096" />
            <rect x={375} y={530} width={155} height={670} fill="#4a586b" />
            {/* PPG Place Gothic Glass Spire */}
            <rect x={560} y={615} width={128} height={585} fill="#88b2cf" />
            <polygon points="560,615 588,525 616,615" fill="#9bc5e2" />
            <polygon points="602,615 624,505 646,615" fill="#b3d7f0" />
            <polygon points="632,615 660,525 688,615" fill="#9bc5e2" />
            <rect x={715} y={670} width={125} height={530} fill="#8d786a" />
            <rect x={865} y={580} width={145} height={620} fill="#5c6f85" />
            <rect x={1035} y={730} width={135} height={470} fill="#738499" />
          </g>
          {/* Warm window grid sparkles */}
          <g fill="#ffe9a8" opacity={0.62}>
            {Array.from({ length: 24 }).map((_, i) => (
              <rect key={i} x={392 + (i % 4) * 32} y={570 + Math.floor(i / 4) * 52} width={14} height={24} rx={2} />
            ))}
          </g>
        </ParallaxLayer>

        {/* L2: Allegheny River with Animated Shimmer */}
        <ParallaxLayer depth={0.7}>
          <rect x={-220} y={1185} width={W + 440} height={820} fill="url(#s2_river)" stroke={INK_V3} strokeWidth={7} />
          {/* Golden water reflections */}
          {Array.from({ length: 16 }).map((_, i) => (
            <rect
              key={i}
              x={((i * 145 + frame * (i % 2 === 0 ? 1.4 : -1.1)) % 1300) - 120}
              y={1240 + (i % 6) * 86}
              width={110 + (i % 3) * 45}
              height={10}
              rx={5}
              fill={i % 3 === 0 ? 'rgba(255,224,130,0.45)' : 'rgba(180,224,255,0.28)'}
            />
          ))}
        </ParallaxLayer>

        {/* L3: ICONIC PITTSBURGH YELLOW STEEL ARCH BRIDGE */}
        <ParallaxLayer depth={0.92}>
          {/* Bridge Stone Piers */}
          <rect x={125} y={1150} width={68} height={310} fill="#b8aa95" stroke={INK_V3} strokeWidth={7} />
          <rect x={885} y={1150} width={68} height={310} fill="#b8aa95" stroke={INK_V3} strokeWidth={7} />
          {/* Yellow Tied-Arch Truss */}
          <path d="M -180 1165 L 1260 1165" stroke="#e6b822" strokeWidth={28} />
          <path d="M -180 1152 L 1260 1152" stroke={INK_V3} strokeWidth={6} />
          <path d="M -180 1180 L 1260 1180" stroke={INK_V3} strokeWidth={7} />
          <path
            d="M 158 1155 Q 540 825 922 1155"
            fill="none"
            stroke="#f2c42c"
            strokeWidth={22}
            strokeLinecap="round"
          />
          <path d="M 158 1146 Q 540 816 922 1146" fill="none" stroke={INK_V3} strokeWidth={6} />
          <path d="M 158 1166 Q 540 836 922 1166" fill="none" stroke={INK_V3} strokeWidth={6} />
          {/* Vertical Suspender Cables */}
          {[240, 315, 390, 465, 540, 615, 690, 765, 840].map((bx, i) => {
            const t = (bx - 158) / (922 - 158);
            const archY = 1155 - Math.sin(t * Math.PI) * 165;
            return <line key={i} x1={bx} y1={archY} x2={bx} y2={1152} stroke="#d49e15" strokeWidth={6} />;
          })}
          {/* Tiny 90s cars gliding across the bridge! */}
          <g transform={`translate(${120 + frame * 5.2}, 1150) scale(0.24)`}>
            <Car90sV3 x={0} y={0} color="#c94438" />
          </g>
          <g transform={`translate(${940 - frame * 4.4}, 1150) scale(-0.22, 0.22)`}>
            <Car90sV3 x={0} y={0} color="#3a6b8c" />
          </g>
        </ParallaxLayer>

        {/* L4-L5: Lush Riverbank Foliage Foreground (ZERO triangle trees!) */}
        <ParallaxLayer depth={1.25}>
          <path d="M -220 1540 Q 220 1445 520 1560 T 1320 1510 L 1320 2060 L -220 2060 Z" fill="#2d5939" stroke={INK_V3} strokeWidth={9} />
          <OrganicTreeV3 x={70} y={1630} scale={1.15} season="green" />
          <OrganicTreeV3 x={980} y={1620} scale={1.2} season="green" />
        </ParallaxLayer>

        {/* L6: Vintage Documentary Plaque + Golden Motes */}
        <DustMotesL6 frame={frame} count={12} color="rgba(255,242,190,0.65)" />
        <g transform={`translate(540, ${295 + (1 - titlePop) * -70}) scale(${0.86 + 0.14 * titlePop})`}>
          <rect x={-355} y={-92} width={710} height={184} rx={22} fill="rgba(24,26,34,0.9)" stroke="#f2c42c" strokeWidth={6} />
          <text
            x={0}
            y={-12}
            textAnchor="middle"
            fontFamily="Georgia, serif"
            fontWeight={900}
            fontSize={70}
            letterSpacing={8}
            fill="#ffffff"
          >
            PITTSBURGH
          </text>
          <text
            x={0}
            y={56}
            textAnchor="middle"
            fontFamily="Arial, sans-serif"
            fontWeight={700}
            fontSize={42}
            letterSpacing={4}
            fill="#f5cf5b"
          >
            Abril de 1995
          </text>
        </g>
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 03 — INTERIOR DEL BANCO 1 (PILOT STILL #1 — REFERENCIA ARQUITECTÓNICA)
// Frames 236..411 (dur = 175)
// =============================================================================
export const Scene03BankInterior: React.FC = () => {
  const frame = useCurrentFrame();
  const recOn = Math.floor(frame / 16) % 2 === 0;
  const wheelerTalk = frame > 45 && frame < 115;

  return (
    <Camera2D
      keys={[
        { f: 0, x: 540, y: 970, zoom: 1.02, rot: -0.3 },
        { f: 82, x: 500, y: 940, zoom: 1.24, rot: 0.3 },
        { f: 175, x: 465, y: 920, zoom: 1.46, rot: -0.2 },
      ]}
      punches={[
        { f: 98, deltaZoom: 0.14, dur: 26 }, // "Sin máscara, sin gorra, sin nada"
      ]}
      vignette={0.26}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <MaterialDefsV3 prefix="s3" />
        <defs>
          <linearGradient id="s3_floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d9cbb8" />
            <stop offset="100%" stopColor="#a89882" />
          </linearGradient>
        </defs>

        {/* L0-L1: Classical 1995 Bank Lobby Walls, Tall Arched Windows & Cornice */}
        <ParallaxLayer depth={0.55}>
          <rect x={-160} y={-120} width={W + 320} height={1440} fill="url(#s3_stoneBank)" />
          {/* Decorative Upper Crown Molding */}
          <rect x={-160} y={130} width={W + 320} height={44} fill="#8a5a34" stroke={INK_V3} strokeWidth={7} />
          <rect x={-160} y={174} width={W + 320} height={18} fill="#d6b25e" stroke={INK_V3} strokeWidth={5} />

          {/* Tall Arched Sunlit Bank Windows (Left & Center-Right) */}
          {[95, 585].map((wx, i) => (
            <g key={i} transform={`translate(${wx}, 250)`}>
              <path
                d="M 0 110 A 130 110 0 0 1 260 110 L 260 660 L 0 660 Z"
                fill="#c7e5f7"
                stroke="#6b4426"
                strokeWidth={14}
              />
              <line x1={130} y1={0} x2={130} y2={660} stroke="#6b4426" strokeWidth={10} />
              <line x1={0} y1={240} x2={260} y2={240} stroke="#6b4426" strokeWidth={10} />
              <line x1={0} y1={450} x2={260} y2={450} stroke="#6b4426" strokeWidth={10} />
            </g>
          ))}

          {/* Grand Interior Marble Columns */}
          {[12, 465, 975].map((cx, i) => (
            <g key={i} transform={`translate(${cx}, 188)`}>
              <rect x={-36} y={0} width={72} height={1060} fill="#ede3d2" stroke={INK_V3} strokeWidth={8} />
              <line x1={-12} y1={12} x2={-12} y2={1048} stroke="rgba(120,95,70,0.3)" strokeWidth={4} />
              <line x1={12} y1={12} x2={12} y2={1048} stroke="rgba(120,95,70,0.3)" strokeWidth={4} />
              <rect x={-48} y={-8} width={96} height={28} fill="#e0d2bc" stroke={INK_V3} strokeWidth={7} />
            </g>
          ))}

          {/* Vintage Brass Chandelier + Wall Clock */}
          <g transform="translate(540, 22)">
            <line x1={0} y1={0} x2={0} y2={160} stroke="#b88c32" strokeWidth={10} />
            <ellipse cx={0} cy={165} rx={150} ry={28} fill="#d4a644" stroke={INK_V3} strokeWidth={7} />
            {[-110, 0, 110].map((lx, i) => (
              <circle key={i} cx={lx} cy={142} r={24} fill="#fff4c4" stroke={INK_V3} strokeWidth={5} />
            ))}
          </g>
          <WallClock90s x={465} y={325} scale={1.15} hourAngle={68} minAngle={155 + frame * 0.2} />

          {/* Corner CCTV Security Camera watching the robbery! */}
          <g transform="translate(925, 290) rotate(26)">
            <rect x={-8} y={-10} width={54} height={14} fill="#505864" stroke={INK_V3} strokeWidth={5} />
            <rect x={-82} y={-22} width={88} height={44} rx={10} fill="#e6e9ed" stroke={INK_V3} strokeWidth={7} />
            <rect x={-96} y={-14} width={20} height={28} rx={4} fill="#1f242c" stroke={INK_V3} strokeWidth={5} />
            <circle cx={-68} cy={-8} r={6} fill={recOn ? '#ff3333' : '#631919'} />
          </g>
        </ParallaxLayer>

        {/* L2: Polished Checkered Marble Floor & Rear Teller Counter Wall */}
        <ParallaxLayer depth={0.85}>
          <rect x={-160} y={1180} width={W + 320} height={860} fill="url(#s3_floor)" stroke={INK_V3} strokeWidth={8} />
          {/* Perspective Marble Tile Lines */}
          {[-200, 40, 280, 540, 800, 1040, 1280].map((tx, i) => (
            <line key={i} x1={540 + (tx - 540) * 0.52} y1={1180} x2={tx} y2={1940} stroke="rgba(90,74,58,0.28)" strokeWidth={4} />
          ))}
          {[1270, 1390, 1540, 1720].map((ty, i) => (
            <line key={i} x1={-160} y1={ty} x2={W + 160} y2={ty} stroke="rgba(90,74,58,0.24)" strokeWidth={4} />
          ))}

          {/* Back Mahogany Teller Booth Backdrop & Brass Bars */}
          <rect x={545} y={640} width={520} height={540} fill="url(#s3_woodPanel)" stroke={INK_V3} strokeWidth={8} />
          <rect x={580} y={690} width={450} height={420} fill="#e8ddc9" stroke={INK_V3} strokeWidth={7} />
          {/* Brass Vertical Security Bars behind teller */}
          {Array.from({ length: 9 }).map((_, b) => (
            <line key={b} x1={610 + b * 48} y1={690} x2={610 + b * 48} y2={1110} stroke="#c99e3a" strokeWidth={8} />
          ))}
          {/* Brass Plaque: CAJA 1 */}
          <rect x={715} y={625} width={180} height={54} rx={8} fill="#25382e" stroke="#e0b84c" strokeWidth={5} />
          <text x={805} y={663} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={32} fill="#f5d56b">
            CAJA 1
          </text>
        </ParallaxLayer>

        {/* L3-L4: SHOCKED TELLER behind counter + UNMASKED MCARTHUR WHEELER in front! */}
        <ParallaxLayer depth={1.0}>
          {/* Teller (standing behind counter with behindDesk=true — ZERO floating legs!) */}
          <CharacterRigV3
            role="teller"
            x={820}
            y={1125}
            scale={1.16}
            flip={true}
            pose="handsHead"
            behindDesk={true}
            expr="extremeShock"
            sweat={true}
            lookX={-3}
            idPrefix="s3t"
            seed={32}
          />

          {/* Rich Mahogany Teller Counter Front Slab (covers lower teller cleanly — ZERO clipping!) */}
          <rect x={515} y={1085} width={600} height={310} rx={8} fill="url(#s3_woodPanel)" stroke={INK_V3} strokeWidth={9} />
          {/* Polished Cream Marble Counter Top */}
          <rect x={495} y={1058} width={635} height={40} rx={8} fill="#f0e7d8" stroke={INK_V3} strokeWidth={8} />
          {/* Classic Green Banker's Lamp + Stacks of 1995 Dollar Bills on Counter */}
          <BankersLamp90s x={975} y={1060} scale={0.95} glow={true} />
          <g transform="translate(650, 1056)">
            <rect x={-52} y={-28} width={96} height={28} rx={4} fill="#5fa157" stroke={INK_V3} strokeWidth={5} />
            <rect x={-18} y={-28} width={28} height={28} fill="#e8cf74" stroke={INK_V3} strokeWidth={4} />
            <rect x={-32} y={-54} width={96} height={28} rx={4} fill="#6eb565" stroke={INK_V3} strokeWidth={5} />
            <rect x={2} y={-54} width={28} height={28} fill="#e8cf74" stroke={INK_V3} strokeWidth={4} />
          </g>

          {/* Velvet Brass Stanchion Rope in foreground left */}
          <g transform="translate(86, 1375)">
            <rect x={-10} y={-240} width={20} height={240} fill="#d6a844" stroke={INK_V3} strokeWidth={6} />
            <circle cx={0} cy={-248} r={22} fill="#e6bc55" stroke={INK_V3} strokeWidth={6} />
            <ellipse cx={0} cy={4} rx={42} ry={14} fill="#b88c32" stroke={INK_V3} strokeWidth={6} />
            <path d="M 10 -205 Q 115 -140 220 -205" fill="none" stroke="#9e2424" strokeWidth={18} strokeLinecap="round" />
            <path d="M 10 -205 Q 115 -140 220 -205" fill="none" stroke={INK_V3} strokeWidth={4} />
          </g>

          {/* MCARTHUR WHEELER standing boldly with UNCOVERED lemon-shining face + open cash bag (non-graphic storytelling!) */}
          <CharacterRigV3
            role="wheeler"
            x={335}
            y={1445}
            scale={1.32}
            pose="stand"
            expr={wheelerTalk ? 'talking' : 'arrogantSmirk'}
            lookX={4}
            lookY={-1}
            lemonJuice={true}
            idPrefix="s3w"
            seed={31}
          />

          {/* Bold diegetic callout pointing at Wheeler's uncovered face when audio says "Sin máscara, sin gorra, sin nada" */}
          {frame >= 96 && (
            <g transform="translate(385, 765)">
              <rect x={-215} y={-42} width={430} height={82} rx={18} fill="#fff8d6" stroke={INK_V3} strokeWidth={7} />
              <text x={0} y={10} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={900} fontSize={25} fill="#a82424">
                SIN MÁSCARA · SIN GORRA
              </text>
              <path d="M -30 40 L -46 74 L -6 40 Z" fill="#fff8d6" stroke={INK_V3} strokeWidth={6} strokeLinejoin="round" />
            </g>
          )}
        </ParallaxLayer>

        {/* L6: Diagonal Golden Window Sunbeams + Floating Dust Motes */}
        <polygon points="80,240 420,240 840,1480 420,1480" fill="url(#s3_sunShaft)" opacity={0.42} />
        <polygon points="560,240 880,240 1240,1360 880,1360" fill="url(#s3_sunShaft)" opacity={0.35} />
        <DustMotesL6 frame={frame} count={16} />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 04 — SEGUNDO BANCO (SPLIT DIAGONAL: BANCO 1 vs BANCO 2)
// Frames 411..597 (dur = 186)
// =============================================================================
export const Scene04SecondBankSplit: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const splitIn = spring({ frame: frame - 36, fps, config: { damping: 14, stiffness: 170 } });
  const w1 = frame * 0.28;
  const w2 = (frame - 36) * 0.28;

  return (
    <Camera2D
      keys={[
        { f: 0, x: 480, y: 950, zoom: 1.06, rot: -0.5 },
        { f: 88, x: 560, y: 950, zoom: 1.18, rot: 0.5 },
        { f: 186, x: 540, y: 920, zoom: 1.32, rot: 0 },
      ]}
      punches={[
        { f: 40, deltaZoom: 0.14, dur: 24 },
        { f: 96, deltaZoom: 0.14, dur: 24 },
      ]}
      vignette={0.24}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <MaterialDefsV3 prefix="s4" />
        <defs>
          <clipPath id="s4_leftClip">
            <polygon points="-160,-160 660,-160 440,2080 -160,2080" />
          </clipPath>
          <clipPath id="s4_rightClip">
            <polygon points="660,-160 1240,-160 1240,2080 440,2080" />
          </clipPath>
        </defs>

        {/* LEFT PANEL: BANCO 1 (Classical Cream Limestone Facade) */}
        <g clipPath="url(#s4_leftClip)">
          <rect x={-160} y={-160} width={W + 320} height={H + 320} fill="#9bc7e8" />
          <rect x={-60} y={340} width={660} height={1060} fill="url(#s4_stoneBank)" stroke={INK_V3} strokeWidth={9} />
          <polygon points="-90,350 270,190 630,350" fill="#dfd2bc" stroke={INK_V3} strokeWidth={9} />
          {/* BANCO 1 Sign */}
          <rect x={36} y={375} width={460} height={92} rx={10} fill="#25364a" stroke={INK_V3} strokeWidth={7} />
          <text x={266} y={440} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={54} fill="#f5cf5b">
            BANCO 1
          </text>
          {/* Columns & Door */}
          <rect x={55} y={472} width={58} height={850} fill="#ede3d2" stroke={INK_V3} strokeWidth={7} />
          <rect x={425} y={472} width={58} height={850} fill="#ede3d2" stroke={INK_V3} strokeWidth={7} />
          <rect x={165} y={580} width={215} height={740} fill="#3c2d23" stroke={INK_V3} strokeWidth={8} />
          {/* Sidewalk */}
          <rect x={-160} y={1320} width={900} height={760} fill="#a8a196" stroke={INK_V3} strokeWidth={8} />
          <OrganicTreeV3 x={-10} y={1360} scale={0.85} />
          <CharacterRigV3
            role="wheeler"
            x={210 + Math.min(frame * 1.1, 120)}
            y={1440}
            scale={1.08}
            pose="strut"
            walkPhase={w1}
            expr="satisfied"
            lemonJuice={true}
            idPrefix="s4w1"
            seed={41}
          />
        </g>

        {/* RIGHT PANEL: BANCO 2 (Distinct Terracotta Brick + Green Striped Awning!) */}
        <g clipPath="url(#s4_rightClip)" transform={`translate(${(1 - splitIn) * 480}, 0)`}>
          <rect x={360} y={-160} width={960} height={H + 320} fill="#7fb5de" />
          <rect x={470} y={320} width={680} height={1080} fill="url(#s4_brickRed)" stroke={INK_V3} strokeWidth={9} />
          {/* Stone cornice & BANCO 2 Sign */}
          <rect x={450} y={285} width={720} height={54} fill="#d9cebc" stroke={INK_V3} strokeWidth={8} />
          <rect x={560} y={380} width={455} height={94} rx={10} fill="#1f4733" stroke={INK_V3} strokeWidth={7} />
          <text x={788} y={446} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={54} fill="#ffe47a">
            BANCO 2
          </text>
          {/* Classic Striped Green Awning */}
          <path d="M 555 565 L 1030 565 L 1060 660 L 525 660 Z" fill="#2c7a4b" stroke={INK_V3} strokeWidth={8} />
          {[595, 685, 775, 865, 955].map((ax, i) => (
            <polygon key={i} points={`${ax},565 ${ax + 44},565 ${ax + 52},660 ${ax - 6},660`} fill="#f5efe2" />
          ))}
          {/* Bank 2 Door & Arched Window */}
          <rect x={670} y={660} width={240} height={660} fill="#2e231c" stroke={INK_V3} strokeWidth={8} />
          {/* Sidewalk + Parked 1995 Sedan */}
          <rect x={360} y={1320} width={960} height={760} fill="#969188" stroke={INK_V3} strokeWidth={8} />
          <Car90sV3 x={985} y={1450} color="#4d6b8a" scale={0.72} />
          <CharacterRigV3
            role="wheeler"
            x={725 + Math.max(0, Math.min((frame - 36) * 1.2, 115))}
            y={1445}
            scale={1.08}
            pose="strut"
            walkPhase={w2}
            expr="euphoric"
            lemonJuice={true}
            idPrefix="s4w2"
            seed={42}
          />
        </g>

        {/* Bold Diagonal Comic Panel Divider */}
        <line x1={660} y1={-160} x2={440} y2={2080} stroke={INK_V3} strokeWidth={24} />
        <line x1={660} y1={-160} x2={440} y2={2080} stroke="#fff8e3" strokeWidth={8} />

        {/* "MISMO DÍA · DOS BANCOS" floating badge */}
        <g transform="translate(540, 210)">
          <rect x={-325} y={-50} width={650} height={100} rx={20} fill="rgba(24,22,20,0.9)" stroke="#f5cf5b" strokeWidth={5} />
          <text x={0} y={15} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={900} fontSize={44} fill="#ffffff">
            MISMO DÍA · DOS BANCOS
          </text>
        </g>
        <DustMotesL6 frame={frame} count={10} />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 05 — COCINA DE APARTAMENTO 1995 (PILOT STILL #2 — EL SECRETO DEL LIMÓN)
// Frames 597..699 (dur = 102)
// =============================================================================
export const Scene05Kitchen90s: React.FC = () => {
  const frame = useCurrentFrame();
  const glowPulse = 0.72 + 0.28 * Math.sin(frame * 0.24);

  return (
    <Camera2D
      keys={[
        { f: 0, x: 540, y: 970, zoom: 1.03, rot: -0.4 },
        { f: 52, x: 565, y: 930, zoom: 1.28, rot: 0.3 },
        { f: 102, x: 600, y: 895, zoom: 1.54, rot: 0 },
      ]}
      punches={[{ f: 54, deltaZoom: 0.16, dur: 24 }]}
      vignette={0.26}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <MaterialDefsV3 prefix="s5" />
        <defs>
          <radialGradient id="s5_lemonGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff799" stopOpacity={0.85} />
            <stop offset="60%" stopColor="#fae03c" stopOpacity={0.28} />
            <stop offset="100%" stopColor="#fae03c" stopOpacity={0} />
          </radialGradient>
        </defs>

        {/* L0-L1: 1995 Aged Sage Wallpaper Kitchen Wall + Wainscoting */}
        <ParallaxLayer depth={0.6}>
          <rect x={-160} y={-120} width={W + 320} height={1520} fill="url(#s5_sageWall)" />
          {/* Wooden wainscoting lower wall */}
          <rect x={-160} y={1080} width={W + 320} height={360} fill="#b88c5e" stroke={INK_V3} strokeWidth={8} />
          <rect x={-160} y={1064} width={W + 320} height={26} fill="#8c6239" stroke={INK_V3} strokeWidth={7} />

          {/* Kitchen Window with Venetian Blinds & Afternoon Sky */}
          <g transform="translate(565, 290)">
            <rect x={0} y={0} width={380} height={470} rx={8} fill="#cce6f7" stroke="#f2eadc" strokeWidth={18} />
            <rect x={-10} y={-10} width={400} height={490} rx={10} fill="none" stroke={INK_V3} strokeWidth={8} />
            {/* Venetian blind slats */}
            {Array.from({ length: 7 }).map((_, s) => (
              <rect key={s} x={8} y={16 + s * 28} width={364} height={14} rx={3} fill="#ebe2cf" stroke={INK_V3} strokeWidth={3} />
            ))}
            {/* Windowsill & Potted Herb */}
            <rect x={-24} y={465} width={428} height={28} rx={5} fill="#e8decb" stroke={INK_V3} strokeWidth={7} />
            <path d="M 300 465 L 288 415 L 348 415 L 336 465 Z" fill="#b85b3b" stroke={INK_V3} strokeWidth={5} />
            <circle cx={318} cy={395} r={28} fill="#448c4a" stroke={INK_V3} strokeWidth={5} />
          </g>

          {/* Hanging 1995 Wooden Kitchen Cabinets (Left) */}
          <rect x={30} y={240} width={430} height={320} rx={8} fill="#a36e3e" stroke={INK_V3} strokeWidth={8} />
          <rect x={54} y={266} width={178} height={268} rx={4} fill="#8f5d32" stroke={INK_V3} strokeWidth={6} />
          <rect x={256} y={266} width={178} height={268} rx={4} fill="#8f5d32" stroke={INK_V3} strokeWidth={6} />
          <circle cx={210} cy={400} r={9} fill="#e5c158" stroke={INK_V3} strokeWidth={4} />
          <circle cx={278} cy={400} r={9} fill="#e5c158" stroke={INK_V3} strokeWidth={4} />

          {/* Retro Rounded Cream 1990s Fridge (Far Left) */}
          <g transform="translate(-55, 620)">
            <rect x={0} y={0} width={245} height={740} rx={26} fill="#efe7d5" stroke={INK_V3} strokeWidth={9} />
            <line x1={0} y1={230} x2={245} y2={230} stroke={INK_V3} strokeWidth={7} />
            <rect x={198} y={90} width={16} height={84} rx={8} fill="#c4ccd4" stroke={INK_V3} strokeWidth={5} />
            <rect x={198} y={295} width={16} height={130} rx={8} fill="#c4ccd4" stroke={INK_V3} strokeWidth={5} />
            {/* Sticky note & magnet on fridge */}
            <rect x={72} y={285} width={86} height={92} fill="#fff394" stroke={INK_V3} strokeWidth={4} transform="rotate(-4 115 330)" />
            <circle cx={112} cy={292} r={10} fill="#d63a2f" stroke={INK_V3} strokeWidth={3} />
          </g>

          {/* 90s Analog Kitchen Clock */}
          <WallClock90s x={505} y={355} scale={1.12} hourAngle={120} minAngle={210 + frame * 0.4} />
        </ParallaxLayer>

        {/* L2: Checkered Retro Linoleum Kitchen Floor + Warm Pendant Lamp */}
        <ParallaxLayer depth={0.85}>
          <rect x={-160} y={1340} width={W + 320} height={700} fill="#d9cdb8" stroke={INK_V3} strokeWidth={8} />
          {Array.from({ length: 12 }).map((_, i) => (
            <rect
              key={i}
              x={-120 + (i % 6) * 230 + (Math.floor(i / 6) % 2) * 115}
              y={1355 + Math.floor(i / 6) * 180}
              width={115}
              height={160}
              fill="#b5a68e"
              opacity={0.45}
            />
          ))}
          {/* Hanging Warm Pendant Light */}
          <line x1={540} y1={-40} x2={540} y2={225} stroke={INK_V3} strokeWidth={8} />
          <path d="M 435 280 C 445 215 635 215 645 280 Z" fill="#d97b38" stroke={INK_V3} strokeWidth={8} />
          <ellipse cx={540} cy={282} rx={74} ry={16} fill="#fff6bd" stroke={INK_V3} strokeWidth={5} />
        </ParallaxLayer>

        {/* L3-L4: WHEELER HOLDING GLEAMING LEMON BEHIND FORMICA KITCHEN TABLE */}
        <ParallaxLayer depth={1.0}>
          {/* Wheeler standing behind table (behindDesk=true -> waist tucks cleanly behind table!) */}
          <CharacterRigV3
            role="wheeler"
            x={470}
            y={1315}
            scale={1.36}
            pose="holdLemon"
            behindDesk={true}
            expr={frame < 46 ? 'curious' : 'euphoric'}
            lookX={3}
            lookY={-2}
            idPrefix="s5w"
            seed={51}
          />

          {/* Golden Aura around the raised lemon! */}
          <circle cx={656} cy={1068} r={145 * glowPulse} fill="url(#s5_lemonGlow)" />

          {/* 1995 Kitchen Table Foreground Slab + Fruit Bowl of Lemons, Cutting Board & Juice Glass */}
          <g transform="translate(540, 1275)">
            <rect x={-460} y={24} width={920} height={240} rx={10} fill="#8c5a32" stroke={INK_V3} strokeWidth={9} />
            <rect x={-495} y={-14} width={990} height={48} rx={12} fill="#f2e6cf" stroke={INK_V3} strokeWidth={9} />
            {/* Wooden Cutting Board + Sliced Lemons */}
            <rect x={-355} y={-28} width={220} height={26} rx={8} fill="#c48a4d" stroke={INK_V3} strokeWidth={6} />
            <circle cx={-285} cy={-44} r={26} fill="#fae03c" stroke={INK_V3} strokeWidth={5} />
            <circle cx={-285} cy={-44} r={18} fill="#fff8b0" />
            {/* Ceramic Bowl overflowing with Yellow Lemons */}
            <ellipse cx={255} cy={-58} rx={36} ry={24} fill="#fae03c" stroke={INK_V3} strokeWidth={6} />
            <ellipse cx={305} cy={-56} rx={36} ry={24} fill="#f5d225" stroke={INK_V3} strokeWidth={6} />
            <ellipse cx={280} cy={-82} rx={36} ry={24} fill="#ffea59" stroke={INK_V3} strokeWidth={6} />
            <path d="M 192 -56 C 202 10 358 10 368 -56 Z" fill="#d9e4e8" stroke={INK_V3} strokeWidth={7} />
            {/* Glass of Squeezed Lemon Juice */}
            <path d="M 75 -14 L 84 -92 L 146 -92 L 155 -14 Z" fill="rgba(230,248,255,0.65)" stroke={INK_V3} strokeWidth={6} />
            <path d="M 82 -18 L 88 -68 L 142 -68 L 148 -18 Z" fill="#fae03c" opacity={0.85} />
          </g>
        </ParallaxLayer>

        {/* L6: Warm Overhead Volumetric Light Cone + Window Sunbeam + Dust Motes */}
        <polygon points="440,280 640,280 1010,1420 70,1420" fill="url(#s5_warmCone)" opacity={0.55} />
        <polygon points="565,290 945,290 1240,1240 840,1240" fill="url(#s5_sunShaft)" opacity={0.38} />
        <DustMotesL6 frame={frame} count={16} />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 06 — LA TINTA INVISIBLE (RAZONAMIENTO ABSURDO CON BURBUJA DE PENSAMIENTO)
// Frames 699..879 (dur = 180)
// =============================================================================
export const Scene06InvisibleInk: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const step2 = spring({ frame: frame - 88, fps, config: { damping: 14, stiffness: 185 } });
  const dripY = (frame * 2.4) % 58;

  return (
    <Camera2D
      keys={[
        { f: 0, x: 540, y: 950, zoom: 1.05, rot: -0.4 },
        { f: 92, x: 540, y: 840, zoom: 1.24, rot: 0.4 },
        { f: 180, x: 540, y: 880, zoom: 1.38, rot: -0.2 },
      ]}
      punches={[{ f: 92, deltaZoom: 0.14, dur: 24 }]}
      vignette={0.28}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <MaterialDefsV3 prefix="s6" />

        {/* L0-L1: Warm 1995 Apartment Living Room Backdrop */}
        <ParallaxLayer depth={0.6}>
          <rect x={-160} y={-120} width={W + 320} height={H + 240} fill="url(#s6_sageWall)" />
          <rect x={-160} y={1280} width={W + 320} height={760} fill="#7d5332" stroke={INK_V3} strokeWidth={8} />
          {/* Warm Floor Lamp & Framed Art */}
          <rect x={95} y={840} width={16} height={460} fill="#4d3420" stroke={INK_V3} strokeWidth={6} />
          <path d="M 38 860 L 66 740 L 140 740 L 168 860 Z" fill="#f5d88e" stroke={INK_V3} strokeWidth={7} />
          <ellipse cx={103} cy={875} rx={145} ry={105} fill="rgba(255,228,138,0.28)" />
        </ParallaxLayer>

        {/* L3-L4: WHEELER RUBBING CHIN + GIANT COMIC THOUGHT CLOUD */}
        <ParallaxLayer depth={1.0}>
          {/* Wheeler thinking intensely in lower-left */}
          <CharacterRigV3
            role="wheeler"
            x={305}
            y={1520}
            scale={1.36}
            pose="chinRub"
            expr={frame < 90 ? 'concentrated' : 'satisfied'}
            lookX={3}
            lookY={-5}
            lemonJuice={true}
            idPrefix="s6w"
            seed={61}
          />

          {/* Thought Bubble Trail Circles */}
          <circle cx={435} cy={955} r={22} fill="#fffdf7" stroke={INK_V3} strokeWidth={7} />
          <circle cx={480} cy={890} r={34} fill="#fffdf7" stroke={INK_V3} strokeWidth={7} />

          {/* Main Organic Thought Cloud */}
          <g transform="translate(555, 565)">
            <path
              d="M -390 40 C -455 10 -455 -130 -360 -175 C -330 -270 -160 -290 -75 -235 C 20 -305 220 -290 295 -200 C 425 -190 460 -40 390 65 C 445 160 355 265 230 245 C 145 295 -40 295 -135 245 C -265 275 -415 215 -390 40 Z"
              fill="#fffdf5"
              stroke={INK_V3}
              strokeWidth={10}
            />

            {/* PHASE 1: LEMON = INVISIBLE INK (f 0..92) */}
            <g opacity={1 - step2 * 0.92}>
              {/* Bright Yellow Dripping Lemon */}
              <g transform="translate(-205, -20) rotate(-18)">
                <ellipse cx={0} cy={0} rx={96} ry={66} fill="#fae03c" stroke={INK_V3} strokeWidth={9} />
                <circle cx={-96} cy={0} r={18} fill="#fae03c" stroke={INK_V3} strokeWidth={7} />
                <circle cx={96} cy={0} r={18} fill="#fae03c" stroke={INK_V3} strokeWidth={7} />
                <path d="M -48 -24 Q 0 -46 48 -24" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth={12} strokeLinecap="round" />
              </g>
              {/* Animated Lemon Drops */}
              <path
                d={`M -165 ${58 + dripY} C -152 ${78 + dripY} -152 ${94 + dripY} -165 ${94 + dripY} C -178 ${94 + dripY} -178 ${78 + dripY} -165 ${58 + dripY} Z`}
                fill="#ffe548"
                stroke={INK_V3}
                strokeWidth={5}
              />

              {/* Equals Sign */}
              <text x={-18} y={20} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={900} fontSize={94} fill={INK_V3}>
                =
              </text>

              {/* Parchment Note with Invisible Ink + Candle Heat */}
              <g transform="translate(195, -15)">
                <rect x={-125} y={-110} width={250} height={210} rx={12} fill="#f7e9c4" stroke={INK_V3} strokeWidth={8} />
                <text x={0} y={-28} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={36} fill="#b57a28" opacity={0.45 + 0.5 * Math.sin(frame * 0.14)}>
                  TINTA
                </text>
                <text x={0} y={24} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={34} fill="#b57a28" opacity={0.45 + 0.5 * Math.sin(frame * 0.14)}>
                  INVISIBLE
                </text>
                {/* Warm candle flame underneath */}
                <path d="M 0 118 C 26 146 24 180 0 184 C -24 180 -26 146 0 118 Z" fill="#ff7b29" stroke={INK_V3} strokeWidth={5} />
                <path d="M 0 136 C 12 152 10 172 0 174 C -10 172 -12 152 0 136 Z" fill="#fff275" />
              </g>
            </g>

            {/* PHASE 2: LEMON = DASHED INVISIBLE HEAD TO CCTV! (f 88..180) */}
            <g opacity={step2} transform={`scale(${0.84 + 0.16 * step2})`}>
              {/* Lemon on Left */}
              <g transform="translate(-210, -10) rotate(-14)">
                <ellipse cx={0} cy={0} rx={86} ry={58} fill="#fae03c" stroke={INK_V3} strokeWidth={9} />
                <circle cx={-86} cy={0} r={16} fill="#fae03c" stroke={INK_V3} strokeWidth={7} />
                <circle cx={86} cy={0} r={16} fill="#fae03c" stroke={INK_V3} strokeWidth={7} />
              </g>
              <text x={-48} y={22} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={900} fontSize={88} fill={INK_V3}>
                =
              </text>
              {/* Dashed Invisible Wheeler Head Outline (Matching Reference Panel 5!) */}
              <g transform="translate(110, 0)">
                <ellipse
                  cx={0}
                  cy={0}
                  rx={98}
                  ry={86}
                  fill="rgba(255,244,180,0.22)"
                  stroke="#3b495c"
                  strokeWidth={8}
                  strokeDasharray="16 14"
                />
                <text x={0} y={10} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={900} fontSize={27} fill="#506278">
                  INVISIBLE
                </text>
              </g>
              {/* Confused CCTV camera scanning empty head */}
              <g transform="translate(295, -85) rotate(-18)">
                <rect x={-55} y={-24} width={90} height={46} rx={8} fill="#dce3eb" stroke={INK_V3} strokeWidth={6} />
                <text x={-10} y={-42} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={900} fontSize={54} fill="#c9342b">
                  ?
                </text>
              </g>
            </g>
          </g>
        </ParallaxLayer>

        <DustMotesL6 frame={frame} count={12} />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 07 — EXPERIMENTO POLAROID (FLASH CEGADOR + FOTO EN BLANCO)
// Frames 879..1190 (dur = 311)
// =============================================================================
export const Scene07PolaroidExperiment: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const flashAt = 114;
  const isPostFlash = frame >= 134;

  // Blinding camera flash alpha!
  const flashAlpha =
    frame >= flashAt && frame <= flashAt + 24
      ? interpolate(frame, [flashAt, flashAt + 4, flashAt + 24], [0, 0.98, 0], { extrapolateRight: 'clamp' })
      : 0;

  const photoPop = spring({ frame: frame - 142, fps, config: { damping: 12, stiffness: 165 } });
  const photoSlideOut = interpolate(frame, [142, 195], [80, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <Camera2D
      keys={[
        { f: 0, x: 540, y: 950, zoom: 1.05, rot: -0.3 },
        { f: 108, x: 560, y: 920, zoom: 1.38, rot: 0.6 },
        { f: 145, x: 540, y: 940, zoom: 1.18, rot: -0.4 },
        { f: 311, x: 585, y: 910, zoom: 1.54, rot: 0.3 },
      ]}
      kicks={[{ f: flashAt, amp: 20, dur: 14 }]}
      punches={[{ f: 152, deltaZoom: 0.16, dur: 28 }]}
      vignette={0.28}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <MaterialDefsV3 prefix="s7" />

        {/* L0-L1: 1995 Apartment Room with Bookshelf, Crooked Picture & Table */}
        <ParallaxLayer depth={0.6}>
          <rect x={-160} y={-120} width={W + 320} height={H + 240} fill="url(#s7_sageWall)" />
          <rect x={-160} y={1310} width={W + 320} height={720} fill="#7d5230" stroke={INK_V3} strokeWidth={8} />
          {/* Framed Vintage Painting on Wall */}
          <g transform="translate(155, 360) rotate(-3)">
            <rect x={0} y={0} width={235} height={290} rx={6} fill="#5e3a22" stroke={INK_V3} strokeWidth={8} />
            <rect x={22} y={22} width={191} height={246} fill="#c4d6de" stroke={INK_V3} strokeWidth={4} />
            <path d="M 22 200 L 95 120 L 155 180 L 213 135 L 213 268 L 22 268 Z" fill="#5e8761" />
          </g>
          {/* Warm Floor Lamp on Right */}
          <rect x={925} y={760} width={16} height={560} fill="#4d3420" stroke={INK_V3} strokeWidth={6} />
          <path d="M 855 775 L 888 645 L 978 645 L 1011 775 Z" fill="#f5d88e" stroke={INK_V3} strokeWidth={7} />
          <ellipse cx={933} cy={800} rx={180} ry={125} fill="rgba(255,228,138,0.28)" />
        </ParallaxLayer>

        {/* L3-L4: WHEELER TAKING INSTANT PHOTO -> ADMIRING BLANK POLAROID! */}
        <ParallaxLayer depth={1.0}>
          <CharacterRigV3
            role="wheeler"
            x={isPostFlash ? 410 : 515}
            y={1495}
            scale={1.42}
            pose={isPostFlash ? 'holdPhoto' : 'holdPolaroid'}
            expr={isPostFlash ? 'euphoric' : 'concentrated'}
            lookX={isPostFlash ? 4 : 2}
            lookY={isPostFlash ? 2 : -1}
            lemonJuice={true}
            idPrefix="s7w"
            seed={71}
          />

          {/* Pre-flash Camera Starburst Anticipation */}
          {frame >= flashAt - 12 && frame < flashAt && (
            <circle cx={705} cy={1040} r={34 + (frame - (flashAt - 12)) * 5} fill="#fff7b2" opacity={0.85} />
          )}

          {/* Giant Crisp Polaroid Instant Print held up in foreground right! */}
          {isPostFlash && (
            <g transform={`translate(715, ${1020 + photoSlideOut}) rotate(7) scale(${0.65 + 0.35 * photoPop})`}>
              {/* White Polaroid Instant Border */}
              <rect x={-168} y={-200} width={336} height={410} rx={12} fill="#fcfaf2" stroke={INK_V3} strokeWidth={10} />
              {/* Inner Photo Square: Empty Room Wall + Dashed Ghost Face! */}
              <rect x={-140} y={-172} width={280} height={272} fill="#95ab9b" stroke={INK_V3} strokeWidth={6} />
              {/* Faint washed-out dashed outline where Wheeler's face should be */}
              <ellipse
                cx={0}
                cy={-35}
                rx={74}
                ry={66}
                fill="rgba(255,255,255,0.25)"
                stroke="#ffffff"
                strokeWidth={5}
                strokeDasharray="12 10"
                opacity={0.75}
              />
              {/* Bottom handwritten caption on Polaroid border */}
              <text x={0} y={162} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={36} fill="#2b6e3f">
                ¡SIN ROSTRO!
              </text>
              {/* Euphoric Sparkles around the Polaroid */}
              {[
                { x: -195, y: -165 },
                { x: 190, y: -120 },
                { x: 170, y: 185 },
              ].map((s, i) => (
                <path
                  key={i}
                  transform={`translate(${s.x}, ${s.y}) scale(${0.8 + 0.3 * Math.sin(frame * 0.25 + i)})`}
                  d="M 0 -22 Q 0 0 22 0 Q 0 0 0 22 Q 0 0 -22 0 Q 0 0 0 -22 Z"
                  fill="#ffea59"
                  stroke={INK_V3}
                  strokeWidth={3.5}
                />
              ))}
            </g>
          )}
        </ParallaxLayer>

        <DustMotesL6 frame={frame} count={14} />

        {/* L6: BLINDING POLAROID CAMERA FLASH OVERLAY */}
        {flashAlpha > 0 && <rect x={-200} y={-200} width={W + 400} height={H + 400} fill="#fffef5" opacity={flashAlpha} />}
      </svg>
    </Camera2D>
  );
};
