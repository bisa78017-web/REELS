// Ep10 V11 validation: 4 frames — trying to speak (kitchen, evening) · the mind that never goes quiet (bedroom, night) ·
// laughing with friends (café) · the honest conversation (same kitchen, golden hour).
import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { INK7 } from '../../v7/GeometryV7';
import { SeatedPerson } from '../../v7/RigV7';
import { StandingPerson } from '../../v7/RigV7Motion';
import { lerp, sm } from '../../v9/KitV9';
import { Static } from '../../v9/StaticV9';
import { blinkOrganic, breathe, Ghost, gaze, seatPose, ThoughtWord } from '../../v11/ActingV11';
import { CLARA, ELIAN, FRIENDS } from '../../v11/CastV11';
import { BEDROOM, CAFE, KITCHEN_EVE, KITCHEN_GOLD } from '../../v11/SetsV11';
import { P_HUG } from '../ep06_banco_rio/Cast';
import { S8 } from '../ep08_virus/Kit08';
import { RimSil } from '../ep09_bukele/Kit09';

const Mug: React.FC<{ c?: string; steam?: number; f?: number }> = ({ c = '#e8e4da', steam = 0, f = 0 }) => (
  <g><path d="M-34,-70 L34,-70 L30,0 C30,8 -30,8 -30,0 Z" fill={c} stroke={INK7} strokeWidth={4} /><path d="M32,-56 C58,-56 58,-20 30,-18" fill="none" stroke={INK7} strokeWidth={5} /><ellipse cx={0} cy={-70} rx={34} ry={8} fill="#5a3a26" stroke={INK7} strokeWidth={3} />
    {steam > 0 ? [0, 1].map((k) => { const t = ((f * 0.02 + k * 0.5) % 1); return <path key={k} d={`M${-8 + k * 16},${-80 - t * 80} q10,-14 0,-28 q-10,-14 0,-28`} stroke="#ffffff" strokeWidth={3} fill="none" opacity={(1 - t) * 0.35 * steam} />; }) : null}</g>
);
/** Foreground table (wood top + front edge) with everyday objects. */
const TableFG: React.FC<{ y: number; warm?: boolean; children?: React.ReactNode }> = ({ y, warm, children }) => (
  <g><rect x={-500} y={y} width={2100} height={34} fill={warm ? '#b07a4a' : '#6a625c'} stroke={INK7} strokeWidth={5} /><rect x={-500} y={y + 4} width={2100} height={8} fill="#ffffff" opacity={0.18} />
    <rect x={-500} y={y + 34} width={2100} height={1200} fill={warm ? '#8a5a36' : '#4e4842'} /><rect x={-500} y={y + 34} width={2100} height={40} fill="#000" opacity={0.25} />{children}</g>
);

// FRAME 01 — trying to say it: over Clara's shoulder; he opens his mouth, hesitates, looks down at the mug (blue-grey evening)
export const F1Speak: React.FC = () => {
  const f = useCurrentFrame(); const drop = sm(f, 50, 80);
  return <S8 p="f1" bg={KITCHEN_EVE} focus={0.55} vignette={0.32} keys={[{ f: 0, x: 600, y: 1320, zoom: 1.32 }, { f: 120, x: 620, y: 1330, zoom: 1.42, ease: 'inOutQuad' }]}
    mg={<g>
      <SeatedPerson id="el" x={680} y={2150} s={1.0} L={ELIAN.L} O={ELIAN.O} light={[0.1, -1]} expr={drop > 0.5 ? 'hurt' : 'hesitant'} look={drop > 0.5 ? [4, 14] : gaze(f, 3, [-8, 2], 2)} blink={blinkOrganic(f, 3, drop)}
        pose={seatPose({ wrL: [-70, -480], wrR: [36, -484], headTilt: lerp(-2, -12, drop), fwd: 0.2 + drop * 0.3, slump: drop * 0.5, breath: breathe(f, 3, 1.3, 1.2), gestL: 'hold', gestR: 'hold', shrug: (1 - drop) * 8 })}
        front={<g transform="translate(-16,-470)"><Mug c="#c8d0dc" steam={1} f={f} /></g>} />
    </g>}
    fg={<g><TableFG y={1680}><g transform="translate(250,1690) rotate(-8)"><rect x={-60} y={-14} width={120} height={14} rx={6} fill="#1c1e22" stroke={INK7} strokeWidth={3} /></g></TableFG>
      <RimSil p="f1c" warm="#8aa0c8" dark="#141a24" dx={6} dy={-2}><SeatedPerson id="cl" x={150} y={2580} s={1.42} L={CLARA.L} O={CLARA.O} light={[0.4, -1]} expr="listen" headFlip pose={seatPose({ wrL: [-40, -470], wrR: [60, -470], fwd: 0.3, headTilt: 4 })} /></RimSil></g>} fgDepth={1.15} />;
};

// FRAME 02 — alone in the bedroom at night: hugging his knees on the bed; translucent imagined conversation; words fade in and out
export const F2Night: React.FC = () => {
  const f = useCurrentFrame(); const talk = Math.max(0, Math.sin(f * 0.35)) * 0.8;
  return <S8 p="f2" bg={BEDROOM} focus={0.8} vignette={0.42} keys={[{ f: 0, x: 500, y: 1180, zoom: 1.08 }, { f: 150, x: 540, y: 1150, zoom: 1.14, ease: 'inOutQuad' }]}
    mg={<g>
      <SeatedPerson id="el" x={300} y={1640} s={0.88} L={ELIAN.L} O={ELIAN.O} light={[-0.9, -0.3]} expr="downcast" look={[-10, -4]} blink={blinkOrganic(f, 5, 0.6)} pose={seatPose({ wrL: [-40, -350], wrR: [20, -356], gestL: 'hold', gestR: 'fist', fwd: 0.9, slump: 0.5, headTilt: 4, breath: breathe(f, 5, 0.7, 0.8) })} />
      {/* the imagined conversation: a braver version of him speaking, her listening — translucent, cool, slightly misaligned */}
      <Ghost id="g1" o={0.42}><StandingPerson id="ge" x={640} y={2060} s={0.58} L={ELIAN.L} O={ELIAN.O} expr="resolve" headFlip light={[-0.6, -0.8]} look={[-6, 0]} talk={talk} st={{ body: ELIAN.body, handR: [lerp(120, 240, Math.max(0, Math.sin(f * 0.2))), -640], handL: [-160, -560], gestR: 'open', gestL: 'relax', chest: 4 }} f={f} seed={9} /></Ghost>
      <Ghost id="g2" o={0.3}><StandingPerson id="gc" x={900} y={2040} s={0.56} L={CLARA.L} O={CLARA.O} expr="moved" light={[-0.6, -0.8]} look={[-8, 2]} st={{ body: CLARA.body, handL: [-60, -620], handR: [60, -620], gestL: 'relax', headTilt: 6 }} f={f} seed={10} /></Ghost>
      <ThoughtWord text="«necesito decirte algo…»" x={520} y={1180} f={f % 150} t0={0} dur={90} size={38} />
      <ThoughtWord text="«me dolió cuando…»" x={640} y={1060} f={f % 150} t0={40} dur={90} size={34} />
      <ThoughtWord text="«no es que…»" x={560} y={1290} f={f % 150} t0={80} dur={70} size={32} c="#b8a8e8" />
    </g>} />;
};

// FRAME 03 — laughing with friends (café, warm): he lands the joke; each friend laughs in their own way
export const F3Friends: React.FC = () => {
  const f = useCurrentFrame(); const k = Math.abs(Math.sin(f * 0.5));
  const [A, B, C] = FRIENDS;
  return <S8 p="f3" bg={CAFE} focus={0.5} vignette={0.25} keys={[{ f: 0, x: 520, y: 1380, zoom: 1.2 }, { f: 120, x: 560, y: 1360, zoom: 1.26, ease: 'inOutQuad' }]}
    mg={<g>
      <SeatedPerson id="c2" x={620} y={1930} s={0.72} L={C.L} O={C.O} light={[-0.5, -0.8]} expr="smile" look={[-8, 2]} blink={blinkOrganic(f, 21)} pose={seatPose({ wrL: [-60, -470], wrR: [40, -470], headTilt: 4, lean: -0.2, breath: breathe(f, 21) })} />
      <SeatedPerson id="c1" x={110} y={2120} s={0.9} L={B.L} O={B.O} light={[-0.5, -0.8]} expr="laugh" look={[6, -4]} blink={blinkOrganic(f, 22)} pose={seatPose({ wrL: [-90, -470], wrR: [120, -560 - k * 20], gestR: 'open', fwd: -0.6, headTilt: -10 - k * 4, breath: breathe(f, 22, 2, 1.5) })} />
      <SeatedPerson id="el" x={420} y={2170} s={0.96} L={ELIAN.L} O={ELIAN.O} light={[-0.5, -0.8]} expr="laugh" look={[8, 0]} blink={blinkOrganic(f, 3)} pose={seatPose({ wrL: [-80, -480], wrR: [lerp(120, 200, k), lerp(-560, -640, k)], gestR: 'open', gestL: 'relax', lean: 0.3, headTilt: -6 + k * 3, breath: breathe(f, 3, 2.2, 1.6), shrug: k * 10 })} />
      <SeatedPerson id="c0" x={800} y={2160} s={0.94} L={A.L} O={A.O} light={[-0.5, -0.8]} expr="laugh" headFlip look={[-6, 4]} blink={blinkOrganic(f, 23)} pose={seatPose({ wrL: [-30, -730], wrR: [60, -480], gestL: 'relax', fwd: 0.5, headTilt: 10 + k * 3, breath: breathe(f, 23, 2, 1.4) })} />
    </g>}
    fg={<TableFG y={1700} warm><g transform="translate(300,1700)"><Mug c="#f4f0e8" /></g><g transform="translate(560,1700)"><Mug c="#e8a060" steam={1} f={f} /></g><g transform="translate(880,1700)"><Mug c="#5a7a8a" /></g><g transform="translate(720,1700)"><ellipse cx={0} cy={-6} rx={70} ry={14} fill="#f4f0e8" stroke={INK7} strokeWidth={3} /><path d="M-30,-16 L30,-16 L20,-34 L-20,-34 Z" fill="#c89050" stroke={INK7} strokeWidth={3} /></g></TableFG>} fgDepth={1.12} />;
};

// FRAME 04 — the honest conversation: same kitchen, golden hour; he finally says a little of it; she listens, leaning in
export const F4Honest: React.FC = () => {
  const f = useCurrentFrame(); const speak = Math.max(0, Math.sin(f * 0.3)) * 0.5;
  return <S8 p="f4" bg={KITCHEN_GOLD} focus={0.6} vignette={0.22} keys={[{ f: 0, x: 560, y: 1330, zoom: 1.22 }, { f: 120, x: 540, y: 1320, zoom: 1.3, ease: 'inOutQuad' }]}
    mg={<g>
      <SeatedPerson id="el" x={330} y={2160} s={1.0} L={ELIAN.L} O={ELIAN.O} light={[0.5, -0.8]} expr="moved" headFlip look={[-8, 4]} talk={speak} blink={blinkOrganic(f, 3, 0.3)}
        pose={seatPose({ wrL: [-30, -480], wrR: [130, -486], gestR: 'open', gestL: 'hold', lean: 0.4, fwd: 0.3, headTilt: 6, breath: breathe(f, 3, 1.4, 1.3) })} front={<g transform="translate(-40,-470)"><Mug c="#e8a04a" /></g>} />
      <SeatedPerson id="cl" x={790} y={2180} s={1.0} L={CLARA.L} O={CLARA.O} light={[0.5, -0.8]} expr="listen" look={[-10, 4]} blink={blinkOrganic(f, 11)}
        pose={seatPose({ wrL: [-150, -480], wrR: [30, -476], gestL: 'open', lean: -0.4, fwd: 0.6, headTilt: -8, breath: breathe(f, 11) })} />
    </g>}
    fg={<TableFG y={1690} warm><g transform="translate(860,1700)"><Mug c="#f4f0e8" /></g><g transform="translate(540,1696)"><rect x={-70} y={-10} width={140} height={10} rx={4} fill="#f4f0e8" stroke={INK7} strokeWidth={2} /></g></TableFG>} fgDepth={1.12} />;
};

export const Ep10ValV11: React.FC = () => {
  const k = useCurrentFrame(); const C = [F1Speak, F2Night, F3Friends, F4Honest][k];
  return <AbsoluteFill style={{ backgroundColor: '#000' }}><Sequence from={-[96, 70, 40, 60][k]}><C /></Sequence></AbsoluteFill>;
};
