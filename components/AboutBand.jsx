'use client';

import { motion, useReducedMotion } from 'framer-motion';
import site from '@/config/site';

export default function AboutBand() {
  const reduced = useReducedMotion();

  return (
    <section id="area" className="py-14 md:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 md:grid-cols-2">
        <motion.div
          initial={reduced ? false : { opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div className="overflow-hidden rounded-2xl border border-edge">
            <img
              src={site.aboutImage}
              alt="Lifted truck detailed on location by Highroller Mobile Detailing"
              loading="lazy"
              width={1181}
              height={842}
              className="block h-auto w-full"
            />
          </div>
        </motion.div>

        <motion.div
          initial={reduced ? false : { opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            We come to you
          </p>
          <h2 className="mt-2 font-display text-4xl tracking-wide text-cream md:text-5xl">
            Your driveway is our shop
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            No lines, no lobbies, no dropping your car off for the day. {site.owner} rolls up
            with water, power and professional gear, then leaves your ride looking better than
            the day you bought it. Cars, trucks, boats and RVs across the Grand Strand.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {site.serviceArea.map((town) => (
              <li
                key={town}
                className="rounded-full border border-edge bg-surface px-4 py-1.5 text-sm text-cream/90"
              >
                {town}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">{site.hours}</p>
        </motion.div>
      </div>
    </section>
  );
}
