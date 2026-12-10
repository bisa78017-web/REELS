// Modelos 3D esquemáticos de nivel superior (unidades: nm).
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { Stick, Dashed, Tube } from './primitives';
import { complement } from '../lib/dna';
import type { ChromosomeInfo } from '../lib/karyotype';

type V3 = [number, number, number];
export const BASE_COLOR: Record<string, string> = { A: '#3ddc84', T: '#ff5d6c', G: '#ffc857', C: '#4ea8ff', U: '#ff8fd0' };

// Parámetros de la forma B (valores de manual): 10,5 pb/vuelta, 0,34 nm/pb, Ø ≈ 2 nm.
export const B_DNA = { rise: 0.34, bpPerTurn: 10.5, radiusP: 1.0, radiusBase: 0.62, grooveOffset: (150 * Math.PI) / 180 };
// Forma A (dúplex de ARN): ≈ 11 pb/vuelta, 0,26–0,28 nm/pb, más ancha.
export const A_RNA = { rise: 0.28, bpPerTurn: 11, radiusP: 1.15, radiusBase: 0.55, grooveOffset: (150 * Math.PI) / 180 };

export function HelixModel({ seq, form = B_DNA, selected, onSelect, showHBonds = true, showLabels = true, opened = [] as boolean[], strand2Kind = 'DNA' }: {
  seq: string; form?: typeof B_DNA; selected?: number | null; onSelect?: (i: number) => void; showHBonds?: boolean; showLabels?: boolean; opened?: boolean[]; strand2Kind?: 'DNA' | 'RNA';
}) {
  const n = seq.length;
  const comp = complement(seq, strand2Kind === 'RNA' ? 'RNA' : 'DNA');
  const twist = (2 * Math.PI) / form.bpPerTurn;
  const z0 = -((n - 1) * form.rise) / 2;
  const geo = useMemo(() => {
    const s1: V3[] = [];
    const s2: V3[] = [];
    const rungs: { a: V3; b: V3; m: V3 }[] = [];
    for (let i = 0; i < n; i++) {
      const th = i * twist;
      const th2 = th + form.grooveOffset;
      const y = z0 + i * form.rise;
      s1.push([form.radiusP * Math.cos(th), y, form.radiusP * Math.sin(th)]);
      s2.push([form.radiusP * Math.cos(th2), y, form.radiusP * Math.sin(th2)]);
      const a: V3 = [form.radiusBase * Math.cos(th), y, form.radiusBase * Math.sin(th)];
      const b: V3 = [form.radiusBase * Math.cos(th2), y, form.radiusBase * Math.sin(th2)];
      rungs.push({ a, b, m: [(a[0] + b[0]) / 2, y, (a[2] + b[2]) / 2] });
    }
    return { s1, s2, rungs };
  }, [n, twist, z0, form]);

  return (
    <group>
      {n > 1 && <Tube points={geo.s1} r={0.09} color="#7cc8ff" segments={n * 8} />}
      {n > 1 && <Tube points={geo.s2} r={0.09} color="#b9a4ff" segments={n * 8} />}
      {geo.rungs.map((r, i) => {
        const isOpen = opened[i];
        const sel = selected === i;
        const gc = seq[i] === 'G' || seq[i] === 'C';
        const gap = isOpen ? 0.25 : 0.04;
        const mid1: V3 = [r.m[0] + (r.a[0] - r.m[0]) * gap, r.m[1], r.m[2] + (r.a[2] - r.m[2]) * gap];
        const mid2: V3 = [r.m[0] + (r.b[0] - r.m[0]) * gap, r.m[1], r.m[2] + (r.b[2] - r.m[2]) * gap];
        return (
          <group key={i}>
            <mesh position={geo.s1[i]} onClick={(e) => { e.stopPropagation(); onSelect?.(i); }}>
              <sphereGeometry args={[0.13, 16, 12]} />
              <meshStandardMaterial color="#ff9f1c" roughness={0.4} />
            </mesh>
            <mesh position={geo.s2[i]} onClick={(e) => { e.stopPropagation(); onSelect?.(i); }}>
              <sphereGeometry args={[0.13, 16, 12]} />
              <meshStandardMaterial color="#ff9f1c" roughness={0.4} />
            </mesh>
            <Stick a={geo.s1[i]} b={r.a} r={0.045} color="#c3cad8" />
            <Stick a={geo.s2[i]} b={r.b} r={0.045} color="#c3cad8" />
            <Stick a={r.a} b={mid1} r={sel ? 0.12 : 0.09} color={BASE_COLOR[seq[i]]} onClick={() => onSelect?.(i)} />
            <Stick a={r.b} b={mid2} r={sel ? 0.12 : 0.09} color={BASE_COLOR[comp[i]]} onClick={() => onSelect?.(i)} />
            {showHBonds && !isOpen &&
              Array.from({ length: gc ? 3 : 2 }, (_, k) => {
                const dy = (k - (gc ? 1 : 0.5)) * 0.07;
                return <Dashed key={k} a={[mid1[0], mid1[1] + dy, mid1[2]]} b={[mid2[0], mid2[1] + dy, mid2[2]]} color={sel ? '#ffffff' : '#5eead4'} dash={0.03} />;
              })}
            {sel && (
              <Html position={[r.m[0], r.m[1] + 0.25, r.m[2]]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
                <div className="label3d">{seq[i]}·{comp[i]} — {gc ? '3' : '2'} puentes de H</div>
              </Html>
            )}
          </group>
        );
      })}
      {showLabels && n > 1 && (
        <>
          <Html position={[geo.s1[0][0], geo.s1[0][1] - 0.35, geo.s1[0][2]]} center distanceFactor={10} style={{ pointerEvents: 'none' }}><div className="label3d" style={{ color: '#7cc8ff' }}>5′</div></Html>
          <Html position={[geo.s1[n - 1][0], geo.s1[n - 1][1] + 0.35, geo.s1[n - 1][2]]} center distanceFactor={10} style={{ pointerEvents: 'none' }}><div className="label3d" style={{ color: '#7cc8ff' }}>3′</div></Html>
          <Html position={[geo.s2[0][0], geo.s2[0][1] - 0.35, geo.s2[0][2]]} center distanceFactor={10} style={{ pointerEvents: 'none' }}><div className="label3d" style={{ color: '#b9a4ff' }}>3′</div></Html>
          <Html position={[geo.s2[n - 1][0], geo.s2[n - 1][1] + 0.35, geo.s2[n - 1][2]]} center distanceFactor={10} style={{ pointerEvents: 'none' }}><div className="label3d" style={{ color: '#b9a4ff' }}>5′</div></Html>
        </>
      )}
    </group>
  );
}

/** Horquilla de ARN (tallo-bucle): tallo en forma A + bucle de una sola hebra. */
export function RnaHairpin({ stem, loop, selected, onSelect }: { stem: string; loop: string; selected?: number | null; onSelect?: (i: number) => void }) {
  const f = A_RNA;
  const twist = (2 * Math.PI) / f.bpPerTurn;
  const n = stem.length;
  const comp = complement(stem, 'RNA');
  const z0 = -(n * f.rise) / 2;
  const pts1: V3[] = [];
  const pts2: V3[] = [];
  for (let i = 0; i < n; i++) {
    const th = i * twist;
    const y = z0 + i * f.rise;
    pts1.push([f.radiusP * Math.cos(th), y, f.radiusP * Math.sin(th)]);
    pts2.push([f.radiusP * Math.cos(th + f.grooveOffset), y, f.radiusP * Math.sin(th + f.grooveOffset)]);
  }
  // Bucle: semicircunferencia por encima del tallo
  const a = pts1[n - 1];
  const b = pts2[n - 1];
  const mid: V3 = [(a[0] + b[0]) / 2, a[1] + 0.9, (a[2] + b[2]) / 2];
  const loopPts: V3[] = [];
  const m = loop.length;
  for (let k = 1; k <= m; k++) {
    const t = k / (m + 1);
    const ang = Math.PI * t;
    loopPts.push([a[0] + (b[0] - a[0]) * t, a[1] + Math.sin(ang) * 1.1, a[2] + (b[2] - a[2]) * t + Math.sin(ang) * 0.2]);
  }
  void mid;
  const all: { p: V3; base: string; idx: number }[] = [
    ...pts1.map((p, i) => ({ p, base: stem[i], idx: i })),
    ...loopPts.map((p, i) => ({ p, base: loop[i], idx: n + i })),
    ...pts2.slice().reverse().map((p, i) => ({ p, base: comp[n - 1 - i], idx: n + m + i })),
  ];
  return (
    <group>
      <Tube points={all.map((x) => x.p)} r={0.08} color="#ff8fd0" segments={all.length * 8} />
      {all.map((x) => (
        <mesh key={x.idx} position={x.p} onClick={(e) => { e.stopPropagation(); onSelect?.(x.idx); }}>
          <sphereGeometry args={[selected === x.idx ? 0.2 : 0.14, 16, 12]} />
          <meshStandardMaterial color={BASE_COLOR[x.base]} emissive={selected === x.idx ? '#ffffff' : '#000'} emissiveIntensity={0.3} />
        </mesh>
      ))}
      {pts1.map((p, i) => (
        <group key={`r${i}`}>
          <Stick a={p} b={[(p[0] + pts2[i][0]) / 2, p[1], (p[2] + pts2[i][2]) / 2]} r={0.07} color={BASE_COLOR[stem[i]]} />
          <Stick a={pts2[i]} b={[(p[0] + pts2[i][0]) / 2, p[1], (p[2] + pts2[i][2]) / 2]} r={0.07} color={BASE_COLOR[comp[i]]} />
        </group>
      ))}
      <Html position={[pts1[0][0], pts1[0][1] - 0.4, pts1[0][2]]} center distanceFactor={10} style={{ pointerEvents: 'none' }}><div className="label3d">5′</div></Html>
      <Html position={[pts2[0][0], pts2[0][1] - 0.4, pts2[0][2]]} center distanceFactor={10} style={{ pointerEvents: 'none' }}><div className="label3d">3′</div></Html>
      <Html position={[loopPts[Math.floor(m / 2)]?.[0] ?? 0, (loopPts[Math.floor(m / 2)]?.[1] ?? 0) + 0.5, 0]} center distanceFactor={10} style={{ pointerEvents: 'none' }}><div className="label3d">bucle</div></Html>
    </group>
  );
}

export const HISTONE_COLORS = { H3: '#4ea8ff', H4: '#3ddc84', H2A: '#ffc857', H2B: '#ff5d6c', H1: '#a78bfa' };

/** Nucleosoma: 147 pb en ≈1,65 vueltas superhelicoidales levógiras alrededor del octámero de histonas. */
export function Nucleosome({ position = [0, 0, 0], scale = 1, showH1 = true, onSelect, selected, linker = true }: {
  position?: V3; scale?: number; showH1?: boolean; onSelect?: (what: string) => void; selected?: string | null; linker?: boolean;
}) {
  const R = 4.2; // nm, radio de la superhélice
  const pitch = 2.4; // nm por vuelta
  const turns = 1.65;
  const pts = useMemo(() => {
    const p: V3[] = [];
    const N = 160;
    if (linker) p.push([R + 0.2, -turns * pitch * 0.5 - 0.3, 6]);
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const ang = -t * turns * 2 * Math.PI; // levógira
      p.push([R * Math.cos(ang), -turns * pitch * 0.5 + t * turns * pitch, R * Math.sin(ang)]);
    }
    if (linker) {
      const last = p[p.length - 1];
      p.push([last[0] + 0.5, last[1] + 0.3, last[2] + 6]);
    }
    return p;
  }, [linker]);
  const histones: { name: keyof typeof HISTONE_COLORS; p: V3 }[] = [];
  const order: (keyof typeof HISTONE_COLORS)[] = ['H3', 'H4', 'H2A', 'H2B'];
  for (let layer = 0; layer < 2; layer++)
    order.forEach((name, k) => {
      const ang = (k / 4) * Math.PI * 2 + layer * 0.4;
      histones.push({ name, p: [1.9 * Math.cos(ang), (layer - 0.5) * 2.4, 1.9 * Math.sin(ang)] });
    });
  return (
    <group position={position} scale={scale}>
      {histones.map((h, i) => (
        <mesh key={i} position={h.p} onClick={(e) => { e.stopPropagation(); onSelect?.(h.name); }}>
          <sphereGeometry args={[1.9, 28, 20]} />
          <meshStandardMaterial color={HISTONE_COLORS[h.name]} roughness={0.55} transparent opacity={selected && selected !== h.name ? 0.35 : 0.95} emissive={selected === h.name ? HISTONE_COLORS[h.name] : '#000'} emissiveIntensity={0.25} />
        </mesh>
      ))}
      <group onClick={(e) => { e.stopPropagation(); onSelect?.('ADN'); }}>
        <Tube points={pts} r={1.0} color="#7cc8ff" segments={260} emissive={selected === 'ADN' ? '#4fd1ff' : undefined} />
      </group>
      {showH1 && (
        <mesh position={[R + 0.9, 0, 3.2]} onClick={(e) => { e.stopPropagation(); onSelect?.('H1'); }}>
          <sphereGeometry args={[1.1, 22, 16]} />
          <meshStandardMaterial color={HISTONE_COLORS.H1} emissive={selected === 'H1' ? HISTONE_COLORS.H1 : '#000'} emissiveIntensity={0.3} />
        </mesh>
      )}
    </group>
  );
}

/** Varias partículas nucleosómicas unidas por ADN espaciador (fibra de 10 nm) o en solenoide (fibra de 30 nm). */
export function ChromatinFiber({ kind }: { kind: 'beads' | 'solenoid' }) {
  const group = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (group.current) group.current.rotation.y += dt * 0.1;
  });
  const items = useMemo(() => {
    const list: { p: V3; rot: V3 }[] = [];
    const n = kind === 'beads' ? 7 : 18;
    for (let i = 0; i < n; i++) {
      if (kind === 'beads') list.push({ p: [(i - (n - 1) / 2) * 16, Math.sin(i * 1.3) * 3, Math.cos(i * 0.9) * 3], rot: [0.3 * i, 0.7 * i, 0] });
      else {
        const ang = (i / 6) * Math.PI * 2; // ≈6 nucleosomas por vuelta (modelo de solenoide)
        list.push({ p: [11 * Math.cos(ang), i * 1.9 - n, 11 * Math.sin(ang)], rot: [Math.PI / 2, -ang, 0] });
      }
    }
    return list;
  }, [kind]);
  const linker: V3[] = items.map((x) => x.p);
  return (
    <group ref={group}>
      <Tube points={linker} r={0.9} color="#5c9fd6" segments={items.length * 20} opacity={0.9} />
      {items.map((x, i) => (
        <group key={i} position={x.p} rotation={x.rot}>
          <Nucleosome showH1={kind === 'solenoid'} linker={false} />
        </group>
      ))}
    </group>
  );
}

/** Bucles de cromatina anclados en su base (cohesina/CTCF) a un eje. */
export function ChromatinLoops() {
  const loops = useMemo(() => {
    const out: V3[][] = [];
    for (let k = 0; k < 10; k++) {
      const ang = (k / 10) * Math.PI * 2;
      const y = (k - 5) * 22;
      const pts: V3[] = [];
      for (let i = 0; i <= 40; i++) {
        const t = (i / 40) * Math.PI * 2;
        const r = 70 * Math.sin(t / 2);
        pts.push([Math.cos(ang) * r + Math.cos(ang + Math.PI / 2) * Math.sin(t) * 18, y + Math.sin(t) * 8, Math.sin(ang) * r + Math.sin(ang + Math.PI / 2) * Math.sin(t) * 18]);
      }
      out.push(pts);
    }
    return out;
  }, []);
  return (
    <group>
      <Stick a={[0, -130, 0]} b={[0, 120, 0]} r={6} color="#a78bfa" opacity={0.75} />
      {loops.map((pts, i) => (
        <group key={i}>
          <Tube points={pts} r={7.5} color={i % 2 ? '#4fd1ff' : '#5eead4'} segments={160} opacity={0.92} />
          <mesh position={pts[0]}>
            <torusGeometry args={[9, 2.6, 10, 30]} />
            <meshStandardMaterial color="#ffc857" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** Cromosoma metafásico: dos cromátidas hermanas unidas por el centrómero. Escala relativa a la longitud real. */
export function Chromosome3D({ info, maxLength, selected, onSelect }: { info: ChromosomeInfo; maxLength: number; selected?: string | null; onSelect?: (part: string) => void }) {
  const H = 12 * (info.lengthMb / maxLength) + 2; // unidades arbitrarias
  const cen = H / 2 - H * (info.centromereMb / info.lengthMb); // y del centrómero (p arriba)
  const width = 1.1;
  const chromatid = (side: number) => {
    const pts: V3[] = [];
    const N = 40;
    for (let i = 0; i <= N; i++) {
      const y = H / 2 - (i / N) * H;
      const pinch = Math.exp(-Math.pow((y - cen) / 0.55, 2));
      const x = side * (width * (1 - 0.72 * pinch) + 0.05 * Math.sin(i * 0.5));
      pts.push([x, y, 0]);
    }
    return pts;
  };
  const color = (part: string, base: string) => (selected === part ? '#ffffff' : base);
  return (
    <group>
      {[-1, 1].map((side) => (
        <group key={side} onClick={(e) => { e.stopPropagation(); onSelect?.('cromátida'); }}>
          <Tube points={chromatid(side).filter((p) => p[1] >= cen)} r={1.0} color={color('cromátida', side < 0 ? '#5aa9ff' : '#7f8cff')} segments={80} />
          <Tube points={chromatid(side).filter((p) => p[1] <= cen)} r={1.0} color={color('cromátida', side < 0 ? '#4b93e6' : '#6d79ee')} segments={80} />
          {[H / 2, -H / 2].map((y, k) => (
            <mesh key={k} position={[side * width, y, 0]} onClick={(e) => { e.stopPropagation(); onSelect?.('telómero'); }}>
              <sphereGeometry args={[1.02, 20, 14]} />
              <meshStandardMaterial color={color('telómero', '#ffc857')} />
            </mesh>
          ))}
        </group>
      ))}
      <mesh position={[0, cen, 0]} onClick={(e) => { e.stopPropagation(); onSelect?.('centrómero'); }}>
        <sphereGeometry args={[0.75, 20, 14]} />
        <meshStandardMaterial color={color('centrómero', '#ff5d6c')} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={`k${s}`} position={[0, cen, s * 0.85]} onClick={(e) => { e.stopPropagation(); onSelect?.('cinetocoro'); }}>
          <boxGeometry args={[0.9, 0.35, 0.25]} />
          <meshStandardMaterial color={color('cinetocoro', '#3ddc84')} />
        </mesh>
      ))}
      <Html position={[2.6, cen + (H / 2 - cen) / 2, 0]} center distanceFactor={20} style={{ pointerEvents: 'none' }}><div className="label3d">brazo p</div></Html>
      <Html position={[2.6, cen - (cen + H / 2) / 2, 0]} center distanceFactor={20} style={{ pointerEvents: 'none' }}><div className="label3d">brazo q</div></Html>
    </group>
  );
}
