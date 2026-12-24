"use client";

import Link from "next/link";
import { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline" | "outlineLight" | "white" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

const lift = "hover:-translate-y-0.5 active:translate-y-0";

const variants: Record<Variant, string> = {
  primary: `bg-brand-900 text-white shadow-card hover:bg-brand-800 hover:shadow-popover ${lift}`,
  secondary: `bg-slate-900 text-white shadow-card hover:bg-slate-800 hover:shadow-popover ${lift}`,
  outline: `border border-slate-300 bg-white text-brand-900 hover:border-brand-900 hover:bg-brand-50 ${lift}`,
  outlineLight: `border border-white/30 bg-transparent text-white hover:bg-white/10 ${lift}`,
  white: `bg-white text-brand-700 shadow-lg shadow-black/20 hover:bg-brand-50 ${lift}`,
  ghost: "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
  danger: `bg-red-600 text-white shadow-card hover:bg-red-700 ${lift}`,
};

const sizes: Record<Size, string> = {
  sm: "h-8 px-3.5 text-xs gap-1.5",
  md: "h-10 px-5 text-sm gap-2",
  lg: "h-12 px-8 text-base gap-2",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  className = "",
  icon,
  iconRight,
  ...props
}: {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  href?: string;
  className?: string;
  icon?: ReactNode;
  iconRight?: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  const classes = `group inline-flex items-center justify-center whitespace-nowrap rounded-full font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-60 ${variants[variant]} ${sizes[size]} ${className}`;
  const right = iconRight ? (
    <span className="inline-flex transition-transform duration-200 group-hover:translate-x-0.5">{iconRight}</span>
  ) : null;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {icon}
        {children}
        {right}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {icon}
      {children}
      {right}
    </button>
  );
}
