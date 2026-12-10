import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Suspense, type ReactNode } from 'react';
import { useStore } from '../lib/store';

export function Stage({ children, height = 520, camera = [0, 0, 14], autoRotate = false, overlay }: {
  children: ReactNode; height?: number | string; camera?: [number, number, number]; autoRotate?: boolean; overlay?: ReactNode;
}) {
  const reduced = useStore((s) => s.settings.reducedMotion);
  return (
    <div className="canvas-wrap" style={{ height }}>
      <Canvas dpr={[1, 2]} camera={{ position: camera, fov: 45, near: 0.05, far: 4000 }} gl={{ antialias: true, preserveDrawingBuffer: true }}>
        <color attach="background" args={['#070c18']} />
        <ambientLight intensity={0.55} />
        <directionalLight position={[8, 12, 10]} intensity={1.25} />
        <directionalLight position={[-10, -6, -8]} intensity={0.45} color="#88aaff" />
        <pointLight position={[0, 0, 12]} intensity={0.4} color="#a78bfa" />
        <Suspense fallback={null}>{children}</Suspense>
        <OrbitControls makeDefault enableDamping dampingFactor={0.12} autoRotate={autoRotate && !reduced} autoRotateSpeed={0.8} />
      </Canvas>
      {overlay && <div className="overlay">{overlay}</div>}
    </div>
  );
}
