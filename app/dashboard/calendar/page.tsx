"use client";

import { useMemo, useState } from "react";
import {
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
  ChevronLeft,
  ChevronRight,
  X,
  RefreshCw,
  CheckCircle2,
  Clock,
  LucideIcon,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import PageHeader from "@/components/dashboard/PageHeader";

type Platform = "Facebook" | "Instagram" | "YouTube" | "LinkedIn";
type Status = "Scheduled" | "Published" | "Draft" | "Failed";
type Project = "Skyline Residency" | "Riverfront Towers" | "Premium Villas";

type Post = {
  id: string;
  date: string; // YYYY-MM-DD
  time: string; // "10:00 AM"
  platform: Platform;
  project: Project;
  title: string;
  status: Status;
};

const platformMeta: Record<Platform, { icon: LucideIcon; tint: string }> = {
  Facebook: { icon: Facebook, tint: "text-blue-600 bg-blue-50" },
  Instagram: { icon: Instagram, tint: "text-pink-600 bg-pink-50" },
  YouTube: { icon: Youtube, tint: "text-red-600 bg-red-50" },
  LinkedIn: { icon: Linkedin, tint: "text-sky-600 bg-sky-50" },
};

const statusMeta: Record<Status, { tone: "info" | "success" | "default" | "danger"; dot: string; chipBg: string }> = {
  Scheduled: { tone: "info", dot: "bg-sky-500", chipBg: "bg-sky-50 text-sky-700" },
  Published: { tone: "success", dot: "bg-emerald-500", chipBg: "bg-emerald-50 text-emerald-700" },
  Draft: { tone: "default", dot: "bg-slate-400", chipBg: "bg-slate-100 text-slate-600" },
  Failed: { tone: "danger", dot: "bg-red-500", chipBg: "bg-red-50 text-red-600" },
};

const PROJECTS: Project[] = ["Skyline Residency", "Riverfront Towers", "Premium Villas"];
const PLATFORMS: Platform[] = ["Facebook", "Instagram", "YouTube", "LinkedIn"];
const STATUSES: Status[] = ["Scheduled", "Published", "Draft", "Failed"];

const initialPosts: Post[] = [
  { id: "p1", date: "2026-12-01", time: "09:00 AM", platform: "Instagram", project: "Skyline Residency", title: "Reel — Walkthrough teaser", status: "Published" },
  { id: "p2", date: "2026-12-02", time: "11:30 AM", platform: "Facebook", project: "Riverfront Towers", title: "Carousel — Launch pricing", status: "Published" },
  { id: "p3", date: "2026-12-03", time: "04:00 PM", platform: "LinkedIn", project: "Premium Villas", title: "Post — Investment insights", status: "Scheduled" },
  { id: "p4", date: "2026-12-05", time: "10:00 AM", platform: "YouTube", project: "Skyline Residency", title: "Short — Amenities tour", status: "Published" },
  { id: "p5", date: "2026-12-05", time: "02:00 PM", platform: "Instagram", project: "Riverfront Towers", title: "Story — Site visit highlights", status: "Draft" },
  { id: "p6", date: "2026-12-07", time: "09:30 AM", platform: "Facebook", project: "Premium Villas", title: "Video — Villa interiors", status: "Scheduled" },
  { id: "p7", date: "2026-12-08", time: "01:00 PM", platform: "Instagram", project: "Skyline Residency", title: "Carousel — Festive offer", status: "Failed" },
  { id: "p8", date: "2026-12-08", time: "05:00 PM", platform: "LinkedIn", project: "Riverfront Towers", title: "Post — Customer testimonial", status: "Scheduled" },
  { id: "p9", date: "2026-12-10", time: "10:30 AM", platform: "YouTube", project: "Premium Villas", title: "Long-form — Project walkthrough", status: "Scheduled" },
  { id: "p10", date: "2026-12-11", time: "09:00 AM", platform: "Facebook", project: "Skyline Residency", title: "Post — Price drop announcement", status: "Draft" },
  { id: "p11", date: "2026-12-12", time: "03:00 PM", platform: "Instagram", project: "Riverfront Towers", title: "Reel — Drone flyover", status: "Published" },
  { id: "p12", date: "2026-12-14", time: "11:00 AM", platform: "LinkedIn", project: "Premium Villas", title: "Post — Market trend report", status: "Published" },
  { id: "p13", date: "2026-12-15", time: "09:00 AM", platform: "Instagram", project: "Skyline Residency", title: "Carousel — Amenity spotlight", status: "Published" },
  { id: "p14", date: "2026-12-16", time: "10:00 AM", platform: "Facebook", project: "Riverfront Towers", title: "Video — Walkthrough Q&A", status: "Scheduled" },
  { id: "p15", date: "2026-12-16", time: "01:30 PM", platform: "YouTube", project: "Premium Villas", title: "Short — Clubhouse reveal", status: "Draft" },
  { id: "p16", date: "2026-12-16", time: "04:30 PM", platform: "Instagram", project: "Skyline Residency", title: "Story — Festive countdown", status: "Scheduled" },
  { id: "p17", date: "2026-12-18", time: "09:00 AM", platform: "LinkedIn", project: "Riverfront Towers", title: "Post — Leadership interview", status: "Scheduled" },
  { id: "p18", date: "2026-12-20", time: "02:00 PM", platform: "Facebook", project: "Premium Villas", title: "Carousel — Year-end offer", status: "Failed" },
  { id: "p19", date: "2026-12-22", time: "10:00 AM", platform: "Instagram", project: "Skyline Residency", title: "Reel — Customer moving-in story", status: "Scheduled" },
  { id: "p20", date: "2026-12-27", time: "11:00 AM", platform: "YouTube", project: "Riverfront Towers", title: "Short — New year preview", status: "Draft" },
];

function toKey(d: Date) {
  const y = d.getFullYear();
  const m = `${d.getMonth() + 1}`.padStart(2, "0");
  const day = `${d.getDate()}`.padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function addDays(d: Date, n: number) {
  const nd = new Date(d);
  nd.setDate(nd.getDate() + n);
  return nd;
}

function startOfWeek(d: Date) {
  const nd = new Date(d);
  nd.setDate(nd.getDate() - nd.getDay());
  nd.setHours(0, 0, 0, 0);
  return nd;
}

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const WEEKDAY_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

type ViewMode = "Month" | "Week" | "Day";

export default function CalendarPage() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [view, setView] = useState<ViewMode>("Month");
  const [anchorDate, setAnchorDate] = useState<Date>(new Date(2026, 11, 16));
  const [modalDateKey, setModalDateKey] = useState<string | null>(null);

  const [platformFilter, setPlatformFilter] = useState<Platform[]>([...PLATFORMS]);
  const [projectFilter, setProjectFilter] = useState<Project | "All">("All");
  const [statusFilter, setStatusFilter] = useState<Status | "All">("All");

  const filteredPosts = useMemo(
    () =>
      posts.filter(
        (p) =>
          platformFilter.includes(p.platform) &&
          (projectFilter === "All" || p.project === projectFilter) &&
          (statusFilter === "All" || p.status === statusFilter)
      ),
    [posts, platformFilter, projectFilter, statusFilter]
  );

  const postsByDate = useMemo(() => {
    const map = new Map<string, Post[]>();
    for (const p of filteredPosts) {
      const list = map.get(p.date) ?? [];
      list.push(p);
      map.set(p.date, list);
    }
    Array.from(map.values()).forEach((list) => {
      list.sort((a, b) => a.time.localeCompare(b.time));
    });
    return map;
  }, [filteredPosts]);

  function togglePlatform(p: Platform) {
    setPlatformFilter((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]
    );
  }

  function updateStatus(id: string, status: Status) {
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, status } : p)));
  }

  function goPrev() {
    if (view === "Month") {
      setAnchorDate((d) => new Date(d.getFullYear(), d.getMonth() - 1, 1));
    } else if (view === "Week") {
      setAnchorDate((d) => addDays(d, -7));
    } else {
      setAnchorDate((d) => addDays(d, -1));
    }
  }

  function goNext() {
    if (view === "Month") {
      setAnchorDate((d) => new Date(d.getFullYear(), d.getMonth() + 1, 1));
    } else if (view === "Week") {
      setAnchorDate((d) => addDays(d, 7));
    } else {
      setAnchorDate((d) => addDays(d, 1));
    }
  }

  // Month grid: 6 rows x 7 cols
  const monthMatrix = useMemo(() => {
    const year = anchorDate.getFullYear();
    const month = anchorDate.getMonth();
    const firstOfMonth = new Date(year, month, 1);
    const start = addDays(firstOfMonth, -firstOfMonth.getDay());
    const cells: { date: Date; inMonth: boolean }[] = [];
    for (let i = 0; i < 42; i++) {
      const date = addDays(start, i);
      cells.push({ date, inMonth: date.getMonth() === month });
    }
    const weeks: { date: Date; inMonth: boolean }[][] = [];
    for (let i = 0; i < 42; i += 7) weeks.push(cells.slice(i, i + 7));
    return weeks;
  }, [anchorDate]);

  const weekDays = useMemo(() => {
    const start = startOfWeek(anchorDate);
    return Array.from({ length: 7 }, (_, i) => addDays(start, i));
  }, [anchorDate]);

  const headerLabel = useMemo(() => {
    if (view === "Month") {
      return `${MONTH_NAMES[anchorDate.getMonth()]} ${anchorDate.getFullYear()}`;
    }
    if (view === "Week") {
      const start = weekDays[0];
      const end = weekDays[6];
      const sameMonth = start.getMonth() === end.getMonth();
      const startLabel = `${MONTH_NAMES[start.getMonth()].slice(0, 3)} ${start.getDate()}`;
      const endLabel = sameMonth
        ? `${end.getDate()}`
        : `${MONTH_NAMES[end.getMonth()].slice(0, 3)} ${end.getDate()}`;
      return `${startLabel} – ${endLabel}, ${end.getFullYear()}`;
    }
    return `${WEEKDAY_SHORT[anchorDate.getDay()]}, ${MONTH_NAMES[anchorDate.getMonth()]} ${anchorDate.getDate()}, ${anchorDate.getFullYear()}`;
  }, [view, anchorDate, weekDays]);

  const todayKey = toKey(new Date(2026, 11, 16));
  const modalPosts = modalDateKey ? postsByDate.get(modalDateKey) ?? [] : [];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Content Calendar"
        description="Plan, schedule and track social posts across all your properties."
      />

      {/* View tabs + navigator */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1">
          {(["Month", "Week", "Day"] as ViewMode[]).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors ${
                view === v ? "bg-brand-600 text-white" : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              {v}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={goPrev}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:border-brand-300 hover:text-brand-700"
          >
            <ChevronLeft size={16} />
          </button>
          <span className="min-w-[180px] text-center text-sm font-semibold text-slate-900">
            {headerLabel}
          </span>
          <button
            onClick={goNext}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:border-brand-300 hover:text-brand-700"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Filter bar */}
      <Card className="flex flex-col gap-4 p-4 sm:flex-row sm:flex-wrap sm:items-center">
        <div className="flex flex-wrap items-center gap-2">
          {PLATFORMS.map((p) => {
            const active = platformFilter.includes(p);
            const Icon = platformMeta[p].icon;
            return (
              <button
                key={p}
                onClick={() => togglePlatform(p)}
                className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-brand-300 bg-brand-50 text-brand-700"
                    : "border-slate-200 bg-white text-slate-500 hover:border-slate-300"
                }`}
              >
                <Icon size={13} />
                {p}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:ml-auto">
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value as Project | "All")}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-200"
          >
            <option value="All">All Projects</option>
            {PROJECTS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as Status | "All")}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-200"
          >
            <option value="All">All Statuses</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </Card>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
        {STATUSES.map((s) => (
          <span key={s} className="flex items-center gap-1.5">
            <span className={`h-2 w-2 rounded-full ${statusMeta[s].dot}`} />
            {s}
          </span>
        ))}
      </div>

      {/* Month view */}
      {view === "Month" && (
        <Card className="overflow-x-auto p-4">
          <div className="min-w-[640px]">
            <div className="grid grid-cols-7 gap-px overflow-hidden rounded-lg bg-slate-100 text-center text-xs font-semibold text-slate-400">
              {WEEKDAY_SHORT.map((d) => (
                <div key={d} className="bg-slate-50 py-2">
                  {d}
                </div>
              ))}
            </div>
            <div className="mt-px grid grid-cols-7 gap-px overflow-hidden rounded-lg bg-slate-100">
              {monthMatrix.flat().map(({ date, inMonth }) => {
                const key = toKey(date);
                const dayPosts = postsByDate.get(key) ?? [];
                const visible = dayPosts.slice(0, 2);
                const extra = dayPosts.length - visible.length;
                const isToday = key === todayKey;
                return (
                  <button
                    key={key}
                    onClick={() => dayPosts.length > 0 && setModalDateKey(key)}
                    className={`flex min-h-[96px] flex-col items-stretch gap-1 bg-white p-1.5 text-left align-top ${
                      inMonth ? "" : "bg-slate-50/60"
                    } ${dayPosts.length > 0 ? "cursor-pointer hover:bg-slate-50" : "cursor-default"}`}
                  >
                    <span
                      className={`self-start rounded-full px-1.5 py-0.5 text-xs font-medium ${
                        isToday
                          ? "bg-brand-600 text-white"
                          : inMonth
                          ? "text-slate-700"
                          : "text-slate-300"
                      }`}
                    >
                      {date.getDate()}
                    </span>
                    <div className="flex flex-col gap-1">
                      {visible.map((p) => {
                        const Icon = platformMeta[p.platform].icon;
                        return (
                          <span
                            key={p.id}
                            className={`flex items-center gap-1 truncate rounded px-1 py-0.5 text-[10px] font-medium ${statusMeta[p.status].chipBg}`}
                          >
                            <Icon size={10} className="shrink-0" />
                            <span className="truncate">{p.title}</span>
                          </span>
                        );
                      })}
                      {extra > 0 && (
                        <span className="text-[10px] font-medium text-brand-600">+{extra} more</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </Card>
      )}

      {/* Week view */}
      {view === "Week" && (
        <div className="overflow-x-auto">
          <div className="grid min-w-[840px] grid-cols-7 gap-3">
            {weekDays.map((date) => {
              const key = toKey(date);
              const dayPosts = postsByDate.get(key) ?? [];
              const isToday = key === todayKey;
              return (
                <Card key={key} className="flex flex-col p-3">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400">
                      {WEEKDAY_SHORT[date.getDay()]}
                    </span>
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold ${
                        isToday ? "bg-brand-600 text-white" : "text-slate-700"
                      }`}
                    >
                      {date.getDate()}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col gap-1.5">
                    {dayPosts.map((p) => {
                      const Icon = platformMeta[p.platform].icon;
                      return (
                        <button
                          key={p.id}
                          onClick={() => setModalDateKey(key)}
                          className={`flex flex-col gap-1 rounded-lg border border-slate-100 p-2 text-left text-xs hover:border-brand-200 ${statusMeta[p.status].chipBg}`}
                        >
                          <span className="flex items-center gap-1 font-medium">
                            <Icon size={11} />
                            {p.time}
                          </span>
                          <span className="truncate text-slate-700">{p.title}</span>
                        </button>
                      );
                    })}
                    {dayPosts.length === 0 && (
                      <span className="text-[11px] text-slate-300">No posts</span>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* Day view */}
      {view === "Day" && (
        <div className="space-y-3">
          {(postsByDate.get(toKey(anchorDate)) ?? []).map((p) => {
            const Icon = platformMeta[p.platform].icon;
            return (
              <Card key={p.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${platformMeta[p.platform].tint}`}>
                    <Icon size={16} />
                  </span>
                  <div>
                    <div className="text-sm font-medium text-slate-900">{p.title}</div>
                    <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-500">
                      <Clock size={11} /> {p.time} · {p.project}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge tone={statusMeta[p.status].tone}>{p.status}</Badge>
                  {p.status === "Draft" && (
                    <Button variant="outline" size="sm" onClick={() => updateStatus(p.id, "Scheduled")}>
                      Mark Scheduled
                    </Button>
                  )}
                  {p.status === "Failed" && (
                    <Button variant="outline" size="sm" icon={<RefreshCw size={13} />} onClick={() => updateStatus(p.id, "Scheduled")}>
                      Retry
                    </Button>
                  )}
                  {p.status === "Scheduled" && (
                    <Button variant="outline" size="sm" icon={<CheckCircle2 size={13} />} onClick={() => updateStatus(p.id, "Published")}>
                      Mark Published
                    </Button>
                  )}
                </div>
              </Card>
            );
          })}
          {(postsByDate.get(toKey(anchorDate)) ?? []).length === 0 && (
            <Card className="p-8 text-center text-sm text-slate-400">No posts scheduled for this day.</Card>
          )}
        </div>
      )}

      {/* Day detail modal */}
      {modalDateKey && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <Card className="max-h-[80vh] w-full max-w-lg overflow-y-auto p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900">
                Posts — {modalDateKey}
              </h3>
              <button onClick={() => setModalDateKey(null)} className="text-slate-400 hover:text-slate-600">
                <X size={16} />
              </button>
            </div>
            <div className="mt-4 space-y-3">
              {modalPosts.map((p) => {
                const Icon = platformMeta[p.platform].icon;
                return (
                  <div key={p.id} className="flex flex-col gap-2 rounded-lg border border-slate-100 p-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                      <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${platformMeta[p.platform].tint}`}>
                        <Icon size={14} />
                      </span>
                      <div>
                        <div className="text-sm font-medium text-slate-900">{p.title}</div>
                        <div className="text-xs text-slate-500">{p.time} · {p.project}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge tone={statusMeta[p.status].tone}>{p.status}</Badge>
                      {p.status === "Draft" && (
                        <Button variant="outline" size="sm" onClick={() => updateStatus(p.id, "Scheduled")}>
                          Mark Scheduled
                        </Button>
                      )}
                      {p.status === "Failed" && (
                        <Button variant="outline" size="sm" icon={<RefreshCw size={13} />} onClick={() => updateStatus(p.id, "Scheduled")}>
                          Retry
                        </Button>
                      )}
                      {p.status === "Scheduled" && (
                        <Button variant="outline" size="sm" icon={<CheckCircle2 size={13} />} onClick={() => updateStatus(p.id, "Published")}>
                          Mark Published
                        </Button>
                      )}
                    </div>
                  </div>
                );
              })}
              {modalPosts.length === 0 && (
                <p className="py-6 text-center text-sm text-slate-400">No posts match the current filters for this day.</p>
              )}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
