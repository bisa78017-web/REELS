import { useMemo } from 'react';
import { Html } from '@react-three/drei';
import type { Molecule, Atom } from './molecules';
import { CPK, RADIUS } from './molecules';
import { Stick, Dashed } from './primitives';

type V3 = [number, number, number];

export function MoleculeView({ mol, selected, onSelect, labels = false, center = true, offset = [0, 0, 0], showH = true }: {
  mol: Molecule; selected?: string | null; onSelect?: (a: Atom) => void; labels?: boolean; center?: boolean; offset?: V3; showH?: boolean;
}) {
  const shift = useMemo<V3>(() => {
    if (!center) return offset;
    const heavy = mol.atoms;
    const c = heavy.reduce((s, a) => [s[0] + a.p[0], s[1] + a.p[1], s[2] + a.p[2]] as V3, [0, 0, 0] as V3).map((x) => x / heavy.length) as V3;
    return [-c[0] + offset[0], -c[1] + offset[1], -c[2] + offset[2]];
  }, [mol, center, offset]);
  const P = (p: V3): V3 => [p[0] + shift[0], p[1] + shift[1], p[2] + shift[2]];
  const byId = useMemo(() => new Map(mol.atoms.map((a) => [a.id, a])), [mol]);
  const atoms = mol.atoms.filter((a) => showH || a.el !== 'H');
  return (
    <group>
      {mol.bonds.map((b, i) => {
        const A = byId.get(b.a)!;
        const B = byId.get(b.b)!;
        if (!showH && (A.el === 'H' || B.el === 'H')) return null;
        const color = b.kind === 'glicosídico' ? '#5eead4' : b.kind === 'fosfoéster' ? '#ffb347' : '#c3cad8';
        if (b.order === 2) {
          // Doble enlace: dos cilindros desplazados perpendicularmente
          const d = [B.p[0] - A.p[0], B.p[1] - A.p[1], B.p[2] - A.p[2]];
          const l = Math.hypot(d[0], d[1]) || 1;
          const off: V3 = [(-d[1] / l) * 0.11, (d[0] / l) * 0.11, 0];
          return (
            <group key={i}>
              <Stick a={P([A.p[0] + off[0], A.p[1] + off[1], A.p[2]])} b={P([B.p[0] + off[0], B.p[1] + off[1], B.p[2]])} r={0.055} color={color} />
              <Stick a={P([A.p[0] - off[0], A.p[1] - off[1], A.p[2]])} b={P([B.p[0] - off[0], B.p[1] - off[1], B.p[2]])} r={0.055} color={color} />
            </group>
          );
        }
        return <Stick key={i} a={P(A.p)} b={P(B.p)} r={b.kind === 'glicosídico' || b.kind === 'fosfoéster' ? 0.1 : 0.075} color={color} />;
      })}
      {atoms.map((a) => (
        <mesh key={a.id} position={P(a.p)} onClick={(e) => { e.stopPropagation(); onSelect?.(a); }}>
          <sphereGeometry args={[RADIUS[a.el] * (selected === a.id ? 1.35 : 1), 24, 18]} />
          <meshStandardMaterial color={CPK[a.el]} roughness={0.3} metalness={0.05} emissive={selected === a.id ? '#4fd1ff' : '#000'} emissiveIntensity={selected === a.id ? 0.6 : 0} />
          {labels && a.el !== 'H' && (
            <Html distanceFactor={14} center style={{ pointerEvents: 'none' }}>
              <div className="label3d">{a.id}</div>
            </Html>
          )}
        </mesh>
      ))}
    </group>
  );
}

export function HBonds({ bonds, shift = [0, 0, 0] }: { bonds: { a: V3; b: V3; label: string }[]; shift?: V3 }) {
  const P = (p: V3): V3 => [p[0] + shift[0], p[1] + shift[1], p[2] + shift[2]];
  return (
    <group>
      {bonds.map((h, i) => (
        <group key={i}>
          <Dashed a={P(h.a)} b={P(h.b)} color="#5eead4" dash={0.14} />
          <Html position={P([(h.a[0] + h.b[0]) / 2, (h.a[1] + h.b[1]) / 2, 0.3])} center distanceFactor={14} style={{ pointerEvents: 'none' }}>
            <div className="label3d" style={{ color: '#5eead4' }}>{h.label}</div>
          </Html>
        </group>
      ))}
    </group>
  );
}
