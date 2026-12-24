"use client";

import { useEffect, useRef } from "react";

export type GlobeLabel = { title: string; sub: string; lat: number; lon: number };

const TILT = 0.38;

export default function Globe({ labels, className = "" }: { labels: GlobeLabel[]; className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Points spread evenly over a sphere; "land" clusters come from a smooth pseudo-noise.
    const N = 1800;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const pts: { lat: number; lon: number; land: boolean }[] = [];
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = golden * i;
      const lat = Math.asin(y);
      const lon = Math.atan2(Math.sin(th) * r, Math.cos(th) * r);
      const n =
        Math.sin(lat * 3.1 + 1.3) * Math.cos(lon * 2.3 + 0.6) +
        Math.sin(lon * 4.7 - lat * 2.1) * 0.55 +
        Math.cos(lat * 6.3 + lon * 1.7) * 0.3;
      pts.push({ lat, lon, land: n > 0.35 });
    }

    let size = 0;
    let dpr = 1;
    let rot = 0;
    let raf = 0;

    const resize = () => {
      size = wrap.clientWidth;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      canvas.style.width = `${size}px`;
      canvas.style.height = `${size}px`;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const project = (lat: number, lon: number, a: number) => {
      const x = Math.cos(lat) * Math.cos(lon);
      const y = Math.sin(lat);
      const z = Math.cos(lat) * Math.sin(lon);
      const x1 = x * Math.cos(a) + z * Math.sin(a);
      const z1 = -x * Math.sin(a) + z * Math.cos(a);
      const y2 = y * Math.cos(TILT) - z1 * Math.sin(TILT);
      const z2 = y * Math.sin(TILT) + z1 * Math.cos(TILT);
      return { x: x1, y: y2, z: z2 };
    };

    const draw = () => {
      const R = size * 0.46;
      const c = size / 2;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      // sphere body
      const g = ctx.createRadialGradient(c - R * 0.35, c - R * 0.4, R * 0.1, c, c, R);
      g.addColorStop(0, "rgba(255,255,255,1)");
      g.addColorStop(0.7, "rgba(239,246,255,0.95)");
      g.addColorStop(1, "rgba(191,219,254,0.85)");
      ctx.beginPath();
      ctx.arc(c, c, R, 0, Math.PI * 2);
      ctx.fillStyle = g;
      ctx.shadowColor = "rgba(37,99,235,0.25)";
      ctx.shadowBlur = R * 0.1;
      ctx.fill();
      ctx.shadowBlur = 0;

      for (const p of pts) {
        const q = project(p.lat, p.lon, rot);
        if (q.z < 0) continue;
        const px = c + q.x * R;
        const py = c - q.y * R;
        if (p.land) {
          ctx.fillStyle = `rgba(13,46,96,${0.35 + q.z * 0.6})`;
          ctx.fillRect(px - 1.3, py - 1.3, 2.6, 2.6);
        } else {
          ctx.fillStyle = `rgba(100,116,139,${0.22 + q.z * 0.35})`;
          ctx.fillRect(px - 0.75, py - 0.75, 1.5, 1.5);
        }
      }

      labels.forEach((l, i) => {
        const el = labelRefs.current[i];
        if (!el) return;
        const q = project((l.lat * Math.PI) / 180, (l.lon * Math.PI) / 180, rot);
        const visible = q.z > 0.2;
        el.style.transform = `translate(${c + q.x * R}px, ${c - q.y * R}px)`;
        el.style.opacity = visible ? "1" : "0";
      });
    };

    const loop = () => {
      if (!reduce) rot += 0.0035;
      draw();
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [labels]);

  return (
    <div ref={wrapRef} className={`relative aspect-square ${className}`}>
      <canvas ref={canvasRef} className="absolute inset-0" />
      {labels.map((l, i) => (
        <div
          key={l.title}
          ref={(el) => {
            labelRefs.current[i] = el;
          }}
          className="pointer-events-none absolute left-0 top-0 opacity-0 transition-opacity duration-300"
        >
          <div className="-translate-x-1/2 -translate-y-[calc(100%+6px)]">
            <div className="whitespace-nowrap rounded-lg bg-brand-950 px-2.5 py-1.5 leading-tight shadow-popover">
              <div className="text-[11px] font-semibold text-white">{l.title}</div>
              <div className="font-mono text-[10px] text-brand-300">{l.sub}</div>
            </div>
            <span className="mx-auto mt-1 block h-2 w-2 rounded-full bg-brand-600 ring-2 ring-white" />
          </div>
        </div>
      ))}
    </div>
  );
}
