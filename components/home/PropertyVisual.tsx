"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Building2, MapPin, QrCode, Share2, Check, FileText, Clapperboard, ImageIcon, Globe2 } from "lucide-react";

const STAGE_W = 720;
const STAGE_H = 560;

function FloatCard({
  className,
  delay = 0,
  icon,
  title,
  sub,
}: {
  className: string;
  delay?: number;
  icon: ReactNode;
  title: string;
  sub: string;
}) {
  return (
    <motion.div
      className={`absolute z-20 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_18px_40px_-12px_rgba(9,30,63,0.28)] ${className}`}
      animate={{ y: [0, -7, 0] }}
      transition={{ duration: 5 + delay, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-900 text-white">{icon}</span>
      <div className="leading-tight">
        <div className="text-[15px] font-bold text-brand-900">{title}</div>
        <div className="text-xs text-slate-500">{sub}</div>
      </div>
    </motion.div>
  );
}

const N = 17;
function qrCells() {
  const cells: [number, number][] = [];
  const inFinder = (x: number, y: number) =>
    (x < 7 && y < 7) || (x >= N - 7 && y < 7) || (x < 7 && y >= N - 7);
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      if (inFinder(x, y)) continue;
      const h = (x * 73856093) ^ (y * 19349663) ^ ((x * y) * 83492791);
      if ((h >>> 3) % 5 < 2) cells.push([x, y]);
    }
  return cells;
}
const CELLS = qrCells();

function Finder({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="7" height="7" fill="#0b1f45" />
      <rect x="1" y="1" width="5" height="5" fill="#fff" />
      <rect x="2" y="2" width="3" height="3" fill="#0b1f45" />
    </g>
  );
}

function Panel() {
  const kit = [
    { icon: ImageIcon, t: "Poster" },
    { icon: Clapperboard, t: "Reel" },
    { icon: FileText, t: "Brochure" },
    { icon: Globe2, t: "Landing page" },
  ];
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-[28px] bg-white">
      <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50/80 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        <span className="ml-3 rounded-md bg-white px-2 py-0.5 text-[9px] font-medium text-slate-400 ring-1 ring-slate-100">
          skyline-residency.advobit.com
        </span>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-5 gap-3 bg-gradient-to-br from-white to-brand-50/60 p-3.5">
        {/* listing */}
        <div className="col-span-3 flex flex-col gap-2.5">
          <div className="relative min-h-0 flex-1 overflow-hidden rounded-xl shadow-card">
            <Image src="/images/hero-building.jpg" alt="" fill sizes="340px" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-900/85 via-transparent to-transparent" />
            <span className="absolute left-2 top-2 rounded-full bg-emerald-500 px-2 py-0.5 text-[8px] font-bold text-white">
              Ready to move
            </span>
            <div className="absolute inset-x-3 bottom-2.5 text-white">
              <div className="text-[15px] font-extrabold leading-tight">Skyline Residency</div>
              <div className="mt-0.5 flex items-center gap-1 text-[9px] text-white/85">
                <MapPin size={9} /> Baner, Pune · 3 & 4 BHK
              </div>
              <div className="mt-1 text-[11px] font-bold">₹85L onwards</div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { l: "Towers", v: "3" },
              { l: "Units", v: "120" },
              { l: "Available", v: "42" },
            ].map((s) => (
              <div key={s.l} className="rounded-lg border border-slate-100 bg-white px-2 py-1.5 text-center shadow-card">
                <div className="text-[13px] font-extrabold text-brand-900">{s.v}</div>
                <div className="text-[8px] text-slate-500">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* qr + kit */}
        <div className="col-span-2 flex flex-col gap-2.5">
          <div className="flex flex-col items-center rounded-xl border border-slate-100 bg-white p-2.5 shadow-card">
            <div className="relative">
              <svg viewBox={`0 0 ${N} ${N}`} width="104" height="104" shapeRendering="crispEdges">
                <rect width={N} height={N} fill="#fff" />
                {CELLS.map(([x, y]) => (
                  <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#0b1f45" />
                ))}
                <Finder x={0} y={0} />
                <Finder x={N - 7} y={0} />
                <Finder x={0} y={N - 7} />
              </svg>
              <motion.span
                className="pointer-events-none absolute inset-x-0 h-0.5 bg-brand-500 shadow-[0_0_10px_2px_rgba(74,126,203,0.8)]"
                animate={{ top: ["4%", "96%", "4%"] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
            <div className="mt-1.5 text-[9px] font-bold text-brand-900">Scan to view listing</div>
          </div>

          <div className="flex-1 rounded-xl border border-slate-100 bg-white p-2.5 shadow-card">
            <div className="flex items-center gap-1 text-[9px] font-bold text-brand-900">
              <Share2 size={10} className="text-brand-600" /> Marketing kit
            </div>
            <div className="mt-1.5 space-y-1">
              {kit.map((k, i) => (
                <motion.div
                  key={k.t}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.35 }}
                  className="flex items-center gap-1.5 rounded-md bg-slate-50 px-1.5 py-1 text-[9px] font-semibold text-slate-700"
                >
                  <k.icon size={10} className="text-brand-600" /> {k.t}
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.8 + i * 0.35, type: "spring", stiffness: 400 }}
                    className="ml-auto flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-500 text-white"
                  >
                    <Check size={8} />
                  </motion.span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PropertyVisual() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => {
      setScale(Math.min(1, el.clientWidth / STAGE_W));
      setReady(true);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={wrapRef}
      className={`relative w-full transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}
      style={{ height: STAGE_H * scale }}
    >
      <div className="absolute left-0 top-0 origin-top-left" style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${scale})` }}>
        <div className="absolute left-[100px] top-[50px] h-[520px] w-[520px] rounded-full bg-gradient-to-br from-brand-200/70 to-brand-100/30" />
        <div
          className="absolute left-[80px] top-[120px] h-[400px] w-[560px]"
          style={{ transform: "perspective(1800px) rotateY(-18deg) rotateX(6deg) rotateZ(-3deg)" }}
        >
          <div className="h-full w-full rounded-[28px] bg-white shadow-[14px_16px_0_0_#4a7ecb,0_40px_70px_-20px_rgba(9,30,63,0.45)]">
            <Panel />
          </div>
        </div>

        <FloatCard className="left-[10px] top-[70px]" delay={0.2} icon={<Building2 size={20} />} title="Live inventory" sub="120 units · 42 available" />
        <FloatCard className="right-[0px] top-[30px]" delay={0.7} icon={<Globe2 size={20} />} title="Landing page" sub="Auto-generated per project" />
        <FloatCard className="right-[-20px] top-[300px]" delay={1.1} icon={<QrCode size={20} />} title="Print-ready QR" sub="Hoardings & brochures" />
        <FloatCard className="bottom-[20px] left-[0px]" delay={0.5} icon={<Share2 size={20} />} title="Marketing kit" sub="Share in one click" />
      </div>
    </div>
  );
}
