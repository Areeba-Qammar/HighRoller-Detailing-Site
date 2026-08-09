import site from '@/config/site';

export default function StickyCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-[70] border-t border-edge bg-night/95 backdrop-blur md:hidden">
      <div className="grid grid-cols-3 gap-2 p-3">
        <a
          href={`tel:${site.phone}`}
          className="rounded-full border border-edge py-3 text-center text-sm font-semibold text-cream"
        >
          Call
        </a>
        <a
          href={`sms:${site.phone}`}
          className="rounded-full border border-edge py-3 text-center text-sm font-semibold text-cream"
        >
          Text
        </a>
        <a
          href="#book"
          className="rounded-full bg-gold py-3 text-center text-sm font-bold text-night"
        >
          Book now
        </a>
      </div>
    </div>
  );
}
