"use client";

import { FormEvent, useState } from "react";
import Button from "@/components/ui/Button";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  Sparkles,
  Send,
  Clock,
  CalendarCheck,
  Rocket,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";

const perks = [
  { icon: CalendarCheck, title: "Personalised demo", desc: "See ADVOBIT working with your own projects and listings." },
  { icon: Sparkles, title: "The right plan for you", desc: "Honest advice on what you actually need, from solo broker to multi-project builder." },
  { icon: Rocket, title: "Smooth onboarding", desc: "We help you connect channels and get your first campaign live." },
  { icon: Clock, title: "Fast reply", desc: "Our team typically replies within one business day." },
];

const roles = [
  "Real Estate Developer / Builder",
  "Individual Property Broker",
  "Channel Partner",
  "Real Estate Consulting Firm",
  "Property Marketing Agency",
  "Commercial Real Estate Company",
  "Property Investment Business",
  "Other",
];

const teamSizes = ["Just me", "2 – 10", "11 – 50", "50+"];

const interests = [
  "AI Content Studio",
  "Social Media Management",
  "Advertisement Manager",
  "Lead Generation & CRM",
  "Property Marketing Hub",
  "Reputation Management",
  "Marketing Intelligence",
  "AI Marketing Agents",
];

const inputCls =
  "mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50/60 px-4 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-400 focus:bg-white focus:ring-4 focus:ring-brand-100";
const labelCls = "text-sm font-medium text-slate-700";

export default function TalkToSalesPage() {
  const [submitted, setSubmitted] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);
  const [team, setTeam] = useState(teamSizes[0]);

  const toggle = (i: string) =>
    setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white px-6 py-16 md:py-20">
      <div className="pointer-events-none absolute -left-32 -top-24 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 top-40 h-96 w-96 rounded-full bg-gold-200/50 blur-3xl" />
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />

      <div className="relative mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-5">
        {/* Left: pitch */}
        <FadeIn className="lg:col-span-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-brand-700 shadow-card">
            <MessageCircle size={13} /> Talk to Sales
          </span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Let&apos;s grow your
            <br />
            <span className="whitespace-nowrap bg-gradient-to-r from-brand-600 to-gold-500 bg-clip-text text-transparent box-decoration-clone">
              real estate business
            </span>
          </h1>
          <p className="mt-4 text-slate-500">
            Tell us a little about your business and our team will show you how ADVOBIT can handle
            your content, social media, ads and leads in one place.
          </p>

          <ul className="mt-8 space-y-4">
            {perks.map((p) => (
              <li key={p.title} className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white shadow-card">
                  <p.icon size={20} />
                </span>
                <div>
                  <div className="text-sm font-semibold text-slate-900">{p.title}</div>
                  <div className="text-sm text-slate-500">{p.desc}</div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8 space-y-3 rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-card backdrop-blur">
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">Prefer to reach us directly?</div>
            <div className="flex items-center gap-3 text-sm text-slate-700">
              <Mail size={16} className="text-brand-600" /> hello@advobit.com
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-700">
              <Phone size={16} className="text-brand-600" /> +91 90000 00000
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-700">
              <MapPin size={16} className="text-brand-600" /> Indore, Madhya Pradesh, India
            </div>
          </div>
        </FadeIn>

        {/* Right: form */}
        <FadeIn delay={0.1} className="lg:col-span-3">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-popover sm:p-9">
            {submitted ? (
              <div className="py-10 text-center">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                  <CheckCircle2 size={34} />
                </span>
                <h2 className="mt-6 text-2xl font-bold text-slate-900">Thanks, we&apos;ve got your request</h2>
                <p className="mx-auto mt-3 max-w-md text-slate-500">
                  Our sales team will get back to you shortly — usually within one business day.
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Button href="/features" iconRight={<ArrowRight size={16} />}>
                    Explore Features
                  </Button>
                  <Button href="/subscription" variant="outline">
                    View Pricing
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit}>
                <h2 className="text-xl font-bold text-slate-900">Tell us about your business</h2>
                <p className="mt-1 text-sm text-slate-500">Takes less than a minute.</p>

                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelCls}>Full name *</label>
                    <input required type="text" placeholder="Your name" className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Work email *</label>
                    <input required type="email" placeholder="you@company.com" className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Phone / WhatsApp *</label>
                    <input required type="tel" placeholder="+91" className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Company</label>
                    <input type="text" placeholder="Your company / agency" className={inputCls} />
                  </div>
                </div>

                <div className="mt-5">
                  <label className={labelCls}>I am a *</label>
                  <select required defaultValue="" className={inputCls}>
                    <option value="" disabled>
                      Select your business type
                    </option>
                    {roles.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </div>

                <div className="mt-5">
                  <label className={labelCls}>Team size</label>
                  <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {teamSizes.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTeam(t)}
                        className={`rounded-lg border px-3 py-2 text-sm font-medium transition ${
                          team === t
                            ? "border-brand-600 bg-brand-600 text-white shadow-card"
                            : "border-slate-200 bg-white text-slate-600 hover:border-brand-300 hover:text-brand-700"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5">
                  <label className={labelCls}>What are you interested in?</label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {interests.map((i) => {
                      const on = picked.includes(i);
                      return (
                        <button
                          key={i}
                          type="button"
                          onClick={() => toggle(i)}
                          className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                            on
                              ? "border-brand-600 bg-brand-50 text-brand-700"
                              : "border-slate-200 bg-white text-slate-600 hover:border-brand-300"
                          }`}
                        >
                          {on && "✓ "}
                          {i}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5">
                  <label className={labelCls}>Anything else we should know?</label>
                  <textarea
                    rows={3}
                    placeholder="Your goals, number of projects, timelines..."
                    className={`${inputCls} resize-none`}
                  />
                </div>

                <Button type="submit" size="lg" className="mt-7 w-full" iconRight={<Send size={16} />}>
                  Talk to Sales
                </Button>
                <p className="mt-3 text-center text-xs text-slate-400">
                  We&apos;ll only use your details to get in touch about ADVOBIT.
                </p>
              </form>
            )}
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
