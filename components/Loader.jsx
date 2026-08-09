'use client';

import { useEffect, useState } from 'react';
import site from '@/config/site';

export default function Loader() {
  const [gone, setGone] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t1 = setTimeout(() => setFading(true), reduced ? 100 : 1100);
    const t2 = setTimeout(() => setGone(true), reduced ? 300 : 1600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (gone) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-night transition-opacity duration-500 ${
        fading ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <span className="font-display text-4xl tracking-[0.25em] text-cream">
        HIGH<span className="text-gold">ROLLER</span>
      </span>
      <span className="mt-2 text-xs uppercase tracking-[0.4em] text-muted">
        {site.trade}
      </span>
      <div className="mt-6 h-[2px] w-40 overflow-hidden rounded bg-edge">
        <div
          className="h-full bg-gold"
          style={{ animation: 'loaderbar 1.1s ease-out forwards' }}
        />
      </div>
    </div>
  );
}
