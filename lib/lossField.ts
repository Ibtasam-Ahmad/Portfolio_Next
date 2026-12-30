/**
 * The hero's loss surface: a real function, contoured and descended for real.
 *
 * Coordinates are unit-square (0..1 on both axes) so the same surface fits any
 * hero size. The global minimum sits right of centre, clear of the headline.
 */
export type Pt = { x: number; y: number };

const WELLS = [
  { x: 0.85, y: 0.5, sx: 0.11, sy: 0.2, a: -0.85 },
  { x: 0.7, y: 0.86, sx: 0.1, sy: 0.13, a: -0.28 },
  { x: 0.55, y: 0.2, sx: 0.11, sy: 0.15, a: 0.34 },
  { x: 0.99, y: 0.12, sx: 0.09, sy: 0.14, a: 0.3 },
  { x: 0.5, y: 0.86, sx: 0.13, sy: 0.16, a: 0.3 },
  { x: 0.18, y: 0.45, sx: 0.16, sy: 0.25, a: 0.25 },
];

export function loss(x: number, y: number): number {
  let v = 0.9 * (x - 0.85) ** 2 + 0.7 * (y - 0.5) ** 2;
  for (const w of WELLS) {
    v += w.a * Math.exp(-(((x - w.x) / w.sx) ** 2 + ((y - w.y) / w.sy) ** 2) / 2);
  }
  return v;
}

function grad(x: number, y: number): Pt {
  const h = 1e-4;
  return {
    x: (loss(x + h, y) - loss(x - h, y)) / (2 * h),
    y: (loss(x, y + h) - loss(x, y - h)) / (2 * h),
  };
}

/** Gradient descent with momentum, stopped once it settles. */
export function descend(start: Pt, rate = 0.0016, momentum = 0.9, maxSteps = 260): Pt[] {
  const path = [start];
  let { x, y } = start;
  let vx = 0;
  let vy = 0;
  for (let i = 0; i < maxSteps; i++) {
    const g = grad(x, y);
    vx = momentum * vx - rate * g.x;
    vy = momentum * vy - rate * g.y;
    x = Math.min(0.995, Math.max(0.005, x + vx));
    y = Math.min(0.995, Math.max(0.005, y + vy));
    path.push({ x, y });
    if (i > 20 && Math.hypot(vx, vy) < 1.5e-4) break;
  }
  return path;
}

/** Marching squares: line segments [x1,y1,x2,y2] of one level set. */
export function contour(level: number, cols: number, rows: number, field: Float64Array): number[] {
  const out: number[] = [];
  const at = (i: number, j: number) => field[j * (cols + 1) + i];
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const a = at(i, j);
      const b = at(i + 1, j);
      const c = at(i + 1, j + 1);
      const d = at(i, j + 1);
      const hits: number[] = [];
      const cross = (p: number, q: number) => (level - p) / (q - p);
      if (a < level !== b < level) hits.push(i + cross(a, b), j);
      if (b < level !== c < level) hits.push(i + 1, j + cross(b, c));
      if (d < level !== c < level) hits.push(i + cross(d, c), j + 1);
      if (a < level !== d < level) hits.push(i, j + cross(a, d));
      for (let k = 0; k + 3 < hits.length; k += 4) {
        out.push(hits[k] / cols, hits[k + 1] / rows, hits[k + 2] / cols, hits[k + 3] / rows);
      }
    }
  }
  return out;
}

export function sampleField(cols: number, rows: number): Float64Array {
  const f = new Float64Array((cols + 1) * (rows + 1));
  for (let j = 0; j <= rows; j++) {
    for (let i = 0; i <= cols; i++) f[j * (cols + 1) + i] = loss(i / cols, j / rows);
  }
  return f;
}
