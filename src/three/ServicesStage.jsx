import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { Studio } from './studio';
import { MODELS } from './models';
import { smooth, plateau } from './scroll';

const N = MODELS.length;

function Track({ target }) {
  const cur = useRef(0);
  const refs = useMemo(() => MODELS.map(() => ({ current: null })), []);
  useFrame((state, dt) => {
    cur.current = THREE.MathUtils.damp(cur.current, target.current, 5, dt);
    const seg = plateau(cur.current * (N - 1), N);
    const t = state.clock.elapsedTime;
    MODELS.forEach((m, i) => {
      const g = refs[i].current; if (!g) return;
      const local = seg - i; const al = Math.abs(local);
      g.visible = al < 1;
      if (!g.visible) return;
      g.userData.a = 1 - smooth(0.12, 0.8, al);
      g.position.set(-local * 6.2, m.y, -al * 1.5);
      const sc = m.s * (1 - 0.55 * smooth(0.25, 1, al));
      g.scale.setScalar(sc);
      g.rotation.set(0.12 + Math.sin(t * 0.4) * 0.025, m.baseY + local * 1.7 + Math.sin(t * 0.3) * 0.12, 0);
    });
  });
  return MODELS.map((m, i) => (
    <group key={i} ref={(el) => (refs[i].current = el)} visible={i === 0} userData={{ a: 1 }}>
      <m.C slot={refs[i]} />
    </group>
  ));
}

export default function ServicesStage({ target, active, compact = false }) {
  return (
    <Canvas
      className="stage-canvas"
      camera={{ position: [0, 0.35, compact ? 8.6 : 9.8], fov: 30 }}
      dpr={compact ? [1, 1.35] : [1, 1.6]}
      gl={{ alpha: true, antialias: !compact, powerPreference: 'high-performance' }}
      frameloop={active ? 'always' : 'never'}
    >
      <Studio />
      <Track target={target} />
      <ContactShadows position={[0, -2.05, 0]} opacity={0.5} scale={12} blur={2.6} far={3.4} resolution={compact ? 256 : 384} />
    </Canvas>
  );
}
