import { Marker } from "./Marker";
import * as T from "three";
import { useFrame, useThree } from "@react-three/fiber";
import {
  Html,
  Stars,
  OrbitControls,
  Line,
  useTexture,
} from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import { World } from "./types";
import { halo } from "./Solar";
import { library } from "./library";
export function Galaxy({ count = 56000 }: { count?: number }) {
  const ref = useRef<T.Group>(null!);
  const glow = useMemo(halo, []);
  const [pos, col] = useMemo(() => {
    const pos = [],
      col = [],
      tint = new T.Color();
    for (let j = 0; j < count; j++) {
      const x = Math.random(),
        r = 1.86 * Math.pow(x, 1.48),
        sigma = 0.06 + 0.19 * x,
        phi =
          (j % 4) * Math.PI * 0.5 +
          Math.pow(r, 0.72) * 4 +
          sigma * (Math.random() + Math.random() - 1) * 2.4;
      pos.push(
        r * Math.cos(phi) + 0.075 * (Math.random() - 0.5),
        (Math.random() + Math.random() - 1) * (0.065 + 0.13 * Math.exp(-r * 4)),
        r * Math.sin(phi) + 0.08 * (Math.random() - 0.5),
      );
      tint
        .set(x < 0.4 ? "#ffd3a1" : j % 6 ? "#91b6ff" : "#f1b2bf")
        .multiplyScalar(Math.random() ** 2 * 0.8 + 0.08);
      col.push(tint.r, tint.g, tint.b);
    }
    return [new Float32Array(pos), new Float32Array(col)];
  }, [count]);
  useFrame((_, dt) => (ref.current.rotation.y += dt * 0.045));
  return (
    <group ref={ref}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[pos, 3]} />
          <bufferAttribute attach="attributes-color" args={[col, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.034}
          vertexColors
          map={glow}
          transparent
          blending={T.AdditiveBlending}
          opacity={0.88}
          depthWrite={false}
        />
      </points>
      <sprite scale={1.15}>
        <spriteMaterial
          map={glow}
          color="#ffc790"
          transparent
          depthWrite={false}
          blending={T.AdditiveBlending}
        />
      </sprite>
    </group>
  );
}
function Cube() {
  const lines = useRef<T.LineSegments>(null!);
  const vertices = useMemo(
    () =>
      Array.from({ length: 16 }, (_, n) =>
        [1, 2, 4, 8].map((k) => (n & k ? 1 : -1)),
      ),
    [],
  );
  const coords = useMemo(() => new Float32Array(192), []);
  useFrame(({ clock, pointer }) => {
    const a = clock.elapsedTime * 0.39 + pointer.x * 0.8,
      b = a * 0.71 + pointer.y;
    const projected = vertices.map(([x, y, z, w]) => {
      const u = x * Math.cos(a) - w * Math.sin(a),
        v = w * Math.cos(a) + x * Math.sin(a),
        scale = 1.47 / (3.23 - v);
      return [
        u * scale,
        (y * Math.cos(b) - z * Math.sin(b)) * scale,
        (z * Math.cos(b) + y * Math.sin(b)) * scale,
      ];
    });
    let j = 0;
    for (let n = 0; n < 16; n++)
      for (const k of [1, 2, 4, 8])
        if (!(n & k)) {
          coords.set(projected[n], j);
          coords.set(projected[n + k], j + 3);
          j += 6;
        }
    lines.current.geometry.attributes.position.needsUpdate = true;
  });
  return (
    <lineSegments ref={lines} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[coords, 3]} />
      </bufferGeometry>
      <lineBasicMaterial color="#b9eaff" />
    </lineSegments>
  );
}
const vs = `varying vec3 n;varying vec3 w;void main(){n=normalMatrix*normal;w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const fs = `uniform float time,seed;uniform sampler2D sky;varying vec3 n;varying vec3 w;
void main(){
vec3 p=normalize(w);float rim=pow(1.-abs(normalize(n).z),2.3);
vec3 col=.56+.44*cos(seed*1.84+vec3(0.,2.,4.));
vec2 uv=fract(vec2(atan(p.z,p.x)/6.283+.5,asin(p.y)/3.142+.5)+vec2(time*.013,0.));
float f=0.;
for(int j=0;j<6;j++){p=abs(p)/clamp(dot(p,p),.27,1.6)-vec3(.87,.69,.72+.13*sin(seed+time*.12));f+=.044/(.09+abs(length(p)-.61));}
vec3 c=(.12+pow(f,3.)*.25)*col+texture2D(sky,uv).rgb*1.86+vec3(.65,.82,1.)*rim*1.4;
gl_FragColor=vec4(c,1.);}`;
function Orb({ id, abstract = false }: { id: number; abstract?: boolean }) {
  const mat = useRef<T.ShaderMaterial>(null!),
    obj = useRef<T.Mesh>(null!);
  const sky = useTexture("/img/sky.webp");
  const uniforms = useMemo(
    () => ({ time: { value: 0 }, seed: { value: id }, sky: { value: sky } }),
    [id, sky],
  );
  useFrame((_, dt) => {
    mat.current.uniforms.time.value += dt;
    obj.current.rotation.y += dt * 0.12;
    obj.current.rotation.x += dt * 0.05;
  });
  return (
    <mesh ref={obj}>
      {abstract ? (
        <torusKnotGeometry
          args={[0.75, 0.18, 350, 24, 2 + (id % 4), 3 + (id % 5)]}
        />
      ) : (
        <sphereGeometry args={[1, 64, 48]} />
      )}
      <shaderMaterial
        ref={mat}
        uniforms={uniforms}
        vertexShader={vs}
        fragmentShader={fs}
      />
    </mesh>
  );
}
function Surface({ id }: { id: number }) {
  const ref = useRef<T.Group>(null!);
  const maps = useTexture([
    "/img/mars.webp",
    "/img/day-s.jpg",
    "/img/moon.webp",
    "/img/cloud-s.jpg",
    "/img/venus.webp",
    "/img/mercury.webp",
  ]);
  for (const tex of maps) tex.colorSpace = T.SRGBColorSpace;
  const j = [0, 5, 1, 1, 4, 2, 4, 0][id % 8];
  useFrame((_, dt) => (ref.current.rotation.y += dt * 0.09));
  return (
    <group ref={ref}>
      <mesh>
        <sphereGeometry args={[1, 72, 56]} />
        <meshStandardMaterial
          map={maps[j]}
          color={
            [
              "#e2b5a2",
              "#ffcda0",
              "#b8cfbe",
              "#ffdace",
              "#d8e4ff",
              "#cefbff",
              "#ffb45a",
              "#fff",
            ][id % 8]
          }
        />
      </mesh>
      {[0, 2, 3, 4, 6].includes(id) && (
        <mesh scale={1.012}>
          <sphereGeometry args={[1, 64, 40]} />
          <meshStandardMaterial transparent alphaMap={maps[3]} opacity={0.5} />
        </mesh>
      )}
    </group>
  );
}
const exo = [
  [1.2, 0.57, 0.18],
  [-0.62, 0.78, -0.12],
  [-1.62, -0.28, -0.28],
  [1.73, -0.36, -0.28],
  [0.08, 0.33, 0],
  [-0.7, -0.3, 0.38],
  [0.41, -0.78, 0.32],
  [0.94, -0.18, 0.69],
];
function Worlds(p: World) {
  const { s, i, l, go, cinema } = p;
  const glow = useMemo(halo, []);
  const entries = library[s].slice(0, s === 8 ? 8 : 14);
  const planets = s === 8;
  const coords = useMemo(
    () =>
      entries.map((_, k) => {
        if (planets) return new T.Vector3(...exo[k]);
        const a = k * 2.4,
          r = 0.354 * Math.sqrt(k + 0.5);
        return new T.Vector3(
          Math.cos(a) * r * 1.38,
          Math.sin(a) * r * 0.73,
          Math.sin(k * 1.5) * 0.53,
        );
      }),
    [s],
  );
  const group = useRef<T.Group>(null!);
  useEffect(() => {
    if (i >= 0) group.current.scale.setScalar(0.09);
  }, [i]);
  useFrame(({ clock }, dt) => {
    group.current.scale.lerp(new T.Vector3(1, 1, 1), 1 - Math.exp(-dt * 3.5));
    group.current.position.y = 0.047 * Math.sin(clock.elapsedTime * 0.54);
  });
  return (
    <group ref={group}>
      {i >= 0 ? (
        i === 13 ? (
          <Cube />
        ) : planets && i < 8 ? (
          <Surface id={i} />
        ) : (
          <Orb key={i} id={i + (planets ? 20 : 0)} />
        )
      ) : (
        entries.map(({ title }, j) => (
          <group key={j}>
            {planets && (
              <Line
                points={[[0, 0, 0], coords[j]]}
                transparent
                lineWidth={0.8}
                opacity={0.43}
                color="#90bdd4"
              />
            )}
            <group
              position={coords[j]}
              onClick={(e) => {
                if (e.delta < 5) {
                  e.stopPropagation();
                  go(s, j);
                }
              }}
            >
              <group
                scale={
                  planets
                    ? 0.118 + (j % 3) * 0.022
                    : 0.205 + 0.055 * Math.sin(j)
                }
              >
                {planets ? <Surface id={j} /> : <Orb id={j} />}
                <sprite scale={4}>
                  <spriteMaterial
                    color={new T.Color().setHSL(
                      (j * 0.298 + 0.6) % 1,
                      0.78,
                      0.54,
                    )}
                    transparent
                    opacity={0.68}
                    map={glow}
                    depthWrite={false}
                    blending={T.AdditiveBlending}
                  />
                </sprite>
              </group>
              {!cinema && (
                <Marker id={j} position={[0, planets ? -0.23 : -0.29, 0]} />
              )}
            </group>
          </group>
        ))
      )}
    </group>
  );
}
function Mystery({ idx, quality }: { idx: number; quality: number }) {
  const ref = useRef<T.Group>(null!),
    map = useMemo(halo, []);
  const [points, color] = useMemo(() => {
    const ps = [],
      colors = [],
      tint = new T.Color();
    for (let j = 0; j < quality * 5600; j++) {
      const a = Math.random() * Math.PI * 2,
        b = Math.acos(Math.random() * 2 - 1),
        u = Math.random(),
        c = Math.cos(a),
        sn = Math.sin(a),
        k = 0.04 * Math.random();
      let r = u,
        x = 0,
        y = 0,
        z = 0;
      switch (idx) {
        case 0:
          r = Math.sqrt(u) * 1.45;
          x = r * c;
          y = k + 0.23 * sn * r;
          z = r * sn;
          break;
        case 1:
        case 9:
        case 12:
        case 16:
        case 3:
          r =
            idx === 3
              ? 0.87 + u * 0.56
              : idx === 9
                ? 1 + k
                : idx === 12
                  ? 0.85 + k + 0.12 * Math.sin(6 * a) * Math.sin(4 * b)
                  : idx === 16
                    ? 0.38 + Math.floor(u * 3) * 0.33 + k
                    : u ** 0.35;
          x = r * c * Math.sin(b);
          y = r * sn * Math.sin(b);
          z = r * Math.cos(b);
          break;
        case 2:
        case 11:
        case 15:
          r = 1.5 * u;
          x = r * Math.cos(a * 0.12 + u * (idx + 4) + (j % 3) * 2.09);
          z = r * Math.sin(a * 0.12 + u * (idx + 4) + (j % 3) * 2.09);
          y = Math.pow(u, idx === 2 ? 0.3 : 2) * 1.5 - 0.76;
          break;
        case 4:
        case 7:
        case 5:
          x = 3 * u - 1.5;
          y =
            Math.sin(x * (idx === 4 ? 39 : 95)) *
            Math.pow(Math.cos(x), idx === 5 ? 2 : 16) *
            sn *
            0.9;
          z = k + Math.cos(b) * 0.1;
          break;
        case 6:
          x = (u - 0.5) * 2;
          y = (0.06 + x * x) * sn;
          z = (0.06 + x * x) * c;
          break;
        case 8:
          x = 1.22 * Math.cos(b);
          y = 0.21 * Math.sin(b) * c + 0.03 * Math.sin(12 * a);
          z = 0.23 * Math.sin(b) * sn;
          break;
        case 10:
          r = u * 0.6;
          x = r * c;
          y = r * sn;
          z = 1.4 * Math.cos(b);
          break;
        case 14:
          r = 0.4 + u;
          x = c * r;
          y = sn * r;
          z = Math.sin(a * 7) * u;
          break;
        default:
          x = c * u * 1.4;
          z = sn * u * 1.4;
          y = idx === 17 ? (j % 76) / 38 - 1 : Math.cos(b);
          break;
      }
      ps.push(x, y, z);
      tint.setHSL(
        (0.56 + idx * 0.137 + u * 0.12) % 1,
        0.7,
        0.38 + Math.random() * 0.54,
      );
      colors.push(tint.r, tint.g, tint.b);
    }
    return [new Float32Array(ps), new Float32Array(colors)];
  }, [idx, quality]);
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime;
    ref.current.rotation.y += dt * (idx === 8 ? 0.52 : 0.09);
    ref.current.rotation.z = 0.3 + 0.18 * Math.sin(t * 0.4);
    ref.current.scale.setScalar(1 + 0.11 * Math.sin(t * (idx === 7 ? 5 : 1)));
    if ([1, 12, 14, 15].includes(idx))
      ref.current.scale.multiplyScalar(
        0.8 + (idx === 15 ? -1 : 1) * 0.28 * Math.sin(t * 0.8),
      );
  });
  return (
    <group ref={ref}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[points, 3]} />
          <bufferAttribute attach="attributes-color" args={[color, 3]} />
        </bufferGeometry>
        <pointsMaterial
          map={map}
          transparent
          vertexColors
          blending={T.AdditiveBlending}
          size={idx === 13 ? 0.014 : 0.038}
          depthWrite={false}
        />
      </points>
      {idx === 0 && (
        <group scale={0.5}>
          <Galaxy count={10000} />
        </group>
      )}
    </group>
  );
}
export function Cluster(p: World) {
  const { s, i, focus, quality } = p;
  const { camera, size } = useThree();
  const narrow = size.width / size.height < 1,
    aside = [1, 6, 7, 9].includes(s) && i < 0;
  const ref = useRef<T.Group>(null!);
  useEffect(() => {
    const z = (s === 5 || s === 8) && i < 0 ? 5.16 : 4;
    camera.position.set(
      0,
      0,
      z *
        Math.max(
          1,
          narrow ? (size.height / size.width) * (aside ? 0.87 : 1) : 1,
        ),
    );
    camera.lookAt(0, 0, 0);
  }, [s, i, camera, size.width, size.height]);
  useFrame(({ pointer }, dt) => {
    ref.current.rotation.x = T.MathUtils.damp(
      ref.current.rotation.x,
      pointer.y * 0.12,
      3,
      dt,
    );
    ref.current.rotation.y = T.MathUtils.damp(
      ref.current.rotation.y,
      pointer.x * 0.15,
      3,
      dt,
    );
  });
  return (
    <>
      <ambientLight intensity={0.41} />
      <directionalLight intensity={3.25} position={[-2, 1.4, 1.8]} />
      <OrbitControls enablePan={false} minDistance={1.35} maxDistance={16} />
      <Stars
        radius={40}
        depth={100}
        count={quality * 2000}
        factor={2}
        speed={0.2}
      />
      <group
        position={[
          aside && !narrow ? (size.width / size.height) * 0.71 : 0,
          aside && narrow ? 0.26 : 0,
          0,
        ]}
        ref={ref}
      >
        {s === 1 && (
          <group rotation={[0.34, 0.2, 0.42]} scale={1.23}>
            <Galaxy count={quality * 22000} />
          </group>
        )}
        {(s === 5 || s === 8) && <Worlds {...p} />}
        {s === 9 && (
          <Orb key={i >= 0 ? i : focus} id={i >= 0 ? i : focus} abstract />
        )}
        {s === 6 && <Mystery idx={i >= 0 ? i : focus} quality={quality} />}
      </group>
    </>
  );
}
