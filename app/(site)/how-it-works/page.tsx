import type { ReactNode } from "react";
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Building2,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
  MessageSquare,
  Megaphone,
  CalendarDays,
  Magnet,
  TrendingUp,
  Plug,
  PenTool,
  Send,
  LineChart,
} from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import CtaBackdrop from "@/components/home/CtaBackdrop";
import Button from "@/components/ui/Button";

export const metadata = {
  title: "How It Works",
  description: "From connecting your workspace to closing leads — see how ADVOBIT works in four simple steps.",
};


function MockWindow({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-popover">
      <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
        <span className="ml-3 truncate text-xs font-medium text-slate-400">{title}</span>
        <span className="ml-auto rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500">
          Sample
        </span>
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

/* ---------- Step visuals ---------- */

function ConnectVisual() {
  const accounts = [
    { icon: Facebook, name: "Facebook" },
    { icon: Instagram, name: "Instagram" },
    { icon: Youtube, name: "YouTube" },
    { icon: Linkedin, name: "LinkedIn" },
    { icon: Megaphone, name: "Meta & Google Ads" },
    { icon: MessageSquare, name: "WhatsApp Business" },
  ];
  return (
    <MockWindow title="app.advobit.com / workspace">
      <div className="flex items-center gap-3 rounded-xl border border-brand-200 bg-brand-50/60 p-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600 text-white">
          <Building2 size={18} />
        </span>
        <div>
          <div className="text-sm font-semibold text-slate-900">Skyline Residency — 3BHK</div>
          <div className="text-xs text-slate-500">Property added to inventory</div>
        </div>
        <CheckCircle2 size={18} className="ml-auto text-emerald-500" />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2.5">
        {accounts.map((a) => (
          <div key={a.name} className="flex items-center gap-2.5 rounded-lg border border-slate-200 px-3 py-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-slate-50 text-brand-600">
              <a.icon size={15} />
            </span>
            <div className="min-w-0">
              <div className="truncate text-xs font-semibold text-slate-800">{a.name}</div>
              <div className="flex items-center gap-1 text-[10px] text-emerald-600">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Connected
              </div>
            </div>
          </div>
        ))}
      </div>
    </MockWindow>
  );
}

function GenerateVisual() {
  return (
    <MockWindow title="content-studio.advobit.com">
      <div className="flex items-center gap-2.5 rounded-xl border border-brand-200 bg-brand-50/60 px-3.5 py-3">
        <Sparkles size={16} className="shrink-0 text-brand-600" />
        <p className="text-xs font-medium text-slate-700">Diwali reel for Skyline Residency 3BHK, in Hindi</p>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {[
          { label: "Instagram Reel", tone: "from-brand-600 to-brand-400" },
          { label: "Facebook Post", tone: "from-brand-500 to-brand-300" },
          { label: "Brochure", tone: "from-brand-700 to-brand-500" },
        ].map((o) => (
          <div key={o.label} className="overflow-hidden rounded-xl border border-slate-200">
            <div className={`flex h-24 items-center justify-center bg-gradient-to-br ${o.tone}`}>
              <Sparkles size={22} className="text-white/90" />
            </div>
            <div className="px-2 py-2 text-center text-[11px] font-medium text-slate-600">{o.label}</div>
          </div>
        ))}
      </div>
      <div className="mt-4 space-y-2 rounded-xl bg-slate-50 p-3.5">
        <div className="text-[11px] font-semibold text-slate-700">AI caption</div>
        <div className="h-2 w-11/12 rounded-full bg-slate-200" />
        <div className="h-2 w-8/12 rounded-full bg-slate-200" />
        <div className="flex gap-1.5 pt-1">
          {["#NewLaunch", "#3BHK", "#Diwali"].map((t) => (
            <span key={t} className="rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-medium text-brand-700">
              {t}
            </span>
          ))}
        </div>
      </div>
    </MockWindow>
  );
}

function PublishVisual() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const posts: Record<string, { icon: typeof Instagram; label: string }[]> = {
    Mon: [{ icon: Instagram, label: "Reel" }],
    Tue: [{ icon: Facebook, label: "Post" }],
    Wed: [{ icon: Instagram, label: "Story" }, { icon: Linkedin, label: "Post" }],
    Thu: [{ icon: Youtube, label: "Short" }],
    Fri: [{ icon: Instagram, label: "Reel" }],
  };
  return (
    <MockWindow title="app.advobit.com / calendar">
      <div className="grid grid-cols-5 gap-2">
        {days.map((d) => (
          <div key={d} className="rounded-lg border border-slate-200 p-2">
            <div className="text-[10px] font-semibold text-slate-400">{d}</div>
            <div className="mt-2 space-y-1.5">
              {posts[d].map((p, i) => (
                <div key={i} className="flex items-center gap-1 rounded-md bg-brand-50 px-1.5 py-1 text-[10px] font-medium text-brand-700">
                  <p.icon size={10} /> {p.label}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-xl border border-slate-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <Megaphone size={15} className="text-brand-600" /> Meta Ads campaign
          </div>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">Live</span>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-brand-600 to-brand-400" />
        </div>
        <div className="mt-1.5 text-[11px] text-slate-500">Budget used · AI-optimised targeting</div>
      </div>
    </MockWindow>
  );
}

function ConvertVisual() {
  const cols = [
    { name: "New", leads: ["Rohit S.", "Anita M."] },
    { name: "Contacted", leads: ["Vikram P."] },
    { name: "Site visit", leads: ["Neha K."] },
  ];
  return (
    <MockWindow title="app.advobit.com / leads">
      <div className="grid grid-cols-3 gap-2.5">
        {cols.map((c) => (
          <div key={c.name} className="rounded-xl bg-slate-50 p-2.5">
            <div className="text-[11px] font-semibold text-slate-500">{c.name}</div>
            <div className="mt-2 space-y-2">
              {c.leads.map((l) => (
                <div key={l} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2 py-2 shadow-card">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-100 text-[10px] font-bold text-brand-700">
                    {l[0]}
                  </span>
                  <span className="truncate text-[11px] font-medium text-slate-700">{l}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {[
          { k: "Leads", v: "1,248" },
          { k: "Cost / Lead", v: "₹182" },
          { k: "ROI", v: "3.4x" },
        ].map((m) => (
          <div key={m.k} className="rounded-xl border border-slate-200 p-3">
            <div className="text-[11px] text-slate-500">{m.k}</div>
            <div className="mt-0.5 text-lg font-bold text-slate-900">{m.v}</div>
          </div>
        ))}
      </div>
    </MockWindow>
  );
}

const steps = [
  {
    num: "01",
    icon: Plug,
    title: "Connect Your Workspace",
    desc: "Set up once. Add your properties and connect the channels you already use — everything lives in one workspace from day one.",
    points: [
      "Add properties and project details to your inventory",
      "Connect Facebook, Instagram, YouTube and LinkedIn",
      "Link Meta & Google Ads and WhatsApp Business",
      "Invite your team with role-based access",
    ],
    visual: <ConnectVisual />,
  },
  {
    num: "02",
    icon: PenTool,
    title: "Generate AI Content",
    desc: "Describe what you want to promote. AI turns it into ready-to-use creatives tailored to each project, in the language your buyers speak.",
    points: [
      "Posters, reels, brochures and ad copy from a single prompt",
      "Hindi, English and regional languages",
      "Captions and hashtags written for each platform",
      "Review and tweak before anything goes live",
    ],
    visual: <GenerateVisual />,
  },
  {
    num: "03",
    icon: Send,
    title: "Publish & Promote",
    desc: "Plan your content on one calendar and put budget behind what matters — across social and paid channels, without switching tools.",
    points: [
      "Schedule posts across every connected channel",
      "Launch Meta and Google Ads with AI-optimised targeting",
      "Manage multiple projects, or multiple clients as an agency",
      "Track what is live in one place",
    ],
    visual: <PublishVisual />,
  },
  {
    num: "04",
    icon: LineChart,
    title: "Convert & Measure",
    desc: "Every enquiry lands in your CRM. Qualify leads, follow up faster, and see exactly which channels and creatives bring results.",
    points: [
      "Capture leads from ads, websites and WhatsApp",
      "Qualify and manage leads in the built-in CRM",
      "Track lead sources, cost per lead and ROI",
      "Get AI recommendations for your next campaign",
    ],
    visual: <ConvertVisual />,
  },
];

export default function HowItWorksPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white px-6 pb-14 pt-20">
        <FadeIn className="relative mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-brand-700 shadow-card">
            <Sparkles size={13} /> How It Works
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            From listing to closed lead in{" "}
            <span className="gradient-text">four simple steps</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-slate-500">
            ADVOBIT brings content, social media, advertising and lead management into one
            workflow. Here is what it looks like, from setup to results.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              href="/talk-to-sales"
              size="lg"
              iconRight={<ArrowRight size={16} />}
            >
              Talk to Sales
            </Button>
            <Button href="/features" variant="outline" size="lg">
              Explore Features
            </Button>
          </div>
        </FadeIn>

        <FadeIn delay={0.1} className="relative mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
          {steps.map((s) => (
            <a
              key={s.num}
              href={`#step-${s.num}`}
              className="group flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4 py-2.5 shadow-card transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-card-hover"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-600 text-[11px] font-bold text-white">
                {s.num}
              </span>
              <span className="truncate text-xs font-semibold text-slate-700 group-hover:text-brand-700">
                {s.title.split(" ")[0]}
              </span>
            </a>
          ))}
        </FadeIn>
      </section>

      {/* Steps timeline */}
      <section className="px-6 py-16 md:py-24">
        <div className="relative mx-auto max-w-6xl">
          <div className="absolute bottom-0 left-6 top-0 w-px bg-gradient-to-b from-brand-200 via-brand-400 to-brand-200 lg:left-1/2" />

          <div className="space-y-20 md:space-y-28">
            {steps.map((s, i) => {
              const flip = i % 2 === 1;
              return (
                <div key={s.num} id={`step-${s.num}`} className="relative scroll-mt-28 pl-16 lg:pl-0">
                  <span className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-bold text-white shadow-popover ring-8 ring-white lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2">
                    {s.num}
                  </span>

                  <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-24">
                    <FadeIn className={flip ? "lg:order-2" : ""}>
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                        <s.icon size={22} />
                      </span>
                      <h2 className="mt-5 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
                        {s.title}
                      </h2>
                      <p className="mt-3 text-slate-500">{s.desc}</p>
                      <ul className="mt-6 space-y-3">
                        {s.points.map((p) => (
                          <li key={p} className="flex items-start gap-3 text-sm text-slate-700">
                            <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-brand-600" /> {p}
                          </li>
                        ))}
                      </ul>
                    </FadeIn>

                    <FadeIn delay={0.1} className={flip ? "lg:order-1" : ""}>
                      {s.visual}
                    </FadeIn>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <p className="mx-auto mt-12 max-w-2xl text-center text-xs text-slate-400">
          Screens shown are illustrative samples. Channel integrations are subject to each provider&apos;s API approval.
        </p>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24">
        <FadeIn className="relative mx-auto max-w-[77rem] overflow-hidden rounded-3xl bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 px-8 py-16 text-center">
          <CtaBackdrop />
          <span className="relative mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white">
            <TrendingUp size={22} />
          </span>
          <h2 className="relative mt-5 text-3xl font-bold tracking-tight text-white md:text-4xl">
            Ready to see it with your own listings?
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-white/75">
            Talk to our team for a walkthrough, or start a free trial and explore the workspace yourself.
          </p>
          <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              href="/talk-to-sales"
              size="lg"
              variant="white"
              iconRight={<ArrowRight size={16} />}
            >
              Talk to Sales
            </Button>
            <Button href="/signup" size="lg" variant="outlineLight">
              Get Started
            </Button>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
