"use client";

import { ArrowRight, Play } from "lucide-react";
import HowItWorksFlow from "@/components/home/HowItWorksFlow";
import FadeIn from "@/components/ui/FadeIn";
import Button from "@/components/ui/Button";

const steps = [
  { num: "01", title: "Connect Your Workspace", desc: "Add properties and connect social, ad and WhatsApp accounts." },
  { num: "02", title: "Generate AI Content", desc: "Produce posters, reels and campaigns tailored to each project." },
  { num: "03", title: "Publish & Promote", desc: "Schedule content and launch ad campaigns across channels." },
  { num: "04", title: "Convert & Measure", desc: "Qualify leads in the CRM and track ROI in real time." },
];

export default function HowItWorksSection() {
  return (
    <>
      {/* 10. How It Works */}
      <section id="how-it-works" className="relative scroll-mt-20 overflow-hidden bg-gradient-to-br from-white via-brand-50/70 to-brand-100/60 px-6 py-20 lg:py-24">
        <svg
          className="pointer-events-none absolute bottom-0 left-0 h-40 w-full text-brand-200/25"
          viewBox="0 0 1440 180"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path d="M0 110 C 240 30, 480 30, 720 90 S 1200 170, 1440 70 L1440 180 L0 180 Z" />
        </svg>
        <div className="pointer-events-none absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-brand-200/30 blur-3xl" />
        <div className="relative mx-auto max-w-6xl">
          <FadeIn className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-100 px-4 py-2 text-sm font-semibold text-brand-900">
              <Play size={14} className="text-brand-600" /> How It Works
            </span>
            <h2 className="mt-6 text-3xl font-bold leading-[1.3] tracking-tight text-brand-900 md:text-4xl md:leading-[1.3] lg:text-[2.75rem] lg:leading-[1.3]">
              From listing to{" "}
              <span className="relative inline-block text-brand-600">
                closed lead
                <svg className="absolute -bottom-2 left-0 h-3 w-full text-brand-600" viewBox="0 0 240 12" preserveAspectRatio="none" fill="none">
                  <path d="M2 8 C 60 2, 150 2, 238 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>{" "}
              in four steps
            </h2>
          </FadeIn>
          <HowItWorksFlow steps={steps} />
          <FadeIn className="mt-12 text-center">
            <Button href="/how-it-works" size="lg" iconRight={<ArrowRight size={18} />}>
              See the full walkthrough
            </Button>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
