import * as T from "three";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { World } from "./types";
import { library } from "./library";
const boxes = new Map<number, number[]>();
export function Marker({
  id,
  position,
}: {
  id: number;
  position: [number, number, number];
}) {
  const dims = useRef({
    w: 0,
    h: 0,
    wOld: 0,
    el: null as HTMLElement | null,
    text: "",
  });
  const ref = useRef<T.Group>(null!);
  const pos = useMemo(() => new T.Vector3(), []);
  useFrame(({ camera, size }) => {
    if (id === 0) boxes.clear();
    const el = document.getElementById("label-" + id);
    if (!el) return;
    ref.current.getWorldPosition(pos).project(camera);
    const x = (pos.x + 1) * size.width * 0.5,
      y = (1 - pos.y) * size.height * 0.5;
    const d = dims.current;
    if (d.el !== el || d.wOld !== size.width || el.textContent !== d.text) {
      d.w = el.offsetWidth * 0.5;
      d.h = el.offsetHeight * 0.5;
      d.wOld = size.width;
      d.el = el;
      d.text = el.textContent || "";
    }
    const w = d.w,
      h = d.h;
    let visible =
      pos.z < 1 &&
      pos.z > 0 &&
      x > w &&
      x < size.width - w &&
      y > h + size.height * 0.12 &&
      y < size.height * 0.811;
    for (let j = 0; j < id && visible; j++) {
      const other = boxes.get(j);
      if (
        other &&
        Math.abs(other[0] - x) < w + other[2] &&
        Math.abs(other[1] - y) < h + other[3] - 4
      )
        visible = false;
    }
    if (visible) {
      boxes.set(id, [x, y, w, h]);
      el.style.transform =
        "translate3d(" + x + "px," + y + "px,0) translate(-50%,-50%)";
    } else boxes.delete(id);
    el.style.visibility = visible ? "visible" : "hidden";
  });
  return <group ref={ref} position={position} />;
}
export function Labels({ s, i, labels, cinema, l, go }: World) {
  if (i >= 0 || cinema || ![2, 5, 8].includes(s) || (s === 2 && !labels))
    return null;
  return (
    <div className="marks">
      {library[s]
        .slice(0, s === 8 ? 8 : s === 2 ? 11 : 14)
        .map(({ title }, k) =>
          s === 2 && k === 4 ? null : (
            <button
              key={s + "-" + k}
              className={"tag " + (s === 2 ? "" : "worldTag")}
              id={"label-" + k}
              onClick={() => go(s, k)}
            >
              {title[l]}
            </button>
          ),
        )}
    </div>
  );
}
