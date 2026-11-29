// Ep06 — ACT I (A01–A12): the hook, the cordon, the morning, the desk, under the table, the trial memory.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { DocPlaqueSVG } from '../../v4/DocumentarySubtitles';
import { INK7, Tube } from '../../v7/GeometryV7';
import { EMPLOYEE, HUSBAND, MARIA, OUT_EMPLOYEE, OUT_HUSBAND, OUT_MARIA, RestHand, SeatedPerson } from '../../v7/RigV7';
import { blinkAt, breathePose, crowdExpr, crowdLook, crowdPose, lerpPose, OUT_POLICE, POLICE_A, POLICE_B, StandingPerson, talkAt, walkPhase } from '../../v7/RigV7Motion';
import { HallBG, HallCounter, HallLight, UnderDeskBG, UnderDeskFG, UnderDeskLight } from '../../v7/BankSetsV7';
import { CrossSection, PoliceGlow, StreetBG, StreetDefs, StreetLamps, StreetMG } from '../../v7/SetsStreetV7';
import { CourtBG, Dim, LightPool, Shaft, VaultBG, VaultDoor, VaultTable, WitnessTable } from '../../v7/SetsInteriorV7';
import { L_AFTER, L_COURT, L_DESK, L_HALL, L_MORNING, L_TOP, MARIA_OLD, P_CHAIR, P_EMPLOYEE, P_HUG, P_HUSBAND } from './Cast';
import { Dust, ramp, Shot, smooth } from './ShotKit';

const sr = (n: number) => { const x = Math.sin(n * 51.3 + 3.1) * 43758.5; return x - Math.floor(x); };

/** Glass entrance (left end of the banking hall) with bright exterior daylight. */
const EntranceWall: React.FC<{ open?: number }> = ({ open = 1 }) => (
  <g>
    <rect x={-900} y={380} width={900} height={890} fill="#b9ad9c" />
    {Array.from({ length: 5 }, (_, i) => <rect key={i} x={-880 + i * 180} y={400} width={160} height={240} fill="#c4b9a8" stroke="#9a8f7e" strokeWidth={3} />)}
    <rect x={-620} y={660} width={480} height={606} fill="#fff4d8" stroke="#8d939a" strokeWidth={16} />
    <rect x={-600} y={680} width={440} height={300} fill="#cfe2ea" />
    {[-560, -420, -300].map((x, i) => <ellipse key={i} cx={x} cy={760 + i * 10} rx={90} ry={60} fill="#a9c79a" opacity={0.8} />)}
    <rect x={-600} y={980} width={440} height={286} fill="#f2e6c8" />
    <path d="M-380,660 L-380,1266" stroke="#8d939a" strokeWidth={10} />
    {/* door leaves swung open */}
    <path d={`M-620,668 L${-620 + 200 * (1 - open)},${690 - 30 * open} L${-620 + 200 * (1 - open)},${1250 + 20 * open} L-620,1262 Z`} fill="#9fb6c4" opacity={0.5} stroke="#8d939a" strokeWidth={8} />
    <path d={`M-140,668 L${-140 - 200 * (1 - open)},${690 - 30 * open} L${-140 - 200 * (1 - open)},${1250 + 20 * open} L-140,1262 Z`} fill="#9fb6c4" opacity={0.5} stroke="#8d939a" strokeWidth={8} />
    <rect x={-900} y={1266} width={900} height={950} fill="#a9a093" />
    <path d="M-900,1266 L0,1266" stroke={INK7} strokeWidth={6} />
  </g>
);

/** Out-of-focus potted plant in the near foreground (organic leaves, dark value). */
export const FgPlant: React.FC<{ x: number; y: number; flip?: boolean }> = ({ x, y, flip }) => (
  <g transform={`translate(${x},${y}) scale(${flip ? -1 : 1},1)`} filter="url(#fgPlantBlur)">
    <filter id="fgPlantBlur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9" /></filter>
    <path d="M-120,0 L-100,-180 L100,-180 L120,0 Z" fill="#3a2418" />
    {Array.from({ length: 9 }, (_, i) => {
      const a = -150 + i * 32, L = 420 + (i % 3) * 90;
      return <path key={i} d={`M0,-170 C${a * 0.6},${-260 - L * 0.3} ${a * 1.4},${-200 - L * 0.7} ${a * 1.8},${-160 - L}`} stroke={i % 2 ? '#1f3a26' : '#284a30'} strokeWidth={48 - (i % 3) * 8} strokeLinecap="round" fill="none" />;
    })}
  </g>
);
/** Three judges behind the raised bench (bench front occludes them). */
export const Judges: React.FC<{ f: number }> = ({ f }) => (
  <g>
    {[260, 540, 820].map((x, i) => {
      const c = crowdLook(i * 2 + 1);
      return <SeatedPerson key={i} id={`jdg${i}`} x={x} y={560} s={0.42} L={c.L} O={{ ...c.O, top: '#2a2a32', topShade: '#16161c', topLight: '#44444e', tie: '#5a1a22' }}
        pose={breathePose(P_CHAIR, f, i + 1)} expr={i === 1 ? 'resolve' : 'neutral'} light={L_COURT} headFlip={i === 0} look={[i === 1 ? 0 : -6, 4]} blink={blinkAt(f, i + 11)} />;
    })}
  </g>
);

// ---------------------------------------------------------------------------- A01 police enters, hostages
export const A01: React.FC = () => {
  const f = useCurrentFrame(), p = 'a01';
  const turn = smooth(f, 26, 46);
  const seats = [500, 760, 1020, 1280, 1540];
  return (
    <Shot p={p} keys={[{ f: 0, x: 1160, y: 1240, zoom: 1.3 }, { f: 111, x: 360, y: 1210, zoom: 1.12, ease: 'outCubic' }]}
      bg={<g transform="translate(300,0)"><HallBG p={p} /></g>}
      mg={<g>
        <g transform="translate(300,0)"><HallCounter p={p} /></g>
        <EntranceWall />
        <Shaft id={`${p}_sh`} pts="-620,1266 -140,1266 900,1920 -900,1920" c="#fff0c8" o={0.55} />
        {seats.map((x, i) => {
          const isM = i === 1, isH = i === 0, isE = i === 2;
          const cl = crowdLook(i + 3);
          const L = isM ? MARIA : isH ? HUSBAND : isE ? EMPLOYEE : cl.L;
          const O = isM ? OUT_MARIA : isH ? OUT_HUSBAND : isE ? OUT_EMPLOYEE : cl.O;
          const base = isM ? P_HUG : isH ? P_HUSBAND : isE ? P_EMPLOYEE : crowdPose(i);
          const pose = breathePose({ ...base, headTilt: base.headTilt + turn * 6 }, f, i + 1);
          return <SeatedPerson key={i} id={`${p}_s${i}`} x={x} y={1392} s={0.5} L={L} O={O} pose={pose}
            expr={turn > 0.5 ? (isH ? 'calmConcern' : 'startled') : (isM ? 'worried' : crowdExpr(i))} look={[-12 * turn - 2, -4 * turn]} light={L_HALL} blink={blinkAt(f, i + 2)} />;
        })}
        {[0, 1].map((k) => {
          const x = -420 + k * 140 + smooth(f, 10 + k * 8, 100) * 260, dist = (x + 420) / 0.46;
          return <StandingPerson key={k} id={`${p}_pol${k}`} x={x} y={1300 + k * 10} s={0.46} L={k ? POLICE_B : POLICE_A} O={OUT_POLICE} expr="resolve" light={L_HALL}
            st={{ walk: walkPhase(dist), facing: 1 }} headFlip sil={`${p}_silBlue`} f={f} seed={k + 5} />;
        })}
        <HallLight p={p} stripes={0.35} />
        <Dim c="#4a5068" o={0.25} />
        <Dust f={f} x={-600} y={900} w={1200} h={700} n={40} />
      </g>}
      fg={<FgPlant x={1500} y={1900} />}
    />
  );
};

// ---------------------------------------------------------------------------- A02 empty vault
export const A02: React.FC = () => {
  const f = useCurrentFrame(), p = 'a02';
  return (
    <Shot p={p} keys={[{ f: 0, x: 560, y: 760, zoom: 1.02 }, { f: 72, x: 590, y: 730, zoom: 1.16, ease: 'linear' }]} vignette={0.42}
      mg={<g>
        <VaultBG f={f} open={(i) => (sr(i) > 0.3 ? 0.55 + 0.45 * sr(i + 7) : 0)} />
        <VaultTable />
        <LightPool id={`${p}_lp`} cx={540} cy={700} rx={700} ry={600} c="#e8f4ff" o={0.7} />
        <Dim c="#2c3446" o={0.35} />
        <Dust f={f} x={100} y={260} w={900} h={900} n={50} c="#e8f2ff" />
      </g>}
      fg={<g filter={`url(#${p}_dof5)`}><VaultDoor /></g>}
    />
  );
};

// ---------------------------------------------------------------------------- A03 exterior: hours surrounded
export const A03: React.FC = () => {
  const f = useCurrentFrame(), p = 'a03';
  return (
    <Shot p={p} keys={[{ f: 0, x: 780, y: 640, zoom: 1.16 }, { f: 100, x: 780, y: 1110, zoom: 1.2, ease: 'outCubic' }, { f: 176, x: 790, y: 1150, zoom: 1.42, ease: 'linear' }]}
      defs={<StreetDefs tod="afternoon" />}
      bg={<StreetBG tod="afternoon" p={p} />}
      mg={<g>
        <StreetMG tod="afternoon" f={f} cordon />
        <PoliceGlow x={60} y={1500} f={f} />
        <PoliceGlow x={1500} y={1500} f={f + 4} r={380} />
        {[[400, 1470, POLICE_A, true], [1150, 1478, POLICE_B, false], [1250, 1462, POLICE_A, false]].map(([x, y, L, fl], i) => (
          <StandingPerson key={i} id={`${p}_po${i}`} x={x as number} y={y as number} s={0.4} L={L as typeof POLICE_A} O={OUT_POLICE} expr={i === 1 ? 'listen' : 'resolve'}
            look={[-6, -2]} light={L_AFTER} headFlip={fl as boolean} blink={blinkAt(f, i + 3)} f={f} seed={i + 2}
            st={{ handR: i === 1 ? [70, -620 + Math.sin(f * 0.05) * 4] : undefined, headTilt: i === 2 ? -4 : 2 }} />
        ))}
        {/* onlookers behind the tape (far right, quiet silhouettes) */}
        {Array.from({ length: 6 }, (_, i) => (
          <StandingPerson key={`o${i}`} id={`${p}_on${i}`} x={1700 + i * 70} y={1440 + (i % 2) * 14} s={0.3} L={crowdLook(i).L} O={crowdLook(i).O} expr="listen" light={L_AFTER} headFlip={i % 2 === 0} sil={`${p}_sil`} f={f} seed={i} />
        ))}
      </g>}
      fg={<g filter={`url(#${p}_dof5)`}><rect x={-200} y={1600} width={120} height={900} fill="#2a2420" /><path d="M-300,1640 Q200,1700 700,1660" stroke="#f2d22a" strokeWidth={30} fill="none" opacity={0.9} /></g>}
    />
  );
};

// ---------------------------------------------------------------------------- A04 cross-section: the cordon was only on the surface
export const A04: React.FC = () => {
  const f = useCurrentFrame(), p = 'a04';
  return (
    <Shot p={p} keys={[{ f: 0, x: 540, y: 660, zoom: 1.12 }, { f: 100, x: 540, y: 780, zoom: 0.98, ease: 'outCubic' }, { f: 200, x: 560, y: 1880, zoom: 1.04, ease: 'inOutCubic' }, { f: 227, x: 580, y: 1900, zoom: 1.1, ease: 'linear' }]}
      vignette={0.4} defs={<StreetDefs tod="dusk" />}
      mg={<CrossSection f={f} ringO={0.6 + 0.4 * Math.sin(f * 0.12)} boatX={null} />}
    />
  );
};

// ---------------------------------------------------------------------------- A05 morning street + date plaque
export const A05: React.FC = () => {
  const f = useCurrentFrame(), p = 'a05';
  const walkers = [{ x0: -520, v: 2.1, i: 2 }, { x0: -760, v: 1.7, i: 5 }];
  return (
    <Shot p={p} keys={[{ f: 0, x: -160, y: 1010, zoom: 1.02 }, { f: 138, x: 720, y: 990, zoom: 1.06, ease: 'linear' }]}
      defs={<StreetDefs tod="morning" />}
      bg={<StreetBG tod="morning" p={p} />}
      mg={<g>
        <StreetMG tod="morning" f={f} />
        {walkers.map((w, k) => {
          const x = w.x0 + f * w.v, c = crowdLook(w.i);
          return <StandingPerson key={k} id={`${p}_w${k}`} x={x} y={1450 + k * 16} s={0.38} L={c.L} O={c.O} expr="neutral" light={L_MORNING} headFlip
            st={{ walk: walkPhase((x - w.x0) / 0.38), facing: 1 }} blink={blinkAt(f, k + 4)} f={f} seed={k + 9} />;
        })}
        <LightPool id={`${p}_sun`} cx={300} cy={700} rx={1400} ry={900} c="#fff1c8" o={0.5} />
      </g>}
      overlay={<svg width={1080} height={1920} style={{ position: 'absolute' }}><DocPlaqueSVG title="13 de enero de 2006" subtitle="San Isidro, provincia de Buenos Aires" startFrame={6} /></svg>}
    />
  );
};

// ---------------------------------------------------------------------------- A06 María and her husband walk to the bank
export const A06: React.FC = () => {
  const f = useCurrentFrame(), p = 'a06';
  const mx = -40 + f * 3.1, hx = mx - 150;
  return (
    <Shot p={p} keys={[{ f: 0, x: 20, y: 1150, zoom: 1.6 }, { f: 117, x: 380, y: 1140, zoom: 1.52, ease: 'linear' }]}
      defs={<StreetDefs tod="morning" />}
      bg={<StreetBG tod="morning" p={p} />}
      mg={<g>
        <StreetMG tod="morning" f={f} />
        <StandingPerson id={`${p}_h`} x={hx} y={1438} s={0.44} L={HUSBAND} O={{ ...OUT_HUSBAND }} expr="neutral" light={L_MORNING} headFlip
          st={{ walk: walkPhase((hx + 190) / 0.44), facing: 1, headTilt: 3 }} look={[-8, 0]} blink={blinkAt(f, 2)} talk={talkAt(f, 3, f > 30 && f < 70)} f={f} seed={2} />
        <StandingPerson id={`${p}_m`} x={mx} y={1452} s={0.45} L={MARIA} O={OUT_MARIA} expr="neutral" light={L_MORNING} headFlip
          st={{ walk: walkPhase((mx + 40) / 0.45) + 1.2, facing: 1, headTilt: f > 40 && f < 80 ? -4 : 0 }} look={f > 40 && f < 80 ? [8, 0] : [-6, 0]} blink={blinkAt(f, 5)} f={f} seed={5} />
        <LightPool id={`${p}_sun`} cx={0} cy={900} rx={1200} ry={900} c="#fff1c8" o={0.45} />
      </g>}
      fg={<g filter={`url(#${p}_dof9)`}><rect x={760} y={500} width={70} height={1500} fill="#2e2a2a" /><ellipse cx={780} cy={420} rx={300} ry={160} fill="#2f4a2c" /></g>}
      overlay={<svg width={1080} height={1920} style={{ position: 'absolute' }}><DocPlaqueSVG title="María Virginia García Regueira" subtitle="Clienta de la sucursal" startFrame={8} /></svg>}
    />
  );
};

// ---------------------------------------------------------------------------- A07 at the desk — "de pronto"
const ServiceDesk: React.FC = () => (
  <g>
    <ellipse cx={780} cy={1520} rx={320} ry={30} fill="#000" opacity={0.3} />
    <rect x={540} y={1150} width={500} height={34} fill="#d9cdb8" stroke={INK7} strokeWidth={6} />
    <rect x={560} y={1184} width={460} height={330} fill="#7a5640" stroke={INK7} strokeWidth={6} />
    <rect x={580} y={1210} width={420} height={60} fill="#86624a" />
    <g transform="translate(900,1010)">
      <rect x={-80} y={0} width={160} height={130} rx={12} fill="#d6cfbc" stroke={INK7} strokeWidth={5} />
      <rect x={-64} y={14} width={128} height={92} rx={8} fill="#2a4050" />
      <rect x={-30} y={130} width={60} height={20} fill="#bdb6a2" stroke={INK7} strokeWidth={4} />
    </g>
    <rect x={600} y={1120} width={150} height={30} fill="#2a2a30" />
    <path d="M620,1136 l110,0" stroke="#555" strokeWidth={4} />
    <g transform="translate(790,1134) rotate(-4)"><rect x={-60} y={-8} width={120} height={14} fill="#f4f1e8" stroke={INK7} strokeWidth={3} /></g>
    <rect x={660} y={1100} width={36} height={40} rx={6} fill="#2f6a4a" stroke={INK7} strokeWidth={3} />
    {[668, 676, 684].map((x) => <path key={x} d={`M${x},1100 L${x - 4},1070`} stroke={['#c0272d', '#2a5a9a', '#222'][(x - 668) / 8]} strokeWidth={4} />)}
  </g>
);
export const A07: React.FC = () => {
  const f = useCurrentFrame(), p = 'a07';
  const hit = 91, st = smooth(f, hit, hit + 5);
  const chair = (x: number) => <g><rect x={x - 90} y={1250} width={180} height={24} rx={6} fill="#3a4a6a" stroke={INK7} strokeWidth={4} /><rect x={x - 80} y={1080} width={160} height={170} rx={20} fill="#34425f" stroke={INK7} strokeWidth={4} /><path d={`M${x - 70},1274 L${x - 80},1500 M${x + 70},1274 L${x + 80},1500`} stroke="#555" strokeWidth={10} /></g>;
  const custPose = (lean: number) => ({ ...P_CHAIR, headTilt: P_CHAIR.headTilt + lean * 10, shL: [P_CHAIR.shL[0] - lean * 20, P_CHAIR.shL[1] + lean * 30] as [number, number], shR: [P_CHAIR.shR[0] - lean * 20, P_CHAIR.shR[1] + lean * 30] as [number, number], headAt: [P_CHAIR.headAt[0] - lean * 30, P_CHAIR.headAt[1] + lean * 30] as [number, number] });
  return (
    <Shot p={p} keys={[{ f: 0, x: 440, y: 1110, zoom: 1.16 }, { f: hit, x: 500, y: 1095, zoom: 1.24, ease: 'linear' }, { f: 109, x: 560, y: 1060, zoom: 1.42, ease: 'outCubic' }]}
      kicks={[{ f: hit, amp: 14, dur: 12 }]}
      bg={<HallBG p={p} />}
      mg={<g>
        <HallCounter p={p} />
        <SeatedPerson id={`${p}_e`} x={790} y={1500} s={0.58} L={EMPLOYEE} O={OUT_EMPLOYEE} pose={breathePose(custPose(st * -0.4), f, 3)} expr={st > 0.5 ? 'startled' : 'listen'} light={L_HALL}
          look={st > 0.5 ? [-12, -8] : [-10, 2]} blink={st > 0.5 ? 0 : blinkAt(f, 3)} talk={st < 0.5 ? talkAt(f, 2) : 0} />
        <ServiceDesk />
        {chair(160)}{chair(400)}
        <SeatedPerson id={`${p}_h`} x={160} y={1500} s={0.58} L={HUSBAND} O={OUT_HUSBAND} pose={breathePose(custPose(st * 0.5), f, 1)} expr={st > 0.5 ? 'startled' : 'listen'} light={L_HALL} headFlip
          look={st > 0.5 ? [8, -10] : [-10, 0]} blink={st > 0.5 ? 0 : blinkAt(f, 1)} />
        <SeatedPerson id={`${p}_m`} x={400} y={1500} s={0.58} L={MARIA} O={OUT_MARIA} pose={breathePose(custPose(st * 0.6), f, 2)} expr={st > 0.5 ? 'startled' : 'neutral'} light={L_HALL} headFlip
          look={st > 0.5 ? [6, -10] : [-12, 2]} blink={st > 0.5 ? 0 : blinkAt(f, 2)} />
        <HallLight p={p} stripes={0.3} />
        <LightPool id={`${p}_fl`} cx={560} cy={900} rx={700} ry={500} c="#f4fbff" o={0.45} />
      </g>}
      fg={<FgPlant x={-120} y={1950} flip />}
    />
  );
};

// ---------------------------------------------------------------------------- A08 the three, under the desk
export const A08: React.FC = () => {
  const f = useCurrentFrame(), p = 'a08';
  const settle = smooth(f, 0, 14);
  return (
    <Shot p={p} keys={[{ f: 0, x: 560, y: 1010, zoom: 1.0 }, { f: 108, x: 560, y: 960, zoom: 1.16, ease: 'linear' }]} vignette={0.4}
      kicks={[{ f: 0, amp: 10, dur: 10 }]}
      bg={<UnderDeskBG p={p} />}
      mg={<g>
        <SeatedPerson id={`${p}_h`} x={250} y={1790} s={1.08} L={HUSBAND} O={OUT_HUSBAND} pose={breathePose({ ...P_HUSBAND, headTilt: 8 }, f, 1, 1.4)} expr="calmConcern" light={L_DESK} headFlip look={[-10, -2]} blink={blinkAt(f, 1)} />
        <SeatedPerson id={`${p}_e`} x={880} y={1800} s={1.06} L={EMPLOYEE} O={OUT_EMPLOYEE} pose={breathePose(P_EMPLOYEE, f, 3, 1.4)} expr="downcast" light={L_DESK} look={[-4, 9]} blink={blinkAt(f, 3)} />
        <SeatedPerson id={`${p}_m`} x={560} y={1830 + (1 - settle) * 60} s={1.14} L={MARIA} O={OUT_MARIA} pose={breathePose(P_HUG, f, 2, 1.6)} expr="worried" light={L_DESK} look={[-9 + Math.sin(f * 0.05) * 4, -3]} blink={blinkAt(f, 2)} />
        <UnderDeskLight p={p} shift={40} />
      </g>}
      fg={<UnderDeskFG p={p} legs={false} />}
    />
  );
};

// ---------------------------------------------------------------------------- A09 years later, at the trial
export const A09: React.FC = () => {
  const f = useCurrentFrame(), p = 'a09';
  return (
    <Shot p={p} keys={[{ f: 0, x: 560, y: 640, zoom: 1.2 }, { f: 70, x: 560, y: 1100, zoom: 1.32, ease: 'inOutCubic' }, { f: 118, x: 620, y: 1140, zoom: 1.44, ease: 'linear' }]}
      bg={<CourtBG f={f} judges={<Judges f={f} />} />} bgDepth={0.55}
      mg={<g>
        <Shaft id={`${p}_win`} pts="-560,-200 -260,-200 900,1800 200,1800" c="#ffe2a8" o={0.35} />
        <SeatedPerson id={`${p}_m`} x={560} y={1640} s={0.72} L={MARIA_OLD} O={{ ...OUT_MARIA, top: '#4a5a6e', topShade: '#2c3646', topLight: '#6f8096' }} pose={breathePose(P_CHAIR, f, 2)} expr="resolve" light={L_COURT} headFlip
          look={[-8, -2]} blink={blinkAt(f, 2)} talk={talkAt(f, 4)} />
        <WitnessTable x={640} y={1390} s={0.95} />
        <LightPool id={`${p}_k`} cx={420} cy={1000} rx={500} ry={420} c="#ffd9a0" o={0.6} />
        <Dim c="#3a2a30" o={0.18} />
        <Dust f={f} x={-200} y={200} w={1200} h={1400} n={40} c="#ffe8c4" />
      </g>}
      fg={<g filter={`url(#${p}_dof9)`}><rect x={-400} y={1700} width={1900} height={60} fill="#3a2418" /><rect x={-400} y={1760} width={1900} height={400} fill="#2a1a12" /></g>}
    />
  );
};

// ---------------------------------------------------------------------------- A10 how long down there? (the clock from under the desk)
export const A10: React.FC = () => {
  const f = useCurrentFrame(), p = 'a10';
  const t = ramp(f, 0, 93);
  return (
    <Shot p={p} keys={[{ f: 0, x: 620, y: 700, zoom: 1.0 }, { f: 93, x: 690, y: 520, zoom: 1.5, ease: 'inOutCubic' }]} vignette={0.45} drift={0.15}
      mg={<g>
        <UnderDeskBG p={p} clock={2.2 + t * 5.5} sun={t} />
        <UnderDeskLight p={p} shift={-40 + t * 160} beam={0.7} />
        {/* desk underside edge (same plane as the wall clock, so the frame stays readable) */}
        <path d="M-400,-400 L1500,-400 L1500,250 C1000,268 400,272 -400,262 Z" fill="#1c1517" />
        <path d="M-400,262 C400,272 1000,268 1500,250 L1500,300 C1000,318 400,322 -400,312 Z" fill="#4a352b" stroke={INK7} strokeWidth={6} />
        <path d="M-400,312 C400,322 1000,318 1500,300" stroke="#e7b77a" strokeWidth={5} fill="none" opacity={0.7} />
        {/* her shoulder & hair, out of focus, foreground-left */}
        <g filter={`url(#${p}_dof9)`}><ellipse cx={60} cy={1500} rx={260} ry={520} fill="#2c2026" /><ellipse cx={180} cy={1080} rx={170} ry={200} fill="#3a241c" /></g>
      </g>}
    />
  );
};

// ---------------------------------------------------------------------------- A11 María listening (the order to separate the women)
export const A11: React.FC = () => {
  const f = useCurrentFrame(), p = 'a11';
  const dart = f < 50 ? -9 : f < 70 ? 6 : f < 90 ? -11 : 2;
  return (
    <Shot p={p} keys={[{ f: 0, x: 520, y: 910, zoom: 1.3 }, { f: 113, x: 560, y: 880, zoom: 1.44, ease: 'linear' }]} vignette={0.38}
      bg={<UnderDeskBG p={p} feet={f} />}
      mg={<g>
        <SeatedPerson id={`${p}_m`} x={560} y={1938} s={1.62} L={MARIA} O={OUT_MARIA} pose={breathePose({ ...P_HUG, headTilt: -4 + Math.sin(f * 0.04) * 2 }, f, 2, 1.8)} expr={f > 50 ? 'listen' : 'worried'} look={[dart, -3]} light={L_DESK} blink={blinkAt(f, 7)} />
        <UnderDeskLight p={p} />
      </g>}
      fg={<UnderDeskFG p={p} />}
    />
  );
};

// ---------------------------------------------------------------------------- A12 detail: his hand finds hers
export const A12: React.FC = () => {
  const f = useCurrentFrame(), p = 'a12';
  const k = smooth(f, 30, 62);
  const hx = 250 + k * 270, hy = 1600 - k * 120;
  return (
    <Shot p={p} keys={[{ f: 0, x: 500, y: 1450, zoom: 2.2 }, { f: 103, x: 520, y: 1460, zoom: 2.45, ease: 'linear' }]} vignette={0.45}
      bg={<UnderDeskBG p={p} />}
      mg={<g>
        <SeatedPerson id={`${p}_m`} x={560} y={1938} s={1.62} L={MARIA} O={OUT_MARIA} pose={breathePose(P_HUG, f, 2, 1.2)} expr="worried" look={[-8, 2]} light={L_DESK} blink={blinkAt(f, 3)} />
        <g>
          <Tube pts={[[hx - 420, hy + 200, 50], [hx - 200, hy + 80, 46], [hx - 30, hy + 10, 38]]} fill={OUT_HUSBAND.top} shade={OUT_HUSBAND.topShade} light={OUT_HUSBAND.topLight} L={L_DESK} sw={7} />
          <RestHand x={hx - k * 20} y={hy - k * 4} rot={-70 + k * 46} s={1.8} c={HUSBAND.skin} sh={HUSBAND.skinShade} lt={HUSBAND.skinLight} />
        </g>
        <UnderDeskLight p={p} shift={60} />
      </g>}
      fg={<UnderDeskFG p={p} />}
    />
  );
};
