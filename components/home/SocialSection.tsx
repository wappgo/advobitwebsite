"use client";

import { TrendingUp, CalendarDays, Instagram, Facebook, Check, Layers } from "lucide-react";
import CalendarVisual from "@/components/home/CalendarVisual";
import FadeIn from "@/components/ui/FadeIn";

export default function SocialSection() {
  return (
    <>
      {/* 4. Social Media Management showcase */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-brand-50/70 to-brand-100/60">
        <svg
          className="pointer-events-none absolute bottom-0 left-0 h-40 w-full text-brand-200/25"
          viewBox="0 0 1440 180"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path d="M0 110 C 240 30, 480 30, 720 90 S 1200 170, 1440 70 L1440 180 L0 180 Z" />
        </svg>
        <div className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-brand-200/30 blur-3xl" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-4 px-6 py-16 lg:grid-cols-2 lg:py-24">
          <FadeIn className="order-2 lg:order-1">
            <CalendarVisual />
          </FadeIn>

          <FadeIn delay={0.1} className="order-1 flex flex-col lg:order-2 lg:pl-6">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-100 px-4 py-2 text-sm font-semibold text-brand-900">
              <CalendarDays size={15} className="text-brand-600" /> Social Media Management
            </span>
            <h2 className="mt-6 text-3xl font-bold leading-[1.3] tracking-tight text-brand-900 md:text-4xl md:leading-[1.3] lg:text-[2.75rem] lg:leading-[1.3]">
              One calendar for{" "}
              <span className="relative inline-block text-brand-600">
                every channel
                <svg className="absolute -bottom-2 left-0 h-3 w-full text-brand-600" viewBox="0 0 240 12" preserveAspectRatio="none" fill="none">
                  <path d="M2 8 C 60 2, 150 2, 238 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
            </h2>
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-slate-600">
              Connect Facebook, Instagram, YouTube and LinkedIn, then plan, schedule and publish from a
              single unified content calendar.
            </p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {[
                { icon: CalendarDays, t: "Unified content calendar" },
                { icon: Layers, t: "Multi-project, multi-page management" },
                { icon: TrendingUp, t: "Engagement & audience growth tracking" },
                { icon: Check, t: "Draft, scheduled & published states" },
              ].map((f) => (
                <li
                  key={f.t}
                  className="flex items-center gap-3 rounded-xl border border-brand-100 bg-white/80 px-3.5 py-3 text-sm font-medium text-brand-900 shadow-card"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-900 text-white">
                    <f.icon size={17} />
                  </span>
                  {f.t}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
