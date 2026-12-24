import Link from "next/link";
import {
  Sparkles,
  Clapperboard,
  Share2,
  Megaphone,
  Magnet,
  Building2,
  Star,
  BarChart3,
  Bot,
  ArrowRight,
  PenTool,
  Send,
  Target,
  LineChart,
} from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import CtaBackdrop from "@/components/home/CtaBackdrop";
import Button from "@/components/ui/Button";

export const metadata = {
  title: "Features",
  description: "Content, social media, advertising, CRM, reputation and analytics — every tool a real estate business needs in one workspace.",
};


const features = [
  { icon: Sparkles, title: "AI Content Studio", desc: "Generate property posters, reels, brochures and ad copy with AI — in minutes, not days.", href: "/ai-content-studio", ai: true },
  { icon: Clapperboard, title: "AI Image & Video Generator", desc: "Turn property photos into walkthrough videos with AI voiceovers in Hindi, English and regional languages.", href: "/ai-content-studio", ai: true },
  { icon: Share2, title: "Social Media Management", desc: "Connect Facebook, Instagram, YouTube and LinkedIn and publish from one content calendar.", href: "/signup" },
  { icon: Megaphone, title: "Advertisement Manager", desc: "Run Meta and Google Ads with AI-generated creatives, targeting and budget optimisation.", href: "/signup" },
  { icon: Magnet, title: "Lead Generation & CRM", desc: "Capture, qualify and manage leads with a built-in CRM and WhatsApp integration.", href: "/signup" },
  { icon: Building2, title: "Property Marketing Hub", desc: "Manage your property inventory and generate landing pages, brochures and QR kits.", href: "/property-marketing" },
  { icon: Star, title: "Reputation Management", desc: "Monitor Google Business reviews and respond with AI-drafted, on-brand replies.", href: "/signup" },
  { icon: BarChart3, title: "Marketing Intelligence", desc: "A consolidated view of ROI, lead sources and campaign performance across channels.", href: "/signup" },
  { icon: Bot, title: "AI Marketing Agents", desc: "Delegate repetitive marketing workflows to AI agents, with approvals you control.", href: "/signup", ai: true },
];

const flow = [
  { icon: PenTool, title: "Create", desc: "Generate posters, reels and copy with AI." },
  { icon: Send, title: "Publish", desc: "Schedule across every social channel." },
  { icon: Target, title: "Advertise & Convert", desc: "Run ads and capture leads into your CRM." },
  { icon: LineChart, title: "Measure", desc: "Track ROI and optimise from one dashboard." },
];

const highlights = ["9 integrated tools", "Hindi, English & regional languages", "One dashboard"];

export default function FeaturesPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white px-6 pb-20 pt-20">
        <div className="pointer-events-none absolute -left-32 -top-24 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-gold-200/50 blur-3xl" />
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />

        <FadeIn className="relative mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-brand-700 shadow-card">
            <Sparkles size={13} className="text-gold-500" /> Our Features
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            One workspace for your entire{" "}
            <span className="bg-gradient-to-r from-brand-600 to-gold-500 bg-clip-text text-transparent box-decoration-clone">
              marketing ecosystem
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-slate-500">
            Every tool a real estate business needs to create, publish, advertise, convert and
            measure — built into a single platform.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            {highlights.map((h) => (
              <span
                key={h}
                className="rounded-full border border-slate-200 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-slate-600 shadow-card backdrop-blur"
              >
                {h}
              </span>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* Feature grid */}
      <section className="px-6 pb-24">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <FadeIn key={f.title} delay={(i % 3) * 0.08} className="h-full">
              <Link
                href={f.href}
                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-card transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-popover"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
                  <f.icon size={22} />
                </span>
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-semibold text-slate-900">{f.title}</h3>
                  {f.ai && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-gold-500/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-gold-600">
                      <Sparkles size={10} /> AI
                    </span>
                  )}
                </div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500">{f.desc}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
                  {f.href === "/signup" ? "Try it free" : "Learn more"}
                  <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* How it works together */}
      <section className="bg-slate-50 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <FadeIn className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Everything connected, end to end
            </h2>
            <p className="mt-4 text-slate-500">
              Each tool feeds the next, so nothing falls between spreadsheets and apps.
            </p>
          </FadeIn>
          <div className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="absolute left-[12%] right-[12%] top-7 hidden h-px bg-gradient-to-r from-brand-200 via-brand-400 to-brand-200 lg:block" />
            {flow.map((s, i) => (
              <FadeIn key={s.title} delay={i * 0.1} className="relative text-center">
                <span className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-popover">
                  <s.icon size={24} />
                </span>
                <h3 className="mt-5 text-base font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-1.5 text-sm text-slate-500">{s.desc}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24">
        <FadeIn className="relative mx-auto max-w-[77rem] overflow-hidden rounded-3xl text-center shadow-[0_30px_80px_-25px_rgba(9,30,63,0.6)]">
          <CtaBackdrop />

          <div className="relative px-8 py-14 md:px-16 md:py-16">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/90 backdrop-blur">
              <Sparkles size={13} /> All-in-one workspace
            </span>
            <h2 className="mx-auto mt-5 text-3xl font-bold tracking-tight text-white md:text-4xl">
              See it all{" "}
              <span className="bg-gradient-to-r from-brand-300 to-white bg-clip-text text-transparent box-decoration-clone">
                working together
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/70">
              Start a free trial and explore the complete workspace with your own property data.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                href="/signup"
                size="lg"
                variant="white"
                iconRight={<ArrowRight size={16} />}
              >
                Get Started
              </Button>
              <Button href="/subscription" size="lg" variant="outlineLight">
                View Pricing
              </Button>
            </div>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
