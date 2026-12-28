import { useTexture, Stars } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useRef, useMemo, useEffect } from "react";
import * as T from "three";
import { Galaxy } from "./Cluster";
import { World } from "./types";
import { halo } from "./Solar";
export function Ending({ quality }: World) {
  const ref = useRef<T.Group>(null!),
    clock = useRef(0),
    stars = useRef<T.Group>(null!);
  const camera = useThree((s) => s.camera);
  const glow = useMemo(halo, []),
    earth = useTexture("/img/day-s.jpg");
  const points = useMemo(() => {
    const out = [];
    for (let j = 0; j < 40000; j++) {
      const a = Math.random() * 6.28,
        b = Math.acos(Math.random() * 2 - 1),
        r = 1.7 * Math.random() ** 0.33;
      out.push(
        Math.sin(a) * Math.sin(b) * r,
        Math.cos(a) * Math.sin(b) * r,
        Math.cos(b) * r,
      );
    }
    return new Float32Array(out);
  }, []);
  useEffect(() => {
    earth.colorSpace = T.SRGBColorSpace;
    camera.position.set(0, 0, 4);
    camera.lookAt(0, 0, 0);
  }, []);
  useFrame((_, dt) => {
    clock.current += Math.min(0.1, dt);
    document.documentElement.dataset.tripTime = clock.current.toFixed(1);
    const step = Math.floor(clock.current / 4),
      f = (clock.current % 4) / 4;
    ref.current.children.forEach((obj, j) => {
      const x = clock.current / 4 - j;
      obj.visible = x > -0.15 && x < 1.08;
      obj.scale.setScalar(
        Math.exp(-Math.max(0, x - 0.35) * 6) *
          Math.min(1, Math.max(0, (x + 0.15) * 2.7)),
      );
      obj.rotation.y = clock.current * 0.11;
    });
    stars.current.scale.setScalar(1 + f * 0.14);
    camera.position.z = 3 + f * 1.7;
    if (step >= 5) stars.current.visible = false;
  });
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 2, 1]} intensity={3.5} />
      <group ref={stars}>
        <Stars count={4500} factor={4} fade />
      </group>
      <group ref={ref}>
        <group>
          <mesh rotation-y={-1.55}>
            <sphereGeometry args={[1, 96, 64]} />
            <meshStandardMaterial map={earth} />
          </mesh>
        </group>
        <group rotation-x={0.84}>
          <mesh>
            <sphereGeometry args={[0.12, 32, 32]} />
            <meshBasicMaterial color="#ffde95" />
          </mesh>
          <sprite scale={1.5}>
            <spriteMaterial
              map={glow}
              color="#ffb554"
              transparent
              blending={T.AdditiveBlending}
            />
          </sprite>
          {Array.from({ length: 8 }, (_, j) => (
            <group key={j}>
              <mesh>
                <ringGeometry args={[0.23 + 0.17 * j, 0.233 + 0.17 * j, 144]} />
                <meshBasicMaterial
                  color="#8791b4"
                  transparent
                  opacity={0.63}
                  side={T.DoubleSide}
                />
              </mesh>
              <mesh
                position={[
                  Math.cos(j * 4) * (0.23 + 0.17 * j),
                  Math.sin(j * 4) * (0.23 + 0.17 * j),
                  0,
                ]}
              >
                <sphereGeometry args={[0.03]} />
                <meshBasicMaterial color="#fff" />
              </mesh>
            </group>
          ))}
        </group>
        <group rotation={[0.56, 0, 0.58]}>
          <Galaxy count={quality * 16000} />
        </group>
        <group>
          {Array.from({ length: 18 }, (_, j) => (
            <group
              key={j}
              scale={j < 2 ? 0.28 : 0.06}
              rotation={[0.65 + j * 0.3, 0.14 * j, 0.6 * j]}
              position={[
                Math.cos(j * 3.42) * (j < 2 ? 0.69 : 1.32),
                Math.sin(j * 12) * (j < 2 ? 0.8 : 1.15),
                Math.sin(j) * 0.55,
              ]}
            >
              <Galaxy count={j < 2 ? 10000 : 1000} />
            </group>
          ))}
        </group>
        <group>
          <points>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                args={[points, 3]}
              />
            </bufferGeometry>
            <pointsMaterial
              map={glow}
              transparent
              blending={T.AdditiveBlending}
              size={0.027}
              depthWrite={false}
              color="#c9b4ff"
            />
          </points>
        </group>
      </group>
    </>
  );
}
