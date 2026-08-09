'use client';

import { useEffect, useRef, useState } from 'react';
import site from '@/config/site';

const BRUSH = 46;
const SUCCESS_AT = 0.9;

export default function RubToClean() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const clothRef = useRef(null);
  const sparkleRef = useRef(null);
  const state = useRef({
    ctx: null,
    w: 0,
    h: 0,
    strokes: 0,
    done: false,
    reduced: false,
    checkPending: false,
  });
  const [cleaned, setCleaned] = useState(false);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const s = state.current;
    s.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const img = new Image();
    img.src = site.rubToClean.before;

    const setup = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      s.ctx = ctx;
      s.w = rect.width;
      s.h = rect.height;
      if (img.complete) draw();
    };

    const draw = () => {
      if (!s.ctx || s.done) return;
      const scale = Math.max(s.w / img.width, s.h / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      s.ctx.globalCompositeOperation = 'source-over';
      s.ctx.drawImage(img, (s.w - dw) / 2, (s.h - dh) / 2, dw, dh);
      s.ctx.globalCompositeOperation = 'destination-out';
    };

    img.onload = () => {
      setup();
      draw();
    };
    if (img.complete) {
      setup();
      draw();
    }

    let resizeT = 0;
    const onResize = () => {
      clearTimeout(resizeT);
      resizeT = setTimeout(() => {
        if (!s.done) {
          setup();
          draw();
        }
      }, 200);
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      clearTimeout(resizeT);
    };
  }, []);

  const checkProgress = () => {
    const s = state.current;
    if (s.done || s.checkPending || !s.ctx) return;
    s.checkPending = true;
    requestAnimationFrame(() => {
      s.checkPending = false;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const sampleW = 60;
      const sampleH = 40;
      const off = document.createElement('canvas');
      off.width = sampleW;
      off.height = sampleH;
      const octx = off.getContext('2d', { willReadFrequently: true });
      octx.drawImage(canvas, 0, 0, sampleW, sampleH);
      const data = octx.getImageData(0, 0, sampleW, sampleH).data;
      let clear = 0;
      for (let i = 3; i < data.length; i += 4) {
        if (data[i] < 40) clear++;
      }
      const ratio = clear / (sampleW * sampleH);
      setPct(Math.round(ratio * 100));
      if (ratio >= SUCCESS_AT) {
        s.done = true;
        const ctx = s.ctx;
        ctx.clearRect(0, 0, s.w, s.h);
        setCleaned(true);
      }
    });
  };

  const spawnSparkle = (x, y) => {
    const s = state.current;
    if (s.reduced || !sparkleRef.current) return;
    if (Math.random() > 0.35) return;
    const el = document.createElement('span');
    const size = 4 + Math.random() * 6;
    el.textContent = '✦';
    el.style.cssText = `position:absolute;left:${x}px;top:${y}px;color:#E8CE8A;font-size:${size + 8}px;pointer-events:none;transform:translate(-50%,-50%);transition:opacity 0.6s ease,transform 0.6s ease;opacity:1;z-index:5;`;
    sparkleRef.current.appendChild(el);
    requestAnimationFrame(() => {
      el.style.opacity = '0';
      el.style.transform = `translate(${(Math.random() - 0.5) * 60}px,${-30 - Math.random() * 40}px) scale(0.4)`;
    });
    setTimeout(() => el.remove(), 650);
  };

  const rubAt = (clientX, clientY) => {
    const s = state.current;
    const canvas = canvasRef.current;
    if (!s.ctx || !canvas || s.done) return;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    s.ctx.beginPath();
    s.ctx.arc(x, y, BRUSH, 0, Math.PI * 2);
    s.ctx.fill();

    if (clothRef.current) {
      clothRef.current.style.transform = `translate(${x - 28}px, ${y - 28}px) rotate(${
        Math.sin(x * 0.05) * 14
      }deg)`;
      clothRef.current.style.opacity = '1';
    }
    spawnSparkle(x, y);
    s.strokes++;
    if (s.strokes % 10 === 0) checkProgress();
  };

  const onPointerMove = (e) => {
    if (e.buttons > 0 || e.pointerType === 'touch') rubAt(e.clientX, e.clientY);
    else if (clothRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      clothRef.current.style.transform = `translate(${e.clientX - rect.left - 28}px, ${
        e.clientY - rect.top - 28
      }px)`;
      clothRef.current.style.opacity = '0.85';
    }
  };

  return (
    <section className="py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
          Try it yourself
        </p>
        <h2 className="mt-2 font-display text-4xl tracking-wide text-cream md:text-5xl">
          Rub the dirt away
        </h2>
        <p className="mt-3 max-w-lg text-sm text-muted">
          Press and drag across the truck to wipe it clean. This is what we do all day.
        </p>

        <div className="relative mx-auto mt-8 max-w-3xl">
          <div
            ref={wrapRef}
            className="relative aspect-[4/3] cursor-crosshair touch-none select-none overflow-hidden rounded-2xl border border-edge sm:aspect-[3/2]"
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              rubAt(e.clientX, e.clientY);
            }}
            onPointerMove={onPointerMove}
            onPointerLeave={() => {
              if (clothRef.current) clothRef.current.style.opacity = '0';
            }}
          >
            <img
              src={site.rubToClean.after}
              alt="Clean white GMC truck after a Highroller detail"
              loading="lazy"
              width={916}
              height={682}
              className="absolute inset-0 h-full w-full object-cover"
              draggable={false}
            />
            <canvas ref={canvasRef} className="absolute inset-0" aria-hidden="true" />
            <div ref={sparkleRef} className="pointer-events-none absolute inset-0" aria-hidden="true" />
            <img
              ref={clothRef}
              src="/images/wipe.webp"
              alt=""
              aria-hidden="true"
              width={56}
              height={56}
              className="pointer-events-none absolute left-0 top-0 h-14 w-14 opacity-0"
              style={{ transition: 'opacity 0.2s ease' }}
              draggable={false}
            />

            {!cleaned && (
              <span className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 rounded-full bg-night/80 px-4 py-1.5 text-xs font-semibold text-cream backdrop-blur">
                {pct > 0 ? `${pct}% clean, keep going` : 'Press and drag to clean'}
              </span>
            )}

            {cleaned && (
              <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center">
                <span className="rounded-full bg-gold px-6 py-3 text-sm font-bold text-night shadow-xl">
                  &#10003; Spotless! That is the Highroller standard
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
