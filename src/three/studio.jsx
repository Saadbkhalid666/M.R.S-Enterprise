import { Environment, Lightformer } from '@react-three/drei';

// Procedural studio lighting: no HDR downloads, so it works offline and loads instantly.
export function Studio({ intensity = 1 }) {
  return (
    <>
      <ambientLight intensity={0.25 * intensity} />
      <directionalLight position={[3, 5, 4]} intensity={1.6 * intensity} color="#fff3df" />
      <directionalLight position={[-4, 2, -3]} intensity={0.8 * intensity} color="#9fb4c8" />
      <Environment resolution={256} frames={1} environmentIntensity={0.9 * intensity}>
        <Lightformer form="rect" intensity={5} position={[0, 5, -2]} scale={[12, 3, 1]} />
        <Lightformer form="rect" intensity={3} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[4, 7, 1]} />
        <Lightformer form="rect" intensity={3} position={[6, 1, 2]} rotation-y={-Math.PI / 2} scale={[4, 7, 1]} />
        <Lightformer form="rect" intensity={1.6} position={[0, -3, 4]} scale={[10, 2, 1]} />
        <Lightformer form="ring" intensity={2.2} position={[0, 2, 6]} scale={5} />
      </Environment>
    </>
  );
}
