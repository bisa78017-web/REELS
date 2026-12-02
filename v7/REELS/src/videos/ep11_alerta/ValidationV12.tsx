// Ep11 V12 validation: 4 frames — the adult reading a colleague's micro-change (office, blue-grey) · the child running to his
// mother after a fall (childhood home, amber) · the child listening to footsteps from his bed (night, door ajar) ·
// the hopeful close (adult home, golden hour; his younger self plays calmly on the rug).
import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { INK7, P2 } from '../../v7/GeometryV7';
import { Pose7, SeatedPerson } from '../../v7/RigV7';
import { StandingPerson } from '../../v7/RigV7Motion';
import { lerp, sm } from '../../v9/KitV9';
import { blinkOrganic, breathe, gaze, seatPose } from '../../v11/ActingV11';
import { CLARA, ELIAN, ELIAN_KID, ELIAN_KID_PJ, MOTHER, NADIA } from '../../v12/CastV12';
import { HOME_DAY, HOME_GOLD, KID_ROOM, OFFICE } from '../../v12/SetsV12';
import { S8 } from '../ep08_virus/Kit08';

export const Mug: React.FC<{ c?: string; steam?: number; f?: number }> = ({ c = '#e8e4da', steam = 0, f = 0 }) => (
  <g><path d="M-34,-70 L34,-70 L30,0 C30,8 -30,8 -30,0 Z" fill={c} stroke={INK7} strokeWidth={4} /><path d="M32,-56 C58,-56 58,-20 30,-18" fill="none" stroke={INK7} strokeWidth={5} /><ellipse cx={0} cy={-70} rx={34} ry={8} fill="#5a3a26" stroke={INK7} strokeWidth={3} />
    {steam > 0 ? [0, 1].map((k) => { const t = ((f * 0.02 + k * 0.5) % 1); return <path key={k} d={`M${-8 + k * 16},${-80 - t * 80} q10,-14 0,-28 q-10,-14 0,-28`} stroke="#ffffff" strokeWidth={3} fill="none" opacity={(1 - t) * 0.35 * steam} />; }) : null}</g>
);
export const TableFG: React.FC<{ y: number; c?: string; children?: React.ReactNode }> = ({ y, c = '#8a7a6a', children }) => (
  <g><rect x={-500} y={y} width={2100} height={30} fill={c} stroke={INK7} strokeWidth={5} /><rect x={-500} y={y + 4} width={2100} height={8} fill="#ffffff" opacity={0.2} />
    <rect x={-500} y={y + 30} width={2100} height={1200} fill="#4e4a48" /><rect x={-500} y={y + 30} width={2100} height={40} fill="#000" opacity={0.25} />{children}</g>
);
export const Bear: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}><ellipse cx={0} cy={0} rx={50} ry={56} fill="#a8744a" stroke={INK7} strokeWidth={4} /><circle cx={0} cy={-80} r={42} fill="#a8744a" stroke={INK7} strokeWidth={4} /><circle cx={-32} cy={-112} r={15} fill="#a8744a" stroke={INK7} strokeWidth={3} /><circle cx={32} cy={-112} r={15} fill="#a8744a" stroke={INK7} strokeWidth={3} /><ellipse cx={0} cy={-66} rx={18} ry={13} fill="#e8c8a0" /><circle cx={-13} cy={-88} r={4.5} fill={INK7} /><circle cx={13} cy={-88} r={4.5} fill={INK7} /><ellipse cx={0} cy={6} rx={28} ry={32} fill="#e8c8a0" /></g>
);
export const ToyCar: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}><path d="M-70,-20 L-56,-48 L30,-48 L50,-22 L74,-18 L74,0 L-74,0 Z" fill="#d83a32" stroke={INK7} strokeWidth={4} /><path d="M-44,-44 L-34,-26 L24,-26 L14,-44 Z" fill="#cfe4f4" stroke={INK7} strokeWidth={2} /><circle cx={-42} cy={2} r={16} fill="#1c1c20" /><circle cx={44} cy={2} r={16} fill="#1c1c20" /><circle cx={-42} cy={2} r={6} fill="#c8c8c8" /><circle cx={44} cy={2} r={6} fill="#c8c8c8" /></g>
);
/** Sitting on the floor (cross-legged-ish), built on seatPose: the upper body drops to the floor, knees fold out. */
export const floorPose = (o: Parameters<typeof seatPose>[0]): Pose7 => {
  const p = seatPose(o), dy = 190, sh = (q: P2): P2 => [q[0], q[1] + dy];
  return { ...p, hipL: [-60, -62], hipR: [60, -62], kneeL: [-170, -70], kneeR: [170, -70], ankleL: [-30, -26], ankleR: [40, -26],
    shL: sh(p.shL), shR: sh(p.shR), elL: sh(p.elL), elR: sh(p.elR), wrL: sh(p.wrL), wrR: sh(p.wrR), headAt: sh(p.headAt) };
};

// FRAME 01 — the adult reads a micro-change: her glance drops to the phone, her mouth tightens; his smile stalls, shoulders rise
export const F1Read: React.FC = () => {
  const f = useCurrentFrame(); const shift = sm(f, 30, 50);
  return <S8 p="v1" bg={OFFICE} focus={0.45} vignette={0.3} keys={[{ f: 0, x: 540, y: 1320, zoom: 1.12 }, { f: 120, x: 560, y: 1310, zoom: 1.18, ease: 'inOutQuad' }]}
    mg={<g>
      <SeatedPerson id="na" x={290} y={2160} s={0.98} L={NADIA.L} O={NADIA.O} light={[-0.7, -0.7]} expr={shift > 0.5 ? 'resolve' : 'smile'} headFlip look={shift > 0.5 ? [6, 14] : [10, 0]} blink={blinkOrganic(f, 41)}
        pose={seatPose({ wrL: [-40, -520], wrR: [60, -500], gestL: 'hold', gestR: 'relax', fwd: 0.2, lean: -0.1, headTilt: lerp(-2, 8, shift), breath: breathe(f, 41) })} front={<g transform="translate(-10,-520) rotate(-14)"><rect x={-34} y={-60} width={68} height={120} rx={10} fill="#1c1e22" stroke={INK7} strokeWidth={3} /><rect x={-28} y={-52} width={56} height={104} rx={4} fill="#cfe4f4" /></g>} />
      <SeatedPerson id="el" x={800} y={2160} s={1.0} L={ELIAN.L} O={ELIAN.O} light={[-0.7, -0.7]} expr={shift > 0.5 ? 'worried' : 'smile'} look={shift > 0.5 ? gaze(f, 3, [-12, 4], 1.2) : [-10, 0]} blink={blinkOrganic(f, 3)}
        pose={seatPose({ wrL: [lerp(-150, -110, shift), lerp(-560, -520, shift)], wrR: [40, -490], gestL: shift > 0.5 ? 'relax' : 'open', gestR: 'hold', lean: -0.2 * shift, fwd: 0.2, headTilt: lerp(-4, 3, shift), shrug: shift * 14, breath: breathe(f, 3, 1 + shift * 0.6, 1 + shift * 0.4) })}
        front={<g transform="translate(30,-480)"><Mug c="#e8ecf0" /></g>} />
    </g>}
    fg={<TableFG y={1700} c="#c8c4bc"><g transform="translate(560,1700)"><rect x={-110} y={-10} width={220} height={10} rx={3} fill="#f4f6f8" stroke={INK7} strokeWidth={2} /><rect x={-30} y={-14} width={140} height={6} fill="#3a404a" transform="rotate(-6)" /></g></TableFG>} fgDepth={1.12} />;
};

// FRAME 02 — after the fall: he runs to his mother at the kitchen doorway, teary, one hand on his scraped elbow, the other
// reaching. She turns — and we don't yet know which mother he will find.
export const F2Comfort: React.FC = () => {
  const f = useCurrentFrame(); const K = ELIAN_KID, M = MOTHER;
  return <S8 p="v2" bg={HOME_DAY} focus={0.6} vignette={0.26} keys={[{ f: 0, x: 760, y: 1400, zoom: 1.12 }, { f: 120, x: 770, y: 1390, zoom: 1.16, ease: 'inOutQuad' }]}
    mg={<g>
      <StandingPerson id="mo" x={1010} y={2010} s={0.86} L={M.L} O={M.O} light={[-0.8, -0.6]} expr="calmConcern" look={[-10, 14]} blink={blinkOrganic(f, 51)}
        st={{ body: M.body, handL: [lerp(-120, -190, sm(f, 10, 50)), -470], handR: [70, -540], gestL: 'open', gestR: 'hold', headTilt: 12, chest: 5, lean: -3, weight: -1 }} f={f} seed={51}
        hold={<g transform="translate(0,10)"><path d="M-20,0 C-30,60 -10,120 -24,170 L24,176 C34,120 20,60 26,0 Z" fill="#e8dcc8" stroke={INK7} strokeWidth={3} /><path d="M-22,40 L28,40 M-22,80 L28,80" stroke="#c84a3a" strokeWidth={4} /></g>} />
      <StandingPerson id="ki" x={560} y={2060} s={0.7} L={{ ...K.L }} O={K.O} light={[-0.8, -0.6]} expr="worried" headFlip wet look={[14, -18]} blink={blinkOrganic(f, 52, 0.4)}
        st={{ body: K.body, handR: [lerp(100, 150, sm(f, 0, 40)), -400], handL: [70, -440], gestR: 'open', gestL: 'hold', headTilt: -14, chest: -4, shrug: 8, weight: 1 }} f={f} seed={52} />
    </g>} />;
};

// FRAME 03 — night: sitting up in bed, the bear held tight, eyes on the door; a shadow crosses the light under it
export const F3Steps: React.FC = () => {
  const f = useCurrentFrame(); const K = ELIAN_KID_PJ; const walk = (f % 90) / 90;
  return <S8 p="v3" bg={KID_ROOM} focus={0.7} vignette={0.45} keys={[{ f: 0, x: 600, y: 1320, zoom: 0.98 }, { f: 120, x: 610, y: 1320, zoom: 1.01, ease: 'linear' }]}
    bgExtra={<g>
      {/* footsteps in the hallway: two feet-shadows pass along the light under the door; the vertical gap darkens as someone passes */}
      <rect x={1040} y={500} width={64} height={1100} fill="#0a0c14" opacity={0.55 * Math.sin(walk * Math.PI)} />
      {[0, 1].map((k) => <ellipse key={k} cx={1060 + k * 34 + Math.sin(walk * 6.28 + k * 3.14) * 10} cy={1604} rx={22} ry={6} fill="#0a0c14" opacity={0.8 * Math.sin(walk * Math.PI)} />)}
    </g>}
    mg={<g>
      <SeatedPerson id="ki" x={380} y={1660} s={0.72} L={K.L} O={K.O} light={[0.9, -0.4]} expr="worried" headFlip look={[16, -4]} blink={blinkOrganic(f, 61) * 0.6}
        pose={seatPose({ wrL: [-40, -470], wrR: [40, -470], gestL: 'hold', gestR: 'hold', lean: -0.1, fwd: -0.1, headTilt: -6, shrug: 16, breath: breathe(f, 61, 1.6, 0.9) })}
        front={<g transform="translate(0,-420)"><Bear s={0.9} /></g>} />
      {/* the bed in the mid layer: frame, mattress and the star quilt pulled up over his legs */}
      <rect x={-420} y={1560} width={1060} height={140} fill="#6a4a32" stroke={INK7} strokeWidth={5} />
      <path d="M-420,1470 C-200,1440 60,1470 200,1450 C300,1440 420,1470 520,1468 C580,1468 620,1490 640,1520 L640,1580 L-420,1580 Z" fill="#4a5a8a" stroke={INK7} strokeWidth={5} />
      {Array.from({ length: 10 }, (_, i) => <path key={i} transform={`translate(${-360 + i * 100},${1510 + (i % 2) * 30}) scale(0.9)`} d="M0,-14 L4,-4 L14,-4 L6,3 L9,14 L0,7 L-9,14 L-6,3 L-14,-4 L-4,-4 Z" fill="#e8d890" opacity={0.85} />)}
      <path d="M-420,1470 C-200,1440 60,1470 200,1450" fill="none" stroke="#6a7aa8" strokeWidth={6} opacity={0.6} />
    </g>} />;
};

// FRAME 04 — the close: golden hour, an unhurried conversation on the sofa; on the rug, his younger self plays, no longer watching the door
export const F4Safe: React.FC = () => {
  const f = useCurrentFrame(); const K = ELIAN_KID;
  return <S8 p="v4" bg={HOME_GOLD} focus={0.6} vignette={0.2} keys={[{ f: 0, x: 500, y: 1360, zoom: 1.06 }, { f: 120, x: 500, y: 1340, zoom: 1.0, ease: 'inOutQuad' }]}
    mg={<g>
      <SeatedPerson id="el" x={280} y={1580} s={0.84} L={ELIAN.L} O={ELIAN.O} light={[0.4, -0.9]} expr="smile" headFlip look={[12, 4]} blink={blinkOrganic(f, 3)} talk={Math.max(0, Math.sin(f * 0.3)) * 0.25}
        pose={seatPose({ wrL: [-40, -470], wrR: [50, -470], gestL: 'hold', gestR: 'hold', lean: 0.1, fwd: -0.1, headTilt: 4, breath: breathe(f, 3, 0.7, 1.2) })} front={<g transform="translate(6,-460)"><Mug c="#e8a04a" steam={0.8} f={f} /></g>} />
      <SeatedPerson id="cl" x={720} y={1580} s={0.82} L={CLARA.L} O={CLARA.O} light={[0.4, -0.9]} expr="smile" look={[-12, 4]} blink={blinkOrganic(f, 11)}
        pose={seatPose({ wrL: [-60, -470], wrR: [40, -480], gestL: 'relax', lean: -0.35, fwd: 0.2, headTilt: -7, breath: breathe(f, 11, 0.7) })} />
      <ellipse cx={540} cy={1990} rx={300} ry={70} fill="#fff0c0" opacity={0.3} /><ellipse cx={540} cy={1840} rx={240} ry={260} fill="#ffe0a0" opacity={0.18} />
      <g opacity={0.6}><SeatedPerson id="ki" x={520} y={2060} s={0.6} L={K.L} O={K.O} light={[0.4, -0.9]} expr="smile" headFlip look={[8, 16]} blink={blinkOrganic(f, 71)}
        pose={floorPose({ wrL: [60, -330], wrR: [150, -334 + Math.sin(f * 0.08) * 4], gestL: 'relax', gestR: 'hold', fwd: 0.7, headTilt: 14, breath: breathe(f, 71, 0.8) })} front={<g transform={`translate(${190 + Math.sin(f * 0.08) * 20},-20)`}><ToyCar s={0.8} /></g>} /></g>
    </g>} />;
};

export const Ep11ValV12: React.FC = () => {
  const k = useCurrentFrame(); const C = [F1Read, F2Comfort, F3Steps, F4Safe][k];
  return <AbsoluteFill style={{ backgroundColor: '#000' }}><Sequence from={-[70, 40, 45, 60][k]}><C /></Sequence></AbsoluteFill>;
};
