'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const W = 240;
const H = 250;
const CX = 120;
const CY = 62;
/* Real numbers: launch from 400 km up, where a circular orbit takes 7.67 km/s
   and escape takes 10.85. One circular lap is shown in 1.8 seconds. */
const EARTH = 24;
const R0 = (EARTH * 6771) / 6371;
const CIRCULAR = 7.67;
const ESCAPE = CIRCULAR * Math.SQRT2;
const TURN = (2 * Math.PI) / 1.8;
const GM = TURN * TURN * R0 ** 3;
const STATION = CY + R0 * 4;
const DT = 1 / 1000;

const MISSIONS = [
  'Put the satellite in orbit for one full lap.',
  'Reach the space station on the far side.',
  'Send the satellite away from Earth for good.',
];

type Sat = { x: number; y: number; vx: number; vy: number; swept: number; trail: number[] };
type Result = { won: boolean; text: string };

const launch = (speed: number): Sat => ({ x: CX, y: CY - R0, vx: (speed / CIRCULAR) * TURN * R0, vy: 0, swept: 0, trail: [] });

/** One small step under gravity. Returns a result once the flight is decided. */
function fly(s: Sat, mission: number, speed: number): Result | null {
  const pull = () => {
    const dx = s.x - CX;
    const dy = s.y - CY;
    const k = (-GM / Math.hypot(dx, dy) ** 3) * (DT / 2);
    s.vx += dx * k;
    s.vy += dy * k;
  };
  const before = Math.atan2(s.y - CY, s.x - CX);
  const falling = s.vy > 0;
  pull();
  s.x += s.vx * DT;
  s.y += s.vy * DT;
  pull();
  let turn = Math.atan2(s.y - CY, s.x - CX) - before;
  if (turn < -Math.PI) turn += 2 * Math.PI;
  s.swept += turn;

  if (Math.hypot(s.x - CX, s.y - CY) < EARTH) return { won: false, text: 'Too slow. Gravity pulled it back to Earth.' };
  const gone = s.x < -6 || s.x > W + 6 || s.y > H + 6 || s.y < -6;
  if (mission === 1) {
    if (Math.hypot(s.x - CX, s.y - STATION) < 6) return { won: true, text: 'You reached it. The satellite slowed down all the way up.' };
    if (gone) return { won: false, text: 'It flew past the station. Take a little speed off.' };
    if (falling && s.vy <= 0 && s.y > CY) {
      return { won: false, text: s.y < STATION ? 'It turned back too early. Add a little speed.' : 'It flew past the station. Take a little speed off.' };
    }
    return null;
  }
  if (gone && mission === 0) return { won: false, text: 'Too fast. It swung out of view. Slow it down.' };
  if (gone) {
    return speed >= ESCAPE
      ? { won: true, text: 'Gone for good. From this height, escape takes about 10.9 km/s.' }
      : { won: false, text: 'It went far, but Earth will pull it back. Go faster.' };
  }
  if (s.swept < 2 * Math.PI) return null;
  return mission === 0
    ? { won: true, text: 'In orbit. It keeps falling, and Earth curves away below it.' }
    : { won: false, text: 'It came back around. Earth still holds it. Go faster.' };
}

/** Pick a launch speed and see what gravity does with it. */
export default function OrbitGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sat = useRef<Sat>(launch(6.5));
  const [mission, setMission] = useState(0);
  const [speed, setSpeed] = useState(6.5);
  const [flight, setFlight] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const flying = flight > 0 && !result;

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || !canvas.clientWidth) return;
    const k = (canvas.clientWidth * Math.min(window.devicePixelRatio || 1, 2)) / W;
    if (canvas.width !== Math.round(W * k)) {
      canvas.width = Math.round(W * k);
      canvas.height = Math.round(H * k);
    }
    ctx.setTransform(k, 0, 0, k, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const disc = (x: number, y: number, r: number, colour: string) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = colour;
      ctx.fill();
    };
    disc(CX, CY, EARTH, '#8fa0ff');
    if (mission === 1) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(CX - 5, STATION - 5, 10, 10);
      ctx.fillRect(CX - 19, STATION - 3, 11, 6);
      ctx.fillRect(CX + 8, STATION - 3, 11, 6);
    }
    const s = sat.current;
    ctx.beginPath();
    for (let i = 0; i < s.trail.length; i += 2) ctx.lineTo(s.trail[i], s.trail[i + 1]);
    ctx.strokeStyle = '#ffb224';
    ctx.lineWidth = 2;
    ctx.stroke();
    if (!s.trail.length) {
      const tip = CX + 14 + (speed - 6) * 9;
      ctx.beginPath();
      ctx.moveTo(CX, s.y);
      ctx.lineTo(tip, s.y);
      ctx.moveTo(tip - 6, s.y - 5);
      ctx.lineTo(tip, s.y);
      ctx.lineTo(tip - 6, s.y + 5);
      ctx.stroke();
    }
    disc(s.x, s.y, 5, '#ffb224');
  }, [mission, speed]);

  // Aiming: the arrow follows the slider.
  useEffect(() => {
    if (flying) return;
    draw();
    const resize = new ResizeObserver(draw);
    if (canvasRef.current) resize.observe(canvasRef.current);
    return () => resize.disconnect();
  }, [draw, flying]);

  const launched = useRef(speed);
  useEffect(() => {
    if (!flying) return;
    let frame = 0;
    let last = performance.now();
    let owed = 0;
    const tick = (now: number) => {
      owed += Math.min(0.05, (now - last) / 1000);
      last = now;
      const s = sat.current;
      let end: Result | null = null;
      for (; owed >= DT && !end; owed -= DT) end = fly(s, mission, launched.current);
      s.trail.push(s.x, s.y);
      draw();
      if (end) setResult(end);
      else frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [flying, flight, mission, draw]);

  const press = () => {
    if (result?.won) {
      sat.current = launch(6.5);
      setMission((mission + 1) % MISSIONS.length);
      setSpeed(6.5);
      setFlight(0);
      setResult(null);
      return;
    }
    sat.current = launch(speed);
    launched.current = speed;
    setResult(null);
    setFlight(flight + 1);
  };

  return (
    <div className="phone-screen orbit">
      <p className="orbit-mission">{MISSIONS[mission]}</p>
      <canvas ref={canvasRef} aria-hidden="true" />
      <p className="orbit-note" aria-live="polite">{result?.text}</p>
      <label className="orbit-speed">
        <span>Speed: {speed.toFixed(1)} km/s</span>
        <input type="range" min="6" max="12" step="0.1" value={speed} disabled={flying || result?.won} onChange={(e) => {
          sat.current = launch(Number(e.target.value));
          setSpeed(Number(e.target.value));
        }} />
      </label>
      <button type="button" className="orbit-launch" onClick={press} disabled={flying}>
        {flying ? 'Flying' : !result?.won ? 'Launch' : mission < MISSIONS.length - 1 ? 'Next mission' : 'Play again'}
      </button>
    </div>
  );
}
