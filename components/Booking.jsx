'use client';

import { useState } from 'react';
import site from '@/config/site';

const vehicles = ['Sedan', 'SUV', 'Truck', 'Boat', 'RV', 'Motorcycle'];

export default function Booking() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    pkg: site.packages[2].name,
    addons: [],
    vehicle: 'SUV',
    date: '',
    name: '',
    town: site.serviceArea[0],
    notes: '',
  });

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const toggleAddon = (name) =>
    setForm((f) => ({
      ...f,
      addons: f.addons.includes(name)
        ? f.addons.filter((a) => a !== name)
        : [...f.addons, name],
    }));

  const message = [
    `Hi ${site.owner}, I'd like to book a ${form.pkg}`,
    form.addons.length ? `with ${form.addons.join(', ')}` : '',
    `for my ${form.vehicle} in ${form.town}.`,
    form.date ? `Preferred date: ${form.date}.` : '',
    form.name ? `My name is ${form.name}.` : '',
    form.notes ? `Notes: ${form.notes}` : '',
  ]
    .filter(Boolean)
    .join(' ');

  const smsHref = `sms:${site.phone}?&body=${encodeURIComponent(message)}`;
  const telHref = `tel:${site.phone}`;

  const steps = ['Service', 'Vehicle', 'Send it'];

  return (
    <section id="book" className="border-y border-edge bg-surface py-14 md:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.3em] text-gold">
          Book a detail
        </p>
        <h2 className="mt-2 text-center font-display text-4xl tracking-wide text-cream md:text-5xl">
          Three quick steps
        </h2>
        <p className="mt-3 text-center text-sm text-muted">
          Demo form. Nothing is stored, it just opens a pre-filled text to {site.phoneDisplay}.
        </p>

        <div className="mt-8 flex items-center justify-center gap-2">
          {steps.map((label, i) => (
            <button
              key={label}
              type="button"
              onClick={() => i < step && setStep(i)}
              className={`flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                i === step
                  ? 'bg-gold text-night'
                  : i < step
                    ? 'border border-gold text-gold'
                    : 'border border-edge text-muted'
              }`}
            >
              <span>{i + 1}</span> {label}
            </button>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-edge bg-night p-6 md:p-8">
          {step === 0 && (
            <div>
              <p className="mb-4 text-sm font-semibold text-cream">Pick a package</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {site.packages.map((p) => (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => set('pkg', p.name)}
                    className={`rounded-xl border p-4 text-left transition-colors ${
                      form.pkg === p.name
                        ? 'border-gold bg-gold/10'
                        : 'border-edge hover:border-gold/50'
                    }`}
                  >
                    <span className="flex items-baseline justify-between">
                      <span className="font-semibold text-cream">{p.name}</span>
                      <span className="font-display text-lg text-gold">${p.price}+</span>
                    </span>
                  </button>
                ))}
              </div>
              <p className="mb-3 mt-6 text-sm font-semibold text-cream">Add-ons, optional</p>
              <div className="flex flex-wrap gap-2">
                {site.addons.map((a) => (
                  <button
                    key={a.name}
                    type="button"
                    onClick={() => toggleAddon(a.name)}
                    className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                      form.addons.includes(a.name)
                        ? 'border-gold bg-gold/10 text-gold'
                        : 'border-edge text-cream/80 hover:border-gold/50'
                    }`}
                  >
                    {a.name} ${a.price}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="mt-8 w-full rounded-full bg-gold py-3.5 font-bold text-night transition-transform hover:scale-[1.01]"
              >
                Next: your vehicle
              </button>
            </div>
          )}

          {step === 1 && (
            <div>
              <p className="mb-4 text-sm font-semibold text-cream">What are we detailing?</p>
              <div className="grid grid-cols-3 gap-2">
                {vehicles.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => set('vehicle', v)}
                    className={`rounded-xl border py-3 text-sm font-medium transition-colors ${
                      form.vehicle === v
                        ? 'border-gold bg-gold/10 text-gold'
                        : 'border-edge text-cream/80 hover:border-gold/50'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold text-cream">
                    Preferred date
                  </span>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => set('date', e.target.value)}
                    className="w-full rounded-xl border border-edge bg-surface px-4 py-3 text-cream outline-none focus:border-gold"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold text-cream">Your town</span>
                  <select
                    value={form.town}
                    onChange={(e) => set('town', e.target.value)}
                    className="w-full rounded-xl border border-edge bg-surface px-4 py-3 text-cream outline-none focus:border-gold"
                  >
                    {site.serviceArea.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(0)}
                  className="rounded-full border border-edge px-6 py-3.5 text-sm font-semibold text-cream"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="flex-1 rounded-full bg-gold py-3.5 font-bold text-night transition-transform hover:scale-[1.01]"
                >
                  Next: send it
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold text-cream">Your name</span>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => set('name', e.target.value)}
                    placeholder="First name is fine"
                    className="w-full rounded-xl border border-edge bg-surface px-4 py-3 text-cream outline-none placeholder:text-muted/60 focus:border-gold"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold text-cream">
                    Notes, optional
                  </span>
                  <input
                    type="text"
                    value={form.notes}
                    onChange={(e) => set('notes', e.target.value)}
                    placeholder="Pet hair, boat at marina, etc"
                    className="w-full rounded-xl border border-edge bg-surface px-4 py-3 text-cream outline-none placeholder:text-muted/60 focus:border-gold"
                  />
                </label>
              </div>

              <div className="mt-6 rounded-xl border border-edge bg-surface p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                  Your message
                </p>
                <p className="mt-2 text-sm leading-relaxed text-cream/90">{message}</p>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="rounded-full border border-edge px-6 py-3.5 text-sm font-semibold text-cream"
                >
                  Back
                </button>
                <a
                  href={smsHref}
                  className="flex-1 rounded-full bg-gold py-3.5 text-center font-bold text-night transition-transform hover:scale-[1.01]"
                >
                  Text this to {site.owner}
                </a>
                <a
                  href={telHref}
                  className="rounded-full border border-gold px-6 py-3.5 text-center text-sm font-semibold text-gold"
                >
                  Or call
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
