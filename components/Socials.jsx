'use client';

import { useState } from 'react';
import site from '@/config/site';

export default function Socials() {
  const [hovered, setHovered] = useState(null);

  return (
    <section className="py-14 md:py-16">
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
        <h2 className="font-display text-3xl tracking-wide text-cream md:text-4xl">
          Follow the shine
        </h2>
        <div className="mt-6 flex items-center justify-center gap-4">
          {site.socials.map((s) => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setHovered(s.name)}
              onMouseLeave={() => setHovered(null)}
              className="rounded-full border px-6 py-3 text-sm font-semibold transition-colors duration-200"
              style={{
                borderColor: hovered === s.name ? s.color : '#232E3B',
                color: hovered === s.name ? s.color : '#F2F0EA',
              }}
            >
              {s.name}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
