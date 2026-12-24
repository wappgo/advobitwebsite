"use client";

import { useMemo, useState } from "react";
import {
  Plus,
  X,
  Check,
  Search,
  MoreVertical,
  Edit2,
  Eye,
  PlayCircle,
  PauseCircle,
  Facebook,
  Wallet,
  BarChart3,
  Target,
  Percent,
  TrendingUp,
  MousePointerClick,
  CheckCircle2,
} from "lucide-react";
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Dropdown from "@/components/ui/Dropdown";
import PageHeader from "@/components/dashboard/PageHeader";
import StatCard from "@/components/dashboard/StatCard";

type Platform = "Meta" | "Google";
type Status = "Active" | "Paused" | "Ended";

interface Campaign {
  id: string;
  name: string;
  platform: Platform;
  objective: string;
  budget: number;
  spend: number;
  impressions: number;
  clicks: number;
  leads: number;
  roi: number;
  status: Status;
}

const initialCampaigns: Campaign[] = [
  { id: "c1", name: "Skyline Residency — Festive Offer", platform: "Meta", objective: "Lead Generation", budget: 3000, spend: 42500, impressions: 318000, clicks: 9200, leads: 312, roi: 4.1, status: "Active" },
  { id: "c2", name: "Riverfront Towers — Launch", platform: "Meta", objective: "Brand Awareness", budget: 2000, spend: 27800, impressions: 204000, clicks: 5400, leads: 141, roi: 2.6, status: "Active" },
  { id: "c3", name: "Commercial Space — B2B Reach", platform: "Google", objective: "Website Traffic", budget: 1500, spend: 19600, impressions: 98000, clicks: 3800, leads: 86, roi: 2.1, status: "Paused" },
  { id: "c4", name: "Premium Villas — Search Intent", platform: "Google", objective: "Conversions", budget: 2500, spend: 38200, impressions: 142000, clicks: 6100, leads: 204, roi: 3.8, status: "Active" },
  { id: "c5", name: "Diwali Carousel — Retarget", platform: "Meta", objective: "Conversions", budget: 1200, spend: 15400, impressions: 76000, clicks: 2100, leads: 58, roi: 1.9, status: "Ended" },
  { id: "c6", name: "Site Visit Drive — Indore", platform: "Google", objective: "Lead Generation", budget: 1800, spend: 22900, impressions: 110000, clicks: 4300, leads: 97, roi: 2.9, status: "Active" },
];

const spendLeadsData = [
  { d: "Mon", spend: 8200, leads: 36 },
  { d: "Tue", spend: 9400, leads: 48 },
  { d: "Wed", spend: 7600, leads: 41 },
  { d: "Thu", spend: 10200, leads: 59 },
  { d: "Fri", spend: 11800, leads: 64 },
  { d: "Sat", spend: 13500, leads: 73 },
  { d: "Sun", spend: 12100, leads: 68 },
];

const platformIcon: Record<Platform, typeof Facebook> = {
  Meta: Facebook,
  Google: Target,
};

const statusTone: Record<Status, "success" | "warning" | "default"> = {
  Active: "success",
  Paused: "warning",
  Ended: "default",
};

const objectives = ["Lead Generation", "Brand Awareness", "Website Traffic", "Conversions"];
const ageRanges = ["18-24", "25-34", "35-44", "45-54", "55+"];
const interestOptions = ["Real Estate Investment", "Home Buyers", "Luxury Lifestyle", "NRI Buyers", "Commercial Investors"];
const creativeOptions = [
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&q=80",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&q=80",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80",
];

type Toast = { id: number; message: string; tone: "success" | "info" };

let toastCounter = 0;

function fmtINR(n: number) {
  return `₹${n.toLocaleString("en-IN")}`;
}

export default function AdsManagerPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>(initialCampaigns);
  const [tab, setTab] = useState<"Overview" | "Meta Ads" | "Google Ads">("Overview");
  const [search, setSearch] = useState("");
  const [platformFilter, setPlatformFilter] = useState<"All" | Platform>("All");
  const [statusFilter, setStatusFilter] = useState<"All" | Status>("All");
  const [showModal, setShowModal] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [confirmPauseId, setConfirmPauseId] = useState<string | null>(null);

  function pushToast(message: string, tone: "success" | "info" = "success") {
    const id = ++toastCounter;
    setToasts((t) => [...t, { id, message, tone }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3000);
  }

  const tabFiltered = useMemo(() => {
    if (tab === "Meta Ads") return campaigns.filter((c) => c.platform === "Meta");
    if (tab === "Google Ads") return campaigns.filter((c) => c.platform === "Google");
    return campaigns;
  }, [campaigns, tab]);

  const kpis = useMemo(() => {
    const totalSpend = tabFiltered.reduce((s, c) => s + c.spend, 0);
    const totalImpressions = tabFiltered.reduce((s, c) => s + c.impressions, 0);
    const totalClicks = tabFiltered.reduce((s, c) => s + c.clicks, 0);
    const totalLeads = tabFiltered.reduce((s, c) => s + c.leads, 0);
    const cpl = totalLeads ? totalSpend / totalLeads : 0;
    const convRate = totalClicks ? (totalLeads / totalClicks) * 100 : 0;
    const avgRoi = tabFiltered.length ? tabFiltered.reduce((s, c) => s + c.roi, 0) / tabFiltered.length : 0;
    return { totalSpend, totalImpressions, totalClicks, totalLeads, cpl, convRate, avgRoi };
  }, [tabFiltered]);

  const visibleCampaigns = useMemo(() => {
    return tabFiltered.filter((c) => {
      const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase());
      const matchesPlatform = platformFilter === "All" || c.platform === platformFilter;
      const matchesStatus = statusFilter === "All" || c.status === statusFilter;
      return matchesSearch && matchesPlatform && matchesStatus;
    });
  }, [tabFiltered, search, platformFilter, statusFilter]);

  function toggleStatus(id: string) {
    setCampaigns((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        const next: Status = c.status === "Active" ? "Paused" : "Active";
        return { ...c, status: next };
      })
    );
    const c = campaigns.find((x) => x.id === id);
    pushToast(`${c?.name ?? "Campaign"} ${c?.status === "Active" ? "paused" : "resumed"}`);
  }

  function handleLaunch(newCampaign: Campaign) {
    setCampaigns((prev) => [newCampaign, ...prev]);
    pushToast("Campaign created successfully");
    setShowModal(false);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Advertisement Manager"
        description="Create, monitor and optimize your Meta and Google ad campaigns."
        actions={
          <Button icon={<Plus size={16} />} onClick={() => setShowModal(true)}>
            Create Campaign
          </Button>
        }
      />

      {/* Tabs */}
      <div className="flex w-full gap-1 overflow-x-auto rounded-lg border border-slate-200 bg-white p-1">
        {(["Overview", "Meta Ads", "Google Ads"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium transition-colors ${
              tab === t ? "bg-brand-600 text-white" : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* KPI cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <StatCard icon={Wallet} label="Total Ad Spend" value={kpis.totalSpend} prefix="₹" />
        <StatCard icon={Eye} label="Impressions" value={kpis.totalImpressions} />
        <StatCard icon={MousePointerClick} label="Clicks" value={kpis.totalClicks} />
        <StatCard icon={Target} label="Cost Per Lead" value={Math.round(kpis.cpl)} prefix="₹" />
        <StatCard icon={Percent} label="Conversion Rate" value={kpis.convRate} decimals={1} suffix="%" />
        <StatCard icon={TrendingUp} label="Campaign ROI" value={kpis.avgRoi} decimals={1} suffix="x" />
      </div>

      {/* Chart */}
      <Card className="p-5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-900">Spend &amp; Leads — Last 7 Days</h3>
          <BarChart3 size={16} className="text-slate-400" />
        </div>
        <div className="mt-4 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={spendLeadsData}>
              <CartesianGrid vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="d" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="left" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} width={40} />
              <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} width={30} />
              <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar yAxisId="left" dataKey="spend" name="Spend (₹)" fill="#bfdbfe" radius={[6, 6, 0, 0]} barSize={24} />
              <Line yAxisId="right" type="monotone" dataKey="leads" name="Leads" stroke="#2563eb" strokeWidth={2.5} dot={{ r: 3 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search campaigns..."
              className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-700 placeholder:text-slate-400 focus:border-brand-400 focus:outline-none"
            />
          </div>
          <select
            value={platformFilter}
            onChange={(e) => setPlatformFilter(e.target.value as "All" | Platform)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-brand-400 focus:outline-none"
          >
            <option value="All">All Platforms</option>
            <option value="Meta">Meta</option>
            <option value="Google">Google</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as "All" | Status)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-brand-400 focus:outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Paused">Paused</option>
            <option value="Ended">Ended</option>
          </select>
        </div>
      </Card>

      {/* Campaign table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[960px] text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/60 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-5 py-3">Campaign Name</th>
                <th className="px-3 py-3">Platform</th>
                <th className="px-3 py-3">Budget</th>
                <th className="px-3 py-3">Spend</th>
                <th className="px-3 py-3">Impressions</th>
                <th className="px-3 py-3">Clicks</th>
                <th className="px-3 py-3">Leads</th>
                <th className="px-3 py-3">CPL</th>
                <th className="px-3 py-3">ROI</th>
                <th className="px-3 py-3">Status</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visibleCampaigns.map((c) => {
                const Icon = platformIcon[c.platform];
                const cpl = c.leads ? Math.round(c.spend / c.leads) : 0;
                return (
                  <tr key={c.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/70">
                    <td className="px-5 py-3 font-medium text-slate-900">{c.name}</td>
                    <td className="px-3 py-3">
                      <span className="inline-flex items-center gap-1.5 text-slate-600">
                        <Icon size={14} /> {c.platform}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-slate-600">{fmtINR(c.budget)}/day</td>
                    <td className="px-3 py-3 text-slate-600">{fmtINR(c.spend)}</td>
                    <td className="px-3 py-3 text-slate-600">{c.impressions.toLocaleString("en-IN")}</td>
                    <td className="px-3 py-3 text-slate-600">{c.clicks.toLocaleString("en-IN")}</td>
                    <td className="px-3 py-3 text-slate-600">{c.leads}</td>
                    <td className="px-3 py-3 text-slate-600">{fmtINR(cpl)}</td>
                    <td className="px-3 py-3 text-slate-600">{c.roi.toFixed(1)}x</td>
                    <td className="px-3 py-3">
                      <Badge tone={statusTone[c.status]} dot>
                        {c.status}
                      </Badge>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <Dropdown
                        align="right"
                        trigger={
                          <button className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600">
                            <MoreVertical size={16} />
                          </button>
                        }
                      >
                        {(close) => (
                          <div className="py-1">
                            {c.status !== "Ended" && (
                              <button
                                onClick={() => {
                                  if (c.status === "Active") {
                                    setConfirmPauseId(c.id);
                                  } else {
                                    toggleStatus(c.id);
                                  }
                                  close();
                                }}
                                className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
                              >
                                {c.status === "Active" ? <PauseCircle size={14} /> : <PlayCircle size={14} />}
                                {c.status === "Active" ? "Pause" : "Resume"}
                              </button>
                            )}
                            <button
                              onClick={() => {
                                pushToast(`Editing ${c.name}`, "info");
                                close();
                              }}
                              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
                            >
                              <Edit2 size={14} /> Edit
                            </button>
                            <button
                              onClick={() => {
                                pushToast(`Viewing performance for ${c.name}`, "info");
                                close();
                              }}
                              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
                            >
                              <Eye size={14} /> View Performance
                            </button>
                          </div>
                        )}
                      </Dropdown>
                    </td>
                  </tr>
                );
              })}
              {visibleCampaigns.length === 0 && (
                <tr>
                  <td colSpan={11} className="px-5 py-10 text-center text-sm text-slate-400">
                    No campaigns match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Pause confirmation dialog */}
      {confirmPauseId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="fixed inset-0 bg-slate-900/30" onClick={() => setConfirmPauseId(null)} />
          <div className="relative w-full max-w-sm rounded-xl border border-slate-200 bg-white p-5 shadow-popover">
            <h4 className="text-sm font-semibold text-slate-900">Pause this campaign?</h4>
            <p className="mt-1.5 text-sm text-slate-500">
              The campaign will stop serving ads immediately. You can resume it anytime.
            </p>
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="outline" size="sm" onClick={() => setConfirmPauseId(null)}>
                Cancel
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={() => {
                  toggleStatus(confirmPauseId);
                  setConfirmPauseId(null);
                }}
              >
                Pause Campaign
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Create campaign modal */}
      {showModal && <CreateCampaignModal onClose={() => setShowModal(false)} onLaunch={handleLaunch} />}

      {/* Toasts */}
      <div className="fixed bottom-5 right-5 z-[60] flex flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-popover"
          >
            <CheckCircle2 size={15} className="text-emerald-500" />
            {t.message}
          </div>
        ))}
      </div>
    </div>
  );
}

function CreateCampaignModal({
  onClose,
  onLaunch,
}: {
  onClose: () => void;
  onLaunch: (c: Campaign) => void;
}) {
  const [name, setName] = useState("");
  const [platform, setPlatform] = useState<Platform>("Meta");
  const [objective, setObjective] = useState(objectives[0]);
  const [budget, setBudget] = useState("");
  const [locations, setLocations] = useState<string[]>(["Indore"]);
  const [locationInput, setLocationInput] = useState("");
  const [ageRange, setAgeRange] = useState(ageRanges[1]);
  const [interests, setInterests] = useState<string[]>([interestOptions[0]]);
  const [creative, setCreative] = useState(creativeOptions[0]);
  const [error, setError] = useState("");

  function addLocation() {
    const v = locationInput.trim();
    if (v && !locations.includes(v)) {
      setLocations((l) => [...l, v]);
    }
    setLocationInput("");
  }

  function toggleInterest(i: string) {
    setInterests((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));
  }

  function handleSubmit() {
    if (!name.trim() || !budget.trim() || Number(budget) <= 0) {
      setError("Campaign name and a valid daily budget are required.");
      return;
    }
    const newCampaign: Campaign = {
      id: `c${Date.now()}`,
      name: name.trim(),
      platform,
      objective,
      budget: Number(budget),
      spend: 0,
      impressions: 0,
      clicks: 0,
      leads: 0,
      roi: 0,
      status: "Active",
    };
    onLaunch(newCampaign);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8">
      <div className="fixed inset-0 bg-slate-900/30" onClick={onClose} />
      <div className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-popover">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h3 className="text-base font-semibold text-slate-900">Create Campaign</h3>
          <button onClick={onClose} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600">
            <X size={18} />
          </button>
        </div>

        <div className="space-y-5 px-5 py-5">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-600">Campaign Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. New Year Launch Offer"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-600">Platform</label>
            <div className="grid grid-cols-2 gap-2">
              {(["Meta", "Google"] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPlatform(p)}
                  className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                    platform === p
                      ? "border-brand-600 bg-brand-50 text-brand-700"
                      : "border-slate-200 text-slate-600 hover:border-brand-300"
                  }`}
                >
                  {p === "Meta" ? <Facebook size={15} /> : <Target size={15} />}
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-600">Objective</label>
              <select
                value={objective}
                onChange={(e) => setObjective(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-400 focus:outline-none"
              >
                {objectives.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-600">Budget (₹/day)</label>
              <input
                type="number"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="2000"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-600">Audience Targeting — Locations</label>
            <div className="flex flex-wrap gap-1.5 rounded-lg border border-slate-200 p-2">
              {locations.map((loc) => (
                <span
                  key={loc}
                  className="flex items-center gap-1 rounded-md bg-brand-50 px-2 py-1 text-xs font-medium text-brand-700"
                >
                  {loc}
                  <button type="button" onClick={() => setLocations((l) => l.filter((x) => x !== loc))}>
                    <X size={11} />
                  </button>
                </span>
              ))}
              <input
                value={locationInput}
                onChange={(e) => setLocationInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addLocation();
                  }
                }}
                placeholder="Type a city and press Enter"
                className="min-w-[140px] flex-1 border-0 px-1 py-1 text-sm focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-600">Age Range</label>
            <select
              value={ageRange}
              onChange={(e) => setAgeRange(e.target.value)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-400 focus:outline-none"
            >
              {ageRanges.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-600">Interests</label>
            <div className="flex flex-wrap gap-2">
              {interestOptions.map((i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => toggleInterest(i)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                    interests.includes(i)
                      ? "border-brand-600 bg-brand-600 text-white"
                      : "border-slate-200 text-slate-600 hover:border-brand-300"
                  }`}
                >
                  {i}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-600">Ad Creative</label>
            <div className="grid grid-cols-3 gap-2">
              {creativeOptions.map((src) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setCreative(src)}
                  className={`relative overflow-hidden rounded-lg border-2 ${
                    creative === src ? "border-brand-600" : "border-transparent"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="Ad creative option" className="h-20 w-full object-cover" />
                  {creative === src && (
                    <span className="absolute right-1 top-1 rounded-full bg-brand-600 p-0.5 text-white">
                      <Check size={12} />
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}
        </div>

        <div className="flex justify-end gap-2 border-t border-slate-200 px-5 py-4">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Launch Campaign</Button>
        </div>
      </div>
    </div>
  );
}
