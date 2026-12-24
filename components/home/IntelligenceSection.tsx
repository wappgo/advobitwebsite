"use client";

import { motion } from "framer-motion";
import { Sparkles, TrendingUp, Bot, BarChart3, Instagram, Target, PieChart } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";

export default function IntelligenceSection() {
  return (
    <>
      {/* 8. AI Marketing Intelligence */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-950 via-brand-900 to-brand-800 px-6 py-24 text-white">
        <div className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-gold-500/20 blur-3xl" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "22px 22px" }}
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
          <FadeIn>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/90">
              <Target size={13} /> AI Marketing Intelligence
            </span>
            <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-4xl">
              Decisions backed by{" "}
              <span className="bg-gradient-to-r from-brand-300 to-white bg-clip-text text-transparent box-decoration-clone">
                data, not guesswork
              </span>
            </h2>
            <p className="mt-4 text-white/65">
              A consolidated view of every channel — ROI, lead sources, cost per lead and
              AI-generated recommendations, refreshed monthly.
            </p>

            <div className="mt-8 space-y-3">
              {[
                { icon: BarChart3, label: "Unified performance dashboard", desc: "Every channel in one view." },
                { icon: PieChart, label: "Lead source & ROI tracking", desc: "Know exactly what brings in leads." },
                { icon: TrendingUp, label: "Best-performing content analysis", desc: "See which creatives actually work." },
                { icon: Bot, label: "AI marketing recommendations", desc: "Clear next steps, not just charts." },
              ].map((f) => (
                <div
                  key={f.label}
                  className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 backdrop-blur transition-all duration-300 hover:translate-x-1 hover:border-white/25 hover:bg-white/10"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white transition-colors duration-300 group-hover:bg-white group-hover:text-brand-700">
                    <f.icon size={20} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{f.label}</p>
                    <p className="text-xs text-white/60">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/10 shadow-popover backdrop-blur-md">
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-red-300/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-300/80" />
                <span className="ml-3 truncate text-xs font-medium text-white/50">analytics.advobit.com</span>
                <span className="ml-auto rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium text-white/60">
                  Sample data
                </span>
              </div>

              <div className="p-5">
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "Leads", value: "1,248", delta: "+18%" },
                    { label: "Cost / Lead", value: "₹182", delta: "-12%" },
                    { label: "ROI", value: "3.4x", delta: "+0.6" },
                  ].map((k) => (
                    <div key={k.label} className="rounded-xl border border-white/10 bg-white/5 p-3">
                      <div className="text-[11px] text-white/55">{k.label}</div>
                      <div className="mt-1 text-xl font-bold text-white">{k.value}</div>
                      <div className="mt-0.5 text-[11px] font-semibold text-emerald-300">{k.delta}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex h-36 items-end gap-2.5 rounded-xl border border-white/10 bg-white/5 px-4 pb-3 pt-4">
                  {[38, 52, 46, 68, 60, 82, 96].map((h, i) => (
                    <motion.div
                      key={i}
                      className={`flex-1 rounded-t-md ${
                        i === 6
                          ? "bg-gradient-to-t from-brand-400 to-white"
                          : "bg-gradient-to-t from-brand-600 to-brand-300/80"
                      }`}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${h}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: i * 0.08, ease: "easeOut" }}
                    />
                  ))}
                </div>

                <div className="mt-4 flex items-start gap-3 rounded-xl border border-white/15 bg-gradient-to-r from-brand-500/25 to-transparent p-3.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-brand-700">
                    <Sparkles size={15} />
                  </span>
                  <div>
                    <div className="text-xs font-semibold text-white">AI recommendation</div>
                    <p className="mt-0.5 text-xs leading-relaxed text-white/70">
                      Shift budget towards Instagram Reels — they are bringing the highest-quality leads this month.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
