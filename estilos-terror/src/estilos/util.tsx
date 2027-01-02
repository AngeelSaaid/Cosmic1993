import React from "react";
import { random } from "remotion";

export const W = 600;
export const H = 720;
export type P = [number, number];

export const r = (seed: string | number, a = 0, b = 1) =>
  a + random(seed) * (b - a);
export const range = (n: number) => Array.from({ length: n }, (_, i) => i);
export const path = (p: P[], close = true) =>
  "M" +
  p.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L") +
  (close ? "Z" : "");

/** Borde irregular: subdivide cada arista y la desplaza al azar. */
export const rough = (
  pts: P[],
  amp: number,
  seed: string,
  step = 9,
  close = true,
) => {
  const out: P[] = [];
  const n = close ? pts.length : pts.length - 1;
  for (let i = 0; i < n; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[(i + 1) % pts.length];
    const k = Math.max(1, Math.round(Math.hypot(x2 - x1, y2 - y1) / step));
    for (let j = 0; j < k; j++) {
      const t = j / k;
      out.push([
        x1 + (x2 - x1) * t + r(`${seed}x${i}-${j}`, -amp, amp),
        y1 + (y2 - y1) * t + r(`${seed}y${i}-${j}`, -amp, amp),
      ]);
    }
  }
  if (!close) out.push(pts[pts.length - 1]);
  return path(out, close);
};
export const ellipse = (
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  n = 28,
): P[] =>
  range(n).map((i) => {
    const a = (i / n) * Math.PI * 2;
    return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry];
  });
export const rect = (x: number, y: number, w: number, h: number): P[] => [
  [x, y],
  [x + w, y],
  [x + w, y + h],
  [x, y + h],
];
export const Svg: React.FC<{ children: React.ReactNode; bg?: string }> = ({
  children,
  bg,
}) => (
  <svg
    viewBox={`0 0 ${W} ${H}`}
    width="100%"
    height="100%"
    style={{ display: "block", background: bg }}
  >
    {children}
  </svg>
);

/** Lienzo 2D dibujado una sola vez, de forma determinista. */
export const Lienzo: React.FC<{
  w: number;
  h: number;
  draw: (c: CanvasRenderingContext2D) => void;
  pixel?: boolean;
}> = ({ w, h, draw, pixel }) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => {
    const c = ref.current?.getContext("2d");
    if (c) draw(c);
  }, [draw]);
  return (
    <canvas
      ref={ref}
      width={w}
      height={h}
      style={{
        width: "100%",
        height: "100%",
        display: "block",
        imageRendering: pixel ? "pixelated" : "auto",
      }}
    />
  );
};
