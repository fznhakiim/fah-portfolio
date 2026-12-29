export type Rgb = [number, number, number];

const HALF = 17;
/** Outline of the F, clockwise, in a 100 x 124 box around its centre. */
const outline = [
  [0, 0], [100, 0], [80, 31], [35, 31], [35, 49], [84, 49], [64, 79], [35, 79], [35, 124], [0, 124],
].map(([x, y]) => [x - 50, y - 62]);

/** The F as a CSS clip-path, `unit` pixels per step, with the middle of its stem's top at (x, y). */
export const clipF = (x: number, y: number, unit: number) =>
  `polygon(${outline.map(([px, py]) => `${(x + (px + 32.5) * unit).toFixed(1)}px ${(y + (py + 38) * unit).toFixed(1)}px`).join()})`;

const light = [-0.38, -0.5, 0.78];
const rad = Math.PI / 180;

export const mixRgb = (a: Rgb, b: Rgb, t: number): Rgb => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

/** Draws the F as a lit solid around the context's origin. `flat` removes the shading. */
export function drawF(
  ctx: CanvasRenderingContext2D,
  { size, yaw, pitch, color, flat = 0 }: { size: number; yaw: number; pitch: number; color: Rgb; flat?: number },
) {
  const cy = Math.cos(yaw * rad);
  const sy = Math.sin(yaw * rad);
  const cp = Math.cos(pitch * rad);
  const sp = Math.sin(pitch * rad);
  const turn = (x: number, y: number, z: number) => {
    const depth = z * cy - x * sy;
    return [x * cy + z * sy, y * cp - depth * sp, y * sp + depth * cp];
  };
  const project = (x: number, y: number, z: number) => {
    const p = turn(x, y, z);
    const k = ((size / 100) * 520) / (520 - p[2]);
    return [p[0] * k, p[1] * k, p[2]];
  };
  const front = outline.map(([x, y]) => project(x, y, HALF));
  const back = outline.map(([x, y]) => project(x, y, -HALF));

  const area = (points: number[][]) =>
    points.reduce((sum, [x, y], i) => {
      const next = points[(i + 1) % points.length];
      return sum + x * next[1] - next[0] * y;
    }, 0);

  const fill = (points: number[][], normal: number[]) => {
    const n = turn(normal[0], normal[1], normal[2]);
    const lit = 0.62 + 0.5 * Math.max(0, n[0] * light[0] + n[1] * light[1] + n[2] * light[2]);
    const shade = Math.min(1, lit + (1 - lit) * flat);
    ctx.fillStyle = ctx.strokeStyle = `rgb(${color.map((c) => Math.round(c * shade)).join()})`;
    ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  };

  ctx.lineWidth = 0.6;
  ctx.lineJoin = "round";
  outline
    .map(([x, y], i) => {
      const j = (i + 1) % outline.length;
      const dx = outline[j][0] - x;
      const dy = outline[j][1] - y;
      const length = Math.hypot(dx, dy);
      const points = [front[i], front[j], back[j], back[i]];
      return { points, normal: [dy / length, -dx / length, 0], depth: points.reduce((sum, p) => sum + p[2], 0) };
    })
    .filter(({ points }) => area(points) < 0)
    .sort((a, b) => a.depth - b.depth)
    .forEach(({ points, normal }) => fill(points, normal));
  if (area(front) > 0) fill(front, [0, 0, 1]);
  if (area(back) < 0) fill(back, [0, 0, -1]);
}
