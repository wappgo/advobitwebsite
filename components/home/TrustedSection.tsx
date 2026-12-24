"use client";

import { Building2, CheckCircle2, Share2, Magnet, Home as HomeIcon, ShieldCheck } from "lucide-react";
import TrustVisual from "@/components/home/TrustVisual";
import FadeIn from "@/components/ui/FadeIn";

const introStats = [
  { icon: Building2, value: 500, suffix: "+", label: "Real Estate Businesses" },
  { icon: HomeIcon, value: 10000, suffix: "+", label: "Properties Marketed" },
  { icon: Magnet, value: 2, decimals: 1, suffix: "M+", label: "Leads Generated" },
  { icon: Share2, value: 40, suffix: "+", label: "Marketing Integrations" },
];

export default function TrustedSection() {
  return (
    <>
      {/* 1. Trusted Platform / Introduction */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-[#0b2a5c] to-brand-800 px-6 py-20 lg:py-24">
        <div className="pointer-events-none absolute -left-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-brand-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 right-0 h-[30rem] w-[30rem] rounded-full bg-gold-500/15 blur-3xl" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "22px 22px" }}
        />
        <svg
          className="pointer-events-none absolute bottom-0 left-0 h-32 w-full text-white/[0.04]"
          viewBox="0 0 1440 180"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path d="M0 110 C 240 30, 480 30, 720 90 S 1200 170, 1440 70 L1440 180 L0 180 Z" />
        </svg>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
          <FadeIn className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white">
              <ShieldCheck size={15} className="text-gold-500" /> Trusted Platform
            </span>
            <h2 className="mt-6 text-3xl font-bold leading-[1.3] tracking-tight text-white md:text-4xl md:leading-[1.3] lg:text-[2.6rem] lg:leading-[1.3]">
              The marketing{" "}
              <span className="relative inline-block text-brand-300">
                operating system
                <svg
                  className="absolute -bottom-2 left-0 h-3 w-full text-gold-500"
                  viewBox="0 0 240 12"
                  preserveAspectRatio="none"
                  fill="none"
                >
                  <path d="M2 8 C 60 2, 150 2, 238 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>{" "}
              for modern real estate
            </h2>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-white/70">
              Trusted by builders, brokers and agencies to replace a scattered stack of tools with
              one intelligent workspace.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {["Builders", "Brokers", "Agencies"].map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-medium text-white/90"
                >
                  <CheckCircle2 size={14} className="text-gold-500" /> {t}
                </span>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="relative lg:col-span-7">
            <TrustVisual stats={introStats} />
          </FadeIn>
        </div>
      </section>
    </>
  );
}
