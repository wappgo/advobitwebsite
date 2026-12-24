"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Youtube, Linkedin, Twitter, Instagram, ArrowUp } from "lucide-react";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/features", label: "Features" },
  { href: "/ai-search", label: "AI Search" },
  { href: "/subscription", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

const resources = [
  { href: "/how-it-works", label: "How It Works" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/contact", label: "Support" },
];

const socials = [
  { href: "#", icon: Youtube, label: "YouTube" },
  { href: "#", icon: Linkedin, label: "LinkedIn" },
  { href: "#", icon: Twitter, label: "Twitter" },
  { href: "#", icon: Instagram, label: "Instagram" },
];

export default function Footer() {
  const pathname = usePathname();
  if (pathname === "/login" || pathname === "/signup") return null;

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-brand-950 to-slate-950">
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-gold-500/15 blur-3xl" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "22px 22px" }}
      />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/60 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 pb-8 pt-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" aria-label="ADVOBIT home" className="inline-flex items-center rounded-xl bg-white px-4 py-2.5 shadow-card">
              <Image src="/images/logo-trim.png" alt="ADVOBIT" width={1200} height={281} className="h-9 w-auto" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              Your entire real estate marketing, powered by AI — content creation, advertising and
              lead generation in one workspace.
            </p>
            <p className="mt-4 text-sm font-semibold">
              <span className="bg-gradient-to-r from-brand-300 to-white bg-clip-text text-transparent box-decoration-clone">
                Create Smarter. Market Better. Grow Faster.
              </span>
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h4 className="text-sm font-semibold text-white">Quick Links</h4>
              <ul className="mt-5 space-y-3 text-sm text-white/60">
                {quickLinks.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="group inline-flex items-center gap-1 transition hover:text-white">
                      <span className="transition-transform duration-200 group-hover:translate-x-1">{l.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white">Resources</h4>
              <ul className="mt-5 space-y-3 text-sm text-white/60">
                {resources.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="group inline-flex items-center gap-1 transition hover:text-white">
                      <span className="transition-transform duration-200 group-hover:translate-x-1">{l.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white">Follow Us</h4>
              <div className="mt-5 flex items-center gap-5">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="text-white/70 transition-all duration-300 hover:-translate-y-1 hover:text-white"
                  >
                    <s.icon size={22} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row">
          <span>© {new Date().getFullYear()} ADVOBIT. All rights reserved.</span>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="transition hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="transition hover:text-white">Terms of Service</Link>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-all hover:-translate-y-0.5 hover:border-brand-400 hover:bg-brand-600 hover:text-white"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
