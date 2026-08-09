'use client';

import { motion, useReducedMotion } from 'framer-motion';
import site from '@/config/site';

const particles = [
  { left: '8%', bottom: '12%', delay: '0s' },
  { left: '22%', bottom: '30%', delay: '1.4s' },
  { left: '38%', bottom: '8%', delay: '2.8s' },
  { left: '55%', bottom: '20%', delay: '0.9s' },
  { left: '72%', bottom: '10%', delay: '2.1s' },
  { left: '88%', bottom: '26%', delay: '3.5s' },
];

export default function Hero() {
  const reduced = useReducedMotion();
  const fade = (delay) => ({
    initial: reduced ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: 'easeOut' },
  });

  return (
    <section id="top" className="hero-glow relative overflow-hidden pb-20 pt-28 md:pb-28 md:pt-36">
      {!reduced &&
        particles.map((p, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="hero-particle"
            style={{ left: p.left, bottom: p.bottom, animationDelay: p.delay }}
          />
        ))}

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 md:grid-cols-2 md:gap-10">
        <div>
          <motion.p
            {...fade(0.1)}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-edge bg-surface px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold"
          >
            {site.baseCity} and the Grand Strand
          </motion.p>
          <motion.h1
            {...fade(0.2)}
            className="font-display text-6xl leading-[0.95] tracking-wide text-cream sm:text-7xl lg:text-8xl"
          >
            Showroom shine,
            <br />
            <span className="text-gold">delivered to your driveway.</span>
          </motion.h1>
          <motion.p {...fade(0.35)} className="mt-6 max-w-md text-lg text-muted">
            Premium mobile detailing for cars, trucks, boats and RVs. {site.owner} brings the
            water, the power and the polish. You bring nothing.
          </motion.p>
          <motion.div {...fade(0.5)} className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#book"
              className="rounded-full bg-gold px-8 py-4 text-base font-bold text-night transition-transform hover:scale-[1.03]"
            >
              Book a detail
            </a>
            <a
              href="#services"
              className="rounded-full border border-edge px-8 py-4 text-base font-semibold text-cream transition-colors hover:border-gold hover:text-gold"
            >
              See packages
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: 'easeOut' }}
          className="relative"
        >
          <div className={`relative ${reduced ? '' : 'animate-floaty-slow'}`}>
            <div className="frame-glow relative overflow-hidden rounded-2xl border border-gold/40">
              <img
                src={site.heroImage}
                alt="Lifted black truck on chrome wheels, freshly detailed by Highroller Mobile Detailing"
                width={1191}
                height={853}
                fetchPriority="high"
                className="block h-auto w-full"
              />
              <div className="light-sweep" aria-hidden="true" />
            </div>

            <div className="absolute -left-3 -top-4 rounded-xl border border-edge bg-surface/95 px-4 py-2.5 shadow-xl backdrop-blur sm:-left-6">
              <p className="text-sm font-bold text-cream">
                <span className="text-gold">5.0</span> &#9733;&#9733;&#9733;&#9733;&#9733;
              </p>
              <p className="text-xs text-muted">{site.rating.count} Google reviews</p>
            </div>

            <div
              className={`absolute -bottom-4 -right-2 rounded-xl border border-edge bg-surface/95 px-4 py-2.5 shadow-xl backdrop-blur sm:-right-5 ${
                reduced ? '' : 'animate-floaty'
              }`}
            >
              <p className="text-sm font-bold text-gold">We come to you</p>
              <p className="text-xs text-muted">Home, work or marina</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
