'use client';

import { useEffect, useState } from 'react';
import site from '@/config/site';

const links = [
  { href: '#work', label: 'Our Work' },
  { href: '#services', label: 'Services' },
  { href: '#area', label: 'Service Area' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#book', label: 'Book Now' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[80] transition-colors duration-300 ${
        scrolled || open ? 'bg-night/90 backdrop-blur border-b border-edge' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="font-display text-2xl tracking-[0.18em] text-cream">
          HIGH<span className="text-gold">ROLLER</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-muted transition-colors hover:text-gold"
            >
              {l.label}
            </a>
          ))}
          <a
            href={`tel:${site.phone}`}
            className="rounded-full bg-gold px-5 py-2 text-sm font-semibold text-night transition-transform hover:scale-[1.03]"
          >
            {site.phoneDisplay}
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] md:hidden"
        >
          <span
            className={`h-[2px] w-6 bg-cream transition-transform ${
              open ? 'translate-y-[7px] rotate-45' : ''
            }`}
          />
          <span className={`h-[2px] w-6 bg-cream transition-opacity ${open ? 'opacity-0' : ''}`} />
          <span
            className={`h-[2px] w-6 bg-cream transition-transform ${
              open ? '-translate-y-[7px] -rotate-45' : ''
            }`}
          />
        </button>
      </nav>

      {open && (
        <div className="border-t border-edge bg-night/95 backdrop-blur md:hidden">
          <div className="flex flex-col px-6 py-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-edge/60 py-4 text-lg font-medium text-cream transition-colors hover:text-gold"
              >
                {l.label}
              </a>
            ))}
            <a
              href={`tel:${site.phone}`}
              className="mt-4 rounded-full bg-gold px-5 py-3 text-center font-semibold text-night"
            >
              Call {site.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
