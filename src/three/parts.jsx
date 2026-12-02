import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const std = (o) => new THREE.MeshStandardMaterial(o);
export const MAT = {
  steel: std({ color: '#b4bac1', metalness: 1, roughness: 0.3 }),
  darkSteel: std({ color: '#6b727a', metalness: 1, roughness: 0.38 }),
  black: std({ color: '#17191c', metalness: 0.55, roughness: 0.5 }),
  rubber: std({ color: '#1c1d1f', metalness: 0, roughness: 0.82 }),
  brass: std({ color: '#c4a267', metalness: 1, roughness: 0.28 }),
  plastic: std({ color: '#d9d8d3', metalness: 0, roughness: 0.42 }),
  white: std({ color: '#eceae4', metalness: 0, roughness: 0.5 }),
  wall: std({ color: '#2b2f34', metalness: 0, roughness: 0.95 }),
  paint: std({ color: '#25282d', metalness: 0.7, roughness: 0.42 }),
  amber: std({ color: '#c98a1e', metalness: 0, roughness: 0.2, emissive: '#6b3d00', emissiveIntensity: 0.25 }),
  hat: new THREE.MeshPhysicalMaterial({ color: '#e0ac00', roughness: 0.35, clearcoat: 0.7, clearcoatRoughness: 0.25, side: THREE.DoubleSide }),
  glass: new THREE.MeshPhysicalMaterial({ color: '#dfe9ee', roughness: 0.04, metalness: 0, transparent: true, opacity: 0.26, side: THREE.DoubleSide, depthWrite: false }),
  screen: std({ color: '#0e2a22', emissive: '#2fd6a0', emissiveIntensity: 0.9, roughness: 0.3 }),
};

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };

// A part that slides along `dir` by (1 - assembly) * d. `slot` carries userData.a (0 exploded .. 1 assembled).
export function Part({ slot, base = [0, 0, 0], dir = [0, 1, 0], d = 1, rotation, children }) {
  const g = useRef();
  useFrame(() => {
    const a = slot?.current?.userData.a ?? 1;
    const k = (1 - a) * d;
    g.current.position.set(base[0] + dir[0] * k, base[1] + dir[1] * k, base[2] + dir[2] * k);
  });
  return <group ref={g} position={base} rotation={rotation}>{children}</group>;
}

export function makeGear({ teeth = 20, ro = 1, rr = 0.86, bore = 0.22, depth = 0.3 } = {}) {
  const s = new THREE.Shape();
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    [[0, rr], [0.18, rr], [0.3, ro], [0.52, ro], [0.64, rr]].forEach(([f, r], k) => {
      const x = Math.cos(a + step * f) * r, y = Math.sin(a + step * f) * r;
      if (i === 0 && k === 0) s.moveTo(x, y); else s.lineTo(x, y);
    });
  }
  s.closePath();
  const hole = new THREE.Path(); hole.absarc(0, 0, bore, 0, Math.PI * 2, true); s.holes.push(hole);
  for (let k = 0; k < 5; k++) {
    const ang = (k * Math.PI * 2) / 5; const hp = new THREE.Path();
    hp.absarc(Math.cos(ang) * rr * 0.56, Math.sin(ang) * rr * 0.56, rr * 0.16, 0, Math.PI * 2, true); s.holes.push(hp);
  }
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 2, curveSegments: 24 });
  g.translate(0, 0, -depth / 2);
  return g;
}

export function ringGeometry(ro, ri, depth, bevel = 0.03) {
  const s = new THREE.Shape(); s.absarc(0, 0, ro, 0, Math.PI * 2, false);
  const h = new THREE.Path(); h.absarc(0, 0, ri, 0, Math.PI * 2, true); s.holes.push(h);
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 48 });
  g.translate(0, 0, -depth / 2);
  return g;
}

// Deep-groove ball bearing, axis along Z, outer radius 1.
export function Bearing({ spin = 0 }) {
  const outer = useMemo(() => ringGeometry(1, 0.8, 0.5), []);
  const inner = useMemo(() => ringGeometry(0.66, 0.36, 0.54), []);
  const inRef = useRef();
  useFrame((_, dt) => { if (spin && inRef.current) inRef.current.rotation.z += dt * spin; });
  return (
    <group>
      <mesh geometry={outer} material={MAT.steel} />
      <group ref={inRef}>
        <mesh geometry={inner} material={MAT.steel} />
        <mesh material={MAT.brass} rotation={[0, 0, 0]}><torusGeometry args={[0.73, 0.022, 10, 64]} /></mesh>
        {Array.from({ length: 9 }, (_, i) => {
          const a = (i / 9) * Math.PI * 2;
          return <mesh key={i} position={[Math.cos(a) * 0.73, Math.sin(a) * 0.73, 0]} material={MAT.darkSteel}><sphereGeometry args={[0.078, 20, 16]} /></mesh>;
        })}
      </group>
    </group>
  );
}

export function HexBolt({ length = 0.7, head = 0.16 }) {
  // axis along +Z, head at z=0, shank toward -Z
  return (
    <group rotation={[Math.PI / 2, 0, 0]}>
      <mesh material={MAT.steel}><cylinderGeometry args={[head, head, 0.1, 6]} /></mesh>
      <mesh position={[0, -0.065, 0]} material={MAT.steel}><cylinderGeometry args={[head * 1.35, head * 1.35, 0.03, 32]} /></mesh>
      <mesh position={[0, -0.08 - length / 2, 0]} material={MAT.darkSteel}><cylinderGeometry args={[head * 0.42, head * 0.42, length, 16]} /></mesh>
    </group>
  );
}
