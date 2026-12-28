import { Cluster } from "./Cluster";
import { Ending } from "./Ending";
import Horizon from "./Horizon";
import { Craft } from "./Craft";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useProgress, Stars } from "@react-three/drei";
import { Suspense, useEffect, useRef } from "react";
import Home from "./Home";
import { Solar } from "./Solar";
import { World } from "./types";
function Monitor({
  quality,
  auto,
  report,
}: {
  quality: number;
  auto: boolean;
  report: (n: number) => void;
}) {
  const t = useRef(0),
    n = useRef(0),
    ratio = useRef(1.35);
  const stable = useRef(0);
  const change = useThree((s) => s.setDpr);
  useEffect(() => {
    ratio.current = [1, 0.72, 1, 1.4, 2][quality];
    change(ratio.current);
  }, [quality, auto]);
  useFrame((s, dt) => {
    if (dt > 0.2) return;
    t.current += dt;
    n.current++;
    if (t.current > 2) {
      const fps = Math.round(n.current / t.current);
      report(fps);
      n.current = t.current = 0;
      if (auto && fps < 53 && ratio.current > 0.75) {
        ratio.current = Math.max(0.74, ratio.current - 0.23);
        change(ratio.current);
      }
      stable.current = auto && fps >= 59 ? stable.current + 1 : 0;
      if (stable.current >= 5 && ratio.current < 1.28) {
        ratio.current += 0.12;
        change(ratio.current);
        stable.current = 0;
      }
    }
  });
  return null;
}
type Props = World & {
  ready: () => void;
  leaving: boolean;
  progress: (n: number) => void;
  auto: boolean;
  report: (n: number) => void;
};
export default function Stage(p: Props) {
  const { progress, ready, s, leaving } = p;
  const load = useProgress((state) => state.progress);
  useEffect(() => progress(load), [load]);
  useEffect(() => {
    if (s) ready();
  }, [s]);
  return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 45, near: 0.01, far: 1500 }}
      gl={{ alpha: true, antialias: true }}
    >
      <Monitor {...p} />
      <Suspense fallback={null} key={s}>
        {!s ? (
          <Home ready={ready} leaving={leaving} />
        ) : s === 2 ? (
          <Solar {...p} />
        ) : s === 3 ? (
          <Craft {...p} />
        ) : s === 4 ? (
          <Horizon {...p} />
        ) : s === 9 && p.trip ? (
          <Ending {...p} />
        ) : s === 7 ? null : (
          <Cluster {...p} />
        )}
      </Suspense>
    </Canvas>
  );
}
