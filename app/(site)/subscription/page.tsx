"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import SectionTag from "@/components/ui/SectionTag";

type Plan = {
  name: string;
  tagline: string;
  monthly: number | null;
  features: string[];
  highlighted?: boolean;
  cta: string;
};

const plans: Plan[] = [
  {
    name: "Starter",
    tagline: "Individual Broker",
    monthly: 999,
    features: [
      "AI content studio (limited credits)",
      "1 social media account per platform",
      "Basic content calendar",
      "Lead capture form",
      "Email support",
    ],
    cta: "Start Free Trial",
  },
  {
    name: "Professional",
    tagline: "Active Broker",
    monthly: 2499,
    features: [
      "Full AI Content Studio",
      "Connect up to 5 social accounts",
      "AI advertisement manager",
      "Lead generation & CRM",
      "Reputation management",
      "Priority support",
    ],
    highlighted: true,
    cta: "Start Free Trial",
  },
  {
    name: "Business",
    tagline: "Builder",
    monthly: 7999,
    features: [
      "Everything in Professional",
      "Unlimited social accounts",
      "Property marketing hub",
      "AI marketing intelligence",
      "Multi-project management",
      "Dedicated account manager",
    ],
    cta: "Start Free Trial",
  },
  {
    name: "Enterprise",
    tagline: "Large Developer",
    monthly: null,
    features: [
      "Everything in Business",
      "Custom AI marketing agents",
      "White-label agency portal",
      "Competitor intelligence",
      "Custom integrations & SLA",
    ],
    cta: "Contact Sales",
  },
];

export default function SubscriptionPage() {
  const [yearly, setYearly] = useState(false);

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white px-6 pb-14 pt-20">
        <div className="mx-auto max-w-3xl text-center">
          <SectionTag>Simple, Transparent Pricing</SectionTag>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Plans for every real estate{" "}
            <span className="gradient-text">professional</span>
          </h1>
          <p className="mt-4 text-slate-500">
            Advertising spend, premium AI video credits and certain third-party
            services are billed separately.
          </p>

          <div className="mt-8 inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 shadow-card">
            <button
              onClick={() => setYearly(false)}
              className={`rounded-md px-5 py-2 text-sm font-medium transition ${
                !yearly ? "bg-brand-900 text-white" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`rounded-md px-5 py-2 text-sm font-medium transition ${
                yearly ? "bg-brand-900 text-white" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              Yearly <span className="text-xs opacity-80">(save 15%)</span>
            </button>
          </div>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => {
            const price = plan.monthly
              ? yearly
                ? Math.round(plan.monthly * 0.85)
                : plan.monthly
              : null;

            return (
              <div
                key={plan.name}
                className={`relative rounded-2xl border bg-white p-8 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-popover ${
                  plan.highlighted
                    ? "border-brand-400 ring-2 ring-brand-200"
                    : "border-slate-200 hover:border-brand-300"
                }`}
              >
                {plan.highlighted && (
                  <Badge tone="brand" className="absolute -top-3 left-1/2 -translate-x-1/2 shadow-card">
                    Most Popular
                  </Badge>
                )}

                <h3 className="text-lg font-semibold text-slate-900">{plan.name}</h3>
                <p className="text-sm text-slate-500">{plan.tagline}</p>

                <div className="mt-6">
                  {price ? (
                    <>
                      <span className="text-4xl font-bold text-slate-900">₹{price}</span>
                      <span className="text-sm text-slate-500">/month</span>
                    </>
                  ) : (
                    <span className="text-3xl font-bold text-slate-900">Custom</span>
                  )}
                </div>

                <Button
                  href={plan.monthly ? "/signup" : "/talk-to-sales"}
                  variant={plan.highlighted ? "primary" : "outline"}
                  className="mt-6 w-full"
                >
                  {plan.cta}
                </Button>

                <ul className="mt-8 space-y-3 text-sm text-slate-600">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-brand-600" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-slate-500">
          Need a multi-client agency plan?{" "}
          <span className="font-medium text-brand-600">Agency — Multi-client platform</span>{" "}
          is available with custom pricing for marketing agencies serving multiple
          real estate businesses.
        </p>
      </section>
    </div>
  );
}
