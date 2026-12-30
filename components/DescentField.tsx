'use client';

import { useCallback, useEffect, useRef } from 'react';
import { contour, descend, sampleField, type Pt } from '@/lib/lossField';

const COLS = 120;
const ROWS = 72;
const LEVELS = 22;
/* The ball moves at an even speed on screen. Timed by step instead, most of the
   fall would be over in the first few frames. */
const PX_PER_SECOND = 75;
const MIN_MS = 3500;
const MAX_MS = 9000;
const HOLD_MS = 700;
const FIRST_START: Pt = { x: 0.76, y: 0.13 };

function pathLength(pts: Pt[], w: number, h: number) {
  let sum = 0;
  for (let i = 1; i < pts.length; i++) sum += Math.hypot((pts[i].x - pts[i - 1].x) * w, (pts[i].y - pts[i - 1].y) * h);
  return sum;
}

/**
 * Hero background: contours of a loss surface, with gradient descent running
 * slowly across it once it is on screen. Clicking open space (or the button) starts a new run.
 * Under reduced motion the finished path is drawn straight away.
 */
export default function DescentField({ label }: { label: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lines = useRef<number[][]>([]);
  const path = useRef<Pt[]>([]);
  const frame = useRef(0);
  const shown = useRef(0);

  const draw = useCallback((progress: number) => {
    shown.current = progress;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    lines.current.forEach((seg, i) => {
      ctx.beginPath();
      for (let k = 0; k < seg.length; k += 4) {
        ctx.moveTo(seg[k] * w, seg[k + 1] * h);
        ctx.lineTo(seg[k + 2] * w, seg[k + 3] * h);
      }
      // Deeper levels are brighter, so the eye is led to the minimum.
      ctx.strokeStyle = `rgba(190, 203, 255, ${0.62 - (0.44 * i) / LEVELS})`;
      ctx.lineWidth = i % 5 === 0 ? 1.6 : 0.9;
      ctx.stroke();
    });

    const pts = path.current;
    if (!pts.length) return;
    let left = pathLength(pts, w, h) * progress;
    let x = pts[0].x * w;
    let y = pts[0].y * h;
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let i = 1; i < pts.length && left > 0; i++) {
      const dx = pts[i].x * w - x;
      const dy = pts[i].y * h - y;
      const d = Math.hypot(dx, dy);
      const part = d > left ? left / d : 1;
      x += dx * part;
      y += dy * part;
      left -= d;
      ctx.lineTo(x, y);
    }
    ctx.strokeStyle = '#ffb224';
    ctx.lineWidth = 3;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(pts[0].x * w, pts[0].y * h, 5, 0, Math.PI * 2);
    ctx.stroke();
    // A soft ring makes the moving ball easy to spot.
    ctx.beginPath();
    ctx.arc(x, y, 17, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 178, 36, 0.28)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y, 9, 0, Math.PI * 2);
    ctx.fillStyle = '#ffb224';
    ctx.fill();
  }, []);

  const run = useCallback(
    (start: Pt) => {
      cancelAnimationFrame(frame.current);
      path.current = descend(start);
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        draw(1);
        return;
      }
      const canvas = canvasRef.current;
      const length = canvas ? pathLength(path.current, canvas.clientWidth, canvas.clientHeight) : 0;
      const ms = Math.min(MAX_MS, Math.max(MIN_MS, (length / PX_PER_SECOND) * 1000));
      const t0 = performance.now() + HOLD_MS;
      const step = (now: number) => {
        const t = Math.min(1, Math.max(0, now - t0) / ms);
        // Eases in and out a little, close to an even speed.
        draw((t + t * t * (3 - 2 * t)) / 2);
        if (t < 1) frame.current = requestAnimationFrame(step);
      };
      frame.current = requestAnimationFrame(step);
    },
    [draw]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas?.closest('section');
    if (!canvas || !hero) return;

    const field = sampleField(COLS, ROWS);
    const min = field.reduce((a, b) => Math.min(a, b), Infinity);
    const max = field.reduce((a, b) => Math.max(a, b), -Infinity);
    lines.current = Array.from({ length: LEVELS }, (_, i) =>
      contour(min + ((max - min) * (i + 0.6)) / LEVELS, COLS, ROWS, field)
    );
    path.current = descend(FIRST_START);
    draw(0);

    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        run(FIRST_START);
      },
      { threshold: 0.5 }
    );
    seen.observe(canvas);

    const resize = new ResizeObserver(() => draw(shown.current));
    resize.observe(canvas);

    // Open space only: links, buttons and selectable text keep their own clicks.
    const onClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest('a, button, h1, p, dl')) return;
      const r = canvas.getBoundingClientRect();
      seen.disconnect();
      run({ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height });
    };
    hero.addEventListener('click', onClick);

    return () => {
      cancelAnimationFrame(frame.current);
      seen.disconnect();
      resize.disconnect();
      hero.removeEventListener('click', onClick);
    };
  }, [draw, run]);

  return (
    <>
      <canvas ref={canvasRef} className="descent-canvas" aria-hidden="true" />
      <button
        type="button"
        className="descent-button"
        onClick={() => run({ x: 0.45 + Math.random() * 0.53, y: 0.04 + Math.random() * 0.92 })}
      >
        <span className="math">θ ← θ − η∇ℒ(θ)</span>
        <span>{label}</span>
      </button>
    </>
  );
}
