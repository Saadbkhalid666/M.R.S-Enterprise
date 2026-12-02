import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { MAT, Part, Bearing, HexBolt, makeGear, clamp } from './parts';

const V = (...a) => new THREE.Vector3(...a);
const tube = (pts, r, seg = 64, closed = false) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => V(...p)), closed, 'catmullrom', 0.5), seg, r, 16, closed);

/* 1 — Electrical: DIN-rail breakers / contactor modules */
export function Breakers({ slot }) {
  const slots = [-1.45, -0.9, -0.35, 0.2, 0.75, 1.3];
  return (
    <group scale={0.82}>
      <Part slot={slot} base={[0, -0.05, -0.5]} dir={[0, -1, 0]} d={0.7}>
        <mesh material={MAT.darkSteel}><boxGeometry args={[3.7, 0.36, 0.07]} /></mesh>
        {slots.map((x) => <mesh key={x} position={[x, 0, 0.04]} material={MAT.black}><boxGeometry args={[0.32, 0.07, 0.02]} /></mesh>)}
      </Part>
      {[-1, 0, 1].map((k, i) => (
        <Part key={i} slot={slot} base={[k * 1.0, -0.05, 0]} dir={[0, 1, 0.3]} d={1.0 + i * 0.55}>
          <RoundedBox args={[0.92, 1.9, 0.8]} radius={0.06} smoothness={4} material={MAT.plastic} />
          <mesh position={[0, 0, 0.405]} material={MAT.black}><boxGeometry args={[0.7, 0.95, 0.02]} /></mesh>
          <mesh position={[0, 0.6, 0.41]} material={MAT.white}><boxGeometry args={[0.62, 0.2, 0.012]} /></mesh>
          <Part slot={slot} base={[0, i === 1 ? -0.12 : 0.12, 0.44]} dir={[0, 0, 1]} d={0.7}>
            <RoundedBox args={[0.24, 0.44, 0.16]} radius={0.04} smoothness={3} material={MAT.rubber} />
          </Part>
          {[1, -1].map((s) => (
            <group key={s}>
              <mesh position={[0, s * 1.04, -0.02]} material={MAT.black}><boxGeometry args={[0.66, 0.2, 0.62]} /></mesh>
              <mesh position={[0, s * 1.15, 0.14]} material={MAT.brass}><cylinderGeometry args={[0.1, 0.1, 0.05, 20]} /></mesh>
              <mesh position={[0, s * 1.18, 0.14]} material={MAT.black}><boxGeometry args={[0.13, 0.02, 0.025]} /></mesh>
            </group>
          ))}
        </Part>
      ))}
    </group>
  );
}

/* 2 — Mechanical: shaft, bearings, gear, coupling (axis along Z, rotated so it reads at 3/4) */
export function Mechanical({ slot }) {
  const gear = useMemo(() => makeGear({ teeth: 20, ro: 1, rr: 0.86, bore: 0.22, depth: 0.32 }), []);
  const gRef = useRef();
  useFrame((_, dt) => { if (gRef.current) gRef.current.rotation.z += dt * 0.25; });
  return (
    <group rotation={[0, Math.PI / 2, 0]} scale={0.8}>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={MAT.steel}><cylinderGeometry args={[0.22, 0.22, 4.8, 32]} /></mesh>
      <Part slot={slot} base={[0, 0, -1.4]} dir={[0, 0, -1]} d={1.6}><group scale={0.62}><Bearing spin={0.6} /></group></Part>
      <Part slot={slot} base={[0, 0, -0.35]} dir={[0, 1, 0]} d={1.7}><mesh ref={gRef} geometry={gear} material={MAT.steel} /></Part>
      <Part slot={slot} base={[0, 0, 0.7]} dir={[0, 0, 1]} d={1.2}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={MAT.darkSteel}><cylinderGeometry args={[0.42, 0.42, 0.6, 40]} /></mesh>
        {[0, 1, 2, 3].map((i) => { const a = (i / 4) * Math.PI * 2 + 0.4; return <mesh key={i} position={[Math.cos(a) * 0.34, Math.sin(a) * 0.34, 0.31]} rotation={[Math.PI / 2, 0, 0]} material={MAT.brass}><cylinderGeometry args={[0.07, 0.07, 0.05, 6]} /></mesh>; })}
      </Part>
      <Part slot={slot} base={[0, 0, 1.65]} dir={[0, 0, 1]} d={2}><group scale={0.5}><Bearing spin={-0.4} /></group></Part>
      <Part slot={slot} base={[0, 0, 0.2]} dir={[0, -1, 0]} d={1.6}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={MAT.brass}><torusGeometry args={[0.3, 0.05, 12, 40]} /></mesh>
      </Part>
    </group>
  );
}

/* 3 — Lifting: chain links, eye and forged hook */
export function Lifting({ slot }) {
  const hook = useMemo(() => tube([[0, 1.0, 0], [0, 0.45, 0], [0, -0.05, 0], [0.1, -0.45, 0], [0.4, -0.78, 0], [0.85, -0.78, 0], [1.12, -0.42, 0], [1.0, -0.02, 0], [0.72, 0.14, 0]], 0.13), []);
  return (
    <group position={[-0.4, -0.55, 0]} scale={0.68}>
      <Part slot={slot} base={[0, 0, 0]} dir={[0, -1, 0]} d={0.5}>
        <mesh geometry={hook} material={MAT.darkSteel} />
        <mesh position={[0.72, 0.14, 0]} material={MAT.darkSteel}><sphereGeometry args={[0.13, 16, 12]} /></mesh>
        <mesh position={[0, 1.02, 0]} material={MAT.darkSteel}><cylinderGeometry args={[0.2, 0.2, 0.32, 24]} /></mesh>
        <mesh position={[0, 1.38, 0]} material={MAT.steel}><torusGeometry args={[0.26, 0.065, 14, 40]} /></mesh>
      </Part>
      {[0, 1, 2, 3, 4].map((i) => (
        <Part key={i} slot={slot} base={[0, 1.95 + i * 0.5, 0]} dir={[0, 1, 0]} d={0.3 * (i + 1)} rotation={[0, i % 2 ? Math.PI / 2 : 0, 0]}>
          <mesh scale={[1, 1.55, 1]} material={MAT.steel}><torusGeometry args={[0.19, 0.056, 14, 36]} /></mesh>
        </Part>
      ))}
    </group>
  );
}

/* 4 — Measuring: outside micrometer (axis along X) */
export function Micrometer({ slot }) {
  const frame = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-1.1, 1.1); s.lineTo(-0.82, 1.1); s.lineTo(-0.82, -0.3);
    s.quadraticCurveTo(-0.82, -0.58, -0.54, -0.58); s.lineTo(0.54, -0.58);
    s.quadraticCurveTo(0.82, -0.58, 0.82, -0.3); s.lineTo(0.82, 1.1); s.lineTo(1.1, 1.1);
    s.lineTo(1.1, -0.35); s.quadraticCurveTo(1.1, -0.86, 0.58, -0.86); s.lineTo(-0.58, -0.86);
    s.quadraticCurveTo(-1.1, -0.86, -1.1, -0.35); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3 });
    g.translate(0, 0, -0.15); return g;
  }, []);
  const Y = 0.62;
  return (
    <group position={[-0.95, -0.2, 0]} scale={0.8}>
      <mesh geometry={frame} material={MAT.paint} />
      <Part slot={slot} base={[-0.62, Y, 0]} dir={[-1, 0, 0]} d={0.9}>
        <mesh rotation={[0, 0, Math.PI / 2]} material={MAT.steel}><cylinderGeometry args={[0.1, 0.1, 0.5, 24]} /></mesh>
      </Part>
      <Part slot={slot} base={[0.55, Y, 0]} dir={[1, 0, 0]} d={0.8}>
        <mesh rotation={[0, 0, Math.PI / 2]} material={MAT.steel}><cylinderGeometry args={[0.09, 0.09, 1.3, 24]} /></mesh>
      </Part>
      <group position={[1.1, Y, 0]}>
        <mesh position={[0.65, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={MAT.steel}><cylinderGeometry args={[0.23, 0.23, 1.3, 40]} /></mesh>
        {Array.from({ length: 21 }, (_, i) => <mesh key={i} position={[0.1 + i * 0.054, 0.225, 0]} material={MAT.black}><boxGeometry args={[0.012, i % 5 === 0 ? 0.075 : 0.045, 0.012]} /></mesh>)}
      </group>
      <Part slot={slot} base={[2.35, Y, 0]} dir={[1, 0, 0]} d={1.3}>
        <mesh rotation={[0, 0, Math.PI / 2]} material={MAT.darkSteel}><cylinderGeometry args={[0.34, 0.34, 1.1, 48]} /></mesh>
        {Array.from({ length: 36 }, (_, i) => { const a = (i / 36) * Math.PI * 2; return <mesh key={i} position={[0.36, Math.cos(a) * 0.34, Math.sin(a) * 0.34]} rotation={[a, 0, 0]} material={MAT.black}><boxGeometry args={[0.38, 0.03, 0.025]} /></mesh>; })}
        {Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return <mesh key={i} position={[-0.3, Math.cos(a) * 0.345, Math.sin(a) * 0.345]} rotation={[a, 0, 0]} material={MAT.white}><boxGeometry args={[0.01, 0.04, 0.012]} /></mesh>; })}
      </Part>
      <Part slot={slot} base={[3.2, Y, 0]} dir={[1, 0, 0]} d={2.2}>
        <mesh rotation={[0, 0, Math.PI / 2]} material={MAT.rubber}><cylinderGeometry args={[0.25, 0.25, 0.55, 32]} /></mesh>
      </Part>
    </group>
  );
}

/* 5 — Safety: hard hat with suspension */
export function HardHat({ slot }) {
  const visor = useMemo(() => {
    const s = new THREE.Shape(); s.absellipse(0, 0, 1.0, 0.66, Math.PI, Math.PI * 2, false); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.06, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2, curveSegments: 40 });
    g.rotateX(-Math.PI / 2); return g;
  }, []);
  return (
    <group position={[0, -0.35, 0]} scale={1.05}>
      <Part slot={slot} base={[0, 0.1, 0]} dir={[0, 1, 0]} d={1.1}>
        <mesh scale={[1.04, 0.98, 1.16]} material={MAT.hat}><sphereGeometry args={[1, 56, 36, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
        <mesh position={[0, 0.02, 0.9]} geometry={visor} material={MAT.hat} />
        <mesh position={[0, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.04, 1.16, 1]} material={MAT.hat}><torusGeometry args={[1, 0.055, 14, 72]} /></mesh>
        {[-0.3, 0, 0.3].map((x) => {
          const r = Math.sqrt(1 - x * x);
          return <mesh key={x} position={[x, 0, 0]} rotation={[0, Math.PI / 2, 0]} scale={[1.16 * r, 0.98 * r, 1]} material={MAT.hat}><torusGeometry args={[1, x === 0 ? 0.075 : 0.055, 12, 56, Math.PI]} /></mesh>;
        })}
      </Part>
      <Part slot={slot} base={[0, -0.04, -0.02]} dir={[0, -1, 0]} d={0.6}>
        <mesh rotation={[Math.PI / 2, 0, 0]} scale={[1, 1.12, 1]} material={MAT.rubber}><torusGeometry args={[0.86, 0.03, 10, 64]} /></mesh>
        {[0, 1, 2, 3].map((i) => {
          const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
          return <mesh key={i} position={[Math.cos(a) * 0.43, 0.2, Math.sin(a) * 0.48]} rotation={[0, -a, -0.4]} material={MAT.white}><boxGeometry args={[0.5, 0.012, 0.07]} /></mesh>;
        })}
      </Part>
      <Part slot={slot} base={[0, 0.05, -1.05]} dir={[0, 0, -1]} d={0.9}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={MAT.rubber}><cylinderGeometry args={[0.15, 0.15, 0.1, 24]} /></mesh>
      </Part>
    </group>
  );
}

/* 6 — Consumables: cleaning-agent spray bottle plus spare fasteners */
export function Consumables({ slot }) {
  const body = useMemo(() => {
    const p = [[0, 0], [0.5, 0], [0.53, 0.08], [0.53, 1.15], [0.44, 1.45], [0.26, 1.62], [0.22, 1.75]].map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(p, 48);
  }, []);
  const Nut = ({ p }) => (
    <group position={p} rotation={[Math.PI / 2, 0, 0]}>
      <mesh material={MAT.steel}><cylinderGeometry args={[0.2, 0.2, 0.16, 6]} /></mesh>
      <mesh material={MAT.black}><cylinderGeometry args={[0.09, 0.09, 0.17, 16]} /></mesh>
    </group>
  );
  return (
    <group position={[-0.5, -0.95, 0]}>
      <mesh geometry={body} material={MAT.glass} />
      <mesh position={[0, 0.5, 0]} material={MAT.amber}><cylinderGeometry args={[0.46, 0.46, 0.9, 40]} /></mesh>
      <mesh position={[0, 0.72, 0]} material={MAT.white}><cylinderGeometry args={[0.545, 0.545, 0.7, 48, 1, true]} /></mesh>
      <mesh position={[0, 0.72, 0]} material={MAT.black}><cylinderGeometry args={[0.549, 0.549, 0.16, 48, 1, true]} /></mesh>
      <Part slot={slot} base={[0, 1.85, 0]} dir={[0, 1, 0]} d={1.1}>
        <mesh material={MAT.black}><cylinderGeometry args={[0.28, 0.3, 0.26, 36]} /></mesh>
        <RoundedBox args={[0.5, 0.34, 0.3]} radius={0.06} position={[0.12, 0.28, 0]} material={MAT.white} />
        <mesh position={[0.5, 0.3, 0]} rotation={[0, 0, Math.PI / 2]} material={MAT.black}><cylinderGeometry args={[0.07, 0.1, 0.34, 20]} /></mesh>
        <mesh position={[0.26, 0.1, 0]} rotation={[0, 0, -0.35]} material={MAT.rubber}><boxGeometry args={[0.1, 0.38, 0.2]} /></mesh>
      </Part>
      <Part slot={slot} base={[1.35, 0.12, 0.3]} dir={[1, 0, 0.6]} d={1.4} rotation={[0, 0, -Math.PI / 2]}><HexBolt length={0.8} head={0.18} /></Part>
      <Part slot={slot} base={[1.35, 0.1, -0.3]} dir={[1, 0, -0.4]} d={1.9} rotation={[0, 0.5, -Math.PI / 2]}><HexBolt length={0.55} head={0.15} /></Part>
      <Part slot={slot} base={[1.15, 0.2, 0.75]} dir={[0, 1, 1]} d={1.5}><Nut p={[0, 0, 0]} /></Part>
    </group>
  );
}

/* 7 — Lubricants: oil drum and service oil can */
export function Lubricants({ slot }) {
  const spout = useMemo(() => tube([[0, 0, 0], [0.25, 0.28, 0], [0.55, 0.6, 0], [0.82, 0.78, 0]], 0.04, 24), []);
  const handle = useMemo(() => tube([[-0.28, 0.2, 0], [-0.55, 0.45, 0], [-0.4, 0.78, 0], [-0.1, 0.6, 0]], 0.035, 24), []);
  return (
    <group position={[0.35, -0.9, 0]} scale={0.95}>
      <mesh position={[0, 0.95, 0]} material={MAT.paint}><cylinderGeometry args={[0.8, 0.8, 1.9, 56]} /></mesh>
      {[0.35, 1.0, 1.55].map((y, i) => (
        <Part key={y} slot={slot} base={[0, y, 0]} dir={[0, i - 1, 0]} d={0.3}>
          <mesh rotation={[Math.PI / 2, 0, 0]} material={MAT.darkSteel}><torusGeometry args={[0.805, 0.04, 12, 64]} /></mesh>
        </Part>
      ))}
      <mesh position={[0, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]} material={MAT.steel}><torusGeometry args={[0.8, 0.05, 12, 64]} /></mesh>
      <Part slot={slot} base={[0, 1.92, 0]} dir={[0, 1, 0]} d={1.1}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={MAT.steel}><torusGeometry args={[0.8, 0.06, 12, 64]} /></mesh>
        <mesh position={[0, -0.01, 0]} material={MAT.darkSteel}><cylinderGeometry args={[0.76, 0.76, 0.04, 56]} /></mesh>
        <mesh position={[-0.3, 0.05, 0.15]} material={MAT.brass}><cylinderGeometry args={[0.1, 0.1, 0.07, 24]} /></mesh>
        <mesh position={[0.25, 0.05, -0.25]} material={MAT.brass}><cylinderGeometry args={[0.13, 0.13, 0.07, 24]} /></mesh>
      </Part>
      <Part slot={slot} base={[-1.55, 0, 0.2]} dir={[-1, 0, 0.6]} d={1.1}>
        <mesh position={[0, 0.3, 0]} material={MAT.steel}><cylinderGeometry args={[0.3, 0.33, 0.6, 40]} /></mesh>
        <mesh position={[0, 0.62, 0]} material={MAT.steel}><cylinderGeometry args={[0.24, 0.3, 0.1, 40]} /></mesh>
        <mesh geometry={spout} position={[0.1, 0.62, 0]} material={MAT.brass} />
        <mesh geometry={handle} position={[0, 0, 0]} material={MAT.darkSteel} />
      </Part>
    </group>
  );
}

/* 8 — Wall fittings: brackets, anchor bolts and a pipe run */
export function WallFittings({ slot }) {
  const gusset = useMemo(() => {
    const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(1.1, 0); s.lineTo(0, 1.1); s.closePath();
    return new THREE.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: false });
  }, []);
  return (
    <group scale={0.88}>
      <mesh position={[0, 0, -0.1]} material={MAT.wall}><boxGeometry args={[3.7, 2.7, 0.2]} /></mesh>
      {[-1.0, 1.0].map((x, bi) => (
        <group key={x}>
          <Part slot={slot} base={[x, -0.1, 0.07]} dir={[0, 0, 1]} d={0.9}>
            <mesh material={MAT.darkSteel}><boxGeometry args={[0.72, 1.6, 0.14]} /></mesh>
            <mesh position={[0, -0.1 - 0.0, 0.07 + 0.55]} material={MAT.darkSteel}><boxGeometry args={[0.72, 0.14, 1.1]} /></mesh>
            <mesh geometry={gusset} position={[-0.05, -0.17, 0.07]} rotation={[0, -Math.PI / 2, 0]} scale={[0.9, 0.9, 0.72 / 0.1]} material={MAT.darkSteel} />
          </Part>
          {[0.5, -0.5].map((y, i) => (
            <Part key={y} slot={slot} base={[x, y - 0.1, 0.14]} dir={[0, 0, 1]} d={1.5 + i * 0.4 + bi * 0.2}>
              <HexBolt length={0.55} head={0.12} />
            </Part>
          ))}
        </group>
      ))}
      <Part slot={slot} base={[0, 0.82, 0.62]} dir={[0, 1, 0]} d={1.1}>
        <mesh rotation={[0, 0, Math.PI / 2]} material={MAT.steel}><cylinderGeometry args={[0.26, 0.26, 3.3, 40]} /></mesh>
        {[-1.0, 1.0].map((x) => <mesh key={x} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={MAT.brass}><torusGeometry args={[0.28, 0.04, 10, 40]} /></mesh>)}
        {[-1.65, 1.65].map((x) => <mesh key={x} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={MAT.darkSteel}><cylinderGeometry args={[0.36, 0.36, 0.1, 40]} /></mesh>)}
      </Part>
    </group>
  );
}

/* 9 — Rotameter and electronic flow sensor */
export function Rotameter({ slot }) {
  const tubeGeo = useMemo(() => new THREE.LatheGeometry([[0.2, -1.1], [0.2, -1.0], [0.4, 1.0], [0.4, 1.1]].map(([x, y]) => new THREE.Vector2(x, y)), 48), []);
  const floatRef = useRef();
  const cable = useMemo(() => tube([[0, 0, 0], [0, 0.35, 0.1], [0.3, 0.55, 0.35], [0.6, 0.35, 0.6]], 0.035, 24), []);
  useFrame((s) => {
    const a = slot?.current?.userData.a ?? 1;
    if (floatRef.current) floatRef.current.position.y = -0.45 + a * (0.65 + Math.sin(s.clock.elapsedTime * 1.2) * 0.05);
  });
  const End = ({ y }) => (
    <group position={[0, y, 0]}>
      <mesh material={MAT.steel}><boxGeometry args={[0.92, 0.34, 0.92]} /></mesh>
      <mesh position={[0.62, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={MAT.darkSteel}><cylinderGeometry args={[0.13, 0.13, 0.36, 24]} /></mesh>
    </group>
  );
  return (
    <group position={[-0.75, 0, 0]} scale={0.9}>
      <mesh geometry={tubeGeo} material={MAT.glass} />
      <mesh ref={floatRef} position={[0, 0.2, 0]} material={MAT.steel}><latheGeometry args={[[[0, -0.14], [0.16, -0.02], [0.19, 0.1], [0.12, 0.16], [0, 0.17]].map(([x, y]) => new THREE.Vector2(x, y)), 32]} /></mesh>
      {Array.from({ length: 13 }, (_, i) => { const y = -0.9 + i * 0.15; const r = 0.2 + ((y + 1.0) / 2) * 0.2; return <mesh key={i} position={[0.0, y, r + 0.012]} material={MAT.black}><boxGeometry args={[i % 3 === 0 ? 0.16 : 0.09, 0.012, 0.01]} /></mesh>; })}
      {[-0.62, 0.62].map((x) => <mesh key={x} position={[x, 0, 0]} material={MAT.darkSteel}><cylinderGeometry args={[0.035, 0.035, 2.2, 12]} /></mesh>)}
      <Part slot={slot} base={[0, 1.27, 0]} dir={[0, 1, 0]} d={0.9}><End y={0} /></Part>
      <Part slot={slot} base={[0, -1.27, 0]} dir={[0, -1, 0]} d={0.7}><End y={0} /></Part>
      <group position={[2.0, -0.45, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} material={MAT.steel}><cylinderGeometry args={[0.3, 0.3, 1.3, 40]} /></mesh>
        <Part slot={slot} base={[-0.78, 0, 0]} dir={[-1, 0, 0]} d={0.8} rotation={[0, 0, Math.PI / 2]}><mesh material={MAT.darkSteel}><cylinderGeometry args={[0.4, 0.4, 0.24, 6]} /></mesh></Part>
        <Part slot={slot} base={[0.78, 0, 0]} dir={[1, 0, 0]} d={0.8} rotation={[0, 0, Math.PI / 2]}><mesh material={MAT.darkSteel}><cylinderGeometry args={[0.4, 0.4, 0.24, 6]} /></mesh></Part>
        <Part slot={slot} base={[0, 0.5, 0]} dir={[0, 1, 0]} d={1.1}>
          <mesh material={MAT.paint}><cylinderGeometry args={[0.28, 0.3, 0.7, 40]} /></mesh>
          <mesh position={[0, 0.42, 0]} material={MAT.black}><cylinderGeometry args={[0.24, 0.28, 0.16, 40]} /></mesh>
          <mesh position={[0, 0.05, 0.285]} material={MAT.screen}><boxGeometry args={[0.3, 0.18, 0.02]} /></mesh>
          <mesh geometry={cable} position={[0, 0.5, 0]} material={MAT.rubber} />
        </Part>
      </group>
    </group>
  );
}

// cfg: baseY = resting yaw, scale = size on stage, y = vertical offset
export const MODELS = [
  { C: Breakers, baseY: -0.45, y: 0.1, s: 1.15 },
  { C: Mechanical, baseY: -0.55, y: 0, s: 1.1 },
  { C: Lifting, baseY: 0.35, y: 0, s: 1 },
  { C: Micrometer, baseY: -0.25, y: 0, s: 1.12 },
  { C: HardHat, baseY: -0.5, y: 0.1, s: 1.1 },
  { C: Consumables, baseY: -0.4, y: 0, s: 1.1 },
  { C: Lubricants, baseY: -0.5, y: 0, s: 1.1 },
  { C: WallFittings, baseY: -0.55, y: 0, s: 1.08 },
  { C: Rotameter, baseY: -0.3, y: 0, s: 0.95 },
];
export { clamp };
