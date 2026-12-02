// Ep13 validation: 4 frames — typing and deleting at night (on the floor against the bed, screen light on his face) · the child
// held at arm's length · on the rooftop bench: her hand arrives, his eyes leave · the street: she walks into the light, his hand
// half-raised.
import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { INK7, P2 } from '../../v7/GeometryV7';
import { Pose7, SeatedPerson } from '../../v7/RigV7';
import { StandingPerson, walkPhase } from '../../v7/RigV7Motion';
import { blinkOrganic, breathe, seatPose, seatY } from '../../v11/ActingV11';
import { BEDROOM } from '../../v11/SetsV11';
import { ELIAN, ELIAN_KID, FATHER } from '../../v12/CastV12';
import { RGlow } from '../../v12/RoomV12';
import { HOME_DUSK } from '../../v12/SetsV12';
import { LUCIA } from '../../v13/CastV13';
import { lookAt, toBody } from '../../v13/DuetV13';
import { Bench, STREET_DUSK, streetScale, TERRACE } from '../../v13/SetsV13';
import { S8 } from '../ep08_virus/Kit08';
import { RimSil } from '../ep09_bukele/Kit09';

const EL = ELIAN, LU = LUCIA, KD = ELIAN_KID, FA = FATHER;
/** Sitting on the floor with the knees up (back against the bed): seatPose upper body dropped to the floor, shins vertical. */
export const kneesUpPose = (o: Parameters<typeof seatPose>[0]): Pose7 => {
  const p = seatPose(o), dy = 200, sh = (q: P2): P2 => [q[0], q[1] + dy];
  return { ...p, hipL: [-60, -52], hipR: [60, -52], kneeL: [-96, -330], kneeR: [86, -336], ankleL: [-70, -30], ankleR: [64, -30], shL: sh(p.shL), shR: sh(p.shR), elL: sh(p.elL), elR: sh(p.elR), wrL: sh(p.wrL), wrR: sh(p.wrR), headAt: sh(p.headAt) };
};
/** The draft: Lucía's last message above, his unsent text in the input box (chars typed, then deleted), cursor blinking. */
export const ChatDraft: React.FC<{ f: number; chars: number; text?: string }> = ({ f, chars, text = 'Te echo de menos' }) => (
  <g>
    <rect x={-35} y={-70} width={70} height={14} fill="#e8eef4" /><circle cx={-26} cy={-63} r={5} fill="#c86a4a" /><text x={-18} y={-60} fontSize={7} fontFamily="Arial" fill="#2a2a2a" fontWeight={700}>Lucía</text>
    <rect x={-31} y={-48} width={56} height={22} rx={6} fill="#ffffff" stroke="#c8d0d8" strokeWidth={0.8} /><text x={-28} y={-40} fontSize={5.4} fontFamily="Arial" fill="#2a2a2a">¿Estás bien? Hace días</text><text x={-28} y={-32} fontSize={5.4} fontFamily="Arial" fill="#2a2a2a">que no sé de ti.</text>
    <text x={-28} y={-18} fontSize={4.6} fontFamily="Arial" fill="#8a96a4">Visto</text>
    <rect x={-33} y={44} width={66} height={14} rx={6} fill="#ffffff" stroke="#9ab0c4" strokeWidth={1} />
    <text x={-30} y={53} fontSize={5.8} fontFamily="Arial" fill="#2a2a2a">{text.slice(0, Math.max(0, Math.floor(chars)))}{Math.floor(f / 15) % 2 ? '|' : ''}</text>
  </g>
);

// FRAME 01 — 1:12 a.m., on the floor against the bed: he writes "Te echo de menos"… and deletes it
export const G1Draft: React.FC = () => {
  const f = useCurrentFrame(); const chars = 9;
  return <AbsoluteFill><S8 p="g1" bg={BEDROOM} bgDepth={1} focus={0.25} vignette={0.5} keys={[{ f: 0, x: 470, y: 1330, zoom: 1.7 }, { f: 120, x: 470, y: 1336, zoom: 1.78, ease: 'linear' }]}
    mg={<g>
      <SeatedPerson id="el" x={460} y={1700} s={0.9} L={EL.L} O={EL.O} light={[0.3, -0.8]} expr="hesitant" headFlip look={[8, 14]} blink={blinkOrganic(f, 3, 0.4)}
        pose={kneesUpPose({ wrL: [10, -470], wrR: [70, -476], gestL: 'hold', gestR: 'point', fwd: 0.4, headTilt: 10, breath: breathe(f, 3, 0.8, 1) })}
        front={<g transform="translate(50,-300) rotate(-16) scale(1.6)"><rect x={-40} y={-76} width={80} height={150} rx={12} fill="#16181c" stroke={INK7} strokeWidth={3} /><rect x={-35} y={-70} width={70} height={136} rx={6} fill="#dfeaf4" /><ChatDraft f={f} chars={chars} /></g>} />
      <RGlow id="g1s" x={470} y={1060} rx={300} ry={300} c="#cfe4f8" o={0.55} />
    </g>} />
    <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}><rect width={1080} height={1920} fill="#141c3a" opacity={0.22} style={{ mixBlendMode: 'multiply' }} /></svg></AbsoluteFill>;
};
// FRAME 02 — the child runs to his father in tears; the father keeps him at arm's length — not cruel, just unable ("ya, no llores")
export const G2Arm: React.FC = () => {
  const f = useCurrentFrame(); const kx = 430, ky = 1720, ks = 0.7, fx = 790, fy = 1760, fs = 0.9;
  const hand = toBody(kx + 70, ky - 520 * ks, fx, fy, fs);
  return <S8 p="g2" bg={HOME_DUSK} bgDepth={1} focus={0.6} vignette={0.36} keys={[{ f: 0, x: 640, y: 1250, zoom: 1.2, rot: -1 }, { f: 120, x: 630, y: 1260, zoom: 1.26, ease: 'linear' }]}
    mg={<g>
      <StandingPerson id="ki" x={kx} y={ky} s={ks} L={KD.L} O={KD.O} light={[0.6, -0.7]} expr="hurt" wet headFlip look={lookAt(kx, ky - 700, fx, fy - 1150)} blink={blinkOrganic(f, 52, 0.5)}
        st={{ body: KD.body, handR: [240, -440], handL: [200, -400], gestR: 'open', gestL: 'open', lean: 7, chest: 4, headTilt: -14, shrug: 8 }} f={f} seed={52} />
      <StandingPerson id="fa" x={fx} y={fy} s={fs} L={FA.L} O={FA.O} light={[0.6, -0.7]} expr="calmConcern" look={[-8, 14]} talk={Math.max(0, Math.sin(f * 0.5)) * 0.35} blink={blinkOrganic(f, 61)}
        st={{ body: FA.body, handL: hand, gestL: 'open', handR: [120, -440], gestR: 'fist', chest: 6, lean: 3, headTilt: 10, shrug: 6 }} f={f} seed={61} />
    </g>} />;
};
// FRAME 03 — the rooftop bench: she turns to him and her hand arrives on his; his body stays, his eyes leave for the city
export const G3Bench: React.FC = () => {
  const f = useCurrentFrame(); const ex = 380, cx = 700, sT = 1580, es = 0.9, cs = 0.88;
  const ey = seatY(sT, es), cy = seatY(sT, cs), his: P2 = [130, -262];
  const hw: [number, number] = [ex + his[0] * es, ey + his[1] * es];
  return <S8 p="g3" bg={TERRACE} bgDepth={1} focus={0.6} vignette={0.3} keys={[{ f: 0, x: 560, y: 1330, zoom: 1.22 }, { f: 120, x: 560, y: 1330, zoom: 1.28, ease: 'linear' }]}
    mg={<g>
      <Bench x={550} y={1760} part="back" />
      <SeatedPerson id="el" x={ex} y={ey} s={es} L={EL.L} O={EL.O} light={[0.5, -0.8]} expr="hesitant" look={[-12, 2]} blink={blinkOrganic(f, 3, 0.3)}
        pose={seatPose({ wrL: [-90, -300], wrR: his, gestL: 'fist', gestR: 'relax', lean: -0.45, fwd: 0.0, headTilt: -10, shrug: 16, breath: breathe(f, 3, 1.3, 0.8) })} />
      <SeatedPerson id="lu" x={cx} y={cy} s={cs} L={LU.L} O={LU.O} light={[0.5, -0.8]} expr="moved" look={lookAt(cx - 10, cy - 770, ex, ey - 770)} talk={Math.max(0, Math.sin(f * 0.4)) * 0.3} blink={blinkOrganic(f, 11)}
        pose={seatPose({ wrL: toBody(hw[0] + 14, hw[1] - 8, cx, cy, cs), wrR: [50, -420], gestL: 'open', gestR: 'relax', lean: -0.8, fwd: 0.35, headTilt: -12, breath: breathe(f, 11) })} />
    </g>} />;
};
// FRAME 04 — the street at dusk: she walks into the light (small, backlit); in the foreground his hand is half-raised… and lowering
export const G4Leave: React.FC = () => {
  const f = useCurrentFrame(); const ly = 1520, ls = streetScale(ly) * 0.95;
  return <S8 p="g4" bg={STREET_DUSK} bgDepth={1} focus={0.7} vignette={0.32} keys={[{ f: 0, x: 600, y: 1260, zoom: 1.08 }, { f: 120, x: 600, y: 1250, zoom: 1.1, ease: 'linear' }]}
    mg={<g>
      <RimSil p="g4l" warm="#ffc080" dark="#3a2a2a" dx={-3}><StandingPerson id="lu" x={560} y={ly} s={ls} L={LU.L} O={LU.O} light={[0, -1]} expr="neutral" look={[0, 0]} st={{ body: LU.body, walk: walkPhase(f * 1.5), facing: -1, stride: 40, handL: [-60, -420] }} f={f} seed={11} /></RimSil>
      <StandingPerson id="el" x={860} y={2330} s={1.15} L={EL.L} O={EL.O} light={[-0.8, -0.5]} expr="hurt" wet look={[-14, -4]} blink={blinkOrganic(f, 3, 0.5)}
        st={{ body: EL.body, handL: [-230, -620], gestL: 'open', handR: [100, -430], gestR: 'fist', chest: -4, headTilt: -4, lean: -2 }} f={f} seed={3} />
    </g>} />;
};

export const Ep13Val: React.FC = () => {
  const k = useCurrentFrame(); const C = [G1Draft, G2Arm, G3Bench, G4Leave][k];
  return <AbsoluteFill style={{ backgroundColor: '#000' }}><Sequence from={-[60, 50, 60, 60][k]}><C /></Sequence></AbsoluteFill>;
};
