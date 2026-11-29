import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Camera2D, ParallaxLayer } from '../../components/Camera2D';
import { CharacterRigV3 } from '../../v3/CharacterRigV3';
import { Car90sV3 } from '../../v3/EnvironmentPropsV3';
import { DustMotesL6, INK_V3, MaterialDefsV3 } from '../../v3/MaterialTextures';

const W = 1080;
const H = 1920;

// =============================================================================
// ESCENA 08 — NOTICIERO NOCTURNO EN TELEVISOR CRT 1995 (OVER-THE-SHOULDER)
// Frames 1190..1299 (dur = 109)
// =============================================================================
export const Scene08NightTVNews: React.FC = () => {
  const frame = useCurrentFrame();
  const phoneRing = frame > 66 ? Math.sin(frame * 2.2) * 5 : 0;

  return (
    <Camera2D
      keys={[
        { f: 0, x: 540, y: 940, zoom: 1.04, rot: -0.3 },
        { f: 52, x: 540, y: 890, zoom: 1.28, rot: 0.2 },
        { f: 109, x: 540, y: 855, zoom: 1.54, rot: 0 },
      ]}
      punches={[{ f: 42, deltaZoom: 0.14, dur: 24 }]}
      vignette={0.38}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <MaterialDefsV3 prefix="s8" />

        {/* L0-L1: Dark 1995 Living Room Wood Wall + Cold Blue CRT Ambient Glow */}
        <ParallaxLayer depth={0.55}>
          <rect x={-160} y={-120} width={W + 320} height={H + 240} fill="#1b1c26" />
          {/* Warm wood paneling dimly lit */}
          <rect x={-160} y={-120} width={W + 320} height={1380} fill="url(#s8_woodPanel)" opacity={0.28} />
          {/* Cold Blue CRT Glow radiating onto back wall! */}
          <ellipse cx={540} cy={820} rx={520} ry={420} fill="url(#s8_tvGlow)" />
          {/* Warm table lamp on far left creating teal-and-orange 90s contrast */}
          <g transform="translate(88, 930)">
            <ellipse cx={0} cy={-60} rx={165} ry={165} fill="rgba(255,198,92,0.22)" />
            <rect x={-16} y={-10} width={32} height={140} fill="#5c422c" stroke={INK_V3} strokeWidth={6} />
            <path d="M -68 -10 L -42 -118 L 42 -118 L 68 -10 Z" fill="#f5c96e" stroke={INK_V3} strokeWidth={7} />
          </g>
        </ParallaxLayer>

        {/* L2-L3: Wooden Credenza + Chunky Curved 1995 CRT Television + VCR + Corded Phone */}
        <ParallaxLayer depth={0.9}>
          {/* Wooden TV Credenza */}
          <rect x={115} y={1145} width={850} height={360} rx={10} fill="#4d311d" stroke={INK_V3} strokeWidth={9} />
          <rect x={95} y={1125} width={890} height={34} rx={6} fill="#6b452a" stroke={INK_V3} strokeWidth={8} />
          {/* Classic 1995 VHS Player underneath */}
          <rect x={280} y={1185} width={520} height={74} rx={8} fill="#252830" stroke={INK_V3} strokeWidth={6} />
          <rect x={315} y={1208} width={220} height={24} rx={4} fill="#14161c" />
          <text x={715} y={1232} fontFamily="monospace" fontWeight={900} fontSize={28} fill="#5ce67e">
            12:00
          </text>

          {/* 1995 Corded Telephone ringing on right side of credenza */}
          <g transform={`translate(885, 1105) rotate(${phoneRing})`}>
            <path d="M -45 20 L -34 -18 L 34 -18 L 45 20 Z" fill="#d9d2c0" stroke={INK_V3} strokeWidth={6} />
            <path d="M -52 -16 C -52 -42 52 -42 52 -16 Z" fill="#e6dfd0" stroke={INK_V3} strokeWidth={6} />
          </g>

          {/* Rabbit-Ear TV Antennas */}
          <line x1={540} y1={488} x2={410} y2={335} stroke="#9ea7b3" strokeWidth={8} strokeLinecap="round" />
          <line x1={540} y1={488} x2={680} y2={345} stroke="#9ea7b3" strokeWidth={8} strokeLinecap="round" />
          <circle cx={410} cy={335} r={10} fill="#cfd8dc" stroke={INK_V3} strokeWidth={4} />
          <circle cx={680} cy={345} r={10} fill="#cfd8dc" stroke={INK_V3} strokeWidth={4} />

          {/* Chunky Dark-Gray 1995 CRT Television Body */}
          <rect x={145} y={485} width={790} height={640} rx={36} fill="#2e323d" stroke={INK_V3} strokeWidth={12} />
          <rect x={175} y={515} width={730} height={530} rx={28} fill="#161d29" stroke={INK_V3} strokeWidth={8} />

          {/* INSIDE THE CRT SCREEN: LIVE POLICE CCTV BROADCAST OF WHEELER! */}
          <defs>
            <clipPath id="s8_screenClip">
              <rect x={186} y={526} width={708} height={508} rx={22} />
            </clipPath>
          </defs>
          <g clipPath="url(#s8_screenClip)">
            {/* Grainy Monochrome-Blue Bank CCTV Background */}
            <rect x={186} y={526} width={708} height={508} fill="#7289a8" />
            <rect x={235} y={565} width={160} height={320} fill="#5c7291" stroke="#36465c" strokeWidth={5} />
            <rect x={685} y={565} width={160} height={320} fill="#5c7291" stroke="#36465c" strokeWidth={5} />

            {/* Wheeler's Unmistakable Smiling Face on TV! */}
            <CharacterRigV3
              role="wheeler"
              x={540}
              y={1110}
              scale={1.15}
              pose="stand"
              expr="euphoric"
              lemonJuice={true}
              idPrefix="s8tvw"
              seed={81}
            />
            {/* Cool CCTV Blue Desaturation Tint + Scanlines */}
            <rect x={186} y={526} width={708} height={508} fill="rgba(70,115,180,0.34)" />
            <rect x={186} y={526} width={708} height={508} fill="url(#s8_crtScan)" />

            {/* Authentic 1995 News Broadcast Lower-Third Banner (Reference Panel 7!) */}
            <rect x={186} y={890} width={330} height={56} fill="#cc2929" />
            <text x={212} y={930} fontFamily="Arial, sans-serif" fontWeight={900} fontSize={34} fill="#ffffff">
              ÚLTIMA HORA
            </text>
            <rect x={186} y={946} width={708} height={88} fill="#183c78" />
            <text x={540} y={1000} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={900} fontSize={29} fill="#ffffff">
              ASALTO A BANCOS EN PITTSBURGH
            </text>
          </g>

          {/* Curved Glass Screen Reflection Highlight */}
          <path d="M 215 555 L 340 555 L 215 710 Z" fill="rgba(255,255,255,0.12)" />
          {/* TV Power LED & Volume Buttons */}
          <circle cx={860} cy={1082} r={8} fill="#4caf50" />
          <rect x={215} y={1074} width={96} height={16} rx={6} fill="#1b1e26" />
        </ParallaxLayer>

        {/* L5: Foreground Silhouetted Viewers on Sofa Over-The-Shoulder (depth = 1.32) */}
        <ParallaxLayer depth={1.32}>
          {/* Sofa back */}
          <rect x={-160} y={1520} width={W + 320} height={520} rx={55} fill="#211b24" stroke={INK_V3} strokeWidth={10} />
          {/* Left Viewer Back-of-Head & Shoulders */}
          <g transform="translate(155, 1455)">
            <ellipse cx={0} cy={145} rx={175} ry={125} fill="#2c2433" stroke={INK_V3} strokeWidth={10} />
            <circle cx={0} cy={-30} r={108} fill="#362825" stroke={INK_V3} strokeWidth={10} />
            {/* Blue CRT rim light on viewer's cheek/head! */}
            <path d="M 88 -90 A 104 104 0 0 1 88 30" fill="none" stroke="rgba(120,200,255,0.55)" strokeWidth={10} strokeLinecap="round" />
          </g>
          {/* Right Viewer Back-of-Head pointing in recognition! */}
          <g transform="translate(930, 1470)">
            <ellipse cx={0} cy={140} rx={175} ry={125} fill="#252e3d" stroke={INK_V3} strokeWidth={10} />
            <circle cx={0} cy={-26} r={104} fill="#2d2320" stroke={INK_V3} strokeWidth={10} />
            <path d="M -86 -86 A 100 100 0 0 0 -86 30" fill="none" stroke="rgba(120,200,255,0.55)" strokeWidth={10} strokeLinecap="round" />
          </g>
        </ParallaxLayer>

        <DustMotesL6 frame={frame} count={10} color="rgba(150,210,255,0.45)" />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 09 — ARRESTO NOCTURNO URBANO (PATRULLA 1995 + LUCES ROJAS Y AZULES)
// Frames 1299..1367 (dur = 68)
// =============================================================================
export const Scene09NightArrest: React.FC = () => {
  const frame = useCurrentFrame();
  const flashRed = Math.floor(frame / 7) % 2 === 0;
  const walkP = frame * 0.25;
  const groupX = interpolate(frame, [0, 68], [460, 585], { extrapolateRight: 'clamp' });

  return (
    <Camera2D
      keys={[
        { f: 0, x: 510, y: 975, zoom: 1.12, rot: -0.6 },
        { f: 68, x: 580, y: 945, zoom: 1.44, rot: 0.5 },
      ]}
      kicks={[{ f: 14, amp: 10, dur: 10 }]}
      vignette={0.36}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <MaterialDefsV3 prefix="s9" />
        <defs>
          <linearGradient id="s9_nightSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f1526" />
            <stop offset="65%" stopColor="#1c2742" />
            <stop offset="100%" stopColor="#2c334a" />
          </linearGradient>
        </defs>

        {/* L0-L1: Nocturnal Pittsburgh Street & Dark Brick Buildings */}
        <ParallaxLayer depth={0.4}>
          <rect x={-200} y={-160} width={W + 400} height={H + 320} fill="url(#s9_nightSky)" />
          {/* Crescent Moon */}
          <circle cx={880} cy={260} r={54} fill="#f7efc8" />
          <circle cx={902} cy={246} r={50} fill="#131a2e" />

          {/* Dark Urban Brick Rowhouses */}
          <rect x={-160} y={420} width={520} height={920} fill="url(#s9_brickNight)" stroke={INK_V3} strokeWidth={9} />
          <rect x={360} y={500} width={440} height={840} fill="url(#s9_brickNight)" stroke={INK_V3} strokeWidth={9} />
          <rect x={800} y={380} width={460} height={960} fill="url(#s9_brickNight)" stroke={INK_V3} strokeWidth={9} />

          {/* Warm Lit Apartment Windows in Night */}
          {[
            { x: -20, y: 540, lit: true },
            { x: 145, y: 540, lit: false },
            { x: 435, y: 615, lit: true },
            { x: 610, y: 615, lit: false },
            { x: 890, y: 500, lit: true },
          ].map((win, i) => (
            <rect
              key={i}
              x={win.x}
              y={win.y}
              width={110}
              height={155}
              rx={5}
              fill={win.lit ? '#e8b95c' : '#252d40'}
              stroke={INK_V3}
              strokeWidth={7}
              opacity={win.lit ? 0.78 : 0.9}
            />
          ))}
        </ParallaxLayer>

        {/* L2: Wet Asphalt Street + Cast-Iron Streetlamp + Flashing 1995 Police Cruiser */}
        <ParallaxLayer depth={0.78}>
          <rect x={-200} y={1295} width={W + 400} height={740} fill="#232733" stroke={INK_V3} strokeWidth={8} />
          <rect x={-200} y={1295} width={W + 400} height={74} fill="#464b59" stroke={INK_V3} strokeWidth={7} />
          {/* Wet pavement red & blue siren reflections! */}
          <ellipse cx={420} cy={1560} rx={240} ry={48} fill={flashRed ? 'rgba(235,50,50,0.38)' : 'rgba(45,125,255,0.22)'} />
          <ellipse cx={720} cy={1580} rx={240} ry={48} fill={!flashRed ? 'rgba(45,125,255,0.42)' : 'rgba(235,50,50,0.22)'} />

          {/* Streetlamp */}
          <g transform="translate(135, 1300)">
            <rect x={-10} y={-760} width={20} height={760} fill="#1f232b" stroke={INK_V3} strokeWidth={5} />
            <path d="M 0 -760 Q 65 -790 120 -735" fill="none" stroke="#1f232b" strokeWidth={14} />
            <circle cx={120} cy={-728} r={22} fill="#ffea9c" />
            <polygon points="95,-715 145,-715 290,0 -40,0" fill="url(#s9_warmCone)" opacity={0.34} />
          </g>

          {/* 1995 Pittsburgh Police Cruiser with Alternating Red/Blue Flashing Lightbar! */}
          <Car90sV3 x={630} y={1365} police={true} flashRed={flashRed} scale={1.55} />
        </ParallaxLayer>

        {/* L3-L4: TWO POLICE OFFICERS ESCORTING BEWILDERED HANDCUFFED WHEELER! */}
        <ParallaxLayer depth={1.0}>
          {/* Officer Left */}
          <CharacterRigV3
            role="cop"
            x={groupX - 238}
            y={1530}
            scale={1.22}
            pose="escort"
            walkPhase={walkP}
            expr="serious"
            lookX={3}
            idPrefix="s9c1"
            seed={91}
          />
          {/* Handcuffed McArthur Wheeler in center, bewildered & still dripping lemon! */}
          <CharacterRigV3
            role="wheeler"
            x={groupX}
            y={1545}
            scale={1.24}
            pose="handcuffed"
            walkPhase={walkP + 0.4}
            expr="confused"
            sweat={true}
            lemonJuice={true}
            headTilt={-6}
            idPrefix="s9w"
            seed={92}
          />
          {/* Officer Right */}
          <CharacterRigV3
            role="cop"
            x={groupX + 242}
            y={1535}
            scale={1.22}
            flip={true}
            pose="escort"
            walkPhase={walkP + Math.PI}
            expr="serious"
            lookX={-3}
            idPrefix="s9c2"
            seed={93}
          />
        </ParallaxLayer>

        {/* L6: Alternating Red/Blue Police Light Atmospheric Wash */}
        <rect
          x={-160}
          y={-160}
          width={W + 320}
          height={H + 320}
          fill={flashRed ? 'rgba(255,48,48,0.11)' : 'rgba(48,128,255,0.12)'}
          pointerEvents="none"
        />
      </svg>
    </Camera2D>
  );
};

// =============================================================================
// ESCENA 10 — SALA DE INTERROGATORIO (PILOT STILL #3 — "PERO SI ME PUSE EL JUGO")
// Frames 1367..1491 (dur = 124)
// =============================================================================
export const Scene10Interrogation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const quoteStart = 72; // Matches exact audio beat: «Pero si me puse el jugo»
  const bubblePop = spring({ frame: frame - quoteStart, fps, config: { damping: 11, stiffness: 220 } });
  const lampSwing = Math.sin(frame * 0.05) * 1.4;

  return (
    <Camera2D
      keys={[
        { f: 0, x: 540, y: 970, zoom: 1.05, rot: -0.3 },
        { f: 68, x: 540, y: 935, zoom: 1.22, rot: 0.2 },
        { f: 124, x: 550, y: 905, zoom: 1.34, rot: 0 },
      ]}
      punches={[{ f: quoteStart, deltaZoom: 0.12, dur: 26 }]}
      vignette={0.44}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <MaterialDefsV3 prefix="s10" />

        {/* L0-L1: Cold Distressed Blue-Gray Plaster Interrogation Room & One-Way Mirror */}
        <ParallaxLayer depth={0.6}>
          <rect x={-160} y={-120} width={W + 320} height={H + 240} fill="url(#s10_plasterCold)" />
          {/* Dark Wainscoting Stripe */}
          <rect x={-160} y={1080} width={W + 320} height={920} fill="#36414d" stroke={INK_V3} strokeWidth={7} />
          {/* One-Way Observation Mirror (Left/Center Background) */}
          <rect x={115} y={470} width={850} height={410} rx={6} fill="#25303b" stroke="#182026" strokeWidth={14} />
          <polygon points="150,490 275,490 150,740" fill="rgba(210,232,250,0.09)" />
          <polygon points="315,490 365,490 190,860 150,860" fill="rgba(210,232,250,0.06)" />
          {/* Heavy Metal Door Edge on Right */}
          <rect x={990} y={420} width={160} height={920} fill="#3c4652" stroke={INK_V3} strokeWidth={8} />
        </ParallaxLayer>

        {/* L2: Hanging Overhead Industrial Lamp with Subtle Sway */}
        <ParallaxLayer depth={0.88}>
          <g transform={`translate(540, 0) rotate(${lampSwing})`}>
            <line x1={0} y1={-60} x2={0} y2={255} stroke="#1a1f26" strokeWidth={10} />
            <path d="M -110 325 C -96 245 96 245 110 325 Z" fill="#323b45" stroke={INK_V3} strokeWidth={8} />
            <ellipse cx={0} cy={325} rx={76} ry={18} fill="#eef8ff" stroke={INK_V3} strokeWidth={5} />
            {/* Dramatic Volumetric Overhead Cold Spotlight Cone! */}
            <polygon points="-84,325 84,325 460,1520 -460,1520" fill="url(#s10_spotCone)" />
          </g>
        </ParallaxLayer>

        {/* L3-L4: WHEELER SEATED AT SCRATCHED STEEL INTERROGATION TABLE */}
        <ParallaxLayer depth={1.0}>
          {/* Chair back behind Wheeler */}
          <rect x={425} y={1145} width={230} height={240} rx={16} fill="#2b313a" stroke={INK_V3} strokeWidth={8} />

          {/* Wheeler Seated directly under spotlight! */}
          <CharacterRigV3
            role="wheeler"
            x={540}
            y={1360}
            scale={1.48}
            pose="seated"
            expr={frame < quoteStart ? 'confused' : 'incredulous'}
            lookX={0}
            lookY={-2}
            headTilt={frame < quoteStart ? 4 : -5}
            lemonJuice={true}
            sweat={true}
            idPrefix="s10w"
            seed={101}
          />

          {/* Scratched Steel Interrogation Table Foreground Slab (raised cleanly above subtitle zone!) */}
          <g transform="translate(540, 1295)">
            <rect x={-520} y={32} width={1040} height={510} fill="#46525e" stroke={INK_V3} strokeWidth={10} />
            <rect x={-560} y={-20} width={1120} height={60} rx={8} fill="#7e8c99" stroke={INK_V3} strokeWidth={9} />
            {/* Specular cold sheen across steel table */}
            <polygon points="-240,-12 240,-12 310,32 -310,32" fill="rgba(225,244,255,0.28)" />

            {/* Police Case Folder + CCTV Still Prints + Paper Water Cup on Table */}
            <g transform="translate(-265, -8) rotate(-5)">
              <rect x={-110} y={-18} width={220} height={30} rx={4} fill="#d9be8c" stroke={INK_V3} strokeWidth={5} />
              <rect x={-95} y={-34} width={96} height={20} rx={4} fill="#c4a672" stroke={INK_V3} strokeWidth={5} />
              <text x={0} y={4} textAnchor="middle" fontFamily="monospace" fontWeight={900} fontSize={18} fill="#752525">
                CASO #95-419
              </text>
            </g>
            {/* Scattered CCTV Photos */}
            <rect x={165} y={-28} width={118} height={22} rx={3} fill="#e8edf2" stroke={INK_V3} strokeWidth={5} transform="rotate(4 220 -18)" />
            {/* Paper Water Cup */}
            <path d="M 335 -14 L 346 -86 L 402 -86 L 413 -14 Z" fill="#f0f4f7" stroke={INK_V3} strokeWidth={6} />
          </g>

          {/* ICONIC COMIC SPEECH BUBBLE: "Pero si me puse el jugo" — 100% inside camera frame! */}
          {frame >= quoteStart && (
            <g transform={`translate(715, 650) scale(${0.5 + 0.5 * bubblePop})`}>
              <ellipse cx={0} cy={0} rx={186} ry={116} fill="#ffffff" stroke={INK_V3} strokeWidth={10} />
              <path d="M -95 96 L -150 165 L -38 112 Z" fill="#ffffff" stroke={INK_V3} strokeWidth={10} strokeLinejoin="round" />
              <ellipse cx={0} cy={0} rx={176} ry={106} fill="#ffffff" />
              <text x={0} y={-22} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={900} fontSize={40} fill={INK_V3}>
                Pero si
              </text>
              <text x={0} y={24} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={900} fontSize={40} fill={INK_V3}>
                me puse
              </text>
              <text x={0} y={70} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={900} fontSize={42} fill="#c47e0a">
                el jugo
              </text>
            </g>
          )}
        </ParallaxLayer>

        {/* L6: Floating Dust Motes Illuminated by Cold Spotlight */}
        <DustMotesL6 frame={frame} count={18} color="rgba(220,242,255,0.62)" areaY={[340, 1340]} />
      </svg>
    </Camera2D>
  );
};
