// SHADO CLIPS V10 — vehicles: utility helicopter (side view, maintenance-ready), Haitian tap-tap, pickup, SUV, sedan.
// Pure SVG with designed shading (no live filters). Scale 1 ≈ real proportions at person scale 1 (person ≈ 1100 units tall).
import React from 'react';
import { INK7 } from '../v7/GeometryV7';

const ink = { stroke: INK7, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };

/** Utility helicopter, side view facing screen-left. rotor = main-rotor phase (rad); spin = 0 parked … 1 fast (blur disc);
 *  open = engine cowling opened for maintenance (0..1); lights = nav/anti-collision lights on. */
export const Helicopter: React.FC<{ x: number; y: number; s?: number; body?: string; shade?: string; light?: string; rotor?: number; spin?: number; open?: number; lights?: boolean; flip?: boolean; f?: number }> =
  ({ x, y, s = 1, body = '#5a6450', shade = '#3a4234', light = '#7a8670', rotor = 0, spin = 0, open = 0, lights, flip, f = 0 }) => {
    const blades = [0, 1].map((k) => Math.cos(rotor + k * Math.PI));
    return (
      <g transform={`translate(${x},${y}) scale(${(flip ? -1 : 1) * s},${s})`}>
        {/* ground shadow */}
        <ellipse cx={120} cy={8} rx={900} ry={40} fill="#000" opacity={0.28} />
        {/* skids */}
        <path d="M-420,-10 L600,-10 C640,-10 660,-24 668,-44" fill="none" {...ink} stroke="#2a2c30" strokeWidth={22} />
        {[-260, 360].map((sx) => <path key={sx} d={`M${sx},-10 L${sx + 40},-150`} {...ink} stroke="#2a2c30" strokeWidth={18} />)}
        {/* tail boom + fin + tail rotor */}
        <path d="M690,-430 C900,-420 1300,-388 1640,-372 L1660,-340 C1300,-328 900,-300 690,-250 Z" fill={body} {...ink} strokeWidth={5} />
        <path d="M690,-280 C900,-300 1300,-326 1660,-340 L1656,-334 C1300,-318 900,-290 690,-250 Z" fill={shade} />
        <path d="M1560,-370 C1600,-460 1660,-560 1720,-600 L1770,-596 C1740,-520 1720,-420 1700,-340 Z" fill={body} {...ink} strokeWidth={5} />
        <path d="M1060,-350 L960,-300 L1200,-300 L1230,-352 Z" fill={shade} {...ink} strokeWidth={4} />
        <g transform="translate(1735,-470)">{spin > 0.3 ? <circle r={110} fill="#c8ccd0" opacity={0.28} /> : <path d={`M${Math.cos(rotor * 3) * 110},${Math.sin(rotor * 3) * 110} L${-Math.cos(rotor * 3) * 110},${-Math.sin(rotor * 3) * 110}`} stroke="#1c1c20" strokeWidth={14} />}<circle r={14} fill="#3a3c44" {...ink} strokeWidth={3} /></g>
        {/* fuselage */}
        <path d="M-560,-240 C-590,-340 -520,-460 -330,-500 C-200,-520 0,-522 560,-522 C690,-520 770,-462 770,-360 L770,-210 C770,-170 740,-150 700,-150 L-380,-150 C-470,-150 -540,-180 -560,-240 Z" fill={body} {...ink} strokeWidth={6} />
        <path d="M-540,-250 C-560,-200 -520,-160 -440,-158 L-330,-158 L-340,-250 Z" fill="#2a3a48" {...ink} strokeWidth={4} /><path d="M-520,-232 C-520,-200 -490,-178 -450,-176" fill="none" stroke="#9fc4d8" strokeWidth={6} opacity={0.6} />
        <path d="M-500,-220 C-470,-170 -420,-150 -360,-150 L700,-150 C740,-150 760,-170 760,-200 L760,-240 L-510,-240 Z" fill={shade} opacity={0.85} />
        <path d="M-430,-430 C-300,-480 200,-500 600,-500" fill="none" stroke={light} strokeWidth={10} opacity={0.8} />
        {/* cockpit glazing */}
        <path d="M-500,-280 C-500,-380 -420,-450 -300,-472 L-200,-480 L-170,-300 Z" fill="#2a3a48" {...ink} strokeWidth={5} />
        <path d="M-460,-330 C-440,-400 -380,-440 -310,-456 L-280,-420 C-360,-400 -420,-370 -440,-320 Z" fill="#9fc4d8" opacity={0.55} />
        <path d="M-170,-470 L-40,-474 L-30,-300 L-150,-300 Z" fill="#2a3a48" {...ink} strokeWidth={4} />
        {/* cabin door (sliding) + windows */}
        <rect x={20} y={-470} width={330} height={300} rx={12} fill={body} {...ink} strokeWidth={4} />
        <rect x={60} y={-440} width={120} height={90} rx={10} fill="#2a3a48" {...ink} strokeWidth={3} /><rect x={200} y={-440} width={120} height={90} rx={10} fill="#2a3a48" {...ink} strokeWidth={3} />
        <path d="M30,-200 L340,-200" stroke="#1c1c20" strokeWidth={6} />
        <path d="M-480,-300 C-470,-420 -380,-470 -260,-490 L560,-508 C640,-508 700,-480 730,-440 L730,-400 L-480,-380 Z" fill="#ffffff" opacity={0.07} />
        <rect x={330} y={-330} width={14} height={40} rx={4} fill="#1c1c20" /><g>{Array.from({ length: 6 }, (_, i) => <rect key={i} x={480} y={-470 + i * 18} width={110} height={8} rx={3} fill="#1c1c20" opacity={0.6} />)}</g>
        <path d="M600,-520 C700,-500 760,-470 820,-440 L820,-420 C740,-450 680,-470 600,-490 Z" fill="#000" opacity={0.25} />
        {/* panel lines, rivets, step */}
        {[-80, 400, 560].map((px) => <path key={px} d={`M${px},-500 L${px},-160`} stroke="#000" strokeOpacity={0.25} strokeWidth={3} />)}
        {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={-60 + i * 50} cy={-182} r={3} fill="#000" opacity={0.25} />)}
        {/* engine housing on the roof; cowling opens for maintenance */}
        <path d="M80,-520 C120,-600 520,-610 600,-540 L600,-520 Z" fill={body} {...ink} strokeWidth={5} />
        <g transform={`rotate(${-open * 12},120,-560)`}><path d="M120,-560 C160,-610 460,-620 540,-570 L520,-556 C440,-600 180,-590 140,-548 Z" fill={light} {...ink} strokeWidth={4} /></g>
        {open > 0.2 ? <g>{[0, 1, 2, 3].map((k) => <path key={k} d={`M${180 + k * 80},-560 C${200 + k * 80},-590 ${230 + k * 80},-590 ${250 + k * 80},-560`} fill="none" stroke="#8a8e96" strokeWidth={10} />)}<rect x={170} y={-566} width={360} height={14} fill="#2a2c30" /></g> : null}
        {/* mast + main rotor: blades foreshortened by phase, or motion-blur disc when spinning */}
        <rect x={290} y={-640} width={40} height={100} fill="#2a2c30" {...ink} strokeWidth={3} /><ellipse cx={310} cy={-650} rx={70} ry={18} fill="#3a3c44" {...ink} strokeWidth={3} />
        {spin > 0.3 ? <ellipse cx={310} cy={-660} rx={1100} ry={60} fill="#c8ccd0" opacity={0.16 + spin * 0.1} />
          : blades.map((c, k) => <path key={k} d={`M310,-660 L${310 + c * 1100},${-660 - Math.abs(c) * 8}`} {...ink} stroke="#1c1c20" strokeWidth={16 - Math.abs(Math.sin(rotor)) * 6} />)}
        {/* nav + anti-collision lights */}
        {lights ? <g><circle cx={-500} cy={-200} r={10} fill="#ff4040" /><circle cx={1650} cy={-320} r={10} fill="#ffffff" /><circle cx={310} cy={-500} r={14} fill="#ff3030" opacity={Math.floor(f / 8) % 2 ? 1 : 0.15} /><circle cx={310} cy={-500} r={60} fill="#ff3030" opacity={Math.floor(f / 8) % 2 ? 0.25 : 0} /></g> : null}
      </g>
    );
  };

/** Haitian tap-tap (painted pickup-bus), side view facing left; colourful hand-painted panels. */
export const TapTap: React.FC<{ x: number; y: number; s?: number; c?: [string, string, string]; wheel?: number; flip?: boolean; seed?: number }> = ({ x, y, s = 1, c = ['#e83a3a', '#f2c020', '#2a8ad8'], wheel = 0, flip }) => (
  <g transform={`translate(${x},${y}) scale(${(flip ? -1 : 1) * s},${s})`}>
    <ellipse cx={0} cy={6} rx={560} ry={30} fill="#000" opacity={0.3} />
    <path d="M-520,-120 L-520,-330 C-520,-380 -480,-400 -430,-400 L-250,-400 L-200,-560 L520,-560 L540,-120 Z" fill={c[1]} {...ink} strokeWidth={6} />
    <path d="M-200,-560 L520,-560 L520,-600 C520,-620 500,-630 480,-630 L-160,-630 C-190,-630 -200,-610 -200,-590 Z" fill={c[0]} {...ink} strokeWidth={5} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-160 + i * 120},-600 l60,-20`} stroke={c[2]} strokeWidth={8} />)}
    <path d="M-470,-380 L-280,-380 L-240,-500 L-240,-380" fill="#2a3a48" {...ink} strokeWidth={4} />
    <path d="M-200,-520 L520,-520 L520,-300 L-200,-300 Z" fill={c[2]} {...ink} strokeWidth={4} />
    {Array.from({ length: 5 }, (_, i) => <rect key={i} x={-180 + i * 140} y={-500} width={110} height={110} rx={10} fill="#2a2c34" {...ink} strokeWidth={3} />)}
    {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={-180 + i * 50} cy={-250} r={14} fill={i % 2 ? c[0] : '#ffffff'} {...ink} strokeWidth={2} />)}
    <path d="M-520,-200 L540,-200" stroke="#1c1c20" strokeWidth={8} />
    {[-360, 360].map((wx) => <g key={wx} transform={`translate(${wx},-70)`}><circle r={74} fill="#1c1c20" /><circle r={36} fill="#8a8e96" {...ink} strokeWidth={3} /><path d={`M${Math.cos(wheel) * 30},${Math.sin(wheel) * 30} L${-Math.cos(wheel) * 30},${-Math.sin(wheel) * 30}`} stroke="#3a3c44" strokeWidth={6} /></g>)}
    <rect x={-540} y={-160} width={40} height={30} fill="#fff4c0" {...ink} strokeWidth={3} />
  </g>
);

/** Generic road vehicle (sedan / SUV / pickup), side view facing left. */
export const Car: React.FC<{ x: number; y: number; s?: number; kind?: 'sedan' | 'suv' | 'pickup'; c?: string; wheel?: number; flip?: boolean; lights?: boolean }> = ({ x, y, s = 1, kind = 'sedan', c = '#e8e8e4', wheel = 0, flip, lights }) => {
  const h = kind === 'sedan' ? 0 : 60;
  return (
    <g transform={`translate(${x},${y}) scale(${(flip ? -1 : 1) * s},${s})`}>
      <ellipse cx={0} cy={6} rx={430} ry={26} fill="#000" opacity={0.3} />
      <path d={`M-420,-80 C-420,-${160 + h} -380,-${180 + h} -320,-${190 + h} L-200,-${200 + h} L${kind === 'pickup' ? -40 : -160},-${330 + h} L${kind === 'pickup' ? 120 : 220},-${330 + h} L${kind === 'pickup' ? 160 : 320},-${200 + h} L420,-${190 + h} C440,-${180 + h} 440,-100 420,-80 Z`} fill={c} {...ink} strokeWidth={6} />
      <path d={`M-410,-90 L420,-90 L424,-${120 + h * 0.5} L-414,-${120 + h * 0.5} Z`} fill="#000" opacity={0.18} />
      <path d={`M${kind === 'pickup' ? -30 : -150},-${318 + h} L${kind === 'pickup' ? 110 : 210},-${318 + h} L${kind === 'pickup' ? 140 : 290},-${210 + h} L-190,-${210 + h} Z`} fill="#2a3a48" {...ink} strokeWidth={4} />
      <path d={`M${kind === 'pickup' ? 40 : 30},-${318 + h} L${kind === 'pickup' ? 40 : 30},-${210 + h}`} stroke={c} strokeWidth={10} />
      {kind === 'pickup' ? <path d={`M160,-${200 + h} L420,-${200 + h}`} stroke="#1c1c20" strokeWidth={8} /> : null}
      {[-260, 260].map((wx) => <g key={wx} transform={`translate(${wx},-60)`}><circle r={62} fill="#1c1c20" /><circle r={30} fill="#9a9ea6" {...ink} strokeWidth={3} /><path d={`M${Math.cos(wheel) * 24},${Math.sin(wheel) * 24} L${-Math.cos(wheel) * 24},${-Math.sin(wheel) * 24}`} stroke="#4a4c54" strokeWidth={5} /></g>)}
      <rect x={-430} y={-150 - h * 0.3} width={30} height={22} fill={lights ? '#fff4c0' : '#e8e4d0'} {...ink} strokeWidth={2} />
      <rect x={410} y={-150 - h * 0.3} width={20} height={22} fill="#c83030" {...ink} strokeWidth={2} />
      {lights ? <ellipse cx={-700} cy={-60} rx={300} ry={60} fill="#fff4c0" opacity={0.18} /> : null}
    </g>
  );
};
