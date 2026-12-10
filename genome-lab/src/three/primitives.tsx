import { useMemo } from 'react';
import * as THREE from 'three';

type V3 = [number, number, number];

/** Cilindro entre dos puntos. */
export function Stick({ a, b, r = 0.08, color = '#9aa3b5', opacity = 1, onClick }: { a: V3; b: V3; r?: number; color?: string; opacity?: number; onClick?: () => void }) {
  const { pos, quat, len } = useMemo(() => {
    const va = new THREE.Vector3(...a);
    const vb = new THREE.Vector3(...b);
    const dir = vb.clone().sub(va);
    const len = dir.length();
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    const pos = va.clone().add(vb).multiplyScalar(0.5);
    return { pos, quat, len };
  }, [a, b]);
  return (
    <mesh position={pos} quaternion={quat} onClick={onClick ? (e) => { e.stopPropagation(); onClick(); } : undefined}>
      <cylinderGeometry args={[r, r, len, 14]} />
      <meshStandardMaterial color={color} roughness={0.45} metalness={0.1} transparent={opacity < 1} opacity={opacity} />
    </mesh>
  );
}

/** Línea discontinua (puentes de hidrógeno). */
export function Dashed({ a, b, color = '#5eead4', dash = 0.12 }: { a: V3; b: V3; color?: string; dash?: number }) {
  const line = useMemo(() => {
    const g = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(...a), new THREE.Vector3(...b)]);
    const m = new THREE.LineDashedMaterial({ color, dashSize: dash, gapSize: dash * 0.8 });
    const l = new THREE.Line(g, m);
    l.computeLineDistances();
    return l;
  }, [a, b, color, dash]);
  return <primitive object={line} />;
}

/** Tubo suave por una lista de puntos. */
export function Tube({ points, r = 0.12, color = '#4fd1ff', segments = 200, opacity = 1, emissive }: { points: V3[]; r?: number; color?: string; segments?: number; opacity?: number; emissive?: string }) {
  const geom = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
    return new THREE.TubeGeometry(curve, segments, r, 10, false);
  }, [points, r, segments]);
  return (
    <mesh geometry={geom}>
      <meshStandardMaterial color={color} roughness={0.35} metalness={0.15} transparent={opacity < 1} opacity={opacity} emissive={emissive ?? '#000'} emissiveIntensity={emissive ? 0.35 : 0} />
    </mesh>
  );
}
