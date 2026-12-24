"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Sparkles,
  Play,
  Heart,
  MessageCircle,
  Send,
  Mic,
  Languages,
  Clapperboard,
  FileText,
  Hash,
  Zap,
} from "lucide-react";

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
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-900 text-white">
        {icon}
      </span>
      <div className="leading-tight">
        <div className="text-[15px] font-bold text-brand-900">{title}</div>
        <div className="text-xs text-slate-500">{sub}</div>
      </div>
    </motion.div>
  );
}

function Studio() {
  const tabs = ["Instagram Reel", "Facebook Post", "Brochure"];
  const tags = ["#SkylineResidency", "#3BHK", "#Diwali2026", "#DreamHome"];

  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-[28px] bg-white">
      {/* browser bar */}
      <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50/80 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        <span className="ml-3 text-[10px] text-slate-400">content-studio.advobit.com</span>
      </div>

      <div className="flex min-h-0 flex-1 flex-col bg-gradient-to-br from-white to-brand-50/60 p-4">
        {/* prompt */}
        <div className="flex items-center gap-2.5 rounded-xl border border-brand-200 bg-white px-3 py-2.5 shadow-card">
          <Sparkles size={15} className="shrink-0 text-brand-600" />
          <p className="flex-1 truncate text-[11px] font-medium text-slate-700">
            Diwali reel for Skyline Residency 3BHK, in Hindi
            <motion.span
              className="ml-0.5 inline-block h-3 w-px translate-y-0.5 bg-brand-600"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          </p>
          <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-600">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" /> Generating
          </span>
        </div>

        {/* tabs */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          {tabs.map((t, i) => (
            <div
              key={t}
              className={`rounded-lg border py-1.5 text-center text-[10px] font-semibold ${
                i === 0
                  ? "border-brand-600 bg-brand-600 text-white shadow-card"
                  : "border-slate-200 bg-white text-slate-500"
              }`}
            >
              {t}
            </div>
          ))}
        </div>

        {/* body */}
        <div className="mt-3 grid min-h-0 flex-1 grid-cols-5 gap-3">
          {/* reel preview */}
          <div className="relative col-span-2 overflow-hidden rounded-xl shadow-card">
            <Image src="/images/hero-building.jpg" alt="" fill sizes="220px" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-900/80 via-transparent to-brand-900/20" />
            <motion.div
              className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              animate={{ x: ["-120%", "420%"] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            />
            <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[8px] font-bold text-brand-900">
              REEL · 0:15
            </span>
            <span className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-brand-900 shadow-card">
              <Play size={14} fill="currentColor" />
            </span>
            <div className="absolute inset-x-2 bottom-2 text-white">
              <div className="text-[10px] font-bold leading-tight">शुभ दीपावली 🪔</div>
              <div className="text-[8px] text-white/80">Skyline Residency · 3BHK</div>
              <div className="mt-1 flex items-center gap-2 text-white/90">
                <Heart size={10} /> <MessageCircle size={10} /> <Send size={10} />
              </div>
            </div>
          </div>

          {/* caption */}
          <div className="col-span-3 flex flex-col rounded-xl border border-slate-100 bg-white p-3 shadow-card">
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-brand-900">
              <FileText size={12} className="text-brand-600" /> AI Caption
            </div>
            <div className="mt-2 space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-slate-100" />
              <div className="h-1.5 w-11/12 rounded-full bg-slate-100" />
              <div className="h-1.5 w-8/12 rounded-full bg-slate-100" />
            </div>
            <div className="mt-3 flex items-center gap-1.5 text-[10px] font-bold text-brand-900">
              <Hash size={12} className="text-brand-600" /> Hashtags
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {tags.map((t) => (
                <span key={t} className="rounded-full bg-brand-50 px-2 py-0.5 text-[8px] font-semibold text-brand-700">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-auto flex items-center gap-1.5 pt-2">
              {["हिन्दी", "English", "मराठी"].map((l, i) => (
                <span
                  key={l}
                  className={`rounded-md px-1.5 py-0.5 text-[8px] font-semibold ${
                    i === 0 ? "bg-brand-900 text-white" : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {l}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* progress */}
        <div className="mt-3 flex items-center justify-between text-[10px] font-medium text-slate-500">
          <span>AI is writing captions & hashtags…</span>
          <span className="text-brand-700">75%</span>
        </div>
        <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-brand-600 to-brand-400"
            initial={{ width: "20%" }}
            animate={{ width: ["20%", "75%", "75%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </div>
    </div>
  );
}

export default function AIStudioVisual() {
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
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${scale})` }}
      >
        {/* big soft circle behind */}
        <div className="absolute left-[100px] top-[50px] h-[520px] w-[520px] rounded-full bg-gradient-to-br from-brand-200/70 to-brand-100/30" />

        {/* tilted studio (mirrors hero tilt) */}
        <div
          className="absolute left-[80px] top-[120px] h-[380px] w-[560px]"
          style={{ transform: "perspective(1800px) rotateY(20deg) rotateX(7deg) rotateZ(4deg)" }}
        >
          <div className="h-full w-full rounded-[28px] bg-white shadow-[-14px_16px_0_0_#4a7ecb,0_40px_70px_-20px_rgba(9,30,63,0.45)]">
            <Studio />
          </div>
        </div>

        {/* floating cards */}
        <FloatCard
          className="right-[20px] top-[40px]"
          delay={0.2}
          icon={<Zap size={20} />}
          title="Generated in 12s"
          sub="Copy + creative"
        />
        <FloatCard
          className="left-[-10px] top-[70px]"
          delay={0.7}
          icon={<Clapperboard size={20} />}
          title="Reels & Shorts"
          sub="Auto-edited videos"
        />
        <FloatCard
          className="right-[-30px] top-[270px]"
          delay={1}
          icon={<Mic size={20} />}
          title="AI Voiceover"
          sub="Natural Hindi voice"
        />
        <FloatCard
          className="bottom-[30px] left-[10px]"
          delay={0.5}
          icon={<Languages size={20} />}
          title="Multi-language"
          sub="Hindi · English · more"
        />
      </div>
    </div>
  );
}
