import {
  CheckCircle2,
  Sparkles,
  Share2,
  Megaphone,
  Magnet,
  Star,
  Building2,
  BarChart3,
  Bot,
  Target,
  Eye,
  ArrowRight,
  Hammer,
  UserRound,
  HeartHandshake,
  Briefcase,
  Landmark,
  TrendingUp,
} from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import Button from "@/components/ui/Button";

export const metadata = {
  title: "About",
  description: "Learn about ADVOBIT — the AI-powered marketing and growth platform built for real estate businesses.",
};


const solutions = [
  { icon: Sparkles, title: "AI Content Creation", desc: "Generate professional property advertisements, social media creatives, promotional videos, reels, brochures, captions and marketing campaigns using AI.", ai: true },
  { icon: Share2, title: "Social Media Management", desc: "Connect and manage your social media accounts from one dashboard. Plan, schedule, publish and monitor content across supported platforms." },
  { icon: Megaphone, title: "Digital Advertising", desc: "Create, manage and analyse Facebook, Instagram and Google advertising campaigns with AI-powered recommendations and performance insights." },
  { icon: Magnet, title: "AI Lead Generation", desc: "Capture, organise, qualify and manage leads from advertising campaigns, property websites and digital channels through an integrated CRM.", ai: true },
  { icon: Star, title: "Online Reputation Management", desc: "Monitor Google Business Profile reviews, understand customer sentiment, manage feedback and generate contextual responses with AI assistance." },
  { icon: Building2, title: "Property Marketing Management", desc: "Organise property inventories, create project-specific marketing materials, generate property landing pages and distribute digital marketing kits." },
  { icon: BarChart3, title: "Marketing Intelligence", desc: "Get consolidated marketing reports, campaign analytics, lead-source tracking, conversion insights and actionable AI recommendations." },
  { icon: Bot, title: "AI Marketing Agents", desc: "Use intelligent AI agents to plan campaigns, generate content, assist with customer communication and automate repetitive marketing activities with user-defined approvals.", ai: true },
];

const whoWeServe = [
  { icon: Hammer, label: "Real Estate Developers and Builders" },
  { icon: UserRound, label: "Individual Property Brokers" },
  { icon: HeartHandshake, label: "Channel Partners" },
  { icon: Briefcase, label: "Real Estate Consulting Firms" },
  { icon: Megaphone, label: "Property Marketing Agencies" },
  { icon: Landmark, label: "Commercial Real Estate Companies" },
  { icon: TrendingUp, label: "Property Investment Businesses" },
];

const whyUs = [
  "One platform for your complete marketing ecosystem.",
  "AI-powered content and creative production.",
  "Centralised multi-account social media management.",
  "Integrated advertising and lead management.",
  "Intelligent customer feedback and reputation monitoring.",
  "Data-driven marketing decisions.",
  "Scalable solutions for individual brokers and large enterprises.",
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white px-6 pb-20 pt-20">
        <div className="pointer-events-none absolute -left-32 -top-24 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-gold-200/50 blur-3xl" />
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />

        <FadeIn className="relative mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-brand-700 shadow-card">
            <Sparkles size={13} className="text-gold-500" /> About ADVOBIT
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 md:text-6xl">
            We Don&apos;t Just Market Properties.{" "}
            <span className="bg-gradient-to-r from-brand-600 to-gold-500 bg-clip-text text-transparent box-decoration-clone">
              We Fill Your Pipeline.
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            ADVOBIT is an AI-powered real estate marketing and growth platform designed to
            transform how real estate businesses create content, manage digital presence,
            advertise properties and generate leads.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-slate-500">
            We bring content creation, social media management, digital advertising, lead
            generation, reputation management and marketing analytics together in one
            intelligent workspace — whether you are a developer, broker, consultant or marketing
            agency.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/signup" size="lg" iconRight={<ArrowRight size={16} />}>
              Get Started
            </Button>
            <Button href="/features" size="lg" variant="outline">
              Explore Features
            </Button>
          </div>
        </FadeIn>
      </section>

      {/* Mission & Vision */}
      <section className="px-6 pb-20">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          {[
            { icon: Target, title: "Our Mission", text: "To make professional real estate marketing accessible, intelligent and effortless through artificial intelligence and automation." },
            { icon: Eye, title: "Our Vision", text: "To become a leading AI-powered marketing infrastructure platform for the real estate industry — create smarter, market better, grow faster." },
          ].map((c, i) => (
            <FadeIn key={c.title} delay={i * 0.1} className="h-full">
              <div className="group relative h-full overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-popover">
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-100/60 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
                <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white shadow-card">
                  <c.icon size={22} />
                </span>
                <h2 className="relative mt-5 text-xl font-semibold text-slate-900">{c.title}</h2>
                <p className="relative mt-3 text-sm leading-relaxed text-slate-600">{c.text}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Core features */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-brand-50 px-6 py-24">
        <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl" />
        <div className="relative mx-auto max-w-6xl">
          <FadeIn className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Our Core Features
            </h2>
            <p className="mt-4 text-slate-500">
              Eight connected tools that replace a scattered stack of apps.
            </p>
          </FadeIn>
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {solutions.map((s, i) => (
              <FadeIn key={s.title} delay={(i % 4) * 0.08} className="h-full">
                <div className="group flex h-full flex-col rounded-2xl border border-white bg-white/80 p-6 shadow-card backdrop-blur transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-brand-200 hover:bg-white hover:shadow-popover">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
                    <s.icon size={22} />
                  </span>
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-slate-900">{s.title}</h3>
                    {s.ai && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-gold-500/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-gold-600">
                        <Sparkles size={10} /> AI
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">{s.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Who we serve + Why */}
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
          <FadeIn>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
              Who We Serve
            </h2>
            <p className="mt-2 text-slate-500">Built for every kind of real estate business.</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {whoWeServe.map((w) => (
                <div
                  key={w.label}
                  className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3.5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-card-hover"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
                    <w.icon size={17} />
                  </span>
                  <span className="text-sm font-medium text-slate-700">{w.label}</span>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="relative h-full overflow-hidden rounded-3xl bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 p-8 md:p-10">
              <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-20 right-0 h-72 w-72 rounded-full bg-gold-500/25 blur-3xl" />
              <h2 className="relative text-2xl font-bold tracking-tight text-white md:text-3xl">
                Why ADVOBIT?
              </h2>
              <ul className="relative mt-7 space-y-4">
                {whyUs.map((w) => (
                  <li key={w} className="flex items-start gap-3 text-sm text-white/85">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-white" /> {w}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-50 px-6 py-24 text-center">
        <FadeIn className="mx-auto max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-4xl">
            ADVOBIT —{" "}
            <span className="bg-gradient-to-r from-brand-600 to-gold-500 bg-clip-text text-transparent box-decoration-clone">
              Create Smarter. Market Better. Grow Faster.
            </span>
          </h2>
          <p className="mt-4 text-slate-500">Ready to transform your real estate marketing?</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/signup" size="lg" iconRight={<ArrowRight size={16} />}>
              Get Started
            </Button>
            <Button href="/contact" size="lg" variant="outline">
              Talk to Us
            </Button>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
