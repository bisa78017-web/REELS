// SHADO CLIPS V7 — Character rig (2D illustrated, big heads, warm ink, matte, designed light & shadow)
// Head is authored in a local 3/4 space (face turned to screen-LEFT; flip for right). All form shadows
// are designed shapes clipped to each surface, chosen from the key-light side ('near' = ear side lit,
// 'far' = face-front lit) so lighting stays coherent with the set.
import React from 'react';
import { INK7, P2, TP, Tube } from './GeometryV7';

export type Lit = 'near' | 'far';
export type Expr = 'worried' | 'calmConcern' | 'downcast' | 'neutral' | 'startled' | 'moved' | 'listen' | 'resolve' | 'smile' | 'laugh' | 'fakeSmile' | 'hesitant' | 'hurt';
export type HairStyle = 'tousled' | 'quiff' | 'wrap' | 'hood' | 'curly' | 'mariaWavy' | 'husbandGrey' | 'employeeShort' | 'bun' | 'bob' | 'cap' | 'buzz' | 'spiky' | 'helmet';

export interface Look7 {
  skin: string; skinShade: string; skinDeep: string; skinLight: string; blush: string; lip: string;
  hair: HairStyle; hairBase: string; hairShade: string; hairLight: string; iris: string;
  glasses?: boolean; mustache?: boolean; earring?: boolean;
  mask?: string; shield?: boolean; // V9: surgical/cloth mask colour, clear face shield
  beard?: string; // V10: short trimmed beard colour (jaw + chin, mouth left clear)
  browK?: number; // V10: brow thickness multiplier (1 = default)
  headK?: number; // V11: head size relative to body (1 = default; 0.88–0.92 = adult proportions)
  hoodUp?: string; // V13: hoodie hood pulled UP over the head (fabric colour): back shell + rim framing the face
  child?: boolean; // V12: child face (rounder jaw, larger/lower eyes, small nose & mouth, fine brows) — same identity, younger age
}

export const MARIA: Look7 = {
  skin: '#eab79a', skinShade: '#b9776e', skinDeep: '#8e5558', skinLight: '#ffe1c8', blush: '#e2836f', lip: '#b8605e',
  hair: 'mariaWavy', hairBase: '#4a2d22', hairShade: '#26160f', hairLight: '#9a6444', iris: '#5a3524', earring: true,
};
export const HUSBAND: Look7 = {
  skin: '#d9a181', skinShade: '#a8695d', skinDeep: '#7b4848', skinLight: '#f6cfb0', blush: '#d0735f', lip: '#a35a52',
  hair: 'husbandGrey', hairBase: '#b8b0a6', hairShade: '#7e756d', hairLight: '#e4ddd2', iris: '#3d4a3a', glasses: true, mustache: true,
};
export const EMPLOYEE: Look7 = {
  skin: '#c98c6a', skinShade: '#965a4d', skinDeep: '#6c3d3a', skinLight: '#eab792', blush: '#c86a55', lip: '#94524a',
  hair: 'employeeShort', hairBase: '#221612', hairShade: '#110a08', hairLight: '#4d3328', iris: '#3a2418',
};

// ---------------------------------------------------------------- HEAD (local 3/4, facing screen-left)
const FACE =
  'M-136,-120 C-142,-84 -128,-58 -134,-30 C-146,0 -150,40 -137,80 C-122,126 -90,160 -54,178 ' +
  'C-34,190 -12,194 6,190 C50,180 104,142 138,82 C158,32 166,-40 156,-108 C140,-178 70,-212 0,-212 ' +
  'C-70,-212 -124,-178 -136,-120 Z';

// V12 child face: fuller cheeks, softer short chin, same silhouette language so identities read across ages
const FACE_CHILD =
  'M-140,-118 C-150,-80 -140,-52 -148,-22 C-158,22 -152,74 -132,112 C-110,150 -70,176 -28,184 ' +
  'C-6,188 18,186 44,176 C96,156 134,120 152,70 C168,22 170,-46 158,-108 C142,-178 70,-212 0,-212 ' +
  'C-70,-212 -128,-178 -140,-118 Z';
// far-side plane in shadow (light from ear side)
const SHADOW_NEAR_LIT =
  'M-14,-240 C-36,-160 -58,-96 -56,-40 C-54,-10 -62,22 -74,48 C-64,64 -48,74 -46,92 ' +
  'C-50,116 -58,134 -40,156 C-26,170 -12,180 -4,200 L-240,220 L-240,-240 Z';
// near-side plane in shadow (light from face-front side)
const SHADOW_FAR_LIT =
  'M70,-240 C96,-150 118,-70 106,0 C98,52 84,96 60,140 C44,164 26,178 10,200 L240,220 L240,-240 Z';

const Eye: React.FC<{
  id: string; cx: number; cy: number; w: number; h: number; look: P2; lid: number; L: Look7; far?: boolean;
}> = ({ id, cx, cy, w, h, look, lid, L, far }) => {
  const top = `M${cx - w / 2},${cy + 2} C${cx - w * 0.26},${cy - h * 0.8} ${cx + w * 0.22},${cy - h * 0.84} ${cx + w / 2},${cy - 4}`;
  const bot = ` C${cx + w * 0.26},${cy + h * 0.46} ${cx - w * 0.22},${cy + h * 0.52} ${cx - w / 2},${cy + 2} Z`;
  const ly = cy - h * 0.8 + lid * h * 0.95; // lowered lid control height
  const lidLine = `M${cx - w / 2},${cy + 2} C${cx - w * 0.26},${ly} ${cx + w * 0.22},${ly - h * 0.04} ${cx + w / 2},${cy - 4}`;
  const px = cx + Math.max(-w * 0.22, Math.min(w * 0.22, look[0]));
  const py = cy + Math.max(-h * 0.12, Math.min(h * 0.18, look[1]));
  const ir = h * 0.43;
  return (
    <g>
      <clipPath id={id}><path d={top + bot} /></clipPath>
      <path d={top + bot} fill="#f7eee6" />
      <g clipPath={`url(#${id})`}>
        <circle cx={px} cy={py} r={ir} fill={L.iris} />
        <circle cx={px} cy={py} r={ir} fill="none" stroke="#1d120d" strokeWidth={2.5} opacity={0.7} />
        <circle cx={px + ir * 0.12} cy={py + ir * 0.18} r={ir * 0.62} fill="#7d4f36" opacity={0.45} />
        <circle cx={px} cy={py} r={ir * 0.46} fill="#140b08" />
        {/* upper lid occlusion + lowered lid skin */}
        {lid > 0.02 ? <path d={`${lidLine} L${cx + w / 2},${cy - h * 1.4} L${cx - w / 2},${cy - h * 1.4} Z`} fill={L.skin} /> : null}
        <path d={`M${cx - w / 2},${cy - h * 0.35} C${cx - w * 0.2},${ly + h * 0.55} ${cx + w * 0.2},${ly + h * 0.5} ${cx + w / 2},${cy - h * 0.3} L${cx + w / 2},${cy - h} L${cx - w / 2},${cy - h} Z`} fill="#c9a89a" opacity={0.35} />
        <circle cx={px - ir * 0.38} cy={py - ir * 0.42} r={ir * (far ? 0.2 : 0.24)} fill="#fff" />
        <circle cx={px + ir * 0.35} cy={py + ir * 0.3} r={ir * 0.09} fill="#fff" opacity={0.8} />
      </g>
      {/* lash line (thick, tapered) + lower lid */}
      <path d={lid > 0.02 ? lidLine : top} fill="none" stroke={INK7} strokeWidth={far ? 5 : 6.5} strokeLinecap="round" />
      <path d={`M${cx + w / 2 - 2},${cy - 4} q${far ? -4 : 9},-6 ${far ? -2 : 13},-12`} fill="none" stroke={INK7} strokeWidth={far ? 3 : 4} strokeLinecap="round" />
      <path d={`M${cx + w * 0.34},${cy + h * 0.3} C${cx + w * 0.1},${cy + h * 0.5} ${cx - w * 0.2},${cy + h * 0.5} ${cx - w * 0.4},${cy + h * 0.2}`} fill="none" stroke={L.skinDeep} strokeWidth={2.4} strokeLinecap="round" opacity={0.75} />
      {/* crease */}
      <path d={`M${cx - w * 0.36},${cy - h * 0.86} C${cx - w * 0.1},${cy - h * 1.22} ${cx + w * 0.22},${cy - h * 1.2} ${cx + w * 0.44},${cy - h * 0.78}`} fill="none" stroke={L.skinDeep} strokeWidth={2.6} strokeLinecap="round" opacity={0.55} />
    </g>
  );
};

const Brow: React.FC<{ x0: number; y0: number; x1: number; y1: number; arch: number; th: number; c: string }> = ({ x0, y0, x1, y1, arch, th, c }) => {
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 - arch;
  return <path d={`M${x0},${y0 - th * 0.5} Q${mx},${my - th * 0.6} ${x1},${y1} Q${mx},${my + th * 0.5} ${x0},${y0 + th * 0.5} Z`} fill={c} stroke={c} strokeWidth={2} strokeLinejoin="round" />;
};

const Hair: React.FC<{ L: Look7; part: 'back' | 'front'; lit: Lit; id: string }> = ({ L, part, lit, id }) => {
  const sheenNear = lit === 'near';
  if (L.hair === 'tousled') {
    // V11: young-adult messy hair: volume on top, irregular locks falling over the forehead, ear half covered
    if (part === 'back') return <g><path d="M-168,-30 C-200,-170 -120,-290 10,-298 C150,-300 230,-190 210,-40 C206,0 190,30 170,24 C172,0 160,-10 150,-12 L-150,-12 C-162,-12 -170,-20 -168,-30 Z" fill={L.hairBase} stroke={INK7} strokeWidth={6} strokeLinejoin="round" />{void id}</g>;
    const d = 'M-160,-30 C-176,-140 -130,-250 -30,-288 C60,-318 170,-280 206,-180 C222,-120 212,-70 196,-30 C188,-60 178,-84 160,-96 C164,-70 158,-50 150,-40 C138,-80 120,-104 96,-112 C100,-84 92,-62 80,-52 C70,-90 50,-112 22,-118 C24,-90 14,-70 0,-62 C-6,-96 -24,-114 -50,-116 C-48,-90 -58,-70 -72,-60 C-80,-90 -96,-108 -118,-110 C-120,-80 -132,-56 -146,-46 Z';
    return <g>
      <path d={d} fill={L.hairBase} stroke={INK7} strokeWidth={6} strokeLinejoin="round" />
      {['M-120,-200 C-80,-160 -60,-130 -50,-116', 'M-40,-250 C-10,-190 10,-150 22,-118', 'M50,-262 C80,-200 92,-150 96,-112', 'M130,-230 C150,-180 160,-130 160,-96', 'M-150,-140 C-130,-120 -120,-114 -118,-110'].map((dd, i) => <path key={i} d={dd} fill="none" stroke={L.hairShade} strokeWidth={5} strokeLinecap="round" opacity={0.8} />)}
      <path d="M-60,-268 C0,-292 80,-290 140,-256" fill="none" stroke={L.hairLight} strokeWidth={9} strokeLinecap="round" opacity={sheenNear ? 0.7 : 0.3} />
      <path d="M150,-40 C160,-10 160,20 150,40" fill="none" stroke={L.hairBase} strokeWidth={16} strokeLinecap="round" />
    </g>;
  }
  if (L.hair === 'quiff') {
    // V10: short tapered sides, longer top brushed up and back (forehead tuft), clean hairline
    if (part === 'back') return <g><path d="M-160,-40 C-190,-170 -110,-268 20,-272 C150,-272 214,-180 196,-50 C190,-20 176,-6 160,-10 L-150,-10 C-160,-14 -164,-24 -160,-40 Z" fill={L.hairBase} stroke={INK7} strokeWidth={6} strokeLinejoin="round" />{void id}</g>;
    const d = 'M-150,-40 C-158,-120 -140,-196 -80,-244 C-40,-290 40,-316 110,-300 C170,-286 206,-236 204,-160 C202,-120 196,-90 186,-60 C176,-110 160,-140 140,-150 C120,-170 96,-182 60,-184 C10,-186 -40,-176 -80,-160 C-110,-146 -132,-110 -138,-70 Z';
    return <g>
      <path d={d} fill={L.hairBase} stroke={INK7} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-120,-150 C-80,-230 0,-280 100,-286 M-90,-120 C-50,-190 30,-240 130,-250 M-40,-178 C10,-230 80,-262 160,-240" fill="none" stroke={L.hairShade} strokeWidth={5} strokeLinecap="round" opacity={0.85} />
      <path d="M-60,-250 C0,-290 70,-300 120,-290" fill="none" stroke={L.hairLight} strokeWidth={8} strokeLinecap="round" opacity={sheenNear ? 0.7 : 0.3} />
      <path d="M-150,-40 C-156,-10 -152,20 -140,40 M186,-60 C190,-30 186,0 176,24" fill="none" stroke={L.hairShade} strokeWidth={14} strokeLinecap="round" opacity={0.85} />
    </g>;
  }
  if (L.hair === 'wrap') {
    // V10: Caribbean headwrap (tèt mare): wrapped fabric volume, folds, knot on top, patterned band
    if (part === 'back') return <g><path d="M-176,-40 C-210,-190 -100,-320 30,-322 C170,-322 240,-200 208,-40 C196,10 160,30 140,20 L-150,20 C-170,10 -182,-10 -176,-40 Z" fill={L.hairBase} stroke={INK7} strokeWidth={6} strokeLinejoin="round" />{void id}</g>;
    return <g>
      <path d="M-166,-70 C-178,-200 -90,-300 30,-302 C150,-302 222,-200 200,-74 C170,-104 110,-118 20,-118 C-74,-118 -134,-102 -166,-70 Z" fill={L.hairBase} stroke={INK7} strokeWidth={6} strokeLinejoin="round" />
      {[0, 1, 2].map((k) => <path key={k} d={`M${-150 + k * 30},${-90 - k * 40} C${-60 + k * 20},${-150 - k * 40} ${80 - k * 10},${-150 - k * 40} ${186 - k * 20},${-96 - k * 40}`} fill="none" stroke={L.hairShade} strokeWidth={5} opacity={0.8} />)}
      {Array.from({ length: 9 }, (_, k) => <circle key={k} cx={-120 + k * 36} cy={-120 - Math.sin(k * 0.5) * 20} r={7} fill={L.hairLight} opacity={0.85} />)}
      <path d="M10,-300 C-30,-360 40,-380 60,-330 C90,-380 150,-350 110,-296 Z" fill={L.hairBase} stroke={INK7} strokeWidth={5} strokeLinejoin="round" />
      <path d="M30,-320 C50,-340 70,-340 84,-322" fill="none" stroke={L.hairShade} strokeWidth={4} />
    </g>;
  }
  if (L.hair === 'hood') {
    // V9: surgical bouffant cap (PPE): soft gathered fabric over the whole crown
    const d = part === 'back' ? 'M-170,-30 C-200,-160 -110,-290 20,-292 C150,-292 230,-170 200,-30 C190,20 170,40 150,30 L-150,30 C-168,20 -176,0 -170,-30 Z'
      : 'M-160,-60 C-170,-180 -90,-270 20,-272 C140,-272 214,-180 196,-62 C170,-90 120,-104 20,-104 C-70,-104 -130,-92 -160,-60 Z';
    return <g><path d={d} fill={L.hairBase} /><path d={d} fill="none" stroke={INK7} strokeWidth={6} strokeLinejoin="round" />
      {part === 'front' ? <><path d="M-150,-70 C-90,-98 120,-98 186,-72" fill="none" stroke={L.hairShade} strokeWidth={8} /><path d="M-100,-200 C-60,-160 -40,-130 -40,-104 M40,-250 C50,-200 60,-140 70,-104 M140,-210 C150,-170 156,-130 150,-96" fill="none" stroke={L.hairShade} strokeWidth={3.5} opacity={0.7} /><path d="M-60,-240 C0,-262 80,-258 130,-230" fill="none" stroke={L.hairLight} strokeWidth={6} opacity={0.6} /></> : null}{void id}</g>;
  }
  if (L.hair === 'curly') {
    // V9: short curly hair — silhouette from overlapping curls (ink only on the outer edge), curl swirls inside
    const ring = (n: number, rx: number, ry: number, a0: number, a1: number, r0: number, cy: number): Array<[number, number, number]> =>
      Array.from({ length: n }, (_, i) => { const a = a0 + ((a1 - a0) * i) / (n - 1); return [16 + Math.cos(a) * rx, cy + Math.sin(a) * ry, r0 + ((i * 37) % 11)]; });
    const C = part === 'back'
      ? [...ring(13, 168, 222, Math.PI * 0.84, Math.PI * 2.16, 44, -60), [16, -140, 108] as [number, number, number], [-56, -110, 90] as [number, number, number], [88, -110, 90] as [number, number, number]]
      : [...ring(9, 146, 56, Math.PI * 1.05, Math.PI * 1.95, 32, -160), ...ring(6, 112, 60, Math.PI * 1.15, Math.PI * 1.85, 36, -205)];
    return (
      <g>
        {C.map(([x, y, r], i) => <circle key={`o${i}`} cx={x} cy={y} r={r + 5.5} fill={INK7} />)}
        {C.map(([x, y, r], i) => <circle key={`b${i}`} cx={x} cy={y} r={r} fill={L.hairBase} />)}
        {C.map(([x, y, r], i) => <path key={`s${i}`} d={`M${x - r * 0.5},${y + r * 0.1} C${x - r * 0.4},${y + r * 0.6} ${x + r * 0.5},${y + r * 0.55} ${x + r * 0.55},${y}`} fill="none" stroke={L.hairShade} strokeWidth={4} strokeLinecap="round" opacity={0.8} />)}
        {C.filter((_, i) => i % 2 === 0).map(([x, y, r], i) => <path key={`l${i}`} d={`M${x - r * 0.45},${y - r * 0.35} C${x - r * 0.2},${y - r * 0.6} ${x + r * 0.2},${y - r * 0.6} ${x + r * 0.35},${y - r * 0.4}`} fill="none" stroke={L.hairLight} strokeWidth={4} strokeLinecap="round" opacity={sheenNear ? 0.75 : 0.35} />)}
        {void id}
      </g>
    );
  }
  if (L.hair === 'mariaWavy') {
    if (part === 'back') {
      const d = 'M-150,-150 C-190,-100 -196,-30 -184,30 C-176,70 -198,100 -192,140 C-188,180 -168,200 -178,236 C-184,262 -170,286 -146,290 C-126,292 -112,278 -104,262 C-96,278 -80,284 -64,278 C-56,272 -52,262 -50,254 L118,254 C126,274 146,290 170,286 C196,282 214,264 208,238 C226,222 232,198 222,176 C238,150 240,116 226,90 C242,48 238,-40 214,-110 C186,-200 120,-246 30,-248 C-50,-250 -120,-216 -150,-150 Z';
      return (
        <g>
          <clipPath id={`${id}_hb`}><path d={d} /></clipPath>
          <clipPath id={`${id}_rimb`}><rect x={-260} y={-60} width={90} height={360} /></clipPath>
          <path d={d} fill={L.hairBase} />
          <g clipPath={`url(#${id}_hb)`}>
            <path d="M-210,40 C-170,120 -150,200 -200,300 L-260,300 L-260,40 Z" fill={L.hairShade} opacity={0.9} />
            <path d="M120,150 C150,200 170,250 150,300 L260,300 L260,120 Z" fill={L.hairShade} opacity={sheenNear ? 0.45 : 0.85} />
            {/* wavy strand rhythm */}
            {[-170, -150, 160, 186, 206].map((x, i) => (
              <path key={i} d={`M${x},${-40 + i * 10} C${x + 18},${40} ${x - 22},${110} ${x + 6},${190 + i * 12}`} fill="none" stroke={L.hairShade} strokeWidth={4} strokeLinecap="round" opacity={0.75} />
            ))}
            <path d="M200,-60 C222,10 214,80 226,150" fill="none" stroke={L.hairLight} strokeWidth={6} strokeLinecap="round" opacity={sheenNear ? 0.8 : 0.25} />
          {sheenNear ? <path d={d} fill="none" stroke="#a9bfe3" strokeWidth={14} opacity={0.4} clipPath={`url(#${id}_rimb)`} /> : null}
          </g>
          <path d={d} fill="none" stroke={INK7} strokeWidth={6} strokeLinejoin="round" />
          {/* curling ends */}
          <path d="M-104,262 C-112,240 -120,214 -132,196 M170,286 C160,262 150,240 140,226 M-178,236 C-160,226 -150,212 -146,196" fill="none" stroke={INK7} strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    }
    // front: crown + side-swept fringe falling to the far temple, tucked behind the near ear
    // crown with a sunken side part + three distinct fringe locks (pointed tips) sweeping to the far temple
    const d = 'M-150,40 C-172,8 -190,-44 -184,-96 C-176,-176 -116,-250 -24,-262 C14,-266 46,-260 64,-240 ' +
      'C86,-262 140,-262 176,-232 C214,-198 224,-130 208,-80 C202,-56 190,-36 172,-28 ' +
      'C168,-58 156,-82 136,-100 C130,-92 120,-88 110,-84 C104,-98 92,-110 72,-116 ' +
      'C56,-110 42,-102 30,-94 C22,-106 6,-116 -18,-116 C-50,-106 -80,-84 -100,-58 ' +
      'C-112,-40 -118,-26 -124,-8 C-134,12 -142,28 -150,40 Z';
    return (
      <g>
        <clipPath id={`${id}_hf`}><path d={d} /></clipPath>
        <path d={d} fill={L.hairBase} />
        <g clipPath={`url(#${id}_hf)`}>
          {/* underside of the fringe in shadow */}
          <path d="M-200,-10 C-130,-80 -40,-122 60,-120 C120,-114 170,-86 210,-30 L210,40 L-200,40 Z" fill={L.hairShade} opacity={0.7} />
          {/* far side mass in shadow */}
          {sheenNear ? <path d="M-220,-260 C-150,-200 -110,-150 -100,-60 L-220,40 Z" fill={L.hairShade} opacity={0.7} /> : null}
          {/* lock separations radiating from the part (follow the flow, end in the fringe notches) */}
          {['M56,-232 C10,-196 -50,-146 -104,-64', 'M44,-206 C16,-170 0,-140 -14,-118', 'M60,-200 C60,-160 66,-132 72,-118', 'M90,-232 C116,-196 128,-150 112,-90', 'M120,-240 C156,-206 176,-160 176,-60']
            .map((dd, i) => <path key={i} d={dd} fill="none" stroke={L.hairShade} strokeWidth={4.5} strokeLinecap="round" opacity={0.85} />)}
          {/* strand-shaped sheen (follows lock flow, on the lit side) */}
          {(sheenNear
            ? ['M84,-238 C116,-214 132,-176 134,-126 C122,-166 104,-200 78,-228 Z', 'M120,-244 C160,-222 186,-188 198,-140 C178,-180 154,-210 118,-232 Z', 'M40,-246 C10,-226 -30,-196 -60,-150 C-24,-186 8,-212 44,-232 Z']
            : ['M-140,-140 C-120,-200 -70,-232 -14,-246 C-64,-222 -104,-190 -128,-136 Z', 'M-152,-80 C-146,-130 -120,-170 -84,-196 C-112,-164 -132,-126 -142,-76 Z', 'M40,-246 C10,-226 -30,-196 -60,-150 C-24,-186 8,-212 44,-232 Z'])
            .map((dd, i) => <path key={`s${i}`} d={dd} fill={L.hairLight} opacity={0.9 - i * 0.15} />)}
          {/* the part itself */}
          <path d="M64,-240 C58,-214 50,-192 38,-170" fill="none" stroke={L.hairShade} strokeWidth={7} strokeLinecap="round" />
        </g>
        <clipPath id={`${id}_rimz`}><path d="M-260,-320 L60,-320 L-60,-150 L-260,120 Z" /></clipPath>
        {sheenNear ? <g clipPath={`url(#${id}_hf)`}><g clipPath={`url(#${id}_rimz)`}>
          <path d={d} fill="none" stroke="#a9bfe3" strokeWidth={16} opacity={0.55} />
        </g></g> : null}
        <path d={d} fill="none" stroke={INK7} strokeWidth={6.5} strokeLinejoin="round" />
        {/* flyaway strands */}
        <path d="M-40,-256 C-20,-276 6,-280 22,-272" fill="none" stroke={INK7} strokeWidth={3} strokeLinecap="round" />
        <path d="M-150,10 C-158,30 -150,52 -138,60" fill="none" stroke={INK7} strokeWidth={3.5} strokeLinecap="round" />
      </g>
    );
  }
  if (L.hair === 'husbandGrey') {
    if (part === 'back') return null;
    const d = 'M-140,-104 C-150,-150 -130,-186 -96,-200 C-70,-176 -40,-170 -20,-176 C-30,-200 0,-222 40,-218 C110,-212 168,-170 176,-96 C182,-40 176,10 164,30 C156,0 150,-24 140,-40 C130,-90 100,-120 60,-140 C50,-150 20,-156 -10,-160 C-60,-150 -110,-140 -128,-90 Z';
    return (
      <g>
        <clipPath id={`${id}_hf`}><path d={d} /></clipPath>
        <path d={d} fill={L.hairBase} />
        <g clipPath={`url(#${id}_hf)`}>
          <path d="M120,-60 C150,-20 160,20 170,60 L220,60 L220,-80 Z" fill={L.hairShade} opacity={sheenNear ? 0.35 : 0.8} />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${60 + i * 26},${-196 + i * 8} C${90 + i * 20},${-150} ${120 + i * 14},${-90} ${130 + i * 10},${-30}`} fill="none" stroke={L.hairShade} strokeWidth={3.5} opacity={0.7} strokeLinecap="round" />)}
          <path d="M30,-206 C90,-204 140,-172 160,-120" fill="none" stroke={L.hairLight} strokeWidth={7} strokeLinecap="round" opacity={sheenNear ? 0.95 : 0.4} />
        </g>
        <path d={d} fill="none" stroke={INK7} strokeWidth={6} strokeLinejoin="round" />
      </g>
    );
  }
  if (L.hair === 'bun') {
    // older woman: grey hair swept back into a low bun (bun sits behind the crown)
    if (part === 'back') return (
      <g>
        <circle cx={150} cy={-150} r={78} fill={L.hairBase} stroke={INK7} strokeWidth={6} />
        <path d="M100,-200 C140,-230 200,-200 214,-150" fill="none" stroke={L.hairLight} strokeWidth={7} strokeLinecap="round" opacity={0.8} />
        <path d="M110,-120 C150,-100 190,-110 214,-140" fill="none" stroke={L.hairShade} strokeWidth={5} strokeLinecap="round" />
      </g>
    );
    const d = 'M-142,-40 C-176,-150 -110,-246 -6,-250 C92,-254 170,-210 178,-118 C182,-80 176,-50 166,-30 C150,-80 120,-118 70,-142 C20,-156 -40,-150 -90,-120 C-112,-104 -128,-76 -142,-40 Z';
    return (
      <g>
        <clipPath id={`${id}_hf`}><path d={d} /></clipPath>
        <path d={d} fill={L.hairBase} />
        <g clipPath={`url(#${id}_hf)`}>
          {['M-120,-110 C-60,-190 40,-230 150,-180', 'M-100,-80 C-40,-160 60,-200 160,-130', 'M-60,-140 C0,-200 80,-220 140,-200'].map((dd, i) => <path key={i} d={dd} fill="none" stroke={L.hairShade} strokeWidth={4} strokeLinecap="round" opacity={0.8} />)}
          <path d={sheenNear ? 'M20,-240 C90,-236 150,-200 172,-140 C130,-190 80,-214 24,-220 Z' : 'M-140,-120 C-110,-200 -50,-236 6,-244 C-50,-220 -100,-180 -126,-110 Z'} fill={L.hairLight} opacity={0.9} />
        </g>
        <path d={d} fill="none" stroke={INK7} strokeWidth={6} strokeLinejoin="round" />
      </g>
    );
  }
  if (L.hair === 'bob') {
    // chin-length bob with a side-swept fringe
    if (part === 'back') {
      const db = 'M-160,-150 C-196,-60 -196,60 -176,150 C-170,176 -140,184 -116,172 L120,172 C150,186 196,178 206,146 C226,60 226,-60 196,-140 C160,-232 -110,-240 -160,-150 Z';
      return (
        <g>
          <path d={db} fill={L.hairBase} stroke={INK7} strokeWidth={6} strokeLinejoin="round" />
          <path d="M-176,40 C-170,100 -160,140 -150,170 M196,30 C200,90 198,130 190,160" fill="none" stroke={L.hairShade} strokeWidth={6} strokeLinecap="round" />
          <path d="M200,-60 C214,0 212,60 204,120" fill="none" stroke={L.hairLight} strokeWidth={7} strokeLinecap="round" opacity={sheenNear ? 0.8 : 0.3} />
        </g>
      );
    }
    const d = 'M-158,20 C-182,-60 -168,-190 -60,-250 C30,-280 150,-240 196,-150 C214,-100 208,-50 190,-20 C170,-60 146,-90 110,-104 ' +
      'C70,-92 30,-90 -6,-96 C-40,-84 -74,-60 -100,-30 C-120,-6 -140,10 -158,20 Z';
    return (
      <g>
        <clipPath id={`${id}_hf`}><path d={d} /></clipPath>
        <path d={d} fill={L.hairBase} />
        <g clipPath={`url(#${id}_hf)`}>
          <path d="M-200,0 C-120,-80 0,-120 120,-110 L210,-40 L210,40 L-200,40 Z" fill={L.hairShade} opacity={0.6} />
          {['M80,-246 C20,-200 -60,-140 -130,-20', 'M120,-236 C60,-190 0,-140 -40,-96', 'M150,-210 C120,-170 110,-130 110,-104'].map((dd, i) => <path key={i} d={dd} fill="none" stroke={L.hairShade} strokeWidth={4.5} strokeLinecap="round" opacity={0.85} />)}
          <path d={sheenNear ? 'M40,-250 C110,-246 170,-200 190,-140 C150,-190 100,-220 44,-228 Z' : 'M-150,-110 C-120,-200 -60,-240 0,-250 C-56,-226 -104,-180 -134,-100 Z'} fill={L.hairLight} opacity={0.9} />
        </g>
        <path d={d} fill="none" stroke={INK7} strokeWidth={6.5} strokeLinejoin="round" />
      </g>
    );
  }
  if (L.hair === 'cap') {
    // police service cap (visor projects toward the face side) over short hair
    if (part === 'back') return null;
    return (
      <g>
        <path d="M150,-60 C170,-40 172,0 160,20 C150,0 146,-20 140,-40 Z" fill={L.hairBase} stroke={INK7} strokeWidth={4} />
        <path d="M-170,-120 C-176,-200 -100,-262 0,-262 C100,-262 180,-214 186,-130 L190,-108 L-168,-108 Z" fill="#1f2a44" stroke={INK7} strokeWidth={6} strokeLinejoin="round" />
        <path d="M-168,-120 L190,-120 L190,-96 L-168,-96 Z" fill="#11182b" stroke={INK7} strokeWidth={5} />
        <path d="M-150,-104 C-200,-100 -236,-86 -244,-70 C-200,-74 -150,-80 -100,-86 Z" fill="#0d1220" stroke={INK7} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-40,-200 L-24,-170 L-40,-150 L-56,-170 Z" fill="#d9b24a" stroke={INK7} strokeWidth={3} />
        <path d={sheenNear ? 'M30,-250 C100,-246 160,-210 178,-150' : 'M-150,-150 C-120,-220 -60,-250 0,-254'} fill="none" stroke="#6a7aa6" strokeWidth={8} strokeLinecap="round" opacity={0.7} />
      </g>
    );
  }
  if (L.hair === 'buzz') {
    // close-cropped hair (monk-trained coach / some boys): tight cap with stubble texture
    if (part === 'back') return null;
    const d = 'M-150,-80 C-166,-170 -100,-240 -4,-244 C92,-246 168,-196 172,-110 C174,-80 168,-60 160,-44 C150,-90 120,-124 70,-138 C20,-150 -40,-146 -90,-124 C-118,-110 -136,-96 -150,-80 Z';
    return (
      <g>
        <clipPath id={`${id}_hf`}><path d={d} /></clipPath>
        <path d={d} fill={L.hairBase} opacity={0.92} />
        <g clipPath={`url(#${id}_hf)`}>{Array.from({ length: 60 }, (_, i) => <circle key={i} cx={-150 + ((i * 53) % 320)} cy={-240 + ((i * 37) % 130)} r={2.2} fill={L.hairShade} opacity={0.6} />)}
          <path d={sheenNear ? 'M20,-236 C90,-230 150,-196 166,-140' : 'M-140,-120 C-110,-200 -50,-232 0,-238'} fill="none" stroke={L.hairLight} strokeWidth={10} strokeLinecap="round" opacity={0.6} /></g>
        <path d={d} fill="none" stroke={INK7} strokeWidth={5} strokeLinejoin="round" />
      </g>
    );
  }
  if (L.hair === 'spiky') {
    if (part === 'back') return null;
    const d = 'M-156,-70 C-176,-150 -140,-210 -110,-226 L-96,-268 L-60,-238 L-36,-284 L-4,-246 L26,-290 L50,-246 L88,-280 L104,-232 L146,-250 L150,-200 C176,-160 178,-90 162,-40 C150,-80 128,-104 96,-112 L70,-86 L50,-118 L20,-92 L-4,-120 L-30,-94 L-60,-116 C-100,-104 -132,-90 -156,-70 Z';
    return (
      <g>
        <clipPath id={`${id}_hf`}><path d={d} /></clipPath>
        <path d={d} fill={L.hairBase} />
        <g clipPath={`url(#${id}_hf)`}>
          <path d="M-200,-60 C-120,-120 0,-140 200,-80 L200,0 L-200,0 Z" fill={L.hairShade} opacity={0.7} />
          <path d={sheenNear ? 'M30,-250 C90,-240 140,-210 160,-160 C120,-200 80,-222 34,-230 Z' : 'M-130,-160 C-100,-220 -50,-246 0,-250 C-50,-230 -96,-200 -118,-150 Z'} fill={L.hairLight} opacity={0.85} />
        </g>
        <path d={d} fill="none" stroke={INK7} strokeWidth={6} strokeLinejoin="round" />
      </g>
    );
  }
  if (L.hair === 'helmet') {
    // cave-diving helmet with twin lamps (lamps point to the face side)
    if (part === 'back') return null;
    return (
      <g>
        <path d="M-176,-60 C-190,-200 -100,-280 0,-282 C110,-284 196,-214 190,-80 L176,-40 L-170,-40 Z" fill="#2e3136" stroke={INK7} strokeWidth={6} strokeLinejoin="round" />
        <path d="M-170,-40 L176,-40 L182,-20 L-176,-20 Z" fill="#1a1c20" stroke={INK7} strokeWidth={4} />
        <path d="M-120,-230 C-60,-262 60,-266 130,-226" fill="none" stroke="#5a6068" strokeWidth={10} strokeLinecap="round" />
        {[[-150, -150], [-110, -210]].map(([x, y], i) => <g key={i} transform={`translate(${x},${y})`}><rect x={-36} y={-22} width={56} height={44} rx={10} fill="#4a4f56" stroke={INK7} strokeWidth={4} /><ellipse cx={-36} cy={0} rx={10} ry={20} fill="#fff6d8" stroke={INK7} strokeWidth={3} /></g>)}
        <path d="M150,-60 C170,-10 168,40 150,80" fill="none" stroke="#1a1c20" strokeWidth={14} />
      </g>
    );
  }
  // employeeShort
  if (part === 'back') return null;
  const d = 'M-150,-96 C-170,-170 -110,-250 -6,-252 C96,-254 176,-206 176,-110 C178,-64 168,-30 158,-18 C150,-52 136,-80 112,-96 C100,-90 90,-86 80,-84 C72,-100 56,-110 36,-112 C24,-104 12,-100 2,-98 C-8,-110 -28,-118 -50,-114 C-80,-108 -104,-96 -120,-76 C-130,-64 -138,-52 -144,-40 C-152,-56 -152,-78 -150,-96 Z';
  return (
    <g>
      <clipPath id={`${id}_hf`}><path d={d} /></clipPath>
      <path d={d} fill={L.hairBase} />
      <g clipPath={`url(#${id}_hf)`}>
        <path d="M-200,-100 C-120,-140 -40,-150 60,-130 C120,-118 170,-90 200,-60 L200,0 L-200,0 Z" fill={L.hairShade} opacity={0.8} />
        <path d={sheenNear ? 'M30,-236 C100,-230 150,-190 166,-140 C130,-180 90,-206 36,-214 Z' : 'M-130,-150 C-100,-214 -50,-236 0,-238 C-50,-214 -100,-190 -120,-130 Z'} fill={L.hairLight} opacity={0.95} />
        {['M100,-240 C60,-200 20,-160 -60,-112', 'M40,-252 C10,-210 -30,-170 -100,-110', 'M150,-200 C120,-170 90,-140 60,-118'].map((p, i) => <path key={i} d={p} fill="none" stroke={L.hairShade} strokeWidth={4.5} strokeLinecap="round" opacity={0.85} />)}
      </g>
      <path d={d} fill="none" stroke={INK7} strokeWidth={6.5} strokeLinejoin="round" />
    </g>
  );
};

export const Head7: React.FC<{
  id: string; L: Look7; expr: Expr; look?: P2; lit: Lit; flip?: boolean; neck?: string; neckShade?: string; layer?: 'back' | 'front' | 'all';
  blink?: number; talk?: number; wet?: boolean; noNeck?: boolean;
}> = ({ id, L, expr, look = [-6, 0], lit, flip, neck, neckShade, layer = 'all', blink = 0, talk = 0, wet, noNeck }) => {
  const showBack = layer !== 'front', showFront = layer !== 'back';
  const shadow = lit === 'near' ? SHADOW_NEAR_LIT : SHADOW_FAR_LIT;
  const baseLid = ({ downcast: 0.42, calmConcern: 0.18, neutral: 0.1, startled: 0, moved: 0.22, listen: 0.06, resolve: 0.2, worried: 0.04, smile: 0.24, laugh: 0.55, fakeSmile: 0.14, hesitant: 0.08, hurt: 0.32 } as Record<Expr, number>)[expr];
  const lid = Math.min(1, baseLid + (1 - baseLid) * blink);
  // brows: worried/moved = inner ends lifted, startled = both high, resolve = level & low
  const bIn = ({ worried: -76, moved: -78, startled: -84, listen: -70, calmConcern: -64, resolve: -60, neutral: -64, downcast: -60, smile: -66, laugh: -72, fakeSmile: -78, hesitant: -75, hurt: -82 } as Record<Expr, number>)[expr];
  const bOut = ({ worried: -54, moved: -52, startled: -76, listen: -60, calmConcern: -62, resolve: -60, neutral: -60, downcast: -50, smile: -62, laugh: -66, fakeSmile: -52, hesitant: -58, hurt: -48 } as Record<Expr, number>)[expr];
  const browC = L.hair === 'husbandGrey' || L.hair === 'bun' ? '#7a6f66' : L.hair === 'employeeShort' || L.hair === 'cap' ? '#1c110d' : L.hair === 'bob' ? '#5a2e1c' : '#2e1a13';
  const mouth = expr === 'smile' ? 'M-66,106 C-50,124 -20,128 8,108'
    : expr === 'laugh' ? 'M-68,102 C-46,98 -12,98 10,102 C2,142 -52,148 -68,102 Z'
    : expr === 'fakeSmile' ? 'M-62,113 C-46,119 -22,119 4,109'
    : expr === 'hesitant' ? 'M-52,114 C-42,109 -24,109 -14,113 C-22,121 -42,121 -52,114 Z'
    : expr === 'hurt' ? 'M-64,117 C-48,114 -26,113 -8,114 C-2,115 2,118 6,123'
    : expr === 'worried'
    ? 'M-70,114 C-56,108 -36,106 -16,108 C-6,109 2,112 8,117'
    : expr === 'calmConcern'
      ? 'M-66,112 C-48,110 -26,110 -2,111 C4,112 8,113 10,116'
      : expr === 'startled' ? 'M-46,112 C-40,104 -26,104 -20,112 C-26,122 -40,122 -46,112 Z'
      : expr === 'resolve' || expr === 'neutral' || expr === 'listen' ? 'M-62,114 C-46,113 -26,112 -6,113 C0,113 4,114 8,116'
      : 'M-64,116 C-48,112 -30,111 -12,113 C-4,114 2,117 6,121';
  const F = L.child ? FACE_CHILD : FACE, C = !!L.child;
  const nose = C ? 'translate(-48,30) scale(0.7) translate(48,-30)' : undefined, mth = C ? 'translate(-28,112) scale(0.8) translate(28,-118)' : undefined;
  return (
    <g transform={`${flip ? 'scale(-1,1) ' : ''}scale(1.03,0.97)`}>
      <clipPath id={`${id}_face`}><path d={F} /></clipPath>
      {showBack && L.hoodUp ? <path d="M-206,190 C-250,0 -232,-262 -36,-310 C130,-336 256,-224 246,-16 C242,90 218,180 186,230 L-176,230 Z" fill={L.hoodUp} stroke={INK7} strokeWidth={6} strokeLinejoin="round" /> : null}
      {showBack ? <Hair L={L} part="back" lit={lit} id={id} /> : null}
      {showBack && !noNeck ? <>
      {/* neck (legacy: head-attached; bodies now use NeckV9 anchored to the torso) */}
      <path d="M-58,120 C-56,190 -66,236 -82,276 L104,276 C90,232 84,190 90,110 Z" fill={neck ?? L.skin} />
      <path d={lit === 'near' ? 'M-58,120 C-56,190 -66,236 -82,276 L10,276 C0,230 -10,200 -16,160 Z' : 'M30,150 C40,200 60,240 104,276 L104,110 Z'} fill={neckShade ?? L.skinShade} opacity={0.85} />
      <path d="M-60,150 C-20,196 50,196 94,150 L94,110 L-60,110 Z" fill={L.skinDeep} opacity={0.55} />
      <path d="M-58,120 C-56,190 -66,236 -82,276 M90,110 C84,190 90,232 104,276" fill="none" stroke={INK7} strokeWidth={5.5} strokeLinecap="round" />
      </> : null}
      {showFront ? <>
      {/* near ear */}
      <g>
        <path d="M138,-24 C168,-40 190,-12 184,20 C178,50 162,64 140,58 Z" fill={L.skin} />
        <path d="M146,-8 C166,-14 174,6 168,24 C164,36 156,40 148,36" fill="none" stroke={L.skinDeep} strokeWidth={4} strokeLinecap="round" />
        {lit === 'far' ? <path d="M138,-24 C168,-40 190,-12 184,20 C178,50 162,64 140,58 Z" fill={L.skinShade} opacity={0.6} /> : null}
        <path d="M140,-24 C168,-40 190,-12 184,20 C178,50 162,64 142,58" fill="none" stroke={INK7} strokeWidth={5} strokeLinecap="round" />
        {L.earring ? <g><circle cx={160} cy={66} r={7} fill="#e3b45a" stroke={INK7} strokeWidth={2.5} /><circle cx={158} cy={64} r={2.2} fill="#fff6d8" /></g> : null}
      </g>
      {/* face base + designed shading */}
      <path d={F} fill={L.skin} />
      <g clipPath={`url(#${id}_face)`}>
        <path d={shadow} fill={L.skinShade} opacity={0.82} />
        {/* soft terminator bleed */}
        <path d={shadow} fill="none" stroke={L.skinShade} strokeWidth={18} opacity={0.25} />
        {/* eye sockets & under-brow occlusion */}
        <ellipse cx={-86} cy={-22} rx={34} ry={26} fill={L.skinShade} opacity={0.38} />
        <ellipse cx={40} cy={-26} rx={46} ry={30} fill={L.skinShade} opacity={lit === 'near' ? 0.16 : 0.34} />
        {/* cheek light planes */}

        <path d={lit === 'near' ? 'M-6,-196 C50,-200 110,-176 140,-130 C100,-150 50,-160 -6,-160 Z' : 'M-120,-150 C-90,-196 -40,-206 0,-200 C-40,-180 -80,-160 -110,-120 Z'} fill={L.skinLight} opacity={0.45} />
        {/* blush */}
        <filter id={`${id}_bl`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9" /></filter>
        <g filter={`url(#${id}_bl)`}>
          <path d={lit === 'near' ? 'M40,20 C80,6 124,20 140,56 C120,86 80,90 50,74 C30,60 26,34 40,20 Z' : 'M-120,10 C-90,-4 -56,8 -50,40 C-60,66 -96,74 -122,58 Z'} fill={L.skinLight} opacity={0.6} />
          <ellipse cx={70} cy={58} rx={40} ry={22} fill={L.blush} opacity={0.42} />
          <ellipse cx={-112} cy={54} rx={22} ry={18} fill={L.blush} opacity={0.32} />
          <path d={lit === 'near' ? 'M-60,-200 C-50,-120 -60,-40 -70,40 C-70,100 -40,150 0,196' : 'M90,-200 C110,-100 110,0 80,120'} fill="none" stroke={L.skinShade} strokeWidth={26} opacity={0.35} />
        </g>
        {/* jaw/chin underplane */}
        <path d="M-120,120 C-80,170 -20,196 40,184 C90,170 124,130 140,90 L200,240 L-200,240 Z" fill={L.skinDeep} opacity={0.32} />
        {/* hair cast shadow on forehead */}
        {L.hair !== 'husbandGrey' ? <path d="M180,-60 C150,-96 110,-112 70,-120 C30,-128 -20,-122 -60,-100 C-96,-80 -120,-50 -134,-10 L-200,-200 L200,-200 Z" fill={L.skinDeep} opacity={0.4} transform="translate(0,22)" /> : null}
      </g>
      {/* nose (3/4) */}
      <g transform={nose}>
      <path d="M-36,-14 C-44,10 -58,32 -66,48 C-70,58 -62,66 -50,64" fill="none" stroke={INK7} strokeWidth={4.5} strokeLinecap="round" />
      <path d="M-28,60 C-32,54 -40,54 -44,60" fill="none" stroke={INK7} strokeWidth={4} strokeLinecap="round" />
      <path d={lit === 'near' ? 'M-66,50 C-74,62 -70,74 -52,74 C-60,68 -62,60 -66,50 Z' : 'M-30,40 C-14,48 -10,64 -24,72 C-26,62 -26,52 -30,40 Z'} fill={L.skinDeep} opacity={0.6} />
      <path d="M-40,-6 C-46,14 -54,30 -60,42" fill="none" stroke={L.skinLight} strokeWidth={5} strokeLinecap="round" opacity={0.7} />
      </g>
      {/* eyes (child: larger, a little lower — the forehead grows, the face shortens) */}
      <Eye id={`${id}_eF`} cx={C ? -90 : -88} cy={C ? 2 : -10} w={C ? 54 : 46} h={C ? 50 : 42} look={[look[0] * 0.8, look[1]]} lid={lid} L={L} far />
      <Eye id={`${id}_eN`} cx={C ? 44 : 42} cy={C ? 0 : -12} w={C ? 82 : 72} h={C ? 58 : 48} look={look} lid={lid} L={L} />
      {/* brows */}
      <g transform={C ? 'translate(0,8)' : undefined}>
      <Brow x0={-52} y0={bIn + 2} x1={-122} y1={bOut + 6} arch={6} th={9 * (L.browK ?? 1) * (C ? 0.7 : 1)} c={browC} />
      <Brow x0={2} y0={bIn} x1={86} y1={bOut} arch={8} th={11 * (L.browK ?? 1) * (C ? 0.7 : 1)} c={browC} />
      </g>
      {expr !== 'downcast' ? <path d={`M-30,${bIn + 2} C-26,${bIn + 14} -24,${bIn + 22} -22,${bIn + 30}`} fill="none" stroke={L.skinDeep} strokeWidth={3} strokeLinecap="round" opacity={0.6} /> : null}
      <g transform={mth}>
      {/* mouth */}
      {L.mustache ? null : <path d="M-62,122 C-44,132 -20,134 -2,126 C-14,140 -46,142 -62,122 Z" fill={L.lip} opacity={0.55} />}
      {talk > 0.06 ? (
        <g>
          <path d={`M-62,112 C-44,${108 - talk * 4} -16,${108 - talk * 4} 4,114 C-6,${114 + talk * 26} -48,${114 + talk * 26} -62,112 Z`} fill="#4a1e22" stroke={INK7} strokeWidth={4.5} strokeLinejoin="round" />
          <path d={`M-48,${116 + talk * 16} C-36,${112 + talk * 10} -20,${112 + talk * 10} -10,${116 + talk * 16}`} fill="#b45a5c" opacity={0.8} />
        </g>
      ) : <g><path d={mouth} fill={expr === 'startled' || expr === 'hesitant' || expr === 'laugh' ? '#4a1e22' : 'none'} stroke={INK7} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        {expr === 'laugh' ? <><path d="M-62,104 C-40,101 -12,101 4,104 L2,114 C-20,112 -42,112 -60,114 Z" fill="#f8f4ee" /><path d="M-46,132 C-34,126 -16,126 -6,132" fill="#c86a6a" opacity={0.85} /></> : null}
        {expr === 'smile' || expr === 'laugh' ? <><path d="M14,38 C34,28 64,28 84,40" fill="none" stroke={L.skinDeep} strokeWidth={4} strokeLinecap="round" opacity={0.55} /><path d="M-118,36 C-104,30 -88,30 -76,36" fill="none" stroke={L.skinDeep} strokeWidth={3.5} strokeLinecap="round" opacity={0.45} /><path d="M10,96 C16,104 18,112 14,118" fill="none" stroke={L.skinDeep} strokeWidth={3.5} opacity={0.5} /></> : null}
        {expr === 'hurt' ? <path d="M-58,124 C-42,128 -22,128 -6,124" fill="none" stroke={L.skinDeep} strokeWidth={3} opacity={0.6} /> : null}</g>}
      </g>
      {wet ? <g><path d="M10,12 C30,20 54,20 72,10" fill="none" stroke="#ffffff" strokeWidth={4} opacity={0.75} strokeLinecap="round" /><path d="M-104,10 C-94,15 -80,15 -70,10" fill="none" stroke="#ffffff" strokeWidth={3} opacity={0.65} strokeLinecap="round" /></g> : null}
      <path d="M-50,136 C-38,142 -24,142 -14,138" fill="none" stroke={L.skinDeep} strokeWidth={3.5} strokeLinecap="round" opacity={0.7} />
      {L.beard ? <g>
        <path d="M-134,24 C-146,60 -140,100 -122,126 C-96,158 -58,180 -30,190 C-10,195 10,192 40,182 C90,156 126,112 144,60 C150,40 152,22 150,6 C134,52 112,84 84,104 C70,140 34,160 -16,160 C-56,158 -82,142 -98,110 C-112,84 -124,58 -134,24 Z" fill={L.beard} opacity={0.92} />
        <path d="M-134,24 C-146,60 -140,100 -122,126 C-96,158 -58,180 -30,190 C-10,195 10,192 40,182 C90,156 126,112 144,60 C150,40 152,22 150,6" fill="none" stroke={L.beard} strokeWidth={10} opacity={0.6} />
        {Array.from({ length: 22 }, (_, i) => { const a = -2.6 + i * 0.12, r = 150 + (i % 3) * 8; return <path key={i} d={`M${Math.cos(a + 1.6) * r * 0.9},${Math.sin(a + 1.6) * r * 0.55 + 60} l${(i % 2 ? 3 : -3)},8`} stroke="#000" strokeOpacity={0.25} strokeWidth={2.5} strokeLinecap="round" />; })}
        <path d="M-60,150 C-36,158 -8,158 14,150" fill="none" stroke="#000" strokeOpacity={0.2} strokeWidth={4} />
      </g> : null}
      {L.mustache ? (
        <g>
          <path d="M-74,98 C-62,86 -40,84 -24,90 C-10,85 4,88 10,98 C-2,96 -14,99 -24,101 C-40,97 -58,96 -74,98 Z" fill={L.hairShade} stroke={INK7} strokeWidth={3.5} strokeLinejoin="round" />
        </g>
      ) : null}
      {/* face outline */}
      <path d={F} fill="none" stroke={INK7} strokeWidth={6.5} strokeLinejoin="round" />
      <Hair L={L} part="front" lit={lit} id={id} />
      {L.hoodUp ? <g>
        <path d="M-206,170 C-250,-10 -228,-262 -34,-312 C132,-338 258,-224 246,-10 C242,80 226,150 204,186 L186,130 C202,0 172,-166 4,-214 C-140,-190 -168,-70 -170,150 Z" fill={L.hoodUp} stroke={INK7} strokeWidth={6} strokeLinejoin="round" />
        <path d="M-170,150 C-168,-70 -140,-190 4,-214 C172,-166 202,0 186,130" fill="none" stroke="#000" strokeOpacity={0.28} strokeWidth={16} />
        <path d="M-120,-270 C-40,-300 60,-300 140,-260" fill="none" stroke="#fff" strokeOpacity={0.14} strokeWidth={10} />
        <path d="M-150,40 C-160,120 -156,180 -150,230 M176,60 C186,130 184,190 176,236" fill="none" stroke="#e8e4dc" strokeWidth={5} strokeLinecap="round" />
      </g> : null}
      {L.mask ? <g>
        <path d="M-118,50 C-60,32 80,28 150,42 L152,138 C112,192 -40,204 -112,152 Z" fill={L.mask} />
        <path d="M-112,120 C-40,160 80,160 152,110 L152,138 C112,192 -40,204 -112,152 Z" fill="#000" opacity={0.14} />
        {[74, 100, 126].map((y) => <path key={y} d={`M-110,${y} C-40,${y - 10} 80,${y - 12} 150,${y - 4}`} fill="none" stroke="#000" strokeOpacity={0.16} strokeWidth={3} />)}
        <path d="M-118,50 C-60,32 80,28 150,42 L152,138 C112,192 -40,204 -112,152 Z" fill="none" stroke={INK7} strokeWidth={4.5} strokeLinejoin="round" />
        <path d="M150,46 C176,30 186,0 170,-18 M152,132 C186,110 192,60 176,40" fill="none" stroke="#e8ecee" strokeWidth={4} />
      </g> : null}
      {L.glasses ? (
        <g fill="none" stroke="#3a2a24" strokeWidth={4.5}>
          <path d="M8,-44 C30,-50 64,-50 80,-40 C86,-20 82,8 64,14 C40,20 14,16 6,4 C0,-12 2,-32 8,-44 Z" fill="#dfe9ee" fillOpacity={0.18} />
          <path d="M-110,-40 C-96,-46 -70,-46 -60,-38 C-58,-18 -62,6 -76,10 C-94,14 -108,8 -112,-4 C-116,-18 -114,-32 -110,-40 Z" fill="#dfe9ee" fillOpacity={0.18} />
          <path d="M-58,-30 C-40,-38 -10,-38 6,-32" />
          <path d="M82,-36 L150,-22" />
          <path d="M22,-42 L40,-30" stroke="#fff" strokeOpacity={0.6} strokeWidth={4} />
        </g>
      ) : null}
      {L.shield ? <g><rect x={-176} y={-176} width={380} height={420} rx={60} fill="#dff4ff" fillOpacity={0.14} stroke="#a8d4ee" strokeWidth={5} /><path d="M-150,-150 L-60,200" stroke="#ffffff" strokeOpacity={0.35} strokeWidth={14} /><rect x={-180} y={-196} width={388} height={30} rx={12} fill="#2a5aa8" stroke={INK7} strokeWidth={4} /></g> : null}
      </> : null}
    </g>
  );
};

// ---------------------------------------------------------------- HANDS
export const ClaspedHands: React.FC<{ x: number; y: number; rot?: number; s?: number; c: string; sh: string; lt: string }> = ({ x, y, rot = 0, s = 1, c, sh, lt }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    {/* under hand fingertips */}
    {[-30, -10, 10, 28].map((fx, i) => (
      <path key={i} d={`M${fx - 9},20 C${fx - 10},40 ${fx + 8},44 ${fx + 9},22 Z`} fill={c} stroke={INK7} strokeWidth={4} strokeLinejoin="round" />
    ))}
    {/* top hand */}
    <path d="M-60,-8 C-56,-36 -14,-46 24,-38 C48,-32 64,-14 60,8 C56,28 38,34 16,32 L-34,30 C-54,26 -64,10 -60,-8 Z" fill={c} />
    <path d="M-60,-8 C-58,10 -50,24 -34,30 L16,32 C38,34 56,28 60,8 C40,22 0,22 -40,10 C-50,6 -56,0 -60,-8 Z" fill={sh} />
    <path d="M-40,-30 C-10,-40 20,-38 40,-28" fill="none" stroke={lt} strokeWidth={6} strokeLinecap="round" opacity={0.8} />
    {[-24, -2, 20].map((kx, i) => <path key={i} d={`M${kx},${8 + i * 2} C${kx + 6},${14} ${kx + 4},${22} ${kx - 2},${28}`} fill="none" stroke={sh} strokeWidth={3.5} strokeLinecap="round" />)}
    {/* thumb */}
    <path d="M-58,-6 C-74,-18 -78,-40 -62,-46 C-50,-48 -42,-34 -40,-22" fill={c} stroke={INK7} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M-60,-8 C-56,-36 -14,-46 24,-38 C48,-32 64,-14 60,8 C56,28 38,34 16,32 L-34,30 C-54,26 -64,10 -60,-8 Z" fill="none" stroke={INK7} strokeWidth={5} strokeLinejoin="round" />
  </g>
);

/** Relaxed hand resting on a shoulder/knee, seen from above (fingers draping toward +y). */
export const RestHand: React.FC<{ x: number; y: number; rot?: number; s?: number; c: string; sh: string; lt: string }> = ({ x, y, rot = 0, s = 1, c, sh, lt }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    {[-26, -8, 10, 26].map((fx, i) => (
      <path key={i} d={`M${fx - 10},10 C${fx - 12},${44 + (i === 1 || i === 2 ? 10 : 0)} ${fx + 10},${48 + (i === 1 || i === 2 ? 10 : 0)} ${fx + 9},10 Z`} fill={c} stroke={INK7} strokeWidth={4} strokeLinejoin="round" />
    ))}
    <path d="M-40,-30 C-30,-46 20,-48 38,-34 C46,-20 44,4 36,16 L-38,16 C-46,2 -46,-18 -40,-30 Z" fill={c} />
    <path d="M-40,4 C-20,12 20,12 40,2 L36,16 L-38,16 Z" fill={sh} />
    <path d="M-28,-34 C-6,-40 18,-40 30,-32" fill="none" stroke={lt} strokeWidth={5} strokeLinecap="round" opacity={0.8} />
    <path d="M38,-20 C58,-12 62,8 50,20 C44,24 38,20 36,14" fill={c} stroke={INK7} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-40,-30 C-30,-46 20,-48 38,-34 C46,-20 44,4 36,16 L-38,16 C-46,2 -46,-18 -40,-30 Z" fill="none" stroke={INK7} strokeWidth={4.5} strokeLinejoin="round" />
  </g>
);

export const Shoe: React.FC<{ x: number; y: number; c: string; sh: string; flip?: boolean; w?: number }> = ({ x, y, c, sh, flip, w = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${(flip ? -1 : 1) * w},1)`}>
    <path d="M-34,-40 C-40,-12 -40,0 -30,6 L44,8 C62,8 70,-4 64,-16 C56,-30 30,-36 10,-44 C-6,-50 -26,-50 -34,-40 Z" fill={c} />
    <path d="M-36,-6 C0,-2 40,-2 66,-10 L64,0 C60,8 48,10 40,10 L-30,8 Z" fill={sh} />
    <path d="M-10,-40 C10,-38 30,-30 46,-22" fill="none" stroke="#ffffff" strokeOpacity={0.25} strokeWidth={5} strokeLinecap="round" />
    <path d="M-34,-40 C-40,-12 -40,0 -30,6 L44,8 C62,8 70,-4 64,-16 C56,-30 30,-36 10,-44 C-6,-50 -26,-50 -34,-40 Z" fill="none" stroke={INK7} strokeWidth={5} strokeLinejoin="round" />
  </g>
);

// ---------------------------------------------------------------- SEATED BODY
export interface Outfit7 {
  top: string; topShade: string; topLight: string; inner: string; innerShade: string;
  bottom: string; bottomShade: string; bottomLight: string; shoe: string; shoeShade: string; tie?: string; badge?: boolean;
  // V10 garment layers
  skirt?: string; skirtShade?: string; camo?: [string, string, string]; vest?: string; vestShade?: string; lanyard?: string; pressVest?: boolean;
  hood?: string; // V11: hoodie hood bunched around the neck + drawstrings
}
export const OUT_MARIA: Outfit7 = { top: '#5f8f86', topShade: '#36575a', topLight: '#8fb9a9', inner: '#efe2cc', innerShade: '#c0a990', bottom: '#2f3550', bottomShade: '#1c2036', bottomLight: '#4d5579', shoe: '#6b3d2a', shoeShade: '#3b2016' };
export const OUT_HUSBAND: Outfit7 = { top: '#c9b48c', topShade: '#8f7b5c', topLight: '#e6d6b0', inner: '#a9c4dc', innerShade: '#7a93ad', bottom: '#5b4636', bottomShade: '#3a2b21', bottomLight: '#7d6450', shoe: '#2c201b', shoeShade: '#160f0c' };
export const OUT_EMPLOYEE: Outfit7 = { top: '#eef0ee', topShade: '#aab5bd', topLight: '#ffffff', inner: '#eef0ee', innerShade: '#aab5bd', bottom: '#4a4f58', bottomShade: '#2c3038', bottomLight: '#6a707b', shoe: '#1c1716', shoeShade: '#0c0908', tie: '#7a2733', badge: true };

export interface Pose7 {
  hipL: P2; hipR: P2; kneeL: P2; kneeR: P2; ankleL: P2; ankleR: P2;
  shL: P2; shR: P2; elL: P2; elR: P2; wrL: P2; wrR: P2;
  headAt: P2; headTilt: number; lean?: number;
  hands: 'clasp' | 'kneeRest' | 'hang' | 'none' | 'free';
  armRBehind?: boolean; // right arm passes behind (around a partner)
  gestL?: HandPose; gestR?: HandPose;
}

export const SeatedPerson: React.FC<{
  id: string; x: number; y: number; s: number; L: Look7; O: Outfit7; pose: Pose7; expr: Expr; look?: P2;
  light: P2; headFlip?: boolean; afterTorso?: React.ReactNode; blink?: number; talk?: number; wet?: boolean; front?: React.ReactNode;
}> = ({ id, x, y, s, L, O, pose, expr, look, light, headFlip, afterTorso, blink = 0, talk = 0, wet, front }) => {
  const p0 = pose, HK = 0.9 * (L.headK ?? 1);
  const p = { ...p0, headAt: [p0.headAt[0], p0.headAt[1] + (0.9 - HK) * 190] as P2 };
  const lit: Lit = ((light[0] < 0) !== !!headFlip) ? 'far' : 'near';
  const sw = 5.5;
  const thigh = (h: P2, k: P2): TP[] => [[h[0], h[1], 58], [(h[0] + k[0]) / 2, (h[1] + k[1]) / 2, 55], [k[0], k[1], 46]];
  const shin = (k: P2, a: P2): TP[] => [[k[0], k[1], 46], [(k[0] * 0.6 + a[0] * 0.4), (k[1] * 0.6 + a[1] * 0.4), 40], [a[0], a[1], 28]];
  const fore = (e: P2, w: P2): TP[] => [[e[0], e[1], 30], [(e[0] + w[0]) / 2, (e[1] + w[1]) / 2, 27], [w[0], w[1], 22]];
  const sx = (p.shR[0] - p.shL[0]) / 2, cxT = (p.shR[0] + p.shL[0]) / 2, topY = Math.min(p.shL[1], p.shR[1]);
  const torso = `M${p.shL[0] - 18},${p.shL[1] + 20} C${p.shL[0] - 22},${topY - 34} ${cxT - sx * 0.8},${topY - 54} ${cxT - 62},${topY - 58} C${cxT - 40},${topY - 20} ${cxT + 40},${topY - 20} ${cxT + 62},${topY - 58} C${cxT + sx * 0.8},${topY - 54} ${p.shR[0] + 22},${topY - 34} ${p.shR[0] + 18},${p.shR[1] + 20} C${p.shR[0] + 30},${p.shR[1] + 140} ${p.hipR[0] + 40},${p.hipR[1] - 60} ${p.hipR[0] + 30},${p.hipR[1] + 10} L${p.hipL[0] - 30},${p.hipL[1] + 10} C${p.hipL[0] - 40},${p.hipL[1] - 60} ${p.shL[0] - 30},${p.shL[1] + 140} ${p.shL[0] - 18},${p.shL[1] + 20} Z`;
  const shadeSideX = light[0] < 0 ? 1 : -1; // torso side away from light
  const skinHand = { c: L.skin, sh: L.skinShade, lt: L.skinLight };
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {/* contact shadow on the floor */}
      <ellipse cx={0} cy={6} rx={230} ry={34} fill="#120c10" opacity={0.42} />
      <ellipse cx={-light[0] * 60} cy={10} rx={300} ry={46} fill="#120c10" opacity={0.16} />
      <g transform={`translate(${p.headAt[0]},${p.headAt[1]}) rotate(${p.headTilt}) scale(${HK})`}>
        <Head7 id={id} L={L} expr={expr} look={look} lit={lit} flip={headFlip} layer="back" noNeck />
      </g>
      <HoodBackV11 O={O} cx={cxT} topY={topY} />
      <NeckV9 id={id} L={L} headAt={p.headAt} tilt={p.headTilt} flip={headFlip} cx={cxT} topY={topY} shadeX={light[0] < 0 ? 1 : -1} k={HK} />
      {/* upper arms first: the torso's shoulder line overlaps their root */}
      <Tube pts={[[p.shL[0] + 10, p.shL[1] + 26, 38], [(p.shL[0] + p.elL[0]) / 2, (p.shL[1] + p.elL[1]) / 2 + 12, 35], [p.elL[0], p.elL[1], 30]]} fill={O.top} shade={O.topShade} light={O.topLight} L={light} sw={sw} />
      {p.armRBehind ? null : <Tube pts={[[p.shR[0] - 10, p.shR[1] + 26, 38], [(p.shR[0] + p.elR[0]) / 2, (p.shR[1] + p.elR[1]) / 2 + 12, 35], [p.elR[0], p.elR[1], 30]]} fill={O.top} shade={O.topShade} light={O.topLight} L={light} sw={sw} />}
      {/* torso */}
      <clipPath id={`${id}_torso`}><path d={torso} /></clipPath>
      <path d={torso} fill={O.top} />
      <g clipPath={`url(#${id}_torso)`}>
        <path d={`M${cxT + shadeSideX * 10},${topY - 80} C${cxT + shadeSideX * 70},${topY + 60} ${cxT + shadeSideX * 60},${p.hipL[1] - 80} ${cxT + shadeSideX * 90},${p.hipL[1] + 20} L${cxT + shadeSideX * 400},${p.hipL[1] + 20} L${cxT + shadeSideX * 400},${topY - 80} Z`} fill={O.topShade} opacity={0.9} />
        {/* inner blouse / shirt V */}
        <path d={`M${cxT - 52},${topY - 60} L${cxT},${topY + 70} L${cxT + 52},${topY - 60} Z`} fill={O.inner} />
        <path d={`M${cxT + shadeSideX * 2},${topY - 60} L${cxT},${topY + 70} L${cxT + shadeSideX * 52},${topY - 60} Z`} fill={O.innerShade} opacity={0.8} />
        {O.tie ? <path d={`M${cxT - 12},${topY - 46} L${cxT + 12},${topY - 46} L${cxT + 18},${topY + 120} L${cxT},${topY + 150} L${cxT - 18},${topY + 120} Z`} fill={O.tie} stroke={INK7} strokeWidth={3.5} /> : null}
        {/* cardigan/sweater front edges + folds */}
        <path d={`M${cxT - 52},${topY - 60} L${cxT - 4},${topY + 76} L${cxT - 10},${p.hipL[1]} M${cxT + 52},${topY - 60} L${cxT + 4},${topY + 76} L${cxT + 10},${p.hipL[1]}`} fill="none" stroke={O.topShade} strokeWidth={7} strokeLinecap="round" />
        {O.tie ? null : [0, 1, 2].map((i) => <circle key={i} cx={cxT - 16} cy={topY + 110 + i * 60} r={6} fill={O.topLight} stroke={INK7} strokeWidth={2.5} />)}
        <path d={`M${p.shL[0]},${topY + 30} C${cxT - 40},${topY + 60} ${cxT - 60},${topY + 120} ${cxT - 70},${topY + 180} M${p.shR[0] - 10},${topY + 40} C${cxT + 50},${topY + 80} ${cxT + 60},${topY + 140} ${cxT + 80},${topY + 200}`} fill="none" stroke={O.topShade} strokeWidth={5} strokeLinecap="round" opacity={0.7} />
        <path d={`M${cxT - shadeSideX * 120},${topY - 40} C${cxT - shadeSideX * 90},${topY - 52} ${cxT - shadeSideX * 50},${topY - 58} ${cxT - shadeSideX * 20},${topY - 56}`} fill="none" stroke={O.topLight} strokeWidth={9} strokeLinecap="round" opacity={0.8} />
        {O.badge ? (
          <g>
            <path d={`M${cxT - 46},${topY - 50} L${cxT - 36},${topY + 120} M${cxT + 46},${topY - 50} L${cxT + 30},${topY + 120}`} stroke="#2e5aa8" strokeWidth={7} fill="none" />
            <rect x={cxT - 44} y={topY + 116} width={84} height={58} rx={6} fill="#fbfbf6" stroke={INK7} strokeWidth={3.5} />
            <rect x={cxT - 36} y={topY + 126} width={22} height={26} rx={3} fill="#c9d3dc" />
            <path d={`M${cxT - 6},${topY + 132} L${cxT + 32},${topY + 132} M${cxT - 6},${topY + 146} L${cxT + 24},${topY + 146} M${cxT - 36},${topY + 162} L${cxT + 30},${topY + 162}`} stroke="#9aa6b2" strokeWidth={4} />
          </g>
        ) : null}
      </g>
      <path d={torso} fill="none" stroke={INK7} strokeWidth={sw} strokeLinejoin="round" />
      <CollarV9 O={O} cx={cxT} topY={topY} />
      <HoodV11 O={O} cx={cxT} topY={topY} />
      {afterTorso}
      {/* face + front hair over the neckline */}
      <g transform={`translate(${p.headAt[0]},${p.headAt[1]}) rotate(${p.headTilt}) scale(${HK})`}>
        <Head7 id={id} L={L} expr={expr} look={look} lit={lit} flip={headFlip} layer="front" blink={blink} talk={talk} wet={wet} noNeck />
      </g>
      {/* thighs then shins (shins are nearest to camera) */}
      <Tube pts={thigh(p.hipL, p.kneeL)} fill={O.bottom} shade={O.bottomShade} light={O.bottomLight} L={light} sw={sw} />
      <Tube pts={thigh(p.hipR, p.kneeR)} fill={O.bottom} shade={O.bottomShade} light={O.bottomLight} L={light} sw={sw} />
      <Shoe x={p.ankleL[0] - 8} y={p.ankleL[1] + 34} c={O.shoe} sh={O.shoeShade} flip />
      <Shoe x={p.ankleR[0] + 8} y={p.ankleR[1] + 34} c={O.shoe} sh={O.shoeShade} />
      <Tube pts={shin(p.kneeL, p.ankleL)} fill={O.bottom} shade={O.bottomShade} light={O.bottomLight} L={light} sw={sw}
        folds={`M${p.kneeL[0] - 20},${p.kneeL[1] + 40} q14,10 30,4 M${p.kneeL[0] - 14},${p.kneeL[1] + 80} q12,8 26,2`} />
      <Tube pts={shin(p.kneeR, p.ankleR)} fill={O.bottom} shade={O.bottomShade} light={O.bottomLight} L={light} sw={sw}
        folds={`M${p.kneeR[0] - 10},${p.kneeR[1] + 40} q14,10 30,4 M${p.kneeR[0] - 8},${p.kneeR[1] + 84} q12,8 26,2`} />
      {/* forearms + hands */}
      {p.hands !== 'none' ? <Tube pts={fore(p.elL, p.wrL)} fill={O.top} shade={O.topShade} light={O.topLight} L={light} sw={sw} /> : null}
      {p.hands !== 'none' && !p.armRBehind ? <Tube pts={fore(p.elR, p.wrR)} fill={O.top} shade={O.topShade} light={O.topLight} L={light} sw={sw} /> : null}
      {p.hands === 'clasp' ? <ClaspedHands x={(p.wrL[0] + p.wrR[0]) / 2} y={(p.wrL[1] + p.wrR[1]) / 2 + 10} rot={-4} {...skinHand} /> : null}
      {p.hands === 'hang' ? <ClaspedHands x={(p.wrL[0] + p.wrR[0]) / 2} y={(p.wrL[1] + p.wrR[1]) / 2 + 30} rot={84} s={0.95} {...skinHand} /> : null}
      {p.hands === 'kneeRest' ? <RestHand x={p.wrL[0]} y={p.wrL[1] + 6} rot={-20} {...skinHand} /> : null}
      {p.hands === 'free' ? <>
        <Hand7 x={p.wrL[0]} y={p.wrL[1] - 6} rot={(Math.atan2(p.wrL[1] - p.elL[1], p.wrL[0] - p.elL[0]) * 180) / Math.PI - 90} s={1.05} c={L.skin} sh={L.skinShade} lt={L.skinLight} pose={p.gestL ?? 'relax'} flip />
        <Hand7 x={p.wrR[0]} y={p.wrR[1] - 6} rot={(Math.atan2(p.wrR[1] - p.elR[1], p.wrR[0] - p.elR[0]) * 180) / Math.PI - 90} s={1.05} c={L.skin} sh={L.skinShade} lt={L.skinLight} pose={p.gestR ?? 'relax'} />
      </> : null}
      {front}
    </g>
  );
};

// ================================================================== V9 anatomy: torso-anchored neck + collar, organic hands
/** Head-local point → body space for a head drawn with translate(headAt) rotate(tilt) scale(0.9) + Head7's own flip/scale. */
export const headToBody = (headAt: P2, tilt: number, flip: boolean | undefined, x: number, y: number, k = 0.9): P2 => {
  const hx = (flip ? -1 : 1) * 1.03 * x * k, hy = 0.97 * y * k, a = (tilt * Math.PI) / 180;
  return [headAt[0] + Math.cos(a) * hx - Math.sin(a) * hy, headAt[1] + Math.sin(a) * hx + Math.cos(a) * hy];
};
/** Neck anchored to the collar (never rotates out of the shirt): top follows the jaw, base sits inside the neckline.
 *  Includes side shade (away from the light) and a soft shadow under the jaw. Draw BEFORE the torso. */
export const NeckV9: React.FC<{ id: string; L: Look7; headAt: P2; tilt: number; flip?: boolean; cx: number; topY: number; shadeX: number; k?: number }> = ({ id, L, headAt, tilt, flip, cx, topY, shadeX, k = 0.9 }) => {
  let a = headToBody(headAt, tilt, flip, -54, 128, k), b = headToBody(headAt, tilt, flip, 86, 120, k);
  if (a[0] > b[0]) [a, b] = [b, a];
  const chin = headToBody(headAt, tilt, flip, 14, 150, k), top = headToBody(headAt, tilt, flip, 14, 60, k);
  const my = (Math.min(a[1], b[1]) + topY) / 2;
  const d = `M${a[0]},${a[1]} C${a[0] - 2},${my} ${cx - 58},${topY - 46} ${cx - 70},${topY - 4} L${cx + 70},${topY - 4} C${cx + 58},${topY - 46} ${b[0] + 2},${my} ${b[0]},${b[1]} Q${top[0]},${top[1]} ${a[0]},${a[1]} Z`;
  const mx = (a[0] + b[0]) / 2;
  return (
    <g>
      <clipPath id={`${id}_nk`}><path d={d} /></clipPath>
      <path d={d} fill={L.skin} />
      <g clipPath={`url(#${id}_nk)`}>
        <path d={`M${mx + shadeX * 6},${top[1]} C${mx + shadeX * 20},${my} ${mx + shadeX * 10},${topY - 30} ${mx + shadeX * 30},${topY} L${mx + shadeX * 200},${topY} L${mx + shadeX * 200},${top[1]} Z`} fill={L.skinShade} opacity={0.78} />
        <ellipse cx={chin[0]} cy={chin[1] + 4} rx={92} ry={44} fill={L.skinDeep} opacity={0.5} transform={`rotate(${tilt},${chin[0]},${chin[1]})`} />
        <ellipse cx={chin[0]} cy={chin[1] - 6} rx={70} ry={26} fill={L.skinDeep} opacity={0.35} transform={`rotate(${tilt},${chin[0]},${chin[1]})`} />
      </g>
      <path d={`M${a[0]},${a[1]} C${a[0] - 2},${my} ${cx - 58},${topY - 46} ${cx - 70},${topY - 4} M${b[0]},${b[1]} C${b[0] + 2},${my} ${cx + 58},${topY - 46} ${cx + 70},${topY - 4}`} fill="none" stroke={INK7} strokeWidth={5.5} strokeLinecap="round" />
    </g>
  );
};
/** Shirt collar band hugging the neck base (draw AFTER the torso): rib band + contact shadow on the neck. */
/** Hood lying BEHIND the neck (draw before NeckV9): the neck emerges from the hood opening, so the head never floats. */
export const HoodBackV11: React.FC<{ O: Outfit7; cx: number; topY: number }> = ({ O, cx, topY }) => O.hood ? (
  <g>
    <path d={`M${cx - 112},${topY + 10} C${cx - 122},${topY - 92} ${cx - 66},${topY - 128} ${cx},${topY - 128} C${cx + 66},${topY - 128} ${cx + 122},${topY - 92} ${cx + 112},${topY + 10} Z`} fill={O.hood} stroke={INK7} strokeWidth={5} strokeLinejoin="round" />
    <path d={`M${cx - 80},${topY} C${cx - 84},${topY - 70} ${cx - 44},${topY - 104} ${cx},${topY - 104} C${cx + 44},${topY - 104} ${cx + 84},${topY - 70} ${cx + 80},${topY} Z`} fill="#000" opacity={0.32} />
  </g>
) : null;
/** Hood front details (draw after the collar): drawstrings and the folded hood edges resting on the shoulders. */
export const HoodV11: React.FC<{ O: Outfit7; cx: number; topY: number }> = ({ O, cx, topY }) => O.hood ? (
  <g>
    {[-1, 1].map((sd) => <path key={sd} d={`M${cx + sd * 66},${topY - 56} C${cx + sd * 96},${topY - 60} ${cx + sd * 112},${topY - 34} ${cx + sd * 110},${topY - 6}`} fill="none" stroke={O.hood} strokeWidth={16} strokeLinecap="round" />)}
    {[-1, 1].map((sd) => <path key={`o${sd}`} d={`M${cx + sd * 66},${topY - 64} C${cx + sd * 100},${topY - 68} ${cx + sd * 120},${topY - 38} ${cx + sd * 118},${topY - 4}`} fill="none" stroke={INK7} strokeWidth={4} strokeLinecap="round" />)}
    {[-22, 22].map((dx, i) => <g key={i}><path d={`M${cx + dx},${topY - 26} C${cx + dx * 1.15},${topY + 40} ${cx + dx * 0.9},${topY + 100} ${cx + dx * 1.05},${topY + 140}`} fill="none" stroke="#e8e4da" strokeWidth={5} strokeLinecap="round" /><rect x={cx + dx * 1.05 - 4} y={topY + 136} width={8} height={16} rx={3} fill="#c8c0b0" stroke={INK7} strokeWidth={2} /></g>)}
  </g>
) : null;
export const CollarV9: React.FC<{ O: Outfit7; cx: number; topY: number; vneck?: boolean }> = ({ O, cx, topY }) => {
  const A = `M${cx - 64},${topY - 58} C${cx - 42},${topY - 18} ${cx + 42},${topY - 18} ${cx + 64},${topY - 58}`;
  const band = `${A} L${cx + 76},${topY - 52} C${cx + 50},${topY - 2} ${cx - 50},${topY - 2} ${cx - 76},${topY - 52} Z`;
  return (
    <g>
      <path d={`M${cx - 60},${topY - 64} C${cx - 40},${topY - 26} ${cx + 40},${topY - 26} ${cx + 60},${topY - 64}`} fill="none" stroke="#000" strokeOpacity={0.22} strokeWidth={10} strokeLinecap="round" />
      <path d={band} fill={O.topShade} />
      <path d={`M${cx - 70},${topY - 52} C${cx - 46},${topY - 8} ${cx + 46},${topY - 8} ${cx + 70},${topY - 52}`} fill="none" stroke={O.topLight} strokeWidth={3} opacity={0.6} />
      <path d={band} fill="none" stroke={INK7} strokeWidth={4.5} strokeLinejoin="round" />
    </g>
  );
};
export type HandPose = 'relax' | 'open' | 'point' | 'fist' | 'hold';
/** Organic hand: palm + 4 fingers + thumb, oriented along the forearm (rot = forearm direction, deg, 0 = down). */
export const Hand7: React.FC<{ x: number; y: number; rot: number; s?: number; c: string; sh: string; lt?: string; pose?: HandPose; flip?: boolean; f?: number }> = ({ x, y, rot, s = 1, c, sh, lt, pose = 'relax', flip }) => {
  const ink = { stroke: INK7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
  const thumbA = pose === 'open' ? -40 : pose === 'point' ? -20 : pose === 'fist' || pose === 'hold' ? 24 : -10;
  // closed shapes (relax / hold / fist): one mitten silhouette with finger bumps + separation creases → reads as a hand, never as claws
  if (pose === 'relax' || pose === 'hold' || pose === 'fist') {
    const len = pose === 'relax' ? 34 : pose === 'hold' ? 18 : 10, curl = pose === 'relax' ? 6 : 12;
    const tipY = 40 + len;
    const d = `M-27,0 C-29,-8 25,-10 27,0 C29,16 29,${tipY - 18} 27,${tipY - 8} C26,${tipY + 2} 18,${tipY + 4} 14,${tipY - 2} C11,${tipY + 6} 2,${tipY + 7} -1,${tipY} C-4,${tipY + 7} -13,${tipY + 6} -15,${tipY - 1} C-19,${tipY + 4} -27,${tipY} -28,${tipY - 10} C-30,${tipY - 24} -30,14 -27,0 Z`;
    return (
      <g transform={`translate(${x},${y}) rotate(${rot}) scale(${(flip ? -1 : 1) * s},${s})`}>
        <path d={d} fill={c} />
        <path d={`M-28,${tipY - 16} C-14,${tipY - 6} 14,${tipY - 6} 28,${tipY - 16} L27,${tipY - 8} C26,${tipY + 2} 18,${tipY + 4} 14,${tipY - 2} C11,${tipY + 6} 2,${tipY + 7} -1,${tipY} C-4,${tipY + 7} -13,${tipY + 6} -15,${tipY - 1} C-19,${tipY + 4} -27,${tipY} -28,${tipY - 10} Z`} fill={sh} opacity={0.7} />
        {[-15, -1, 14].map((fx) => <path key={fx} d={`M${fx},${tipY - 2} L${fx + curl * 0.1},${tipY - 16 - len * 0.25}`} fill="none" {...ink} stroke={sh} strokeWidth={3} />)}
        {pose !== 'relax' ? <path d={`M-22,${tipY - 14} C-8,${tipY - 20} 8,${tipY - 20} 22,${tipY - 14}`} stroke={sh} strokeWidth={3} fill="none" /> : null}
        {lt ? <path d="M-16,6 C-6,2 8,2 16,6" fill="none" stroke={lt} strokeWidth={4} strokeLinecap="round" opacity={0.7} /> : null}
        <path d={d} fill="none" {...ink} strokeWidth={4.2} />
        <g transform={`translate(25,14) rotate(${thumbA})`}><path d="M-7,-2 C-9,12 -8,24 -2,30 C4,34 9,28 8,20 C8,10 8,2 6,-4 Z" fill={c} {...ink} strokeWidth={3.6} /></g>
      </g>
    );
  }
  const F = pose === 'open' ? [[-20, 42, -12], [-7, 48, -4], [7, 46, 4], [20, 38, 12]] : [[-20, 16, 12], [-7, 52, -3], [7, 16, 14], [20, 14, 16]];
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${(flip ? -1 : 1) * s},${s})`}>
      {F.map(([fx, len, a], i) => <g key={i} transform={`translate(${fx},34) rotate(${a})`}><rect x={-7.5} y={-6} width={15} height={len + 6} rx={7.5} fill={c} {...ink} strokeWidth={3.6} /></g>)}
      <path d="M-27,0 C-29,-8 25,-10 27,0 C29,14 29,30 25,40 C14,46 -14,46 -25,40 C-30,28 -30,14 -27,0 Z" fill={c} />
      <path d="M-26,28 C-12,36 12,36 26,26 C27,32 26,38 25,40 C14,46 -14,46 -25,40 Z" fill={sh} opacity={0.7} />
      <path d="M-27,0 C-29,-8 25,-10 27,0 C29,14 29,30 25,40 C14,46 -14,46 -25,40 C-30,28 -30,14 -27,0 Z" fill="none" {...ink} strokeWidth={4.2} />
      <g transform={`translate(25,12) rotate(${thumbA})`}><path d="M-7,-2 C-9,12 -8,26 -2,32 C4,36 9,30 8,22 C8,10 8,2 6,-4 Z" fill={c} {...ink} strokeWidth={3.6} /></g>
    </g>
  );
};
