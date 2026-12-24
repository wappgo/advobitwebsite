"use client";

import { Sparkles, Building2, Clapperboard, Share2, Megaphone, Magnet, Star, BarChart3 } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import SectionTag from "@/components/ui/SectionTag";

const coreFeatures = [
  { icon: Sparkles, title: "AI Content Studio", desc: "Posters, reels, brochures and ad copy generated in seconds.", ai: true },
  { icon: Clapperboard, title: "AI Image & Video Generator", desc: "Property walkthroughs and voiceovers from a single photo.", ai: true },
  { icon: Share2, title: "Social Media Management", desc: "Publish and monitor every channel from one calendar." },
  { icon: Megaphone, title: "Advertisement Manager", desc: "Meta and Google Ads with AI-optimised targeting." },
  { icon: Magnet, title: "Lead Generation & CRM", desc: "Capture, qualify and route leads automatically." },
  { icon: Building2, title: "Property Marketing Hub", desc: "Landing pages, brochures and QR kits per project." },
  { icon: Star, title: "Reputation Management", desc: "Monitor reviews and respond with AI-drafted replies." },
  { icon: BarChart3, title: "Marketing Intelligence", desc: "Unified analytics, ROI and monthly reporting." },
];

export default function CoreFeaturesSection() {
  return (
    <>
      {/* 2. Core Features */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-brand-50 px-6 py-24">
        <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-gold-200/50 blur-3xl" />
        <div className="relative mx-auto max-w-6xl">
          <FadeIn className="mx-auto max-w-2xl text-center">
            <SectionTag>Core Features</SectionTag>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Everything your marketing team needs
            </h2>
            <p className="mt-4 text-slate-500">
              A complete AI marketing department, built into one dashboard.
            </p>
          </FadeIn>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {coreFeatures.map((f, i) => (
              <FadeIn key={f.title} delay={(i % 4) * 0.08} className="h-full">
                <div className="group flex h-full cursor-pointer flex-col rounded-2xl border border-white bg-white/80 p-6 shadow-card backdrop-blur transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-brand-200 hover:bg-white hover:shadow-popover">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
                    <f.icon size={22} />
                  </span>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-semibold text-slate-900">{f.title}</h3>
                    {f.ai && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-gold-500/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-gold-600">
                        <Sparkles size={10} /> AI
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500">{f.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
