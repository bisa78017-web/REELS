import React from 'react';
import { interpolate, Easing, useCurrentFrame } from 'remotion';
import { Camera2D } from '../../components/Camera2D';
import { Character, INK } from '../../components/Characters';
import { BirthdayCar, BlueBike, RedMoto } from '../../components/Props2D';

export const SceneHallway: React.FC = () => {
  const frame = useCurrentFrame(); // 0..90 (17.80s..20.80s)
  const walkX = interpolate(frame, [0, 90], [0, 140]);
  const phase = frame * 0.28;

  return (
    <Camera2D
      keys={[
        { f: 0,  x: 540, y: 960, zoom: 1.02 },
        { f: 90, x: 590, y: 960, zoom: 1.08 },
      ]}
      vignette={0.22}
    >
      <svg width={1200} height={1920} viewBox="0 0 1200 1920">
        {/* Clean warm taupe hallway */}
        <rect width={1200} height={1290} fill="#d9cfc0" />
        <rect y={1290} width={1200} height={630} fill="#ece6da" />
        <line x1={0} y1={1290} x2={1200} y2={1290} stroke={INK} strokeWidth={8} />
        {/* Corridor floor perspective lines */}
        <line x1={380} y1={1290} x2={280} y2={1920} stroke="rgba(40,32,24,0.18)" strokeWidth={5} />
        <line x1={780} y1={1290} x2={900} y2={1920} stroke="rgba(40,32,24,0.18)" strokeWidth={5} />
        {/* Background window + brown door */}
        <rect x={80} y={500} width={220} height={320} fill="#b8c9d4" stroke={INK} strokeWidth={9} />
        <line x1={190} y1={500} x2={190} y2={820} stroke={INK} strokeWidth={7} />
        <rect x={760} y={640} width={250} height={650} fill="#8a603b" stroke={INK} strokeWidth={9} />
        <circle cx={972} cy={975} r={14} fill="#f2c94c" stroke={INK} strokeWidth={5} />

        {/* Marcos trailing behind frustrated */}
        <Character
          who="marcos"
          x={260 + walkX * 0.72}
          y={1360}
          scale={0.96}
          outfit="school"
          expr={frame > 40 ? 'frown' : 'neutral'}
          lookX={0.8}
          walkPhase={phase}
          seed={4}
        />
        {/* Pablo striding happily one step ahead! */}
        <Character
          who="pablo"
          x={680 + walkX}
          y={1360}
          scale={1.0}
          outfit="school"
          expr="bigLaugh"
          armPose="wave"
          walkPhase={phase + 1.1}
          seed={5}
        />
      </svg>
    </Camera2D>
  );
};

export const SceneClassroom: React.FC = () => {
  const frame = useCurrentFrame(); // 0..78 (20.80s..23.40s)
  const keys = [
    { f: 0,  x: 540, y: 960,  zoom: 1.0 },
    { f: 24, x: 540, y: 960,  zoom: 1.02 },
    { f: 32, x: 750, y: 1020, zoom: 1.48 }, // "un nueve" -> Zoom Pablo's 9!
    { f: 50, x: 750, y: 1020, zoom: 1.50 },
    { f: 58, x: 350, y: 1030, zoom: 1.52 }, // "contra su siete." -> Pan to Marcos's 7!
    { f: 78, x: 340, y: 1030, zoom: 1.56 },
  ];

  return (
    <Camera2D keys={keys} vignette={0.22}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <rect width={1080} height={1920} fill="#f2ecdc" />
        {/* Green Chalkboard */}
        <rect x={40} y={420} width={1000} height={420} rx={8} fill="#2d4234" stroke="#855a34" strokeWidth={18} />
        <rect x={40} y={420} width={1000} height={420} rx={8} fill="none" stroke={INK} strokeWidth={7} />
        <text x={540} y={530} textAnchor="middle" fill="#eef4ee" fontSize={54} fontWeight={900} fontFamily="Arial, sans-serif">
          EXAMEN DE MATES
        </text>
        <text x={240} y={635} fill="#dfe8df" fontSize={44} fontWeight={700} fontFamily="Arial, sans-serif">
          7 × 8 = ?
        </text>
        <text x={240} y={715} fill="#dfe8df" fontSize={44} fontWeight={700} fontFamily="Arial, sans-serif">
          36 : 4 = ?
        </text>
        <path d="M 650 700 L 730 610 L 810 700" fill="none" stroke="#eef4ee" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />

        {/* Characters behind desks */}
        <Character
          who="marcos"
          x={290}
          y={1210}
          scale={0.86}
          outfit="school"
          seated
          expr={frame > 52 ? 'jealous' : 'nervous'}
          sweat={frame < 52}
          lookX={0.8}
          seed={6}
        />
        <Character
          who="pablo"
          x={740}
          y={1210}
          scale={0.86}
          outfit="school"
          seated
          expr="bigLaugh"
          armPose="holdPaper"
          seed={7}
        />

        {/* Wooden School Desks */}
        <g transform="translate(120, 1185)">
          <rect x={0} y={0} width={340} height={180} rx={6} fill="#b88c5c" stroke={INK} strokeWidth={8} />
          <rect x={-14} y={-14} width={368} height={32} rx={6} fill="#d1a675" stroke={INK} strokeWidth={7} />
          <rect x={28} y={180} width={22} height={150} fill="#6b5035" stroke={INK} strokeWidth={6} />
          <rect x={290} y={180} width={22} height={150} fill="#6b5035" stroke={INK} strokeWidth={6} />
        </g>
        <g transform="translate(570, 1185)">
          <rect x={0} y={0} width={340} height={180} rx={6} fill="#b88c5c" stroke={INK} strokeWidth={8} />
          <rect x={-14} y={-14} width={368} height={32} rx={6} fill="#d1a675" stroke={INK} strokeWidth={7} />
          <rect x={28} y={180} width={22} height={150} fill="#6b5035" stroke={INK} strokeWidth={6} />
          <rect x={290} y={180} width={22} height={150} fill="#6b5035" stroke={INK} strokeWidth={6} />
        </g>

        {/* Marcos's Exam Paper: 7 */}
        <g transform="translate(390, 1085) rotate(-6)">
          <rect x={-68} y={-84} width={136} height={168} rx={4} fill="#ffffff" stroke={INK} strokeWidth={6} />
          <text x={-48} y={-50} fontSize={20} fontWeight={900} fontFamily="Arial, sans-serif" fill={INK}>
            MATES
          </text>
          {[0, 22, 44, 66].map((ly, i) => (
            <line key={i} x1={-48} y1={-12 + ly} x2={48} y2={-12 + ly} stroke="#b8b8b8" strokeWidth={4} />
          ))}
          <text x={18} y={-10} fontSize={58} fontWeight={900} fontFamily="Arial, sans-serif" fill="#c94b4b">
            7
          </text>
        </g>

        {/* Pablo's Exam Paper: 9 with Red Circle & Gold Star! */}
        <g transform="translate(880, 1030) rotate(5)">
          <rect x={-78} y={-96} width={156} height={192} rx={4} fill="#ffffff" stroke={INK} strokeWidth={6} />
          <text x={-56} y={-58} fontSize={22} fontWeight={900} fontFamily="Arial, sans-serif" fill={INK}>
            MATES
          </text>
          {[0, 24, 48, 72].map((ly, i) => (
            <line key={i} x1={-56} y1={-12 + ly} x2={56} y2={-12 + ly} stroke="#b8b8b8" strokeWidth={4} />
          ))}
          <circle cx={24} cy={-26} r={34} fill="none" stroke="#d92b2b" strokeWidth={6} />
          <text x={24} y={-8} textAnchor="middle" fontSize={60} fontWeight={900} fontFamily="Arial, sans-serif" fill="#d92b2b">
            9
          </text>
          <path d="M 56 -74 l 4 -10 l 4 10 l 10 4 l -10 4 l -4 10 l -4 -10 l -10 -4 z" fill="#f5c842" stroke={INK} strokeWidth={3} />
        </g>
      </svg>
    </Camera2D>
  );
};

export const SceneVehicles: React.FC = () => {
  const frame = useCurrentFrame(); // 0..83 (23.40s..26.15s)
  const motoX = interpolate(frame, [0, 50], [320, 760], { extrapolateRight: 'clamp' });
  const bikeX = interpolate(frame, [45, 83], [320, 560], { extrapolateLeft: 'clamp' });
  const isBike = frame >= 48;

  return (
    <Camera2D
      keys={[
        { f: 0,  x: 540, y: 1120, zoom: 1.32 },
        { f: 83, x: 540, y: 1120, zoom: 1.38 },
      ]}
      vignette={0.22}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        {/* Street wall & sidewalk */}
        <rect width={1080} height={1160} fill="#e8dfd0" />
        <rect x={360} y={540} width={340} height={620} fill="#8a603b" stroke={INK} strokeWidth={9} />
        <circle cx={652} cy={860} r={14} fill="#f2c94c" stroke={INK} strokeWidth={5} />
        <rect y={1160} width={1080} height={240} fill="#d6d2c9" stroke={INK} strokeWidth={7} />
        <rect y={1400} width={1080} height={520} fill="#6b6e75" stroke={INK} strokeWidth={7} />

        {!isBike ? (
          <g>
            {/* Speed lines */}
            <line x1={motoX - 310} y1={1160} x2={motoX - 200} y2={1160} stroke="#ffffff" strokeWidth={7} strokeLinecap="round" opacity={0.7} />
            <line x1={motoX - 280} y1={1220} x2={motoX - 180} y2={1220} stroke="#ffffff" strokeWidth={7} strokeLinecap="round" opacity={0.7} />
            {/* Pablo zooming happily on red motorcycle */}
            <Character who="pablo" x={motoX - 18} y={1200} scale={0.9} outfit="moto" seated expr="bigLaugh" armPose="moto" seed={8} />
            <RedMoto x={motoX} y={1330} scale={1.15} />
          </g>
        ) : (
          <g>
            {/* Marcos pedaling hard on blue bicycle */}
            <Character who="marcos" x={bikeX - 18} y={1205} scale={0.88} seated expr="frown" armPose="bike" lookX={0.9} seed={9} />
            <BlueBike x={bikeX} y={1335} scale={1.12} />
          </g>
        )}
      </svg>
    </Camera2D>
  );
};

export const SceneHouseSplit: React.FC = () => {
  const frame = useCurrentFrame(); // 0..97 (26.15s..29.40s)
  // At frame 58 ("contra su piso"), bottom half slides UP revealing Marcos's grey apartment block!
  const splitT = interpolate(frame, [56, 68], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const renderHouse = (yShift: number) => (
    <g transform={`translate(0, ${yShift})`}>
      <rect width={1080} height={1160} fill="#d2ecfa" />
      {/* Striped green lawn */}
      <rect y={1160} width={1080} height={760} fill="#67b346" />
      {[0, 180, 360, 540, 720, 900].map((gx, i) => (
        <rect key={i} x={gx} y={1160} width={90} height={760} fill="#76c454" />
      ))}
      {/* White picket fence */}
      {Array.from({ length: 16 }).map((_, i) => (
        <rect key={i} x={i * 70 + 8} y={1020} width={44} height={150} rx={8} fill="#ffffff" stroke={INK} strokeWidth={6} />
      ))}
      {/* Cute White House with Red Pitched Roof & Chimney */}
      <g transform="translate(80, 620)">
        <rect x={420} y={-20} width={66} height={160} fill="#c4bdb4" stroke={INK} strokeWidth={8} />
        <rect x={40} y={160} width={540} height={410} fill="#fffaf2" stroke={INK} strokeWidth={9} />
        <polygon points="0,170 310,-60 620,170" fill="#d94e2a" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        {/* Blue front door */}
        <rect x={120} y={320} width={130} height={250} rx={6} fill="#3674c4" stroke={INK} strokeWidth={8} />
        <circle cx={226} cy={450} r={10} fill="#f5ce47" />
        {/* Green-framed window */}
        <rect x={330} y={280} width={170} height={130} fill="#96d6f5" stroke="#3c8a52" strokeWidth={12} />
        <rect x={330} y={280} width={170} height={130} fill="none" stroke={INK} strokeWidth={6} />
        <line x1={415} y1={280} x2={415} y2={410} stroke={INK} strokeWidth={6} />
      </g>
      {/* Pink balloons */}
      <circle cx={110} cy={920} r={34} fill="#f06292" stroke={INK} strokeWidth={6} />
      <circle cx={155} cy={880} r={30} fill="#ec407a" stroke={INK} strokeWidth={6} />
      {/* Pablo waving happily in his garden! */}
      <Character who="pablo" x={660} y={1235} scale={0.86} expr="bigLaugh" armPose="wave" seed={10} />
    </g>
  );

  return (
    <Camera2D
      keys={[
        { f: 0,  x: 540, y: 960, zoom: 1.0 },
        { f: 97, x: 540, y: 960, zoom: 1.03 },
      ]}
      vignette={0.2}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        {renderHouse(-220 * splitT)}

        {/* Bottom half split-screen: Marcos's cramped grey apartment block! */}
        {splitT > 0.01 && (
          <g transform={`translate(0, ${1920 - 940 * splitT})`}>
            <rect width={1080} height={960} fill="#7d8491" stroke={INK} strokeWidth={12} />
            {/* Grid of tiny apartment windows */}
            {[80, 310, 540, 770].map((wx, c) =>
              [120, 420, 720].map((wy, r) => (
                <rect key={`${c}-${r}`} x={wx} y={wy} width={180} height={210} rx={6} fill="#505866" stroke={INK} strokeWidth={7} />
              ))
            )}
            {/* Center lit window with sad Marcos */}
            <g transform="translate(430, 360)">
              <rect x={0} y={0} width={220} height={240} rx={8} fill="#fcecc9" stroke={INK} strokeWidth={9} />
              <Character who="marcos" x={110} y={248} scale={0.62} seated expr="frown" seed={11} />
              <rect x={-14} y={232} width={248} height={22} rx={5} fill="#b8b0a2" stroke={INK} strokeWidth={7} />
            </g>
          </g>
        )}
      </svg>
    </Camera2D>
  );
};

export const ScenePingPong: React.FC = () => {
  const frame = useCurrentFrame(); // 0..120 (29.40s..33.40s)
  const ballCycle = (frame % 36) / 36;
  const ballX = ballCycle < 0.5 ? interpolate(ballCycle, [0, 0.5], [270, 810]) : interpolate(ballCycle, [0.5, 1], [810, 270]);
  const ballY = 1090 - Math.abs(Math.sin(ballCycle * Math.PI * 2)) * 120;

  return (
    <Camera2D
      keys={[
        { f: 0,   x: 540, y: 960, zoom: 1.0 },
        { f: 120, x: 540, y: 960, zoom: 1.08 },
      ]}
      vignette={0.22}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <rect width={1080} height={1920} fill="#d2ecfa" />
        {/* Rolling green hill */}
        <path d="M 0 840 Q 420 740 1080 1040 L 1080 1920 L 0 1920 Z" fill="#82c962" stroke={INK} strokeWidth={7} />
        {/* Striped lawn */}
        <rect y={1200} width={1080} height={720} fill="#67b346" />
        {[0, 180, 360, 540, 720, 900].map((gx, i) => (
          <rect key={i} x={gx} y={1200} width={90} height={720} fill="#76c454" />
        ))}
        {/* White picket fence */}
        {Array.from({ length: 16 }).map((_, i) => (
          <rect key={i} x={i * 70 + 6} y={1020} width={44} height={190} rx={8} fill="#ffffff" stroke={INK} strokeWidth={6} />
        ))}

        {/* Marcos left getting more annoyed */}
        <Character
          who="marcos"
          x={210}
          y={1375}
          scale={0.9}
          expr={frame > 65 ? 'jealous' : 'frown'}
          armPose="paddle"
          lookX={0.8}
          seed={12}
        />
        {/* Pablo right laughing joyfully */}
        <Character
          who="pablo"
          x={870}
          y={1375}
          scale={0.9}
          flip
          expr="bigLaugh"
          armPose="paddle"
          seed={13}
        />

        {/* Ping-pong table */}
        <g transform="translate(270, 1180)">
          <rect x={0} y={0} width={540} height={26} rx={5} fill="#2e8b6a" stroke={INK} strokeWidth={7} />
          <rect x={264} y={-34} width={12} height={38} fill="#ffffff" stroke={INK} strokeWidth={4} />
          <line x1={60} y1={26} x2={40} y2={195} stroke={INK} strokeWidth={10} />
          <line x1={480} y1={26} x2={500} y2={195} stroke={INK} strokeWidth={10} />
        </g>

        {/* Blue & red paddles + bouncing white ping-pong ball */}
        <circle cx={292} cy={1145} r={24} fill="#2b7de9" stroke={INK} strokeWidth={6} />
        <circle cx={788} cy={1145} r={24} fill="#e53935" stroke={INK} strokeWidth={6} />
        <circle cx={ballX} cy={ballY} r={12} fill="#ffffff" stroke={INK} strokeWidth={4} />
      </svg>
    </Camera2D>
  );
};

export const SceneBirthday: React.FC = () => {
  const frame = useCurrentFrame(); // 0..89 (35.75s..38.70s)
  const keys = [
    { f: 0,  x: 620, y: 980, zoom: 1.02 }, // Pablo + Red Car with giant gold bow!
    { f: 44, x: 660, y: 980, zoom: 1.08 },
    { f: 52, x: 320, y: 990, zoom: 1.18 }, // Pan to Marcos clapping bitterly!
    { f: 89, x: 300, y: 990, zoom: 1.24 },
  ];

  return (
    <Camera2D keys={keys} vignette={0.22}>
      <svg width={1320} height={1920} viewBox="0 0 1320 1920">
        <rect width={1320} height={1160} fill="#d2ecfa" />
        <rect y={1160} width={1320} height={760} fill="#67b346" />
        {[0, 180, 360, 540, 720, 900, 1080].map((gx, i) => (
          <rect key={i} x={gx} y={1160} width={90} height={760} fill="#76c454" />
        ))}

        {/* House in background */}
        <g transform="translate(220, 580)">
          <rect x={40} y={160} width={680} height={420} fill="#fffaf2" stroke={INK} strokeWidth={9} />
          <polygon points="0,170 380,-60 760,170" fill="#c94a2a" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          {/* FELIZ CUMPLE Banner */}
          <rect x={140} y={240} width={480} height={78} rx={10} fill="#fff2cc" stroke={INK} strokeWidth={7} />
          <text x={380} y={295} textAnchor="middle" fontSize={44} fontWeight={900} fontFamily="Arial, sans-serif" fill="#d92b2b">
            FELIZ CUMPLE
          </text>
        </g>

        {/* Bunting Flags & Balloons (raised cleanly above FELIZ CUMPLE banner!) */}
        <path d="M 40 695 Q 660 805 1280 695" fill="none" stroke={INK} strokeWidth={5} />
        {[140, 260, 380, 500, 620, 740, 860, 980, 1100].map((bx, i) => (
          <polygon
            key={i}
            points={`${bx},735 ${bx + 46},740 ${bx + 20},798`}
            fill={['#e53935', '#fbc02d', '#1e88e5', '#43a047'][i % 4]}
            stroke={INK}
            strokeWidth={4}
          />
        ))}
        <circle cx={190} cy={690} r={38} fill="#f06292" stroke={INK} strokeWidth={6} />
        <circle cx={245} cy={660} r={36} fill="#ffca28" stroke={INK} strokeWidth={6} />
        <circle cx={1020} cy={710} r={38} fill="#42a5f5" stroke={INK} strokeWidth={6} />
        <circle cx={1075} cy={680} r={34} fill="#ec407a" stroke={INK} strokeWidth={6} />

        {/* Falling Confetti */}
        {Array.from({ length: 18 }).map((_, i) => {
          const cx = 140 + ((i * 73) % 1040);
          const cy = 600 + ((frame * 6 + i * 57) % 660);
          return (
            <rect
              key={i}
              x={cx}
              y={cy}
              width={16}
              height={10}
              rx={2}
              transform={`rotate(${frame * 5 + i * 35} ${cx} ${cy})`}
              fill={['#ff5252', '#ffd740', '#40c4ff', '#69f0ae'][i % 4]}
            />
          );
        })}

        {/* Marcos clapping bitterly on left between happy guests */}
        <Character who="marcos" x={300} y={1320} scale={0.86} partyHat expr="jealous" armPose="clap" lookX={0.8} seed={14} />
        <Character who="guestGreen" x={485} y={1320} scale={0.84} expr="bigLaugh" armPose="wave" seed={15} />

        {/* Pablo celebrating next to his brand new red convertible car with golden bow! */}
        <Character who="pablo" x={675} y={1320} scale={0.88} partyHat expr="bigLaugh" armPose="wave" seed={16} />
        <BirthdayCar x={930} y={1340} scale={1.08} />
      </svg>
    </Camera2D>
  );
};
