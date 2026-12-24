"use client";

import { LucideIcon, ArrowDownRight, ArrowUpRight } from "lucide-react";
import Counter from "@/components/ui/Counter";

export default function StatCard({
  icon: Icon,
  label,
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  trend,
  up = true,
}: {
  icon: LucideIcon;
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  trend?: string;
  up?: boolean;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-card transition-shadow hover:shadow-card-hover">
      <div className="flex items-center justify-between">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
          <Icon size={17} />
        </span>
        {trend && (
          <span
            className={`flex items-center gap-0.5 text-xs font-semibold ${
              up ? "text-emerald-600" : "text-red-500"
            }`}
          >
            {up ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
            {trend}
          </span>
        )}
      </div>
      <div className="mt-3 text-2xl font-bold text-slate-900">
        <Counter value={value} prefix={prefix} suffix={suffix} decimals={decimals} />
      </div>
      <div className="mt-1 text-xs text-slate-500">{label}</div>
    </div>
  );
}
