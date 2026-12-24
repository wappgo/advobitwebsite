"use client";

import { usePathname } from "next/navigation";
import Sidebar from "@/components/dashboard/Sidebar";
import Topbar from "@/components/dashboard/Topbar";

const titles: Record<string, string> = {
  "/dashboard": "Overview",
  "/dashboard/content-studio": "AI Content Studio",
  "/dashboard/media-generator": "AI Image & Video Generator",
  "/dashboard/social-accounts": "Social Media Accounts",
  "/dashboard/calendar": "Content Calendar",
  "/dashboard/ads": "Advertisement Manager",
  "/dashboard/leads": "Leads & CRM",
  "/dashboard/properties": "Property Management",
  "/dashboard/reviews": "Reviews & Reputation",
  "/dashboard/agents": "AI Marketing Agents",
  "/dashboard/analytics": "Analytics & Reports",
  "/dashboard/team": "Team Management",
  "/dashboard/billing": "Billing & Subscription",
  "/dashboard/settings": "Settings",
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const title = titles[pathname] ?? "Dashboard";

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <div className="flex min-h-screen flex-1 flex-col overflow-x-hidden">
        <Topbar title={title} />
        <main className="flex-1 px-4 py-6 sm:px-6">{children}</main>
      </div>
    </div>
  );
}
