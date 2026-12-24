import Image from "next/image";
import {
  Sparkles,
  CheckCircle2,
  Image as ImageIcon,
  Clapperboard,
  Mic,
  Languages,
  ArrowRight,
} from "lucide-react";
import SectionTag from "@/components/ui/SectionTag";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

export const metadata = {
  title: "AI Content Studio",
  description: "Generate property posters, reels, brochures and ad copy with AI — in Hindi, English and regional languages.",
};


const capabilities = [
  { icon: ImageIcon, title: "Posters & Banners", desc: "On-brand property posters generated from your listing details." },
  { icon: Clapperboard, title: "Reels & Shorts", desc: "Instagram Reels and YouTube Shorts from property photos and videos." },
  { icon: Mic, title: "AI Voiceovers", desc: "Natural voiceovers for walkthrough videos in multiple languages." },
  { icon: Languages, title: "Multi-language Captions", desc: "Captions, hashtags and ad copy in Hindi, English and regional languages." },
];

const contentTypes = [
  "Instagram Post", "Instagram Reel", "Facebook Post", "YouTube Short",
  "Property Advertisement", "Festival Creative", "Promotional Banner", "Brochure",
];

export default function AiContentStudioPage() {
  return (
    <div>
      <section className="bg-grid px-6 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionTag>
              <Sparkles size={13} /> AI Content Studio
            </SectionTag>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
              Premium property creatives, generated in minutes
            </h1>
            <p className="mt-4 text-slate-500">
              Select a property, choose a content type, and let AI produce
              on-brand posters, reels, brochures and ad copy — ready to review,
              edit and publish.
            </p>
            <ul className="mt-6 space-y-3">
              {["Design style & tone selection", "Caption, hashtag and ad-copy suggestions", "Regenerate, edit, download or schedule", "Save as draft or publish directly"].map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-brand-600" /> {f}
                </li>
              ))}
            </ul>
            <Button href="/dashboard/content-studio" className="mt-7" iconRight={<ArrowRight size={16} />}>
              Open Content Studio
            </Button>
          </div>

          <Card className="overflow-hidden p-0 shadow-card-hover">
            <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
              <span className="ml-3 text-xs font-medium text-slate-400">content-studio.advobit.com</span>
            </div>
            <div className="relative h-56 w-full">
              <Image
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop"
                alt="Property preview"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-5">
              <div className="flex flex-wrap gap-2">
                {contentTypes.slice(0, 4).map((t) => (
                  <Badge key={t} tone="brand">{t}</Badge>
                ))}
              </div>
              <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-2/3 rounded-full bg-brand-600" />
              </div>
              <p className="mt-2 text-xs text-slate-400">Generating reel — Skyline Residency 3BHK</p>
            </div>
          </Card>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-slate-900">Studio Capabilities</h2>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((c) => (
              <Card key={c.title} hover className="p-6 text-center">
                <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                  <c.icon size={19} />
                </span>
                <h3 className="mt-3 text-sm font-semibold text-slate-900">{c.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{c.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-2xl font-bold text-slate-900">Supported Content Types</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {contentTypes.map((t) => (
              <span key={t} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
