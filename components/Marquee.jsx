import site from '@/config/site';

export default function Marquee() {
  const row = [...site.marquee, ...site.marquee];
  return (
    <section id="work" className="overflow-hidden py-14 md:py-20" aria-label="Recent work">
      <div className="mx-auto mb-8 max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Recent work</p>
        <h2 className="mt-2 font-display text-4xl tracking-wide text-cream md:text-5xl">
          Fresh off the towel
        </h2>
      </div>
      <div className="marquee-mask">
        <div className="animate-marquee flex w-max gap-4">
          {row.map((src, i) => (
            <img
              key={i}
              src={src}
              alt=""
              aria-hidden={i >= site.marquee.length}
              loading="lazy"
              height={256}
              className="h-48 w-auto rounded-xl border border-edge sm:h-56 md:h-64"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
