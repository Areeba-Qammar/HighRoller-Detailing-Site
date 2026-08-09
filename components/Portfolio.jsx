import site from '@/config/site';

export default function Portfolio() {
  return (
    <section className="border-y border-edge bg-surface py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Portfolio</p>
        <h2 className="mt-2 font-display text-4xl tracking-wide text-cream md:text-5xl">
          Everything we roll up to
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {site.portfolio.map((item) => (
            <div
              key={item.src}
              className="group relative aspect-square overflow-hidden rounded-xl border border-edge"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                width={600}
                height={600}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
              />
              <div className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-night/85 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <p className="text-xs font-medium text-cream">{item.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
