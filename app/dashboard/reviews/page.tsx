"use client";

import { useMemo, useState } from "react";
import { Star, MessageSquare, RefreshCw, Send, CheckCircle2 } from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import PageHeader from "@/components/dashboard/PageHeader";
import StatCard from "@/components/dashboard/StatCard";

type ReviewStatus = "Needs Response" | "Replied";

interface Review {
  id: string;
  name: string;
  initials: string;
  color: string;
  rating: number;
  text: string;
  platform: string;
  date: string;
  status: ReviewStatus;
  draftReply: string;
}

const canvasReplies = [
  "Thank you so much for sharing your experience with us — we're thrilled you had a great stay/visit, and we look forward to serving you again soon!",
  "We truly appreciate you taking the time to leave this review. Your feedback helps our team keep improving, and we're glad we could meet your expectations.",
  "Thanks for the kind words! Our team works hard to deliver a great experience, and reviews like yours make it all worthwhile.",
  "We're grateful for your feedback and sorry to hear a few things didn't meet expectations — we'd love the chance to make it right. Please reach out to us directly so we can help.",
];

const avatarColors = ["bg-brand-600", "bg-emerald-500", "bg-amber-500", "bg-violet-500", "bg-rose-500", "bg-sky-500"];

const initialReviews: Review[] = [
  {
    id: "r1",
    name: "Ananya Gupta",
    initials: "AG",
    color: avatarColors[0],
    rating: 5,
    text: "Absolutely loved the Skyline Residency site visit! The sales team was transparent about pricing and the amenities are top notch.",
    platform: "Google Business Profile",
    date: "2 days ago",
    status: "Replied",
    draftReply: canvasReplies[0],
  },
  {
    id: "r2",
    name: "Rohit Mehta",
    initials: "RM",
    color: avatarColors[1],
    rating: 4,
    text: "Good experience overall with Riverfront Towers. The possession timeline was a bit delayed, but the final unit quality made up for it.",
    platform: "Google Business Profile",
    date: "4 days ago",
    status: "Needs Response",
    draftReply: canvasReplies[1],
  },
  {
    id: "r3",
    name: "Neha Kapoor",
    initials: "NK",
    color: avatarColors[2],
    rating: 3,
    text: "The villa itself is beautiful, but follow-up communication from the sales desk could be faster. Took a few calls to get my queries answered.",
    platform: "Google Business Profile",
    date: "6 days ago",
    status: "Needs Response",
    draftReply: canvasReplies[3],
  },
  {
    id: "r4",
    name: "Vikram Singh",
    initials: "VS",
    color: avatarColors[3],
    rating: 2,
    text: "Disappointed with the delay in document handover for the commercial space. Hoping ADVOBIT resolves this soon.",
    platform: "Google Business Profile",
    date: "1 week ago",
    status: "Needs Response",
    draftReply: canvasReplies[3],
  },
  {
    id: "r5",
    name: "Priya Sharma",
    initials: "PS",
    color: avatarColors[4],
    rating: 5,
    text: "Five stars for the Skyline Residency team — smooth paperwork, great amenities, and the AI-generated brochure made comparing floor plans so easy!",
    platform: "Google Business Profile",
    date: "1 week ago",
    status: "Replied",
    draftReply: canvasReplies[2],
  },
  {
    id: "r6",
    name: "Karan Patel",
    initials: "KP",
    color: avatarColors[5],
    rating: 4,
    text: "Great location and pricing for Premium Villas. A bit more clarity on maintenance charges upfront would have helped.",
    platform: "Google Business Profile",
    date: "2 weeks ago",
    status: "Needs Response",
    draftReply: canvasReplies[1],
  },
];

type Filter = "All" | "Needs Response" | "Replied" | "Negative Only";

function Toast({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div className="fixed bottom-6 right-6 z-[100] rounded-lg border border-slate-200 bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-popover">
      {message}
    </div>
  );
}

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={15}
          className={i < rating ? "text-amber-400" : "text-slate-300"}
          fill={i < rating ? "currentColor" : "none"}
        />
      ))}
    </div>
  );
}

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [filter, setFilter] = useState<Filter>("All");
  const [replyIndex, setReplyIndex] = useState<Record<string, number>>({});
  const [toast, setToast] = useState<string | null>(null);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  }

  const avgRating = useMemo(() => {
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return reviews.length ? sum / reviews.length : 0;
  }, [reviews]);

  const totalReviews = reviews.length;
  const repliedCount = reviews.filter((r) => r.status === "Replied").length;
  const responseRate = totalReviews ? Math.round((repliedCount / totalReviews) * 100) : 0;
  const reviewsThisMonth = 4;

  const sentiment = useMemo(() => {
    const positive = reviews.filter((r) => r.rating >= 4).length;
    const neutral = reviews.filter((r) => r.rating === 3).length;
    const negative = reviews.filter((r) => r.rating <= 2).length;
    const total = reviews.length || 1;
    return {
      positive: Math.round((positive / total) * 100),
      neutral: Math.round((neutral / total) * 100),
      negative: Math.round((negative / total) * 100),
    };
  }, [reviews]);

  const filtered = useMemo(() => {
    return reviews.filter((r) => {
      if (filter === "Needs Response") return r.status === "Needs Response";
      if (filter === "Replied") return r.status === "Replied";
      if (filter === "Negative Only") return r.rating <= 2;
      return true;
    });
  }, [reviews, filter]);

  function regenerate(id: string) {
    setReplyIndex((prev) => {
      const current = prev[id] ?? 0;
      const next = (current + 1) % canvasReplies.length;
      setReviews((rs) => rs.map((r) => (r.id === id ? { ...r, draftReply: canvasReplies[next] } : r)));
      return { ...prev, [id]: next };
    });
    showToast("AI regenerated a new reply.");
  }

  function sendReply(id: string) {
    setReviews((rs) => rs.map((r) => (r.id === id ? { ...r, status: "Replied" } : r)));
    showToast("Reply sent successfully.");
  }

  function updateDraft(id: string, text: string) {
    setReviews((rs) => rs.map((r) => (r.id === id ? { ...r, draftReply: text } : r)));
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Reviews & Reputation" description="Monitor feedback and manage AI-assisted responses across platforms." />

      {/* KPI row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
              <Star size={17} />
            </span>
          </div>
          <div className="mt-3 flex items-baseline gap-1">
            <span className="text-2xl font-bold text-slate-900">{avgRating.toFixed(1)}</span>
            <span className="text-sm text-slate-400">/ 5</span>
          </div>
          <div className="mt-1 flex items-center justify-between">
            <span className="text-xs text-slate-500">Average Rating</span>
            <StarRow rating={Math.round(avgRating)} />
          </div>
        </Card>
        <StatCard icon={MessageSquare} label="Total Reviews" value={totalReviews} />
        <StatCard icon={CheckCircle2} label="Response Rate" value={responseRate} suffix="%" />
        <StatCard icon={Star} label="Reviews This Month" value={reviewsThisMonth} trend="+2" up />
      </div>

      {/* Sentiment breakdown */}
      <Card className="p-5">
        <h3 className="text-sm font-semibold text-slate-900">Sentiment Breakdown</h3>
        <div className="mt-3 flex h-3 w-full overflow-hidden rounded-full bg-slate-100">
          <div className="h-full bg-emerald-500" style={{ width: `${sentiment.positive}%` }} />
          <div className="h-full bg-slate-400" style={{ width: `${sentiment.neutral}%` }} />
          <div className="h-full bg-red-500" style={{ width: `${sentiment.negative}%` }} />
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-600">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500" /> Positive {sentiment.positive}%
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-slate-400" /> Neutral {sentiment.neutral}%
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-red-500" /> Negative {sentiment.negative}%
          </span>
        </div>
      </Card>

      {/* Filter chips */}
      <div className="flex flex-wrap gap-2">
        {(["All", "Needs Response", "Replied", "Negative Only"] as Filter[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              filter === f
                ? "border-brand-600 bg-brand-600 text-white"
                : "border-slate-200 bg-white text-slate-600 hover:border-brand-300"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Review list */}
      <div className="space-y-4">
        {filtered.length === 0 && <Card className="p-10 text-center text-sm text-slate-500">No reviews match this filter.</Card>}
        {filtered.map((r) => (
          <Card key={r.id} className="p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3">
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white ${r.color}`}>
                  {r.initials}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-slate-900">{r.name}</span>
                    <Badge tone="info">{r.platform}</Badge>
                    <Badge tone={r.status === "Replied" ? "success" : "warning"}>{r.status}</Badge>
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <StarRow rating={r.rating} />
                    <span className="text-xs text-slate-400">{r.date}</span>
                  </div>
                </div>
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-600">{r.text}</p>

            <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700">AI Suggested Reply</span>
              </div>
              {r.status === "Replied" ? (
                <p className="text-sm text-slate-600">{r.draftReply}</p>
              ) : (
                <>
                  <textarea
                    value={r.draftReply}
                    onChange={(e) => updateDraft(r.id, e.target.value)}
                    rows={3}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
                  />
                  <div className="mt-2 flex flex-wrap gap-2">
                    <Button size="sm" variant="outline" onClick={() => regenerate(r.id)}>
                      <RefreshCw size={13} /> Regenerate
                    </Button>
                    <Button size="sm" onClick={() => sendReply(r.id)}>
                      <Send size={13} /> Send Reply
                    </Button>
                  </div>
                </>
              )}
            </div>
          </Card>
        ))}
      </div>

      <Toast message={toast} />
    </div>
  );
}
