// SHADO CLIPS V9 — microscopic world: stylized scientific illustration of SARS-CoV-2 (the VIRUS, not the disease COVID-19).
// Virion = lipid envelope sphere + spike (S) glycoprotein trimers on stalks + membrane (M) and envelope (E) proteins; the
// spikes are placed on a Fibonacci sphere and rotated in 3D, so the particle turns believably. Painterly, not photographic.
import React from 'react';
import { INK7 } from '../v7/GeometryV7';
import { registerStatic, Static } from './StaticV9';

const rr = (n: number) => { const x = Math.sin(n * 91.7 + 7.3) * 43758.5453; return x - Math.floor(x); };
type V3 = [number, number, number];
const fib = (n: number): V3[] => Array.from({ length: n }, (_, i) => {
  const y = 1 - (i / (n - 1)) * 2, r = Math.sqrt(1 - y * y), a = i * 2.399963;
  return [Math.cos(a) * r, y, Math.sin(a) * r];
});
const SPIKES = fib(64), DOTS = fib(260);
const rot = (v: V3, ay: number, ax: number): V3 => {
  const [x, y, z] = v; const c = Math.cos(ay), s = Math.sin(ay);
  const x1 = c * x + s * z, z1 = -s * x + c * z; const c2 = Math.cos(ax), s2 = Math.sin(ax);
  return [x1, c2 * y - s2 * z1, s2 * y + c2 * z1];
};
export const VPAL = { env: '#c9b8a0', envLight: '#f4e6cc', envDark: '#6e5a4c', spike: '#e0533f', spikeLight: '#ff9a7a', spikeDark: '#8a2a22', m: '#e89a3a', e: '#f2d25a', rim: '#8fe0ff' };

/** One virion. r = radius (px); ay/ax rotation (rad); detail: 1 = hero, 0 = background. */
export const Virion: React.FC<{ id: string; x: number; y: number; r: number; ay: number; ax?: number; detail?: number; pal?: typeof VPAL }> = ({ id, x, y, r, ay, ax = 0.35, detail = 1, pal = VPAL }) => {
  const sp = SPIKES.map((v) => rot(v, ay, ax)).map((v, i) => ({ v, i })).sort((a, b) => a.v[2] - b.v[2]);
  const spikeG = (v: V3, i: number) => {
    const L = r * 0.24, base: [number, number] = [v[0] * r * 0.96, -v[1] * r * 0.96], tip: [number, number] = [v[0] * (r + L), -v[1] * (r + L)];
    const side = Math.hypot(v[0], v[1]);        // 0 = facing camera, 1 = on the limb
    const ang = (Math.atan2(tip[1] - base[1], tip[0] - base[0]) * 180) / Math.PI;
    const k = 0.75 + v[2] * 0.25, w = r * 0.05, crown = r * 0.17 * (0.75 + side * 0.25);
    const lit = v[0] < 0.2 && v[1] > -0.2;
    return (
      <g key={i} opacity={v[2] < -0.15 ? 0 : 1}>
        {side > 0.35 ? <line x1={base[0]} y1={base[1]} x2={base[0] + (tip[0] - base[0]) * 0.72} y2={base[1] + (tip[1] - base[1]) * 0.72} stroke={pal.spikeDark} strokeWidth={w * 1.1} strokeLinecap="round" /> : null}
        <g transform={`translate(${base[0] + (tip[0] - base[0]) * (0.3 + side * 0.62)},${base[1] + (tip[1] - base[1]) * (0.3 + side * 0.62)}) rotate(${ang + 90}) scale(${k})`}>
          {/* trimer crown: three lobes */}
          {[-1, 0, 1].map((q) => <ellipse key={q} cx={q * crown * 0.42} cy={-Math.abs(q) * crown * 0.1} rx={crown * 0.5} ry={crown * (0.62 + (1 - side) * 0.2)} fill={q === (lit ? -1 : 1) ? pal.spikeLight : pal.spike} stroke={INK7} strokeWidth={detail ? 2.4 : 0} />)}
          <ellipse cx={0} cy={crown * 0.1} rx={crown * 0.6} ry={crown * 0.25} fill={pal.spikeDark} opacity={0.45} />
        </g>
      </g>
    );
  };
  return (
    <g transform={`translate(${x},${y})`}>
      <radialGradient id={`${id}_env`} cx="0.36" cy="0.32" r="0.72"><stop offset="0" stopColor={pal.envLight} /><stop offset="0.55" stopColor={pal.env} /><stop offset="1" stopColor={pal.envDark} /></radialGradient>
      <clipPath id={`${id}_c`}><circle r={r} /></clipPath>
      {sp.filter((s) => s.v[2] < 0.2).map((s) => spikeG(s.v, s.i))}
      <circle r={r} fill={`url(#${id}_env)`} />
      <g clipPath={`url(#${id}_c)`}>
        {detail ? DOTS.map((d, i) => { const v = rot(d, ay * 1.0, ax); if (v[2] < 0) return null; const sx = v[0] * r, sy = -v[1] * r, k = 0.35 + v[2] * 0.65;
          return <ellipse key={i} cx={sx} cy={sy} rx={r * 0.03 * k + 1} ry={r * 0.03 * (0.4 + v[2] * 0.6) + 0.8} fill={i % 9 === 0 ? pal.e : pal.m} opacity={0.35 + v[2] * 0.5} />; }) : null}
        <circle cx={r * 0.32} cy={r * 0.34} r={r * 1.05} fill="none" stroke={pal.envDark} strokeWidth={r * 0.5} opacity={0.35} />
        <circle cx={-r * 0.3} cy={-r * 0.32} r={r * 0.32} fill="#ffffff" opacity={0.16} />
      </g>
      <circle r={r} fill="none" stroke={pal.rim} strokeWidth={r * 0.035} opacity={0.55} strokeDasharray={`${r * 2.2} ${r * 10}`} transform="rotate(20)" />
      <circle r={r} fill="none" stroke={INK7} strokeWidth={detail ? 4 : 2} />
      {sp.filter((s) => s.v[2] >= 0.2).map((s) => spikeG(s.v, s.i))}
    </g>
  );
};

/** Static deep background of the micro world (baked): airway-mucus tones, out-of-focus cells and distant virions. */
const MicroBG: React.FC = () => (
  <g>
    <defs>
      <radialGradient id="mbg" cx="0.5" cy="0.45" r="0.8"><stop offset="0" stopColor="#1f5a66" /><stop offset="0.6" stopColor="#0f3440" /><stop offset="1" stopColor="#071a22" /></radialGradient>
      <filter id="mbl12" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="12" /></filter>
      <filter id="mbl26" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="26" /></filter>
      <filter id="mtex" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.004 0.009" numOctaves="4" seed="4" /><feColorMatrix type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.85  0 0 0 0 0.9  0.6 0 0 0 -0.2" /></filter>
    </defs>
    <rect x={-500} y={-500} width={2100} height={2900} fill="url(#mbg)" />
    <rect x={-500} y={-500} width={2100} height={2900} filter="url(#mtex)" opacity={0.25} style={{ mixBlendMode: 'screen' }} />
    {/* epithelial cells far away (soft membranes) */}
    {Array.from({ length: 9 }, (_, i) => <g key={i} filter="url(#mbl26)" opacity={0.55}><ellipse cx={-300 + rr(i) * 1700} cy={-200 + rr(i + 3) * 2400} rx={260 + rr(i + 5) * 200} ry={200 + rr(i + 7) * 160} fill="#2c7a80" /><ellipse cx={-300 + rr(i) * 1700 + 40} cy={-200 + rr(i + 3) * 2400 - 30} rx={90} ry={70} fill="#5fb0a8" opacity={0.6} /></g>)}
    {/* mucus strands */}
    {Array.from({ length: 6 }, (_, i) => <path key={`m${i}`} d={`M-500,${200 + i * 380} C0,${100 + i * 380 + rr(i) * 200} 600,${300 + i * 380 - rr(i + 1) * 200} 1600,${160 + i * 380}`} stroke="#8fd6d0" strokeWidth={30 + rr(i) * 40} fill="none" opacity={0.08} filter="url(#mbl12)" />)}
    {/* distant virions, defocused */}
    {Array.from({ length: 14 }, (_, i) => <g key={`v${i}`} filter={`url(#${i % 2 ? 'mbl12' : 'mbl26'})`} opacity={0.6}><Virion id={`bgv${i}`} x={-300 + rr(i * 3) * 1700} y={-300 + rr(i * 5) * 2500} r={40 + rr(i) * 60} ay={i} detail={0} /></g>)}
  </g>
);
export const MICRO_BG = registerStatic('ep08_microbg_v1', { b: [-500, -500, 2100, 2900], C: MicroBG });

/** Micro scene: baked background + mid virions drifting + hero virion rotating + floating particles. */
export const MicroScene: React.FC<{ f: number; hero?: [number, number, number]; drift?: number; children?: React.ReactNode }> = ({ f, hero = [540, 940, 300], drift = 1, children }) => (
  <g>
    <Static k={MICRO_BG} />
    {[[180, 420, 90, 1], [900, 1500, 120, 2], [860, 360, 70, 3], [150, 1560, 80, 4]].map(([x, y, r, k]) => (
      <g key={k} opacity={0.9}><Virion id={`mv${k}`} x={x + Math.sin(f * 0.01 * drift + k) * 30} y={y + Math.cos(f * 0.012 * drift + k) * 24} r={r} ay={f * 0.01 + k} ax={0.3 + k * 0.2} detail={0} /></g>
    ))}
    <Virion id="hero" x={hero[0]} y={hero[1] + Math.sin(f * 0.03) * 10} r={hero[2]} ay={f * 0.012 + 0.4} ax={0.32 + Math.sin(f * 0.01) * 0.08} />
    {Array.from({ length: 40 }, (_, i) => { const x = ((rr(i) * 1400 + f * (0.4 + rr(i + 1)) * drift) % 1400) - 160, y = ((rr(i + 2) * 2200 - f * 0.3 * drift) % 2200 + 2200) % 2200 - 140;
      return <circle key={i} cx={x} cy={y} r={2 + rr(i + 4) * 5} fill="#bff3ff" opacity={0.15 + rr(i + 5) * 0.35} />; })}
    {children}
  </g>
);

// ---------------------------------------------------------------- immune response & mRNA concept (stylized, conceptual — no procedure)
/** Antibody (Y-shaped immunoglobulin). */
export const Antibody: React.FC<{ x: number; y: number; s?: number; rot?: number; c?: string }> = ({ x, y, s = 1, rot = 0, c = '#f2d25a' }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    {[[-1, -1], [1, -1]].map(([sx], i) => <g key={i}><path d={`M0,0 L${sx * 34},-44 L${sx * 52},-84`} stroke={INK7} strokeWidth={22} strokeLinecap="round" fill="none" /><path d={`M0,0 L${sx * 34},-44 L${sx * 52},-84`} stroke={c} strokeWidth={14} strokeLinecap="round" fill="none" /></g>)}
    <path d="M0,0 L0,60" stroke={INK7} strokeWidth={22} strokeLinecap="round" /><path d="M0,0 L0,60" stroke={c} strokeWidth={14} strokeLinecap="round" />
    <path d="M-30,-40 L-44,-70" stroke="#fff6c8" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
  </g>
);
/** mRNA strand (ribbon with base ticks), drawn along a wave; t = 0..1 reveal. */
export const MRNA: React.FC<{ x: number; y: number; len: number; t?: number; f: number; c?: string }> = ({ x, y, len, t = 1, f, c = '#7ae0c8' }) => {
  const n = Math.max(2, Math.round(40 * t)), P = Array.from({ length: n }, (_, i) => [x + (i / 39) * len, y + Math.sin(i * 0.5 + f * 0.08) * 26] as [number, number]);
  const d = P.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  return <g><path d={d} stroke={INK7} strokeWidth={14} fill="none" strokeLinecap="round" /><path d={d} stroke={c} strokeWidth={8} fill="none" strokeLinecap="round" />
    {P.filter((_, i) => i % 2 === 0).map((p, i) => <line key={i} x1={p[0]} y1={p[1]} x2={p[0]} y2={p[1] - 22} stroke={['#f2d25a', '#e0533f', '#8fe0ff', '#c8a0f0'][i % 4]} strokeWidth={6} strokeLinecap="round" />)}</g>;
};
/** Cell interior wall (membrane curve) used for the mRNA concept: cell → produces spike protein copies → displays them. */
export const CellMembrane: React.FC<{ f: number; y?: number }> = ({ f, y = 1300 }) => (
  <g>
    <path d={`M-500,${y} C0,${y - 60 + Math.sin(f * 0.03) * 10} 600,${y + 40} 1600,${y - 30} L1600,2600 L-500,2600 Z`} fill="#3a8a8a" opacity={0.55} />
    <path d={`M-500,${y} C0,${y - 60 + Math.sin(f * 0.03) * 10} 600,${y + 40} 1600,${y - 30}`} stroke="#9ff0e0" strokeWidth={22} fill="none" opacity={0.8} />
    <path d={`M-500,${y + 26} C0,${y - 34 + Math.sin(f * 0.03) * 10} 600,${y + 66} 1600,${y - 4}`} stroke="#5ac0b0" strokeWidth={10} fill="none" opacity={0.7} />
    {Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx={-400 + i * 150 + Math.sin(f * 0.02 + i) * 8} cy={y + 260 + (i % 3) * 140} rx={50} ry={30} fill="#2a6a6a" opacity={0.5} />)}
  </g>
);
/** Spike protein alone (free-floating, made by the cell from the mRNA instructions). */
export const SpikeProtein: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><line x1={0} y1={0} x2={0} y2={-40} stroke={VPAL.spikeDark} strokeWidth={8} strokeLinecap="round" />
    {[-1, 0, 1].map((q) => <ellipse key={q} cx={q * 14} cy={-56 - Math.abs(q) * 4} rx={16} ry={22} fill={q < 0 ? VPAL.spikeLight : VPAL.spike} stroke={INK7} strokeWidth={2.5} />)}</g>
);
export const VARIANT_PAL = {
  delta: { ...VPAL, spike: '#e08a2f', spikeLight: '#ffc07a', spikeDark: '#8a4a12' },
  omicron: { ...VPAL, spike: '#9a4ad8', spikeLight: '#d0a0ff', spikeDark: '#4a1a7a' },
};
