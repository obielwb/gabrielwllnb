'use client';

import { useEffect, useRef } from 'react';

const prefersReducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* How much ink each dot gets, from 0 to 1: light rising from the bottom edge, strongest in the middle, with a slow wave. */
function amount(nx: number, ny: number, t: number) {
  const lift = Math.max(0, (ny - 0.45) / 0.55) ** 1.4;
  const centre = 1 - Math.min(1, Math.abs(nx - 0.5) * 1.25);
  return lift * (0.45 + 0.75 * centre) + Math.sin(nx * 16 + ny * 10 - t * 1.4) * 0.12 * lift;
}

/**
 * Halftone dots drawn on a canvas. Dot size follows `amount`, drifts with a slow wave,
 * and swells around the pointer. `palette` runs from the faintest dot to the strongest.
 */
export function Halftone({ paused, palette, step = 12 }: { paused: boolean; palette: string[]; step?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const still = paused || prefersReducedMotion();
    let w = 0, h = 0, frame = 0, last = 0, t = 0, glow = 0;
    const pointer = { x: -9999, y: -9999, on: 0 };

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width; h = rect.height;
      canvas!.width = Math.round(w * dpr); canvas!.height = Math.round(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now(), true);
    }

    function draw(now: number, force = false) {
      if (!still && !force) frame = requestAnimationFrame((n) => draw(n));
      if (!force && now - last < 33) return;
      if (!still && last) t += Math.min(now - last, 100) / 1000;
      last = now;
      glow += (pointer.on - glow) * (still ? 1 : 0.12);
      if (!w || !h) return;
      ctx!.clearRect(0, 0, w, h);
      const paths = palette.map(() => new Path2D());
      const cols = Math.ceil(w / step) + 1, rows = Math.ceil(h / step) + 1;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * step + step / 2, y = r * step + step / 2;
          const near = Math.max(0, 1 - Math.hypot(x - pointer.x, y - pointer.y) / 110);
          const v = Math.min(1, amount(x / w, y / h, t) + glow * near * 0.7);
          if (!(v >= 0.05)) continue;
          const radius = v * step * 0.55;
          const bucket = Math.min(palette.length - 1, Math.floor(v * palette.length));
          paths[bucket].moveTo(x + radius, y);
          paths[bucket].arc(x, y, radius, 0, Math.PI * 2);
        }
      }
      paths.forEach((p, i) => { ctx!.fillStyle = palette[i]; ctx!.fill(p); });
    }

    function onMove(event: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      const x = event.clientX - rect.left, y = event.clientY - rect.top;
      const inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;
      pointer.x = x; pointer.y = y; pointer.on = inside ? 1 : 0;
      if (still) draw(performance.now(), true);
    }

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    window.addEventListener('pointermove', onMove);
    if (!still) frame = requestAnimationFrame((n) => draw(n));
    return () => { cancelAnimationFrame(frame); observer.disconnect(); window.removeEventListener('pointermove', onMove); };
  }, [paused, palette, step]);

  return <canvas ref={ref} className="halftone" />;
}

export function Grain() {
  return <div className="grain" aria-hidden="true" />;
}
