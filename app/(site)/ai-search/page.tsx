"use client";

import { useMemo, useState } from "react";
import Button from "@/components/ui/Button";
import { Search } from "lucide-react";
import SectionTag from "@/components/ui/SectionTag";

type Result = {
  type: string;
  title: string;
  snippet: string;
};

const sampleData: Result[] = [
  { type: "Property", title: "Skyline Residency — 3BHK, Indore", snippet: "Premium 3BHK apartments starting ₹68L. 2 towers, 180 units, possession Dec 2026." },
  { type: "Campaign", title: "Diwali Festive Offer — Facebook Ads", snippet: "Active campaign, ₹45,000 spend, 312 leads generated, CPL ₹144." },
  { type: "Lead", title: "Rohit Mehta — Interested in 3BHK Indore", snippet: "Captured via Instagram ad on 12 Dec. Status: Follow-up scheduled." },
  { type: "Content", title: "Reel: Property Walkthrough — Skyline Residency", snippet: "AI-generated 45s reel with Hindi voiceover. 12.4K views, 820 shares." },
  { type: "Report", title: "Monthly Marketing Performance — November", snippet: "Lead source breakdown, cost per lead, top performing creatives and ROI." },
  { type: "Review", title: "Google Business Review — 5★", snippet: "\"Great experience with the sales team, very responsive.\" AI reply suggested." },
];

const suggestions = [
  "Promote our new 3BHK project in Indore for the next 30 days",
  "Show me leads from Instagram this week",
  "Which campaign has the lowest cost per lead?",
  "Draft a festive offer post for Diwali",
];

export default function AiSearchPage() {
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState<string | null>(null);

  const results = useMemo(() => {
    if (!submitted) return [];
    const q = submitted.toLowerCase();
    const matched = sampleData.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.snippet.toLowerCase().includes(q) ||
        r.type.toLowerCase().includes(q)
    );
    return matched.length ? matched : sampleData;
  }, [submitted]);

  return (
    <div className="bg-grid min-h-[calc(100vh-72px)] px-6 py-16">
      <div className="mx-auto max-w-3xl text-center">
        <SectionTag>AI Search</SectionTag>
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
          Ask anything about your{" "}
          <span className="gradient-text">marketing workspace</span>
        </h1>
        <p className="mt-4 text-slate-500">
          Find properties, leads, campaigns, content and reports — in plain
          language, across every connected channel.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(query.trim() || "all");
          }}
          className="mt-10 flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-2 shadow-card-hover"
        >
          <Search size={18} className="ml-2 shrink-0 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. Promote our new 3BHK project in Indore for the next 30 days"
            className="flex-1 bg-transparent px-2 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400"
          />
          <Button type="submit">Search</Button>
        </form>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => {
                setQuery(s);
                setSubmitted(s);
              }}
              className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-medium text-slate-600 hover:border-brand-300 hover:text-brand-600"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-3xl">
        {submitted ? (
          <>
            <p className="mb-4 text-sm text-slate-500">
              Showing AI-matched results for{" "}
              <span className="font-medium text-slate-900">“{submitted}”</span>
            </p>
            <div className="space-y-4">
              {results.map((r) => (
                <div
                  key={r.title}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-card transition hover:border-brand-300"
                >
                  <span className="rounded-md bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-600">
                    {r.type}
                  </span>
                  <h3 className="mt-3 font-semibold text-slate-900">{r.title}</h3>
                  <p className="mt-1 text-sm text-slate-500">{r.snippet}</p>
                </div>
              ))}
            </div>
          </>
        ) : (
          <p className="text-center text-sm text-slate-400">
            This is a demo of AI Search — try one of the prompts above, or type
            your own.
          </p>
        )}
      </div>
    </div>
  );
}
