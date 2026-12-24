"use client";

import { Building2, Home as HomeIcon, Landmark, HeartHandshake } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import SectionTag from "@/components/ui/SectionTag";

const builtForRealEstate = [
  { icon: Building2, label: "Builders & Developers", desc: "Launch projects and fill inventory faster" },
  { icon: HeartHandshake, label: "Brokers", desc: "Promote listings and close more deals" },
  { icon: HomeIcon, label: "Agencies", desc: "Run campaigns for every client in one place" },
  { icon: Landmark, label: "Commercial Realty", desc: "Reach investors and corporate tenants" },
];

export default function BuiltForSection() {
  return (
    <>
      {/* Built for Real Estate */}
      <section className="relative bg-brand-50/60 px-6 py-16">
        <div className="relative mx-auto max-w-6xl text-center">
          <SectionTag>Who We Serve</SectionTag>
          <h2 className="mt-5 text-2xl font-bold tracking-tight text-brand-900 md:text-3xl">
            Built for Real Estate
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {builtForRealEstate.map((a, i) => (
              <FadeIn key={a.label} delay={i * 0.08} className="h-full">
                <div className="group relative flex h-full cursor-pointer flex-col items-center gap-3 overflow-hidden rounded-2xl border border-brand-100 bg-white px-5 py-8 shadow-card transition-all duration-300 ease-out hover:-translate-y-2 hover:border-brand-400 hover:shadow-popover hover:ring-2 hover:ring-brand-200">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 transition-all duration-300 group-hover:rotate-3 group-hover:scale-110 group-hover:bg-brand-600 group-hover:text-white">
                    <a.icon size={24} />
                  </span>
                  <span className="text-base font-semibold text-brand-900">{a.label}</span>
                  <span className="text-xs leading-relaxed text-slate-500">{a.desc}</span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
