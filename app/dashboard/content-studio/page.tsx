"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  Sparkles,
  Instagram,
  Facebook,
  Youtube,
  Megaphone,
  CalendarDays,
  FileText,
  Clapperboard,
  Image as ImageIcon,
  Loader2,
  Edit3,
  RefreshCw,
  Download,
  Share2,
  X,
  Plus,
  Clock,
  CheckCircle2,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import PageHeader from "@/components/dashboard/PageHeader";

type ContentType =
  | "Instagram Post"
  | "Instagram Reel"
  | "Facebook Post"
  | "YouTube Short"
  | "Property Advertisement"
  | "Festival Creative"
  | "Promotional Banner"
  | "Brochure";

const properties = [
  "Skyline Residency — 3BHK",
  "Riverfront Towers — 2BHK",
  "Premium Villas",
  "Commercial Space — Indore Business Park",
];

const contentTypes: { label: ContentType; icon: typeof Instagram }[] = [
  { label: "Instagram Post", icon: Instagram },
  { label: "Instagram Reel", icon: Clapperboard },
  { label: "Facebook Post", icon: Facebook },
  { label: "YouTube Short", icon: Youtube },
  { label: "Property Advertisement", icon: Megaphone },
  { label: "Festival Creative", icon: Sparkles },
  { label: "Promotional Banner", icon: ImageIcon },
  { label: "Brochure", icon: FileText },
];

const designStyles = ["Modern Minimal", "Luxury Elegant", "Bold & Vibrant", "Festive"];
const languages = ["English", "Hindi", "Hinglish", "Marathi"];
const tones = ["Professional", "Friendly", "Luxury", "Urgent"];

const unsplashIds = [
  "photo-1600596542815-ffad4c1539a9",
  "photo-1512917774080-9991f1c4c750",
  "photo-1600585154340-be6161a56a0c",
  "photo-1545324418-cc1a3fa10c00",
];

function imgUrl(id: string) {
  return `https://images.unsplash.com/${id}?q=80&w=800&auto=format&fit=crop`;
}

function aspectFor(type: ContentType): string {
  switch (type) {
    case "Instagram Reel":
    case "YouTube Short":
      return "aspect-[9/16] max-w-[260px]";
    case "Brochure":
    case "Promotional Banner":
      return "aspect-[16/9]";
    default:
      return "aspect-square max-w-[420px]";
    }
}

const recentGenerations = [
  { id: unsplashIds[0], type: "Instagram Post", time: "2h ago" },
  { id: unsplashIds[1], type: "Reel", time: "5h ago" },
  { id: unsplashIds[2], type: "Banner", time: "1d ago" },
  { id: unsplashIds[3], type: "Brochure", time: "2d ago" },
];

const recommendations = [
  "Pair this with a carousel post showing the floor plan and amenities for higher engagement.",
  "Best time to post for this audience segment is 6–8 PM IST on weekdays.",
  "Add a limited-time offer badge — festive creatives convert 22% better with urgency cues.",
];

export default function ContentStudioPage() {
  const [property, setProperty] = useState(properties[0]);
  const [contentType, setContentType] = useState<ContentType>("Instagram Post");
  const [style, setStyle] = useState(designStyles[0]);
  const [language, setLanguage] = useState(languages[0]);
  const [tone, setTone] = useState(tones[0]);
  const [prompt, setPrompt] = useState("");

  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [creativeImg, setCreativeImg] = useState(unsplashIds[0]);

  const [caption, setCaption] = useState("");
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");

  const [toast, setToast] = useState<string | null>(null);
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [schedDate, setSchedDate] = useState("");
  const [schedTime, setSchedTime] = useState("");
  const [schedPlatform, setSchedPlatform] = useState("Instagram");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  };

  const propSlug = useMemo(
    () => property.split(" — ")[0].replace(/\s+/g, ""),
    [property]
  );

  function handleGenerate() {
    setGenerating(true);
    setGenerated(false);
    setTimeout(() => {
      const pick = unsplashIds[Math.floor(Math.random() * unsplashIds.length)];
      setCreativeImg(pick);
      setCaption(
        `Discover your dream home at ${property.split(" — ")[0]}! ${
          tone === "Luxury"
            ? "Where elegance meets comfort — an address that speaks for itself."
            : tone === "Urgent"
            ? "Limited units left — book your site visit today before it's gone!"
            : tone === "Friendly"
            ? "Come see why so many families are choosing this as their next home."
            : "Thoughtfully designed spaces built for modern living."
        } ${language === "Hindi" ? "अभी संपर्क करें।" : language === "Hinglish" ? "Abhi contact karein for best deals!" : ""}`
      );
      setHashtags([
        "#RealEstateIndore",
        `#${propSlug}`,
        "#DreamHome",
        "#ADVOBIT",
        `#${contentType.replace(/\s+/g, "")}`,
      ]);
      setGenerating(false);
      setGenerated(true);
    }, 1500);
  }

  function removeTag(tag: string) {
    setHashtags((h) => h.filter((t) => t !== tag));
  }

  function addTag() {
    const t = tagInput.trim();
    if (!t) return;
    const formatted = t.startsWith("#") ? t : `#${t}`;
    if (!hashtags.includes(formatted)) setHashtags((h) => [...h, formatted]);
    setTagInput("");
  }

  const aspect = aspectFor(contentType);

  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Content Studio"
        description="Generate on-brand social and marketing creatives in seconds."
        actions={
          <Button variant="outline" size="md" icon={<CalendarDays size={16} />} href="/dashboard/calendar">
            View Calendar
          </Button>
        }
      />

      <div className="grid gap-5 lg:grid-cols-[300px_1fr_300px]">
        {/* LEFT PANEL */}
        <div className="space-y-4 lg:sticky lg:top-5 lg:self-start">
          <Card className="p-5">
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">Property / Project</label>
            <select
              value={property}
              onChange={(e) => setProperty(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
            >
              {properties.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>

            <label className="mb-1.5 mt-4 block text-xs font-semibold text-slate-700">Content Type</label>
            <div className="grid grid-cols-2 gap-2">
              {contentTypes.map(({ label, icon: Icon }) => {
                const active = contentType === label;
                return (
                  <button
                    key={label}
                    onClick={() => setContentType(label)}
                    className={`flex flex-col items-start gap-1.5 rounded-lg border px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                      active
                        ? "border-brand-600 bg-brand-50 text-brand-700"
                        : "border-slate-200 bg-white text-slate-600 hover:border-brand-300"
                    }`}
                  >
                    <Icon size={15} />
                    <span className="leading-tight">{label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">Design Style</label>
                <select
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
                >
                  {designStyles.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">Language</label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
                >
                  {languages.map((l) => (
                    <option key={l}>{l}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">Tone</label>
                <select
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
                >
                  {tones.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>

            <label className="mb-1.5 mt-4 block text-xs font-semibold text-slate-700">Prompt</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={3}
              placeholder="e.g. Highlight the clubhouse, swimming pool and festive discount for Skyline Residency"
              className="w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
            />

            <Button
              variant="primary"
              size="md"
              className="mt-4 w-full"
              icon={generating ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
              disabled={generating}
              onClick={handleGenerate}
            >
              {generating ? "Generating…" : "Generate"}
            </Button>
          </Card>

          <Card className="p-4">
            <h3 className="mb-2 text-xs font-semibold text-slate-700">Recent Generations</h3>
            <div className="grid grid-cols-2 gap-2">
              {recentGenerations.map((r, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setCreativeImg(r.id);
                    setGenerated(true);
                  }}
                  className="group relative overflow-hidden rounded-lg border border-slate-200 text-left"
                >
                  <div className="relative h-16 w-full">
                    <Image src={imgUrl(r.id)} alt={r.type} fill className="object-cover transition-transform group-hover:scale-105" />
                  </div>
                  <div className="absolute bottom-1 left-1">
                    <Badge tone="default" className="bg-white/90">{r.type}</Badge>
                  </div>
                  <div className="absolute right-1 top-1 rounded bg-black/40 px-1 text-[10px] text-white">{r.time}</div>
                </button>
              ))}
            </div>
          </Card>
        </div>

        {/* CENTER PREVIEW */}
        <div className="space-y-4">
          <Card className="flex flex-col items-center p-6">
            <div className={`relative w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50 ${aspect}`}>
              {generating && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <Loader2 size={28} className="animate-spin text-brand-600" />
                  <span className="text-xs font-medium text-slate-400">Generating your creative…</span>
                  <div className="absolute inset-0 animate-pulse bg-slate-100" style={{ zIndex: -1 }} />
                </div>
              )}
              {!generating && generated && (
                <Image src={imgUrl(creativeImg)} alt="Generated creative" fill className="object-cover" />
              )}
              {!generating && !generated && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-slate-400">
                  <ImageIcon size={28} />
                  <span className="text-xs">Your {contentType.toLowerCase()} preview will appear here</span>
                </div>
              )}
            </div>

            {generated && !generating && (
              <div className="mt-5 flex w-full flex-wrap items-center justify-center gap-2">
                <Button variant="outline" size="sm" icon={<Edit3 size={14} />} onClick={() => showToast("Opening editor…")}>
                  Edit
                </Button>
                <Button variant="outline" size="sm" icon={<RefreshCw size={14} />} onClick={handleGenerate}>
                  Regenerate
                </Button>
                <Button variant="outline" size="sm" icon={<Download size={14} />} onClick={() => showToast("Download started")}>
                  Download
                </Button>
                <Button variant="outline" size="sm" icon={<CheckCircle2 size={14} />} onClick={() => showToast("Draft saved")}>
                  Save as Draft
                </Button>
                <Button variant="primary" size="sm" icon={<Share2 size={14} />} onClick={() => setScheduleOpen(true)}>
                  Schedule Post
                </Button>
              </div>
            )}
          </Card>
        </div>

        {/* RIGHT PANEL */}
        <div className="space-y-4 lg:sticky lg:top-5 lg:self-start">
          <Card className="p-5">
            <h3 className="mb-3 text-sm font-semibold text-slate-900">AI Suggestions</h3>
            {!generated && !generating && (
              <div className="rounded-lg border border-dashed border-slate-200 p-6 text-center text-xs text-slate-400">
                Generate content to see AI suggestions here.
              </div>
            )}
            {generating && (
              <div className="space-y-2">
                <div className="h-3 w-full animate-pulse rounded bg-slate-100" />
                <div className="h-3 w-5/6 animate-pulse rounded bg-slate-100" />
                <div className="h-3 w-2/3 animate-pulse rounded bg-slate-100" />
              </div>
            )}
            {generated && !generating && (
              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">Caption</label>
                  <textarea
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    rows={5}
                    className="w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">Hashtags</label>
                  <div className="flex flex-wrap gap-1.5">
                    {hashtags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 rounded-md bg-brand-50 px-2 py-0.5 text-xs font-medium text-brand-700"
                      >
                        {tag}
                        <button onClick={() => removeTag(tag)} className="text-brand-400 hover:text-brand-700">
                          <X size={11} />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="mt-2 flex items-center gap-1.5">
                    <input
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && addTag()}
                      placeholder="Add tag + Enter"
                      className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700 placeholder:text-slate-400 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
                    />
                    <button
                      onClick={addTag}
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:border-brand-300 hover:text-brand-600"
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">Content Recommendations</label>
                  <div className="space-y-2">
                    {recommendations.map((r, i) => (
                      <div key={i} className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-600">
                        {r}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>

      {/* Schedule modal */}
      {scheduleOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <Card className="w-full max-w-sm p-5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900">Schedule Post</h3>
              <button onClick={() => setScheduleOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X size={16} />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">Date</label>
                <input
                  type="date"
                  value={schedDate}
                  onChange={(e) => setSchedDate(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">Time</label>
                <input
                  type="time"
                  value={schedTime}
                  onChange={(e) => setSchedTime(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">Platform</label>
                <select
                  value={schedPlatform}
                  onChange={(e) => setSchedPlatform(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
                >
                  {["Instagram", "Facebook", "YouTube"].map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <Button variant="outline" size="sm" onClick={() => setScheduleOpen(false)}>
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                icon={<Clock size={14} />}
                onClick={() => {
                  setScheduleOpen(false);
                  showToast(`Post scheduled for ${schedDate || "selected date"} ${schedTime || ""}`);
                }}
              >
                Confirm
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-popover">
          {toast}
        </div>
      )}
    </div>
  );
}
