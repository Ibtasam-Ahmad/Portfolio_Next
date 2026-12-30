'use client';

import { useEffect, useRef, useState } from 'react';
import { SIMULATIONS, type Simulation } from '@/lib/simulations';

/**
 * A simulation that runs while it is on screen. The still picture is what
 * crawlers, visitors without JavaScript and visitors who ask for reduced motion
 * get; they can still press Play.
 */
export default function LiveFigure({ sim, title, image, alt }: { sim: string; title: string; image: string; alt: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const model = useRef<Simulation | null>(null);
  const [playing, setPlaying] = useState(false);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(true);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const draw = () => {
      if (!model.current) return;
      const px = Math.round(canvas.clientWidth * Math.min(window.devicePixelRatio || 1, 2));
      if (canvas.width !== px) canvas.width = canvas.height = px;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, px, px);
      ctx.setTransform(px / 400, 0, 0, px / 400, 0, 0);
      ctx.globalAlpha = 1;
      model.current.draw(ctx);
    };
    const resize = new ResizeObserver(draw);
    resize.observe(canvas);
    if (!playing) return () => resize.disconnect();

    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      model.current?.step(Math.min(0.05, (now - last) / 1000));
      last = now;
      draw();
      frame = requestAnimationFrame(tick);
    };
    const seen = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(frame);
        if (!entry.isIntersecting) return;
        model.current ??= SIMULATIONS[sim]();
        setLive(true);
        last = performance.now();
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.15 }
    );
    seen.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      resize.disconnect();
    };
  }, [playing, sim]);

  return (
    <div className={live ? 'live-figure is-live' : 'live-figure'}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static SVG, nothing to optimise */}
      <img src={image} alt={alt} width={400} height={400} loading="lazy" />
      <canvas ref={canvasRef} aria-hidden="true" />
      <button type="button" className="play" onClick={() => setPlaying(!playing)} aria-label={`${playing ? 'Pause' : 'Play'} the ${title} simulation`}>
        {playing ? 'Pause' : 'Play'}
      </button>
    </div>
  );
}
