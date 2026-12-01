// Ep09 kit: recreated social-post UI (clearly labelled, paraphrased — no verbatim quotes), map overlays, silhouettes, smoke.
import React from 'react';
import { INK7 } from '../../v7/GeometryV7';
import { Hand7, Look7 } from '../../v7/RigV7';
import { MAP_PROJ, PORT_AU_PRINCE, SAN_SALVADOR } from '../../v10/SetsV10b';

export { Badge, Smoke } from './ValidationV10';

/** Recreated X-style post (generic UI). `lines` are PARAPHRASES; the card carries a recreation label. */
export const XPost: React.FC<{ x: number; y: number; w?: number; f: number; name?: string; handle?: string; lines: string[]; photo?: boolean; reply?: string[]; pulse?: number; label?: string }> =
  ({ x, y, w = 820, f, name = 'Nayib Bukele', handle = '@nayibbukele', lines, photo, reply, pulse = 0, label = 'Recreación de la interfaz · texto parafraseado' }) => {
    const h = 200 + lines.length * 46 + (photo ? 380 : 0) + (reply ? 150 + reply.length * 44 : 0);
    return (
      <g transform={`translate(${x},${y})`}>
        <rect x={0} y={0} width={w} height={h} rx={28} fill="#0e1014" stroke="#2a2e36" strokeWidth={3} />
        <circle cx={70} cy={76} r={40} fill="#2a3a5a" /><circle cx={70} cy={64} r={16} fill="#c8a888" /><path d="M42,104 C46,84 94,84 98,104 Z" fill="#1c2230" />
        <text x={128} y={68} fontSize={34} fontFamily="Arial, sans-serif" fontWeight="bold" fill="#f2f4f6">{name}</text>
        <circle cx={128 + name.length * 18.5 + 18} cy={58} r={13} fill="#8a96a8" /><path d={`M${128 + name.length * 18.5 + 11},58 l5,6 l10,-11`} stroke="#0e1014" strokeWidth={3.5} fill="none" />
        <text x={128} y={106} fontSize={26} fontFamily="Arial, sans-serif" fill="#7a8494">{handle}</text>
        {lines.map((t, i) => <text key={i} x={44} y={176 + i * 46} fontSize={34} fontFamily="Arial, sans-serif" fill="#e8eaee">{t}</text>)}
        {photo ? <g transform={`translate(44,${150 + lines.length * 46})`}><rect width={w - 88} height={350} rx={18} fill="#6a8a64" /><path d={`M0,350 L0,250 C200,200 500,230 ${w - 88},210 L${w - 88},350 Z`} fill="#4a6a44" />
          <g transform={`translate(${(w - 88) / 2},270)`}><rect x={-170} y={-150} width={340} height={150} fill="#e8e0d0" stroke={INK7} strokeWidth={3} /><rect x={-190} y={-170} width={380} height={24} fill="#c8c0b0" stroke={INK7} strokeWidth={3} />{[-120, -40, 40, 120].map((cx) => <rect key={cx} x={cx - 24} y={-120} width={48} height={60} fill="#3a4a5a" />)}<rect x={-30} y={-60} width={60} height={60} fill="#5a4030" /></g>
          <rect width={w - 88} height={350} rx={18} fill="none" stroke="#2a2e36" strokeWidth={3} /></g> : null}
        {reply ? <g transform={`translate(44,${170 + lines.length * 46 + (photo ? 380 : 0)})`}><line x1={26} y1={-20} x2={26} y2={40} stroke="#2a2e36" strokeWidth={4} /><circle cx={26} cy={70} r={26} fill="#2a3a5a" /><text x={70} y={64} fontSize={26} fontFamily="Arial, sans-serif" fontWeight="bold" fill="#f2f4f6">{name}</text><text x={70 + name.length * 14.4 + 10} y={64} fontSize={22} fontFamily="Arial, sans-serif" fill="#7a8494">{handle}</text>
          {reply.map((t, i) => <text key={i} x={70} y={108 + i * 44} fontSize={32} fontFamily="Arial, sans-serif" fill="#e8eaee">{t}</text>)}</g> : null}
        {/* engagement row: icons pulse when the post goes viral (no invented numbers) */}
        {[0, 1, 2, 3].map((k) => { const p = pulse > 0 ? 1 + 0.25 * Math.max(0, Math.sin(f * 0.4 + k)) * pulse : 1; return <g key={k} transform={`translate(${70 + k * 190},${h - 46}) scale(${p})`}>
          {k === 0 ? <path d="M-14,-10 h28 v18 h-18 l-10,8 Z" fill="none" stroke="#7a8494" strokeWidth={3} /> : k === 1 ? <path d="M-14,-6 l8,-8 l8,8 M-6,-14 v20 M14,6 l-8,8 l-8,-8 M6,14 v-20" fill="none" stroke={pulse ? '#3ad07a' : '#7a8494'} strokeWidth={3} /> : k === 2 ? <path d="M0,12 C-24,-4 -14,-20 0,-8 C14,-20 24,-4 0,12 Z" fill={pulse ? '#f0407a' : 'none'} stroke={pulse ? '#f0407a' : '#7a8494'} strokeWidth={3} /> : <path d="M-12,8 v-14 M0,8 v-22 M12,8 v-8" stroke="#7a8494" strokeWidth={3} />}
          {pulse > 0 ? <rect x={22} y={-8} width={40 + Math.min(60, (f % 200) * 0.6) * pulse} height={14} rx={7} fill="#2a2e36" /> : null}</g>; })}
        <rect x={0} y={h + 14} width={w} height={40} rx={8} fill="#000" opacity={0.6} /><text x={w / 2} y={h + 42} fontSize={22} fontFamily="Arial, sans-serif" fill="#f2d25a" textAnchor="middle">{label}</text>
      </g>
    );
  };

/** Phone held in two hands seen from over the shoulder (close detail shot); thumb moves when typing. */
export const PhoneCloseUp: React.FC<{ f: number; L: Look7; children: React.ReactNode; typing?: boolean; scroll?: number }> = ({ f, L, children, typing, scroll = 0 }) => (
  <g>
    <g transform="translate(540,1080) rotate(-4)">
      <rect x={-330} y={-640} width={660} height={1300} rx={70} fill="#0c0d10" stroke={INK7} strokeWidth={8} />
      <clipPath id="phclip"><rect x={-300} y={-600} width={600} height={1220} rx={44} /></clipPath>
      <rect x={-300} y={-600} width={600} height={1220} rx={44} fill="#0e1014" />
      <g clipPath="url(#phclip)"><g transform={`translate(-290,${-560 - scroll})`}>{children}</g></g>
      <rect x={-60} y={-624} width={120} height={18} rx={9} fill="#1c1e22" />
    </g>
    <Hand7 x={250} y={1610} rot={150} s={3.4} c={L.skin} sh={L.skinShade} lt={L.skinLight} pose="hold" flip />
    <Hand7 x={830 + (typing ? Math.sin(f * 1.2) * 12 : 0)} y={1500 + (typing ? Math.abs(Math.sin(f * 1.2)) * 14 : 0)} rot={-150} s={3.4} c={L.skin} sh={L.skinShade} lt={L.skinLight} pose={typing ? 'point' : 'hold'} />
  </g>
);

/** Animated route on the map: great-circle-ish arc from San Salvador to Port-au-Prince with distance label. */
export const MapRoute: React.FC<{ t: number; f: number; label?: string }> = ({ t, f, label = '≈1.900 km en línea recta' }) => {
  const [ax, ay] = MAP_PROJ(...SAN_SALVADOR), [bx, by] = MAP_PROJ(...PORT_AU_PRINCE), mx = (ax + bx) / 2, my = Math.min(ay, by) - 170;
  const len = 1100;
  return <g>
    <path d={`M${ax},${ay} Q${mx},${my} ${bx},${by}`} stroke="#f2d25a" strokeWidth={6} fill="none" strokeDasharray={`${t * len} ${len}`} strokeLinecap="round" />
    {[[ax, ay, '#5a9aff'], [bx, by, '#ff6a4a']].map(([x, y, c], i) => <g key={i}><circle cx={Number(x)} cy={Number(y)} r={12 + 14 * ((f * 0.03 + i * 0.5) % 1)} fill="none" stroke={String(c)} strokeWidth={3} opacity={1 - ((f * 0.03 + i * 0.5) % 1)} /><circle cx={Number(x)} cy={Number(y)} r={10} fill={String(c)} stroke="#ffffff" strokeWidth={3} /></g>)}
    <text x={ax} y={ay + 50} fontSize={26} fontFamily="Georgia, serif" fill="#cfe0ff" textAnchor="middle">San Salvador</text>
    <text x={bx} y={by + 50} fontSize={26} fontFamily="Georgia, serif" fill="#ffd8c8" textAnchor="middle">Puerto Príncipe</text>
    {t > 0.95 ? <g><rect x={mx - 200} y={my + 20} width={400} height={56} rx={10} fill="#0a0a0e" opacity={0.75} /><text x={mx} y={my + 58} fontSize={30} fontFamily="Georgia, serif" fill="#f2d25a" textAnchor="middle">{label}</text></g> : null}
  </g>;
};

/** Warm-rim silhouette: renders `node` twice (warm offset flood + dark flood). Defines its own filters with prefix p. */
export const RimSil: React.FC<{ p: string; warm?: string; dark?: string; dx?: number; dy?: number; children: React.ReactNode }> = ({ p, warm = '#ff9a4a', dark = '#0c0a10', dx = 5, dy = -3, children }) => (
  <g>
    <defs><filter id={`${p}_w`} x="-10%" y="-10%" width="120%" height="120%"><feFlood floodColor={warm} result="c" /><feComposite in="c" in2="SourceAlpha" operator="in" /></filter>
      <filter id={`${p}_d`} x="-10%" y="-10%" width="120%" height="120%"><feFlood floodColor={dark} result="c" /><feComposite in="c" in2="SourceAlpha" operator="in" /></filter></defs>
    <g filter={`url(#${p}_w)`} transform={`translate(${dx},${dy})`}>{children}</g>
    <g filter={`url(#${p}_d)`}>{children}</g>
  </g>
);
/** Info card for verified figures (source shown). */
export const InfoCard: React.FC<{ title: string; value?: string; source: string; o?: number; y?: number }> = ({ title, value, source, o = 1, y = 1180 }) => (
  <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, opacity: o }}>
    <rect x={90} y={y} width={900} height={value ? 300 : 200} rx={20} fill="#0a0c12" opacity={0.88} stroke="#f2d25a" strokeWidth={3} />
    <text x={540} y={y + 70} fontSize={40} fontFamily="Georgia, serif" fill="#f4f4f0" textAnchor="middle">{title}</text>
    {value ? <text x={540} y={y + 180} fontSize={96} fontFamily="Georgia, serif" fontWeight="bold" fill="#f2d25a" textAnchor="middle">{value}</text> : null}
    <text x={540} y={y + (value ? 260 : 150)} fontSize={24} fontFamily="Arial, sans-serif" fill="#a8b0bc" textAnchor="middle">{source}</text>
  </svg>
);
