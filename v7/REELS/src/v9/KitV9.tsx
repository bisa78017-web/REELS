// SHADO CLIPS V9 kit — acting library (varied idles, talk beats, reactions), regional/epoch cast generator,
// furniture & architecture primitives for rich baked sets, and texture defs. All primitives are pure SVG (no live filters).
import React from 'react';
import { INK7 } from '../v7/GeometryV7';
import { HandPose, Look7, Outfit7 } from '../v7/RigV7';
import { Stand7 } from '../v7/RigV7Motion';

export const rr = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export type P = [number, number];
export const pts = (q: P[]) => q.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const sm = (f: number, a: number, b: number) => { const t = Math.max(0, Math.min(1, (f - a) / Math.max(1, b - a))); return t * t * (3 - 2 * t); };

// ------------------------------------------------------------------------------------------- ACTING (V9)
/** Idle repertoire: each seed gets a different resting attitude + slow weight transfer, breathing chest, head drift. */
export type IdleKind = 'hang' | 'clasp' | 'hip' | 'cross' | 'pocket' | 'chin' | 'phone' | 'bag';
const IDLES: IdleKind[] = ['hang', 'clasp', 'hip', 'cross', 'pocket', 'hang', 'phone', 'bag'];
export const idle = (f: number, seed: number, kind?: IdleKind): Stand7 => {
  const k = kind ?? IDLES[seed % IDLES.length];
  const ws = Math.sin(f * 0.018 + seed * 1.7);                   // slow weight transfer
  const base: Stand7 = { hipShift: ws * 14, weight: ws > 0.2 ? 1 : ws < -0.2 ? -1 : 0, chest: Math.sin(f * 0.025 + seed) * 2, headTilt: Math.sin(f * 0.021 + seed * 2.3) * 5 };
  switch (k) {
    case 'clasp': return { ...base, handL: [-26, -440], handR: [26, -446], gestL: 'relax', gestR: 'fist' };
    case 'hip': return { ...base, handR: [176, -440], gestR: 'fist', chest: base.chest! + 2 };
    case 'cross': return { ...base, handL: [70, -590], handR: [-70, -600], gestL: 'fist', gestR: 'fist', chest: base.chest! - 2 };
    case 'pocket': return { ...base, handL: [-110, -400], handR: [112, -400], gestL: 'fist', gestR: 'fist' };
    case 'chin': return { ...base, handR: [20, -900], gestR: 'fist', handL: [60, -600], gestL: 'relax', headTilt: 8 };
    case 'phone': return { ...base, handR: [40, -660], handL: [-30, -640], gestL: 'hold', gestR: 'hold', headTilt: 16, chest: 4 };
    case 'bag': return { ...base, handR: [128, -420], gestR: 'hold' };
    default: return base;
  }
};
/** Conversational beats: hands rise/open on stressed syllables, shoulders and chest follow, head nods. */
export const talkSt = (f: number, seed: number, amt = 1): Stand7 => {
  // one dominant gesturing hand (alternates by seed) + the other mostly relaxed at the side → asymmetric, never crossed on the belly
  const b1 = Math.max(0, Math.sin(f * 0.21 + seed)), b2 = Math.max(0, Math.sin(f * 0.13 + seed * 2.1) - 0.5) * 2;
  const right = seed % 2 === 0;
  const dom: [number, number] = [right ? 170 + b1 * 80 * amt : -170 - b1 * 80 * amt, -470 - b1 * 220 * amt];
  const sub: [number, number] | undefined = b2 > 0.2 ? [right ? -150 - b2 * 40 : 150 + b2 * 40, -440 - b2 * 140 * amt] : undefined;
  return {
    hipShift: Math.sin(f * 0.02 + seed) * 12, chest: (b1 - 0.4) * 4 * amt * (right ? 1 : -1), headTilt: Math.sin(f * 0.13 + seed) * 6 * amt, shrug: b2 * 8 * amt,
    handR: right ? dom : sub, handL: right ? sub : dom,
    gestR: right ? (b1 > 0.45 ? 'open' : 'relax') : 'relax', gestL: right ? 'relax' : (b1 > 0.45 ? 'open' : 'relax'),
  };
};
/** Point toward a body-space target with the right arm (index finger), chest turning into it. */
export const pointSt = (t: number, dir = 1): Stand7 => ({ handR: [lerp(110, 300 * dir, t), lerp(-420, -900, t)], gestR: t > 0.5 ? 'point' : 'relax', chest: dir * 5 * t });
export const mergeSt = (...a: Stand7[]): Stand7 => Object.assign({}, ...a);
export type Gest = HandPose;

// ------------------------------------------------------------------------------------------- CAST GENERATOR
type Skin = { skin: string; skinShade: string; skinDeep: string; skinLight: string; blush: string; lip: string };
export const SKINS: Record<string, Skin[]> = {
  eastAsia: [{ skin: '#ecc8a6', skinShade: '#bf8f72', skinDeep: '#8a5e4c', skinLight: '#fbe2c8', blush: '#e2967e', lip: '#b86a5e' }, { skin: '#dcb08a', skinShade: '#ac7c60', skinDeep: '#7a4e40', skinLight: '#f4d0ac', blush: '#d08068', lip: '#a65e54' }],
  europe: [{ skin: '#f2cdb4', skinShade: '#c7957f', skinDeep: '#9a6460', skinLight: '#fff0e0', blush: '#ea9888', lip: '#c27070' }, { skin: '#e4b896', skinShade: '#b4846a', skinDeep: '#86564a', skinLight: '#f8d8bc', blush: '#d8866e', lip: '#b0645a' }],
  latam: [{ skin: '#c99068', skinShade: '#986048', skinDeep: '#6c4034', skinLight: '#e8b48c', blush: '#c46c54', lip: '#94524a' }, { skin: '#b07850', skinShade: '#80503a', skinDeep: '#5a3428', skinLight: '#d4a07a', blush: '#b06048', lip: '#84483e' }],
  africa: [{ skin: '#8a5a3e', skinShade: '#603a28', skinDeep: '#40241a', skinLight: '#b07a58', blush: '#94503a', lip: '#5e3226' }, { skin: '#6e4430', skinShade: '#4a2c1e', skinDeep: '#301a12', skinLight: '#94644a', blush: '#7a4030', lip: '#4a2620' }],
};
const HAIRS: Array<[Look7['hair'], string]> = [['employeeShort', '#141012'], ['bob', '#1a1210'], ['buzz', '#1a1412'], ['bun', '#20160f'], ['spiky', '#120c0a'], ['husbandGrey', '#bdb5ab'], ['mariaWavy', '#3a2418'], ['curly', '#2a1c14']];
const TOPS: Array<[string, string, string]> = [['#2f4a6e', '#1c2e48', '#4f6e96'], ['#7a3a3a', '#4e2222', '#a25a5a'], ['#3a5a44', '#22382a', '#5a7a62'], ['#c8a05a', '#94743a', '#e4c07a'], ['#4a4a52', '#2c2c32', '#6a6a74'], ['#8a6a9a', '#5a4268', '#aa8aba'], ['#d8d4cc', '#a8a49c', '#f4f0e8'], ['#2a6a8a', '#1a4a62', '#4a8aaa']];
export type Person = { L: Look7; O: Outfit7 };
/** Deterministic citizen: region skin palette, varied hair/clothes; masked (pandemic era) or not; winter coats for Jan–Feb. */
export const citizen = (i: number, region: keyof typeof SKINS, opts: { mask?: boolean | number; winter?: boolean; tint?: number } = {}): Person => {
  const sk = SKINS[region][i % SKINS[region].length], [hair, hb] = HAIRS[(i * 3 + 1) % HAIRS.length], t = TOPS[(i * 5 + (opts.tint ?? 0)) % TOPS.length];
  const masked = typeof opts.mask === 'number' ? rr(i + 9) < opts.mask : !!opts.mask;
  const L = { ...sk, hair, hairBase: region === 'europe' && hair !== 'husbandGrey' ? ['#5a3a22', '#2a1c14', '#8a6a44'][i % 3] : hb, hairShade: '#0a0707', hairLight: '#5a4a3e', iris: '#2a1a12', glasses: rr(i + 2) > 0.8, mask: masked ? ['#a8d4ec', '#f2f4f2', '#2a2c34', '#c8e0d4'][i % 4] : undefined } as Look7;
  const O: Outfit7 = { top: t[0], topShade: t[1], topLight: t[2], inner: opts.winter ? t[0] : ['#e8e4da', '#2a2a30', t[0]][i % 3], innerShade: opts.winter ? t[1] : '#a8a49c', bottom: ['#2a2c34', '#3a3226', '#1c2a44', '#4a4a50'][i % 4], bottomShade: '#16171c', bottomLight: '#4a4c58', shoe: '#1c1c20', shoeShade: '#0a0a0c' };
  return { L, O };
};
/** Medical staff: scrubs / PPE (gown, mask, shield, bouffant cap). */
export const medic = (i: number, region: keyof typeof SKINS, ppe: 0 | 1 | 2): Person => {
  const c = citizen(i, region);
  const L: Look7 = { ...c.L, glasses: false, mask: ppe ? '#a8d4ec' : undefined, shield: ppe === 2, ...(ppe === 2 ? { hair: 'hood', hairBase: '#dfe8f0', hairShade: '#9fb0c0', hairLight: '#ffffff' } : {}) } as Look7;
  const O: Outfit7 = ppe === 2 ? { top: '#e8eef4', topShade: '#b4c0cc', topLight: '#ffffff', inner: '#e8eef4', innerShade: '#b4c0cc', bottom: '#e8eef4', bottomShade: '#9ea8b4', bottomLight: '#ffffff', shoe: '#2a5aa8', shoeShade: '#1a3a74' }
    : { top: ['#3a8a9a', '#4a6aa8', '#5aa08a'][i % 3], topShade: ['#22606e', '#2e4a7e', '#3a7262'][i % 3], topLight: ['#6ab0be', '#7a96cc', '#86c4ae'][i % 3], inner: ['#3a8a9a', '#4a6aa8', '#5aa08a'][i % 3], innerShade: '#22404a', bottom: ['#3a8a9a', '#4a6aa8', '#5aa08a'][i % 3], bottomShade: '#22404a', bottomLight: '#6ab0be', shoe: '#e8e8ea', shoeShade: '#a8a8b0' };
  return { L, O };
};

// ------------------------------------------------------------------------------------------- MATERIAL DEFS (used only inside baked statics)
export const MatDefs: React.FC<{ p: string }> = ({ p }) => (
  <defs>
    <filter id={`${p}_grainy`} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" /><feColorMatrix type="matrix" values="0 0 0 0 0.3  0 0 0 0 0.3  0 0 0 0 0.3  0.35 0 0 0 -0.08" /></filter>
    <filter id={`${p}_concrete`} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="4" seed="11" /><feColorMatrix type="matrix" values="0 0 0 0 0.25  0 0 0 0 0.24  0 0 0 0 0.22  0.55 0 0 0 -0.18" /></filter>
    <filter id={`${p}_wood`} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.004 0.12" numOctaves="3" seed="5" /><feColorMatrix type="matrix" values="0 0 0 0 0.3  0 0 0 0 0.18  0 0 0 0 0.08  0.6 0 0 0 -0.12" /></filter>
    <filter id={`${p}_blur8`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="8" /></filter>
    <filter id={`${p}_blur24`} x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="24" /></filter>
  </defs>
);
export const Tex: React.FC<{ p: string; k: 'grainy' | 'concrete' | 'wood'; x: number; y: number; w: number; h: number; o?: number; clip?: string }> = ({ p, k, x, y, w, h, o = 1, clip }) => (
  <rect x={x} y={y} width={w} height={h} filter={`url(#${p}_${k})`} opacity={o} style={{ mixBlendMode: 'multiply' }} clipPath={clip} />
);
/** Soft light pool (baked glow). */
export const Glow: React.FC<{ p: string; x: number; y: number; rx: number; ry: number; c: string; o?: number }> = ({ p, x, y, rx, ry, c, o = 0.5 }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={c} opacity={o} filter={`url(#${p}_blur24)`} />;

// ------------------------------------------------------------------------------------------- FURNITURE & OBJECT PRIMITIVES (front elevation, scale s)
const ink = { stroke: INK7, strokeWidth: 3.5, strokeLinejoin: 'round' as const };
export const Chair: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#3a6aa0' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-40} y={-200} width={80} height={110} rx={10} fill={c} {...ink} /><rect x={-46} y={-96} width={92} height={22} rx={6} fill={c} {...ink} /><path d="M-38,-74 L-42,0 M38,-74 L42,0" stroke="#2a2c30" strokeWidth={7} /></g>
);
export const Desk: React.FC<{ x: number; y: number; w: number; s?: number; top?: string; leg?: string }> = ({ x, y, w, s = 1, top = '#8a6a4a', leg = '#5a5048' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><rect x={-w / 2} y={-170} width={w} height={22} fill={top} {...ink} /><rect x={-w / 2} y={-170} width={w} height={6} fill="#ffffff" opacity={0.2} /><path d={`M${-w / 2 + 14},-148 L${-w / 2 + 14},0 M${w / 2 - 14},-148 L${w / 2 - 14},0`} stroke={leg} strokeWidth={10} /><rect x={w / 2 - 120} y={-148} width={100} height={110} fill={leg} opacity={0.85} {...ink} /></g>
);
export const Monitor: React.FC<{ x: number; y: number; s?: number; screen?: string; old?: boolean }> = ({ x, y, s = 1, screen = '#2a4a6a', old }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {old ? <><rect x={-80} y={-150} width={160} height={140} rx={14} fill="#d8d0bc" {...ink} /><rect x={-64} y={-136} width={128} height={98} rx={8} fill={screen} /><rect x={-50} y={-10} width={100} height={12} fill="#c8c0ac" {...ink} /></>
      : <><rect x={-100} y={-150} width={200} height={124} rx={6} fill="#1c1e22" {...ink} /><rect x={-92} y={-142} width={184} height={108} fill={screen} /><path d="M-8,-26 L-14,-4 L14,-4 L8,-26 Z" fill="#2a2c30" /><rect x={-40} y={-6} width={80} height={8} rx={3} fill="#2a2c30" /></>}
    <path d={`M${old ? -54 : -80},-128 l60,0 M${old ? -54 : -80},-112 l90,0 M${old ? -54 : -80},-96 l40,0`} stroke="#ffffff" strokeOpacity={0.35} strokeWidth={4} />
  </g>
);
export const Plant: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><path d="M-34,-70 L34,-70 L26,0 L-26,0 Z" fill="#b8643a" {...ink} />{Array.from({ length: 9 }, (_, i) => { const a = -150 + i * 15; return <path key={i} d={`M0,-70 Q${Math.cos((a * Math.PI) / 180) * 60},${-70 + Math.sin((a * Math.PI) / 180) * 140} ${Math.cos((a * Math.PI) / 180) * 120},${-70 + Math.sin((a * Math.PI) / 180) * 200}`} stroke={i % 2 ? '#3a7a3a' : '#5a9a4a'} strokeWidth={16} fill="none" strokeLinecap="round" />; })}</g>
);
export const Shelf: React.FC<{ x: number; y: number; w: number; rows?: number; s?: number; seed?: number; kind?: 'books' | 'boxes' | 'bottles' }> = ({ x, y, w, rows = 3, s = 1, seed = 1, kind = 'books' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-w / 2} y={-rows * 110 - 10} width={w} height={rows * 110 + 10} fill="#7a6248" {...ink} />
    {Array.from({ length: rows }, (_, r) => <g key={r}><rect x={-w / 2 + 8} y={-rows * 110 + r * 110} width={w - 16} height={100} fill="#4a3a2a" />
      {Array.from({ length: Math.floor((w - 20) / 26) }, (_, i) => { const h = kind === 'boxes' ? 60 : 60 + rr(seed + r * 13 + i) * 34, ww = kind === 'boxes' ? 50 : 18 + rr(seed + i * 7 + r) * 10, xx = -w / 2 + 12 + i * (kind === 'boxes' ? 56 : 26);
        if (kind === 'boxes' && i % 2) return null; if (xx + ww > w / 2 - 8) return null;
        return <rect key={i} x={xx} y={-rows * 110 + r * 110 + 100 - h} width={ww} height={h} rx={kind === 'bottles' ? 6 : 2} fill={['#a84a3a', '#3a5a8a', '#d8c08a', '#4a7a5a', '#e8e4da', '#6a4a7a'][(i + r + seed) % 6]} stroke={INK7} strokeWidth={2} />; })}
      <rect x={-w / 2} y={-rows * 110 + r * 110 + 100} width={w} height={10} fill="#8a7258" /></g>)}
  </g>
);
export const Bed: React.FC<{ x: number; y: number; s?: number; sheet?: string; patient?: boolean; skin?: string }> = ({ x, y, s = 1, sheet = '#dfe8ee', patient, skin = '#e8c09c' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-220,-150 L220,-150 L220,-120 L-220,-120 Z" fill="#c8ccd0" {...ink} /><path d="M-220,-230 L-220,-60 M220,-200 L220,-60" stroke="#8a9098" strokeWidth={12} />
    <path d="M-210,-170 C-120,-190 120,-186 210,-168 L214,-118 L-214,-118 Z" fill={sheet} {...ink} />
    {patient ? <g><ellipse cx={-150} cy={-186} rx={44} ry={30} fill="#f4f6f8" {...ink} /><circle cx={-150} cy={-202} r={30} fill={skin} {...ink} /><path d="M-120,-190 C-40,-214 120,-204 200,-180" fill="none" stroke="#b8c4cc" strokeWidth={8} /><path d="M-176,-196 C-160,-186 -140,-186 -126,-196" fill="none" stroke="#a8d4ec" strokeWidth={10} /></g> : null}
    <path d="M-200,-60 L-200,-10 M200,-60 L200,-10" stroke="#5a6068" strokeWidth={8} /><circle cx={-200} cy={-4} r={10} fill="#2a2c30" /><circle cx={200} cy={-4} r={10} fill="#2a2c30" />
  </g>
);
export const MedMonitor: React.FC<{ x: number; y: number; s?: number; f?: number }> = ({ x, y, s = 1, f = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><path d="M0,0 L0,-260" stroke="#7a8088" strokeWidth={10} /><rect x={-70} y={-380} width={140} height={110} rx={10} fill="#1a1e22" {...ink} />
    <path d={`M-60,-330 ${Array.from({ length: 12 }, (_, i) => `L${-60 + i * 10},${-330 + ((i + Math.floor(f / 3)) % 6 === 2 ? -26 : (i + Math.floor(f / 3)) % 6 === 3 ? 14 : 0)}`).join(' ')}`} stroke="#5aff9a" strokeWidth={3} fill="none" />
    <path d="M-60,-296 l40,0" stroke="#ffd25a" strokeWidth={4} /></g>
);
export const Window: React.FC<{ x: number; y: number; w: number; h: number; sky?: [string, string]; frame?: string; cols?: number; rows?: number }> = ({ x, y, w, h, sky = ['#9cc4e4', '#e8f0f4'], frame = '#e8e8e2', cols = 2, rows = 2 }) => {
  const id = `win${Math.round(x)}_${Math.round(y)}`;
  return <g><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky[0]} /><stop offset="1" stopColor={sky[1]} /></linearGradient>
    <rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} /><path d={`M${x + w * 0.1},${y + h} L${x + w * 0.5},${y} L${x + w * 0.62},${y} L${x + w * 0.22},${y + h} Z`} fill="#ffffff" opacity={0.18} />
    {Array.from({ length: cols - 1 }, (_, i) => <rect key={`c${i}`} x={x + ((i + 1) * w) / cols - 5} y={y} width={10} height={h} fill={frame} />)}
    {Array.from({ length: rows - 1 }, (_, i) => <rect key={`r${i}`} x={x} y={y + ((i + 1) * h) / rows - 5} width={w} height={10} fill={frame} />)}
    <rect x={x} y={y} width={w} height={h} fill="none" stroke={frame} strokeWidth={16} /><rect x={x - 8} y={y - 8} width={w + 16} height={h + 16} fill="none" stroke={INK7} strokeWidth={4} /></g>;
};
/** Generic person silhouette for deep backgrounds inside baked statics (cheap crowd fill). */
export const Sil: React.FC<{ x: number; y: number; s: number; c?: string }> = ({ x, y, s, c = '#3a3c48' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}><circle cx={0} cy={-170} r={26} fill={c} /><path d="M-40,-140 C-46,-90 -40,-40 -34,0 L34,0 C40,-40 46,-90 40,-140 C20,-150 -20,-150 -40,-140 Z" fill={c} /></g>
);
