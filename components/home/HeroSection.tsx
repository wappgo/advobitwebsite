"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Building2, Users, Zap, Play, Layers } from "lucide-react";
import HeroVisual from "@/components/home/HeroVisual";
import Button from "@/components/ui/Button";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] } },
};

const heroStats = [
  { icon: Building2, value: "10,000+", label: "Property Listings" },
  { icon: Users, value: "2M+", label: "Qualified Leads" },
  { icon: Zap, value: "4+", label: "Marketing Channels" },
  { icon: Layers, value: "All-in-One", label: "Real Estate Growth" },
];

export default function HeroSection() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex overflow-hidden bg-gradient-to-br from-white via-brand-50/70 to-brand-100/60 lg:min-h-[calc(100vh-4.5rem)]">
        <svg
          className="pointer-events-none absolute bottom-0 left-0 h-44 w-full text-brand-200/25"
          viewBox="0 0 1440 180"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path d="M0 110 C 240 30, 480 30, 720 90 S 1200 170, 1440 70 L1440 180 L0 180 Z" />
        </svg>
        <div className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-brand-200/30 blur-3xl" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-4 px-6 py-16 lg:grid-cols-2 lg:py-24">
          <motion.div variants={container} initial="hidden" animate="show" className="relative flex flex-col">
            <motion.span
              variants={item}
              className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-100 px-4 py-2 text-sm font-semibold text-brand-900"
            >
              <Sparkles size={15} className="text-brand-600" /> AI-Powered Real Estate SaaS
            </motion.span>

            <motion.h1
              variants={item}
              className="mt-6 text-4xl font-bold leading-[1.3] tracking-tight text-brand-900 md:text-5xl md:leading-[1.3] lg:text-[3.375rem] lg:leading-[1.3]"
            >
              Real Estate Marketing,
              <br />
              Simplified by{" "}
              <span className="relative inline-block text-brand-600">
                ADVOBIT
                <svg
                  className="absolute -bottom-2 left-0 h-3 w-full text-brand-600"
                  viewBox="0 0 240 12"
                  preserveAspectRatio="none"
                  fill="none"
                >
                  <path d="M2 8 C 60 2, 150 2, 238 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
            </motion.h1>

            <motion.p variants={item} className="mt-8 max-w-lg text-lg leading-relaxed text-slate-600">
              Create stunning property content, manage social media, launch advertising campaigns,
              generate qualified leads and build your real estate brand — all powered by AI.
            </motion.p>

            <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/talk-to-sales" size="lg" iconRight={<ArrowRight size={18} />}>
                Talk to Sales
              </Button>
              <Button
                href="/how-it-works"
                variant="outline"
                size="lg"
                icon={<Play size={16} />}
                              >
                See how it works
              </Button>
            </motion.div>

            <motion.div variants={item} className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 sm:flex sm:items-center sm:gap-0">
              {heroStats.map((st, i) => (
                <div
                  key={st.label}
                  className={`flex items-center gap-2.5 whitespace-nowrap sm:px-4 ${i === 0 ? "sm:pl-0" : "sm:border-l sm:border-slate-200"}`}
                >
                  <st.icon size={26} strokeWidth={1.6} className="shrink-0 text-brand-900" />
                  <div className="leading-tight">
                    <div className="text-base font-bold text-brand-900">{st.value}</div>
                    <div className="text-xs text-slate-500">{st.label}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <HeroVisual />
          </motion.div>
        </div>
      </section>
    </>
  );
}
