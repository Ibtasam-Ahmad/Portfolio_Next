'use client';

import { useEffect, useRef, useState } from 'react';

const ROUNDS = 8;
type Question = { a: number; b: number; options: number[] };

const FIRST: Question = { a: 3, b: 0, options: [2, 3, 5] };
const pick = (from: number, to: number) => from + Math.floor(Math.random() * (to - from + 1));

/** Counting first, then adding two groups. */
function ask(round: number, before: number): Question {
  let a = 0;
  let b = 0;
  do {
    a = round < 4 ? pick(2, 8) : pick(1, 4);
    b = round < 4 ? 0 : pick(1, 4);
  } while (a + b === before);
  const options = new Set([a + b]);
  while (options.size < 3) options.add(Math.max(1, a + b + pick(-3, 3)));
  return { a, b, options: Array.from(options).sort((x, y) => x - y) };
}

function Oranges({ count }: { count: number }) {
  return (
    <svg className="oranges" viewBox={`0 0 ${Math.min(count, 4) * 34} ${Math.ceil(count / 4) * 38}`} style={{ width: Math.min(count, 4) * 34 }} role="img" aria-label={Array(count).fill('orange').join(', ')}>
      {Array.from({ length: count }, (_, i) => (
        <g key={i} transform={`translate(${(i % 4) * 34 + 17} ${Math.floor(i / 4) * 38 + 22})`}>
          <circle r="13" fill="#ffb224" />
          <path d="M0 -12Q1 -18 7 -19" fill="none" stroke="#c3ccff" strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
}

/** Every right answer adds a leaf. The last one opens the flower. */
function Plant({ grown }: { grown: number }) {
  const tip = 118 - grown * 11;
  return (
    <svg className="plant" viewBox="0 0 200 150" role="img" aria-label={`A plant with ${grown} of ${ROUNDS} steps grown`}>
      <path className="stem" d="M100 122V24" pathLength={1} style={{ strokeDashoffset: 1 - Math.max(0.06, (122 - tip) / 98) }} />
      {Array.from({ length: ROUNDS - 1 }, (_, i) => {
        const y = 112 - i * 11;
        const side = i % 2 ? -1 : 1;
        return <path key={i} className={i < grown ? 'leaf is-out' : 'leaf'} style={{ transformOrigin: `100px ${y}px` }} d={`M100 ${y}q${side * 14} -18 ${side * 36} -12q${side * -10} 18 ${side * -36} 12Z`} />;
      })}
      <g className={grown >= ROUNDS ? 'flower is-out' : 'flower'} style={{ transformOrigin: '100px 24px' }}>
        {[0, 72, 144, 216, 288].map((t) => <circle key={t} cx="100" cy="12" r="9" transform={`rotate(${t} 100 24)`} />)}
        <circle className="flower-eye" cx="100" cy="24" r="6" />
      </g>
      <path d="M74 122h52l-7 26H81Z" fill="#c3ccff" />
    </svg>
  );
}

export default function CountingApp() {
  const [round, setRound] = useState(0);
  const [q, setQ] = useState(FIRST);
  const [note, setNote] = useState('');
  const [right, setRight] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timer.current), []);

  const total = q.a + q.b;
  const grown = round + (right ? 1 : 0);
  const done = grown >= ROUNDS;

  const answer = (n: number) => {
    if (right) return;
    if (n !== total) {
      setNote('Not yet. Count them once more.');
      return;
    }
    setNote(`Yes, ${total}!`);
    setRight(true);
    if (round + 1 >= ROUNDS) return;
    timer.current = setTimeout(() => {
      setRound(round + 1);
      setQ(ask(round + 1, total));
      setRight(false);
      setNote('');
    }, 1100);
  };

  const restart = () => {
    setRound(0);
    setQ(ask(0, total));
    setRight(false);
    setNote('');
  };

  return (
    <div className="phone-screen counting">
      <Plant grown={grown} />
      {done ? (
        <>
          <p className="counting-ask">It flowered!</p>
          <button type="button" className="counting-again" onClick={restart}>Plant another</button>
        </>
      ) : (
        <>
          <p className="counting-ask">{q.b ? 'How many altogether?' : 'How many oranges?'}</p>
          <div className="counting-sum">
            <Oranges count={q.a} />
            {q.b > 0 && <><span>+</span><Oranges count={q.b} /></>}
          </div>
          <div className="counting-options">
            {q.options.map((n) => <button key={n} type="button" onClick={() => answer(n)}>{n}</button>)}
          </div>
        </>
      )}
      <p className="counting-note" aria-live="polite">{note}</p>
    </div>
  );
}
