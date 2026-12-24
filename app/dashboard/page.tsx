"use client";

import { useMemo, useState } from "react";
import {
  Magnet,
  Megaphone,
  Building2,
  Share2,
  Wallet,
  Percent,
  ChevronDown,
  ArrowRight,
  Instagram,
  Facebook,
  Youtube,
  Linkedin,
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import PageHeader from "@/components/dashboard/PageHeader";
import StatCard from "@/components/dashboard/StatCard";
import Dropdown from "@/components/ui/Dropdown";
import FadeIn from "@/components/ui/FadeIn";

const ranges = {
  "7d": [
    { d: "Mon", leads: 38 }, { d: "Tue", leads: 52 }, { d: "Wed", leads: 45 },
    { d: "Thu", leads: 61 }, { d: "Fri", leads: 58 }, { d: "Sat", leads: 70 }, { d: "Sun", leads: 64 },
  ],
  "30d": [
    { d: "W1", leads: 210 }, { d: "W2", leads: 268 }, { d: "W3", leads: 240 }, { d: "W4", leads: 312 },
  ],
  "90d": [
    { d: "Jan", leads: 640 }, { d: "Feb", leads: 710 }, { d: "Mar", leads: 890 },
  ],
};

const campaignPerf = [
  { name: "Skyline Residency", leads: 312 },
  { name: "Riverfront Towers", leads: 201 },
  { name: "Commercial Promo", leads: 94 },
  { name: "Site Visit Drive", leads: 58 },
];

const platformPerf = [
  { name: "Instagram", value: 420 },
  { name: "Facebook", value: 310 },
  { name: "YouTube", value: 140 },
  { name: "LinkedIn", value: 80 },
];

const leadSource = [
  { name: "Facebook Ads", value: 38, color: "#2563eb" },
  { name: "Instagram Ads", value: 27, color: "#60a5fa" },
  { name: "Google Ads", value: 18, color: "#93c5fd" },
  { name: "WhatsApp", value: 11, color: "#1d4ed8" },
  { name: "Organic", value: 6, color: "#bfdbfe" },
];

const recentLeads = [
  { name: "Rohit Mehta", property: "Skyline Residency — 3BHK", source: "Instagram", status: "New" },
  { name: "Ananya Gupta", property: "Riverfront Towers — 2BHK", source: "Facebook", status: "Contacted" },
  { name: "Vikram Singh", property: "Commercial Space", source: "Google Ads", status: "Qualified" },
  { name: "Neha Kapoor", property: "Premium Villa", source: "WhatsApp", status: "New" },
];

const scheduledPosts = [
  { date: "17 Dec", title: "Reel — Skyline Residency Walkthrough", icon: Instagram, color: "text-pink-500 bg-pink-50" },
  { date: "18 Dec", title: "Carousel — Festive Offer Pricing", icon: Facebook, color: "text-blue-600 bg-blue-50" },
  { date: "19 Dec", title: "Short — Amenities Tour", icon: Youtube, color: "text-red-500 bg-red-50" },
  { date: "21 Dec", title: "Post — Customer Testimonial", icon: Linkedin, color: "text-sky-600 bg-sky-50" },
];

const activity = [
  { text: "New lead captured from Instagram ad — Rohit Mehta", time: "5 min ago" },
  { text: "AI generated 4 new creatives for Riverfront Towers", time: "22 min ago" },
  { text: "New 5★ Google review — AI reply suggested", time: "1 hr ago" },
  { text: "Diwali Festive Offer campaign budget updated", time: "3 hr ago" },
];

const statusTone: Record<string, "info" | "warning" | "success"> = {
  New: "info",
  Contacted: "warning",
  Qualified: "success",
};

export default function DashboardOverview() {
  const [range, setRange] = useState<keyof typeof ranges>("30d");
  const data = useMemo(() => ranges[range], [range]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Overview"
        description="Your real estate marketing performance at a glance."
        actions={
          <Dropdown
            trigger={
              <button className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
                {range === "7d" ? "Last 7 days" : range === "30d" ? "Last 30 days" : "Last 90 days"}
                <ChevronDown size={14} className="text-slate-400" />
              </button>
            }
          >
            {(close) => (
              <div className="py-1">
                {(["7d", "30d", "90d"] as const).map((r) => (
                  <button
                    key={r}
                    onClick={() => {
                      setRange(r);
                      close();
                    }}
                    className="flex w-full items-center rounded-lg px-2.5 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
                  >
                    {r === "7d" ? "Last 7 days" : r === "30d" ? "Last 30 days" : "Last 90 days"}
                  </button>
                ))}
              </div>
            )}
          </Dropdown>
        }
      />

      {/* KPI cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <StatCard icon={Magnet} label="Total Leads" value={1842} trend="+18.2%" up />
        <StatCard icon={Megaphone} label="Active Campaigns" value={12} trend="+3" up />
        <StatCard icon={Building2} label="Total Properties" value={64} trend="+6" up />
        <StatCard icon={Share2} label="Social Media Reach" value={128} suffix="K" trend="+9.4%" up />
        <StatCard icon={Wallet} label="Ad Spend (₹L)" value={1.84} decimals={2} trend="-8.4%" up={false} />
        <StatCard icon={Percent} label="Conversion Rate" value={6.8} decimals={1} suffix="%" trend="+1.2%" up />
      </div>

      {/* Leads growth + lead source */}
      <div className="grid gap-4 lg:grid-cols-3">
        <FadeIn className="lg:col-span-2">
          <Card className="h-full p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900">Leads Growth</h3>
              <Badge tone="success">+18.2% vs last period</Badge>
            </div>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                  <CartesianGrid vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="d" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} width={30} />
                  <Tooltip
                    contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 13 }}
                  />
                  <Line type="monotone" dataKey="leads" stroke="#2563eb" strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </FadeIn>

        <FadeIn delay={0.05}>
          <Card className="h-full p-5">
            <h3 className="text-sm font-semibold text-slate-900">Lead Source Distribution</h3>
            <div className="mt-2 h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={leadSource} dataKey="value" nameKey="name" innerRadius={45} outerRadius={70} paddingAngle={2}>
                    {leadSource.map((s) => (
                      <Cell key={s.name} fill={s.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 space-y-1.5">
              {leadSource.map((s) => (
                <div key={s.name} className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 text-slate-600">
                    <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
                    {s.name}
                  </span>
                  <span className="font-medium text-slate-900">{s.value}%</span>
                </div>
              ))}
            </div>
          </Card>
        </FadeIn>
      </div>

      {/* Campaign performance + platform performance */}
      <div className="grid gap-4 lg:grid-cols-2">
        <FadeIn>
          <Card className="h-full p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900">Campaign Performance</h3>
              <span className="text-xs text-slate-400">Leads by campaign</span>
            </div>
            <div className="mt-4 h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={campaignPerf} layout="vertical" margin={{ left: 10 }}>
                  <CartesianGrid horizontal={false} stroke="#f1f5f9" />
                  <XAxis type="number" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={130}
                    tick={{ fontSize: 12, fill: "#475569" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 12 }} />
                  <Bar dataKey="leads" fill="#2563eb" radius={[0, 6, 6, 0]} barSize={16} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </FadeIn>

        <FadeIn delay={0.05}>
          <Card className="h-full p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900">Platform-wise Performance</h3>
              <span className="text-xs text-slate-400">Engagement index</span>
            </div>
            <div className="mt-4 h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={platformPerf}>
                  <CartesianGrid vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} width={30} />
                  <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 12 }} />
                  <Bar dataKey="value" fill="#60a5fa" radius={[6, 6, 0, 0]} barSize={28} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </FadeIn>
      </div>

      {/* Recent leads + scheduled posts */}
      <div className="grid gap-4 lg:grid-cols-2">
        <FadeIn>
          <Card className="h-full p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900">Recent Leads</h3>
              <a href="/dashboard/leads" className="flex items-center gap-1 text-xs font-semibold text-brand-600 hover:underline">
                View all <ArrowRight size={12} />
              </a>
            </div>
            <div className="mt-3 space-y-1">
              {recentLeads.map((l) => (
                <div key={l.name} className="flex items-center justify-between rounded-lg px-1 py-2.5 hover:bg-slate-50">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium text-slate-900">{l.name}</div>
                    <div className="truncate text-xs text-slate-500">{l.property} · {l.source}</div>
                  </div>
                  <Badge tone={statusTone[l.status]}>{l.status}</Badge>
                </div>
              ))}
            </div>
          </Card>
        </FadeIn>

        <FadeIn delay={0.05}>
          <Card className="h-full p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900">Upcoming Scheduled Posts</h3>
              <a href="/dashboard/calendar" className="flex items-center gap-1 text-xs font-semibold text-brand-600 hover:underline">
                Open calendar <ArrowRight size={12} />
              </a>
            </div>
            <div className="mt-3 space-y-1">
              {scheduledPosts.map((p) => (
                <div key={p.title} className="flex items-center gap-3 rounded-lg px-1 py-2.5 hover:bg-slate-50">
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${p.color}`}>
                    <p.icon size={15} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium text-slate-900">{p.title}</div>
                    <div className="text-xs text-slate-500">{p.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </FadeIn>
      </div>

      {/* Recent activity */}
      <FadeIn>
        <Card className="p-5">
          <h3 className="text-sm font-semibold text-slate-900">Recent Activity</h3>
          <div className="mt-3 space-y-3">
            {activity.map((a, i) => (
              <div key={i} className="flex items-start gap-3 text-sm">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
                <div className="flex-1">
                  <span className="text-slate-700">{a.text}</span>
                  <span className="ml-2 text-xs text-slate-400">{a.time}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </FadeIn>
    </div>
  );
}
