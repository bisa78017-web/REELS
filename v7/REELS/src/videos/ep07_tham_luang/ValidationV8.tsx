// Ep07 V8 validation: four key frames + a 10 s preview (beam sweep → discovery).
import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { INK7 } from '../../v7/GeometryV7';
import { SeatedPerson } from '../../v7/RigV7';
import { blinkAt, breathePose, crowdPose, StandingPerson } from '../../v7/RigV7Motion';
import { Canopy } from '../../v7/SetsStreetV7';
import { Beam, blob, Column, LIMESTONE, LIMESTONE_FAR, LitScene, Rain, rnd, RockRing, Water, WaterGlints } from '../../v8/CaveLightV8';
import { BOYS, COACH, DIVER, DIVER2, OUT_DIVER, P_CROSSLEG, P_LEAN } from '../../v8/CastV8';
import { P_HUG } from '../ep06_banco_rio/Cast';
import { Shot, smooth } from '../ep06_banco_rio/ShotKit';

// ---------------------------------------------------------------- shared pieces
/** Organic passage: rings receding (far → near), drifting off-axis so it never reads as a symmetric tube. */
export const Passage: React.FC<{ id: string; f: number; cx: number; cy: number; drift: [number, number]; seed: number; rings?: number; size?: number; columns?: boolean }> = ({ id, f, cx, cy, drift, seed, rings = 6, size = 1, columns = true }) => (
  <g>
    <rect x={-1500} y={-1500} width={4000} height={5000} fill="#0d0f10" />
    {Array.from({ length: rings }, (_, i) => {
      const k = rings - 1 - i, z = 1 + k * 0.62, far = k / (rings - 1);
      const bend = 1 + 0.35 * Math.sin(k * 1.7 + seed);
      const x = cx + drift[0] * Math.pow(k, 1.25) * bend, y = cy + drift[1] * k;
      const rx = ((560 * size) / z) * (0.78 + 0.5 * rnd(seed + k * 3)), ry = ((760 * size) / z) * (0.8 + 0.35 * rnd(seed + k * 5));
      return <g key={k}>
        <RockRing id={`${id}_r${k}`} cx={x} cy={y} rx={rx} ry={ry} seed={seed + k * 31} pal={far > 0.45 ? LIMESTONE_FAR : LIMESTONE} f={f} scale={1 / z} haze={far * 0.32} />
        {columns && k >= 1 && k <= 3 && rnd(seed + k * 7) > 0.3 ? <g opacity={1 - far * 0.4}><Column x={x + (rnd(seed + k) > 0.5 ? 1 : -1) * rx * 0.78} top={y - ry * 0.9} bottom={y + ry * 0.85} w={(150 / z) * (0.7 + rnd(seed + k * 9) * 0.6)} seed={seed + k * 13} pal={far > 0.45 ? LIMESTONE_FAR : LIMESTONE} /></g> : null}
      </g>;
    })}
  </g>
);
/** Muddy rock ledge (organic), with wet top edge and pebbles. */
const Ledge: React.FC<{ x: number; y: number; w: number; h: number; seed: number }> = ({ x, y, w, h, seed }) => (
  <g>
    <path d={blob(x, y + h * 0.5, w / 2, h / 2, seed, 0.16, 26)} fill="#5e4a3a" stroke={INK7} strokeWidth={6} />
    <path d={blob(x - w * 0.05, y + h * 0.32, w * 0.44, h * 0.26, seed + 3, 0.14, 22)} fill="#7a634e" />
    <path d={blob(x + w * 0.1, y + h * 0.18, w * 0.36, h * 0.12, seed + 5, 0.2, 20)} fill="#8e7660" opacity={0.8} />
    {Array.from({ length: 22 }, (_, i) => <ellipse key={i} cx={x - w * 0.45 + rnd(seed + i) * w * 0.9} cy={y + h * 0.15 + rnd(seed + i * 3) * h * 0.6} rx={6 + rnd(i) * 10} ry={4 + rnd(i + 1) * 6} fill="#4a3a2c" opacity={0.7} />)}
    <path d={`M${x - w * 0.46},${y + h * 0.3} C${x - w * 0.2},${y + h * 0.05} ${x + w * 0.2},${y} ${x + w * 0.46},${y + h * 0.22}`} stroke="#cfe2e6" strokeWidth={4} fill="none" opacity={0.35} />
  </g>
);
const Bicycle: React.FC<{ x: number; y: number; s?: number; c: string; lean?: number }> = ({ x, y, s = 1, c, lean = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s}) rotate(${lean})`}>
    {[-110, 110].map((wx) => <g key={wx}><circle cx={wx} cy={-60} r={60} fill="none" stroke="#1a1a1c" strokeWidth={9} /><circle cx={wx} cy={-60} r={5} fill="#1a1a1c" />{[0, 60, 120].map((a) => <line key={a} x1={wx + Math.cos((a * Math.PI) / 180) * 56} y1={-60 + Math.sin((a * Math.PI) / 180) * 56} x2={wx - Math.cos((a * Math.PI) / 180) * 56} y2={-60 - Math.sin((a * Math.PI) / 180) * 56} stroke="#777" strokeWidth={2} />)}</g>)}
    <path d="M-110,-60 L-16,-60 L46,-150 L-60,-150 Z M-16,-60 L-66,-176 M46,-150 L110,-60 M46,-150 L56,-196 L94,-200" fill="none" stroke={c} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />
    <rect x={-92} y={-188} width={52} height={12} rx={6} fill="#151515" />
    <path d="M-120,-80 C-100,-120 -60,-120 -40,-90" stroke="#d6e4ea" strokeWidth={3} opacity={0.4} fill="none" />
  </g>
);
const BigLeaf: React.FC<{ x: number; y: number; r: number; s: number; c: string }> = ({ x, y, r, s, c }) => (
  <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
    <path d="M0,0 C80,-120 260,-160 420,-60 C300,10 140,40 0,0 Z" fill={c} stroke="#0c140e" strokeWidth={6} />
    <path d="M0,0 C140,-60 280,-80 420,-60" stroke="#0c140e" strokeWidth={5} fill="none" />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${60 + i * 50},${-24 - i * 6} l${30},${-50 + i * 4}`} stroke="#0c140e" strokeWidth={3} />)}
  </g>
);
/** The thirteen on a ledge. `look` makes everyone turn toward a point; `reveal` raises arms against the light. */
const Thirteen: React.FC<{ id: string; f: number; x: number; y: number; s: number; light: [number, number]; look: number; shield?: number }> = ({ id, f, x, y, s, light, look, shield = 0 }) => {
  const back = [0, 2, 4, 6, 8, 10], front = [1, 3, 5, 7, 9, 11];
  const one = (bi: number, k: number, row: number) => {
    const B = BOYS[bi], base = [P_HUG, crowdPose(1), crowdPose(2), P_LEAN][(bi * 3) % 4];
    const lk = smooth(f, 10 + k * 4, 30 + k * 4) * look;
    const shieldMe = shield > 0 && bi % 3 === 0;
    const pose = shieldMe ? { ...base, hands: 'free' as const, elR: [120, -560] as [number, number], wrR: [-14, -690] as [number, number], elL: [-150, -260] as [number, number], wrL: [-60, -200] as [number, number] } : base;
    const px = x + (row ? -310 : -330) + k * 128 + (row ? 60 : 0), py = y + row * 70 + (k % 2) * 12;
    return <SeatedPerson key={bi} id={`${id}_b${bi}`} x={px} y={py} s={s * B.s} L={B.L} O={B.O} pose={breathePose({ ...pose, headTilt: pose.headTilt - lk * 8 }, f, bi + 2)}
      expr={lk > 0.5 ? (bi % 2 ? 'startled' : 'listen') : (['downcast', 'worried', 'listen', 'neutral'][bi % 4] as 'downcast')} light={light} headFlip={bi % 2 === 0}
      look={[(-8 + (bi % 3) * 2) * (bi % 2 === 0 ? -1 : 1) * (lk > 0.3 ? -1 : 1), 8 - lk * 12]} blink={lk > 0.5 ? 0 : blinkAt(f, bi + 5)} />;
  };
  return <g>
    {back.map((bi, k) => one(bi, k, 0))}
    {/* coach, cross-legged, centre of the group */}
    <SeatedPerson id={`${id}_coach`} x={x} y={y + 40} s={s * COACH.s} L={COACH.L} O={COACH.O} pose={breathePose(P_CROSSLEG, f, 1, 1.4)} expr={look > 0.5 && f > 40 ? 'listen' : 'neutral'} light={light}
      blink={look > 0.5 && f > 40 ? 0 : 0.92} look={[0, 6]} />
    {front.map((bi, k) => one(bi, k, 1))}
  </g>;
};

// ---------------------------------------------------------------- V1 — cave entrance in heavy rain
export const V1Entrance: React.FC = () => {
  const f = useCurrentFrame(), p = 'v1';
  const flash = f % 120 > 112 ? 1 - (f % 120 - 112) / 8 : 0;
  return (
    <Shot p={p} vignette={0.15} drift={0.2} keys={[{ f: 0, x: 540, y: 1000, zoom: 1.04 }, { f: 300, x: 560, y: 1040, zoom: 1.14, ease: 'linear' }]}
      bg={<g>
        <linearGradient id="v1sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a5560" /><stop offset="1" stopColor="#8a979c" /></linearGradient>
        <rect x={-900} y={-900} width={2900} height={2200} fill="url(#v1sky)" />
        {[[-200, 260, 900, 360, 3], [700, 200, 800, 420, 7]].map(([x, y, rx, ry, sd], i) => <path key={i} d={blob(x, y + 300, rx, ry, sd, 0.12, 18)} fill={i ? '#3e4c46' : '#4a5a52'} />)}
        {Array.from({ length: 18 }, (_, i) => <Canopy key={i} x={-500 + i * 120} y={420 + rnd(i) * 120} r={110 + rnd(i + 2) * 60} seed={i + 3} c={['#24362c', '#304638', '#4a5e4a']} lx={-0.4} />)}
        <rect x={-900} y={300} width={2900} height={400} fill="#c7d3d6" opacity={0.25} />
      </g>} bgDepth={0.45}
      mg={<g>
        {/* the limestone face with the cave mouth, a deeper inner ring for depth */}
        <clipPath id="v1cliff"><path d="M-900,560 C-500,420 -100,470 240,420 C520,380 760,300 1000,380 C1300,470 1600,430 2000,500 L2000,2600 L-900,2600 Z" /></clipPath>
        <g clipPath="url(#v1cliff)">
        <radialGradient id="v1dark" cx="0.52" cy="0.55" r="0.5"><stop offset="0" stopColor="#020303" /><stop offset="0.6" stopColor="#151a1a" /><stop offset="1" stopColor="#2a2e2c" /></radialGradient>
        <rect x={-900} y={-200} width={2900} height={2600} fill="url(#v1dark)" />
        <path d="M480,1300 C540,1260 640,1262 700,1300 L760,1420 L420,1420 Z" fill="#3a4648" opacity={0.6} />
        <RockRing id={`${p}_in`} cx={600} cy={1060} rx={200} ry={260} seed={44} pal={LIMESTONE} f={f} scale={0.55} haze={0.05} />
        <RockRing id={`${p}_mouth`} cx={560} cy={1020} rx={350} ry={420} seed={12} pal={LIMESTONE} f={f} scale={1} />
        </g>
        {/* jungle over the cliff: hanging roots and vines */}
        {Array.from({ length: 12 }, (_, i) => { const x = 140 + i * 80, L = 160 + rnd(i) * 260; return <path key={i} d={`M${x},420 C${x + 20},${420 + L * 0.4} ${x - 20},${420 + L * 0.7} ${x + 6},${420 + L}`} stroke="#22301f" strokeWidth={5 + (i % 3) * 2} fill="none" />; })}
        {Array.from({ length: 10 }, (_, i) => <Canopy key={`c${i}`} x={-200 + i * 160} y={360 + rnd(i * 2) * 60} r={130 + rnd(i) * 50} seed={i + 30} c={['#1f3024', '#2c4232', '#476247']} lx={-0.4} />)}
        {/* muddy ground, stream flowing out of the cave, rocks */}
        <path d="M-600,1400 C0,1360 700,1390 1700,1420 L1700,2400 L-600,2400 Z" fill="#5a4636" />
        <Water id={`${p}_w`} y={1400} x0={100} x1={900} f={f} rings={14} flow={1.6} c={['#7a9496', '#3a4c4e']} h={700}
          clip="M420,1400 C470,1380 660,1380 720,1400 C760,1500 700,1600 760,1720 C800,1820 860,1880 900,2100 L140,2100 C220,1880 300,1800 340,1700 C390,1590 360,1480 420,1400 Z" />
        {[[-120, 1700, 200, 46], [1000, 1760, 230, 40], [880, 1980, 160, 30]].map(([x, y, rx, ry], i) => <g key={`pd${i}`}><path d={blob(x, y, rx, ry, i * 7 + 2, 0.12, 16)} fill="#8a9aa0" opacity={0.55} />{[0, 1, 2].map((k) => { const t = ((f + k * 9 + i * 5) % 26) / 26; return <ellipse key={k} cx={x - rx * 0.5 + rnd(k + i * 3 + Math.floor((f + k * 9) / 26)) * rx} cy={y} rx={4 + t * 30} ry={1 + t * 6} fill="none" stroke="#e6eef0" strokeWidth={2} opacity={(1 - t) * 0.7} />; })}</g>)}
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={blob(-80 + rnd(i * 3) * 1240, 1440 + rnd(i) * 420, 50 + rnd(i + 5) * 70, 30 + rnd(i + 6) * 40, i * 9, 0.22, 14)} fill={i % 2 ? '#7a6a58' : '#6a5a48'} stroke={INK7} strokeWidth={4} />)}
        {Array.from({ length: 9 }, (_, i) => <path key={`hl${i}`} d={`M${-80 + rnd(i * 3) * 1240 - 30},${1440 + rnd(i) * 420 - 18} q30,-14 60,0`} stroke="#e6eef0" strokeWidth={4} fill="none" opacity={0.5} />)}
        {/* the bicycles left near the entrance */}
        <Bicycle x={930} y={1600} s={1.05} c="#c0352f" lean={-6} />
        <Bicycle x={1040} y={1680} s={1.0} c="#2a5aa8" lean={5} />
        <Bicycle x={40} y={1720} s={1.05} c="#e8b830" lean={-9} />
        <Rain f={f} n={160} o={0.55} />
        <rect x={-900} y={-200} width={2900} height={2600} fill="#ffffff" opacity={flash * 0.35} />
      </g>}
      fg={<g filter={`url(#${p}_dof9)`}><BigLeaf x={-120} y={1900} r={-60} s={1.3} c="#14241a" /><BigLeaf x={1200} y={1750} r={-150} s={1.2} c="#18281c" /><BigLeaf x={1240} y={300} r={160} s={1.1} c="#142018" /></g>}
    />
  );
};

// ---------------------------------------------------------------- V2 — the boys sheltering on the rocks
export const V2Refuge: React.FC = () => {
  const f = useCurrentFrame(), p = 'v2';
  const flick = 0.55 + 0.05 * Math.sin(f * 0.9) + 0.03 * Math.sin(f * 2.3);
  const beams: Beam[] = [{ x: 760, y: 1170, ang: -104, spread: 22, len: 1000, I: flick, warm: true }];
  return (
    <Shot p={p} vignette={0.15} drift={0.15} keys={[{ f: 0, x: 540, y: 1000, zoom: 1.08 }, { f: 300, x: 520, y: 990, zoom: 1.16, ease: 'linear' }]}
      mg={<LitScene id={`${p}_lit`} beams={beams} pools={[{ x: 560, y: 1150, r: 420, I: 0.55 }, { x: 760, y: 700, r: 260, I: 0.4 }]} ambient={0.08} night={0.34} glow={0.45}>
        <Passage id={`${p}_cave`} f={f} cx={470} cy={760} drift={[-30, -40]} seed={7} />
        <Water id={`${p}_w`} y={1330} f={f} flow={0.4} />
        <Ledge x={540} y={1030} w={1080} h={420} seed={21} />
        <Thirteen id={`${p}_13`} f={f} x={540} y={1210} s={0.34} light={[0.2, -1]} look={0} />
        {/* the small flashlight lying on the rock */}
        <g transform="translate(760,1190) rotate(-104)"><rect x={-14} y={-40} width={28} height={70} rx={8} fill="#2a2a30" stroke={INK7} strokeWidth={3} /><rect x={-16} y={-48} width={32} height={12} rx={4} fill="#c9ccd0" /></g>
      </LitScene>}
    />
  );
};

// ---------------------------------------------------------------- V3 — a diver's lamp reveals the passage
export const V3Diver: React.FC<{ t0?: number }> = ({ t0 = 0 }) => {
  const f = useCurrentFrame() + t0, p = 'v3';
  const sweep = -26 + smooth(f, 0, 150) * 46;
  const dx = 300, dy = 1980, s = 0.7, hx = dx + 70, hy = dy - 997 * s - 90;
  const beams: Beam[] = [{ x: hx, y: hy, ang: sweep, spread: 13, len: 1250, I: 0.95 }, { x: hx - 18, y: hy - 40, ang: sweep - 6, spread: 9, len: 1100, I: 0.6 }];
  const hit = { x: hx + Math.cos((sweep * Math.PI) / 180) * 700, y: hy + Math.sin((sweep * Math.PI) / 180) * 700 };
  return (
    <Shot p={p} vignette={0.15} drift={0.25} keys={[{ f: 0, x: 500, y: 1080, zoom: 1.12 }, { f: 150, x: 640, y: 1030, zoom: 1.2, ease: 'inOutCubic' }]}
      mg={<LitScene id={`${p}_lit`} beams={beams} ambient={0.05} night={0.28} glow={0.5}>
        <Passage id={`${p}_cave`} f={f} cx={620} cy={900} drift={[40, -30]} seed={53} />
        <StandingPerson id={`${p}_d`} x={dx} y={dy} s={s} L={DIVER} O={OUT_DIVER} expr="resolve" light={[1, -0.2]} look={[-10, -2]} headFlip
          st={{ handR: [120, -760 + Math.sin(f * 0.1) * 10], headTilt: -4 + sweep * 0.12 }} blink={blinkAt(f, 3)} f={f} seed={3} />
        <Water id={`${p}_w`} y={1460} f={f} flow={0.9} c={['#2f4a4c', '#0c1414']} />
        <WaterGlints x={Math.max(200, Math.min(1000, hit.x))} y={1470} w={300} f={f} I={hit.y > 1300 ? 1 : 0.35} />
        <path d={`M${dx - 140},1462 C${dx - 60},1450 ${dx + 60},1450 ${dx + 140},1462`} stroke="#cfe2e6" strokeWidth={4} fill="none" opacity={0.6} />
      </LitScene>}
    />
  );
};

// ---------------------------------------------------------------- V4 — discovery: thirteen faces in the lamps
export const V4Discovery: React.FC<{ t0?: number }> = ({ t0 = 0 }) => {
  const f = useCurrentFrame() + t0, p = 'v4';
  const rise = smooth(f, 0, 70);
  const ang1 = -18 - rise * 40, ang2 = -10 - rise * 46;
  const beams: Beam[] = [{ x: 260, y: 1300, ang: ang1, spread: 14, len: 1300, I: 0.95 }, { x: 440, y: 1340, ang: ang2, spread: 12, len: 1250, I: 0.85 }];
  return (
    <Shot p={p} vignette={0.15} drift={0.2} keys={[{ f: 0, x: 520, y: 1260, zoom: 1.18, rot: -2 }, { f: 150, x: 580, y: 980, zoom: 1.1, rot: 0, ease: 'inOutCubic' }]}
      mg={<LitScene id={`${p}_lit`} beams={beams} pools={[{ x: 660, y: 860, r: 340, I: 0.5 * rise }]} ambient={0.06} night={0.3} glow={0.5}>
        <Passage id={`${p}_cave`} f={f} cx={600} cy={600} drift={[30, -40]} seed={77} />
        <Water id={`${p}_w`} y={1380} f={f} flow={0.6} c={['#2f4a4c', '#0c1414']} />
        <Ledge x={640} y={700} w={1000} h={600} seed={9} />
        <Thirteen id={`${p}_13`} f={f} x={660} y={960} s={0.3} light={[-0.8, 0.6]} look={1} shield={rise} />
        {/* two divers surfacing, seen from behind: helmets, shoulders, ripples */}
        {[[150, 2040, DIVER], [330, 2080, DIVER2]].map(([x, y, L], i) => (
          <g key={i}>
            <StandingPerson id={`${p}_dv${i}`} x={(x as number) + 40} y={y as number} s={0.66} L={L as typeof DIVER} O={OUT_DIVER} expr="startled" light={[1, -0.5]} look={[-10, -10]} headFlip
              st={{ headTilt: -10 }} blink={0} f={f} seed={i + 1} />
            {[0, 1, 2].map((k) => { const t = ((f + k * 15 + i * 7) % 45) / 45; return <ellipse key={k} cx={(x as number) + 40} cy={1400 + i * 30} rx={120 + t * 160} ry={14 + t * 18} fill="none" stroke="#cfe2e6" strokeWidth={3} opacity={(1 - t) * 0.7} />; })}
          </g>
        ))}
        <Water id={`${p}_w2`} y={1400} f={f} flow={0.6} c={['#2f4a4c', '#0c1414']} h={600} />
        <WaterGlints x={520} y={1410} w={360} f={f} I={0.8} />
      </LitScene>}
    />
  );
};

// ---------------------------------------------------------------- compositions
export const Ep07Validation: React.FC = () => {
  const k = useCurrentFrame();
  const C = [V1Entrance, V2Refuge, V3Diver, V4Discovery][Math.min(3, k)];
  return <AbsoluteFill style={{ backgroundColor: '#000' }}><Sequence from={k - 60}><C /></Sequence></AbsoluteFill>;
};
export const Ep07Preview: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#000' }}>
    <Sequence from={0} durationInFrames={150}><V3Diver /></Sequence>
    <Sequence from={150} durationInFrames={150}><V4Discovery /></Sequence>
  </AbsoluteFill>
);
