"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  Wand2,
  Sparkles,
  Upload,
  Play,
  Pause,
  Clapperboard,
  Mic,
  ImageIcon,
  Video,
  Loader2,
  Download,
  RefreshCw,
  Film,
  Search,
  Volume2,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import PageHeader from "@/components/dashboard/PageHeader";

type Mode = "Text to Image" | "Image Enhancement" | "Image to Video" | "Property Walkthrough" | "AI Voiceover";
type AspectRatio = "1:1" | "4:5" | "9:16" | "16:9";

const modes: { label: Mode; icon: typeof ImageIcon }[] = [
  { label: "Text to Image", icon: ImageIcon },
  { label: "Image Enhancement", icon: Wand2 },
  { label: "Image to Video", icon: Video },
  { label: "Property Walkthrough", icon: Clapperboard },
  { label: "AI Voiceover", icon: Mic },
];

const aspectRatios: AspectRatio[] = ["1:1", "4:5", "9:16", "16:9"];

const aspectClass: Record<AspectRatio, string> = {
  "1:1": "aspect-square",
  "4:5": "aspect-[4/5]",
  "9:16": "aspect-[9/16]",
  "16:9": "aspect-[16/9]",
};

const unsplashIds = [
  "photo-1600596542815-ffad4c1539a9",
  "photo-1512917774080-9991f1c4c750",
  "photo-1600585154340-be6161a56a0c",
  "photo-1545324418-cc1a3fa10c00",
];

function imgUrl(id: string, w = 900) {
  return `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`;
}

const properties = [
  "Skyline Residency — 3BHK",
  "Riverfront Towers — 2BHK",
  "Premium Villas",
  "Commercial Space — Indore Business Park",
];

const voLanguages = ["English", "Hindi", "Hinglish", "Marathi", "Gujarati"];

type AssetType = "Image" | "Video" | "Voiceover";

interface Asset {
  id: string;
  name: string;
  type: AssetType;
  thumb: string;
  date: string;
}

const historyItems: Asset[] = [
  { id: "h1", name: "Skyline Residency Hero", type: "Image", thumb: unsplashIds[0], date: "2h ago" },
  { id: "h2", name: "Riverfront Walkthrough", type: "Video", thumb: unsplashIds[1], date: "5h ago" },
  { id: "h3", name: "Festive Offer Voiceover", type: "Voiceover", thumb: unsplashIds[2], date: "6h ago" },
  { id: "h4", name: "Villa Enhanced Exterior", type: "Image", thumb: unsplashIds[3], date: "1d ago" },
  { id: "h5", name: "Commercial Space Reel", type: "Video", thumb: unsplashIds[0], date: "1d ago" },
  { id: "h6", name: "Hindi Script Narration", type: "Voiceover", thumb: unsplashIds[1], date: "2d ago" },
  { id: "h7", name: "Skyline Amenities Shot", type: "Image", thumb: unsplashIds[2], date: "3d ago" },
  { id: "h8", name: "Riverfront Drone Clip", type: "Video", thumb: unsplashIds[3], date: "4d ago" },
];

const libraryAssets: Asset[] = [
  ...historyItems,
  { id: "l9", name: "Premium Villa Poolside", type: "Image", thumb: unsplashIds[0], date: "5d ago" },
  { id: "l10", name: "Marathi Script Narration", type: "Voiceover", thumb: unsplashIds[2], date: "6d ago" },
];

export default function MediaGeneratorPage() {
  const [mode, setMode] = useState<Mode>("Text to Image");
  const [aspect, setAspect] = useState<AspectRatio>("1:1");
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  };

  // Text to Image
  const [t2iPrompt, setT2iPrompt] = useState("");
  const [t2iGenerating, setT2iGenerating] = useState(false);
  const [t2iResult, setT2iResult] = useState<string | null>(null);

  function generateT2I() {
    setT2iGenerating(true);
    setT2iResult(null);
    setTimeout(() => {
      setT2iResult(unsplashIds[Math.floor(Math.random() * unsplashIds.length)]);
      setT2iGenerating(false);
    }, 1500);
  }

  // Image Enhancement
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);
  const [enhancing, setEnhancing] = useState(false);
  const [enhanced, setEnhanced] = useState(false);
  const [showAfter, setShowAfter] = useState(false);

  function onFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedUrl(URL.createObjectURL(file));
      setEnhanced(false);
      setShowAfter(false);
    }
  }

  function runEnhance() {
    setEnhancing(true);
    setTimeout(() => {
      setEnhancing(false);
      setEnhanced(true);
      setShowAfter(true);
    }, 1500);
  }

  const beforeImg = uploadedUrl || imgUrl(unsplashIds[1]);
  const afterImg = uploadedUrl || imgUrl(unsplashIds[3]);

  // Image to Video
  const [selectedThumb, setSelectedThumb] = useState<string>(unsplashIds[0]);
  const [i2vGenerating, setI2vGenerating] = useState(false);
  const [i2vResult, setI2vResult] = useState(false);

  function generateI2V() {
    setI2vGenerating(true);
    setI2vResult(false);
    setTimeout(() => {
      setI2vGenerating(false);
      setI2vResult(true);
    }, 1700);
  }

  // Property Walkthrough
  const [walkProperty, setWalkProperty] = useState(properties[0]);
  const [walkGenerating, setWalkGenerating] = useState(false);
  const [walkResult, setWalkResult] = useState(false);

  function generateWalkthrough() {
    setWalkGenerating(true);
    setWalkResult(false);
    setTimeout(() => {
      setWalkGenerating(false);
      setWalkResult(true);
    }, 1800);
  }

  // AI Voiceover
  const [voLanguage, setVoLanguage] = useState(voLanguages[0]);
  const [script, setScript] = useState("");
  const [voGenerating, setVoGenerating] = useState(false);
  const [voResult, setVoResult] = useState(false);
  const [playing, setPlaying] = useState(false);

  const waveform = useMemo(
    () => Array.from({ length: 40 }, () => Math.floor(Math.random() * 32) + 6),
    [voResult]
  );

  function generateVoiceover() {
    setVoGenerating(true);
    setVoResult(false);
    setTimeout(() => {
      setVoGenerating(false);
      setVoResult(true);
    }, 1400);
  }

  // Library filters
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<"All" | "Images" | "Videos" | "Voiceovers">("All");

  const filteredAssets = useMemo(() => {
    return libraryAssets.filter((a) => {
      const matchesSearch = a.name.toLowerCase().includes(search.toLowerCase());
      const matchesType =
        typeFilter === "All" ||
        (typeFilter === "Images" && a.type === "Image") ||
        (typeFilter === "Videos" && a.type === "Video") ||
        (typeFilter === "Voiceovers" && a.type === "Voiceover");
      return matchesSearch && matchesType;
    });
  }, [search, typeFilter]);

  const assetTone: Record<AssetType, "info" | "brand" | "warning"> = {
    Image: "info",
    Video: "brand",
    Voiceover: "warning",
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Image & Video Generator"
        description="Create property visuals, videos and voiceovers from a single canvas."
        actions={
          <Button variant="outline" size="md" icon={<RefreshCw size={16} />} onClick={() => showToast("Workspace refreshed")}>
            Refresh
          </Button>
        }
      />

      {/* Mode tabs */}
      <div className="flex flex-wrap gap-2">
        {modes.map(({ label, icon: Icon }) => {
          const active = mode === label;
          return (
            <button
              key={label}
              onClick={() => setMode(label)}
              className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                active
                  ? "border-brand-600 bg-brand-50 text-brand-700"
                  : "border-slate-200 bg-white text-slate-600 hover:border-brand-300"
              }`}
            >
              <Icon size={15} />
              {label}
            </button>
          );
        })}
      </div>

      {/* Aspect ratio chips */}
      {mode !== "AI Voiceover" && (
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-500">Aspect Ratio</span>
          {aspectRatios.map((r) => (
            <button
              key={r}
              onClick={() => setAspect(r)}
              className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                aspect === r
                  ? "border-brand-600 bg-brand-50 text-brand-700"
                  : "border-slate-200 bg-white text-slate-600 hover:border-brand-300"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      )}

      {/* Canvas area */}
      <Card className="p-6">
        {mode === "Text to Image" && (
          <div className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">Prompt</label>
              <textarea
                value={t2iPrompt}
                onChange={(e) => setT2iPrompt(e.target.value)}
                rows={5}
                placeholder="e.g. A modern 3BHK apartment living room with warm lighting, Indore skyline view"
                className="w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
              />
              <Button
                variant="primary"
                size="md"
                className="mt-3 w-full sm:w-auto"
                icon={t2iGenerating ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
                disabled={t2iGenerating}
                onClick={generateT2I}
              >
                {t2iGenerating ? "Generating…" : "Generate"}
              </Button>
            </div>
            <div className="flex flex-col items-center">
              <div className={`relative w-full max-w-md overflow-hidden rounded-xl border border-slate-200 bg-slate-50 ${aspectClass[aspect]}`}>
                {t2iGenerating && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-slate-100">
                    <Loader2 size={26} className="animate-spin text-brand-600" />
                    <span className="text-xs text-slate-400">Generating image…</span>
                  </div>
                )}
                {!t2iGenerating && t2iResult && (
                  <Image src={imgUrl(t2iResult)} alt="Generated" fill className="object-cover" />
                )}
                {!t2iGenerating && !t2iResult && (
                  <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                    <ImageIcon size={26} />
                  </div>
                )}
              </div>
              {t2iResult && !t2iGenerating && (
                <div className="mt-3 flex gap-2">
                  <Button variant="outline" size="sm" icon={<Download size={14} />} onClick={() => showToast("Download started")}>
                    Download
                  </Button>
                  <Button variant="outline" size="sm" icon={<RefreshCw size={14} />} onClick={generateT2I}>
                    Regenerate
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}

        {mode === "Image Enhancement" && (
          <div className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <input ref={fileInputRef} type="file" accept="image/*" onChange={onFileChange} className="hidden" />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-8 text-center hover:border-brand-400"
              >
                <Upload size={22} className="text-slate-400" />
                <span className="text-sm font-medium text-slate-600">Click to upload or drag and drop</span>
                <span className="text-xs text-slate-400">PNG, JPG up to 10MB</span>
              </button>
              <Button
                variant="primary"
                size="md"
                className="mt-3 w-full sm:w-auto"
                icon={enhancing ? <Loader2 size={16} className="animate-spin" /> : <Wand2 size={16} />}
                disabled={enhancing}
                onClick={runEnhance}
              >
                {enhancing ? "Enhancing…" : "Enhance"}
              </Button>
            </div>
            <div className="flex flex-col items-center">
              <div className={`relative w-full max-w-md overflow-hidden rounded-xl border border-slate-200 bg-slate-50 ${aspectClass[aspect]}`}>
                {enhancing && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-slate-100">
                    <Loader2 size={26} className="animate-spin text-brand-600" />
                    <span className="text-xs text-slate-400">Enhancing image…</span>
                  </div>
                )}
                {!enhancing && (
                  <Image
                    src={showAfter && enhanced ? afterImg : beforeImg}
                    alt="Preview"
                    fill
                    className="object-cover"
                    unoptimized={!!uploadedUrl}
                  />
                )}
                {!enhancing && enhanced && (
                  <span className="absolute left-2 top-2 rounded-md bg-slate-900/70 px-2 py-0.5 text-xs font-medium text-white">
                    {showAfter ? "After" : "Before"}
                  </span>
                )}
              </div>
              {enhanced && !enhancing && (
                <div className="mt-3 flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => setShowAfter((v) => !v)}>
                    {showAfter ? "Show Before" : "Show After"}
                  </Button>
                  <Button variant="outline" size="sm" icon={<Download size={14} />} onClick={() => showToast("Download started")}>
                    Download
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}

        {mode === "Image to Video" && (
          <div className="space-y-5">
            <div>
              <h3 className="mb-2 text-xs font-semibold text-slate-700">Select a source image</h3>
              <div className="flex flex-wrap gap-3">
                {unsplashIds.map((id) => (
                  <button
                    key={id}
                    onClick={() => setSelectedThumb(id)}
                    className={`relative h-20 w-28 overflow-hidden rounded-lg border-2 ${
                      selectedThumb === id ? "border-brand-600" : "border-transparent"
                    }`}
                  >
                    <Image src={imgUrl(id, 300)} alt="source" fill className="object-cover" />
                  </button>
                ))}
              </div>
              <Button
                variant="primary"
                size="md"
                className="mt-3"
                icon={i2vGenerating ? <Loader2 size={16} className="animate-spin" /> : <Video size={16} />}
                disabled={i2vGenerating}
                onClick={generateI2V}
              >
                {i2vGenerating ? "Generating Video…" : "Generate Video"}
              </Button>
            </div>
            <div className="flex flex-col items-center">
              <div className={`relative w-full max-w-md overflow-hidden rounded-xl border border-slate-200 bg-slate-900 ${aspectClass[aspect]}`}>
                {i2vGenerating && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-slate-800">
                    <Loader2 size={26} className="animate-spin text-brand-400" />
                    <span className="text-xs text-slate-300">Rendering video…</span>
                  </div>
                )}
                {!i2vGenerating && i2vResult && (
                  <>
                    <Image src={imgUrl(selectedThumb)} alt="video frame" fill className="object-cover opacity-80" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-popover">
                        <Play size={22} className="ml-1" />
                      </span>
                    </div>
                  </>
                )}
                {!i2vGenerating && !i2vResult && (
                  <div className="absolute inset-0 flex items-center justify-center text-slate-500">
                    <Film size={26} />
                  </div>
                )}
              </div>
              {i2vResult && !i2vGenerating && (
                <div className="mt-3 w-full max-w-md">
                  <div className="h-1.5 w-full rounded-full bg-slate-200">
                    <div className="h-1.5 w-1/3 rounded-full bg-brand-600" />
                  </div>
                  <div className="mt-1 flex justify-between text-[11px] text-slate-400">
                    <span>0:06</span>
                    <span>0:18</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {mode === "Property Walkthrough" && (
          <div className="space-y-5">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">Property</label>
              <select
                value={walkProperty}
                onChange={(e) => setWalkProperty(e.target.value)}
                className="w-full max-w-sm rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
              >
                {properties.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </div>
            <div>
              <h3 className="mb-2 text-xs font-semibold text-slate-700">Source Photos</h3>
              <div className="flex gap-2 overflow-x-auto pb-1">
                {unsplashIds.map((id, i) => (
                  <div key={i} className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border border-slate-200">
                    <Image src={imgUrl(id, 300)} alt="source" fill className="object-cover" />
                  </div>
                ))}
              </div>
            </div>
            <Button
              variant="primary"
              size="md"
              icon={walkGenerating ? <Loader2 size={16} className="animate-spin" /> : <Clapperboard size={16} />}
              disabled={walkGenerating}
              onClick={generateWalkthrough}
            >
              {walkGenerating ? "Stitching walkthrough…" : "Generate Walkthrough"}
            </Button>
            <div className="flex flex-col items-center">
              <div className={`relative w-full max-w-md overflow-hidden rounded-xl border border-slate-200 bg-slate-900 ${aspectClass[aspect]}`}>
                {walkGenerating && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-slate-800">
                    <Loader2 size={26} className="animate-spin text-brand-400" />
                    <span className="text-xs text-slate-300">Stitching clips…</span>
                  </div>
                )}
                {!walkGenerating && walkResult && (
                  <>
                    <Image src={imgUrl(unsplashIds[0])} alt="walkthrough frame" fill className="object-cover opacity-80" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-popover">
                        <Play size={22} className="ml-1" />
                      </span>
                    </div>
                  </>
                )}
                {!walkGenerating && !walkResult && (
                  <div className="absolute inset-0 flex items-center justify-center text-slate-500">
                    <Film size={26} />
                  </div>
                )}
              </div>
              {walkResult && !walkGenerating && (
                <p className="mt-2 text-xs font-medium text-slate-500">
                  45s walkthrough — {voLanguage !== "English" ? voLanguage : "Hindi"} voiceover
                </p>
              )}
            </div>
          </div>
        )}

        {mode === "AI Voiceover" && (
          <div className="grid gap-5 lg:grid-cols-[1fr_1fr]">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">Language</label>
              <select
                value={voLanguage}
                onChange={(e) => setVoLanguage(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
              >
                {voLanguages.map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </select>
              <label className="mb-1.5 mt-4 block text-xs font-semibold text-slate-700">Script</label>
              <textarea
                value={script}
                onChange={(e) => setScript(e.target.value)}
                rows={6}
                placeholder="Welcome to Skyline Residency — a 3BHK haven in the heart of the city…"
                className="w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
              />
              <Button
                variant="primary"
                size="md"
                className="mt-3"
                icon={voGenerating ? <Loader2 size={16} className="animate-spin" /> : <Mic size={16} />}
                disabled={voGenerating}
                onClick={generateVoiceover}
              >
                {voGenerating ? "Generating…" : "Generate"}
              </Button>
            </div>
            <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-6">
              {voGenerating && (
                <div className="flex flex-col items-center gap-2">
                  <Loader2 size={26} className="animate-spin text-brand-600" />
                  <span className="text-xs text-slate-400">Synthesizing voiceover…</span>
                </div>
              )}
              {!voGenerating && voResult && (
                <div className="flex w-full flex-col items-center gap-4">
                  <button
                    onClick={() => setPlaying((v) => !v)}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 text-white hover:bg-brand-700"
                  >
                    {playing ? <Pause size={20} /> : <Play size={20} className="ml-0.5" />}
                  </button>
                  <div className="flex h-10 w-full items-end gap-0.5">
                    {waveform.map((h, i) => (
                      <span
                        key={i}
                        className={`w-1 flex-1 rounded-full ${playing ? "bg-brand-500" : "bg-slate-300"}`}
                        style={{ height: `${h}px` }}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <Volume2 size={13} />
                    <span>0:32 · {voLanguage}</span>
                  </div>
                </div>
              )}
              {!voGenerating && !voResult && (
                <div className="flex flex-col items-center gap-2 text-slate-400">
                  <Mic size={26} />
                  <span className="text-xs">Generated voiceover will appear here</span>
                </div>
              )}
            </div>
          </div>
        )}
      </Card>

      {/* Generation History */}
      <Card className="p-5">
        <h3 className="mb-3 text-sm font-semibold text-slate-900">Generation History</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {historyItems.map((a) => (
            <div key={a.id} className="overflow-hidden rounded-lg border border-slate-200">
              <div className="relative h-24 w-full">
                <Image src={imgUrl(a.thumb, 400)} alt={a.name} fill className="object-cover" />
              </div>
              <div className="flex items-center justify-between gap-2 p-2">
                <div className="min-w-0">
                  <Badge tone={assetTone[a.type]}>{a.type}</Badge>
                  <div className="mt-1 truncate text-[11px] text-slate-400">{a.date}</div>
                </div>
                <button
                  onClick={() => showToast(`Downloading ${a.name}`)}
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-brand-600"
                >
                  <Download size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Generated Assets Library */}
      <Card className="p-5">
        <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-sm font-semibold text-slate-900">Generated Assets Library</h3>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative">
              <Search size={14} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search assets…"
                className="w-full rounded-lg border border-slate-200 bg-white py-1.5 pl-8 pr-3 text-sm text-slate-700 placeholder:text-slate-400 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100 sm:w-56"
              />
            </div>
            <div className="flex gap-1">
              {(["All", "Images", "Videos", "Voiceovers"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setTypeFilter(f)}
                  className={`rounded-md border px-2.5 py-1 text-xs font-medium ${
                    typeFilter === f
                      ? "border-brand-600 bg-brand-50 text-brand-700"
                      : "border-slate-200 bg-white text-slate-600 hover:border-brand-300"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>
        {filteredAssets.length === 0 ? (
          <div className="rounded-lg border border-dashed border-slate-200 p-8 text-center text-xs text-slate-400">
            No assets match your search.
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {filteredAssets.map((a) => (
              <div key={a.id} className="overflow-hidden rounded-lg border border-slate-200">
                <div className="relative h-20 w-full">
                  <Image src={imgUrl(a.thumb, 300)} alt={a.name} fill className="object-cover" />
                </div>
                <div className="p-2">
                  <div className="truncate text-xs font-medium text-slate-700">{a.name}</div>
                  <div className="mt-1 flex items-center justify-between">
                    <Badge tone={assetTone[a.type]}>{a.type}</Badge>
                    <span className="text-[10px] text-slate-400">{a.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-popover">
          {toast}
        </div>
      )}
    </div>
  );
}
