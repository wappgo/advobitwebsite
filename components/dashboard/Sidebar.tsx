"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  Sparkles,
  Clapperboard,
  Share2,
  CalendarDays,
  Megaphone,
  Magnet,
  Building2,
  Star,
  Bot,
  BarChart3,
  Users,
  CreditCard,
  Settings,
  ChevronsLeft,
  ChevronsRight,
  Home,
} from "lucide-react";

const nav = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Overview" },
  { href: "/dashboard/content-studio", icon: Sparkles, label: "AI Content Studio" },
  { href: "/dashboard/media-generator", icon: Clapperboard, label: "AI Image & Video Generator" },
  { href: "/dashboard/social-accounts", icon: Share2, label: "Social Media Accounts" },
  { href: "/dashboard/calendar", icon: CalendarDays, label: "Content Calendar" },
  { href: "/dashboard/ads", icon: Megaphone, label: "Advertisement Manager" },
  { href: "/dashboard/leads", icon: Magnet, label: "Leads & CRM" },
  { href: "/dashboard/properties", icon: Building2, label: "Property Management" },
  { href: "/dashboard/reviews", icon: Star, label: "Reviews & Reputation" },
  { href: "/dashboard/agents", icon: Bot, label: "AI Marketing Agents" },
  { href: "/dashboard/analytics", icon: BarChart3, label: "Analytics & Reports" },
  { href: "/dashboard/team", icon: Users, label: "Team Management" },
  { href: "/dashboard/billing", icon: CreditCard, label: "Billing & Subscription" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`hidden h-screen flex-col border-r border-slate-200 bg-white transition-all duration-200 lg:flex ${
        collapsed ? "w-[76px]" : "w-64"
      }`}
    >
      <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4">
        <Link href="/dashboard" aria-label="ADVOBIT dashboard" className="flex min-w-0 items-center">
          {collapsed ? (
            <span className="block h-8 w-10 overflow-hidden">
              <Image src="/images/logo-trim.png" alt="ADVOBIT" width={1200} height={281} className="h-auto w-[125px] max-w-none" />
            </span>
          ) : (
            <Image src="/images/logo-trim.png" alt="ADVOBIT" width={1200} height={281} className="h-9 w-auto" />
          )}
        </Link>
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto overflow-x-hidden px-2.5 py-4">
        {nav.map((n) => {
          const active = pathname === n.href;
          return (
            <Link
              key={n.href}
              href={n.href}
              title={collapsed ? n.label : undefined}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-brand-50 text-brand-700"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <n.icon size={17} strokeWidth={active ? 2.4 : 2} className="shrink-0" />
              {!collapsed && <span className="truncate">{n.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-2 border-t border-slate-200 p-2.5">
        <Link
          href="/dashboard/settings"
          title={collapsed ? "Settings" : undefined}
          className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
            pathname === "/dashboard/settings"
              ? "bg-brand-50 text-brand-700"
              : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
          }`}
        >
          <Settings size={17} className="shrink-0" />
          {!collapsed && <span>Settings</span>}
        </Link>

        <button
          onClick={() => setCollapsed((v) => !v)}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-900"
        >
          {collapsed ? <ChevronsRight size={17} /> : <ChevronsLeft size={17} />}
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </aside>
  );
}
