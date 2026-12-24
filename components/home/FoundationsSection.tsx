"use client";

import { Users, LayoutGrid, Megaphone, Instagram, Facebook, Youtube, Linkedin, MessageSquare, ShieldCheck, Plug } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import SectionTag from "@/components/ui/SectionTag";

export default function FoundationsSection() {
  return (
    <>
      {/* Platform / SaaS foundations */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-brand-50 px-6 py-24">
        <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl" />
        <div className="relative mx-auto max-w-6xl">
          <FadeIn className="mx-auto max-w-2xl text-center">
            <SectionTag>The Platform</SectionTag>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Built like a platform, ready to scale with you
            </h2>
            <p className="mt-4 text-slate-500">
              From a solo broker to a multi-project developer — secure, organised and connected.
            </p>
          </FadeIn>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: ShieldCheck, title: "Isolated workspaces", desc: "Your data stays separate, per account." },
              { icon: Users, title: "Role-based access", desc: "Control what every team member can see and do." },
              { icon: LayoutGrid, title: "Multi-client workspaces", desc: "Agencies manage separate branding, billing and reporting." },
              { icon: Plug, title: "Connected channels", desc: "Social, ads and WhatsApp in one place." },
            ].map((f, i) => (
              <FadeIn key={f.title} delay={i * 0.08} className="h-full">
                <div className="group h-full rounded-2xl border border-white bg-white/80 p-6 shadow-card backdrop-blur transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:bg-white hover:shadow-popover">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
                    <f.icon size={22} />
                  </span>
                  <h3 className="mt-5 text-base font-semibold text-slate-900">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">{f.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.1} className="mt-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Integrates with
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              {[
                { icon: Facebook, label: "Facebook" },
                { icon: Instagram, label: "Instagram" },
                { icon: Youtube, label: "YouTube" },
                { icon: Linkedin, label: "LinkedIn" },
                { icon: Megaphone, label: "Meta & Google Ads" },
                { icon: MessageSquare, label: "WhatsApp Business" },
              ].map((c) => (
                <span
                  key={c.label}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-card transition hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand-700"
                >
                  <c.icon size={16} className="text-brand-600" /> {c.label}
                </span>
              ))}
            </div>
            <p className="mt-4 text-[11px] text-slate-400">
              Subject to each provider&apos;s API approval.
            </p>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
