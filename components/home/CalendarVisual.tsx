"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Instagram,
  Facebook,
  Youtube,
  Linkedin,
  ChevronLeft,
  ChevronRight,
  Clock,
  Zap,
  Gift,
  TrendingUp,
  Check,
  type LucideIcon,
} from "lucide-react";

const STAGE_W = 720;
const STAGE_H = 560;

type P = "ig" | "fb" | "yt" | "li";
const PLAT: Record<P, { icon: LucideIcon; bg: string; name: string }> = {
  ig: { icon: Instagram, bg: "bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af]", name: "Instagram" },
  fb: { icon: Facebook, bg: "bg-[#1877f2]", name: "Facebook" },
  yt: { icon: Youtube, bg: "bg-[#ff0000]", name: "YouTube" },
  li: { icon: Linkedin, bg: "bg-[#0a66c2]", name: "LinkedIn" },
};

type Post = { day: number; p: P; label: string };
const POSTS: Post[] = [
  { day: 3, p: "ig", label: "Reel" },
  { day: 5, p: "fb", label: "Offer" },
  { day: 8, p: "yt", label: "Short" },
  { day: 10, p: "li", label: "Update" },
  { day: 12, p: "ig", label: "Carousel" },
  { day: 15, p: "fb", label: "Poster" },
  { day: 17, p: "ig", label: "Walkthrough" },
  { day: 19, p: "yt", label: "Tour" },
  { day: 22, p: "li", label: "Launch" },
  { day: 24, p: "ig", label: "Reel" },
  { day: 25, p: "fb", label: "Christmas" },
  { day: 29, p: "yt", label: "Short" },
  { day: 31, p: "ig", label: "New Year" },
];
const LIVE_ORDER = [6, 7, 8, 9, 10, 11, 12];
const TODAY = 17;
const OFFSET = 2; // Dec 1, 2026 is a Tuesday
const FESTIVE: Record<number, string> = { 25: "🎄", 31: "🎆" };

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

function Calendar() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % LIVE_ORDER.length), 2400);
    return () => clearInterval(id);
  }, []);
  const live = POSTS[LIVE_ORDER[step]];
  const days = ["S", "M", "T", "W", "T", "F", "S"];
  const cells = Array.from({ length: 35 }, (_, i) => i - OFFSET + 1);

  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-[28px] bg-white">
      <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50/80 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        <span className="ml-3 text-[10px] font-medium text-slate-400">social.advobit.com · Content Calendar</span>
      </div>

      <div className="flex min-h-0 flex-1 flex-col bg-gradient-to-br from-white to-brand-50/60 p-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <ChevronLeft size={14} className="text-slate-400" />
            <span className="text-[14px] font-bold text-brand-900">December 2026</span>
            <ChevronRight size={14} className="text-slate-400" />
          </div>
          <div className="flex items-center gap-1">
            {(Object.keys(PLAT) as P[]).map((k) => {
              const I = PLAT[k].icon;
              return (
                <span key={k} className={`flex h-5 w-5 items-center justify-center rounded-md text-white ${PLAT[k].bg}`}>
                  <I size={10} />
                </span>
              );
            })}
          </div>
        </div>

        <div className="mt-2 grid grid-cols-7 gap-1 text-center text-[8px] font-bold text-slate-400">
          {days.map((d, i) => (
            <span key={i}>{d}</span>
          ))}
        </div>

        <div className="mt-1 grid flex-1 grid-cols-7 grid-rows-5 gap-1">
          {cells.map((d, i) => {
            const valid = d >= 1 && d <= 31;
            const post = valid ? POSTS.find((p) => p.day === d) : undefined;
            const isToday = d === TODAY;
            const isLive = post && post === live;
            const PI = post ? PLAT[post.p].icon : null;
            return (
              <div
                key={i}
                className={`relative flex flex-col rounded-md p-1 ${
                  !valid ? "opacity-0" : isToday ? "bg-brand-50 ring-1 ring-brand-600" : "bg-white ring-1 ring-slate-100"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-[8px] font-bold ${isToday ? "text-brand-600" : "text-slate-500"}`}>{valid ? d : ""}</span>
                  {FESTIVE[d] && <span className="text-[9px] leading-none">{FESTIVE[d]}</span>}
                </div>
                {post && PI && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.4, y: -8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ delay: 0.3 + POSTS.indexOf(post) * 0.12, type: "spring", stiffness: 350, damping: 18 }}
                    className={`relative mt-auto flex items-center gap-0.5 rounded px-0.5 py-0.5 text-white ${PLAT[post.p].bg}`}
                  >
                    <PI size={7} className="shrink-0" />
                    <span className="truncate text-[6.5px] font-semibold leading-none">{post.label}</span>
                    {isLive && (
                      <motion.span
                        className="pointer-events-none absolute -inset-0.5 rounded border-2 border-emerald-400"
                        animate={{ opacity: [1, 0.2, 1] }}
                        transition={{ duration: 1.1, repeat: Infinity }}
                      />
                    )}
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>

        {/* live status */}
        <div className="mt-2 flex h-8 items-center justify-between rounded-lg bg-brand-900 px-3 text-white">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={step}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="flex items-center gap-1.5 text-[9.5px] font-semibold"
            >
              <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-500">
                <Check size={9} />
              </span>
              Dec {live.day} · {live.label} → {PLAT[live.p].name} · Auto-published
            </motion.span>
          </AnimatePresence>
          <span className="text-[8.5px] font-medium text-white/60">42 published · 18 scheduled · 6 drafts</span>
        </div>
      </div>
    </div>
  );
}

export default function CalendarVisual() {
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
        <div className="absolute left-[90px] top-[50px] h-[520px] w-[520px] rounded-full bg-gradient-to-br from-brand-200/70 to-brand-100/30" />

        <div
          className="absolute left-[70px] top-[110px] h-[400px] w-[570px]"
          style={{ transform: "perspective(1800px) rotateY(16deg) rotateX(6deg) rotateZ(3deg)" }}
        >
          <div className="h-full w-full rounded-[28px] bg-white shadow-[-14px_16px_0_0_#4a7ecb,0_40px_70px_-20px_rgba(9,30,63,0.45)]">
            <Calendar />
          </div>
        </div>

        <FloatCard className="left-[10px] top-[60px]" delay={0.2} icon={<Clock size={20} />} title="Best time: 7:30 PM" sub="AI-picked for reach" />
        <FloatCard className="right-[0px] top-[30px]" delay={0.7} icon={<Zap size={20} />} title="Auto-publish" sub="4 channels, 1 click" />
        <FloatCard className="right-[-20px] top-[300px]" delay={1.1} icon={<TrendingUp size={20} />} title="+32% engagement" sub="vs. manual posting" />
        <FloatCard className="bottom-[20px] left-[0px]" delay={0.5} icon={<Gift size={20} />} title="Festival ready" sub="Christmas & New Year" />
      </div>
    </div>
  );
}
