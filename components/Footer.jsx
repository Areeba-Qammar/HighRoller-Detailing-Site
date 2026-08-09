import site from '@/config/site';

export default function Footer() {
  return (
    <footer className="border-t border-edge bg-night pb-24 pt-10 md:pb-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 text-center sm:px-6">
        <p className="font-display text-2xl tracking-[0.18em] text-cream">
          HIGH<span className="text-gold">ROLLER</span>
        </p>
        <p className="max-w-md text-sm text-muted">
          {site.trade} serving {site.serviceArea.join(', ')}.
        </p>
        <a href={`tel:${site.phone}`} className="text-sm font-semibold text-gold">
          {site.phoneDisplay}
        </a>
        <p className="text-xs text-muted">
          &copy; {new Date().getFullYear()} {site.name}. Demo website, no data is collected.
        </p>
      </div>
    </footer>
  );
}
