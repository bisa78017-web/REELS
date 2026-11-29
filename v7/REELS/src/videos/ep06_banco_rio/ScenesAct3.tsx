// Ep06 — ACT III (A25–A35): the evidence, recognition, the trial, the name it got, and back to where it began.
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { INK7 } from '../../v7/GeometryV7';
import { Head7, HUSBAND, MARIA, OUT_HUSBAND, OUT_MARIA, SeatedPerson } from '../../v7/RigV7';
import { ALICIA, blinkAt, breathAt, breathePose, crowdLook, OUT_ALICIA, OUT_VICTIM, StandingPerson, talkAt, VICTIM, walkPhase } from '../../v7/RigV7Motion';
import { UnderDeskBG, UnderDeskFG, UnderDeskLight } from '../../v7/BankSetsV7';
import { StreetBG, StreetDefs, StreetLamps, StreetMG } from '../../v7/SetsStreetV7';
import { Bench, CourtBG, Dim, LightPool, OfficeBG, OfficeDesk, Shaft, VaultBG, WitnessTable } from '../../v7/SetsInteriorV7';
import { L_COURT, L_DESK, L_DUSK, L_MORNING, L_OFFICE, MARIA_OLD, P_CHAIR, P_HUG } from './Cast';
import { FgPlant, Judges } from './ScenesAct1';
import { Dust, ramp, Shot, smooth } from './ShotKit';

// ---------------------------------------------------------------------------- A25 recovered jewels, photographed
export const A25: React.FC = () => {
  const f = useCurrentFrame(), p = 'a25';
  const flash = [107, 126].reduce((m, t) => Math.max(m, f >= t && f < t + 6 ? 1 - (f - t) / 6 : 0), 0);
  const slide = smooth(f, 168, 215);
  return (
    <Shot p={p} keys={[{ f: 0, x: 380, y: 1200, zoom: 2.3 }, { f: 160, x: 300, y: 1210, zoom: 2.15, ease: 'linear' }, { f: 240, x: 420, y: 1215, zoom: 2.0, ease: 'linear' }]} vignette={0.45} drift={0.2}
      mg={<g>
        <OfficeBG f={f} />
        <OfficeDesk x={300} y={1240} f={f} evidence={ramp(f, 5, 70)} tags={f > 60} />
        {/* printed photos slide toward the owners' side of the desk */}
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${760 - slide * (200 + i * 70)},${1224 - i * 3}) rotate(${-6 + i * 5})`} opacity={slide > 0.02 ? 1 : 0}>
            <rect x={-46} y={-30} width={92} height={60} fill="#fbfaf6" stroke={INK7} strokeWidth={3} />
            <rect x={-40} y={-24} width={80} height={44} fill="#2a2f3a" />
            <circle cx={0} cy={-2} r={12} fill="#e2b04a" />
          </g>
        ))}
        <LightPool id={`${p}_lamp`} cx={560} cy={1170} rx={520} ry={260} c="#ffd88f" o={0.85} />
        <Dim c="#20263a" o={0.3} />
        {/* camera body peeking from the top of frame on the flash */}
        <g transform={`translate(420,${1080 - smooth(f, 95, 105) * 40 + smooth(f, 140, 150) * 60})`} opacity={f > 90 && f < 150 ? 1 : 0}>
          <rect x={-70} y={-60} width={140} height={70} rx={10} fill="#1d1d22" /><circle cx={0} cy={0} r={26} fill="#3a3a44" stroke="#111" strokeWidth={4} /><circle cx={0} cy={0} r={12} fill="#6a7a9a" />
        </g>
      </g>}
      overlay={<AbsoluteFill style={{ backgroundColor: '#fffdf4', opacity: flash * 0.9 }} />}
    />
  );
};

// ---------------------------------------------------------------------------- A26 the owner recognises her medal
export const A26: React.FC = () => {
  const f = useCurrentFrame(), p = 'a26';
  const rec = smooth(f, 14, 30), hand = smooth(f, 34, 56);
  const pose = breathePose({
    ...P_CHAIR, hands: 'free', headTilt: -6 + rec * 4,
    wrL: [-70, -470], elL: [-150, -470],
    elR: [140, -520 - hand * 60], wrR: [60 - hand * 100, -560 - hand * 190],
  }, f, 4, 1.4);
  return (
    <Shot p={p} keys={[{ f: 0, x: 600, y: 1010, zoom: 1.7 }, { f: 118, x: 620, y: 960, zoom: 2.05, ease: 'linear' }]} vignette={0.42}
      mg={<g>
        <OfficeBG f={f} />
        <SeatedPerson id={`${p}_v`} x={620} y={1640} s={0.72} L={VICTIM} O={OUT_VICTIM} pose={pose} expr={rec > 0.5 ? 'moved' : 'listen'} light={L_OFFICE} headFlip
          look={rec > 0.5 ? [-2, 10] : [-6, 6]} blink={blinkAt(f, 9)} wet={rec > 0.6}
          front={<g transform={`translate(${-70},${-500}) rotate(-12)`}>
            <rect x={-70} y={-50} width={140} height={100} fill="#fbfaf6" stroke={INK7} strokeWidth={4} />
            <rect x={-60} y={-40} width={120} height={70} fill="#2a2f3a" />
            <circle cx={0} cy={-6} r={18} fill="#e2b04a" stroke="#7a5a1a" strokeWidth={3} />
            <path d="M-26,-40 L0,-24 L26,-40" stroke="#d9a83a" strokeWidth={4} fill="none" />
          </g>} />
        <LightPool id={`${p}_lamp`} cx={760} cy={1000} rx={520} ry={420} c="#ffd88f" o={0.75} />
        <Dim c="#20263a" o={0.28} />
      </g>}
      fg={<g filter={`url(#${p}_dof9)`} transform="translate(1000,1500)"><rect x={-60} y={-10} width={120} height={16} rx={6} fill="#b8933a" /><rect x={-6} y={-150} width={12} height={140} fill="#b8933a" /><path d="M-110,-150 C-100,-200 100,-200 110,-150 Z" fill="#1f4a34" /></g>}
    />
  );
};

// ---------------------------------------------------------------------------- A27 match cut: from the box to the evidence bag
const EvidenceBag: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-120} y={-100} width={240} height={200} rx={8} fill="#e8f0f4" opacity={0.35} stroke="#9fb0bc" strokeWidth={4} />
    <rect x={-120} y={-100} width={240} height={18} fill="#c0272d" opacity={0.8} />
    <circle cx={0} cy={0} r={34} fill="#e2b04a" stroke="#7a5a1a" strokeWidth={5} />
    <path d="M-12,-8 L12,-8 M0,-20 L0,4" stroke="#7a5a1a" strokeWidth={5} />
    <path d="M-60,-90 C-40,-50 -20,-34 -8,-32 M60,-90 C40,-50 20,-34 8,-32" stroke="#d9a83a" strokeWidth={6} fill="none" />
    <rect x={40} y={40} width={90} height={50} fill="#fbf5d8" stroke={INK7} strokeWidth={3} />
    <text x={85} y={62} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={13} fill="#c0272d">EVIDENCIA</text>
    <path d={'M50,74 L120,74 M50,82 L104,82'} stroke="#888" strokeWidth={3} />
    <path d="M-100,-70 L-60,90" stroke="#fff" strokeWidth={10} opacity={0.35} />
  </g>
);
export const A27: React.FC = () => {
  const f = useCurrentFrame();
  const mix = interpolate(f, [62, 82], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: 1 - mix }}>
        <Shot p="a27a" keys={[{ f: 0, x: 584, y: 528, zoom: 3.2 }, { f: 82, x: 584, y: 528, zoom: 3.6, ease: 'linear' }]} vignette={0.5} drift={0.1}
          mg={<g><VaultBG f={f} open={(i) => (i === 30 ? 1 : (i * 7) % 5 === 0 ? 0.8 : 0)} medalBox={30} /><LightPool id="a27a_g" cx={584} cy={528} rx={90} ry={70} c="#ffd27a" o={0.9} mode="screen" /><Dim c="#2c3446" o={0.35} /></g>} />
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: mix }}>
        <Shot p="a27b" keys={[{ f: 0, x: 300, y: 1180, zoom: 3.4 }, { f: 165, x: 300, y: 1190, zoom: 2.6, ease: 'outCubic' }]} vignette={0.45} drift={0.15}
          mg={<g><OfficeBG f={f} /><OfficeDesk x={300} y={1240} f={f} /><EvidenceBag x={300} y={1180} /><LightPool id="a27b_l" cx={420} cy={1160} rx={420} ry={260} c="#ffd88f" o={0.8} /><Dim c="#20263a" o={0.25} /></g>} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------- A28 the witnesses at the trial (lateral)
export const A28: React.FC = () => {
  const f = useCurrentFrame(), p = 'a28';
  const W: Array<[typeof MARIA, typeof OUT_MARIA, number]> = [[MARIA_OLD, { ...OUT_MARIA, top: '#4a5a6e', topShade: '#2c3646', topLight: '#6f8096' }, 300], [VICTIM, OUT_VICTIM, 820], [ALICIA, OUT_ALICIA, 1340]];
  const camX = 300 + ramp(f, 0, 256) * 1040;
  return (
    <Shot p={p} keys={[{ f: 0, x: 300, y: 1130, zoom: 1.5 }, { f: 256, x: 1340, y: 1120, zoom: 1.56, ease: 'linear' }]}
      bg={<CourtBG f={f} judges={<Judges f={f} />} />} bgDepth={0.55}
      mg={<g>
        <Shaft id={`${p}_w`} pts="-560,-200 -260,-200 1200,1800 400,1800" c="#ffe2a8" o={0.3} />
        {W.map(([L, O, x], i) => {
          const near = Math.abs(camX - x) < 260;
          return <SeatedPerson key={i} id={`${p}_w${i}`} x={x} y={1640} s={0.72} L={L} O={O} pose={breathePose(P_CHAIR, f, i + 1)} expr={near ? 'resolve' : 'listen'} light={L_COURT} headFlip
            look={[-8, near ? -2 : 4]} blink={blinkAt(f, i + 4)} talk={talkAt(f, i + 2, near)} />;
        })}
        {[300, 820, 1340].map((x) => <WitnessTable key={x} x={x + 80} y={1390} s={0.9} />)}
        <LightPool id={`${p}_k`} cx={820} cy={1000} rx={900} ry={420} c="#ffd9a0" o={0.55} />
        <Dim c="#3a2a30" o={0.18} />
        <Dust f={f} x={-200} y={300} w={1900} h={1300} n={40} c="#ffe8c4" />
      </g>}
      fg={<g filter={`url(#${p}_dof9)`}><Bench x={-400} y={1760} w={2400} /></g>}
    />
  );
};

// ---------------------------------------------------------------------------- A29 each statement rebuilds a different part
export const A29: React.FC = () => {
  const f = useCurrentFrame(), p = 'a29';
  return (
    <Shot p={p} keys={[{ f: 0, x: 300, y: 1170, zoom: 2.4 }, { f: 129, x: 300, y: 1190, zoom: 2.0, ease: 'outCubic' }]} vignette={0.42} drift={0.15}
      mg={<g>
        <OfficeBG f={f} />
        <OfficeDesk x={300} y={1240} f={f} plan={ramp(f, 4, 110)} />
        <LightPool id={`${p}_lamp`} cx={420} cy={1180} rx={480} ry={260} c="#ffd88f" o={0.85} />
        <Dim c="#20263a" o={0.28} />
      </g>}
    />
  );
};

// ---------------------------------------------------------------------------- A30 the verdict (wide, from the back of the room)
export const A30: React.FC = () => {
  const f = useCurrentFrame(), p = 'a30';
  return (
    <Shot p={p} keys={[{ f: 0, x: 540, y: 820, zoom: 0.92 }, { f: 75, x: 540, y: 780, zoom: 1.04, ease: 'linear' }]} vignette={0.4}
      mg={<g>
        <CourtBG f={f} judges={<Judges f={f} />} />
        <Shaft id={`${p}_w1`} pts="-560,-200 -260,-200 600,1500 -200,1500" c="#ffe2a8" o={0.35} />
        <Shaft id={`${p}_w2`} pts="1260,-200 1560,-200 1100,1500 500,1500" c="#ffe2a8" o={0.25} />
        <WitnessTable x={540} y={1240} s={0.8} />
        <Dim c="#3a2a30" o={0.2} />
      </g>}
      fg={<g><g filter={`url(#${p}_sil)`}>{Array.from({ length: 5 }, (_, i) => <g key={i} transform={`translate(${-60 + i * 300},${2010 + (i % 2) * 30}) scale(1.7)`}><ellipse cx={0} cy={-300} rx={84} ry={92} /><path d="M-120,0 C-120,-150 -80,-230 0,-230 C80,-230 120,-150 120,0 Z" /></g>)}</g><Bench x={-400} y={1840} w={2400} /></g>}
    />
  );
};

// ---------------------------------------------------------------------------- A31 what nobody saw: down to the curb drain at dusk
export const A31: React.FC = () => {
  const f = useCurrentFrame(), p = 'a31';
  return (
    <Shot p={p} keys={[{ f: 0, x: 780, y: 820, zoom: 1.1 }, { f: 123, x: 1250, y: 1480, zoom: 2.5, ease: 'inOutCubic' }]} vignette={0.42}
      defs={<StreetDefs tod="dusk" />}
      bg={<StreetBG tod="dusk" p={p} />}
      mg={<g>
        <StreetMG tod="dusk" f={f} />
        <StreetLamps tod="dusk" />
        {Array.from({ length: 10 }, (_, i) => {
          const k = ((f * 0.9 + i * 13) % 40) / 40;
          return <path key={i} d={`M${1170 + i * 16},${1440 + k * 50} l0,10`} stroke="#9fc4d8" strokeWidth={3} opacity={1 - k} />;
        })}
        <path d="M1050,1496 C1120,1494 1170,1490 1200,1486" stroke="#9fc4d8" strokeWidth={6} opacity={0.6} />
        <Dim c="#2a2a50" o={0.25} />
      </g>}
    />
  );
};

// ---------------------------------------------------------------------------- A32 what people could tell afterwards (triptych of faces)
const Panel: React.FC<{ i: number; f: number; L: typeof MARIA; bg: string; accent: string; flip?: boolean }> = ({ i, f, L, bg, accent, flip }) => {
  const enter = smooth(f, i * 14, i * 14 + 18);
  const dx = (1 - enter) * (i % 2 ? 1100 : -1100);
  const zoom = 1 + ramp(f, 0, 133) * 0.08;
  return (
    <g transform={`translate(${dx},${i * 640})`}>
      <clipPath id={`tp${i}`}><rect x={0} y={6} width={1080} height={628} /></clipPath>
      <g clipPath={`url(#tp${i})`}>
        <rect x={0} y={0} width={1080} height={640} fill={bg} />
        <circle cx={flip ? 300 : 780} cy={220} r={360} fill={accent} opacity={0.35} />
        <g transform={`translate(540,${360 - breathAt(f, i) * 0.5}) scale(${1.15 * zoom})`}>
          <Head7 id={`tph${i}`} L={L} expr={i === 1 ? 'moved' : 'resolve'} lit={flip ? 'near' : 'far'} flip={flip} look={[-6, 0]} blink={blinkAt(f, i + 3)} talk={talkAt(f, i + 1, i !== 1)} />
        </g>
        <rect x={0} y={0} width={1080} height={640} fill="url(#tpVig)" />
      </g>
      <rect x={0} y={6} width={1080} height={628} fill="none" stroke="#14100f" strokeWidth={12} />
    </g>
  );
};
export const A32: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: '#14100f' }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs><radialGradient id="tpVig" cx="0.5" cy="0.5" r="0.7"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.45} /></radialGradient></defs>
        <Panel i={0} f={f} L={MARIA_OLD} bg="#6e4a34" accent="#ffd9a0" flip />
        <Panel i={1} f={f} L={VICTIM} bg="#3a4250" accent="#ffd88f" />
        <Panel i={2} f={f} L={ALICIA} bg="#d9cdb0" accent="#fff1cc" flip />
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------- A33 "el robo del siglo" (kiosk pull-back)
export const A33: React.FC = () => {
  const f = useCurrentFrame(), p = 'a33';
  return (
    <Shot p={p} keys={[{ f: 0, x: 1490, y: 1100, zoom: 3.4 }, { f: 96, x: 1380, y: 1020, zoom: 1.12, ease: 'outCubic' }]} vignette={0.38}
      defs={<StreetDefs tod="dusk" />}
      bg={<StreetBG tod="dusk" p={p} />}
      mg={<g>
        <StreetMG tod="dusk" f={f} headline />
        <StreetLamps tod="dusk" xs={[1100, 2000]} />
        <LightPool id={`${p}_k`} cx={1490} cy={1080} rx={320} ry={220} c="#fff1c8" o={0.7} mode="screen" />
        <Dim c="#2a2a50" o={0.22} />
      </g>}
    />
  );
};

// ---------------------------------------------------------------------------- A34 it began with something simple (morning, to the door)
export const A34: React.FC = () => {
  const f = useCurrentFrame(), p = 'a34';
  const k = smooth(f, 0, 150), mx = 120 + k * 520, hx = mx - 150;
  const walking = f < 146;
  return (
    <Shot p={p} keys={[{ f: 0, x: 160, y: 1140, zoom: 1.45 }, { f: 150, x: 640, y: 1110, zoom: 1.6, ease: 'inOutCubic' }, { f: 177, x: 660, y: 1100, zoom: 1.66, ease: 'linear' }]}
      defs={<StreetDefs tod="morning" />}
      bg={<StreetBG tod="morning" p={p} />}
      mg={<g>
        <StreetMG tod="morning" f={f} />
        <StandingPerson id={`${p}_h`} x={hx} y={1438} s={0.44} L={HUSBAND} O={OUT_HUSBAND} expr="neutral" light={L_MORNING} headFlip
          st={walking ? { walk: walkPhase((hx + 30) / 0.44), facing: 1 } : { headTilt: 2 }} look={f > 150 ? [8, 0] : [-8, 0]} blink={blinkAt(f, 2)} f={f} seed={2} />
        <StandingPerson id={`${p}_m`} x={mx} y={1452} s={0.45} L={MARIA} O={OUT_MARIA} expr="neutral" light={L_MORNING} headFlip
          st={walking ? { walk: walkPhase((mx - 120) / 0.45) + 1.2, facing: 1 } : { headTilt: -3 }} look={f > 150 ? [-10, -4] : [-6, 0]} blink={blinkAt(f, 5)} f={f} seed={5} />
        <LightPool id={`${p}_sun`} cx={200} cy={900} rx={1300} ry={900} c="#fff1c8" o={0.5} />
      </g>}
      fg={<FgPlant x={1180} y={2050} flip />}
    />
  );
};

// ---------------------------------------------------------------------------- A35 under a desk, not knowing how long (final push to her eyes)
export const A35: React.FC = () => {
  const f = useCurrentFrame(), p = 'a35';
  return (
    <Shot p={p} keys={[{ f: 0, x: 540, y: 900, zoom: 1.3 }, { f: 162, x: 560, y: 810, zoom: 2.05, ease: 'inOutCubic' }]} vignette={0.5} drift={0.2}
      bg={<UnderDeskBG p={p} />}
      mg={<g>
        <SeatedPerson id={`${p}_m`} x={560} y={1938} s={1.62} L={MARIA} O={OUT_MARIA} pose={breathePose({ ...P_HUG, headTilt: -4 }, f, 2, 1.6)} expr="worried" look={[-10 + ramp(f, 60, 120) * 6, -3]} light={L_DESK} blink={blinkAt(f, 4)} />
        <UnderDeskLight p={p} shift={ramp(f, 0, 162) * 70} />
      </g>}
      fg={<UnderDeskFG p={p} />}
    />
  );
};

void L_DUSK; void L_DESK; void StandingPerson; void Dust;
