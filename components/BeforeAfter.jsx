'use client';

import { useRef, useCallback } from 'react';
import site from '@/config/site';

function Slider({ pair }) {
  const wrapRef = useRef(null);
  const clipRef = useRef(null);
  const handleRef = useRef(null);
  const pos = useRef(50);
  const dragging = useRef(false);

  const apply = useCallback((p) => {
    pos.current = p;
    if (clipRef.current) clipRef.current.style.clipPath = `inset(0 ${100 - p}% 0 0)`;
    if (handleRef.current) handleRef.current.style.left = `${p}%`;
  }, []);

  const moveTo = useCallback(
    (clientX) => {
      const rect = wrapRef.current.getBoundingClientRect();
      const p = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
      apply(p);
    },
    [apply]
  );

  const onPointerDown = (e) => {
    dragging.current = true;
    wrapRef.current.setPointerCapture(e.pointerId);
    moveTo(e.clientX);
  };
  const onPointerMove = (e) => {
    if (dragging.current) moveTo(e.clientX);
  };
  const onPointerUp = () => {
    dragging.current = false;
  };
  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') apply(Math.max(0, pos.current - 4));
    if (e.key === 'ArrowRight') apply(Math.min(100, pos.current + 4));
  };

  return (
    <figure>
      <div
        ref={wrapRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="relative select-none overflow-hidden rounded-2xl border border-edge"
        style={{ touchAction: 'pan-y' }}
      >
        <img
          src={pair.after}
          alt={`After: ${pair.label}`}
          loading="lazy"
          width={1192}
          height={858}
          className="block h-auto w-full"
          draggable={false}
        />
        <div
          ref={clipRef}
          className="absolute inset-0"
          style={{ clipPath: 'inset(0 50% 0 0)' }}
        >
          <img
            src={pair.before}
            alt={`Before: ${pair.label}`}
            loading="lazy"
            width={1192}
            height={858}
            className="block h-full w-full object-cover"
            draggable={false}
          />
          <span className="absolute left-3 top-3 rounded-full bg-night/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-cream">
            Before
          </span>
        </div>
        <span className="absolute right-3 top-3 rounded-full bg-gold px-3 py-1 text-xs font-bold uppercase tracking-wider text-night">
          After
        </span>
        <div
          ref={handleRef}
          role="slider"
          aria-label={`Compare before and after, ${pair.label}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={50}
          tabIndex={0}
          onKeyDown={onKeyDown}
          className="absolute top-0 h-full w-[3px] -translate-x-1/2 cursor-ew-resize bg-gold"
          style={{ left: '50%' }}
        >
          <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-gold bg-night text-gold">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M8 5 3 12l5 7M16 5l5 7-5 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-muted">{pair.label}</figcaption>
    </figure>
  );
}

export default function BeforeAfter() {
  return (
    <section className="py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
          Drag the handle
        </p>
        <h2 className="mt-2 font-display text-4xl tracking-wide text-cream md:text-5xl">
          The difference is the detail
        </h2>
        <p className="mt-3 max-w-lg text-sm text-muted">
          Demo note: the before images are simulated from our real photos to show the effect.
        </p>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {site.beforeAfterPairs.map((pair) => (
            <Slider key={pair.after} pair={pair} />
          ))}
        </div>
      </div>
    </section>
  );
}
