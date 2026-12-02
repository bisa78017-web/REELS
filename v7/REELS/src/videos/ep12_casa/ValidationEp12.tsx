// Ep12 validation: 4 frames — lying in bed with the phone at dawn (closed curtains) · the worn circle (rumination) ·
// watching the day end · opening the curtains (warm).
import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { INK7 } from '../../v7/GeometryV7';
import { SeatedPerson } from '../../v7/RigV7';
import { StandingPerson, walkPhase } from '../../v7/RigV7Motion';
import { lerp } from '../../v9/KitV9';
import { blinkOrganic, breathe, Ghost, seatPose, seatY } from '../../v11/ActingV11';
import { ELIAN } from '../../v12/CastV12';
import { Blanket, LyingPerson, PhoneHand } from '../../v12/BedV12';
import { BED, Daylight, DayGrade, Lamps, Mess, RGlow, ROOM12, RoomClock } from '../../v12/RoomV12';
import { S8 } from '../ep08_virus/Kit08';

const EL = ELIAN;
/** Front of the bed redrawn in the mid layer (to occlude figures that pass behind it). */
export const BedFront: React.FC = () => (
  <g><rect x={-260} y={1530} width={980} height={90} fill="#6a5a50" stroke={INK7} strokeWidth={5} /><rect x={-250} y={1470} width={960} height={70} rx={14} fill="#e8e6ec" stroke={INK7} strokeWidth={4} /></g>
);
/** Rumination: translucent copies of himself walking the same worn loop around the bed (depth-scaled ellipse; back half occluded by the bed). */
export const Loop: React.FC<{ f: number; n?: number; cx?: number; cy?: number; rx?: number; ry?: number; speed?: number; part: 'back' | 'front'; o?: number }> = ({ f, n = 4, cx = 520, cy = 1960, rx = 470, ry = 110, speed = 0.012, part, o = 0.28 }) => (
  <g>{Array.from({ length: n }, (_, i) => {
    const a = f * speed + (i / n) * Math.PI * 2, x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry, back = Math.sin(a) < 0;
    if ((part === 'back') !== back) return null;
    const sc = 0.5 + (Math.sin(a) + 1) * 0.07, dir: 1 | -1 = Math.cos(a + Math.PI / 2) > 0 ? 1 : -1;
    return <Ghost key={i} id={`lp${i}${part}`} o={o * (back ? 0.75 : 1)}><StandingPerson id={`lpp${i}`} x={x} y={y} s={sc} L={EL.L} O={EL.O} expr="downcast" headFlip={dir > 0} look={[dir * 8, 12]} light={[-0.6, -0.8]}
      st={{ body: EL.body, walk: walkPhase(f * 4 + i * 60), facing: dir, stride: 44, handL: [-60, -620], handR: [40, -640], gestL: 'hold', gestR: 'hold', headTilt: 12 }} f={f} seed={i + 20} /></Ghost>;
  })}</g>
);

// FRAME 01 — dawn, curtains drawn: lying on his side under the blanket, the phone lighting his face
export const V1Bed: React.FC = () => {
  const f = useCurrentFrame(); const tod = 0.27;
  return <AbsoluteFill><S8 p="e1" bg={ROOM12} bgDepth={1} focus={0.8} vignette={0.38} keys={[{ f: 0, x: 150, y: 1280, zoom: 1.32 }, { f: 120, x: 160, y: 1280, zoom: 1.38, ease: 'linear' }]}
    bgExtra={<g><Daylight tod={tod} curtain={0.06} /><RoomClock hour={6.6} /><Mess level={1} glass={0.4} /></g>}
    mg={<g>
      <LyingPerson id="el" hx={400} hy={1400} s={0.8} L={EL.L} O={EL.O} body={EL.body} expr="calmConcern" look={[10, -6]} blink={blinkOrganic(f, 3, 0.5)} headTilt={68} f={f} seed={3} />
      <Blanket x0={60} x1={760} top={1310} s={0.8} breath={breathe(f, 3, 0.7, 1.2)} knees={0.5} />
      <PhoneHand x={40} y={1190} s={0.8} L={EL.L} O={EL.O} rot={-24} glow={1} />
      <RGlow id="e1ph" x={-60} y={1260} rx={300} ry={220} c="#cfe4f4" o={0.42} />
    </g>} />
    <DayGrade tod={tod} curtain={0.06} /></AbsoluteFill>;
};
// FRAME 02 — the worn circle: he sits on the edge of the bed, head in his hands; versions of him walk the same loop around it
export const V2Loop: React.FC = () => {
  const f = useCurrentFrame(); const tod = 0.6;
  return <AbsoluteFill><S8 p="e2" bg={ROOM12} bgDepth={1} focus={0.7} vignette={0.36} keys={[{ f: 0, x: 460, y: 1460, zoom: 1.0 }, { f: 120, x: 470, y: 1460, zoom: 1.03, ease: 'linear' }]}
    bgExtra={<g><Daylight tod={tod} curtain={0.12} /><RoomClock hour={14.3} /><Mess level={2} list={0} glass={0.2} />
      <ellipse cx={520} cy={1960} rx={470} ry={110} fill="none" stroke="#2a2a3a" strokeWidth={34} opacity={0.28} /><ellipse cx={520} cy={1960} rx={470} ry={110} fill="none" stroke="#1a1a28" strokeWidth={4} strokeDasharray="12 26" opacity={0.4} /></g>}
    mg={<g>
      <Loop f={f + 40} n={3} part="back" />
      <SeatedPerson id="el" x={360} y={seatY(BED.top, 0.84)} s={0.84} L={EL.L} O={EL.O} light={[-0.6, -0.6]} expr="worried" look={[6, 12]} blink={blinkOrganic(f, 3, 0.5)}
        pose={seatPose({ wrL: [-26, -610], wrR: [18, -616], gestL: 'fist', gestR: 'hold', fwd: 1.0, slump: 0.3, headTilt: 6, breath: breathe(f, 3, 0.7, 1.2) })} />
      <Loop f={f + 40} n={3} part="front" />
    </g>} overlay={<svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}><rect width={1080} height={1920} fill="#6a5a8a" opacity={0.14} style={{ mixBlendMode: 'multiply' }} /></svg>} />
    <DayGrade tod={tod} curtain={0.12} /></AbsoluteFill>;
};
// FRAME 03 — the day ends: sitting on the bed, the last orange light leaving the wall; the list untouched; 19:45
export const V3Dusk: React.FC = () => {
  const f = useCurrentFrame(); const tod = 0.81;
  return <AbsoluteFill><S8 p="e3" bg={ROOM12} bgDepth={1} focus={0.6} vignette={0.4} keys={[{ f: 0, x: 380, y: 1150, zoom: 1.22 }, { f: 120, x: 370, y: 1140, zoom: 1.28, ease: 'linear' }]}
    bgExtra={<g><Daylight tod={tod} curtain={0.5} /><RoomClock hour={19.75} /><Mess level={2.4} list={0} glass={0} /></g>}
    mg={<g>
      <SeatedPerson id="el" x={620} y={seatY(BED.top, 0.86)} s={0.86} L={EL.L} O={EL.O} light={[-0.9, -0.4]} expr="hurt" look={[-14, -6]} blink={0.3}
        pose={seatPose({ wrL: [-170, -250], wrR: [160, -256], gestL: 'fist', gestR: 'fist', fwd: 0.4, slump: 0.8, headTilt: -6, breath: breathe(f, 3, 0.6, 1.6) })} />
      <path d="M380,1600 C360,1560 600,1560 640,1600" fill="none" />
    </g>} />
    <DayGrade tod={tod} curtain={0.5} /></AbsoluteFill>;
};
// FRAME 04 — opening the curtains: morning light floods in; he squints, one hand still on the fabric
export const V4Open: React.FC = () => {
  const f = useCurrentFrame(); const tod = 0.34;
  return <AbsoluteFill><S8 p="e4" bg={ROOM12} bgDepth={1} focus={0.8} vignette={0.2} keys={[{ f: 0, x: 400, y: 1180, zoom: 1.12 }, { f: 120, x: 410, y: 1170, zoom: 1.16, ease: 'linear' }]}
    bgExtra={<g><Daylight tod={tod} curtain={0.6} warm={1} /><RoomClock hour={8.2} /><Mess level={1.6} list={1} glass={1} /><Lamps bed={0} desk={0} /></g>}
    mg={<g>
      <StandingPerson id="el" x={640} y={1880} s={0.92} L={EL.L} O={EL.O} light={[-0.95, -0.3]} expr="moved" look={[-14, -6]} blink={0.45}
        st={{ body: EL.body, handL: [-215, -740], handR: [60, -430], gestL: 'hold', gestR: 'relax', chest: -4, headTilt: -8, lean: -2 }} f={f} seed={3} />
      <RGlow id="e4w" x={520} y={1260} rx={520} ry={700} c="#ffd8a0" o={0.3} />
    </g>} />
    <DayGrade tod={tod} warm={1} curtain={0.6} /></AbsoluteFill>;
};

export const Ep12Val: React.FC = () => {
  const k = useCurrentFrame(); const C = [V1Bed, V2Loop, V3Dusk, V4Open][k];
  return <AbsoluteFill style={{ backgroundColor: '#000' }}><Sequence from={-[60, 50, 60, 60][k]}><C /></Sequence></AbsoluteFill>;
};
void lerp;
