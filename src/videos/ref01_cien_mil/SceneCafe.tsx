import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { Camera2D, CamKey } from '../../components/Camera2D';
import { Character, INK } from '../../components/Characters';
import { Briefcase, CoffeeCup } from '../../components/Props2D';

export const SceneCafe: React.FC = () => {
  const frame = useCurrentFrame(); // local 0..814 (44.20s .. 71.33s)

  // Keyframed camera across the entire Cafetería La Esquina climax + iconic exterior pull-back!
  const keys: CamKey[] = [
    { f: 0,   x: 1100, y: 1050, zoom: 0.90 }, // Exterior "CAFETERÍA LA ESQUINA" establishing shot (ZERO black bars!)
    { f: 52,  x: 1100, y: 1040, zoom: 1.08 }, // Zoom in through window to Marcos & Pablo!
    { f: 68,  x: 1090, y: 1045, zoom: 1.24 }, // "Pablo estaba raro."
    { f: 106, x: 1105, y: 1045, zoom: 1.28 },
    { f: 114, x: 1105, y: 1140, zoom: 1.56 }, // "Al segundo café lo soltó:" -> 2 steaming cups!
    { f: 158, x: 1110, y: 1135, zoom: 1.58 },
    { f: 166, x: 1280, y: 1035, zoom: 1.60 }, // "Ayer vino un hombre con chistera. Me ofreció 100.000..."
    { f: 256, x: 1290, y: 1035, zoom: 1.64 },
    { f: 266, x: 1105, y: 1045, zoom: 1.26 }, // "...y a ti el doble."
    { f: 296, x: 1105, y: 1045, zoom: 1.28 },
    { f: 304, x: 925,  y: 1035, zoom: 1.62 }, // "Marcos se quedó helado:" -> ICY BLUE FACE!
    { f: 386, x: 915,  y: 1030, zoom: 1.70 }, // "¿Y qué le dijiste?"
    { f: 396, x: 1285, y: 1040, zoom: 1.62 }, // "Pablo bajó la mirada: Que no. No soportaba ir detrás de ti."
    { f: 506, x: 1290, y: 1040, zoom: 1.64 },
    { f: 516, x: 1105, y: 1050, zoom: 1.22 }, // "Si los dos hubieran dicho que sí, cada uno tendría 300.000."
    { f: 642, x: 1105, y: 1050, zoom: 1.22 },
    { f: 652, x: 1105, y: 1045, zoom: 1.26 }, // "Ninguno de los dos quería ser rico." -> BOTH ANGRY GLARING!
    { f: 714, x: 1105, y: 1045, zoom: 1.26 },
    { f: 734, x: 1100, y: 1060, zoom: 0.90 }, // PULL-BACK OUTSIDE "CAFETERÍA LA ESQUINA" + Top-Hat Man walking past!
    { f: 814, x: 1100, y: 1060, zoom: 0.88 },
  ];

  // Dynamic expressions synced to exact words!
  let marcosExpr: React.ComponentProps<typeof Character>['expr'] = 'neutral';
  let marcosLookX = 0.7;
  let pabloExpr: React.ComponentProps<typeof Character>['expr'] = 'nervous';
  let pabloSweat = true;
  let pabloTilt = 0;

  if (frame < 164) {
    marcosExpr = 'neutral';
    pabloExpr = 'nervous';
    pabloSweat = true;
  } else if (frame < 302) {
    marcosExpr = 'amazed';
    pabloExpr = frame % 16 < 8 ? 'nervous' : 'talking';
    pabloSweat = true;
  } else if (frame < 394) {
    // "Marcos se quedó helado. ¿Y qué le dijiste?"
    marcosExpr = 'frozen';
    pabloExpr = 'sadDown';
    pabloSweat = true;
  } else if (frame < 514) {
    // "Pablo bajó la mirada. Que no. No soportaba ir detrás de ti."
    marcosExpr = 'frozen';
    pabloExpr = frame > 455 ? 'painClosed' : 'sadDown';
    pabloTilt = -12;
    pabloSweat = true;
  } else if (frame < 650) {
    // "Si los dos hubieran dicho que sí, cada uno tendría 300.000."
    marcosExpr = 'frown';
    pabloExpr = 'sadDown';
    pabloSweat = false;
  } else {
    // "Ninguno de los dos quería ser rico, solo que el otro no lo fuera más."
    marcosExpr = 'angryGlare';
    marcosLookX = 1.0;
    pabloExpr = 'angryGlare';
    pabloSweat = false;
  }

  const secondCoffee = frame >= 112;
  const ghostCashAlpha = interpolate(frame, [535, 560, 632, 654], [0, 0.85, 0.85, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Exterior storefront fades cleanly in at start (0..45) and during final pull-back (718..814)!
  const exteriorAlpha =
    frame < 55
      ? interpolate(frame, [28, 52], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
      : interpolate(frame, [715, 738], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Top-Hat Man walking calmly past the cafe window carrying BOTH briefcases!
  const walkerX = interpolate(frame, [732, 814], [760, 1340], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const walkerPhase = (frame - 732) * 0.25;

  return (
    <Camera2D keys={keys} vignette={0.22}>
      <svg width={2200} height={1920} viewBox="0 0 2200 1920" style={{ overflow: 'visible' }}>
        <defs>
          {/* Checkered Turquoise Cafe Tile Pattern */}
          <pattern id="cafeTiles" width={88} height={88} patternUnits="userSpaceOnUse">
            <rect width={88} height={88} fill="#50c4aa" />
            <rect width={44} height={44} fill="#35ab91" />
            <rect x={44} y={44} width={44} height={44} fill="#35ab91" />
          </pattern>
        </defs>

        {/* INTERIOR WALLS (extended vertically so ZERO black bars appear!) */}
        <rect x={-400} y={-600} width={3000} height={1740} fill="#f7f0db" />
        {/* Checkered turquoise dado tiles */}
        <rect x={-400} y={1140} width={3000} height={440} fill="url(#cafeTiles)" />
        {/* Wood trim rail */}
        <rect x={-400} y={1126} width={3000} height={22} fill="#b57a44" stroke={INK} strokeWidth={5} />
        {/* Cafe floor */}
        <rect x={-400} y={1580} width={3000} height={940} fill="#9e8064" stroke={INK} strokeWidth={6} />

        {/* Wall Decor: Minimalist Clock, Mountain Painting, Green Pendant Lamp, Cup Shelf */}
        <g transform="translate(970, 740)">
          <circle r={42} fill="#fffdf7" stroke={INK} strokeWidth={6} />
          <line x1={0} y1={0} x2={0} y2={-24} stroke={INK} strokeWidth={5} strokeLinecap="round" />
          <line x1={0} y1={0} x2={18} y2={10} stroke={INK} strokeWidth={5} strokeLinecap="round" />
        </g>
        <g transform="translate(1165, 755)">
          <rect x={-72} y={-48} width={144} height={96} rx={4} fill="#a8d8f0" stroke="#b57a44" strokeWidth={12} />
          <rect x={-72} y={-48} width={144} height={96} rx={4} fill="none" stroke={INK} strokeWidth={5} />
          <polygon points="-64,42 -16,-14 34,42" fill="#5da66a" />
          <polygon points="0,42 42,-22 66,42" fill="#438a52" />
        </g>
        <g transform="translate(1095, 580)">
          <line x1={0} y1={-120} x2={0} y2={145} stroke={INK} strokeWidth={5} />
          <path d="M -56 184 Q 0 124 56 184 Z" fill="#5aa882" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <circle cx={0} cy={188} r={14} fill="#fff6c4" stroke={INK} strokeWidth={4} />
        </g>
        {/* Right shelf & counter */}
        <rect x={1440} y={880} width={180} height={18} rx={4} fill="#b57a44" stroke={INK} strokeWidth={5} />
        <rect x={1480} y={846} width={34} height={34} rx={4} fill="#ffffff" stroke={INK} strokeWidth={4} />
        <rect x={1530} y={846} width={34} height={34} rx={4} fill="#ffffff" stroke={INK} strokeWidth={4} />
        <rect x={1490} y={1150} width={260} height={430} fill="#b57d46" stroke={INK} strokeWidth={7} />

        {/* Background Cafe Customer reading "EL DIARIO" on left */}
        <g transform="translate(715, 1185) scale(0.76)">
          <Character who="cafeReader" x={0} y={0} seated expr="neutral" seed={20} />
          <rect x={-78} y={-110} width={120} height={105} rx={4} fill="#f2efe8" stroke={INK} strokeWidth={6} />
          <text x={-18} y={-82} textAnchor="middle" fontSize={18} fontWeight={900} fontFamily="Arial, sans-serif" fill={INK}>
            EL DIARIO
          </text>
          <line x1={-60} y1={-64} x2={24} y2={-64} stroke="#9c9c9c" strokeWidth={5} />
          <line x1={-60} y1={-46} x2={24} y2={-46} stroke="#9c9c9c" strokeWidth={5} />
          <line x1={-60} y1={-28} x2={12} y2={-28} stroke="#9c9c9c" strokeWidth={5} />
        </g>

        {/* MARCOS (left) & PABLO (right) seated at Cafe Table */}
        <Character
          who="marcos"
          x={920}
          y={1195}
          scale={0.94}
          seated
          expr={marcosExpr}
          armPose="onTable"
          lookX={marcosLookX}
          seed={21}
        />
        <Character
          who="pablo"
          x={1295}
          y={1195}
          scale={0.94}
          seated
          expr={pabloExpr}
          armPose="onTable"
          sweat={pabloSweat}
          headTilt={pabloTilt}
          lookX={-0.7}
          seed={22}
        />

        {/* White Cafe Table + Pedestal (strictly in front of seated legs!) */}
        <g transform="translate(880, 1200)">
          {/* Central black metal pedestal */}
          <rect x={215} y={24} width={20} height={350} fill="#3c4048" stroke={INK} strokeWidth={6} />
          <rect x={145} y={362} width={160} height={20} rx={8} fill="#3c4048" stroke={INK} strokeWidth={6} />
          {/* Tabletop */}
          <rect x={0} y={0} width={450} height={28} rx={8} fill="#ffffff" stroke={INK} strokeWidth={7} />
        </g>

        {/* Steaming Coffee Cups */}
        <CoffeeCup x={980} y={1200} scale={0.92} seed={1} />
        <CoffeeCup x={1230} y={1200} scale={0.92} seed={2} />
        {secondCoffee && (
          <>
            <CoffeeCup x={1055} y={1200} scale={0.88} seed={3} />
            <CoffeeCup x={1155} y={1200} scale={0.88} seed={4} />
          </>
        )}

        {/* Translucent Ghostly 300.000 Cash Stacks on the Table! */}
        {ghostCashAlpha > 0.01 && (
          <g opacity={ghostCashAlpha}>
            {[945, 1005, 1195, 1255].map((bx, i) => (
              <g key={i} transform={`translate(${bx}, 1192)`}>
                {[0, -18, -36].map((by, j) => (
                  <g key={j} transform={`translate(0, ${by})`}>
                    <rect x={-26} y={-18} width={52} height={18} rx={3} fill="#ffe066" stroke={INK} strokeWidth={4} />
                    <rect x={-7} y={-18} width={14} height={18} fill="#e67e22" />
                  </g>
                ))}
              </g>
            ))}
          </g>
        )}

        {/* EXTERIOR STOREFRONT OVERLAY ("CAFETERÍA LA ESQUINA" for intro zoom-in & final pull-back!) */}
        {exteriorAlpha > 0.01 && (
          <g opacity={exteriorAlpha}>
            {/* Upper cream brick facade & side pillars extended vertically so ZERO black bars ever appear! */}
            <rect x={-400} y={-600} width={3000} height={1230} fill="#f2e6cf" />
            <rect x={-400} y={630} width={1020} height={950} fill="#f2e6cf" />
            <rect x={1580} y={630} width={1020} height={950} fill="#f2e6cf" />
            {/* Sidewalk below window */}
            <rect x={-400} y={1460} width={3000} height={1060} fill="#d6d0c7" stroke={INK} strokeWidth={8} />
            <line x1={-400} y1={1740} x2={2600} y2={1740} stroke="#a6a096" strokeWidth={8} />

            {/* Subtle upper balconies */}
            {[610, 1020, 1430].map((bx, i) => (
              <g key={i} transform={`translate(${bx}, 360)`}>
                <rect x={0} y={0} width={170} height={80} fill="#6ea7d4" stroke={INK} strokeWidth={6} />
                <line x1={0} y1={34} x2={170} y2={34} stroke={INK} strokeWidth={5} />
                {[34, 68, 102, 136].map((rx, j) => (
                  <line key={j} x1={rx} y1={0} x2={rx} y2={80} stroke={INK} strokeWidth={4} />
                ))}
              </g>
            ))}

            {/* CAFETERÍA LA ESQUINA Black & Gold Sign */}
            <rect x={795} y={485} width={610} height={84} rx={8} fill="#26221e" stroke="#e3b84b" strokeWidth={8} />
            <text x={1100} y={542} textAnchor="middle" fontSize={42} fontWeight={900} fontFamily="Arial, sans-serif" fill="#fff8dc" letterSpacing="2">
              CAFETERÍA LA ESQUINA
            </text>

            {/* Green & White Striped Awning */}
            <g transform="translate(590, 595)">
              {Array.from({ length: 12 }).map((_, i) => (
                <rect
                  key={i}
                  x={i * 85}
                  y={0}
                  width={85}
                  height={66}
                  rx={6}
                  fill={i % 2 === 0 ? '#2e8a62' : '#ffffff'}
                  stroke={INK}
                  strokeWidth={6}
                />
              ))}
            </g>

            {/* Large Storefront Window Frame & Glass Reflection */}
            <rect x={620} y={660} width={960} height={800} fill="none" stroke="#857a6c" strokeWidth={14} />
            <line x1={1100} y1={660} x2={1100} y2={1460} stroke="#857a6c" strokeWidth={12} />
            <polygon points="680,680 790,680 650,1040 630,1040" fill="rgba(255,255,255,0.22)" />
            <polygon points="1160,680 1240,680 1120,980 1110,980" fill="rgba(255,255,255,0.18)" />

            {/* Sidewalk Chalkboard ("SÁBADO · CHURROS") */}
            <g transform="translate(1690, 1520)">
              <polygon points="-50,140 -26,0 26,0 50,140" fill="#3a332d" stroke={INK} strokeWidth={7} />
              <text x={0} y={66} textAnchor="middle" fontSize={18} fontWeight={800} fill="#ffffff" fontFamily="Arial, sans-serif">
                SÁBADO
              </text>
              <text x={0} y={96} textAnchor="middle" fontSize={18} fontWeight={800} fill="#ffe066" fontFamily="Arial, sans-serif">
                CHURROS
              </text>
            </g>

            {/* FINAL TWIST: Top-Hat Man walking calmly outside on the sidewalk carrying BOTH closed briefcases! */}
            {frame >= 730 && (
              <g>
                <Character
                  who="tophat"
                  x={walkerX}
                  y={1665}
                  scale={0.96}
                  expr="gentleSmile"
                  armPose="carryCases"
                  walkPhase={walkerPhase}
                  seed={25}
                />
                <Briefcase x={walkerX - 70} y={1545} scale={0.56} open={0} />
                <Briefcase x={walkerX + 70} y={1545} scale={0.56} open={0} />
              </g>
            )}
          </g>
        )}
      </svg>
    </Camera2D>
  );
};
