'use client';

import { useEffect, useRef } from 'react';
import site from '@/config/site';

export default function TrustStrip() {
  const rootRef = useRef(null);
  const ran = useRef(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const spans = root.querySelectorAll('[data-count]');

    const run = () => {
      if (ran.current) return;
      ran.current = true;
      spans.forEach((el) => {
        const target = Number(el.dataset.count);
        if (reduced) {
          el.textContent = String(target);
          return;
        }
        const dur = 1400;
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = String(Math.round(target * eased));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          run();
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(root);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={rootRef} className="border-y border-edge bg-surface">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 md:grid-cols-4">
        {site.stats.map((s) => (
          <div key={s.label} className="text-center">
            <p className="font-display text-4xl text-gold md:text-5xl">
              <span data-count={s.value}>0</span>
              {s.suffix}
            </p>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-muted">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
