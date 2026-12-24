"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
  Megaphone,
  MessageSquare,
  Mail,
  Globe2,
  UserPlus,
  Home,
  type LucideIcon,
} from "lucide-react";
import Counter from "@/components/ui/Counter";

const STAGE_W = 720;
const STAGE_H = 560;
const CX = STAGE_W / 2;
const CY = STAGE_H / 2;

type Stat = {
  icon: LucideIcon;
  value: number;
  suffix?: string;
  decimals?: number;
  label: string;
};

const ring1 = [
  { icon: Instagram, bg: "bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af]" },
  { icon: Facebook, bg: "bg-[#1877f2]" },
  { icon: Linkedin, bg: "bg-[#0a66c2]" },
  { icon: Youtube, bg: "bg-[#ff0000]" },
];
const ring2 = [
  { icon: Megaphone, bg: "bg-brand-600" },
  { icon: MessageSquare, bg: "bg-emerald-500" },
  { icon: Mail, bg: "bg-amber-500" },
  { icon: Globe2, bg: "bg-brand-900" },
  { icon: Home, bg: "bg-brand-500" },
  { icon: Building2, bg: "bg-slate-700" },
];

function Orbit({
  radius,
  items,
  duration,
  reverse = false,
}: {
  radius: number;
  items: { icon: LucideIcon; bg: string }[];
  duration: number;
  reverse?: boolean;
}) {
  const dir = reverse ? -1 : 1;
  return (
    <>
      <div
        className="absolute rounded-full border border-dashed border-white/25"
        style={{ width: radius * 2, height: radius * 2, left: CX - radius, top: CY - radius }}
      />
      <motion.div
        className="absolute"
        style={{ width: radius * 2, height: radius * 2, left: CX - radius, top: CY - radius }}
        animate={{ rotate: 360 * dir }}
        transition={{ duration, repeat: Infinity, ease: "linear" }}
      >
        {items.map((it, i) => {
          const a = (i / items.length) * Math.PI * 2 - Math.PI / 2;
          const x = radius + Math.cos(a) * radius;
          const y = radius + Math.sin(a) * radius;
          return (
            <motion.span
              key={i}
              className={`absolute flex h-11 w-11 items-center justify-center rounded-full text-white shadow-[0_10px_24px_-6px_rgba(0,0,0,0.55)] ring-2 ring-white/30 ${it.bg}`}
              style={{ left: x - 22, top: y - 22 }}
              animate={{ rotate: -360 * dir }}
              transition={{ duration, repeat: Infinity, ease: "linear" }}
            >
              <it.icon size={19} />
            </motion.span>
          );
        })}
      </motion.div>
    </>
  );
}

const feed = [
  { t: "New lead · Instagram", s: "Rahul S. — 3BHK enquiry" },
  { t: "Campaign live · Meta Ads", s: "Skyline Residency" },
  { t: "Reel published · YouTube", s: "Diwali offer, Hindi" },
  { t: "Site visit booked", s: "Priya M. — Sat 11:00 AM" },
];

function StatCard({ stat, className, delay }: { stat: Stat; className: string; delay: number }) {
  return (
    <motion.div
      className={`absolute z-20 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.55)] ${className}`}
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 5 + delay, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-900 text-white">
        <stat.icon size={20} />
      </span>
      <div className="leading-tight">
        <div className="text-2xl font-bold text-brand-900">
          <Counter value={stat.value} suffix={stat.suffix} decimals={stat.decimals ?? 0} />
        </div>
        <div className="text-xs text-slate-500">{stat.label}</div>
      </div>
    </motion.div>
  );
}

export default function TrustVisual({ stats }: { stats: Stat[] }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [ready, setReady] = useState(false);
  const [n, setN] = useState(0);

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

  useEffect(() => {
    const id = setInterval(() => setN((v) => (v + 1) % feed.length), 2600);
    return () => clearInterval(id);
  }, []);

  const pos = ["left-[0px] top-[40px]", "right-[0px] top-[70px]", "left-[10px] bottom-[50px]", "right-[10px] bottom-[20px]"];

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
        {/* glow */}
        <div
          className="absolute rounded-full bg-brand-500/30 blur-3xl"
          style={{ width: 420, height: 420, left: CX - 210, top: CY - 210 }}
        />

        <Orbit radius={215} items={ring2} duration={60} reverse />
        <Orbit radius={130} items={ring1} duration={36} />

        {/* pulse rings */}
        {[0, 1].map((i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border border-white/40"
            style={{ width: 110, height: 110, left: CX - 55, top: CY - 55 }}
            animate={{ scale: [1, 2.4], opacity: [0.6, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: i * 1.5, ease: "easeOut" }}
          />
        ))}

        {/* hub */}
        <div
          className="absolute flex items-center justify-center rounded-full bg-white shadow-[0_0_60px_rgba(74,126,203,0.7)]"
          style={{ width: 110, height: 110, left: CX - 55, top: CY - 55 }}
        >
          <div className="flex flex-col items-center leading-none">
            <Building2 size={30} className="text-brand-600" />
            <span className="mt-1.5 text-[11px] font-extrabold tracking-wide text-brand-900">ADVOBIT</span>
          </div>
        </div>

        {/* live activity */}
        <div className="absolute left-1/2 top-0 z-30 h-14 w-[250px] -translate-x-1/2">
          <AnimatePresence mode="wait">
            <motion.div
              key={n}
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.35 }}
              className="flex items-center gap-2.5 rounded-xl bg-white px-3 py-2 shadow-[0_14px_30px_-10px_rgba(0,0,0,0.5)]"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500 text-white">
                <UserPlus size={15} />
              </span>
              <div className="min-w-0 leading-tight">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-brand-900">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                  {feed[n].t}
                </div>
                <div className="truncate text-[10px] text-slate-500">{feed[n].s}</div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {stats.map((s, i) => (
          <StatCard key={s.label} stat={s} className={pos[i]} delay={i * 0.4} />
        ))}
      </div>
    </div>
  );
}
