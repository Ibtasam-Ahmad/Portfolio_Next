/* Live versions of the C# simulations. Same equations, rules and constants as
   scripts/physics-figures.py, drawn in a 400 by 400 space. */

export interface Simulation {
  /** Advance by a number of seconds. */
  step(seconds: number): void;
  draw(ctx: CanvasRenderingContext2D): void;
}

const LINE = '#c3ccff';
const HOT = '#ffb224';

function dot(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = HOT;
  ctx.fill();
}

function lorenz(): Simulation {
  const DT = 0.002;
  const SPEED = 0.5; // model time per second: about one loop every second and a half
  const TRAIL = 3600;
  const EVERY = 5;
  let x = 1 + Math.random();
  let y = 1 + Math.random();
  let z = 1;
  let n = 0;
  let owed = 0;
  const trail: [number, number][] = [];
  const advance = () => {
    x += 10 * (y - x) * DT;
    y += (x * (28 - z) - y) * DT;
    z += (x * y - 2.66667 * z) * DT;
    if (++n % EVERY) return;
    trail.push([200 + x * 9, 390 - z * 7.6]);
    if (trail.length > TRAIL) trail.shift();
  };
  // Let it settle onto the attractor, then start with some of the shape drawn.
  for (let i = 0; i < 15000; i++) advance();
  trail.length = 0;
  for (let i = 0; i < 1500 * EVERY; i++) advance();

  return {
    step(seconds) {
      owed += (seconds * SPEED) / DT;
      for (; owed >= 1; owed--) advance();
    },
    draw(ctx) {
      ctx.lineJoin = 'round';
      ctx.strokeStyle = LINE;
      const line = (from: number, alpha: number, width: number) => {
        ctx.beginPath();
        for (let i = Math.max(0, from); i < trail.length; i++) ctx.lineTo(trail[i][0], trail[i][1]);
        ctx.globalAlpha = alpha;
        ctx.lineWidth = width;
        ctx.stroke();
      };
      line(0, 0.6, 0.9);
      ctx.strokeStyle = HOT;
      line(trail.length - 45, 1, 2);
      ctx.lineTo(200 + x * 9, 390 - z * 7.6);
      ctx.stroke();
      dot(ctx, 200 + x * 9, 390 - z * 7.6, 6);
    },
  };
}

function cluster(): Simulation {
  const HALF = 100;
  const SIZE = HALF * 2 + 1;
  const COUNT = 2600;
  const PER_SECOND = 85;
  const HOLD = 5;
  const FRESH = 60;
  const SCALE = 190 / (HALF - 6);
  const at = (x: number, y: number) => (y + HALF) * SIZE + x + HALF;
  let stuck = new Uint8Array(0);
  let cells: [number, number][] = [];
  let radius = 1;
  let owed = 0;
  let held = 0;

  const reset = () => {
    stuck = new Uint8Array(SIZE * SIZE);
    stuck[at(0, 0)] = 1;
    cells = [[0, 0]];
    radius = 1;
    owed = 0;
    held = 0;
  };
  const full = () => cells.length >= COUNT || radius >= HALF - 6;
  const taken = (x: number, y: number) => Math.abs(x) <= HALF && Math.abs(y) <= HALF && stuck[at(x, y)] === 1;
  /** One particle walks until it sticks. One that strays is released again. */
  const add = () => {
    for (;;) {
      const t = Math.random() * 2 * Math.PI;
      let x = Math.round((radius + 4) * Math.cos(t));
      let y = Math.round((radius + 4) * Math.sin(t));
      while (Math.hypot(x, y) <= radius + 20) {
        if (taken(x + 1, y) || taken(x - 1, y) || taken(x, y + 1) || taken(x, y - 1)) {
          stuck[at(x, y)] = 1;
          cells.push([x, y]);
          radius = Math.max(radius, Math.hypot(x, y));
          return;
        }
        const d = Math.floor(Math.random() * 4);
        if (d === 0) x++;
        else if (d === 1) x--;
        else if (d === 2) y++;
        else y--;
      }
    }
  };
  reset();
  for (let i = 0; i < 150; i++) add();

  return {
    step(seconds) {
      if (full()) {
        held += seconds;
        if (held > HOLD) reset();
        return;
      }
      owed += seconds * PER_SECOND;
      const until = performance.now() + 6; // never hold up a frame
      while (owed >= 1 && !full() && performance.now() < until) {
        add();
        owed--;
      }
      owed = Math.min(owed, 10);
    },
    draw(ctx) {
      ctx.lineCap = 'round';
      ctx.lineWidth = SCALE;
      const dots = (from: number, to: number, colour: string) => {
        ctx.beginPath();
        for (let i = from; i < to; i++) {
          const px = 200 + cells[i][0] * SCALE;
          const py = 200 + cells[i][1] * SCALE;
          ctx.moveTo(px, py);
          ctx.lineTo(px + 0.01, py);
        }
        ctx.strokeStyle = colour;
        ctx.stroke();
      };
      const fresh = full() ? cells.length : Math.max(0, cells.length - FRESH);
      dots(0, fresh, LINE);
      dots(fresh, cells.length, HOT); // the latest arrivals
      dot(ctx, 200, 200, 6);
    },
  };
}

function ising(): Simulation {
  const N = 51;
  const COLD = 1.5;
  const WARM = 2.5;
  const PERIOD = 36; // seconds to warm up and cool down again
  const SWEEPS = 8; // per second
  const SHADES = 8;
  const CELL = 390 / N;
  const spin = new Int8Array(N * N).fill(1);
  const shade = new Float32Array(N * N); // 0 pale, 1 amber: eased so nothing flashes
  let time = 0;
  let owed = 0;
  const colours = Array.from({ length: SHADES + 1 }, (_, i) => {
    const m = (a: number, b: number) => Math.round(a + ((b - a) * i) / SHADES);
    return `rgb(${m(195, 255)}, ${m(204, 178)}, ${m(255, 36)})`;
  });
  const sweep = () => {
    const t = COLD + ((WARM - COLD) * (1 - Math.cos((2 * Math.PI * time) / PERIOD))) / 2;
    for (let i = 1; i < N - 1; i++) {
      for (let j = 1; j < N - 1; j++) {
        const k = i * N + j;
        const de = 2 * spin[k] * (spin[k - N] + spin[k + N] + spin[k - 1] + spin[k + 1]);
        if (de <= 0 || Math.exp(-de / t) >= Math.random()) spin[k] = -spin[k];
      }
    }
  };
  time = PERIOD / 4;
  for (let i = 0; i < 60; i++) sweep();
  spin.forEach((s, k) => { shade[k] = s === 1 ? 0 : 1; });

  return {
    step(seconds) {
      time += seconds;
      owed += seconds * SWEEPS;
      for (; owed >= 1; owed--) sweep();
      const ease = 1 - Math.exp(-seconds * 5);
      for (let k = 0; k < shade.length; k++) shade[k] += ((spin[k] === 1 ? 0 : 1) - shade[k]) * ease;
    },
    draw(ctx) {
      ctx.lineCap = 'round';
      ctx.lineWidth = 5.4;
      for (let c = 0; c <= SHADES; c++) {
        ctx.beginPath();
        for (let k = 0; k < shade.length; k++) {
          if (Math.round(shade[k] * SHADES) !== c) continue;
          const px = 9 + Math.floor(k / N) * CELL;
          const py = 9 + (k % N) * CELL;
          ctx.moveTo(px, py);
          ctx.lineTo(px + 0.01, py);
        }
        ctx.strokeStyle = colours[c];
        ctx.stroke();
      }
    },
  };
}

export const SIMULATIONS: Record<string, () => Simulation> = { lorenz, cluster, ising };
