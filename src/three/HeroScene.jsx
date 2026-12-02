import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { Studio } from './studio';
import { Bearing, MAT, makeGear } from './parts';

function Rig({ reduced }) {
  const root = useRef(), gear = useRef();
  const g = useMemo(() => makeGear({ teeth: 26, ro: 1.9, rr: 1.66, bore: 0.5, depth: 0.5 }), []);
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const on = (e) => { pointer.current.x = (e.clientX / innerWidth) * 2 - 1; pointer.current.y = (e.clientY / innerHeight) * 2 - 1; };
    window.addEventListener('pointermove', on, { passive: true });
    return () => window.removeEventListener('pointermove', on);
  }, []);
  useFrame((s, dt) => {
    const t = s.clock.elapsedTime;
    const sc = Math.min(1, window.scrollY / innerHeight);
    root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, -0.95 + pointer.current.x * 0.35 + sc * 0.9, 3, dt);
    root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, 0.22 + pointer.current.y * 0.22, 3, dt);
    root.current.position.y = Math.sin(t * 0.6) * 0.05;
    if (!reduced) gear.current.rotation.z = t * 0.08;
  });
  return (
    <group ref={root} position={[0.5, 0, 0]} scale={0.78}>
      <mesh ref={gear} geometry={g} position={[0, 0, -0.95]} material={MAT.darkSteel} />
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.2]} material={MAT.steel}><cylinderGeometry args={[0.4, 0.4, 3.4, 40]} /></mesh>
      <group scale={1.35}><Bearing spin={reduced ? 0 : 0.35} /></group>
    </group>
  );
}

export default function HeroScene({ active, reduced }) {
  return (
    <Canvas
      className="hero-canvas"
      camera={{ position: [0, 0, 8.6], fov: 32 }}
      dpr={[1, 1.6]}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      frameloop={active ? 'always' : 'never'}
    >
      <Studio />
      <Rig reduced={reduced} />
      <ContactShadows position={[0, -2.35, 0]} opacity={0.45} scale={12} blur={2.8} far={3.6} resolution={384} />
    </Canvas>
  );
}
