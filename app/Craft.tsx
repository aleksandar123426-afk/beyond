import {
  useGLTF,
  OrbitControls,
  Stars,
  Environment,
  Lightformer,
  Html,
} from "@react-three/drei";
import { Suspense, useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { World } from "./types";
function Model({ n }: { n: number }) {
  const { scene } = useGLTF("/models/" + n + ".glb", false, true);
  return (
    <primitive
      object={scene}
      scale={n === 4 || n === 6 || n === 7 ? 1.15 : 1}
    />
  );
}
export function Craft({ i, focus }: World) {
  const n = i >= 0 ? i : focus;
  const { camera, size } = useThree();
  useEffect(() => {
    camera.position.set(0, 0.05, 3.44 * Math.max(1, size.height / size.width));
    camera.lookAt(0, 0, 0);
  }, [n, camera, size.height, size.width]);
  return (
    <>
      <OrbitControls
        autoRotate
        autoRotateSpeed={0.6}
        minDistance={0.85}
        maxDistance={12}
        enablePan={false}
      />
      <Stars count={5000} factor={6} />
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 4, 2]} intensity={3.5} />
      <directionalLight position={[-2, 1, -3]} intensity={4} color="#9dcaff" />
      <Environment resolution={128} frames={1}>
        <Lightformer position={[-3, 1, 3]} scale={6} intensity={2} />
        <Lightformer position={[4, 0, -4]} scale={8} intensity={4} />
      </Environment>
      <Suspense key={n} fallback={null}>
        <Model n={n} />
      </Suspense>
    </>
  );
}
