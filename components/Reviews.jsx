'use client';

import { motion, useReducedMotion } from 'framer-motion';
import site from '@/config/site';

export default function Reviews() {
  const reduced = useReducedMotion();

  return (
    <section id="reviews" className="border-y border-edge bg-surface py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Reviews</p>
        <h2 className="mt-2 font-display text-4xl tracking-wide text-cream md:text-5xl">
          {site.rating.value} stars on Google
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {site.reviews.map((r, i) => (
            <motion.blockquote
              key={r.name}
              initial={reduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.1, ease: 'easeOut' }}
              className="flex h-full flex-col rounded-2xl border border-edge bg-night p-6"
            >
              <p className="text-gold" aria-label="5 out of 5 stars">
                &#9733;&#9733;&#9733;&#9733;&#9733;
              </p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-cream/90">
                &ldquo;{r.text}&rdquo;
              </p>
              <footer className="mt-4 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/15 text-sm font-bold text-gold">
                  {r.name.charAt(0)}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-cream">{r.name}</span>
                  <span className="block text-xs text-muted">{r.when}, Google review</span>
                </span>
              </footer>
            </motion.blockquote>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href={site.rating.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-gold underline-offset-4 hover:underline"
          >
            Read all {site.rating.count} reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
}
