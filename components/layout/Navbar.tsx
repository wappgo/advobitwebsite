"use client";

import Link from "next/link";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X, ArrowRight, Home, Info, Sparkles, Tag, Mail, LogIn, Phone } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
];

const mobileIcons: Record<string, typeof Home> = {
  Home,
  About: Info,
  Features: Sparkles,
  Pricing: Tag,
  Contact: Mail,
};

const trailingLinks = [
  { href: "/features", label: "Features" },
  { href: "/subscription", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    if (open) return;
    if (y > prev && y > 90) setHidden(true);
    else if (y < prev) setHidden(false);
  });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (pathname === "/login" || pathname === "/signup") return null;

  return (
    <>
    <motion.header
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/55 backdrop-blur-xl"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" aria-label="ADVOBIT home" className="flex items-center">
          <Image src="/images/logo-trim.png" alt="ADVOBIT" width={1200} height={281} priority className="h-11 w-auto" />
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                  active ? "bg-brand-900 text-white" : "text-slate-700 hover:bg-brand-50 hover:text-brand-900"
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          {trailingLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                  active ? "bg-brand-900 text-white" : "text-slate-700 hover:bg-brand-50 hover:text-brand-900"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <Button href="/signup" iconRight={<ArrowRight size={16} />}>
            Get Started
          </Button>
        </div>

        <button
          className="text-brand-900 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

    </motion.header>

    <AnimatePresence>
      {open && (
        <motion.div
          key="drawer"
          className="fixed inset-0 z-[100] md:hidden"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className="absolute inset-0 bg-brand-900/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.aside
            className="absolute right-0 top-0 flex h-full w-[84%] max-w-[340px] flex-col overflow-y-auto bg-white shadow-[-20px_0_60px_-20px_rgba(9,30,63,0.5)]"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
          >
            <div className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-[#0b2a5c] to-brand-800 px-5 pb-6 pt-5">
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-500/30 blur-2xl" />
              <div className="relative flex items-center justify-between">
                <span className="flex items-center rounded-xl bg-white px-3 py-2 shadow-card">
                  <Image src="/images/logo-trim.png" alt="ADVOBIT" width={1200} height={281} className="h-8 w-auto" />
                </span>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
                >
                  <X size={18} />
                </button>
              </div>
              <p className="relative mt-4 text-sm leading-relaxed text-white/70">
                AI-powered marketing for modern real estate.
              </p>
            </div>

            <nav className="flex-1 px-4 py-4">
              {[...links, ...trailingLinks].map((link, i) => {
                const Icon = mobileIcons[link.label] ?? Home;
                const active = pathname === link.href;
                return (
                  <motion.div
                    key={link.href + link.label}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`mb-1 flex items-center gap-3 rounded-xl px-3.5 py-3 text-[15px] font-semibold transition ${
                        active ? "bg-brand-900 text-white" : "text-slate-700 hover:bg-brand-50"
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                          active ? "bg-white/15 text-white" : "bg-brand-50 text-brand-700"
                        }`}
                      >
                        <Icon size={17} />
                      </span>
                      {link.label}
                      <ArrowRight size={15} className={`ml-auto ${active ? "text-white/70" : "text-slate-300"}`} />
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="border-t border-slate-100 px-5 pb-6 pt-4">
              <Button href="/signup" size="lg" className="w-full" iconRight={<ArrowRight size={18} />}>
                Get Started
              </Button>
              <Button href="/login" variant="outline" size="lg" className="mt-2.5 w-full" icon={<LogIn size={16} />}>
                Log in
              </Button>
              <Link
                href="/talk-to-sales"
                onClick={() => setOpen(false)}
                className="mt-4 flex items-center justify-center gap-2 text-xs font-medium text-slate-500"
              >
                <Phone size={13} /> Talk to Sales
              </Link>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}
