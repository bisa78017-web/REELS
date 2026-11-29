// Ep06 — SECOND ART PASS: rebuilt versions of the weakest shots (A01, A02, A15, A25, A29).
// New tools: one-point perspective rooms, true 3D dolly (re-projection by depth), rack focus, top-down desk with hand interaction.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { INK7 } from '../../v7/GeometryV7';
import { EMPLOYEE, Head7, HUSBAND, MARIA, OUT_EMPLOYEE, OUT_HUSBAND, OUT_MARIA, RestHand, SeatedPerson } from '../../v7/RigV7';
import { blinkAt, breathePose, crowdLook, crowdPose, OUT_POLICE, POLICE_A, POLICE_B, StandingPerson } from '../../v7/RigV7Motion';
import { LightPool, Shaft } from '../../v7/SetsInteriorV7';
import { L_DESK, L_HALL, P_EMPLOYEE, P_HUG, P_HUSBAND } from './Cast';
import { ramp, Shot, smooth } from './ShotKit';

const sr = (n: number) => { const x = Math.sin(n * 91.3 + 2.7) * 43758.5; return x - Math.floor(x); };
const pts = (a: Array<[number, number]>) => a.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');

// ============================================================================ A01v2 — hall in one-point perspective
const VP: [number, number] = [540, 780];
/** Banking hall seen down its length toward the bright entrance (one-point perspective, real architecture). */
const HallPerspective: React.FC<{ f: number }> = ({ f }) => {
  const lw = (t: number, y0: number, y1: number): Array<[number, number]> => [[-300 + 680 * t, y0 + (560 - y0) * t], [-300 + 680 * t, y1 + (1000 - y1) * t]];
  return (
    <g>
      {/* ceiling with light panels (some off) */}
      <polygon points={pts([[-300, -300], [1380, -300], [700, 560], [380, 560]])} fill="#cfd0cb" />
      {[0.15, 0.4, 0.62, 0.8].map((t, i) => {
        const y = -200 + (560 + 200) * t, hw = 380 * (1 - t) + 60;
        return <polygon key={i} points={pts([[540 - hw * 0.5, y], [540 + hw * 0.5, y], [540 + hw * 0.42, y + 40 * (1 - t) + 8], [540 - hw * 0.42, y + 40 * (1 - t) + 8]])} fill={i === 1 ? '#9a9c98' : '#fbfdf6'} stroke="#8a8c88" strokeWidth={2} />;
      })}
      {/* left wall: windows with blinds, plants, posters */}
      <polygon points={pts([[-300, -300], [380, 560], [380, 1000], [-300, 1720]])} fill="#a99f92" />
      {[0.08, 0.38, 0.62].map((t, i) => {
        const a = lw(t, 40, 1160), b = lw(t + 0.18, 40, 1160);
        const top = (p: [number, number], q: [number, number], k: number): [number, number] => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];
        const q: Array<[number, number]> = [top(a[0], a[1], 0.12), top(b[0], b[1], 0.12), top(b[0], b[1], 0.62), top(a[0], a[1], 0.62)];
        return <g key={i}>
          <polygon points={pts(q)} fill="#ffe9bf" stroke="#6b665c" strokeWidth={4} />
          {Array.from({ length: 12 }, (_, k) => { const u = (k + 0.5) / 12; const l: [number, number] = [q[0][0] + (q[3][0] - q[0][0]) * u, q[0][1] + (q[3][1] - q[0][1]) * u]; const r: [number, number] = [q[1][0] + (q[2][0] - q[1][0]) * u, q[1][1] + (q[2][1] - q[1][1]) * u]; return <line key={k} x1={l[0]} y1={l[1]} x2={r[0]} y2={r[1]} stroke="#c8a776" strokeWidth={4 * (1 - t * 0.7)} />; })}
        </g>;
      })}
      {/* right wall: teller counter with glass partitions receding */}
      <polygon points={pts([[1380, -300], [700, 560], [700, 1000], [1380, 1720]])} fill="#8a6a52" />
      <polygon points={pts([[1380, 760], [700, 860], [700, 1000], [1380, 1720]])} fill="#6a4532" />
      <polygon points={pts([[1380, 760], [700, 860], [700, 868], [1380, 790]])} fill="#ddd5c8" />
      <polygon points={pts([[1380, 420], [700, 700], [700, 860], [1380, 760]])} fill="#cfe3e6" opacity={0.35} />
      {[0, 0.25, 0.5, 0.72, 0.9].map((t, i) => { const x = 1380 - 680 * t; return <line key={i} x1={x} y1={420 + 280 * t} x2={x} y2={760 + 100 * t} stroke="#8f969a" strokeWidth={10 * (1 - t * 0.7)} />; })}
      {[0.12, 0.38, 0.62].map((t, i) => { const x = 1380 - 680 * t; return <g key={i}><rect x={x - 70 * (1 - t * 0.7) - 30} y={470 + 280 * t} width={60 * (1 - t * 0.6)} height={40 * (1 - t * 0.6)} fill="#2a3b4a" /><text x={x - 70 * (1 - t * 0.7)} y={500 + 280 * t} fill="#f2cf66" fontSize={28 * (1 - t * 0.6)} fontWeight={700} textAnchor="middle" fontFamily="Arial">{i + 1}</text></g>; })}
      {/* back wall + entrance doors (bright exterior) */}
      <rect x={380} y={560} width={320} height={440} fill="#b9ad9c" />
      <rect x={420} y={640} width={240} height={360} fill="#fff4d8" stroke="#8d939a" strokeWidth={8} />
      <rect x={430} y={650} width={220} height={150} fill="#cfe2ea" />
      {[460, 560, 620].map((x, i) => <ellipse key={i} cx={x} cy={700 + i * 6} rx={50} ry={34} fill="#a9c79a" />)}
      <line x1={540} y1={640} x2={540} y2={1000} stroke="#8d939a" strokeWidth={6} />
      {/* floor: polished stone in perspective + reflection of the doorway */}
      <polygon points={pts([[380, 1000], [700, 1000], [1380, 1720], [1380, 2400], [-300, 2400], [-300, 1720]])} fill="#b6ad9f" />
      {Array.from({ length: 11 }, (_, i) => { const x = 380 + i * 32; return <line key={i} x1={x} y1={1000} x2={540 + (x - 540) * 9} y2={2400} stroke="#a0978a" strokeWidth={3} />; })}
      {[1030, 1080, 1160, 1290, 1500, 1840].map((y) => <line key={y} x1={-300} y1={y} x2={1380} y2={y} stroke="#a0978a" strokeWidth={3} />)}
      <polygon points={pts([[420, 1000], [660, 1000], [760, 1300], [320, 1300]])} fill="#fff4d8" opacity={0.25} />
      {/* furniture: queue stanchions + belt, brochure rack, potted ficus, waiting chairs */}
      {[[640, 1060, 0.5], [760, 1160, 0.7]].map(([x, y, s], i) => <g key={i}><rect x={x - 6 * s} y={y - 150 * s} width={12 * s} height={150 * s} fill="#b6bcc4" /><ellipse cx={x} cy={y} rx={30 * s} ry={8 * s} fill="#6d737b" /></g>)}
      <path d="M640,996 Q700,1020 760,1056" stroke="#26375f" strokeWidth={8} fill="none" />
      <g transform="translate(250,1180) scale(0.8)">
        <rect x={-50} y={-260} width={100} height={260} fill="#5a3a28" stroke={INK7} strokeWidth={4} />
        {Array.from({ length: 4 }, (_, k) => <rect key={k} x={-40} y={-250 + k * 62} width={80} height={44} fill={['#c0272d', '#e8e2d0', '#2a5a9a', '#e8b23a'][k]} stroke={INK7} strokeWidth={2} />)}
      </g>
      <g transform="translate(80,1340)">
        <path d="M-60,0 L-48,-90 L48,-90 L60,0 Z" fill="#8a5a3c" stroke={INK7} strokeWidth={4} />
        {Array.from({ length: 16 }, (_, k) => { const a = -2.6 + (k / 15) * 2.1, L = 140 + sr(k) * 120; return <ellipse key={k} cx={Math.cos(a) * L * 0.6} cy={-120 + Math.sin(a) * L * 0.8} rx={34} ry={18} fill={k % 2 ? '#3f6a46' : '#4f7e52'} transform={`rotate(${(a * 180) / Math.PI + 90},${Math.cos(a) * L * 0.6},${-120 + Math.sin(a) * L * 0.8})`} />; })}
      </g>
      {[[960, 1230], [1080, 1330]].map(([x, y], i) => <g key={i}><rect x={x - 60} y={y - 20} width={120} height={20} rx={6} fill="#2f3b52" /><rect x={x - 54} y={y - 90} width={108} height={70} rx={10} fill="#34425f" /><line x1={x - 50} y1={y} x2={x - 56} y2={y + 70} stroke="#c9ced6" strokeWidth={6} /><line x1={x + 50} y1={y} x2={x + 56} y2={y + 70} stroke="#c9ced6" strokeWidth={6} /></g>)}
      {void f}
    </g>
  );
};
export const A01v2: React.FC = () => {
  const f = useCurrentFrame(), p = 'b01';
  const look = (start: number) => smooth(f, start, start + 16);
  const enter = smooth(f, 0, 111);
  return (
    <Shot p={p} vignette={0.16} keys={[{ f: 0, x: 540, y: 1260, zoom: 1.12, rot: 0 }, { f: 111, x: 540, y: 1150, zoom: 1.28, rot: -1.2, ease: 'linear' }]} drift={0.1}
      bg={<g><HallPerspective f={f} />
        {/* police enter, backlit, growing toward us */}
        {[0, 1].map((k) => {
          const s = 0.16 + enter * 0.07 + k * 0.01, x = 500 + k * 80 + enter * (k ? 40 : -30), y = 1000 + enter * 60 + k * 6;
          return <g key={k}>
            <polygon points={pts([[x - 30, y], [x + 30, y], [x + 90 + k * 30, y + 260], [x - 40 + k * 30, y + 260]])} fill="#1b1416" opacity={0.25} />
            <StandingPerson id={`${p}_pol${k}`} x={x} y={y} s={s} L={k ? POLICE_B : POLICE_A} O={OUT_POLICE} expr="resolve" light={L_HALL} headFlip={k === 0} sil={`${p}_silBlue`} f={f} seed={k + 3}
              st={{ walk: f * 0.12 + k, stride: 26, facing: k ? -1 : 1 }} />
          </g>;
        })}
      </g>} bgDepth={0.62}
      mg={<g>
        <Shaft id={`${p}_door`} pts="420,1000 660,1000 1100,2100 -40,2100" c="#fff0c8" o={0.32} />
        {/* the hostages frame the vertical composition and turn, one after another, toward the door */}
        <SeatedPerson id={`${p}_h`} x={150} y={1930} s={0.92} L={HUSBAND} O={OUT_HUSBAND} pose={breathePose({ ...P_HUSBAND, headTilt: 6 - look(30) * 10 }, f, 1)} expr={look(30) > 0.5 ? 'calmConcern' : 'downcast'} headFlip light={[0.3, -0.9]}
          look={[-10 * look(30), 6 - 14 * look(30)]} blink={blinkAt(f, 1)} />
        <SeatedPerson id={`${p}_m`} x={330} y={1990} s={1.0} L={MARIA} O={OUT_MARIA} pose={breathePose({ ...P_HUG, headTilt: -10 + look(40) * 14, shL: [-104, -410 + look(40) * 14], shR: [100, -410 - look(40) * 10] }, f, 2, 1.4)} expr={look(40) > 0.5 ? 'startled' : 'worried'} headFlip light={[0.3, -0.9]}
          look={[-6 - 6 * look(40), 6 - 16 * look(40)]} blink={look(40) > 0.3 && look(40) < 0.9 ? 0 : blinkAt(f, 2)} />
        <SeatedPerson id={`${p}_e`} x={890} y={1960} s={0.95} L={EMPLOYEE} O={OUT_EMPLOYEE} pose={breathePose({ ...P_EMPLOYEE, headTilt: -12 + look(52) * 16 }, f, 3)} expr={look(52) > 0.5 ? 'listen' : 'downcast'} light={[-0.3, -0.9]}
          look={[-4 - 6 * look(52), 9 - 18 * look(52)]} blink={blinkAt(f, 3)} />
        <SeatedPerson id={`${p}_c`} x={1080} y={1880} s={0.82} L={crowdLook(5).L} O={crowdLook(5).O} pose={breathePose(crowdPose(1), f, 4)} expr="listen" light={[-0.3, -0.9]} look={[-8, -6]} blink={blinkAt(f, 4)} />
        {/* backlight rim from the doorway on everyone (localized, justified) */}
        <LightPool id={`${p}_rim`} cx={540} cy={1500} rx={520} ry={520} c="#fff3d6" o={0.4} />
      </g>}
    />
  );
};

// ============================================================================ A02v2 — vault corridor with a true 3D dolly
export const A02v2: React.FC = () => {
  const f = useCurrentFrame();
  const cz = smooth(f, 0, 72) * 0.32; // camera travels into the corridor
  const V: [number, number] = [540, 880];
  const P = (x: number, y: number, z: number): [number, number] => [V[0] + (x * 1) / (z - cz), V[1] + (y * 1) / (z - cz)];
  const W = 620, Y0 = -760, Y1 = 900, Z0 = 1.25, Z1 = 4.4;
  const cols = 14, rows = 10;
  const zAt = (c: number) => Z0 + ((Z1 - Z0) * c) / cols;
  const yAt = (r: number) => Y0 + ((Y1 - 120 - Y0) * r) / rows;
  const wall = (side: number) => Array.from({ length: cols }, (_, c) => Array.from({ length: rows }, (_, r) => {
    const i = c * rows + r + (side > 0 ? 500 : 0), z0 = zAt(c), z1 = zAt(c + 1), y0 = yAt(r), y1 = yAt(r + 1);
    const q: Array<[number, number]> = [P(side * W, y0, z0), P(side * W, y0, z1), P(side * W, y1, z1), P(side * W, y1, z0)];
    if (z0 - cz < 0.75) return null; // near-plane clip: never let geometry cross the lens
    const open = sr(i) > 0.72;
    const fade = Math.min(1, 1.6 / z0);
    return <g key={`${side}-${c}-${r}`}>
      <polygon points={pts(q)} fill={open ? '#121418' : '#a7aeb6'} stroke="#4a4f56" strokeWidth={Math.max(1, 4 / z0)} opacity={fade} />
      {!open ? <circle cx={(q[0][0] + q[2][0]) / 2} cy={(q[0][1] + q[2][1]) / 2} r={Math.max(1.5, 7 / z0)} fill="#3a3e44" /> : (
        // door swung out perpendicular to the wall (hinged at its near edge)
        <polygon points={pts([P(side * W, y0 + 6, z0), P(side * (W - 55), y0 + 6, z0 + 0.06), P(side * (W - 55), y1 - 6, z0 + 0.06), P(side * W, y1 - 6, z0)])} fill="#7d848c" stroke="#3a3f46" strokeWidth={Math.max(1, 3 / z0)} opacity={0.9 * fade} />
      )}
    </g>;
  }));
  // floor & ceiling
  const floor = [P(-W, Y1, Z0 - 0.4), P(W, Y1, Z0 - 0.4), P(W, Y1, Z1), P(-W, Y1, Z1)];
  const ceil = [P(-W, Y0 - 120, Z0 - 0.4), P(W, Y0 - 120, Z0 - 0.4), P(W, Y0 - 120, Z1), P(-W, Y0 - 120, Z1)];
  const end = [P(-W, Y0 - 120, Z1), P(W, Y0 - 120, Z1), P(W, Y1, Z1), P(-W, Y1, Z1)];
  const door = P(0, 200, Z1 - 0.01);
  const items: Array<[number, number, string]> = [[-200, 1.6, 'paper'], [140, 2.1, 'tray'], [-60, 2.9, 'paper'], [260, 1.35, 'paper'], [30, 3.4, 'tray']];
  return (
    <Shot p="b02" vignette={0.2} drift={0} keys={[{ f: 0, x: 540, y: 960, zoom: 1 }]}
      mg={<g>
        <rect x={-400} y={-400} width={1900} height={2800} fill="#1c1f25" />
        <polygon points={pts(ceil)} fill="#2e3238" />
        <polygon points={pts(floor)} fill="#5a5d63" />
        {Array.from({ length: 9 }, (_, k) => { const x = -W + (k * 2 * W) / 8; const a = P(x, Y1, Z0 - 0.4), b = P(x, Y1, Z1); return <line key={k} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#4a4d53" strokeWidth={3} />; })}
        {[1.2, 1.6, 2.2, 3.0].map((z) => { const a = P(-W, Y1, z), b = P(W, Y1, z); return <line key={z} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#4a4d53" strokeWidth={3} />; })}
        <polygon points={pts(end)} fill="#3a3e46" />
        {/* the round vault door, open, at the far end */}
        <ellipse cx={door[0] - 120 / (Z1 - cz)} cy={door[1]} rx={330 / (Z1 - cz)} ry={480 / (Z1 - cz)} fill="#5d636b" stroke={INK7} strokeWidth={4} />
        <ellipse cx={door[0] + 40 / (Z1 - cz)} cy={door[1]} rx={250 / (Z1 - cz)} ry={400 / (Z1 - cz)} fill="#07080a" />
        {wall(-1)}{wall(1)}
        {items.map(([x, z, k], i) => {
          const c = P(x, Y1 - 4, z), s = 1 / (z - cz);
          return k === 'paper'
            ? <polygon key={i} points={pts([[c[0] - 60 * s, c[1]], [c[0] + 50 * s, c[1] - 8 * s], [c[0] + 70 * s, c[1] + 16 * s], [c[0] - 40 * s, c[1] + 22 * s]])} fill="#e8e2d2" />
            : <g key={i}><polygon points={pts([[c[0] - 110 * s, c[1] - 30 * s], [c[0] + 110 * s, c[1] - 30 * s], [c[0] + 120 * s, c[1] + 10 * s], [c[0] - 120 * s, c[1] + 10 * s]])} fill="#8f969e" stroke="#3a3e44" strokeWidth={3 * s} /><polygon points={pts([[c[0] - 96 * s, c[1] - 24 * s], [c[0] + 96 * s, c[1] - 24 * s], [c[0] + 100 * s, c[1] + 2 * s], [c[0] - 100 * s, c[1] + 2 * s]])} fill="#1a1c20" /></g>;
        })}
        {/* single overhead fluorescent tube = the one justified light cone */}
        {(() => { const a = P(-30, Y0 - 110, 1.6), b = P(30, Y0 - 110, 2.6); return <g><polygon points={pts([a, [b[0], a[1]], b, [a[0], b[1]]])} fill="#eaf6ff" /><Shaft id="b02_tube" pts={`${a[0]},${a[1]} ${b[0]},${a[1]} ${P(300, Y1, 2.6)[0]},${P(300, Y1, 2.6)[1]} ${P(-300, Y1, 1.6)[0]},${P(-300, Y1, 1.6)[1]}`} c="#dff0ff" o={0.22} /></g>; })()}
      </g>}
    />
  );
};

// ============================================================================ A15v2 — her eye, then the frosted door (rack focus)
export const A15v2: React.FC = () => {
  const f = useCurrentFrame(), p = 'b15';
  const pull = smooth(f, 70, 105); // focus moves from her eye to the door
  const shadowX = (k: number) => 470 + Math.sin(f * 0.04 + k * 2) * 120 + k * 60;
  return (
    <AbsoluteFill>
      <Shot p={p} vignette={0.22} drift={0.15} keys={[{ f: 0, x: 520, y: 980, zoom: 1.0 }, { f: 154, x: 560, y: 930, zoom: 1.14, ease: 'linear' }]}
        mg={<g>
          <filter id={`${p}_door`} x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation={(1 - pull) * 9 + 0.01} /></filter>
          <filter id={`${p}_eye`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={pull * 12 + 0.01} /></filter>
          <g filter={`url(#${p}_door)`}>
            {/* corridor wall: wainscot, rail, framed notices, light switch */}
            <rect x={-500} y={-400} width={2100} height={1500} fill="#7d7890" />
            <rect x={-500} y={760} width={2100} height={340} fill="#5f5a6e" />
            <rect x={-500} y={748} width={2100} height={16} fill="#8a6a52" />
            {[[-160, 380], [980, 420]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={180} height={230} fill="#efe9dc" stroke="#3a2a20" strokeWidth={8} />{[0, 1, 2, 3, 4].map((k) => <line key={k} x1={x + 20} y1={y + 40 + k * 34} x2={x + 160} y2={y + 40 + k * 34} stroke="#b9b0a0" strokeWidth={5} />)}</g>)}
            {/* door with frosted glass; silhouettes move behind it */}
            <rect x={330} y={300} width={420} height={800} fill="#6a4430" stroke={INK7} strokeWidth={10} />
            <rect x={380} y={350} width={320} height={380} fill="#e9e2cf" />
            {[0, 1].map((k) => <ellipse key={k} cx={shadowX(k)} cy={520} rx={60} ry={150} fill="#3a3040" opacity={0.45} filter={`url(#${p}_soft)`} />)}
            <rect x={380} y={350} width={320} height={380} fill="#ffffff" opacity={0.18} />
            <rect x={390} y={790} width={300} height={260} rx={6} fill="none" stroke="#4a2e1e" strokeWidth={6} />
            <circle cx={700} cy={800} r={14} fill="#c9a24a" stroke={INK7} strokeWidth={4} />
            <rect x={340} y={1094} width={400} height={8} fill="#ffe6b0" />
            {/* water cooler (right) and filing cabinet with a plant (left) */}
            <g transform="translate(960,1100)"><rect x={-60} y={-260} width={120} height={260} fill="#d9dde0" stroke={INK7} strokeWidth={5} /><rect x={-48} y={-420} width={96} height={150} rx={30} fill="#9fd0ea" opacity={0.85} stroke={INK7} strokeWidth={4} /><rect x={-14} y={-200} width={28} height={16} fill="#3b82f6" /></g>
            <g transform="translate(60,1100)"><rect x={-120} y={-330} width={240} height={330} fill="#6a747e" stroke={INK7} strokeWidth={5} />{[0, 1, 2].map((k) => <rect key={k} x={-100} y={-310 + k * 104} width={200} height={90} fill="#7a848e" stroke="#4a525a" strokeWidth={3} />)}
              {Array.from({ length: 9 }, (_, k) => <ellipse key={k} cx={-40 + k * 10} cy={-380 - (k % 3) * 30} rx={30} ry={14} fill={k % 2 ? '#3f6a46' : '#507e52'} transform={`rotate(${(k - 4) * 18},${-40 + k * 10},${-380})`} />)}<rect x={-50} y={-350} width={70} height={24} fill="#8a5a3c" /></g>
            {/* floor: patterned carpet runner in perspective, spill of light from under the door */}
            <rect x={-500} y={1100} width={2100} height={1300} fill="#4d4858" />
            <polygon points="380,1102 700,1102 1100,2300 -20,2300" fill="#7a3a3a" />
            {Array.from({ length: 9 }, (_, k) => { const y = 1110 + Math.pow(k, 1.7) * 26; const w = 160 + (y - 1102) * 0.47; return <line key={k} x1={540 - w} y1={y} x2={540 + w} y2={y} stroke="#9a5a4a" strokeWidth={4 + k} />; })}
            <polygon points="340,1102 740,1102 900,1500 180,1500" fill="#ffd89a" opacity={0.25} />
            {[0, 1].map((k) => { const x = shadowX(k) - 30; return <polygon key={k} points={`${x},1102 ${x + 60},1102 ${x + 100},1500 ${x - 20},1500`} fill="#1a1418" opacity={0.35} />; })}
          </g>
          {/* her face at floor level, huge and near: eye darts toward the door, then focus leaves her */}
          <g filter={`url(#${p}_eye)`} transform={`translate(${170 - pull * 30},1560) scale(2.7) rotate(-8)`}>
            <Head7 id={`${p}_m`} L={MARIA} expr="listen" lit="near" flip look={[-11 + Math.sin(f * 0.08) * 3, -6]} blink={blinkAt(f, 6)} />
          </g>
        </g>}
      />
    </AbsoluteFill>
  );
};

// ============================================================================ A25v2 / A29v2 — top-down evidence desk with gloved hands
const Chain: React.FC<{ x: number; y: number; r: number; seed: number }> = ({ x, y, r, seed }) => {
  const d = Array.from({ length: 30 }, (_, k) => { const a = (k / 29) * Math.PI * 1.7 + seed; const rr = r * (0.8 + 0.3 * Math.sin(k * 0.9 + seed)); return `${k ? 'L' : 'M'}${(x + Math.cos(a) * rr).toFixed(1)},${(y + Math.sin(a) * rr * 0.7).toFixed(1)}`; }).join(' ');
  return <g><path d={d} fill="none" stroke="#8a6a1a" strokeWidth={7} /><path d={d} fill="none" stroke="#e8c25a" strokeWidth={4} strokeDasharray="5 3" /></g>;
};
const Medal: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-30,-90 L-10,-30 L10,-30 L30,-90 Z" fill="#2a5a9a" stroke={INK7} strokeWidth={3} /><path d="M-6,-90 L-6,-30 M6,-90 L6,-30" stroke="#f2f2f2" strokeWidth={5} />
    <circle r={38} fill="#e2b04a" stroke="#7a5a1a" strokeWidth={5} /><circle r={28} fill="none" stroke="#c4922e" strokeWidth={3} />
    <path d="M-12,-4 L12,-4 M0,-18 L0,12" stroke="#7a5a1a" strokeWidth={5} /><circle cx={-14} cy={-14} r={6} fill="#fff6d0" opacity={0.8} />
  </g>
);
const Tag: React.FC<{ x: number; y: number; r: number; n: string }> = ({ x, y, r, n }) => (
  <g transform={`translate(${x},${y}) rotate(${r})`}>
    <path d="M0,0 L60,0 L60,36 L0,36 L-12,18 Z" fill="#f4ecc8" stroke={INK7} strokeWidth={2.5} /><circle cx={-2} cy={18} r={4} fill="#ccc" />
    <text x={28} y={24} textAnchor="middle" fontFamily="Arial" fontWeight={900} fontSize={15} fill="#7a2a2a">{n}</text>
  </g>
);
const TopDesk: React.FC<{ f: number; mode: 'evidence' | 'plan' }> = ({ f, mode }) => {
  const place = smooth(f, 18, 58), retreat = smooth(f, 62, 90);
  const photos = smooth(f, 168, 215);
  return (
    <g>
      {/* walnut desk top with organic grain */}
      <rect x={-500} y={-300} width={2100} height={2600} fill="#5a3826" />
      {Array.from({ length: 34 }, (_, k) => { const y = -260 + k * 76; return <path key={k} d={`M-500,${y} C0,${y + Math.sin(k) * 30} 500,${y - Math.sin(k * 1.3) * 34} 1600,${y + 10}`} stroke={k % 3 ? '#4a2e1e' : '#6a4430'} strokeWidth={k % 4 ? 3 : 6} fill="none" opacity={0.7} />; })}
      {/* green felt mat with photo scale grid */}
      <rect x={70} y={420} width={940} height={1120} rx={14} fill="#2f5a46" stroke="#1f3a2e" strokeWidth={8} />
      {Array.from({ length: 19 }, (_, k) => <line key={`v${k}`} x1={90 + k * 50} y1={440} x2={90 + k * 50} y2={1520} stroke="#3f6e58" strokeWidth={k % 5 ? 1.5 : 3} />)}
      {Array.from({ length: 22 }, (_, k) => <line key={`h${k}`} x1={90} y1={440 + k * 50} x2={990} y2={440 + k * 50} stroke="#3f6e58" strokeWidth={k % 5 ? 1.5 : 3} />)}
      {/* L-shaped photo scale */}
      <path d="M110,1490 L110,1360 L130,1360 L130,1470 L260,1470 L260,1490 Z" fill="#f2f2ea" stroke={INK7} strokeWidth={3} />
      {Array.from({ length: 6 }, (_, k) => <rect key={k} x={140 + k * 20} y={1470} width={10} height={20} fill={k % 2 ? '#222' : '#f2f2ea'} />)}
      {/* notebook, pen, coffee ring, evidence bags at the edges */}
      <g transform="translate(-180,700) rotate(8)"><rect x={-150} y={-200} width={300} height={400} fill="#f4f1e8" stroke={INK7} strokeWidth={4} />{Array.from({ length: 11 }, (_, k) => <path key={k} d={`M-120,${-160 + k * 32} q60,${-6 + (k % 3) * 4} ${120 + (k * 37) % 100},0`} stroke="#2a3a6a" strokeWidth={3} fill="none" />)}</g>
      <g transform="translate(-60,1100) rotate(-30)"><rect x={-110} y={-8} width={220} height={16} rx={8} fill="#1d3a7a" /><path d="M110,-8 L140,0 L110,8 Z" fill="#c9c9c9" /></g>
      <circle cx={1220} cy={420} r={80} fill="none" stroke="#3a2416" strokeWidth={10} opacity={0.5} />
      <g transform="translate(1250,1200) rotate(6)"><rect x={-130} y={-170} width={260} height={340} rx={8} fill="#e8f0f4" opacity={0.4} stroke="#9fb0bc" strokeWidth={4} /><rect x={-130} y={-170} width={260} height={22} fill="#c0272d" opacity={0.8} /><Chain x={0} y={10} r={70} seed={2} /></g>
      {mode === 'evidence' ? <g>
        <Chain x={300} y={640} r={110} seed={0.4} /><Tag x={420} y={700} r={14} n="EV-01" />
        <g transform="translate(720,600)"><ellipse rx={36} ry={30} fill="none" stroke="#d9b24a" strokeWidth={10} /><circle cx={0} cy={-30} r={12} fill="#9fd0ff" stroke="#7a5a1a" strokeWidth={3} /></g><Tag x={780} y={640} r={-10} n="EV-02" />
        <g transform="translate(330,1030)"><circle r={48} fill="#f2ede2" stroke="#b8933a" strokeWidth={8} /><path d="M0,0 L0,-30 M0,0 L20,10" stroke="#333" strokeWidth={5} /><rect x={-20} y={-120} width={40} height={72} fill="#5a4030" /><rect x={-20} y={48} width={40} height={72} fill="#5a4030" /></g><Tag x={400} y={1080} r={20} n="EV-03" />
        {[[760, 1000], [830, 1040]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={12} fill="#e2b04a" stroke="#7a5a1a" strokeWidth={3} /><path d={`M${x},${y - 12} L${x},${y - 34}`} stroke="#d9a83a" strokeWidth={3} /></g>)}<Tag x={850} y={1080} r={-16} n="EV-04" />
        {/* the medal is placed by a gloved hand */}
        <Medal x={560 + (1 - place) * 260} y={860 - (1 - place) * 300} s={1.25} />
        <Tag x={620} y={900} r={8} n="EV-05" />
        <g transform={`translate(${620 + (1 - place) * 260 + retreat * 420},${880 - (1 - place) * 300 - retreat * 300})`} opacity={retreat < 0.98 ? 1 : 0}>
          <path d="M60,-40 L340,-340 L420,-260 L140,40 Z" fill="#7aa6d6" stroke={INK7} strokeWidth={5} />
          <RestHand x={30} y={-10} rot={135} s={1.9} c="#9cc4ea" sh="#6f97c4" lt="#c9e0f6" />
        </g>
        {/* printed photographs slide toward the owners */}
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${1300 - photos * (560 + i * 160)},${1300 + i * 40}) rotate(${-8 + i * 7})`} opacity={photos > 0.02 ? 1 : 0}>
          <rect x={-90} y={-64} width={180} height={128} fill="#fbfaf6" stroke={INK7} strokeWidth={3} /><rect x={-78} y={-52} width={156} height={96} fill="#232833" /><Medal x={0} y={4} s={0.5} />
        </g>)}
      </g> : <g>
        {/* the branch floor plan rebuilt from testimony sheets */}
        {Array.from({ length: 6 }, (_, i) => {
          const t = smooth(f, 4 + i * 16, 22 + i * 16), tx = 180 + (i % 2) * 360, ty = 520 + Math.floor(i / 2) * 300;
          const sx = tx + (sr(i) - 0.5) * 900 * (1 - t), sy = ty - 500 * (1 - t), rot = (sr(i + 2) - 0.5) * 70 * (1 - t);
          return <g key={i} transform={`translate(${sx},${sy}) rotate(${rot})`}>
            <rect x={0} y={0} width={356} height={296} fill="#e9eef2" stroke="#2a5a9a" strokeWidth={4} />
            {i === 0 ? <path d="M30,40 L330,40 L330,260 L30,260 Z M30,150 L200,150 M200,40 L200,260" stroke="#2a5a9a" strokeWidth={6} fill="none" /> : null}
            {i === 1 ? <g><path d="M20,60 L340,60 M20,140 L340,140" stroke="#2a5a9a" strokeWidth={6} />{[60, 140, 220, 300].map((x) => <rect key={x} x={x - 20} y={70} width={40} height={60} fill="none" stroke="#2a5a9a" strokeWidth={4} />)}</g> : null}
            {i === 2 ? <g>{Array.from({ length: 5 }, (_, r) => Array.from({ length: 7 }, (_, c) => <rect key={`${r}${c}`} x={30 + c * 44} y={30 + r * 48} width={38} height={40} fill="none" stroke="#2a5a9a" strokeWidth={3} />))}</g> : null}
            {i === 3 ? <path d="M40,260 L40,40 L320,40 M180,40 L180,160 L320,160" stroke="#2a5a9a" strokeWidth={6} fill="none" /> : null}
            {i === 4 ? <g><circle cx={178} cy={150} r={90} fill="none" stroke="#2a5a9a" strokeWidth={6} /><path d="M20,150 L88,150 M268,150 L340,150" stroke="#2a5a9a" strokeWidth={6} /></g> : null}
            {i === 5 ? <path d="M30,250 C120,200 240,220 330,150" stroke="#c0272d" strokeWidth={6} strokeDasharray="14 10" fill="none" /> : null}
            <text x={20} y={286} fontFamily="Arial" fontSize={18} fontWeight={700} fill="#2a5a9a">{['HALL', 'CAJAS', 'BÓVEDA', 'OFICINAS', 'PUERTA', 'TESTIMONIOS'][i]}</text>
          </g>;
        })}
        <g transform={`translate(${720 + (1 - smooth(f, 84, 110)) * 300},${1100 - (1 - smooth(f, 84, 110)) * 200})`}>
          <path d="M60,-40 L340,-340 L420,-260 L140,40 Z" fill="#7a6a5a" stroke={INK7} strokeWidth={5} />
          <RestHand x={30} y={-10} rot={135} s={1.9} c="#d9a181" sh="#a8695d" lt="#f6cfb0" />
        </g>
      </g>}
      {/* desk-lamp pool (the one warm, justified light) */}
      <LightPool id={`td_${mode}`} cx={560} cy={860} rx={700} ry={620} c="#ffd88f" o={0.7} />
    </g>
  );
};
export const A25v2: React.FC = () => {
  const f = useCurrentFrame();
  const flash = [107, 126].reduce((m, t) => Math.max(m, f >= t && f < t + 6 ? 1 - (f - t) / 6 : 0), 0);
  return (
    <Shot p="b25" vignette={0.18} drift={0.1} keys={[{ f: 0, x: 560, y: 900, zoom: 1.25, rot: -5 }, { f: 100, x: 540, y: 960, zoom: 1.12, rot: 0, ease: 'outCubic' }, { f: 240, x: 600, y: 1080, zoom: 1.2, rot: 3, ease: 'linear' }]}
      mg={<TopDesk f={f} mode="evidence" />}
      overlay={<AbsoluteFill style={{ backgroundColor: '#fffdf4', opacity: flash * 0.85 }} />}
    />
  );
};
export const A29v2: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Shot p="b29" vignette={0.18} drift={0.1} keys={[{ f: 0, x: 540, y: 980, zoom: 1.3, rot: 4 }, { f: 129, x: 540, y: 930, zoom: 1.08, rot: -1, ease: 'outCubic' }]}
      mg={<TopDesk f={f} mode="plan" />}
    />
  );
};
void ramp; void L_DESK;
