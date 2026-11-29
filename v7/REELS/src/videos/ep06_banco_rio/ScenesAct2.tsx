// Ep06 — ACT II (A13–A24): the 23 hostages, the operation outside, the next room, the boxes, the escape, the question.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { DocPlaqueSVG } from '../../v4/DocumentarySubtitles';
import { DefsV7, INK7 } from '../../v7/GeometryV7';
import { EMPLOYEE, HUSBAND, MARIA, OUT_EMPLOYEE, OUT_HUSBAND, OUT_MARIA, SeatedPerson } from '../../v7/RigV7';
import { ALICIA, blinkAt, breathePose, crowdExpr, crowdLook, crowdPose, INVESTIGATOR, OFFICER_W, OUT_ALICIA, OUT_INVEST, OUT_OFFICER_W, OUT_POLICE, POLICE_A, POLICE_B, StandingPerson, talkAt } from '../../v7/RigV7Motion';
import { HallBG, HallCounter, HallLight } from '../../v7/BankSetsV7';
import { CrossSection, CrtTV, PoliceGlow, StreetBG, StreetDefs, StreetLamps, StreetMG, TvCordon } from '../../v7/SetsStreetV7';
import { Dim, KitchenBG, KitchenTable, LightPool, OfficeBG, OfficeDesk, Shaft, VaultBG, VaultDoor, VaultTable } from '../../v7/SetsInteriorV7';
import { L_AFTER, L_DUSK, L_HALL, L_KITCHEN, L_OFFICE, P_CHAIR, P_EMPLOYEE, P_HUG, P_HUSBAND } from './Cast';
import { FgPlant } from './ScenesAct1';
import { Dust, ramp, Shot, smooth } from './ShotKit';

const sr = (n: number) => { const x = Math.sin(n * 61.7 + 5.3) * 43758.5; return x - Math.floor(x); };

// ---------------------------------------------------------------------------- A13 the 23 hostages (lateral travelling + reveal)
export const A13: React.FC = () => {
  const f = useCurrentFrame(), p = 'a13';
  const row = Array.from({ length: 12 }, (_, i) => i);
  return (
    <Shot p={p} defs={<DefsV7 p={`${p}b`} />} keys={[{ f: 0, x: 520, y: 1230, zoom: 1.32 }, { f: 110, x: 1780, y: 1230, zoom: 1.26, ease: 'linear' }, { f: 183, x: 1640, y: 1160, zoom: 0.8, ease: 'outCubic' }]}
      bg={<g><HallBG p={p} /><g transform="translate(1680,0)"><HallBG p={`${p}b`} /></g></g>}
      mg={<g>
        <HallCounter p={p} /><g transform="translate(1680,0)"><HallCounter p={`${p}b`} /></g>
        {row.map((i) => {
          const x = 160 + i * 250, special = i === 4 ? 'm' : i === 3 ? 'h' : i === 5 ? 'e' : '';
          const c = crowdLook(i + 7);
          const L = special === 'm' ? MARIA : special === 'h' ? HUSBAND : special === 'e' ? EMPLOYEE : c.L;
          const O = special === 'm' ? OUT_MARIA : special === 'h' ? OUT_HUSBAND : special === 'e' ? OUT_EMPLOYEE : c.O;
          const base = special === 'm' ? P_HUG : special === 'h' ? P_HUSBAND : special === 'e' ? P_EMPLOYEE : crowdPose(i + 1);
          return <SeatedPerson key={i} id={`${p}_r${i}`} x={x} y={1392} s={0.48} L={L} O={O} pose={breathePose(base, f, i + 1)} expr={special === 'm' ? 'worried' : crowdExpr(i + 2)}
            light={L_HALL} headFlip={i % 3 === 1} look={[Math.sin(f * 0.03 + i) * 6 - 2, 2]} blink={blinkAt(f, i + 1)} />;
        })}
        {/* second, nearer row (revealed by the pull-back) */}
        {Array.from({ length: 7 }, (_, i) => {
          const c = crowdLook(i + 20);
          return <SeatedPerson key={`n${i}`} id={`${p}_n${i}`} x={900 + i * 330} y={1700} s={0.6} L={c.L} O={c.O} pose={breathePose(crowdPose(i), f, i + 30)} expr={crowdExpr(i + 4)}
            light={L_HALL} headFlip={i % 2 === 0} look={[-4, 4]} blink={blinkAt(f, i + 30)} />;
        })}
        <HallLight p={p} stripes={0.25} />
        <g transform="translate(1680,0)"><HallLight p={`${p}b`} stripes={0.25} /></g>
        <LightPool id={`${p}_f1`} cx={900} cy={1300} rx={700} ry={400} c="#f4fbff" o={0.45} />
        <LightPool id={`${p}_f2`} cx={2300} cy={1300} rx={700} ry={400} c="#f4fbff" o={0.45} />
        <Dim c="#3a4058" o={0.2} />
      </g>}
    />
  );
};

// ---------------------------------------------------------------------------- A14 the operation, seen from the street
const PressCam: React.FC = () => <g><rect x={-30} y={-36} width={60} height={40} rx={6} fill="#1a1a1e" /><circle cx={0} cy={-16} r={14} fill="#3a3a44" /><rect x={-16} y={-50} width={32} height={14} fill="#2a2a30" /></g>;
export const A14: React.FC = () => {
  const f = useCurrentFrame(), p = 'a14';
  const flashes = [14, 33, 47, 61];
  const fl = flashes.reduce((m, t) => Math.max(m, f >= t && f < t + 4 ? 1 - (f - t) / 4 : 0), 0);
  return (
    <Shot p={p} keys={[{ f: 0, x: 1380, y: 1250, zoom: 1.32 }, { f: 77, x: 980, y: 1210, zoom: 1.22, ease: 'linear' }]}
      defs={<StreetDefs tod="afternoon" />}
      bg={<StreetBG tod="afternoon" p={p} />}
      mg={<g>
        <StreetMG tod="afternoon" f={f} cordon />
        <PoliceGlow x={60} y={1500} f={f} /><PoliceGlow x={1500} y={1500} f={f + 4} r={380} />
        {[[620, 1466, POLICE_B, true], [980, 1470, POLICE_A, false]].map(([x, y, L, fl2], i) => (
          <StandingPerson key={i} id={`${p}_po${i}`} x={x as number} y={y as number} s={0.42} L={L as typeof POLICE_A} O={OUT_POLICE} expr="resolve" light={L_AFTER} headFlip={fl2 as boolean}
            blink={blinkAt(f, i + 2)} f={f} seed={i + 4} st={{ handR: i === 0 ? [80, -640] : undefined }} />
        ))}
        {/* press photographers behind the tape (right) */}
        {Array.from({ length: 4 }, (_, i) => {
          const c = crowdLook(i + 11);
          return <StandingPerson key={`pr${i}`} id={`${p}_pr${i}`} x={1460 + i * 110} y={1560 + (i % 2) * 16} s={0.46} L={c.L} O={c.O} expr="listen" light={L_AFTER} headFlip={false}
            st={{ handR: [40, -900], handL: [-20, -880] }} hold={<PressCam />} blink={blinkAt(f, i + 6)} f={f} seed={i + 8} />;
        })}
        {fl > 0 ? <circle cx={1520} cy={1080} r={260} fill="#fff" opacity={fl * 0.8} style={{ mixBlendMode: 'screen' }} filter="url(#ep6_glow)" /> : null}
      </g>}
      fg={<g filter={`url(#${p}_dof9)`}><path d="M800,1640 Q1300,1720 1900,1660" stroke="#f2d22a" strokeWidth={34} fill="none" /><path d="M800,1640 Q1300,1720 1900,1660" stroke="#111" strokeWidth={34} fill="none" strokeDasharray="50 60" /></g>}
    />
  );
};

// ---------------------------------------------------------------------------- A15 from the floor: the room next door (light under a closed door)
export const A15: React.FC = () => {
  const f = useCurrentFrame(), p = 'a15';
  const sh = (k: number) => 380 + ((f * (2 + k) + k * 150) % 420);
  return (
    <Shot p={p} keys={[{ f: 0, x: 540, y: 1220, zoom: 1.0 }, { f: 154, x: 540, y: 1150, zoom: 1.75, ease: 'inOutCubic' }]} vignette={0.5} drift={0.2}
      mg={<g>
        <rect x={-600} y={-400} width={2300} height={1560} fill="#3c3a44" />
        {Array.from({ length: 10 }, (_, i) => <rect key={i} x={-560 + i * 230} y={160} width={210} height={940} fill="#45434e" stroke="#33313a" strokeWidth={4} />)}
        <rect x={360} y={430} width={360} height={720} fill="#5a3a28" stroke={INK7} strokeWidth={10} />
        <rect x={380} y={450} width={320} height={690} fill="#6a4430" />
        {[470, 760].map((y) => <rect key={y} x={410} y={y} width={260} height={260} rx={6} fill="none" stroke="#4a2e1e" strokeWidth={6} />)}
        <circle cx={670} cy={810} r={14} fill="#c9a24a" stroke={INK7} strokeWidth={4} />
        <rect x={-600} y={1150} width={2300} height={1000} fill="#5a5560" />
        {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${-900 + i * 180},2200 L${540 + (-900 + i * 180 - 540) * 0.25},1150`} stroke="#4a4652" strokeWidth={4} />)}
        {[1180, 1240, 1340, 1500, 1750].map((y) => <path key={y} d={`M-600,${y} L1700,${y}`} stroke="#4a4652" strokeWidth={4} />)}
        {/* the line of light under the door + spill, interrupted by moving shadows */}
        <rect x={380} y={1140} width={320} height={10} fill="#ffe6b0" />
        <polygon points="380,1150 700,1150 900,1700 180,1700" fill="#ffd89a" opacity={0.28} style={{ mixBlendMode: 'screen' }} />
        {[0, 1].map((k) => <g key={k}><rect x={sh(k)} y={1138} width={46} height={14} fill="#1a1418" /><polygon points={`${sh(k)},1150 ${sh(k) + 46},1150 ${sh(k) + 90 + (sh(k) - 540) * 0.6},1700 ${sh(k) - 20 + (sh(k) - 540) * 0.6},1700`} fill="#1a1418" opacity={0.45} /></g>)}
        <Dim c="#1e1a26" o={0.45} />
        {/* her hand flat on the floor, near and soft */}
        <g filter={`url(#${p}_dof5)`} transform="translate(140,1700) rotate(-12)">
          <path d="M-150,40 C-80,-10 20,-20 80,-6 C130,4 150,40 120,60 L-150,90 Z" fill={MARIA.skin} stroke={INK7} strokeWidth={6} />
          <path d="M-150,60 C-60,40 40,40 120,60 L-150,90 Z" fill={MARIA.skinShade} />
          <path d="M-420,60 L-150,40 L-150,110 L-420,140 Z" fill={OUT_MARIA.top} />
        </g>
        <g filter={`url(#${p}_dof9)`}><rect x={900} y={300} width={110} height={1800} fill="#8f949c" /><rect x={-120} y={-400} width={1500} height={420} fill="#1b1416" /></g>
      </g>}
    />
  );
};

// ---------------------------------------------------------------------------- A16 the cordon holds (dusk)
export const A16: React.FC = () => {
  const f = useCurrentFrame(), p = 'a16';
  return (
    <Shot p={p} keys={[{ f: 0, x: 380, y: 1180, zoom: 1.45 }, { f: 62, x: 520, y: 1170, zoom: 1.5, ease: 'linear' }]}
      defs={<StreetDefs tod="dusk" />}
      bg={<StreetBG tod="dusk" p={p} />}
      mg={<g>
        <StreetMG tod="dusk" f={f} cordon />
        <StreetLamps tod="dusk" />
        <PoliceGlow x={60} y={1500} f={f} r={420} o={0.35} />
        <StandingPerson id={`${p}_po`} x={470} y={1468} s={0.46} L={POLICE_B} O={OUT_POLICE} expr="resolve" light={L_DUSK} headFlip look={[-6, -2]}
          st={{ handR: [60, -640], headTilt: 2 }} hold={<rect x={-10} y={-40} width={20} height={44} rx={4} fill="#1a1a1e" />} blink={blinkAt(f, 4)} f={f} seed={4} />
        <Dim c="#2a2a50" o={0.3} />
      </g>}
    />
  );
};

// ---------------------------------------------------------------------------- A17 the boxes open, one after another (no people shown)
export const A17: React.FC = () => {
  const f = useCurrentFrame(), p = 'a17';
  const open = (i: number) => { const r = Math.floor(i / 12), c = i % 12; const st = 6 + c * 7 + r * 3 + sr(i) * 6; return sr(i + 3) > 0.25 ? smooth(f, st, st + 12) : 0; };
  return (
    <Shot p={p} keys={[{ f: 0, x: 180, y: 700, zoom: 1.5 }, { f: 120, x: 860, y: 700, zoom: 1.42, ease: 'linear' }, { f: 168, x: 640, y: 560, zoom: 2.2, ease: 'inOutCubic' }, { f: 214, x: 584, y: 528, zoom: 3.1, ease: 'linear' }]} vignette={0.42}
      mg={<g>
        <VaultBG f={f} open={open} medalBox={30} />
        <VaultTable />
        <LightPool id={`${p}_lp`} cx={540} cy={640} rx={760} ry={560} c="#e8f4ff" o={0.65} />
        <LightPool id={`${p}_gold`} cx={584} cy={528} rx={90} ry={70} c="#ffd27a" o={smooth(f, 150, 190) * 0.9} mode="screen" />
        <Dim c="#2c3446" o={0.3} />
        <Dust f={f} x={0} y={260} w={1100} h={900} n={50} c="#e8f2ff" />
      </g>}
      fg={<g filter={`url(#${p}_dof5)`}><VaultDoor /></g>}
    />
  );
};

// ---------------------------------------------------------------------------- A18 the agents enter: flashlights in an empty vault
export const A18: React.FC = () => {
  const f = useCurrentFrame(), p = 'a18';
  const beam = (ox: number, oy: number, ang: number, k: string) => {
    const a = (ang * Math.PI) / 180, L = 1500, w = 0.16;
    const x1 = ox + Math.cos(a - w) * L, y1 = oy + Math.sin(a - w) * L, x2 = ox + Math.cos(a + w) * L, y2 = oy + Math.sin(a + w) * L;
    return <g key={k} style={{ mixBlendMode: 'screen' }} opacity={0.55}>
      <linearGradient id={`${p}_${k}`} gradientUnits="userSpaceOnUse" x1={ox} y1={oy} x2={ox + Math.cos(a) * L} y2={oy + Math.sin(a) * L}><stop offset="0" stopColor="#fff6dc" stopOpacity={0.95} /><stop offset="1" stopColor="#fff6dc" stopOpacity={0} /></linearGradient>
      <polygon points={`${ox},${oy} ${x1},${y1} ${x2},${y2}`} fill={`url(#${p}_${k})`} />
    </g>;
  };
  const a1 = -8 + Math.sin(f * 0.05) * 18, a2 = 12 + Math.sin(f * 0.04 + 1.5) * 16;
  return (
    <Shot p={p} keys={[{ f: 0, x: 420, y: 820, zoom: 1.1 }, { f: 132, x: 560, y: 760, zoom: 1.26, ease: 'linear' }]} vignette={0.5} drift={0.8}
      mg={<g>
        <VaultBG f={f} dark open={(i) => (sr(i) > 0.15 ? 0.8 + 0.2 * sr(i + 1) : 0)} />
        <VaultTable dark />
        <Dim c="#0c0e14" o={0.55} />
        {beam(-150, 900, a1, 'b1')}
        {beam(-60, 940, a2, 'b2')}
        {[0, 1].map((k) => <StandingPerson key={k} id={`${p}_ag${k}`} x={40 + k * 150 + smooth(f, 0, 90) * 90} y={1520 + k * 20} s={0.66} L={k ? POLICE_A : POLICE_B} O={OUT_POLICE} expr="resolve" light={[1, -0.3]} headFlip
          st={{ handR: [130, -560 + k * 20] }} sil={`${p}_sil`} f={f} seed={k + 1} />)}
        <Dust f={f} x={0} y={500} w={1100} h={700} n={60} c="#fff6dc" />
      </g>}
    />
  );
};

// ---------------------------------------------------------------------------- A19 the drain: an empty boat drifts into the dark
export const A19: React.FC = () => {
  const f = useCurrentFrame(), p = 'a19';
  return (
    <Shot p={p} keys={[{ f: 0, x: 640, y: 1930, zoom: 1.7 }, { f: 75, x: 420, y: 1940, zoom: 1.82, ease: 'linear' }]} vignette={0.55} defs={<StreetDefs tod="dusk" />}
      mg={<CrossSection f={f} boatX={900 - f * 15} />}
    />
  );
};

// ---------------------------------------------------------------------------- A20 the image everybody kept: TVs in a shop window
export const A20: React.FC = () => {
  const f = useCurrentFrame(), p = 'a20';
  return (
    <Shot p={p} keys={[{ f: 0, x: -10, y: 1110, zoom: 1.05 }, { f: 90, x: 0, y: 1050, zoom: 1.95, ease: 'inOutCubic' }]} vignette={0.4}
      defs={<StreetDefs tod="dusk" />}
      bg={<StreetBG tod="dusk" p={p} />}
      mg={<g>
        <StreetMG tod="dusk" f={f} tvScreen />
        <StreetLamps tod="dusk" xs={[-420, 360]} />
        <LightPool id={`${p}_tv`} cx={0} cy={1100} rx={420} ry={300} c="#9fc8ff" o={0.6} mode="screen" />
        {[[-150, 1500, 0.5], [120, 1520, 0.52], [330, 1490, 0.46]].map(([x, y, s], i) => (
          <StandingPerson key={i} id={`${p}_v${i}`} x={x} y={y} s={s} L={crowdLook(i + 2).L} O={crowdLook(i + 2).O} expr="listen" light={L_DUSK} headFlip={i === 0} sil={`${p}_sil`} f={f} seed={i} />
        ))}
      </g>}
    />
  );
};

// ---------------------------------------------------------------------------- A21 a branch surrounded, an escape underground
export const A21: React.FC = () => {
  const f = useCurrentFrame(), p = 'a21';
  return (
    <Shot p={p} keys={[{ f: 0, x: 540, y: 1280, zoom: 0.6 }, { f: 100, x: 540, y: 1340, zoom: 0.66, ease: 'linear' }]} vignette={0.35} defs={<StreetDefs tod="dusk" />}
      mg={<CrossSection f={f} boatX={300 - f * 6} ringO={0.7 + 0.3 * Math.sin(f * 0.15)} />}
    />
  );
};

// ---------------------------------------------------------------------------- A22 the investigators' question (office, night)
export const A22: React.FC = () => {
  const f = useCurrentFrame(), p = 'a22';
  return (
    <Shot p={p} keys={[{ f: 0, x: 380, y: 1050, zoom: 1.02 }, { f: 170, x: 420, y: 560, zoom: 1.34, ease: 'inOutCubic' }, { f: 265, x: 430, y: 420, zoom: 1.75, ease: 'linear' }]} vignette={0.42}
      mg={<g>
        <OfficeBG f={f} pinsT={ramp(f, 10, 140)} />
        <StandingPerson id={`${p}_inv`} x={780} y={1250} s={0.64} L={INVESTIGATOR} O={OUT_INVEST} expr={f > 170 ? 'resolve' : 'listen'} light={L_OFFICE} look={[-10, -6]}
          st={{ handR: [40, -760 + Math.sin(f * 0.04) * 6], headTilt: -4 }} blink={blinkAt(f, 6)} f={f} seed={6} />
        <OfficeDesk x={300} y={1240} f={f} />
        <LightPool id={`${p}_lamp`} cx={600} cy={1140} rx={520} ry={300} c="#ffd88f" o={0.85} />
        <LightPool id={`${p}_board`} cx={420} cy={380} rx={620} ry={420} c="#ffe2b0" o={0.5} />
        <Shaft id={`${p}_moon`} pts="-640,40 -220,40 200,1400 -400,1400" c="#9fb8ff" o={0.25} />
        <Dim c="#20263a" o={0.35} />
      </g>}
      fg={<g filter={`url(#${p}_dof9)`} transform="translate(740,1500)"><rect x={-60} y={-10} width={120} height={16} rx={6} fill="#b8933a" /><rect x={-6} y={-150} width={12} height={140} fill="#b8933a" /><path d="M-110,-150 C-100,-200 100,-200 110,-150 Z" fill="#1f4a34" /></g>}
    />
  );
};

// ---------------------------------------------------------------------------- A23 far from the bank (dusk travelling away)
export const A23: React.FC = () => {
  const f = useCurrentFrame(), p = 'a23';
  return (
    <Shot p={p} keys={[{ f: 0, x: 820, y: 1000, zoom: 1.0 }, { f: 95, x: 1880, y: 960, zoom: 1.08, ease: 'linear' }]}
      defs={<StreetDefs tod="dusk" />}
      bg={<StreetBG tod="dusk" p={p} />}
      mg={<g>
        <StreetMG tod="dusk" f={f} />
        <StreetLamps tod="dusk" xs={[640, 1600, 2400]} />
        <LightPool id={`${p}_w`} cx={1830} cy={900} rx={300} ry={220} c="#ffd27a" o={0.6} mode="screen" />
        <Dim c="#2a2a50" o={0.25} />
      </g>}
      fg={<g filter={`url(#${p}_dof9)`}><rect x={1260} y={300} width={90} height={1900} fill="#1e1a1c" /></g>}
    />
  );
};

// ---------------------------------------------------------------------------- A24 Alicia Beatriz Di Tullio gives her statement
export const A24: React.FC = () => {
  const f = useCurrentFrame(), p = 'a24';
  return (
    <Shot p={p} keys={[{ f: 0, x: 560, y: 1010, zoom: 1.2 }, { f: 225, x: 500, y: 980, zoom: 1.42, ease: 'linear' }]}
      mg={<g>
        <KitchenBG f={f} />
        <Shaft id={`${p}_win`} pts="560,120 980,120 1200,1500 300,1500" c="#fff1cc" o={0.4} />
        <SeatedPerson id={`${p}_al`} x={300} y={1630} s={0.7} L={ALICIA} O={OUT_ALICIA} pose={breathePose({ ...P_CHAIR, headTilt: f > 150 ? -8 : -2 }, f, 2)} expr={f > 150 ? 'downcast' : 'resolve'} light={L_KITCHEN} headFlip
          look={f > 150 ? [-2, 8] : [-8, 0]} blink={blinkAt(f, 2)} talk={talkAt(f, 1, f < 150 || f > 185)} />
        <SeatedPerson id={`${p}_of`} x={830} y={1630} s={0.66} L={OFFICER_W} O={OUT_OFFICER_W} pose={breathePose({ ...P_CHAIR, headTilt: -10, wrR: [10, -360], wrL: [-60, -370] }, f, 5)} expr="listen" light={L_KITCHEN}
          look={[-4, 8]} blink={blinkAt(f, 5)} />
        <KitchenTable x={560} y={1340} f={f} writing={ramp(f, 20, 220)} />
        <LightPool id={`${p}_day`} cx={760} cy={700} rx={700} ry={600} c="#fff6dc" o={0.4} />
      </g>}
      fg={<FgPlant x={1180} y={2000} flip />}
      overlay={<svg width={1080} height={1920} style={{ position: 'absolute' }}><DocPlaqueSVG title="Alicia Beatriz Di Tullio" subtitle="Declaró ante los investigadores" startFrame={10} /></svg>}
    />
  );
};

void CrtTV; void TvCordon; void Dust; void L_HALL;
