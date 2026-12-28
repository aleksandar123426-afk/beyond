import { Marker } from "./Marker";
import * as T from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef, useEffect } from "react";
import {
  OrbitControls,
  Html,
  useTexture,
  Line,
  Stars,
  Detailed,
} from "@react-three/drei";
import { bodies, au, diam, year } from "./planets";
import { World } from "./types";
const sizes = [
    1.56, 0.15, 0.28, 0.32, 0.1, 0.24, 0.81, 0.68, 0.48, 0.46, 0.145,
  ],
  dist = [0, 2.55, 3.7, 5, 0.65, 6.7, 10, 13, 16, 18.6, 21];
const maps = bodies
  .slice(0, 11)
  .map(
    ([name], i) =>
      "/img/" + (i === 3 ? "day-s.jpg" : name.toLowerCase() + ".webp"),
  );
export function halo() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d")!,
    g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  for (const [v, a] of [
    [0, 1],
    [0.16, 0.96],
    [0.24, 0.36],
    [0.4, 0.1],
    [0.7, 0.024],
    [1, 0],
  ])
    g.addColorStop(v, "rgba(255,255,255," + a + ")");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  return new T.CanvasTexture(canvas);
}
function orbit(r: number) {
  return Array.from(
    { length: 129 },
    (_, i) =>
      new T.Vector3(
        r * Math.cos((i * Math.PI) / 64),
        0,
        r * Math.sin((i * Math.PI) / 64),
      ),
  );
}
function saturn() {
  const geo = new T.RingGeometry(1.21, 2.28, 160);
  const p = geo.attributes.position,
    uv = geo.attributes.uv;
  for (let j = 0; j < p.count; j++)
    uv.setXY(j, (Math.hypot(p.getX(j), p.getY(j)) - 1.21) / 1.07, 0.5);
  return geo;
}
export function Solar(p: World) {
  const { speed, labels, real, i: sel, orbits, l, go, cinema, quality } = p;
  const tracks = useMemo(
    () => (real ? au.map((x, j) => (j === 4 ? 0.00257 : x)) : dist),
    [real],
  );
  const rad = real ? diam.map((x) => x / 299195741.4) : sizes;
  const camera = useThree((s) => s.camera) as T.PerspectiveCamera;
  const bodiesRef = useRef<T.Group[]>([]),
    controls = useRef<any>(null),
    day = useRef(0),
    flight = useRef(0);
  const { height, width } = useThree((s) => s.size);
  const textures = useTexture([
    ...maps,
    "/img/saturnring.webp",
    "/img/cloud-s.jpg",
  ]);
  textures.forEach((t) => (t.colorSpace = T.SRGBColorSpace));
  const moonTrack = useRef<T.Group>(null!),
    dir = useMemo(() => new T.Vector3(), []);
  const ring = useMemo(saturn, []),
    flare = useMemo(halo, []);
  const target = useMemo(() => new T.Vector3(), []),
    delta = useMemo(() => new T.Vector3(), []);
  const rocks = useRef<T.Points>(null!);
  const belt = useMemo(() => {
    const ar = [];
    for (let k = 0; k < 4500; k++) {
      const a = k * 20.113,
        r = real ? 2.1 + Math.random() * 1.13 : 7.5 + Math.random() * 1.24;
      ar.push(r * Math.cos(a), 0.35 * (Math.random() - 0.5), r * Math.sin(a));
    }
    return new Float32Array(ar);
  }, [real]);
  const paths = useMemo(() => tracks.map(orbit), [tracks]);
  const far = (real ? 104 : 51) * Math.max(1, (1.35 * height) / width);
  const isBody = sel >= 0 && sel < 11;
  useEffect(() => {
    camera.position.set(0, far * 0.62, far * 0.78);
    camera.lookAt(0, 0, 0);
    return () => {
      camera.near = 0.01;
      camera.updateProjectionMatrix();
    };
  }, []);
  useEffect(() => {
    flight.current = 1.85;
  }, [sel, real, p.reset]);
  useFrame((_, dt) => {
    day.current += speed * Math.min(dt, 0.16);
    const c = controls.current;
    if (!c) return;
    bodiesRef.current.forEach((m, j) => {
      const a =
        [0, 0.52, 3.95, 2.26, 0.2, 5.82, 3.38, 0.23, 4.44, 2.69, 5.7][j] +
        (year[j] ? (day.current / year[j]) * 6.283 : 0);
      m.position.set(Math.cos(a) * tracks[j], 0, Math.sin(a) * tracks[j]);
      if (j === 4) m.position.add(bodiesRef.current[3].position);
      m.children[0].rotation.y =
        day.current *
        [
          0.009, 0.008, -0.004, 0.19, 0.078, 0.17, 0.3, 0.28, -0.18, 0.21,
          -0.06,
        ][j];
    });
    moonTrack.current.position.copy(bodiesRef.current[3].position);
    rocks.current.rotation.y = day.current * 0.0037;
    if (isBody) target.copy(bodiesRef.current[sel].position);
    else target.set(0, 0, 0);
    const r = isBody ? rad[sel] : 1,
      goal = isBody
        ? r * (sel === 7 ? 6.6 : 4.35) * Math.max(1, height / width)
        : sel === 11
          ? real
            ? 10
            : 24
          : far;
    if (flight.current > 0) {
      flight.current -= dt;
      const k =
        flight.current <= 0 ? 1 : 1 - Math.exp(-dt * (isBody && real ? 11 : 5));
      delta.copy(camera.position).sub(c.target);
      c.target.lerp(target, k);
      delta.lerp(
        dir
          .set(0.07, isBody ? 0.18 : 0.63, 0.79)
          .normalize()
          .multiplyScalar(goal),
        k,
      );
      camera.position.copy(delta).add(c.target);
    } else if (isBody) {
      camera.position.add(delta.subVectors(target, c.target));
      c.target.copy(target);
    }
    c.minDistance = isBody ? r * 1.09 : 0.001;
    const near = Math.max(
      0.00000001,
      Math.min(0.01, camera.position.distanceTo(c.target) * 0.015),
    );
    if (Math.abs(near - camera.near) > camera.near * 0.04) {
      camera.near = near;
      camera.updateProjectionMatrix();
    }
  });
  return (
    <>
      <OrbitControls
        ref={controls}
        enableDamping
        enablePan={!isBody}
        onStart={() => (flight.current = 0)}
        maxDistance={far * 3}
      />
      <ambientLight intensity={0.61} />
      <pointLight intensity={2.8} decay={0} />
      <directionalLight intensity={0.63} position={[-3, 4, 2]} />
      <Stars
        radius={150}
        depth={120}
        count={quality * 1400}
        factor={5}
        fade
        speed={0.25}
      />
      <group ref={moonTrack}>
        {orbits && (
          <Line
            points={paths[4]}
            color="#91b4e6"
            transparent
            opacity={0.4}
            lineWidth={0.8}
          />
        )}
      </group>
      {tracks.map((r, j) => (
        <group key={j}>
          {orbits && j !== 0 && j !== 4 && (
            <Line
              points={paths[j]}
              color="#91b4e6"
              transparent
              opacity={0.32}
              lineWidth={0.8}
            />
          )}
          <group
            ref={(m) => {
              if (m) bodiesRef.current[j] = m;
            }}
            scale={rad[j]}
          >
            <group
              rotation-z={j === 7 ? 0.48 : j === 8 ? 1.65 : 0.12}
              onClick={(e) => {
                if (e.delta < 5) {
                  e.stopPropagation();
                  go(2, j);
                }
              }}
            >
              <Detailed distances={[0, rad[j] * 9, rad[j] * 40]}>
                {[quality * 28, 36, 16].map((n, k) => (
                  <mesh key={k}>
                    <sphereGeometry args={[1, n, n]} />
                    {j ? (
                      <meshStandardMaterial
                        map={textures[j]}
                        roughness={0.85}
                      />
                    ) : (
                      <meshBasicMaterial
                        map={textures[j]}
                        color={[2.8, 1.6, 0.82]}
                      />
                    )}
                  </mesh>
                ))}
              </Detailed>
              {j === 3 && (
                <>
                  <mesh scale={1.009}>
                    <sphereGeometry args={[1, 64, 48]} />
                    <meshStandardMaterial
                      alphaMap={textures[12]}
                      transparent
                      opacity={0.82}
                    />
                  </mesh>
                  <mesh scale={1.027}>
                    <sphereGeometry args={[1, 64, 48]} />
                    <meshBasicMaterial
                      color="#59acf9"
                      side={T.BackSide}
                      transparent
                      opacity={0.5}
                    />
                  </mesh>
                </>
              )}
              {j === 7 && (
                <mesh rotation-x={-Math.PI / 2} geometry={ring}>
                  <meshBasicMaterial
                    map={textures[11]}
                    side={T.DoubleSide}
                    transparent
                    opacity={0.87}
                  />
                </mesh>
              )}
              {!j && (
                <sprite scale={6.9}>
                  <spriteMaterial
                    map={flare}
                    color="#ff982f"
                    blending={T.AdditiveBlending}
                    transparent
                    depthWrite={false}
                  />
                </sprite>
              )}
            </group>
            {labels && !cinema && !isBody && j !== 4 && (
              <Marker id={j} position={[0, 2.15, 0]} />
            )}
          </group>
        </group>
      ))}
      <points ref={rocks} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[belt, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={real ? 0.021 : 0.035}
          color="#ebdacc"
          transparent
          opacity={0.62}
        />
      </points>
    </>
  );
}
