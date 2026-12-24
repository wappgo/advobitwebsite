"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Target, Wallet, Sparkles, TrendingDown, Wand2, Facebook, Instagram, Megaphone } from "lucide-react";
import Counter from "@/components/ui/Counter";

const STAGE_W = 720;
const STAGE_H = 560;

const TIPS = [
  { t: "Shift ₹5,000 to Instagram Reels", s: "Est. +18% leads" },
  { t: "Narrow audience to Pune · 25–45", s: "Est. −12% cost per lead" },
  { t: "Pause 2 low-CTR creatives", s: "Saves ₹3,200 this week" },
];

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

function AdsPanel() {
  const [tip, setTip] = useState(0);
  const [applied, setApplied] = useState(false);
  useEffect(() => {
    const id = setInterval(() => {
      setTip((t) => (t + 1) % TIPS.length);
      setApplied(false);
    }, 3200);
    const ap = setInterval(() => setApplied(true), 3200);
    return () => {
      clearInterval(id);
      clearInterval(ap);
    };
  }, []);

  const bars = [34, 52, 44, 68, 58, 82, 64];
  const leads = [60, 48, 54, 34, 40, 18, 26]; // y positions (smaller = higher)
  const pts = leads.map((y, i) => `${i ? "L" : "M"}${(i / 6) * 280 + 10} ${y}`).join(" ");
  const kpis = [
    { label: "Ad Spend", node: <Counter value={45000} prefix="₹" />, d: "+8%" },
    { label: "Leads", node: <Counter value={312} />, d: "+32%" },
    { label: "Cost / Lead", node: <Counter value={144} prefix="₹" />, d: "-24%" },
  ];

  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-[28px] bg-white">
      <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50/80 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        <span className="ml-3 text-[10px] font-medium text-slate-400">ads.advobit.com · Ad Manager</span>
      </div>

      <div className="flex min-h-0 flex-1 flex-col bg-gradient-to-br from-white to-brand-50/60 p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[14px] font-bold leading-tight text-brand-900">Skyline Residency · Lead Gen</div>
            <div className="flex items-center gap-1.5 text-[9px] text-slate-500">
              <motion.span
                className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                animate={{ opacity: [1, 0.2, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
              />
              Running · Last 7 days
            </div>
          </div>
          <div className="flex gap-1.5 text-[9px] font-bold">
            <span className="flex items-center gap-1 rounded-full bg-[#1877f2] px-2.5 py-1 text-white">
              <Facebook size={9} /> Meta
            </span>
            <span className="flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-slate-500">
              <Megaphone size={9} /> Google
            </span>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2.5">
          {kpis.map((k) => (
            <div key={k.label} className="rounded-xl border border-slate-100 bg-white p-2.5 shadow-card">
              <div className="text-[9px] font-medium text-slate-500">{k.label}</div>
              <div className="mt-0.5 text-[17px] font-extrabold leading-tight text-brand-900">{k.node}</div>
              <div className={`text-[9px] font-bold ${k.d.startsWith("-") ? "text-emerald-600" : "text-brand-600"}`}>{k.d}</div>
            </div>
          ))}
        </div>

        <div className="relative mt-3 min-h-0 flex-1 rounded-xl border border-slate-100 bg-white p-2.5 shadow-card">
          <div className="flex items-center justify-between text-[9px] font-semibold text-slate-500">
            <span className="text-brand-900">Spend vs Leads</span>
            <span className="flex items-center gap-2">
              <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-sm bg-brand-300" />Spend</span>
              <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-brand-700" />Leads</span>
            </span>
          </div>
          <div className="absolute inset-x-2.5 bottom-2 top-7 flex items-end gap-2">
            {bars.map((h, i) => (
              <motion.div
                key={i}
                className="flex-1 rounded-t-md bg-gradient-to-t from-brand-200 to-brand-100"
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.7, ease: "easeOut" }}
              />
            ))}
          </div>
          <motion.svg
            className="pointer-events-none absolute inset-x-2.5 bottom-2 top-7 h-[calc(100%-2.25rem)] w-[calc(100%-1.25rem)]"
            viewBox="0 0 300 100"
            preserveAspectRatio="none"
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            animate={{ clipPath: "inset(0 0% 0 0)" }}
            transition={{ delay: 0.8, duration: 1.4, ease: "easeInOut" }}
          >
            <path
              d={pts}
              fill="none"
              stroke="#1451A4"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </motion.svg>
        </div>

        <div className="mt-3 flex items-center gap-2.5 rounded-xl bg-brand-900 px-3 py-2.5 text-white">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/15">
            <Sparkles size={14} />
          </span>
          <div className="min-w-0 flex-1 leading-tight">
            <div className="text-[8px] font-bold uppercase tracking-wider text-white/60">AI recommendation</div>
            <div className="relative h-8 overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={tip}
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -12, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="absolute inset-0"
                >
                  <div className="truncate text-[11px] font-bold">{TIPS[tip].t}</div>
                  <div className="text-[9px] text-emerald-300">{TIPS[tip].s}</div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <span
            className={`shrink-0 rounded-md px-2.5 py-1 text-[9px] font-bold transition-colors ${
              applied ? "bg-emerald-500 text-white" : "bg-white text-brand-900"
            }`}
          >
            {applied ? "Applied ✓" : "Apply"}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function AdsVisual() {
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
            <AdsPanel />
          </div>
        </div>

        <FloatCard className="left-[20px] top-[70px]" delay={0.2} icon={<Target size={20} />} title="AI Audience" sub="Pune · 25–45 · Home buyers" />
        <FloatCard className="right-[0px] top-[30px]" delay={0.7} icon={<Wand2 size={20} />} title="AI Ad Creatives" sub="12 variants generated" />
        <FloatCard className="right-[-20px] top-[300px]" delay={1.1} icon={<TrendingDown size={20} />} title="CPL down 24%" sub="After AI optimisation" />
        <FloatCard className="bottom-[20px] left-[0px]" delay={0.5} icon={<Wallet size={20} />} title="Smart Budget" sub="Auto-shifts to top ads" />
      </div>
    </div>
  );
}
