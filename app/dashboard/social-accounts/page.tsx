"use client";

import { useMemo, useState } from "react";
import {
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
  Users,
  Share2,
  Megaphone,
  CalendarDays,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  ChevronDown,
  X,
  LucideIcon,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Dropdown from "@/components/ui/Dropdown";
import PageHeader from "@/components/dashboard/PageHeader";
import StatCard from "@/components/dashboard/StatCard";
import ConnectModal from "@/components/dashboard/ConnectModal";

type Platform = "Facebook" | "Instagram" | "YouTube" | "LinkedIn";

type Account = {
  platform: Platform;
  icon: LucideIcon;
  tint: string;
  connected: boolean;
  accountName: string;
  followers: number;
  followerLabel: string;
  reach: number;
  reachTrendUp: boolean;
  reachTrend: string;
  engagement: number;
  engagementTrendUp: boolean;
  engagementTrend: string;
};

const initialAccounts: Account[] = [
  {
    platform: "Facebook",
    icon: Facebook,
    tint: "text-blue-600 bg-blue-50",
    connected: true,
    accountName: "Skyline Developers — Official",
    followers: 24800,
    followerLabel: "Page likes",
    reach: 48200,
    reachTrendUp: true,
    reachTrend: "+6.2%",
    engagement: 3120,
    engagementTrendUp: true,
    engagementTrend: "+4.1%",
  },
  {
    platform: "Instagram",
    icon: Instagram,
    tint: "text-pink-600 bg-pink-50",
    connected: true,
    accountName: "@advobit",
    followers: 38500,
    followerLabel: "Followers",
    reach: 61400,
    reachTrendUp: true,
    reachTrend: "+11.8%",
    engagement: 5890,
    engagementTrendUp: true,
    engagementTrend: "+9.3%",
  },
  {
    platform: "YouTube",
    icon: Youtube,
    tint: "text-red-600 bg-red-50",
    connected: true,
    accountName: "ADVOBIT",
    followers: 9600,
    followerLabel: "Subscribers",
    reach: 21300,
    reachTrendUp: false,
    reachTrend: "-2.4%",
    engagement: 1240,
    engagementTrendUp: true,
    engagementTrend: "+1.6%",
  },
  {
    platform: "LinkedIn",
    icon: Linkedin,
    tint: "text-sky-600 bg-sky-50",
    connected: false,
    accountName: "ADVOBIT",
    followers: 6200,
    followerLabel: "Followers",
    reach: 9800,
    reachTrendUp: true,
    reachTrend: "+3.0%",
    engagement: 540,
    engagementTrendUp: true,
    engagementTrend: "+2.1%",
  },
];

type ActivityRow = {
  id: string;
  platform: Platform;
  post: string;
  reach: number;
  engagement: number;
  date: string;
  status: "Scheduled" | "Published" | "Draft" | "Failed";
};

const activityRows: ActivityRow[] = [
  { id: "a1", platform: "Instagram", post: "Reel — Skyline Residency Walkthrough", reach: 12400, engagement: 980, date: "15 Dec 2026", status: "Published" },
  { id: "a2", platform: "Facebook", post: "Carousel — Festive Offer Pricing", reach: 8600, engagement: 540, date: "14 Dec 2026", status: "Published" },
  { id: "a3", platform: "YouTube", post: "Short — Amenities Tour", reach: 5200, engagement: 310, date: "13 Dec 2026", status: "Published" },
  { id: "a4", platform: "LinkedIn", post: "Post — Customer Testimonial", reach: 0, engagement: 0, date: "17 Dec 2026", status: "Draft" },
  { id: "a5", platform: "Instagram", post: "Story — Site Visit Highlights", reach: 0, engagement: 0, date: "18 Dec 2026", status: "Scheduled" },
  { id: "a6", platform: "Facebook", post: "Video — Riverfront Towers Launch", reach: 0, engagement: 0, date: "19 Dec 2026", status: "Scheduled" },
  { id: "a7", platform: "YouTube", post: "Long-form — Project Walkthrough", reach: 0, engagement: 0, date: "16 Dec 2026", status: "Failed" },
  { id: "a8", platform: "Instagram", post: "Carousel — Premium Villas Pricing", reach: 15600, engagement: 1120, date: "12 Dec 2026", status: "Published" },
];

const statusTone: Record<ActivityRow["status"], "info" | "success" | "default" | "danger"> = {
  Scheduled: "info",
  Published: "success",
  Draft: "default",
  Failed: "danger",
};

function formatCompact(n: number) {
  if (n >= 1000) return `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}K`;
  return `${n}`;
}

export default function SocialAccountsPage() {
  const [accounts, setAccounts] = useState<Account[]>(initialAccounts);
  const [toast, setToast] = useState<string | null>(null);
  const [confirmPlatform, setConfirmPlatform] = useState<Platform | null>(null);
  const [platformFilter, setPlatformFilter] = useState<Platform | "All">("All");

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  }

  const [connectTarget, setConnectTarget] = useState<Platform | null>(null);

  function handleConnect(platform: Platform) {
    setConnectTarget(platform);
  }

  function finishConnect(platform: string) {
    setAccounts((prev) =>
      prev.map((a) => (a.platform === platform ? { ...a, connected: true } : a))
    );
    showToast(`${platform} connected`);
  }

  function requestDisconnect(platform: Platform) {
    setConfirmPlatform(platform);
  }

  function confirmDisconnect() {
    if (!confirmPlatform) return;
    const platform = confirmPlatform;
    setAccounts((prev) =>
      prev.map((a) => (a.platform === platform ? { ...a, connected: false } : a))
    );
    setConfirmPlatform(null);
    showToast(`Demo: connection simulated — ${platform} disconnected`);
  }

  const totalReach = useMemo(
    () => accounts.filter((a) => a.connected).reduce((s, a) => s + a.reach, 0),
    [accounts]
  );
  const totalEngagement = useMemo(
    () => accounts.filter((a) => a.connected).reduce((s, a) => s + a.engagement, 0),
    [accounts]
  );
  const connectedCount = useMemo(() => accounts.filter((a) => a.connected).length, [accounts]);
  const scheduledCount = useMemo(
    () => activityRows.filter((r) => r.status === "Scheduled").length,
    []
  );

  const filteredRows = useMemo(
    () =>
      platformFilter === "All"
        ? activityRows
        : activityRows.filter((r) => r.platform === platformFilter),
    [platformFilter]
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Social Media Accounts"
        description="Manage your connected platforms and monitor activity across channels."
      />

      {/* KPI row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Share2} label="Total Reach" value={totalReach} trend="+8.1%" up />
        <StatCard icon={Megaphone} label="Total Engagement" value={totalEngagement} trend="+5.4%" up />
        <StatCard icon={Users} label="Connected Accounts" value={connectedCount} trend={`${connectedCount}/4`} up />
        <StatCard icon={CalendarDays} label="Scheduled Posts" value={scheduledCount} trend="+2" up />
      </div>

      {/* Account cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {accounts.map((a) => (
          <Card key={a.platform} hover className={`p-5 ${!a.connected ? "bg-slate-50/60" : ""}`}>
            <div className="flex items-center justify-between">
              <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${a.tint}`}>
                <a.icon size={19} />
              </span>
              <Badge tone={a.connected ? "success" : "default"} dot>
                {a.connected ? "Connected" : "Not Connected"}
              </Badge>
            </div>

            {a.connected ? (
              <>
                <div className="mt-3 text-sm font-semibold text-slate-900">{a.platform}</div>
                <div className="truncate text-xs text-slate-500">{a.accountName}</div>
                <div className="mt-3 text-lg font-bold text-slate-900">
                  {formatCompact(a.followers)}
                  <span className="ml-1 text-xs font-normal text-slate-400">{a.followerLabel}</span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-3">
                  <div>
                    <div className="text-xs text-slate-400">Reach (7d)</div>
                    <div className="mt-0.5 flex items-center gap-1 text-sm font-semibold text-slate-900">
                      {formatCompact(a.reach)}
                      <span
                        className={`flex items-center text-xs font-semibold ${
                          a.reachTrendUp ? "text-emerald-600" : "text-red-500"
                        }`}
                      >
                        {a.reachTrendUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                        {a.reachTrend}
                      </span>
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Engagement (7d)</div>
                    <div className="mt-0.5 flex items-center gap-1 text-sm font-semibold text-slate-900">
                      {formatCompact(a.engagement)}
                      <span
                        className={`flex items-center text-xs font-semibold ${
                          a.engagementTrendUp ? "text-emerald-600" : "text-red-500"
                        }`}
                      >
                        {a.engagementTrendUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                        {a.engagementTrend}
                      </span>
                    </div>
                  </div>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  className="mt-4 w-full hover:border-red-300 hover:text-red-600"
                  onClick={() => requestDisconnect(a.platform)}
                >
                  Disconnect
                </Button>
              </>
            ) : (
              <>
                <div className="mt-3 text-sm font-semibold text-slate-900">{a.platform}</div>
                <p className="mt-1 text-xs text-slate-500">
                  Connect your {a.platform} account to start scheduling posts and tracking performance.
                </p>
                <Button
                  variant="primary"
                  size="sm"
                  className="mt-4 w-full"
                  onClick={() => handleConnect(a.platform)}
                >
                  Connect {a.platform}
                </Button>
              </>
            )}
          </Card>
        ))}
      </div>

      {/* Account activity table */}
      <Card className="p-5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-900">Account Activity</h3>
          <Dropdown
            trigger={
              <button className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
                <Filter size={13} className="text-slate-400" />
                {platformFilter === "All" ? "All platforms" : platformFilter}
                <ChevronDown size={13} className="text-slate-400" />
              </button>
            }
          >
            {(close) => (
              <div className="py-1">
                {(["All", "Facebook", "Instagram", "YouTube", "LinkedIn"] as const).map((p) => (
                  <button
                    key={p}
                    onClick={() => {
                      setPlatformFilter(p);
                      close();
                    }}
                    className="flex w-full items-center rounded-lg px-2.5 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
                  >
                    {p === "All" ? "All platforms" : p}
                  </button>
                ))}
              </div>
            )}
          </Dropdown>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs text-slate-400">
                <th className="py-2 font-medium">Platform</th>
                <th className="py-2 font-medium">Post</th>
                <th className="py-2 font-medium">Reach</th>
                <th className="py-2 font-medium">Engagement</th>
                <th className="py-2 font-medium">Date</th>
                <th className="py-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((r) => {
                const acc = accounts.find((a) => a.platform === r.platform);
                const Icon = acc?.icon ?? Facebook;
                return (
                  <tr key={r.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/60">
                    <td className="py-2.5">
                      <span className={`inline-flex h-7 w-7 items-center justify-center rounded-md ${acc?.tint}`}>
                        <Icon size={13} />
                      </span>
                    </td>
                    <td className="max-w-[260px] truncate py-2.5 font-medium text-slate-900">{r.post}</td>
                    <td className="py-2.5 text-slate-600">{r.reach ? formatCompact(r.reach) : "—"}</td>
                    <td className="py-2.5 text-slate-600">{r.engagement ? formatCompact(r.engagement) : "—"}</td>
                    <td className="py-2.5 text-slate-500">{r.date}</td>
                    <td className="py-2.5">
                      <Badge tone={statusTone[r.status]}>{r.status}</Badge>
                    </td>
                  </tr>
                );
              })}
              {filteredRows.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-sm text-slate-400">
                    No activity for this platform.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <ConnectModal
        platform={connectTarget}
        onClose={() => setConnectTarget(null)}
        onConnected={(pl) => finishConnect(pl)}
      />

      {/* Disconnect confirm dialog */}
      {confirmPlatform && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <Card className="w-full max-w-sm p-5">
            <div className="flex items-start justify-between">
              <h3 className="text-sm font-semibold text-slate-900">Disconnect {confirmPlatform}?</h3>
              <button
                onClick={() => setConfirmPlatform(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X size={16} />
              </button>
            </div>
            <p className="mt-2 text-sm text-slate-500">
              You can reconnect anytime.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <Button variant="outline" size="sm" onClick={() => setConfirmPlatform(null)}>
                Cancel
              </Button>
              <Button variant="danger" size="sm" onClick={confirmDisconnect}>
                Disconnect
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-popover">
          {toast}
        </div>
      )}
    </div>
  );
}
