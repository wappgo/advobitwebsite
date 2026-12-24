"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Sparkles,
  Play,
  Instagram,
  Facebook,
  Youtube,
  Megaphone,
  MessageCircle,
  Check,
  FileText,
  CalendarCheck,
  TrendingUp,
  Home,
  Pause,
} from "lucide-react";
import Counter from "@/components/ui/Counter";

const DUR = 4.6; // seconds per scene
export const STEPS = ["Describe", "Create", "Publish", "Capture", "Close"];
const PROMPT = "Diwali campaign for Skyline Residency 3BHK, ₹85L, in Hindi";

function Label({ n, children }: { n: number; children: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-600 text-[10px] font-bold text-white">
        {n}
      </span>
      <span className="text-[10px] font-bold uppercase tracking-wider text-brand-600">{children}</span>
    </div>
  );
}

/* 1 — describe */
function SceneDescribe() {
  const [len, setLen] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setLen((l) => Math.min(PROMPT.length, l + 1)), 55);
    return () => clearInterval(id);
  }, []);
  const chips = ["3BHK", "1,450 sq.ft", "Pune · Baner", "₹85L", "Hindi"];
  return (
    <div className="flex h-full flex-col justify-center gap-4">
      <Label n={1}>Describe your property once</Label>
      <div className="rounded-2xl border border-brand-200 bg-white p-4 shadow-card">
        <div className="flex items-start gap-2.5">
          <Sparkles size={16} className="mt-0.5 shrink-0 text-brand-600" />
          <p className="min-h-[34px] text-[13px] font-medium leading-snug text-slate-700">
            {PROMPT.slice(0, len)}
            <motion.span
              className="ml-0.5 inline-block h-3.5 w-px translate-y-0.5 bg-brand-600"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.9, repeat: Infinity }}
            />
          </p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {chips.map((c, i) => (
          <motion.span
            key={c}
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 1.8 + i * 0.25 }}
            className="flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1 text-[11px] font-semibold text-brand-800"
          >
            <Check size={11} className="text-emerald-500" /> {c}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

/* 2 — create */
function SceneCreate() {
  const tile = "relative overflow-hidden rounded-xl shadow-card";
  return (
    <div className="flex h-full flex-col justify-center gap-3">
      <div className="flex items-center justify-between">
        <Label n={2}>AI creates everything</Label>
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.6 }}
          className="flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-600"
        >
          <Check size={11} /> Generated in 12s
        </motion.span>
      </div>
      <div className="relative grid h-[170px] grid-cols-3 gap-3 overflow-hidden rounded-xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className={tile}>
          <Image src="/images/hero-building.jpg" alt="" fill sizes="160px" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-900/80 to-transparent" />
          <span className="absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-brand-900">
            <Play size={12} fill="currentColor" />
          </span>
          <span className="absolute bottom-2 left-2 text-[10px] font-bold text-white">Instagram Reel</span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className={`${tile} flex flex-col justify-between bg-gradient-to-br from-brand-700 to-brand-900 p-3 text-white`}
        >
          <span className="text-[9px] font-semibold uppercase tracking-wider text-white/70">Festival Poster</span>
          <div>
            <div className="text-[15px] font-extrabold leading-tight">शुभ दीपावली 🪔</div>
            <div className="mt-1 text-[10px] text-white/80">3BHK · ₹85L onwards</div>
            <div className="mt-2 inline-block rounded-md bg-white px-2 py-0.5 text-[9px] font-bold text-brand-900">
              Book Visit
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className={`${tile} border border-slate-100 bg-white p-3`}
        >
          <div className="flex items-center gap-1 text-[10px] font-bold text-brand-900">
            <FileText size={12} className="text-brand-600" /> Brochure
          </div>
          <div className="mt-2 h-14 overflow-hidden rounded-md">
            <div className="relative h-full w-full">
              <Image src="/images/hero-building.jpg" alt="" fill sizes="160px" className="object-cover" />
            </div>
          </div>
          <div className="mt-2 space-y-1.5">
            <div className="h-1.5 w-full rounded-full bg-slate-100" />
            <div className="h-1.5 w-9/12 rounded-full bg-slate-100" />
            <div className="h-1.5 w-11/12 rounded-full bg-slate-100" />
          </div>
        </motion.div>
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="pointer-events-none absolute left-0 top-0 h-full w-1/4 bg-gradient-to-r from-transparent via-white/60 to-transparent"
            initial={{ x: "-100%", opacity: 0 }}
            animate={{ x: "500%", opacity: [0, 1, 0] }}
            transition={{ duration: 1.6, delay: 0.1 + i * 0.4 }}
          />
        ))}
      </div>
    </div>
  );
}

/* 3 — publish */
function ScenePublish() {
  const ch = [
    { icon: Instagram, name: "Instagram Reel", bg: "bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af]" },
    { icon: Facebook, name: "Facebook Post", bg: "bg-[#1877f2]" },
    { icon: Youtube, name: "YouTube Shorts", bg: "bg-[#ff0000]" },
    { icon: Megaphone, name: "Google Ads", bg: "bg-brand-600" },
    { icon: MessageCircle, name: "WhatsApp Broadcast", bg: "bg-emerald-500" },
  ];
  return (
    <div className="flex h-full flex-col justify-center gap-3">
      <Label n={3}>Publish everywhere, in one click</Label>
      <div className="flex items-center gap-4">
        <div className="relative h-[170px] w-[100px] shrink-0 overflow-hidden rounded-xl shadow-card">
          <Image src="/images/hero-building.jpg" alt="" fill sizes="100px" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-900/70 to-transparent" />
          <span className="absolute bottom-2 left-2 text-[9px] font-bold text-white">Skyline 3BHK</span>
        </div>
        <div className="relative h-[170px] w-10 shrink-0">
          <div className="absolute left-0 right-0 top-1/2 h-px border-t border-dashed border-brand-300" />
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="absolute top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-brand-600"
              initial={{ left: 0, opacity: 0 }}
              animate={{ left: "100%", opacity: [0, 1, 0] }}
              transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.35 }}
            />
          ))}
        </div>
        <div className="flex-1 space-y-1.5">
          {ch.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.35 }}
              className="flex items-center gap-2.5 rounded-lg border border-slate-100 bg-white px-2.5 py-1.5 shadow-card"
            >
              <span className={`flex h-6 w-6 items-center justify-center rounded-md text-white ${c.bg}`}>
                <c.icon size={13} />
              </span>
              <span className="flex-1 text-[11px] font-semibold text-brand-900">{c.name}</span>
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.8 + i * 0.35, type: "spring", stiffness: 400 }}
                className="flex items-center gap-1 text-[10px] font-bold text-emerald-600"
              >
                <Check size={12} /> Live
              </motion.span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 4 — capture */
function SceneCapture() {
  const leads = [
    { n: "Rahul S.", s: "Instagram Reel", t: "Hot" },
    { n: "Priya M.", s: "Meta Ad", t: "Hot" },
    { n: "Amit K.", s: "Google Search", t: "Warm" },
    { n: "Neha P.", s: "WhatsApp", t: "Warm" },
  ];
  return (
    <div className="flex h-full flex-col justify-center gap-3">
      <Label n={4}>Leads roll in. Automatically.</Label>
      <div className="grid grid-cols-5 gap-3">
        <div className="col-span-2 flex flex-col justify-between rounded-2xl bg-gradient-to-br from-brand-700 to-brand-900 p-4 text-white shadow-card">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-white/70">Leads this month</span>
          <div className="text-4xl font-extrabold tracking-tight">
            <Counter value={2840} />
          </div>
          <div className="flex h-12 items-end gap-1">
            {[30, 45, 38, 60, 52, 75, 68, 90].map((h, i) => (
              <motion.span
                key={i}
                className="flex-1 rounded-sm bg-white/70"
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
              />
            ))}
          </div>
        </div>
        <div className="col-span-3 space-y-1.5">
          {leads.map((l, i) => (
            <motion.div
              key={l.n}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.4 }}
              className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-white px-3 py-2 shadow-card"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-100 text-[11px] font-bold text-brand-800">
                {l.n[0]}
              </span>
              <div className="flex-1 leading-tight">
                <div className="text-[11px] font-bold text-brand-900">{l.n}</div>
                <div className="text-[9px] text-slate-500">{l.s}</div>
              </div>
              <span
                className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${
                  l.t === "Hot" ? "bg-red-50 text-red-500" : "bg-amber-50 text-amber-600"
                }`}
              >
                {l.t}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 5 — close */
function SceneClose() {
  const items = [
    { icon: CalendarCheck, v: 310, label: "Site visits", suffix: "" },
    { icon: Home, v: 42, label: "Units sold", suffix: "" },
    { icon: TrendingUp, v: 4.2, label: "Return on ad spend", suffix: "x", d: 1 },
  ];
  return (
    <div className="flex h-full flex-col justify-center gap-4">
      <Label n={5}>From post to possession</Label>
      <div className="grid grid-cols-3 gap-3">
        {items.map((it, i) => (
          <motion.div
            key={it.label}
            initial={{ opacity: 0, y: 18, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.2 + i * 0.25 }}
            className="rounded-2xl border border-slate-100 bg-white p-4 text-center shadow-card"
          >
            <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-brand-900 text-white">
              <it.icon size={18} />
            </span>
            <div className="mt-3 text-3xl font-extrabold text-brand-900">
              <Counter value={it.v} suffix={it.suffix} decimals={it.d ?? 0} />
            </div>
            <div className="mt-1 text-[10px] font-medium text-slate-500">{it.label}</div>
          </motion.div>
        ))}
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="flex items-center justify-center gap-2 rounded-xl bg-emerald-50 py-2 text-[12px] font-bold text-emerald-700"
      >
        <Sparkles size={14} /> One platform. Every rupee tracked.
      </motion.div>
    </div>
  );
}

export const SCENES = [SceneDescribe, SceneCreate, ScenePublish, SceneCapture, SceneClose];

export default function HeroStory() {
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => setScene((s) => (s + 1) % SCENES.length), DUR * 1000);
    return () => clearTimeout(id);
  }, [scene, playing]);

  const Scene = SCENES[scene];

  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-[28px] bg-white">
      {/* player bar */}
      <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50/80 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        <span className="ml-3 text-[10px] font-medium text-slate-400">ADVOBIT · How it works</span>
        <button
          type="button"
          aria-label={playing ? "Pause" : "Play"}
          onClick={() => setPlaying((p) => !p)}
          className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-brand-900 text-white"
        >
          {playing ? <Pause size={9} fill="currentColor" /> : <Play size={9} fill="currentColor" />}
        </button>
      </div>

      {/* scene */}
      <div className="relative min-h-0 flex-1 bg-gradient-to-br from-white to-brand-50/60 px-5 py-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={scene}
            className="absolute inset-0 px-5 py-3"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35 }}
          >
            <Scene />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* timeline */}
      <div className="grid grid-cols-5 gap-2 border-t border-slate-100 bg-white px-4 py-2.5">
        {STEPS.map((t, i) => (
          <button key={t} type="button" onClick={() => setScene(i)} className="text-left">
            <div className="h-1 w-full overflow-hidden rounded-full bg-slate-100">
              {i < scene && <div className="h-full w-full bg-brand-600" />}
              {i === scene && (
                <motion.div
                  key={`${scene}-${playing}`}
                  className="h-full bg-brand-600"
                  initial={{ width: playing ? "0%" : "100%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: playing ? DUR : 0, ease: "linear" }}
                />
              )}
            </div>
            <div className={`mt-1 text-[9px] font-semibold ${i === scene ? "text-brand-900" : "text-slate-400"}`}>
              {t}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
