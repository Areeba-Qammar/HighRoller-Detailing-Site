'use client';

import { motion, useReducedMotion } from 'framer-motion';
import site from '@/config/site';

export default function Services() {
  const reduced = useReducedMotion();

  return (
    <section id="services" className="border-y border-edge bg-surface py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Packages</p>
        <h2 className="mt-2 font-display text-4xl tracking-wide text-cream md:text-5xl">
          Pick your shine
        </h2>
        <p className="mt-3 max-w-lg text-sm text-muted">{site.packagesNote}</p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {site.packages.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={reduced ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: 'easeOut' }}
            >
              <div
                className={`group flex h-full flex-col overflow-hidden rounded-2xl border bg-night transition-colors duration-300 ${
                  pkg.featured ? 'border-gold' : 'border-edge hover:border-gold/60'
                }`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={`${pkg.name} example`}
                    loading="lazy"
                    width={800}
                    height={560}
                    className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                  {pkg.featured && (
                    <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-xs font-bold uppercase tracking-wider text-night">
                      Most popular
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl tracking-wide text-cream">{pkg.name}</h3>
                    <p className="whitespace-nowrap font-display text-2xl text-gold">
                      ${pkg.price}
                      <span className="text-sm text-muted">+</span>
                    </p>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{pkg.blurb}</p>
                  <ul className="mt-4 flex-1 space-y-2">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-cream/90">
                        <span className="mt-[3px] text-gold" aria-hidden="true">
                          &#10003;
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#book"
                    className="mt-5 rounded-full border border-gold px-5 py-2.5 text-center text-sm font-semibold text-gold transition-colors hover:bg-gold hover:text-night"
                  >
                    Book {pkg.name}
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
            Add-ons:
          </span>
          {site.addons.map((a) => (
            <span
              key={a.name}
              className="rounded-full border border-edge bg-night px-4 py-1.5 text-sm text-cream/90"
            >
              {a.name} <span className="font-semibold text-gold">${a.price}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
