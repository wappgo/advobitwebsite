"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Plug, Sparkles, Rocket, TrendingUp, Check } from "lucide-react";

type Step = { num: string; title: string; desc: string };

const META = [
  { icon: Plug, chips: ["Instagram", "Facebook", "Google", "WhatsApp"] },
  { icon: Sparkles, chips: ["Poster", "Reel", "Brochure", "Copy"] },
  { icon: Rocket, chips: ["Schedule", "Meta Ads", "Google Ads"] },
  { icon: TrendingUp, chips: ["Leads", "CRM", "ROAS"] },
];

export default function HowItWorksFlow({ steps }: { steps: Step[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setActive((a) => (a + 1) % steps.length), 3000);
    return () => clearInterval(id);
  }, [paused, steps.length]);

  const pct = (active / (steps.length - 1)) * 100;

  return (
    <div className="relative mt-16" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {/* connector (desktop) */}
      <div className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-1 rounded-full bg-brand-100 lg:block">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-700"
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
        <motion.span
          className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white ring-4 ring-brand-500"
          animate={{ left: `${pct}%` }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
      </div>

      <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => {
          const m = META[i] ?? META[0];
          const isActive = i === active;
          const done = i < active;
          return (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.12 }}
              onClick={() => setActive(i)}
              className="cursor-pointer"
            >
              <div className="flex justify-center">
                <span className="relative">
                  {isActive && (
                    <motion.span
                      className="absolute inset-0 rounded-full border-2 border-brand-500"
                      animate={{ scale: [1, 1.6], opacity: [0.7, 0] }}
                      transition={{ duration: 1.6, repeat: Infinity }}
                    />
                  )}
                  <span
                    className={`relative flex h-16 w-16 items-center justify-center rounded-full text-white shadow-card ring-4 ring-white transition-all duration-500 ${
                      isActive || done ? "bg-gradient-to-br from-brand-500 to-brand-800" : "bg-brand-300"
                    }`}
                  >
                    {done ? <Check size={24} /> : <m.icon size={24} />}
                  </span>
                  <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-white text-[10px] font-extrabold text-brand-800 shadow-card ring-1 ring-brand-100">
                    {s.num}
                  </span>
                </span>
              </div>

              <div
                className={`mt-6 h-[calc(100%-5.5rem)] rounded-2xl border p-5 text-center transition-all duration-500 ${
                  isActive
                    ? "-translate-y-1.5 border-brand-900 bg-brand-900 shadow-[0_24px_50px_-18px_rgba(9,30,63,0.6)]"
                    : "border-slate-200 bg-white shadow-card"
                }`}
              >
                <h3 className={`text-base font-bold ${isActive ? "text-white" : "text-brand-900"}`}>{s.title}</h3>
                <p className={`mt-2 text-sm leading-relaxed ${isActive ? "text-white/75" : "text-slate-500"}`}>{s.desc}</p>
                <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                  {m.chips.map((c) => (
                    <span
                      key={c}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors duration-500 ${
                        isActive ? "bg-white/15 text-white" : "bg-brand-50 text-brand-700"
                      }`}
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
