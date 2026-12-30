'use client';

import { useEffect, useRef, useState } from 'react';

/*
  An article's main idea, one step at a time. It plays once when it scrolls
  into view, can be paused, and each step can be opened directly. Before it
  plays, without JavaScript, or with reduced motion, the finished drawing and
  every step are shown.
*/

const STEP_MS = 2600;
type Draw = (cls: (i: number) => string) => React.ReactNode;

const WORDS = ['The', 'cat', 'sat', 'on', 'the', 'mat', 'because', 'it', 'was', 'tired'];
const BOXES = WORDS.reduce<{ w: string; x: number; width: number }[]>((all, w) => {
  const last = all[all.length - 1];
  return [...all, { w, x: last ? last.x + last.width + 6 : 14, width: w.length * 9.2 + 16 }];
}, []);
const mid = (i: number) => BOXES[i].x + BOXES[i].width / 2;

const LAYERS = [
  ['LLM', 'predicts the next word'],
  ['RAG', 'looks things up first'],
  ['AI agent', 'uses tools to act'],
  ['Agentic AI', 'agents work as a team'],
];

const DRAWINGS: Record<string, Draw> = {
  rag: (cls) => (
    <>
      <g className={cls(0)}>
        <path className="a-page" d="M14 96H118V158H54L38 174V158H14Z" />
        <path className="a-line a-thick" d="M32 118h66M32 136h42" />
        <text x="14" y="206">Question</text>
      </g>
      <g className={cls(1)}>
        <path className="a-line" d="M126 126H152" />
        {Array.from({ length: 42 }, (_, i) => (
          <rect key={i} className="a-soft" x={162 + (i % 6) * 20} y={58 + Math.floor(i / 6) * 20} width="13" height="13" />
        ))}
        <text x="162" y="226">Your documents</text>
      </g>
      <g className={cls(2)}>
        {[[2, 1], [4, 3], [1, 5]].map(([a, b], i) => (
          <g key={i}>
            <rect className="a-hot-fill" x={162 + a * 20} y={58 + b * 20} width="13" height="13" />
            <path className="a-hot" d={`M${178 + a * 20} ${64 + b * 20}C290 ${64 + b * 20} 280 ${92 + i * 34} 312 ${92 + i * 34}`} />
            <path className="a-hot a-thick" d={`M320 ${92 + i * 34}h66`} />
          </g>
        ))}
        <text x="318" y="206">Passages</text>
      </g>
      <g className={cls(3)}>
        <path className="a-line" d="M394 126H420M412 118L420 126L412 134" />
        <rect className="a-page" x="430" y="78" width="116" height="96" />
        <path className="a-line a-thick" d="M446 100h82M446 120h64" />
        <path className="a-hot a-thick" d="M446 150h28" />
        <text x="430" y="206">Cited answer</text>
      </g>
    </>
  ),
  attention: (cls) => (
    <>
      <g className={cls(0)}>
        {BOXES.map((b, i) => (
          <g key={i}>
            <rect className="a-page" x={b.x} y="150" width={b.width} height="36" />
            <text x={mid(i)} y="173" textAnchor="middle">{b.w}</text>
          </g>
        ))}
      </g>
      <g className={cls(1)}>
        <rect className="a-hot-fill" x={BOXES[7].x} y="150" width={BOXES[7].width} height="36" />
        <text className="a-on-hot" x={mid(7)} y="173" textAnchor="middle">it</text>
        <text x={mid(7)} y="216" textAnchor="middle">Who am I?</text>
      </g>
      <g className={cls(2)}>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path key={i} className={i === 1 ? 'a-hot a-heavy' : 'a-soft'} d={`M${mid(7)} 146Q${(mid(7) + mid(i)) / 2} ${146 - (mid(7) - mid(i)) * 0.66} ${mid(i)} 146`} />
        ))}
      </g>
      <g className={cls(3)}>
        <rect className="a-hot-fill" x={BOXES[1].x} y="150" width={BOXES[1].width} height="36" />
        <text className="a-on-hot" x={mid(1)} y="173" textAnchor="middle">cat</text>
        <path className="a-hot a-thick" d={`M${mid(1)} 194V250H${mid(7)}V228M${mid(7) - 7} 236L${mid(7)} 228L${mid(7) + 7} 236`} />
        <text x={(mid(1) + mid(7)) / 2} y="274" textAnchor="middle">it = the cat</text>
      </g>
    </>
  ),
  layers: (cls) => (
    <>
      {LAYERS.map(([name, job], i) => (
        <g key={name} className={cls(i)}>
          <rect className={i === 3 ? 'a-hot-fill' : 'a-page'} x={20 + i * 26} y={218 - i * 66} width={520 - i * 52} height="56" />
          <text className={i === 3 ? 'a-on-hot' : undefined} x="280" y={242 - i * 66} textAnchor="middle">{name}</text>
          <text className={i === 3 ? 'a-on-hot' : 'a-quiet'} x="280" y={262 - i * 66} textAnchor="middle">{job}</text>
        </g>
      ))}
    </>
  ),
};

export default function Explainer({ art, title, steps }: { art: string; title: string; steps: string[] }) {
  const last = steps.length - 1;
  const [step, setStep] = useState(last);
  const [playing, setPlaying] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        setStep(0);
        setPlaying(true);
      },
      { threshold: 0.6 }
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    if (step >= last) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setStep(step + 1), STEP_MS);
    return () => clearTimeout(t);
  }, [playing, step, last]);

  const toggle = () => {
    if (!playing && step >= last) setStep(0);
    setPlaying(!playing);
  };

  return (
    <div className="explainer" ref={root}>
      <svg className="art" viewBox="0 0 560 284" role="img" aria-label={`Drawing for ${title}. The steps are listed next to it.`}>
        {DRAWINGS[art]((i) => (i <= step ? 'part is-on' : 'part'))}
      </svg>
      <div>
        <ol>
          {steps.map((s, i) => (
            <li key={s}>
              <button
                type="button"
                aria-current={i === step ? 'step' : undefined}
                onClick={() => {
                  setPlaying(false);
                  setStep(i);
                }}
              >
                {s}
              </button>
            </li>
          ))}
        </ol>
        <button type="button" className="play" onClick={toggle} aria-label={`${playing ? 'Pause' : 'Play'} the steps for ${title}`}>
          {playing ? 'Pause' : 'Play the steps'}
        </button>
      </div>
    </div>
  );
}
