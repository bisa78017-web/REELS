// Cien Mil — flat 2D vector toolkit (characters, props, helpers). Matches the reference: flat vector cartoon, thick ink outlines.
import React from "react";
import W from "../../public/cm_words.json";

export const INK = "#231c22";
export const LIMB = "#2a1f1c";
export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const ramp = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const smooth = (k: number) => k * k * (3 - 2 * k);
export const eio = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
export const back = (k: number, s = 1.9) => 1 + (s + 1) * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2);
export const sr = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const lerpColor = (a: string, b: string, k: number) => {
  const p = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return "#" + A.map((v, i) => Math.round(lerp(v, B[i], k)).toString(16).padStart(2, "0")).join("");
};
export const words = (W as { words: { w: string; a: number; b: number }[] }).words;
// is the voice currently inside a word (used to animate talking mouths)
export const speaking = (t: number) => words.some((w) => t >= w.a && t < w.b - 0.03);

// ---------- camera ----------
export type Key = [number, number, number, number]; // t, cx, cy, zoom
export const camAt = (t: number, keys: Key[]) => {
  if (t <= keys[0][0]) return keys[0];
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (t <= b[0]) { const k = eio(ramp(t, a[0], b[0])); return [t, lerp(a[1], b[1], k), lerp(a[2], b[2], k), lerp(a[3], b[3], k)] as Key; }
  }
  return keys[keys.length - 1];
};
export const Cam: React.FC<{ t: number; keys: Key[]; children: React.ReactNode; shake?: number }> = ({ t, keys, children, shake = 0 }) => {
  const [, cx, cy, z] = camAt(t, keys);
  const dx = Math.sin(t * 1.3) * 1.2 + (shake ? Math.sin(t * 90) * shake : 0), dy = Math.cos(t * 1.1) * 1.0;
  return <g transform={`translate(${360 + dx},${640 + dy}) scale(${z}) translate(${-cx},${-cy})`}>{children}</g>;
};

// ---------- characters ----------
export type Eyes = "open" | "dot" | "happy" | "closed" | "half" | "squint" | "wide" | "down" | "line";
export type Mouth = "smile" | "grin" | "o" | "bigo" | "frown" | "wavy" | "flat" | "teeth" | "smirk" | "laugh";
export type Brows = "none" | "angry" | "worried" | "up" | "flat";
export type Who = "marcos" | "pablo" | "hat" | "girl" | "girl2" | "ymarcos" | "ypablo";
export type GuyP = {
  who: Who; x: number; y: number; s?: number; t: number;
  eyes?: Eyes; mouth?: Mouth; brows?: Brows; look?: [number, number]; talk?: boolean;
  armL?: [number, number]; armR?: [number, number]; legs?: "stand" | "walk" | "none" | "ride" | "pedal";
  walk?: number; flip?: boolean; sweat?: boolean; blue?: number; party?: boolean; lean?: number; seed?: number; noBlink?: boolean;
  children?: React.ReactNode; // drawn in local space after the body (held props)
};

const BODY: Record<Who, { fill: string; dark: string; kind: string }> = {
  marcos: { fill: "#f4c22c", dark: "#d29e16", kind: "sweater" },
  ymarcos: { fill: "#c9a956", dark: "#a5863a", kind: "sweater" },
  pablo: { fill: "#24418f", dark: "#172c66", kind: "shirt" },
  ypablo: { fill: "#4a5068", dark: "#2b3047", kind: "stripes" },
  hat: { fill: "#1d1b22", dark: "#000", kind: "suit" },
  girl: { fill: "#46ad68", dark: "#2f8a4f", kind: "sweater" },
  girl2: { fill: "#4b9be0", dark: "#2c74b6", kind: "sweater" },
};

const Eye: React.FC<{ kind: Eyes; side: number; look: [number, number]; glasses: boolean; skin: string }> = ({ kind, side, look, glasses, skin }) => {
  const [lx, ly] = look; const sw = 5.5;
  const ring = glasses ? <circle r={17} fill="none" stroke={INK} strokeWidth={6} /> : null;
  let inner: React.ReactNode = null;
  switch (kind) {
    case "dot": inner = <ellipse cx={lx * 0.5} cy={ly * 0.5} rx={6} ry={8.5} fill={INK} />; break;
    case "open": inner = glasses ? <circle cx={lx} cy={ly} r={7} fill={INK} /> : <><circle r={13} fill="#fff" stroke={INK} strokeWidth={sw} /><circle cx={lx * 0.8} cy={ly * 0.8} r={6} fill={INK} /></>; break;
    case "wide": inner = <><circle r={glasses ? 12 : 16} fill="#fff" stroke={INK} strokeWidth={sw} /><circle cx={lx * 0.6} cy={ly * 0.6} r={4.5} fill={INK} /></>; break;
    case "happy": inner = <path d="M-9,5 Q0,-9 9,5" fill="none" stroke={INK} strokeWidth={sw} strokeLinecap="round" />; break;
    case "closed": inner = <path d="M-9,-1 Q0,8 9,-1" fill="none" stroke={INK} strokeWidth={sw} strokeLinecap="round" />; break;
    case "line": inner = <path d="M-10,1 L10,1" fill="none" stroke={INK} strokeWidth={sw} strokeLinecap="round" />; break;
    case "squint": inner = <path d={side < 0 ? "M-8,-7 L6,0 L-8,7" : "M8,-7 L-6,0 L8,7"} fill="none" stroke={INK} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />; break;
    case "half": case "down": {
      const py = kind === "down" ? 6 : 3;
      inner = <>
        {!glasses && <circle r={13} fill="#fff" stroke={INK} strokeWidth={sw} />}
        <circle cx={lx * 0.7} cy={py} r={6} fill={INK} />
        <path d={glasses ? "M-14,-1 A14,14 0 0 1 14,-1 Z" : "M-13,-1 A13,13 0 0 1 13,-1 Z"} fill={skin} />
        <path d="M-14,-1 L14,-1" stroke={INK} strokeWidth={sw} strokeLinecap="round" />
      </>; break;
    }
  }
  return <g transform={`translate(${side * 21},-2)`}>{inner}{ring}</g>;
};

const MouthG: React.FC<{ kind: Mouth; open: number }> = ({ kind, open }) => {
  const sw = 5.5;
  if (open > 0) return <ellipse cx={0} cy={28} rx={8 + open * 2} ry={4 + open * 6} fill="#3a1218" stroke={INK} strokeWidth={3} />;
  switch (kind) {
    case "smile": return <path d="M-13,22 Q0,34 13,22" fill="none" stroke={INK} strokeWidth={sw} strokeLinecap="round" />;
    case "smirk": return <path d="M-9,27 Q5,31 15,21" fill="none" stroke={INK} strokeWidth={sw} strokeLinecap="round" />;
    case "flat": return <path d="M-9,27 L9,27" fill="none" stroke={INK} strokeWidth={sw} strokeLinecap="round" />;
    case "frown": return <path d="M-12,31 Q0,20 12,31" fill="none" stroke={INK} strokeWidth={sw} strokeLinecap="round" />;
    case "wavy": return <path d="M-14,27 q3.5,-5 7,0 t7,0 t7,0 t7,0" fill="none" stroke={INK} strokeWidth={4.5} strokeLinecap="round" />;
    case "o": return <ellipse cx={0} cy={28} rx={6} ry={8} fill="#3a1218" stroke={INK} strokeWidth={3} />;
    case "bigo": return <ellipse cx={0} cy={29} rx={10} ry={13} fill="#3a1218" stroke={INK} strokeWidth={3.5} />;
    case "grin": case "laugh": return <g>
      <path d="M-20,17 Q0,52 20,17 Z" fill="#3a1218" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M-16,19 L16,19 L14,25 L-14,25 Z" fill="#fff" />
      <ellipse cx={0} cy={36} rx={8} ry={4} fill="#e0545f" />
    </g>;
    case "teeth": return <g>
      <rect x={-19} y={15} width={38} height={24} rx={7} fill="#fff" stroke={INK} strokeWidth={4.5} />
      <path d="M-19,27 L19,27 M-9,15 L-9,39 M0,15 L0,39 M9,15 L9,39" stroke={INK} strokeWidth={3} />
    </g>;
  }
  return null;
};

const Arm: React.FC<{ sx: number; sy: number; hx: number; hy: number; side: number; w?: number }> = ({ sx, sy, hx, hy, side, w = 10 }) => {
  const mx = (sx + hx) / 2, my = (sy + hy) / 2, dx = hx - sx, dy = hy - sy, L = Math.hypot(dx, dy) || 1;
  const bend = Math.max(0, 95 - L) * 0.45 + 10; // shorter reach => more elbow bend
  let px = -dy / L, py = dx / L; if (px * side < 0 || (Math.abs(px) < 0.2 && py < 0)) { px = -px; py = -py; }
  const cx = mx + px * bend, cy = my + py * bend;
  return <g>
    <path d={`M${sx},${sy} Q${cx},${cy} ${hx},${hy}`} fill="none" stroke={LIMB} strokeWidth={w} strokeLinecap="round" />
    <circle cx={hx} cy={hy} r={w * 1.05} fill={LIMB} />
  </g>;
};

const Hair: React.FC<{ who: Who }> = ({ who }) => {
  if (who === "marcos" || who === "ymarcos") return <g>
    <path d="M-60,-2 C-66,-62 -20,-78 14,-70 C52,-64 66,-34 60,-6 C44,-30 18,-38 -6,-34 C-24,-31 -40,-22 -48,-6 Z" fill="#5d3a1f" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-30,-56 C-14,-64 10,-64 26,-58" fill="none" stroke="#8a5a32" strokeWidth={6} strokeLinecap="round" />
  </g>;
  if (who === "pablo" || who === "ypablo") return <g>
    <path d="M-60,-6 C-64,-60 -18,-76 16,-70 C54,-64 68,-36 61,-4 C52,-22 40,-30 20,-30 C-4,-30 -30,-26 -52,-10 Z" fill="#f2c84b" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-40,-36 C-28,-52 -8,-56 8,-54 M-18,-30 C-8,-44 14,-48 30,-44 M18,-62 C34,-60 46,-50 52,-40" fill="none" stroke="#c99a26" strokeWidth={3.5} strokeLinecap="round" />
    <path d="M22,-70 C30,-80 42,-80 46,-74" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
  </g>;
  if (who === "girl" || who === "girl2") return <g>
    <path d="M-62,10 C-70,-60 -20,-78 10,-72 C56,-66 72,-30 62,12 C58,-8 52,-22 40,-32 C20,-30 -10,-30 -40,-26 C-52,-14 -56,-2 -62,10 Z" fill={who === "girl" ? "#8a4a22" : "#3b2a20"} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  </g>;
  return null;
};

const TopHat: React.FC = () => <g>
  <path d="M-44,-118 L-40,-46 L40,-46 L44,-118 Z" fill="#232129" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <path d="M-36,-110 L-33,-56" stroke="#4a4752" strokeWidth={6} strokeLinecap="round" />
  <rect x={-41} y={-62} width={82} height={12} fill="#111" />
  <ellipse cx={0} cy={-46} rx={66} ry={11} fill="#232129" stroke={INK} strokeWidth={6} />
</g>;

const PartyHat: React.FC<{ c: string }> = ({ c }) => <g transform="translate(14,-52) rotate(12)">
  <path d="M-26,0 L0,-62 L26,0 Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  <path d="M-17,-20 L14,-28 M-9,-40 L8,-44" stroke="#fff" strokeWidth={5} />
  <circle cy={-64} r={8} fill="#ffd23f" stroke={INK} strokeWidth={4} />
</g>;

const Sweat: React.FC<{ t: number }> = ({ t }) => {
  const k = (t * 0.45) % 1; const y = -40 + k * 30;
  return <g transform={`translate(52,${y})`} opacity={k < 0.85 ? 1 : (1 - k) / 0.15}>
    <path d="M0,-12 C6,-2 9,4 9,8 A9,9 0 0 1 -9,8 C-9,4 -6,-2 0,-12 Z" fill="#7cc8f2" stroke={INK} strokeWidth={3.5} />
    <ellipse cx={-3} cy={6} rx={2.4} ry={3.2} fill="#fff" />
  </g>;
};

export const Guy: React.FC<GuyP> = (p) => {
  const { who, t, s = 1, seed = 0 } = p;
  const B = BODY[who]; const hat = who === "hat";
  const legL = hat ? 175 : 85;
  const bodyTop = hat ? -352 : -202, bodyBot = hat ? -160 : -74, bw = hat ? 50 : 56;
  const headY = hat ? -398 : -250; const shY = hat ? -318 : -172;
  const breath = Math.sin(t * 2.3 + seed) * 0.012;
  // blink
  const bt = (t + seed * 0.7) % 3.4; const blink = !p.noBlink && bt < 0.1;
  let eyes: Eyes = p.eyes ?? (hat || who.startsWith("girl") ? "dot" : "open");
  if (blink && (eyes === "open" || eyes === "dot" || eyes === "wide")) eyes = "line";
  const mouthOpen = p.talk && speaking(t) ? (Math.sin(t * 26 + seed) * 0.5 + 0.5) : 0;
  const skin = p.blue ? lerpColor("#fdfdfd", "#a8cff0", p.blue) : "#fdfdfd";
  const glasses = who === "marcos" || who === "ymarcos";
  const look = p.look ?? [0, 0];
  // legs
  const legs = p.legs ?? "stand";
  const ph = p.walk ?? 0;
  const foot = (side: number) => {
    if (legs === "walk") { const q = ph + (side > 0 ? Math.PI : 0); return [side * 10 + Math.sin(q) * 26, -Math.max(0, -Math.cos(q)) * 12]; }
    return [side * 26, 0];
  };
  const hipX = hat ? 16 : 20;
  const legSvg = legs === "none" ? null : legs === "ride" || legs === "pedal" ? [-1, 1].map((sd) => {
    const q = t * 7 + (sd > 0 ? Math.PI : 0); const px = legs === "pedal" ? Math.cos(q) * 16 : 0, py = legs === "pedal" ? Math.sin(q) * 16 : 0;
    const kx = sd * 34 + 30 + px * 0.4, ky = -88 + py * 0.3; const fx = 26 + px + sd * 8, fy = -14 + py;
    return <g key={sd}><path d={`M${sd * hipX},${-legL} L${kx},${ky} L${fx},${fy}`} fill="none" stroke={LIMB} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx={fx + 8} cy={fy + 3} rx={14} ry={7.5} fill={LIMB} /></g>;
  }) : [-1, 1].map((sd) => {
    const [fx, fy] = foot(sd);
    return <g key={sd}><path d={`M${sd * hipX},${-legL} L${fx},${fy - 6}`} fill="none" stroke={LIMB} strokeWidth={hat ? 10 : 9} strokeLinecap="round" />
      <ellipse cx={fx + sd * 8} cy={fy - 5} rx={15} ry={7.5} fill={who === "ymarcos" ? "#e08a6a" : who === "ypablo" ? "#f2f2f2" : LIMB} stroke={who === "ypablo" || who === "ymarcos" ? INK : "none"} strokeWidth={3} /></g>;
  });
  const shadow = legs === "none" ? null : <ellipse cx={0} cy={2} rx={hat ? 70 : 62} ry={9} fill="#000" opacity={0.13} />;
  const armL = p.armL ?? (hat ? [-62, -200] : [-74, -96]);
  const armR = p.armR ?? (hat ? [62, -200] : [74, -96]);
  const bodyH = bodyBot - bodyTop;
  const clipId = `stripes-${who}`;
  return (
    <g transform={`translate(${p.x},${p.y}) scale(${(p.flip ? -1 : 1) * s},${s})`}>
      {shadow}
      {legSvg}
      <g transform={`rotate(${p.lean ?? 0},0,${bodyBot}) translate(0,${bodyBot}) scale(1,${1 + breath}) translate(0,${-bodyBot})`}>
        {/* body */}
        <rect x={-bw} y={bodyTop} width={bw * 2} height={bodyH} rx={bw * 0.92} fill={B.fill} stroke={INK} strokeWidth={6.5} />
        {B.kind === "stripes" && <g>
          <clipPath id={clipId}><rect x={-bw} y={bodyTop} width={bw * 2} height={bodyH} rx={bw * 0.92} /></clipPath>
          <g clipPath={`url(#${clipId})`}>{Array.from({ length: 9 }, (_, i) => <rect key={i} x={-bw} y={bodyTop + 30 + i * 13} width={bw * 2} height={6.5} fill="#22263a" />)}</g>
          <rect x={-bw} y={bodyTop} width={bw * 2} height={bodyH} rx={bw * 0.92} fill="none" stroke={INK} strokeWidth={6.5} />
        </g>}
        {B.kind === "sweater" && <g>
          <path d={`M${-bw + 14},${bodyBot - 16} L${bw - 14},${bodyBot - 16}`} stroke={B.dark} strokeWidth={5} strokeLinecap="round" />
          {[-30, -15, 0, 15, 30].map((x) => <path key={x} d={`M${x},${bodyBot - 14} L${x},${bodyBot - 4}`} stroke={B.dark} strokeWidth={3} />)}
          <ellipse cx={0} cy={bodyTop + 14} rx={34} ry={10} fill={B.dark} stroke={INK} strokeWidth={4} />
        </g>}
        {B.kind === "shirt" && <g>
          <path d={`M-22,${bodyTop + 8} L0,${bodyTop + 30} L22,${bodyTop + 8}`} fill="#3a5cb0" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          {[48, 74, 100].map((d) => <circle key={d} cx={0} cy={bodyTop + d} r={3.6} fill="#e9eefc" />)}
          <path d={`M0,${bodyTop + 30} L0,${bodyBot - 6}`} stroke={B.dark} strokeWidth={3} />
        </g>}
        {B.kind === "suit" && <g>
          <path d={`M-18,${bodyTop + 10} L0,${bodyTop + 80} L18,${bodyTop + 10}`} fill="#121117" stroke="#3d3a46" strokeWidth={3} strokeLinejoin="round" />
          {[60, 100, 140].map((d) => <circle key={d} cx={0} cy={bodyTop + d} r={4.5} fill="#e9b93a" stroke={INK} strokeWidth={1.5} />)}
          <g transform={`translate(0,${bodyTop + 12})`}>
            <path d="M0,0 L-24,-12 L-24,12 Z M0,0 L24,-12 L24,12 Z" fill="#e0262f" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
            <circle r={6} fill="#e0262f" stroke={INK} strokeWidth={3.5} />
          </g>
        </g>}
        {/* gloss */}
        <path d={`M${-bw + 16},${bodyTop + 40} Q${-bw + 10},${(bodyTop + bodyBot) / 2} ${-bw + 18},${bodyBot - 30}`} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={9} strokeLinecap="round" />
        {/* arms */}
        <Arm sx={-bw + 8} sy={shY} hx={armL[0]} hy={armL[1]} side={-1} w={hat ? 10 : 9.5} />
        <Arm sx={bw - 8} sy={shY} hx={armR[0]} hy={armR[1]} side={1} w={hat ? 10 : 9.5} />
        {/* head */}
        <g transform={`translate(0,${headY + Math.sin(t * 2.3 + seed) * 1.2})`}>
          <circle r={hat ? 56 : 60} fill={skin} stroke={INK} strokeWidth={7} />
          {p.blue ? <ellipse cx={-20} cy={-28} rx={14} ry={8} fill="#fff" opacity={0.5 * p.blue} /> : null}
          <Hair who={who} />
          {glasses && <path d="M-4,-4 L4,-4" stroke={INK} strokeWidth={5} />}
          <Eye kind={eyes} side={-1} look={look} glasses={glasses} skin={skin} />
          <Eye kind={eyes} side={1} look={look} glasses={glasses} skin={skin} />
          {p.brows && p.brows !== "none" && [-1, 1].map((sd) => {
            const d = p.brows === "angry" ? `M${sd * 36},-34 L${sd * 9},-25` : p.brows === "worried" ? `M${sd * 36},-24 L${sd * 10},-33` : p.brows === "up" ? `M${sd * 34},-36 Q${sd * 22},-44 ${sd * 10},-38` : `M${sd * 34},-30 L${sd * 10},-30`;
            return <path key={sd} d={d} stroke={INK} strokeWidth={6} strokeLinecap="round" fill="none" transform={glasses ? "translate(0,-4)" : ""} />;
          })}
          <MouthG kind={p.mouth ?? "smile"} open={mouthOpen} />
          {hat && <TopHat />}
          {p.party && <PartyHat c={who === "pablo" ? "#3b82f6" : "#f2a83b"} />}
          {p.sweat && <Sweat t={t + seed} />}
        </g>
        {p.children}
      </g>
    </g>
  );
};

// ---------- props ----------
export const Bundle: React.FC<{ x: number; y: number; w?: number; r?: number; o?: number }> = ({ x, y, w = 40, r = 0, o = 1 }) =>
  <g transform={`translate(${x},${y}) rotate(${r})`} opacity={o}>
    <rect x={-w / 2} y={-7} width={w} height={14} rx={2} fill="#f3e3a4" stroke="#7a5a22" strokeWidth={2.2} />
    <rect x={-5} y={-7} width={10} height={14} fill="#e2a92e" stroke="#7a5a22" strokeWidth={1.5} />
    <path d={`M${-w / 2 + 3},-2 L${-8},-2 M${8},-2 L${w / 2 - 3},-2`} stroke="#c9b06a" strokeWidth={1.5} />
  </g>;

export const Spark: React.FC<{ x: number; y: number; r: number; o?: number }> = ({ x, y, r, o = 1 }) =>
  <path transform={`translate(${x},${y})`} opacity={o} d={`M0,${-r} Q${r * 0.18},${-r * 0.18} ${r},0 Q${r * 0.18},${r * 0.18} 0,${r} Q${-r * 0.18},${r * 0.18} ${-r},0 Q${-r * 0.18},${-r * 0.18} 0,${-r} Z`} fill="#fff" />;

export const Polaroid: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) =>
  <g transform={`translate(${x},${y}) scale(${s}) rotate(-6)`}>
    <rect x={-24} y={-30} width={48} height={60} fill="#fff" stroke={INK} strokeWidth={2.5} />
    <rect x={-19} y={-25} width={38} height={36} fill="#bfe0f7" />
    <path d="M-14,11 Q0,-4 14,11 Z" fill="#24418f" />
    <circle cx={0} cy={-8} r={9} fill="#fff" stroke={INK} strokeWidth={1.8} />
    <path d="M-9,-11 C-8,-20 8,-20 9,-11 C4,-14 -4,-14 -9,-11 Z" fill="#f2c84b" stroke={INK} strokeWidth={1.2} />
    <path d="M-3,-6 Q0,-3 3,-6" stroke={INK} strokeWidth={1.2} fill="none" />
    <path d="M10,0 L16,-10" stroke={INK} strokeWidth={2} strokeLinecap="round" />
    <text x={0} y={24} fontSize={8} fontWeight={900} textAnchor="middle" fill={INK} fontFamily="Nunito">PABLO</text>
  </g>;

// Briefcase on a table: x = centre, y = table top. open 0..1 (lid), fill = money height factor
export const Case: React.FC<{ x: number; y: number; t: number; open: number; fill?: number; photo?: boolean; w?: number; seed?: number }> = ({ x, y, t, open, fill = 1, photo, w = 170, seed = 0 }) => {
  const bh = 66, lidH = 96 * open;
  const rows = Math.round(3 * fill);
  return <g transform={`translate(${x},${y})`}>
    {open > 0.02 && <g>
      <rect x={-w / 2 - 4} y={-bh - lidH} width={w + 8} height={lidH + 6} rx={8} fill="#d93a30" stroke={INK} strokeWidth={5} />
      <rect x={-w / 2 + 8} y={-bh - lidH + 10} width={w - 16} height={Math.max(0, lidH - 14)} rx={4} fill="#e2463b" stroke="#b42a22" strokeWidth={3} />
      {open > 0.6 && [0, 1, 2, 3].map((i) => {
        const tw = 0.5 + 0.5 * Math.sin(t * 4 + i * 1.7 + seed);
        return <Spark key={i} x={-w / 2 + 25 + sr(i + seed) * (w - 50)} y={-bh - lidH + 20 + sr(i * 3 + seed) * (lidH - 40)} r={4 + tw * 5} o={0.4 + 0.6 * tw} />;
      })}
      {photo && open > 0.5 && <Polaroid x={w / 2 - 34} y={-bh - lidH + 42} s={open} />}
      {/* money rows */}
      {Array.from({ length: rows }, (_, r) => Array.from({ length: 4 }, (_, c) =>
        <Bundle key={`${r}-${c}`} x={-w / 2 + 26 + c * ((w - 52) / 3)} y={-bh - 4 - r * 12} w={36} r={(sr(r * 7 + c + seed) - 0.5) * 8} />))}
    </g>}
    {/* base */}
    <rect x={-w / 2} y={-bh} width={w} height={bh} rx={7} fill="#9e5b2c" stroke={INK} strokeWidth={5} />
    <rect x={-w / 2 + 6} y={-bh + 8} width={w - 12} height={12} fill="#b56d36" />
    <path d={`M${-w / 2 + 8},-16 L${w / 2 - 8},-16`} stroke="#7a4220" strokeWidth={3} strokeDasharray="6 5" />
    {[-w / 4, w / 4].map((lx) => <rect key={lx} x={lx - 9} y={-bh + 2} width={18} height={22} rx={3} fill="#f0c33c" stroke={INK} strokeWidth={3} />)}
    {open <= 0.02 && <g>
      <rect x={-w / 2} y={-bh - 10} width={w} height={14} rx={6} fill="#8a4c22" stroke={INK} strokeWidth={5} />
      <path d={`M-26,${-bh - 10} L-26,${-bh - 32} Q0,${-bh - 46} 26,${-bh - 32} L26,${-bh - 10}`} fill="none" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d={`M-26,${-bh - 10} L-26,${-bh - 32} Q0,${-bh - 46} 26,${-bh - 32} L26,${-bh - 10}`} fill="none" stroke="#7a4220" strokeWidth={3} strokeLinejoin="round" />
    </g>}
  </g>;
};

// closed briefcase held by a handle (hand position = origin)
export const HeldCase: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 130 }) =>
  <g transform={`translate(${x},${y})`}>
    <path d="M-20,12 L-20,-4 Q0,-16 20,-4 L20,12" fill="none" stroke={INK} strokeWidth={7} />
    <rect x={-w / 2} y={10} width={w} height={88} rx={9} fill="#9e5b2c" stroke={INK} strokeWidth={5} />
    <rect x={-w / 2} y={10} width={w} height={14} rx={6} fill="#8a4c22" stroke={INK} strokeWidth={4} />
    {[-w / 4, w / 4].map((lx) => <rect key={lx} x={lx - 8} y={20} width={16} height={18} rx={3} fill="#f0c33c" stroke={INK} strokeWidth={3} />)}
  </g>;

// flying bills: burst from an origin, with gravity and flutter, landing on floorY
export const Bills: React.FC<{ t: number; t0: number; x: number; y: number; n: number; seed: number; floorY: number; spread?: number; up?: number; side?: number }> = ({ t, t0, x, y, n, seed, floorY, spread = 1, up = 1, side = 0 }) => {
  const dt = t - t0; if (dt < 0) return null;
  return <g>{Array.from({ length: n }, (_, i) => {
    const a = sr(i + seed), b = sr(i * 2.3 + seed), c = sr(i * 5.1 + seed);
    const d0 = dt - c * 0.35; if (d0 < 0) return null;
    const vx = (a - 0.5) * 520 * spread + side * 160, vy = -(380 + b * 420) * up, g = 900;
    const drag = 1 - Math.min(0.6, d0 * 0.25);
    let px = x + vx * d0 * drag + Math.sin(d0 * 7 + i) * 14, py = y + vy * d0 + 0.5 * g * d0 * d0;
    // terminal flutter: slow the fall
    const fall = Math.max(0, py - (y + vy * vy / (2 * g) * -1));
    void fall;
    let rot = (a - 0.5) * 60 + d0 * (b - 0.5) * 900;
    const land = floorY + (c - 0.5) * 40;
    if (py > land) { py = land; rot = (a - 0.5) * 30; px = x + vx * 1.2 * 0.7; }
    return <g key={i} transform={`translate(${px},${py}) rotate(${rot})`}>
      <rect x={-15} y={-7.5} width={30} height={15} rx={2} fill="#f6c84a" stroke="#a77722" strokeWidth={2} />
      <circle r={3.5} fill="none" stroke="#a77722" strokeWidth={1.5} />
    </g>;
  })}</g>;
};

export const Steam: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) =>
  <g transform={`translate(${x},${y}) scale(${s})`}>{[-8, 4].map((dx, i) => {
    const k = (t * 0.7 + i * 0.5) % 1;
    return <path key={i} d={`M${dx},0 q-6,-8 0,-16 q6,-8 0,-16 q-6,-8 0,-14`} fill="none" stroke="#fff" strokeWidth={3.5} strokeLinecap="round" opacity={0.8 * Math.sin(k * Math.PI)} transform={`translate(0,${-k * 10})`} />;
  })}</g>;

export const Cup: React.FC<{ x: number; y: number; t: number; s?: number; steam?: boolean; empty?: boolean }> = ({ x, y, t, s = 1, steam = true, empty }) =>
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={34} ry={7} fill="#fff" stroke={INK} strokeWidth={4} />
    <path d="M-22,-30 L-18,-4 Q0,4 18,-4 L22,-30 Z" fill="#fff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M21,-24 Q36,-22 30,-10 Q26,-6 19,-8" fill="none" stroke={INK} strokeWidth={4} />
    <ellipse cx={0} cy={-30} rx={22} ry={5} fill={empty ? "#d9c7b0" : "#5a3018"} stroke={INK} strokeWidth={3} />
    {steam && !empty && <Steam x={0} y={-36} t={t} />}
  </g>;

export const ChairBack: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) =>
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-62,0 L-62,-120 Q0,-150 62,-120 L62,0" fill="none" stroke="#5e3a22" strokeWidth={14} strokeLinecap="round" />
    <path d="M-62,0 L-62,-120 Q0,-150 62,-120 L62,0" fill="none" stroke="#8a5a34" strokeWidth={6} strokeLinecap="round" />
  </g>;
