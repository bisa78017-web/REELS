// Ep06 — ART PASS, BATCH 2 (A09, A16, A19, A23, A31). One distinct cinematic device per shot:
// A09 reverse-angle crane over the judges · A16 low angle through the tape + wet-street reflection
// A19 floating camera inside a brick drain (object recedes) · A23 aerial drone over rooftops · A31 tilt from the onlookers to the grate.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { INK7 } from '../../v7/GeometryV7';
import { SeatedPerson } from '../../v7/RigV7';
import { blinkAt, breathePose, crowdLook, OUT_POLICE, POLICE_B, StandingPerson, talkAt } from '../../v7/RigV7Motion';
import { Canopy, Car2006, PoliceGlow, StreetBG, StreetDefs, StreetLamps, StreetMG } from '../../v7/SetsStreetV7';
import { Bench, Dim, LightPool, Shaft } from '../../v7/SetsInteriorV7';
import { L_COURT, L_DUSK, MARIA_OLD, P_CHAIR } from './Cast';
import { OUT_MARIA } from '../../v7/RigV7';
import { Shot, smooth } from './ShotKit';

const sr = (n: number) => { const x = Math.sin(n * 47.9 + 1.3) * 43758.5; return x - Math.floor(x); };
const pts = (a: Array<[number, number]>) => a.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');

// ============================================================================ A09v3 — reverse angle from behind the bench
export const A09v3: React.FC = () => {
  const f = useCurrentFrame(), p = 'c09';
  const g = smooth(f, 30, 60) * (1 - smooth(f, 82, 104));
  const pose = breathePose({ ...P_CHAIR, hands: 'free', headTilt: -3 + g * 5, elL: [-150, -450], wrL: [-70, -410], elR: [150, -480 - g * 30], wrR: [70 + g * 30, -470 - g * 120] }, f, 2, 1.3);
  return (
    <Shot p={p} vignette={0.18} drift={0.15} keys={[{ f: 0, x: 540, y: 700, zoom: 1.1 }, { f: 118, x: 560, y: 1120, zoom: 1.34, ease: 'inOutCubic' }]}
      bg={<g>
        <rect x={-600} y={-400} width={2300} height={1500} fill="#6e4a34" />
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-580 + i * 190} y={600} width={176} height={480} fill="#7d5640" stroke="#563726" strokeWidth={5} />)}
        {[-260, 940].map((x) => <g key={x}><rect x={x} y={-200} width={260} height={700} fill="#e9dcc0" stroke="#3a2418" strokeWidth={12} /><path d={`M${x + 130},-200 L${x + 130},500 M${x},150 L${x + 260},150`} stroke="#3a2418" strokeWidth={10} /></g>)}
        {/* flag and clock */}
        <rect x={820} y={160} width={10} height={560} fill="#c9a24a" />
        <path d="M830,180 C900,200 960,170 1010,190 L1010,330 C960,310 900,340 830,320 Z" fill="#f4f4f2" />
        <path d="M830,180 C900,200 960,170 1010,190 L1010,227 C960,207 900,237 830,227 Z M830,273 C900,293 960,263 1010,283 L1010,330 C960,310 900,340 830,320 Z" fill="#7fb7e6" />
        <circle cx={920} cy={252} r={12} fill="#f2c23a" />
        <g transform="translate(240,240)"><circle r={50} fill="#f2ece0" stroke="#3a2418" strokeWidth={8} /><path d={`M0,0 L0,-32 M0,0 L${Math.cos(f * 0.02) * 22},${Math.sin(f * 0.02) * 22}`} stroke="#222" strokeWidth={5} strokeLinecap="round" /></g>
        {/* public gallery: people seated behind a rail, listening */}
        {Array.from({ length: 6 }, (_, i) => { const c = crowdLook(i + 9); return <SeatedPerson key={i} id={`${p}_g${i}`} x={-60 + i * 230} y={1200} s={0.4} L={c.L} O={c.O} pose={breathePose(P_CHAIR, f, i + 3)} expr="listen" light={L_COURT} headFlip={i % 2 === 0} look={[-4, 2]} blink={blinkAt(f, i + 21)} />; })}
        <Bench x={-600} y={1000} w={2300} />
        {/* stenographer's desk with typewriter (right) */}
        <g transform="translate(980,1150)"><rect x={-130} y={0} width={260} height={30} fill="#8a5c3e" stroke={INK7} strokeWidth={5} /><rect x={-70} y={-60} width={140} height={60} rx={8} fill="#3a3a40" /><rect x={-50} y={-90} width={100} height={36} fill="#f4f1e8" /></g>
      </g>} bgDepth={0.6}
      mg={<g>
        <Shaft id={`${p}_win`} pts="-260,-200 0,-200 900,1700 300,1700" c="#ffe2a8" o={0.28} />
        <SeatedPerson id={`${p}_m`} x={540} y={1720} s={0.8} L={MARIA_OLD} O={{ ...OUT_MARIA, top: '#4a5a6e', topShade: '#2c3646', topLight: '#6f8096' }} pose={pose} expr={g > 0.3 ? 'resolve' : 'listen'} light={L_COURT}
          look={[-4, -6]} blink={blinkAt(f, 8)} talk={talkAt(f, 4)} />
        {/* witness table facing the bench: mic, water glass, folded statement, small reading lamp */}
        <g transform="translate(540,1430)">
          <rect x={-300} y={-14} width={600} height={30} fill="#8a5c3e" stroke={INK7} strokeWidth={6} />
          <rect x={-280} y={16} width={560} height={240} fill="#6a4430" stroke={INK7} strokeWidth={6} />
          {[-250, -60, 130].map((x) => <rect key={x} x={x} y={36} width={170} height={200} fill="none" stroke="#86593e" strokeWidth={4} />)}
          <path d="M-40,-14 L-40,-90 L-10,-140" stroke="#222" strokeWidth={8} fill="none" strokeLinecap="round" /><ellipse cx={-6} cy={-150} rx={14} ry={20} fill="#1d1d22" />
          <path d="M150,-14 L156,-70 L190,-70 L196,-14 Z" fill="#cfe6ee" opacity={0.7} stroke={INK7} strokeWidth={3} /><rect x={154} y={-50} width={38} height={34} fill="#9fd0ea" opacity={0.6} />
          <path d="M-220,-20 l120,-8 l6,14 l-120,8 z" fill="#f2ede2" stroke={INK7} strokeWidth={2} />
          <g transform="translate(250,-14)"><rect x={-30} y={-8} width={60} height={10} fill="#2f6a4a" /><rect x={-4} y={-70} width={8} height={62} fill="#b8933a" /><path d="M-40,-70 C-36,-92 36,-92 40,-70 Z" fill="#2f6a4a" /></g>
        </g>
        <LightPool id={`${p}_lamp`} cx={700} cy={1360} rx={300} ry={200} c="#ffd88f" o={0.7} />
      </g>}
      fg={<g filter={`url(#${p}_dof5)`}>
        {/* the judges' shoulders in the foreground: we sit behind the bench, listening with them */}
        {[[60, 820], [1040, 840]].map(([x, y], i) => <g key={i} fill="#16121a"><ellipse cx={x} cy={y - 230} rx={130} ry={140} /><path d={`M${x - 280},${y + 400} C${x - 270},${y - 40} ${x - 160},${y - 120} ${x},${y - 120} C${x + 160},${y - 120} ${x + 270},${y - 40} ${x + 280},${y + 400} Z`} /></g>)}
      </g>}
    />
  );
};

// ============================================================================ A16v3 — low angle through the tape, wet street reflection
export const A16v3: React.FC = () => {
  const f = useCurrentFrame(), p = 'c16';
  const radio = smooth(f, 8, 26);
  const st = { handR: [60 - radio * 100, -640 - radio * 300] as [number, number], hipShift: Math.sin(f * 0.07) * 10, headTilt: 3 - radio * 6 };
  const off = (y: number) => <g>
    <StandingPerson id={`${p}_po${y}`} x={470} y={1480} s={0.62} L={POLICE_B} O={OUT_POLICE} expr="resolve" light={L_DUSK} headFlip look={[-8, -6]} st={st}
      hold={<rect x={-12} y={-50} width={24} height={56} rx={5} fill="#1a1a1e" />} blink={blinkAt(f, 4)} talk={talkAt(f, 2, radio > 0.8)} f={f} seed={4} />
  </g>;
  return (
    <Shot p={p} vignette={0.16} drift={0.1} keys={[{ f: 0, x: 520, y: 1420, zoom: 1.5, rot: -2 }, { f: 62, x: 540, y: 1230, zoom: 1.4, rot: 0, ease: 'outCubic' }]}
      defs={<StreetDefs tod="dusk" />}
      bg={<StreetBG tod="dusk" p={p} />}
      mg={<g>
        <StreetMG tod="dusk" f={f} cordon />
        <StreetLamps tod="dusk" xs={[640]} />
        {/* wet asphalt: a puddle mirrors the officer and the beacons */}
        <path d="M-100,1530 C200,1510 700,1520 1200,1540 L1200,1900 C700,1880 200,1890 -100,1900 Z" fill="#3a3d52" opacity={0.6} />
        <g transform="translate(0,3016) scale(1,-1)" opacity={0.22} filter={`url(#${p}_dof5)`}>{off(1)}</g>
        <PoliceGlow x={60} y={1500} f={f} r={360} o={0.4} />
        <PoliceGlow x={60} y={1700} f={f} r={300} o={0.25} />
        {off(0)}
        {/* beacon rim on the officer's back edge (localized) */}
        <LightPool id={`${p}_rim`} cx={300} cy={1000} rx={220} ry={420} c={Math.floor(f / 6) % 2 ? '#ff4a5a' : '#4a7bff'} o={0.35} mode="screen" />
        <Dim c="#2a2a50" o={0.2} />
      </g>}
      fg={<g filter={`url(#${p}_dof9)`}>
        <path d="M-300,1760 L1400,1560 L1400,1620 L-300,1830 Z" fill="#f2d22a" />
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-260 + i * 200},${1770 - i * 23} l90,-11 l0,58 l-90,11 z`} fill="#1a1a1a" />)}
        <rect x={980} y={1100} width={46} height={900} fill="#c9ccd0" />
      </g>}
    />
  );
};

// ============================================================================ A19v3 — floating camera inside the brick drain, the empty boat recedes
export const A19v3: React.FC = () => {
  const f = useCurrentFrame(), p = 'c19';
  const V: [number, number] = [540, 860];
  const P = (x: number, y: number, z: number): [number, number] => [V[0] + x / z, V[1] + y / z];
  const R = 760, WL = 300;
  const ring = (z: number) => { const a: Array<[number, number]> = []; for (let k = 0; k <= 20; k++) { const t = Math.PI + (k / 20) * Math.PI; a.push(P(Math.cos(t) * R, Math.sin(t) * R * 0.9, z)); } a.push(P(R, WL, z)); a.push(P(-R, WL, z)); return a; };
  const zs = [0.9, 1.2, 1.6, 2.1, 2.8, 3.7, 5, 7, 10];
  const bz = 1.15 + f * 0.045, flow = (f * 0.06) % 1;
  return (
    <Shot p={p} vignette={0.2} drift={0.6} keys={[{ f: 0, x: 540, y: 960, zoom: 1, rot: -1.5 }, { f: 37, x: 540, y: 950, zoom: 1.02, rot: 1.2 }, { f: 75, x: 540, y: 960, zoom: 1.04, rot: -0.8 }]}
      mg={<g>
        <rect x={-400} y={-400} width={1900} height={2800} fill="#07080b" />
        {zs.slice().reverse().map((z, i) => {
          const shade = Math.max(0, 1 - z / 9);
          return <g key={z}>
            <polygon points={pts(ring(z))} fill={`rgb(${Math.round(120 * shade + 22)},${Math.round(92 * shade + 18)},${Math.round(74 * shade + 16)})`} stroke="#120d0b" strokeWidth={Math.max(1, 6 / z)} />
            {/* brick courses on the arch */}
            {Array.from({ length: 10 }, (_, k) => { const t = Math.PI + ((k + 0.5) / 10) * Math.PI; const a = P(Math.cos(t) * R, Math.sin(t) * R * 0.9, z), b = P(Math.cos(t) * R * 0.94, Math.sin(t) * R * 0.85, z); return <line key={k} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#1a1310" strokeWidth={Math.max(1, 5 / z)} opacity={shade} />; })}
            {void i}
          </g>;
        })}
        {/* water surface receding into darkness, flow lines moving away */}
        <polygon points={pts([P(-R * 3, WL, 0.32), P(R * 3, WL, 0.32), P(R, WL, 12), P(-R, WL, 12)])} fill="#24414c" />
        {Array.from({ length: 14 }, (_, k) => { const z = 0.95 + ((k + flow) / 14) * 8; const a = P(-R * 0.6 + sr(k) * 300, WL, z), b = P(-R * 0.6 + sr(k) * 300 + 200, WL, z); return <line key={k} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#5f8fa0" strokeWidth={Math.max(1, 6 / z)} opacity={0.5 * Math.min(1, 3 / z)} />; })}
        {/* storm-grate light from the street above (the only light source) */}
        {(() => { const a = P(-120, -R * 0.88, 2.4), b = P(120, -R * 0.88, 2.9); const w1 = P(-260, WL, 2.4), w2 = P(260, WL, 2.9); return <g>
          <polygon points={pts([a, [b[0], a[1]], b, [a[0], b[1]]])} fill="#ffe9b0" />
          {Array.from({ length: 5 }, (_, k) => <line key={k} x1={a[0] + ((b[0] - a[0]) * (k + 1)) / 6} y1={a[1]} x2={a[0] + ((b[0] - a[0]) * (k + 1)) / 6} y2={b[1]} stroke="#3a3020" strokeWidth={3} />)}
          <Shaft id={`${p}_g`} pts={pts([a, [b[0], a[1]], w2, w1])} c="#ffe2a8" o={0.3} />
          <ellipse cx={(w1[0] + w2[0]) / 2} cy={(w1[1] + w2[1]) / 2} rx={(w2[0] - w1[0]) * 0.6} ry={18} fill="#ffe2a8" opacity={0.35} style={{ mixBlendMode: 'screen' }} />
        </g>; })()}
        {/* the empty boat drifting away */}
        {(() => { const c = P(-40 + Math.sin(f * 0.1) * 30, WL - 10, bz), s = 1 / bz; return <g transform={`translate(${c[0]},${c[1]}) scale(${s}) rotate(${Math.sin(f * 0.12) * 4})`}>
          <ellipse cx={0} cy={22} rx={300} ry={40} fill="#000" opacity={0.4} />
          <path d="M-280,0 C-260,60 260,60 300,0 L270,-60 L-260,-60 Z" fill="#6f705f" stroke={INK7} strokeWidth={10} />
          <path d="M-260,-60 C-240,-104 250,-104 270,-60" fill="none" stroke="#8f9078" strokeWidth={28} />
          <path d="M-200,-70 C-100,-90 120,-90 220,-70" stroke="#c9c9b4" strokeWidth={6} fill="none" opacity={0.5} />
        </g>; })()}
        {/* near drips catching the light */}
        {Array.from({ length: 6 }, (_, k) => { const t = ((f + k * 13) % 40) / 40; return <circle key={k} cx={220 + k * 120} cy={200 + t * 900} r={4} fill="#bfe0ea" opacity={1 - t} />; })}
      </g>}
    />
  );
};

// ============================================================================ A23v3 — aerial drone over the rooftops, away from the bank
const Roof: React.FC<{ x: number; y: number; w: number; h: number; c: [string, string, string]; seed: number }> = ({ x, y, w, h, c, seed }) => {
  const r = Math.min(w, h) * 0.45, cx = x + w / 2, cy = y + h / 2, rl = w > h;
  const a: [number, number] = rl ? [x + r, cy] : [cx, y + r], b: [number, number] = rl ? [x + w - r, cy] : [cx, y + h - r];
  return <g>
    <rect x={x + 14} y={y + 18} width={w} height={h} fill="#000" opacity={0.35} />
    <polygon points={pts([[x, y], [x + w, y], b, a].map((q) => q as [number, number]))} fill={c[0]} />
    <polygon points={pts([[x + w, y], [x + w, y + h], b])} fill={c[1]} />
    <polygon points={pts([[x, y + h], [x + w, y + h], b, a])} fill={c[2]} />
    <polygon points={pts([[x, y], [x, y + h], a])} fill={c[0]} />
    <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#3a1a10" strokeWidth={5} />
    {Array.from({ length: Math.floor(h / 22) }, (_, k) => <line key={k} x1={x + 6} y1={y + 10 + k * 22} x2={x + w - 6} y2={y + 10 + k * 22} stroke="#000" opacity={0.12} strokeWidth={3} />)}
    <rect x={x} y={y} width={w} height={h} fill="none" stroke={INK7} strokeWidth={4} />
    {sr(seed) > 0.5 ? <rect x={x + w * 0.65} y={y + h * 0.2} width={26} height={26} fill="#8a8580" stroke={INK7} strokeWidth={3} /> : null}
  </g>;
};
export const A23v3: React.FC = () => {
  const f = useCurrentFrame(), p = 'c23';
  const on = Math.floor(f / 6) % 2 === 0;
  const blocks: Array<[number, number]> = [];
  for (let bx = 0; bx < 4; bx++) for (let by = 0; by < 5; by++) blocks.push([-500 + bx * 760, -800 + by * 760]);
  const roofCols: Array<[string, string, string]> = [['#b5573a', '#8a3a26', '#9a4630'], ['#8a8076', '#5f5852', '#6f6862'], ['#a86a4a', '#7a4630', '#8a5238'], ['#6a4a3a', '#4a3226', '#583c2e']];
  return (
    <Shot p={p} vignette={0.2} drift={0.05} keys={[{ f: 0, x: 250, y: 1500, zoom: 1.05, rot: -4 }, { f: 95, x: 1520, y: 420, zoom: 1.2, rot: 5, ease: 'inOutCubic' }]}
      mg={<g>
        <rect x={-900} y={-1300} width={3600} height={4200} fill="#2e2c34" />
        {/* lane dashes on the street grid */}
        {Array.from({ length: 5 }, (_, i) => <line key={`h${i}`} x1={-900} y1={-840 + i * 760} x2={2700} y2={-840 + i * 760} stroke="#8a8670" strokeWidth={6} strokeDasharray="40 50" />)}
        {Array.from({ length: 5 }, (_, i) => <line key={`v${i}`} x1={-540 + i * 760} y1={-1300} x2={-540 + i * 760} y2={2900} stroke="#8a8670" strokeWidth={6} strokeDasharray="40 50" />)}
        {blocks.map(([bx, by], i) => <g key={i}>
          <rect x={bx} y={by} width={680} height={680} fill="#6a6660" />
          <rect x={bx + 20} y={by + 20} width={640} height={640} fill="#4a5a40" />
          {Array.from({ length: 4 }, (_, k) => {
            const hx = bx + 40 + (k % 2) * 320, hy = by + 40 + Math.floor(k / 2) * 320, s = i * 4 + k;
            return <g key={k}>
              <Roof x={hx} y={hy} w={150 + sr(s) * 90} h={130 + sr(s + 3) * 70} c={roofCols[s % 4]} seed={s} />
              {sr(s + 7) > 0.6 ? <rect x={hx + 170} y={hy + 160} width={90} height={60} rx={14} fill="#3a8ab8" stroke="#dfe9ee" strokeWidth={6} /> : null}
              {sr(s + 9) > 0.45 ? <Canopy x={hx + 250} y={hy + 90} r={70 + sr(s) * 40} seed={s + 50} c={['#22302a', '#33463a', '#4f5e48']} lx={-0.6} /> : null}
            </g>;
          })}
        </g>)}
        {/* street trees and lamps (glow pools) along the avenue */}
        {Array.from({ length: 12 }, (_, i) => <Canopy key={`t${i}`} x={-560 + i * 260} y={-60 + (i % 2) * 20} r={90 + sr(i) * 30} seed={i + 90} c={['#1f2c26', '#2f4034', '#4a5a42']} lx={-0.6} />)}
        {Array.from({ length: 10 }, (_, i) => <LightPool key={`l${i}`} id={`${p}_l${i}`} cx={-540 + 760 * (i % 4)} cy={-840 + 760 * Math.floor(i / 2) % 3040} rx={140} ry={140} c="#ffd27a" o={0.55} mode="screen" />)}
        {/* the bank block, far behind: patrol beacons still pulsing */}
        <rect x={-460} y={1350} width={600} height={300} fill="#8e8478" stroke={INK7} strokeWidth={5} />
        <g transform="translate(-300,1700) rotate(90) scale(0.35)"><Car2006 x={0} y={0} c="#fff" police f={f} /></g>
        <g transform="translate(60,1700) rotate(90) scale(0.35)"><Car2006 x={0} y={0} c="#fff" police f={f + 3} /></g>
        <circle cx={-120} cy={1700} r={200} fill={on ? '#ff3b4a' : '#3d7bff'} opacity={0.25} style={{ mixBlendMode: 'screen' }} />
        {/* destination: one house with warm light spilling from its patio */}
        <LightPool id={`${p}_home`} cx={1600} cy={330} rx={260} ry={200} c="#ffcf7a" o={0.9} mode="screen" />
        <Dim c="#1a1a3a" o={0.25} />
      </g>}
    />
  );
};

// ============================================================================ A31v3 — onlookers watch the bank; the camera looks down at their feet
export const A31v3: React.FC = () => {
  const f = useCurrentFrame(), p = 'c31';
  const people = [[880, 0.46, 3, true], [1010, 0.42, 6, false], [1120, 0.48, 1, false], [1390, 0.45, 8, true], [1500, 0.4, 4, false]] as const;
  return (
    <Shot p={p} vignette={0.18} drift={0.1} keys={[{ f: 0, x: 1120, y: 860, zoom: 1.15 }, { f: 60, x: 1170, y: 1120, zoom: 1.35, ease: 'inOutCubic' }, { f: 123, x: 1200, y: 1430, zoom: 2.5, ease: 'inOutCubic' }]}
      defs={<StreetDefs tod="dusk" />}
      bg={<StreetBG tod="dusk" p={p} />}
      mg={<g>
        <StreetMG tod="dusk" f={f} cordon />
        <StreetLamps tod="dusk" xs={[640, 1600]} />
        <PoliceGlow x={1500} y={1500} f={f} r={380} o={0.35} />
        {/* puddle by the curb reflecting the sky and the beacons */}
        <ellipse cx={1180} cy={1520} rx={220} ry={34} fill="#b0628a" opacity={0.4} />
        {people.map(([x, s, i, up], k) => (
          <StandingPerson key={k} id={`${p}_o${k}`} x={x} y={1466 + (k % 2) * 10} s={s} L={crowdLook(i).L} O={crowdLook(i).O} expr="listen" light={L_DUSK} headFlip={k % 2 === 0} sil={`${p}_sil`} f={f} seed={k + 2}
            st={{ hipShift: Math.sin(f * 0.05 + k) * 12, headTilt: -6 + Math.sin(f * 0.03 + k) * 3, handR: up && f > 20 ? [90, -900] : undefined }} />
        ))}
        {/* what nobody looked at: water slipping into the grate */}
        {Array.from({ length: 12 }, (_, i) => { const k = ((f * 0.9 + i * 11) % 40) / 40; return <path key={i} d={`M${1170 + i * 14},${1460 + k * 40} l0,10`} stroke="#9fc4d8" strokeWidth={3} opacity={1 - k} />; })}
        <path d="M980,1496 C1080,1494 1160,1490 1200,1486" stroke="#9fc4d8" strokeWidth={6} opacity={0.6} />
        <Dim c="#2a2a50" o={0.2} />
      </g>}
    />
  );
};
void Car2006; void sr;
