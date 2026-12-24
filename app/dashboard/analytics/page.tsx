"use client";

import { useMemo, useState } from "react";
import {
  ChevronDown,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
  TrendingUp,
  TrendingDown,
  FileText,
  Download,
  Target,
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
  Legend,
} from "recharts";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import PageHeader from "@/components/dashboard/PageHeader";
import Dropdown from "@/components/ui/Dropdown";
import FadeIn from "@/components/ui/FadeIn";

/* ---------------- local toast ---------------- */

type ToastState = { id: number; message: string } | null;

function useToast() {
  const [toast, setToast] = useState<ToastState>(null);
  function show(message: string) {
    const id = Date.now();
    setToast({ id, message });
    window.setTimeout(() => {
      setToast((t) => (t && t.id === id ? null : t));
    }, 2600);
  }
  return { toast, show };
}

function ToastHost({ toast }: { toast: ToastState }) {
  if (!toast) return null;
  return (
    <div className="fixed bottom-6 left-1/2 z-[100] -translate-x-1/2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-popover">
      {toast.message}
    </div>
  );
}

/* ---------------- mock data ---------------- */

const leadRanges = {
  "7d": [
    { d: "Mon", leads: 38 }, { d: "Tue", leads: 52 }, { d: "Wed", leads: 45 },
    { d: "Thu", leads: 61 }, { d: "Fri", leads: 58 }, { d: "Sat", leads: 70 }, { d: "Sun", leads: 64 },
  ],
  "30d": [
    { d: "W1", leads: 210 }, { d: "W2", leads: 268 }, { d: "W3", leads: 240 }, { d: "W4", leads: 312 },
  ],
  "90d": [
    { d: "Oct", leads: 640 }, { d: "Nov", leads: 710 }, { d: "Dec", leads: 890 },
  ],
};

const campaignPerf = [
  { name: "Skyline Residency", leads: 312 },
  { name: "Riverfront Towers", leads: 201 },
  { name: "Commercial Promo", leads: 94 },
  { name: "Site Visit Drive", leads: 58 },
  { name: "Premium Villa Launch", leads: 46 },
];

const socialStats = [
  { name: "Facebook", icon: Facebook, color: "text-blue-600 bg-blue-50", reach: "84.2K", engagement: "5.4%", followers: "12.1K", trendUp: true, trend: "+4.2%" },
  { name: "Instagram", icon: Instagram, color: "text-pink-500 bg-pink-50", reach: "128.6K", engagement: "7.8%", followers: "24.8K", trendUp: true, trend: "+9.1%" },
  { name: "YouTube", icon: Youtube, color: "text-red-500 bg-red-50", reach: "41.3K", engagement: "3.1%", followers: "6.4K", trendUp: false, trend: "-1.6%" },
  { name: "LinkedIn", icon: Linkedin, color: "text-sky-600 bg-sky-50", reach: "19.7K", engagement: "4.6%", followers: "3.9K", trendUp: true, trend: "+2.8%" },
];

const platformComparison = [
  { name: "Facebook", leads: 180, spend: 42 },
  { name: "Instagram", leads: 260, spend: 58 },
  { name: "YouTube", leads: 70, spend: 30 },
  { name: "LinkedIn", leads: 45, spend: 18 },
];

const cplTrend = [
  { d: "W1", cpl: 420 }, { d: "W2", cpl: 390 }, { d: "W3", cpl: 360 },
  { d: "W4", cpl: 345 }, { d: "W5", cpl: 310 }, { d: "W6", cpl: 298 },
];

const roiSparkline = [
  { d: "Jul", v: 2.1 }, { d: "Aug", v: 2.4 }, { d: "Sep", v: 2.6 },
  { d: "Oct", v: 2.9 }, { d: "Nov", v: 3.0 }, { d: "Dec", v: 3.2 },
];

const funnelStages = [
  { label: "New", count: 1842 },
  { label: "Contacted", count: 1320 },
  { label: "Qualified", count: 742 },
  { label: "Site Visit", count: 318 },
  { label: "Converted", count: 126 },
];

type PropertyRow = { property: string; leads: number; conversion: number; revenue: number };

const propertyPerf: PropertyRow[] = [
  { property: "Skyline Residency", leads: 312, conversion: 8.4, revenue: 42500000 },
  { property: "Riverfront Towers", leads: 201, conversion: 6.1, revenue: 28700000 },
  { property: "Commercial Space", leads: 94, conversion: 4.3, revenue: 15600000 },
  { property: "Premium Villa", leads: 58, conversion: 9.2, revenue: 36200000 },
];

const monthlyReports = [
  { period: "November 2026 Performance Report" },
  { period: "October 2026 Performance Report" },
  { period: "September 2026 Performance Report" },
  { period: "August 2026 Performance Report" },
];

const propertyOptions = ["All Properties", "Skyline Residency", "Riverfront Towers", "Commercial Space", "Premium Villa"];
const platformOptions = ["All Platforms", "Facebook", "Instagram", "YouTube", "LinkedIn"];
const rangeLabels: Record<keyof typeof leadRanges, string> = { "7d": "Last 7 days", "30d": "Last 30 days", "90d": "Last 90 days" };

function formatINR(n: number) {
  return `₹${(n / 100000).toFixed(1)}L`;
}

export default function AnalyticsPage() {
  const { toast, show } = useToast();
  const [range, setRange] = useState<keyof typeof leadRanges>("30d");
  const [customMode, setCustomMode] = useState(false);
  const [property, setProperty] = useState(propertyOptions[0]);
  const [platform, setPlatform] = useState(platformOptions[0]);

  const leadData = useMemo(() => leadRanges[range], [range]);

  const filteredProperties = useMemo(
    () => (property === "All Properties" ? propertyPerf : propertyPerf.filter((p) => p.property === property)),
    [property]
  );

  const filteredSocial = useMemo(
    () => (platform === "All Platforms" ? socialStats : socialStats.filter((s) => s.name === platform)),
    [platform]
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Analytics & Reports"
        description="Deep-dive performance across leads, campaigns and platforms."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Dropdown
              trigger={
                <button className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
                  {customMode ? "Custom range" : rangeLabels[range]}
                  <ChevronDown size={14} className="text-slate-400" />
                </button>
              }
            >
              {(close) => (
                <div className="py-1">
                  {(Object.keys(leadRanges) as (keyof typeof leadRanges)[]).map((r) => (
                    <button
                      key={r}
                      onClick={() => {
                        setRange(r);
                        setCustomMode(false);
                        close();
                      }}
                      className="flex w-full items-center rounded-lg px-2.5 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
                    >
                      {rangeLabels[r]}
                    </button>
                  ))}
                  <button
                    onClick={() => {
                      setCustomMode(true);
                      close();
                    }}
                    className="flex w-full items-center rounded-lg px-2.5 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
                  >
                    Custom range
                  </button>
                </div>
              )}
            </Dropdown>

            {customMode && (
              <div className="flex items-center gap-1.5">
                <input
                  type="date"
                  disabled
                  className="h-9 rounded-lg border border-slate-200 bg-slate-50 px-2 text-xs text-slate-400"
                />
                <span className="text-xs text-slate-400">to</span>
                <input
                  type="date"
                  disabled
                  className="h-9 rounded-lg border border-slate-200 bg-slate-50 px-2 text-xs text-slate-400"
                />
              </div>
            )}

            <select
              value={property}
              onChange={(e) => setProperty(e.target.value)}
              className="h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-sm text-slate-700 hover:bg-slate-50"
            >
              {propertyOptions.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>

            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              className="h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-sm text-slate-700 hover:bg-slate-50"
            >
              {platformOptions.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
        }
      />

      {/* Lead performance + campaign performance */}
      <div className="grid gap-4 lg:grid-cols-3">
        <FadeIn className="lg:col-span-2">
          <Card className="h-full p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900">Lead Performance</h3>
              <Badge tone="success">+18.2% vs last period</Badge>
            </div>
            <div className="mt-4 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={leadData}>
                  <CartesianGrid vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="d" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} width={30} />
                  <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 13 }} />
                  <Line type="monotone" dataKey="leads" stroke="#2563eb" strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </FadeIn>

        <FadeIn delay={0.05}>
          <Card className="h-full p-5">
            <h3 className="text-sm font-semibold text-slate-900">Campaign Performance</h3>
            <p className="text-xs text-slate-400">Leads by campaign</p>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={campaignPerf} layout="vertical" margin={{ left: 10 }}>
                  <CartesianGrid horizontal={false} stroke="#f1f5f9" />
                  <XAxis type="number" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={110}
                    tick={{ fontSize: 11, fill: "#475569" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 12 }} />
                  <Bar dataKey="leads" fill="#2563eb" radius={[0, 6, 6, 0]} barSize={14} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </FadeIn>
      </div>

      {/* Social media analytics */}
      <FadeIn>
        <Card className="p-5">
          <h3 className="text-sm font-semibold text-slate-900">Social Media Analytics</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredSocial.map((s) => (
              <div key={s.name} className="rounded-lg border border-slate-200 p-4">
                <div className="flex items-center justify-between">
                  <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${s.color}`}>
                    <s.icon size={15} />
                  </span>
                  <span className={`flex items-center gap-0.5 text-xs font-semibold ${s.trendUp ? "text-emerald-600" : "text-red-500"}`}>
                    {s.trendUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                    {s.trend}
                  </span>
                </div>
                <div className="mt-3 text-sm font-semibold text-slate-900">{s.name}</div>
                <div className="mt-2 space-y-1 text-xs text-slate-500">
                  <div className="flex justify-between"><span>Reach</span><span className="font-medium text-slate-700">{s.reach}</span></div>
                  <div className="flex justify-between"><span>Engagement</span><span className="font-medium text-slate-700">{s.engagement}</span></div>
                  <div className="flex justify-between"><span>Followers</span><span className="font-medium text-slate-700">{s.followers}</span></div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </FadeIn>

      {/* Platform comparison + CPL trend */}
      <div className="grid gap-4 lg:grid-cols-2">
        <FadeIn>
          <Card className="h-full p-5">
            <h3 className="text-sm font-semibold text-slate-900">Platform Comparison</h3>
            <p className="text-xs text-slate-400">Leads vs Spend (₹K)</p>
            <div className="mt-4 h-60">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={platformComparison}>
                  <CartesianGrid vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} width={30} />
                  <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="leads" name="Leads" fill="#2563eb" radius={[6, 6, 0, 0]} barSize={16} />
                  <Bar dataKey="spend" name="Spend (₹K)" fill="#93c5fd" radius={[6, 6, 0, 0]} barSize={16} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </FadeIn>

        <FadeIn delay={0.05}>
          <Card className="h-full p-5">
            <h3 className="text-sm font-semibold text-slate-900">Cost Per Lead Trend</h3>
            <p className="text-xs text-slate-400">₹ per lead, last 6 periods</p>
            <div className="mt-4 h-60">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={cplTrend}>
                  <CartesianGrid vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="d" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} width={34} />
                  <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 12 }} />
                  <Line type="monotone" dataKey="cpl" stroke="#1d4ed8" strokeWidth={2.5} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </FadeIn>
      </div>

      {/* ROI + funnel */}
      <div className="grid gap-4 lg:grid-cols-3">
        <FadeIn>
          <Card className="h-full p-5">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                <Target size={15} />
              </span>
              <h3 className="text-sm font-semibold text-slate-900">Marketing ROI</h3>
            </div>
            <div className="mt-4 text-4xl font-bold text-slate-900">3.2x</div>
            <p className="mt-1 text-xs text-slate-500">Return on every rupee of ad spend</p>
            <div className="mt-4 h-20">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={roiSparkline}>
                  <Line type="monotone" dataKey="v" stroke="#2563eb" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </FadeIn>

        <FadeIn delay={0.05} className="lg:col-span-2">
          <Card className="h-full p-5">
            <h3 className="text-sm font-semibold text-slate-900">Conversion Analytics</h3>
            <p className="text-xs text-slate-400">Lead funnel — stage drop-off</p>
            <div className="mt-5 space-y-2.5">
              {funnelStages.map((stage, i) => {
                const prev = i > 0 ? funnelStages[i - 1].count : stage.count;
                const dropoff = i > 0 ? Math.round(((prev - stage.count) / prev) * 100) : 0;
                const widthPct = 100 - i * 18;
                return (
                  <div key={stage.label} className="flex items-center gap-3">
                    <div
                      className="flex h-10 items-center justify-between rounded-lg bg-brand-600 px-3 text-xs font-medium text-white"
                      style={{ width: `${widthPct}%` }}
                    >
                      <span>{stage.label}</span>
                      <span className="font-semibold">{stage.count}</span>
                    </div>
                    {i > 0 && <span className="shrink-0 text-xs font-medium text-red-500">-{dropoff}%</span>}
                  </div>
                );
              })}
            </div>
          </Card>
        </FadeIn>
      </div>

      {/* Property-wise performance */}
      <FadeIn>
        <Card className="p-5">
          <h3 className="text-sm font-semibold text-slate-900">Property-wise Performance</h3>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[480px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-400">
                  <th className="pb-2 font-medium">Property</th>
                  <th className="pb-2 font-medium">Leads</th>
                  <th className="pb-2 font-medium">Conversion Rate</th>
                  <th className="pb-2 font-medium">Revenue Potential</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredProperties.map((p) => (
                  <tr key={p.property}>
                    <td className="py-2.5 font-medium text-slate-900">{p.property}</td>
                    <td className="py-2.5 text-slate-600">{p.leads}</td>
                    <td className="py-2.5 text-slate-600">{p.conversion.toFixed(1)}%</td>
                    <td className="py-2.5 text-slate-600">{formatINR(p.revenue)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </FadeIn>

      {/* Monthly reports */}
      <FadeIn>
        <Card className="p-5">
          <h3 className="text-sm font-semibold text-slate-900">Monthly Reports</h3>
          <div className="mt-3 space-y-1">
            {monthlyReports.map((r) => (
              <div key={r.period} className="flex items-center justify-between rounded-lg px-1 py-2.5 hover:bg-slate-50">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
                    <FileText size={15} />
                  </span>
                  <span className="text-sm font-medium text-slate-900">{r.period}</span>
                </div>
                <button
                  onClick={() => show("Demo: report download simulated")}
                  className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-brand-300 hover:text-brand-700"
                >
                  <Download size={13} /> Download
                </button>
              </div>
            ))}
          </div>
        </Card>
      </FadeIn>

      <ToastHost toast={toast} />
    </div>
  );
}
