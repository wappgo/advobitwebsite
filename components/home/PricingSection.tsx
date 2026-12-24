"use client";

import { Sparkles, ArrowRight, Building2, UserRound, Zap, Check } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import Button from "@/components/ui/Button";
import SectionTag from "@/components/ui/SectionTag";
import Badge from "@/components/ui/Badge";

const pricingTeaser = [
  {
    name: "Starter",
    price: "₹999",
    tagline: "Individual Broker",
    featured: false,
    features: ["AI Content Studio", "1 social account", "Basic lead capture"],
  },
  {
    name: "Professional",
    price: "₹2,499",
    tagline: "Active Broker",
    featured: true,
    features: ["Everything in Starter", "Unlimited social accounts", "Ad campaign manager", "CRM & lead scoring"],
  },
  {
    name: "Business",
    price: "₹7,999",
    tagline: "Builder",
    featured: false,
    features: ["Everything in Professional", "Multi-project workspace", "Marketing intelligence"],
  },
];

export default function PricingSection() {
  return (
    <>
      {/* 11. Pricing teaser */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-brand-50 to-white px-6 py-24">
        <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-gold-200/50 blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          <FadeIn className="mx-auto max-w-2xl text-center">
            <SectionTag>Pricing Plans</SectionTag>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Simple,{" "}
              <span className="bg-gradient-to-r from-brand-600 to-gold-500 bg-clip-text text-transparent box-decoration-clone">
                transparent
              </span>{" "}
              pricing
            </h2>
            <p className="mt-4 text-slate-500">Plans for every stage of your real estate business.</p>
          </FadeIn>

          <div className="group/plans mt-16 grid items-stretch gap-6 sm:grid-cols-3 lg:gap-8">
            {pricingTeaser.map((p) => {
              const PlanIcon = p.name === "Starter" ? UserRound : p.name === "Professional" ? Zap : Building2;
              return (
                <FadeIn key={p.name} className="h-full">
                  <div
                    className={`group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl p-8 transition-all duration-300 ease-out hover:-translate-y-2 sm:group-hover/plans:[&:not(:hover)]:opacity-75 ${
                      p.featured
                        ? "border border-brand-400 bg-gradient-to-b from-brand-600 to-brand-800 text-white shadow-[0_24px_60px_-18px_rgba(37,99,235,0.6)] ring-1 ring-brand-300 hover:ring-2 hover:ring-brand-200 sm:-translate-y-4 sm:hover:-translate-y-6"
                        : "border border-slate-200 bg-white shadow-card hover:border-brand-400 hover:shadow-popover hover:ring-2 hover:ring-brand-200"
                    }`}
                  >
                    {p.featured && (
                      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/15 blur-3xl" />
                    )}

                    {p.featured && (
                      <Badge tone="brand" className="absolute right-5 top-5 bg-white text-brand-700">
                        <Sparkles size={11} className="mr-1" /> Most Popular
                      </Badge>
                    )}

                    <div className="relative flex items-center gap-3">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors duration-300 ${
                          p.featured
                            ? "bg-white/15 text-white"
                            : "bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white"
                        }`}
                      >
                        <PlanIcon size={20} />
                      </span>
                      <div>
                        <h3 className={`text-lg font-semibold leading-tight ${p.featured ? "text-white" : "text-slate-900"}`}>
                          {p.name}
                        </h3>
                        <p className={`text-xs ${p.featured ? "text-white/70" : "text-slate-500"}`}>
                          For {p.tagline.toLowerCase()}s
                        </p>
                      </div>
                    </div>

                    <div className="relative mt-7">
                      <div className={`text-5xl font-bold tracking-tight ${p.featured ? "text-white" : "text-slate-900"}`}>
                        {p.price}
                        <span className={`ml-1 text-sm font-normal ${p.featured ? "text-white/60" : "text-slate-400"}`}>
                          /month
                        </span>
                      </div>
                      <p className={`mt-1 text-xs ${p.featured ? "text-white/60" : "text-slate-400"}`}>Billed monthly</p>
                    </div>

                    <div className={`relative mt-6 h-px w-full ${p.featured ? "bg-white/20" : "bg-slate-200"}`} />

                    <ul className="relative mt-6 flex-1 space-y-3.5">
                      {p.features.map((f) => (
                        <li
                          key={f}
                          className={`flex items-start gap-3 text-sm ${p.featured ? "text-white/90" : "text-slate-600"}`}
                        >
                          <span
                            className={`mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full ${
                              p.featured ? "bg-white/20 text-white" : "bg-brand-50 text-brand-600"
                            }`}
                          >
                            <Check size={11} strokeWidth={3} />
                          </span>
                          {f}
                        </li>
                      ))}
                    </ul>

                    <Button
                      href="/subscription"
                      size="lg"
                      variant={p.featured ? "white" : "outline"}
                      className={`relative mt-8 w-full transition-colors duration-300 ${
                        p.featured
                          ? ""
                          : "group-hover:!border-brand-600 group-hover:!bg-brand-600 group-hover:!text-white"
                      }`}
                    >
                      Choose {p.name}
                    </Button>
                  </div>
                </FadeIn>
              );
            })}
          </div>

          <FadeIn className="mt-14 text-center">
            <Button href="/subscription" variant="outline" iconRight={<ArrowRight size={16} />}>
              Compare All Plans
            </Button>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
