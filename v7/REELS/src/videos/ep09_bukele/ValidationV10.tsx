// Ep09 V10 validation: 4 frames (Port-au-Prince · Bukele institutional · hangar maintenance · night impact).
import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { INK7 } from '../../v7/GeometryV7';
import { walkPhase } from '../../v7/RigV7Motion';
import { idle, lerp, mergeSt, rr, sm } from '../../v9/KitV9';
import { Static } from '../../v9/StaticV9';
import { BUKELE, civilian, TECHS } from '../../v10/CastV10';
import { PAP_DAY, PAP_NIGHT } from '../../v10/HaitiV10';
import { HANGAR, OFFICE_SV, ROOF_DAY, ROOF_NIGHT } from '../../v10/SetsV10';
import { Helicopter } from '../../v10/VehiclesV10';
import { Phone, Plaque, S8, Who } from '../ep08_virus/Kit08';

/** Drifting smoke column (cheap: overlapping soft ellipses, no live blur). */
export const Smoke: React.FC<{ x: number; y: number; f: number; s?: number; c?: string; glow?: string }> = ({ x, y, f, s = 1, c = '#4a4a50', glow }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {glow ? <ellipse cx={0} cy={0} rx={160} ry={50} fill={glow} opacity={0.35 + 0.1 * Math.sin(f * 0.3)} /> : null}
    {Array.from({ length: 14 }, (_, i) => { const t = ((f * 0.004 + i / 14) % 1); return <ellipse key={i} cx={Math.sin(t * 4 + i) * 30 + t * 220} cy={-t * 900} rx={50 + t * 160} ry={40 + t * 110} fill={c} opacity={(1 - t) * 0.42} />; })}
  </g>
);
export const Badge: React.FC<{ text?: string }> = ({ text = 'RECREACIÓN ANIMADA' }) => (
  <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}><rect x={760} y={258} width={260} height={40} rx={6} fill="#0a0a0e" opacity={0.75} /><text x={890} y={285} fontSize={20} fontFamily="Arial, sans-serif" fontWeight="bold" fill="#f2d25a" textAnchor="middle" letterSpacing={1.5}>{text}</text></svg>
);

// 1 · Port-au-Prince from above — dense hillside city, distant smoke, life on a rooftop in the foreground
export const V1PortAuPrince: React.FC = () => {
  const f = useCurrentFrame(); const c0 = civilian(3), W = { ...c0, L: { ...c0.L, hair: 'wrap' as const, hairBase: '#c83a3a', hairShade: '#5a1a1a', hairLight: '#f8e8c0', beard: undefined }, O: { ...c0.O, top: '#e8a040', topShade: '#b07020', topLight: '#f8c870', inner: '#e8a040', skirt: '#3a5a8a', skirtShade: '#1c2a44' }, body: { w: 1.08, h: 0.97 } }, k0 = civilian(14), K = { ...k0, L: { ...k0.L, hair: 'buzz' as const, hairBase: '#0e0a08' } };
  const pin = Math.sin(f * 0.12);
  return <S8 p="v1" bg={PAP_DAY} bgDepth={0.75} keys={[{ f: 0, x: 600, y: 1080, zoom: 1.02 }, { f: 150, x: 520, y: 1130, zoom: 1.08, ease: 'inOutQuad' }]}
    bgExtra={<g><Smoke x={1080} y={1000} f={f} s={0.6} c="#5a5a60" /><Smoke x={120} y={860} f={f + 200} s={0.38} c="#6a6a6e" />
      {Array.from({ length: 6 }, (_, i) => { const t = ((f * 0.8 + i * 70) % 600) / 600; const bx = -100 + t * 1300, by = 520 + i * 26 - Math.sin(t * 5) * 30, w = Math.sin(f * 0.5 + i) * 7; return <path key={i} d={`M${bx - 12},${by + w} Q${bx - 5},${by - 5} ${bx},${by} Q${bx + 5},${by - 5} ${bx + 12},${by + w}`} stroke="#1c1c24" strokeWidth={2.5} fill="none" />; })}</g>}
    fg={<g><Static k={ROOF_DAY} />
      <path d="M-120,1040 Q300,1080 760,1050" stroke="#2a2420" strokeWidth={3} fill="none" />
      {[[-60, '#e83a3a'], [60, '#f4ece0'], [180, '#3a7ab0'], [300, '#f2c020'], [420, '#4a8a5a']].map(([x, c], i) => <path key={i} d={`M${Number(x)},${1300 + i * 3} l90,4 l${-4 + Math.sin(f * 0.15 + i) * 8},${110 + (i % 2) * 30} l-84,0 Z`} fill={String(c)} stroke={INK7} strokeWidth={2.5} />)}
      <Who id="w" who={W} x={560} y={1760} s={0.62} f={f} seed={3} light={[-0.6, -0.8]} expr="listen" look={[10, -6]} st={{ body: W.body, handR: [230 + pin * 10, -1110], handL: [-150, -440], gestR: 'hold', gestL: 'hold', headTilt: -10, chest: 4, weight: -1 }}
        hold={<path d="M-10,0 l80,4 l-4,110 l-74,0 Z" fill="#a83a4a" stroke={INK7} strokeWidth={2.5} />} holdL={<g><path d="M-70,0 L70,0 L56,90 L-56,90 Z" fill="#c8a060" stroke={INK7} strokeWidth={3} />{[0, 1, 2].map((k) => <path key={k} d={`M-60,${20 + k * 24} L60,${20 + k * 24}`} stroke="#8a6a3a" strokeWidth={3} />)}</g>} />
      <Who id="k" who={K} x={860} y={1740} s={0.44} f={f} seed={12} flip light={[-0.6, -0.8]} expr="listen" look={[-8, -10]} st={mergeSt(idle(f, 12, 'hang'), { body: { w: 0.9, h: 0.8 }, headTilt: -6 })} />
    </g>} fgDepth={1.2}
    overlay={<Plaque title="Puerto Príncipe, Haití" subtitle="Capital y principal zona de control de las pandillas" at={10} />} />;
};

// 2 · Nayib Bukele in the presidential office at dusk — phone in hand, window light, flag behind
export const V2Bukele: React.FC = () => {
  const f = useCurrentFrame(); const look = sm(f, 60, 80);
  return <S8 p="v2" bg={OFFICE_SV} focus={0.75} keys={[{ f: 0, x: 520, y: 1240, zoom: 1.05 }, { f: 120, x: 500, y: 1220, zoom: 1.12, ease: 'inOutQuad' }]}
    mg={<g>
      <Who id="bk" who={BUKELE} x={360} y={2160} s={0.92} f={f} seed={7} light={[-0.8, -0.5]} expr={look > 0.5 ? 'resolve' : 'listen'} look={[lerp(4, -8, look), lerp(16, 0, look)]}
        st={{ body: BUKELE.body, handR: [70, lerp(-660, -560, look)], handL: [-110, -440], gestR: 'hold', gestL: 'relax', headTilt: lerp(14, 2, look), chest: lerp(5, -2, look), weight: 1 }} hold={<Phone f={f} on s={0.95} />} />
      <ellipse cx={360} cy={1100} rx={260} ry={420} fill="#ffc890" opacity={0.1} />
    </g>}
    fg={<g><polygon points="560,2050 1500,1860 1500,2700 560,2700" fill="#4a2e1a" /><polygon points="560,2050 1500,1860 1500,1890 560,2080" fill="#6a4628" /><g transform="translate(1000,1970)"><path d="M-30,0 L30,0 L20,-20 L-20,-20 Z" fill="#c8a050" /><path d="M0,-20 L0,-200" stroke="#c8a050" strokeWidth={8} /><path d="M-70,-200 L70,-200 L50,-280 L-50,-280 Z" fill="#1e3a7a" stroke={INK7} strokeWidth={3} /><ellipse cx={0} cy={-150} rx={120} ry={80} fill="#ffe0a0" opacity={0.25} /></g>
      <g transform="translate(760,2010) rotate(-12)"><rect x={-90} y={-14} width={180} height={14} fill="#f4f2ea" stroke={INK7} strokeWidth={2} /><rect x={-80} y={-26} width={180} height={12} fill="#e8e4d8" stroke={INK7} strokeWidth={2} /></g></g>} fgDepth={1.2}
    overlay={<Plaque title="Nayib Bukele" subtitle="Presidente de El Salvador" at={10} />} />;
};

// 3 · Salvadoran Air Force aviation technicians maintaining a helicopter in a hangar (helicopter at true scale ≈ 2.3× a person)
export const V3Hangar: React.FC = () => {
  const f = useCurrentFrame(); const [A, B, C, D] = TECHS;
  const wrench = Math.sin(f * 0.25) * 10, walk = f * 1.4;
  return <S8 p="v3" bg={HANGAR} keys={[{ f: 0, x: 560, y: 1560, zoom: 1.0 }, { f: 160, x: 700, y: 1540, zoom: 1.06, ease: 'inOutQuad' }]}
    mg={<g>
      <Helicopter x={300} y={2140} s={1.3} open={1} rotor={0.4} f={f} />
      {/* maintenance stand at the engine bay: platform + rail + steps */}
      <g transform="translate(560,2140)"><rect x={-150} y={-460} width={300} height={24} fill="#e8b020" stroke={INK7} strokeWidth={4} /><path d="M-140,-436 L-140,0 M140,-436 L140,0 M-140,-220 L140,-220" stroke="#c89010" strokeWidth={12} /><path d="M-150,-460 L-150,-600 L-60,-600" fill="none" stroke="#c89010" strokeWidth={9} />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={150 + k * 34} y={-440 + k * 76} width={70} height={14} fill="#e8b020" stroke={INK7} strokeWidth={2} />)}<path d="M150,-460 L380,0" stroke="#c89010" strokeWidth={10} /></g>
      <Who id="ta" who={A} x={520} y={1684} s={0.4} f={f} seed={1} light={[0.2, -1]} expr="resolve" look={[10, 6]} st={{ body: A.body, handR: [230 + wrench, -640], handL: [150, -580], gestR: 'fist', gestL: 'hold', headTilt: 8, chest: 10, weight: 1 }} hold={<g transform={`rotate(${-70 + wrench})`}><rect x={-6} y={-10} width={12} height={90} rx={4} fill="#a8acb4" stroke={INK7} strokeWidth={2.5} /></g>} />
      <Who id="tb" who={B} x={980} y={2150} s={0.44} f={f} seed={2} flip light={[0.2, -1]} expr="listen" look={[-10, -8]} st={{ body: B.body, handL: [-60, -640], handR: [70, -620], gestL: 'hold', gestR: 'point', headTilt: 10, chest: 4, weight: -1 }} holdL={<g transform="rotate(10)"><rect x={-50} y={-70} width={100} height={130} rx={10} fill="#1c1e22" stroke={INK7} strokeWidth={3} /><rect x={-42} y={-62} width={84} height={110} fill="#5ab0d8" /></g>} />
      <Who id="tc" who={C} x={1380 - walk} y={2200} s={0.46} f={f} seed={3} flip light={[0.2, -1]} expr="neutral" look={[-8, 0]} st={{ body: C.body, walk: walkPhase(walk / 0.46), facing: -1, stride: 60, handR: [120, -700], handL: [-120, -700], gestR: 'hold', gestL: 'hold' }} hold={<rect x={-170} y={-50} width={240} height={80} rx={10} fill="#5a6068" stroke={INK7} strokeWidth={3} />} />
      <Who id="td" who={D} x={120} y={2190} s={0.45} f={f} seed={4} light={[0.2, -1]} expr="listen" look={[10, -10]} st={mergeSt(idle(f, 4, 'hip'), { body: D.body, headTilt: -8 })} talk={f % 120 < 50} />
    </g>}
    overlay={<Plaque title="Técnicos de aviación" subtitle="Mantenimiento de helicópteros · contingente salvadoreño" at={10} />} />;
};

// 4 · Night over Port-au-Prince: residents on a rooftop watch a distant glow and smoke; a helicopter's lights cross the sky
export const V4Night: React.FC = () => {
  const f = useCurrentFrame(); const hx = 1300 - f * 4;
  return <S8 p="v4" bg={PAP_NIGHT} bgDepth={0.8} vignette={0.4} keys={[{ f: 0, x: 560, y: 1200, zoom: 1.0 }, { f: 160, x: 540, y: 1170, zoom: 1.06, ease: 'inOutQuad' }]}
    bgExtra={<g>
      <radialGradient id="v4fire"><stop offset="0" stopColor="#ffd080" stopOpacity={0.75 + 0.1 * Math.sin(f * 0.3)} /><stop offset="0.35" stopColor="#ff8a3a" stopOpacity={0.4} /><stop offset="1" stopColor="#ff6a2a" stopOpacity={0} /></radialGradient><ellipse cx={820} cy={985} rx={560} ry={210} fill="url(#v4fire)" />
      <Smoke x={820} y={990} f={f} s={1.2} c="#5a4846" glow="#ff9a4a" />
      <g transform={`translate(${hx},${520 + Math.sin(f * 0.05) * 10}) scale(0.12)`}><Helicopter x={0} y={0} body="#0c0e12" shade="#06080a" light="#1a1c22" spin={1} lights f={f} /></g>
      <polygon points={`${hx + 20},${560} ${hx - 160},${1100} ${hx + 120},${1100}`} fill="#dfefff" opacity={0.07} />
    </g>}
    fg={<g><Static k={ROOF_NIGHT} />
      <defs><filter id="v4warm" x="-10%" y="-10%" width="120%" height="120%"><feFlood floodColor="#ff9a4a" result="c" /><feComposite in="c" in2="SourceAlpha" operator="in" /></filter>
        <filter id="v4dark" x="-10%" y="-10%" width="120%" height="120%"><feFlood floodColor="#0c0a10" result="c" /><feComposite in="c" in2="SourceAlpha" operator="in" /></filter></defs>
      {[0, 1, 2].map((i) => { const W = civilian(20 + i); const P = { x: [180, 420, 760][i], y: [1730, 1720, 1712][i], s: [0.62, 0.5, 0.56][i] };
        const st = i === 1 ? mergeSt(idle(f, 21, 'cross'), { body: W.body }) : i === 0 ? { body: W.body, handR: [40, -900] as [number, number], gestR: 'relax' as const, headTilt: -4 } : mergeSt(idle(f, 22, 'clasp'), { body: W.body });
        return <g key={i}><g filter="url(#v4warm)" transform="translate(5,-3)"><Who id={`nw${i}`} who={W} x={P.x} y={P.y} s={P.s} f={f} seed={20 + i} flip={i === 2} light={[0.9, -0.3]} st={st} /></g>
          <g filter="url(#v4dark)"><Who id={`n${i}`} who={W} x={P.x} y={P.y} s={P.s} f={f} seed={20 + i} flip={i === 2} light={[0.9, -0.3]} st={st} /></g></g>; })}
      {Array.from({ length: 18 }, (_, i) => { const t = (f * 0.01 + rr(i)) % 1; return <circle key={i} cx={700 + rr(i + 2) * 400 + t * 200} cy={1000 - t * 500} r={2 + rr(i) * 2} fill="#ffb060" opacity={(1 - t) * 0.8} />; })}
    </g>} fgDepth={1.25}
    overlay={<Badge />} />;
};

export const Ep09ValV10: React.FC = () => {
  const k = useCurrentFrame(); const C = [V1PortAuPrince, V2Bukele, V3Hangar, V4Night][k];
  return <AbsoluteFill style={{ backgroundColor: '#000' }}><Sequence from={-[80, 110, 90, 90][k]}><C /></Sequence></AbsoluteFill>;
};
