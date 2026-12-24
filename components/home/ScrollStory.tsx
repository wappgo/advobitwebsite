"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { Play } from "lucide-react";
import { SCENES } from "@/components/home/HeroStory";

const COPY = [
  { t: "Describe your property once.", d: "Type it the way you'd tell a colleague — project, BHK, price, language. That's the whole brief." },
  { t: "AI creates every creative.", d: "Reels, festival posters, brochures and captions — designed and written in about 12 seconds." },
  { t: "Publish everywhere in one click.", d: "Instagram, Facebook, YouTube Shorts, Google Ads and WhatsApp — scheduled and live together." },
  { t: "Leads roll in. Automatically.", d: "Every enquiry lands in one CRM, scored hot or warm, with an instant WhatsApp follow-up." },
  { t: "From post to possession.", d: "Track site visits, bookings and ROAS — every rupee of marketing accounted for." },
];

const fmt = (s: number) => `00:${String(Math.round(s)).padStart(2, "0")}`;

export default function ScrollStory() {
  const ref = useRef<HTMLDivElement>(null);
  const [scene, setScene] = useState(0);
  const [time, setTime] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const width = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setScene(Math.min(SCENES.length - 1, Math.max(0, Math.floor(v * SCENES.length))));
    setTime(v * 30);
  });

  const Scene = SCENES[scene];

  return (
    <section ref={ref} className="relative bg-brand-900" style={{ height: `${SCENES.length * 90 + 60}vh` }}>
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="pointer-events-none absolute -left-32 top-0 h-[30rem] w-[30rem] rounded-full bg-brand-500/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 right-0 h-[32rem] w-[32rem] rounded-full bg-brand-400/20 blur-3xl" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "22px 22px" }}
        />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-8 px-6 lg:grid-cols-2 lg:gap-14">
          {/* copy */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white">
              <Play size={13} fill="currentColor" /> Scroll to play
            </span>
            <div className="relative mt-6 h-[210px] md:h-[230px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={scene}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -24 }}
                  transition={{ duration: 0.35 }}
                  className="absolute inset-0"
                >
                  <div className="text-6xl font-extrabold leading-none text-white/15 md:text-7xl">
                    0{scene + 1}
                    <span className="text-3xl text-white/10">/0{SCENES.length}</span>
                  </div>
                  <h2 className="mt-3 text-3xl font-bold leading-[1.25] tracking-tight text-white md:text-4xl lg:text-[2.6rem]">
                    {COPY[scene].t}
                  </h2>
                  <p className="mt-4 max-w-md text-base leading-relaxed text-white/70">{COPY[scene].d}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* player */}
          <div className="mx-auto w-full max-w-[580px]">
            <div className="rounded-[28px] bg-white shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/20">
              <div className="flex items-center gap-2 rounded-t-[28px] border-b border-slate-100 bg-slate-50/80 px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="ml-3 text-[10px] font-medium text-slate-400">ADVOBIT · The full journey</span>
                <span className="ml-auto flex items-center gap-1.5 text-[10px] font-semibold text-red-500">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" /> REC
                </span>
              </div>
              <div className="relative h-[380px] overflow-hidden bg-gradient-to-br from-white to-brand-50/60">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={scene}
                    className="absolute inset-0 px-5 py-3"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.03 }}
                    transition={{ duration: 0.35 }}
                  >
                    <Scene />
                  </motion.div>
                </AnimatePresence>
              </div>
              {/* scrubber */}
              <div className="flex items-center gap-3 rounded-b-[28px] border-t border-slate-100 bg-white px-4 py-3">
                <span className="w-10 text-[10px] font-semibold tabular-nums text-brand-900">{fmt(time)}</span>
                <div className="relative h-1.5 flex-1 rounded-full bg-slate-100">
                  <motion.div className="h-full rounded-full bg-gradient-to-r from-brand-600 to-brand-400" style={{ width }} />
                  <motion.span
                    className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand-600 bg-white shadow"
                    style={{ left: width }}
                  />
                  {SCENES.map((_, i) => (
                    <span
                      key={i}
                      className="absolute top-1/2 h-1.5 w-px -translate-y-1/2 bg-white"
                      style={{ left: `${(i / SCENES.length) * 100}%` }}
                    />
                  ))}
                </div>
                <span className="w-10 text-right text-[10px] font-semibold tabular-nums text-slate-400">00:30</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
