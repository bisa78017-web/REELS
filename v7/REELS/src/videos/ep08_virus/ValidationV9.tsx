// Ep08 V9 validation: 4 frames (micro virion · Li Wenliang in a Wuhan hospital · empty city · Karikó in the lab) + 10 s preview.
import React from 'react';
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame } from 'remotion';
import { INK7 } from '../../v7/GeometryV7';
import { blinkAt, StandingPerson, talkAt, walkPhase } from '../../v7/RigV7Motion';
import { MicroScene } from '../../v9/MicroV9';
import { EmptyCity, HospitalCorridor, KARIKO, Lab, LI, NURSE, PATIENT } from '../../v9/SetsV9';
import { Shot, smooth } from '../ep06_banco_rio/ShotKit';
import { Plaque } from '../ep07_tham_luang/Kit07';

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Iris transition: the frame is seen through a circle of radius r (screen px) centered at (x,y); a glow rims the edge. */
export const Iris: React.FC<{ r: number; x?: number; y?: number; glow?: string }> = ({ r, x = 540, y = 960, glow = '#bff3ff' }) => (
  <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
    <defs><mask id="iris"><rect width={1080} height={1920} fill="#fff" /><circle cx={x} cy={y} r={Math.max(0, r)} fill="#000" /></mask></defs>
    <rect width={1080} height={1920} fill="#04080c" mask="url(#iris)" />
    {r > 0 && r < 900 ? <circle cx={x} cy={y} r={r} fill="none" stroke={glow} strokeWidth={6 + 30 * (1 - r / 900)} opacity={0.5} /> : null}
  </svg>
);

/** Phone held in a hand (body units): glowing screen with chat bubbles typing in. */
const Phone: React.FC<{ f: number }> = ({ f }) => (
  <g transform="rotate(-8) translate(-50,-150)">
    <rect x={0} y={0} width={100} height={190} rx={14} fill="#16181c" stroke={INK7} strokeWidth={5} />
    <rect x={7} y={12} width={86} height={166} rx={6} fill="#dff2e8" />
    {[0, 1, 2].map((i) => <rect key={i} x={i % 2 ? 30 : 14} y={26 + i * 34} width={Math.min(56, Math.max(0, (f - i * 14) * 2))} height={22} rx={8} fill={i % 2 ? '#9be08a' : '#ffffff'} stroke="#7aa08a" strokeWidth={1.5} />)}
  </g>
);

// 1 · microscopic SARS-CoV-2
export const W1Micro: React.FC = () => {
  const f = useCurrentFrame();
  return <Shot p="w1" drift={0.2} vignette={0.35} keys={[{ f: 0, x: 540, y: 960, zoom: 1.0, rot: -2 }, { f: 120, x: 560, y: 930, zoom: 1.22, rot: 1, ease: 'inOutCubic' }]}
    mg={<MicroScene f={f} />} overlay={<Plaque title="SARS-CoV-2" subtitle="Ilustración científica estilizada del virus" at={10} />} />;
};
// 2 · Li Wenliang, Wuhan hospital, 30 Dec 2019 — writes to colleagues, pauses, looks up worried
export const W2Li: React.FC = () => {
  const f = useCurrentFrame();
  const look = smooth(f, 40, 56) * (1 - smooth(f, 86, 100));
  const type = Math.sin(f * 1.3) * 6 * (1 - look);
  const nw = f * 1.6;
  return <Shot p="w2" drift={0.15} vignette={0.3} keys={[{ f: 0, x: 520, y: 1180, zoom: 1.55 }, { f: 110, x: 560, y: 1080, zoom: 1.28, ease: 'inOutCubic' }]}
    mg={<HospitalCorridor f={f}>
      <StandingPerson id="nurse" x={760 - nw * 0.3} y={1210} s={0.22} L={NURSE.L} O={NURSE.O} expr="neutral" light={[0, -1]} headFlip look={[-8, 0]} st={{ walk: walkPhase(nw / 0.22 * 0.3), facing: -1, stride: 60 }} f={f} seed={3} />
      <StandingPerson id="pat" x={880} y={1300} s={0.3} L={PATIENT.L} O={PATIENT.O} expr="downcast" light={[0, -1]} headFlip look={[-6, 6]} st={{ handL: [-60, -560], handR: [40, -500], chest: 6, headTilt: 10, weight: 1 }} blink={blinkAt(f, 4)} f={f} seed={4} />
      <StandingPerson id="li" x={440} y={2080} s={1.05} L={LI.L} O={LI.O} expr={look > 0.5 ? 'worried' : 'listen'} light={[0.3, -1]} look={[lerp(2, 10, look), lerp(16, -2, look)]}
        st={{ handR: [70 + type * 0.3, lerp(-650, -600, look)], handL: [-40, lerp(-620, -580, look)], gestL: 'hold', gestR: 'hold', headTilt: lerp(18, -2, look), chest: lerp(5, -2, look), weight: look > 0.5 ? -1 : 1 }}
        hold={<Phone f={f} />} blink={blinkAt(f, 2)} f={f} seed={2} />
      <ellipse cx={480} cy={1330} rx={150} ry={120} fill="#c8ffe8" opacity={0.16 * (1 - look)} style={{ mixBlendMode: 'screen' }} />
    </HospitalCorridor>}
    overlay={<Plaque title="Li Wenliang" subtitle="Oftalmólogo · Wuhan · 30 de diciembre de 2019" at={12} />} />;
};
// 3 · empty city under lockdown
export const W3City: React.FC = () => {
  const f = useCurrentFrame();
  return <Shot p="w3" drift={0.1} vignette={0.3} keys={[{ f: 0, x: 560, y: 820, zoom: 1.15 }, { f: 120, x: 540, y: 1160, zoom: 1.05, ease: 'inOutCubic' }]}
    mg={<EmptyCity f={f} />} overlay={<Plaque title="Wuhan" subtitle="Confinamiento · 23 de enero de 2020" at={12} />} />;
};
// 4 · Katalin Karikó pipetting (mRNA research)
export const W4Kariko: React.FC = () => {
  const f = useCurrentFrame();
  const press = Math.max(0, Math.sin(f * 0.12)) ** 3, think = smooth(f, 70, 90);
  return <Shot p="w4" drift={0.15} vignette={0.25} keys={[{ f: 0, x: 600, y: 1250, zoom: 1.4 }, { f: 110, x: 520, y: 1180, zoom: 1.3, ease: 'inOutQuad' }]}
    mg={<Lab f={f}>
      <StandingPerson id="kk" x={560} y={2160} s={1.0} L={KARIKO.L} O={KARIKO.O} expr={think > 0.5 ? 'resolve' : 'listen'} light={[-0.7, -0.6]} look={[lerp(4, -8, think), lerp(14, -4, think)]}
        st={{ handR: [110, lerp(-640, -600, press)], handL: [-70, -640], gestL: 'hold', gestR: 'hold', headTilt: lerp(16, 2, think), chest: lerp(6, 0, think), weight: 1 }}
        hold={<g transform="rotate(-6)"><rect x={-12} y={-150} width={26} height={170} rx={10} fill="#e8eaee" stroke={INK7} strokeWidth={4} /><rect x={-6} y={-178 + press * 16} width={14} height={30} rx={5} fill="#3a6ac8" stroke={INK7} strokeWidth={3} /><path d="M-4,20 L0,110 L6,20 Z" fill="#f4f6f6" stroke={INK7} strokeWidth={2.5} /></g>}
        holdL={<g transform="rotate(10)"><rect x={-12} y={-40} width={24} height={86} rx={11} fill="#f6f8f8" stroke={INK7} strokeWidth={3} /><rect x={-10} y={10} width={20} height={34} rx={9} fill="#f4c0cc" /></g>}
        blink={blinkAt(f, 6)} talk={0} f={f} seed={6} />
      {/* foreground bench edge, tube rack and lab notebook */}
      <rect x={-400} y={1700} width={1900} height={60} fill="#1c1e22" />
      <rect x={-400} y={1760} width={1900} height={800} fill="#8a7860" />
      <g transform="translate(860,1700)"><rect x={-110} y={-40} width={220} height={40} fill="#f0f0ea" stroke={INK7} strokeWidth={3} />{Array.from({ length: 8 }, (_, k) => <rect key={k} x={-100 + k * 26} y={-96} width={14} height={70} rx={7} fill="#f6f8f8" stroke={INK7} strokeWidth={2} />)}</g>
      <g transform="translate(240,1700) rotate(-4)"><rect x={-110} y={-24} width={220} height={24} fill="#f4f0e2" stroke={INK7} strokeWidth={3} />{[0, 1, 2].map((r) => <path key={r} d={`M-90,${-16 + r * 6} h170`} stroke="#5a6a9a" strokeWidth={1.5} />)}</g>
    </Lab>}
    overlay={<Plaque title="Katalin Karikó" subtitle="Bioquímica · investigación del ARN mensajero" at={12} />} />;
};

export const Ep08ValV9: React.FC = () => {
  const k = useCurrentFrame();
  const C = [W1Micro, W2Li, W3City, W4Kariko][k];
  return <AbsoluteFill style={{ backgroundColor: '#000' }}><Sequence from={-[60, 70, 60, 50][k]}><C /></Sequence></AbsoluteFill>;
};

/** 10 s preview: micro → (iris through a droplet onto Li's phone) → hospital → whip to the empty city → fade to the lab. */
export const Ep08PreviewV9: React.FC = () => {
  const f = useCurrentFrame();
  const A = 84, B = 174, C2 = 236;
  const irisOut = interpolate(f, [A - 22, A], [1400, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const irisIn = interpolate(f, [A, A + 22], [0, 1400], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      <Sequence durationInFrames={A}><W1Micro /><Iris r={irisOut} /></Sequence>
      <Sequence from={A} durationInFrames={B - A}><W2Li /><Iris r={irisIn} x={500} y={1180} glow="#c8ffe8" /></Sequence>
      <Sequence from={B} durationInFrames={C2 - B}><WhipIn><W3City /></WhipIn></Sequence>
      <Sequence from={C2} durationInFrames={310 - C2}><FadeIn><W4Kariko /></FadeIn></Sequence>
    </AbsoluteFill>
  );
};
const WhipIn: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame(), t = Math.min(1, f / 8);
  return <AbsoluteFill style={{ transform: `translateX(${(1 - t) * 300}px)`, filter: t < 1 ? `blur(${(1 - t) * 24}px)` : undefined }}>{children}</AbsoluteFill>;
};
const FadeIn: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ opacity: Math.min(1, f / 10) }}>{children}</AbsoluteFill>;
};
