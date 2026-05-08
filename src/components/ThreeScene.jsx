import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";

function Box() {
  return (
    <Float speed={2} rotationIntensity={1.5}>
      <mesh>
        <boxGeometry />
        <meshStandardMaterial color="#a855f7" />
      </mesh>
    </Float>
  );
}

export default function ThreeScene() {
  return (
    <Canvas style={{ height: "400px" }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[2, 2, 2]} />
      <Box />
      <OrbitControls enableZoom={false} />
    </Canvas>
  );
}