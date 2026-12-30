'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

const EVENT = 'art-paused';

/** Runs a drawing's CSS animation while it is on screen. */
export default function LiveArt({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const seen = new IntersectionObserver(([e]) => el.classList.toggle('is-moving', e.isIntersecting), { threshold: 0.35 });
    seen.observe(el);
    return () => seen.disconnect();
  }, []);
  return <div ref={ref} className="live-art">{children}</div>;
}

/** One switch for every drawing on the page. */
export function ArtToggle() {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const sync = () => setPaused(document.documentElement.classList.contains(EVENT));
    sync();
    window.addEventListener(EVENT, sync);
    return () => window.removeEventListener(EVENT, sync);
  }, []);
  return (
    <button
      type="button"
      className="art-toggle"
      onClick={() => {
        document.documentElement.classList.toggle(EVENT);
        window.dispatchEvent(new Event(EVENT));
      }}
    >
      {paused ? 'Play the drawings' : 'Pause the drawings'}
    </button>
  );
}
