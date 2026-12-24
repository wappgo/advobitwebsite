"use client";

import Link from "next/link";
import {
  Search,
  Bell,
  HelpCircle,
  ChevronDown,
  Building2,
  LogOut,
  User,
  Settings,
  Check,
} from "lucide-react";
import Dropdown from "@/components/ui/Dropdown";
import Badge from "@/components/ui/Badge";

const notifications = [
  { title: "New lead captured", desc: "Rohit Mehta via Instagram ad", time: "5m ago", unread: true },
  { title: "Campaign budget alert", desc: "Diwali Festive Offer at 80% of budget", time: "1h ago", unread: true },
  { title: "New 5★ review", desc: "Google Business Profile — AI reply suggested", time: "3h ago", unread: true },
  { title: "Content published", desc: "Reel for Skyline Residency is live", time: "1d ago", unread: false },
];

const workspaces = ["Skyline Developers", "Horizon Realty", "Nair Realty Brokerage"];

export default function Topbar({ title }: { title: string }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white/90 px-6 backdrop-blur">
      <div className="flex min-w-0 items-center gap-6">
        <h1 className="truncate font-display text-lg font-bold text-slate-900">{title}</h1>

        <Dropdown
          align="left"
          trigger={
            <button className="hidden items-center gap-2 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 sm:flex">
              <Building2 size={14} className="text-slate-400" />
              Skyline Developers
              <ChevronDown size={14} className="text-slate-400" />
            </button>
          }
        >
          {(close) => (
            <div className="py-1">
              <div className="px-2.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
                Switch workspace
              </div>
              {workspaces.map((w, i) => (
                <button
                  key={w}
                  onClick={close}
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
                >
                  {w}
                  {i === 0 && <Check size={14} className="text-brand-600" />}
                </button>
              ))}
            </div>
          )}
        </Dropdown>
      </div>

      <div className="flex items-center gap-2">
        <div className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 md:flex">
          <Search size={15} className="text-slate-400" />
          <input
            placeholder="Search properties, leads, campaigns…"
            className="w-56 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
          />
          <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 text-[10px] font-medium text-slate-400">
            ⌘K
          </kbd>
        </div>

        <Link
          href="#"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
        >
          <HelpCircle size={18} />
        </Link>

        <Dropdown
          width="w-80"
          trigger={
            <button className="relative flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-900">
              <Bell size={18} />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
            </button>
          }
        >
          {() => (
            <div>
              <div className="flex items-center justify-between px-2.5 py-2">
                <span className="text-sm font-semibold text-slate-900">Notifications</span>
                <Badge tone="brand">3 new</Badge>
              </div>
              <div className="max-h-80 space-y-0.5 overflow-y-auto">
                {notifications.map((n) => (
                  <div
                    key={n.title}
                    className="flex items-start gap-2.5 rounded-lg px-2.5 py-2.5 hover:bg-slate-50"
                  >
                    <span
                      className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                        n.unread ? "bg-brand-600" : "bg-transparent"
                      }`}
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-slate-900">{n.title}</div>
                      <div className="truncate text-xs text-slate-500">{n.desc}</div>
                      <div className="mt-0.5 text-[11px] text-slate-400">{n.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Dropdown>

        <Dropdown
          trigger={
            <button className="flex items-center gap-2 rounded-lg px-1.5 py-1 hover:bg-slate-100">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-xs font-semibold text-white">
                RM
              </span>
              <ChevronDown size={14} className="hidden text-slate-400 sm:block" />
            </button>
          }
        >
          {(close) => (
            <div className="py-1">
              <div className="px-2.5 py-2">
                <div className="text-sm font-semibold text-slate-900">Rohit Malhotra</div>
                <div className="text-xs text-slate-500">Professional Plan</div>
              </div>
              <div className="my-1 h-px bg-slate-100" />
              <Link
                href="/dashboard/settings"
                onClick={close}
                className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-slate-700 hover:bg-slate-50"
              >
                <User size={15} /> Profile
              </Link>
              <Link
                href="/dashboard/settings"
                onClick={close}
                className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-slate-700 hover:bg-slate-50"
              >
                <Settings size={15} /> Settings
              </Link>
              <div className="my-1 h-px bg-slate-100" />
              <Link
                href="/"
                onClick={close}
                className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-red-600 hover:bg-red-50"
              >
                <LogOut size={15} /> Log out
              </Link>
            </div>
          )}
        </Dropdown>
      </div>
    </header>
  );
}
