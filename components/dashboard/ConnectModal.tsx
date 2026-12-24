"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Button from "@/components/ui/Button";
import {
  Building2,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
  Megaphone,
  MessageSquare,
  Check,
  X,
  ShieldCheck,
  Loader2,
  ArrowLeftRight,
  Lock,
  type LucideIcon,
} from "lucide-react";

type Cfg = {
  icon: LucideIcon;
  brand: string; // tailwind bg for the icon tile
  pick: string; // label for the account chooser
  perms: string[];
  accounts: { name: string; sub: string }[];
};

const CONFIG: Record<string, Cfg> = {
  Facebook: {
    icon: Facebook,
    brand: "bg-[#1877f2]",
    pick: "Choose a Facebook Page",
    perms: ["Publish posts & reels to your Page", "Read Page insights and reach", "Manage comments and messages", "Run ads on your behalf"],
    accounts: [
      { name: "Skyline Developers", sub: "Business Page · 12.4K followers" },
      { name: "Skyline Residency", sub: "Project Page · 3.1K followers" },
    ],
  },
  Instagram: {
    icon: Instagram,
    brand: "bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af]",
    pick: "Choose an Instagram account",
    perms: ["Publish photos, reels & stories", "Read profile and post insights", "Reply to comments and DMs"],
    accounts: [
      { name: "@skylinedevelopers", sub: "Business · 8.9K followers" },
      { name: "@skyline.residency", sub: "Business · 2.2K followers" },
    ],
  },
  YouTube: {
    icon: Youtube,
    brand: "bg-[#ff0000]",
    pick: "Choose a YouTube channel",
    perms: ["Upload videos and Shorts", "Read channel analytics", "Manage titles, tags and thumbnails"],
    accounts: [{ name: "Skyline Developers", sub: "Channel · 4.6K subscribers" }],
  },
  LinkedIn: {
    icon: Linkedin,
    brand: "bg-[#0a66c2]",
    pick: "Choose a LinkedIn page",
    perms: ["Post updates to your company page", "Read page analytics", "View followers and engagement"],
    accounts: [{ name: "Skyline Developers Pvt. Ltd.", sub: "Company page · 1.8K followers" }],
  },
  "Google Ads": {
    icon: Megaphone,
    brand: "bg-brand-600",
    pick: "Choose an ad account",
    perms: ["Create and edit campaigns", "Read spend, clicks and conversions", "Manage budgets and bids"],
    accounts: [
      { name: "Skyline Developers", sub: "Account ID 482-119-7305" },
      { name: "Skyline Residency (Launch)", sub: "Account ID 771-204-9918" },
    ],
  },
  "WhatsApp Business": {
    icon: MessageSquare,
    brand: "bg-emerald-500",
    pick: "Choose a business number",
    perms: ["Send template & broadcast messages", "Receive and reply to lead chats", "Read delivery and read receipts"],
    accounts: [{ name: "+91 98765 43210", sub: "Verified business number" }],
  },
};

const FALLBACK: Cfg = {
  icon: Building2,
  brand: "bg-brand-600",
  pick: "Choose an account",
  perms: ["Publish content on your behalf", "Read account analytics"],
  accounts: [{ name: "Skyline Developers", sub: "Primary account" }],
};

const PROGRESS = ["Verifying permissions", "Fetching your account details", "Syncing profile & insights"];

type Step = "perm" | "account" | "connecting" | "done";

export default function ConnectModal({
  platform,
  onClose,
  onConnected,
}: {
  platform: string | null;
  onClose: () => void;
  onConnected: (platform: string, account: string) => void;
}) {
  const [step, setStep] = useState<Step>("perm");
  const [sel, setSel] = useState(0);
  const [tick, setTick] = useState(0);

  const cfg = (platform && CONFIG[platform]) || FALLBACK;
  const Icon = cfg.icon;

  useEffect(() => {
    if (platform) {
      setStep("perm");
      setSel(0);
      setTick(0);
    }
  }, [platform]);

  useEffect(() => {
    if (step !== "connecting") return;
    const ids = [
      setTimeout(() => setTick(1), 700),
      setTimeout(() => setTick(2), 1400),
      setTimeout(() => setTick(3), 2100),
      setTimeout(() => {
        setStep("done");
        if (platform) onConnected(platform, cfg.accounts[sel].name);
      }, 2500),
    ];
    return () => ids.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  if (!platform) return null;

  const busy = step === "connecting";

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={busy ? undefined : onClose} />
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-popover"
      >
        {!busy && (
          <button onClick={onClose} className="absolute right-3 top-3 z-10 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600">
            <X size={16} />
          </button>
        )}

        {/* header: ADVOBIT <-> Platform */}
        <div className="flex items-center justify-center gap-3 border-b border-slate-100 bg-gradient-to-b from-brand-50/70 to-white px-6 py-5">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-900 text-white shadow-card">
            <Building2 size={22} />
          </span>
          <motion.span
            animate={busy ? { x: [-3, 3, -3] } : { x: 0 }}
            transition={{ duration: 0.8, repeat: busy ? Infinity : 0 }}
            className="text-slate-400"
          >
            <ArrowLeftRight size={18} />
          </motion.span>
          <span className={`flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-card ${cfg.brand}`}>
            <Icon size={22} />
          </span>
        </div>

        <div className="px-6 pb-6 pt-5">
          <AnimatePresence mode="wait" initial={false}>
            {step === "perm" && (
              <motion.div key="perm" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
                <h3 className="text-center text-lg font-bold text-slate-900">Connect {platform}</h3>
                <p className="mt-1 text-center text-sm text-slate-500">
                  ADVOBIT is requesting permission to:
                </p>
                <ul className="mt-4 space-y-2">
                  {cfg.perms.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-700">
                      <Check size={15} className="mt-0.5 shrink-0 text-emerald-500" /> {p}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-400">
                  <Lock size={12} /> We never post without your approval and never see your password.
                </p>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <Button variant="outline" className="w-full" onClick={onClose}>Cancel</Button>
                  <Button className="w-full" onClick={() => setStep("account")}>Continue</Button>
                </div>
              </motion.div>
            )}

            {step === "account" && (
              <motion.div key="account" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
                <h3 className="text-center text-lg font-bold text-slate-900">{cfg.pick}</h3>
                <p className="mt-1 text-center text-sm text-slate-500">Signed in as rahul@skylinedevelopers.in</p>
                <div className="mt-4 space-y-2">
                  {cfg.accounts.map((a, i) => (
                    <button
                      key={a.name}
                      onClick={() => setSel(i)}
                      className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition ${
                        sel === i ? "border-brand-500 bg-brand-50 ring-2 ring-brand-100" : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <span className={`flex h-9 w-9 items-center justify-center rounded-lg text-white ${cfg.brand}`}>
                        <Icon size={16} />
                      </span>
                      <span className="flex-1 leading-tight">
                        <span className="block text-sm font-semibold text-slate-900">{a.name}</span>
                        <span className="text-xs text-slate-500">{a.sub}</span>
                      </span>
                      <span className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${sel === i ? "border-brand-600 bg-brand-600 text-white" : "border-slate-300"}`}>
                        {sel === i && <Check size={12} />}
                      </span>
                    </button>
                  ))}
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <Button variant="outline" className="w-full" onClick={() => setStep("perm")}>Back</Button>
                  <Button className="w-full" onClick={() => setStep("connecting")}>Allow & Connect</Button>
                </div>
              </motion.div>
            )}

            {step === "connecting" && (
              <motion.div key="connecting" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="py-2">
                <h3 className="text-center text-lg font-bold text-slate-900">Connecting to {platform}…</h3>
                <div className="mt-5 space-y-3">
                  {PROGRESS.map((t, i) => (
                    <div key={t} className="flex items-center gap-3 text-sm">
                      <span className="flex h-6 w-6 items-center justify-center">
                        {tick > i ? (
                          <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white">
                            <Check size={13} />
                          </motion.span>
                        ) : tick === i ? (
                          <Loader2 size={18} className="animate-spin text-brand-600" />
                        ) : (
                          <span className="h-2 w-2 rounded-full bg-slate-300" />
                        )}
                      </span>
                      <span className={tick >= i ? "font-medium text-slate-800" : "text-slate-400"}>{t}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <motion.div className="h-full rounded-full bg-gradient-to-r from-brand-600 to-brand-400" initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 2.4, ease: "easeInOut" }} />
                </div>
              </motion.div>
            )}

            {step === "done" && (
              <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 14 }}
                  className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-card"
                >
                  <Check size={28} strokeWidth={3} />
                </motion.span>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{platform} connected!</h3>
                <p className="mt-1 text-sm text-slate-500">
                  <span className="font-semibold text-slate-800">{cfg.accounts[sel].name}</span> is now linked to your workspace.
                </p>
                <div className="mt-4 flex items-center justify-center gap-1.5 rounded-lg bg-emerald-50 py-2 text-xs font-medium text-emerald-700">
                  <ShieldCheck size={14} /> You can disconnect anytime from Settings.
                </div>
                <Button onClick={onClose} className="mt-5 w-full">Done</Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
