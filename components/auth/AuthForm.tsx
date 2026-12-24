"use client";

import Link from "next/link";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import HeroStory from "@/components/home/HeroStory";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  Loader2,
  Sparkles,
  UserPlus,
  Megaphone,
  CalendarCheck,
  Check,
  Instagram,
  Facebook,
  Home,
} from "lucide-react";

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden>
      <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 8 3l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.1 8 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z" />
    </svg>
  );
}
function MicrosoftIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 23 23" aria-hidden>
      <path fill="#f35325" d="M1 1h10v10H1z" />
      <path fill="#81bc06" d="M12 1h10v10H12z" />
      <path fill="#05a6f0" d="M1 12h10v10H1z" />
      <path fill="#ffba08" d="M12 12h10v10H12z" />
    </svg>
  );
}

function Field({
  label,
  icon: Icon,
  type = "text",
  placeholder,
  right,
  onChange,
}: {
  label: string;
  icon: typeof Mail;
  type?: string;
  placeholder: string;
  right?: React.ReactNode;
  onChange?: (v: string) => void;
}) {
  return (
    <div>
      <label className="text-sm font-semibold text-slate-700">{label}</label>
      <div className="group relative mt-1.5">
        <Icon size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-brand-600" />
        <input
          type={type}
          placeholder={placeholder}
          onChange={(e) => onChange?.(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-11 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-100"
        />
        {right && <div className="absolute right-3 top-1/2 -translate-y-1/2">{right}</div>}
      </div>
    </div>
  );
}

const BUBBLES = [
  { icon: Instagram, cls: "hidden lg:flex right-[5%] top-[32%]", d: 0, s: 44 },
  { icon: Megaphone, cls: "hidden lg:flex right-[8%] top-[14%]", d: 1.2, s: 48 },
  { icon: Home, cls: "left-[10%] top-[42%]", d: 2, s: 40 },
  { icon: UserPlus, cls: "right-[6%] top-[52%]", d: 0.6, s: 42 },
  { icon: Facebook, cls: "left-[8%] bottom-[10%]", d: 1.6, s: 44 },
  { icon: Sparkles, cls: "right-[12%] bottom-[8%]", d: 2.4, s: 40 },
];

function AuthBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-brand-500/30 blur-3xl lg:bg-brand-300/40"
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-28 -right-20 h-96 w-96 rounded-full bg-brand-400/25 blur-3xl lg:bg-brand-200/60"
        animate={{ x: [0, -40, 0], y: [0, -30, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        className="absolute inset-0 opacity-[0.08] lg:opacity-[0.5]"
        style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)", backgroundSize: "22px 22px" }}
      />
      <div
        className="absolute inset-0 hidden opacity-70 lg:block"
        style={{ backgroundImage: "radial-gradient(#9db8e0 1px, transparent 1px)", backgroundSize: "22px 22px" }}
      />
      <svg className="absolute bottom-0 left-0 h-40 w-full text-white/[0.05] lg:text-brand-200/40" viewBox="0 0 1440 180" preserveAspectRatio="none" fill="currentColor">
        <path d="M0 110 C 240 30, 480 30, 720 90 S 1200 170, 1440 70 L1440 180 L0 180 Z" />
      </svg>
      {BUBBLES.map((b, i) => (
        <motion.span
          key={i}
          className={`absolute flex items-center justify-center rounded-2xl bg-white/10 text-white/70 ring-1 ring-white/20 backdrop-blur-sm lg:bg-white lg:text-brand-600 lg:shadow-[0_14px_30px_-10px_rgba(9,30,63,0.25)] lg:ring-0 ${b.cls}`}
          style={{ width: b.s, height: b.s }}
          animate={{ y: [0, -14, 0], rotate: [-4, 4, -4] }}
          transition={{ duration: 6 + b.d, repeat: Infinity, ease: "easeInOut", delay: b.d }}
        >
          <b.icon size={b.s * 0.45} />
        </motion.span>
      ))}
    </div>
  );
}

const FLOATS = [
  { icon: UserPlus, bg: "bg-emerald-500", t: "New lead!", s: "Rahul S. · Instagram", cls: "left-[-6px] top-[10px]", d: 0 },
  { icon: Megaphone, bg: "bg-brand-500", t: "4.2x ROAS", s: "Meta + Google Ads", cls: "right-[-6px] top-[60px]", d: 0.8 },
  { icon: CalendarCheck, bg: "bg-amber-500", t: "Site visit booked", s: "Priya M. · Sat 11 AM", cls: "left-[10px] bottom-[6px]", d: 1.4 },
];

function BrandPanel() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.8);
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => setScale(Math.min(1, el.clientWidth / 600));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="relative hidden overflow-hidden bg-gradient-to-br from-brand-900 via-[#0b2a5c] to-brand-800 lg:flex lg:flex-col lg:justify-center lg:px-12 lg:py-10">
      <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-brand-500/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-brand-400/20 blur-3xl" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "22px 22px" }}
      />

      <div className="relative">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white">
          <Sparkles size={14} className="text-brand-300" /> AI-Powered Real Estate Marketing
        </span>
        <h2 className="mt-5 text-4xl font-bold leading-[1.25] tracking-tight text-white xl:text-[2.6rem] xl:leading-[1.25]">
          Your entire marketing,{" "}
          <span className="relative inline-block text-brand-300">
            one login.
            <svg className="absolute -bottom-2 left-0 h-3 w-full text-brand-300" viewBox="0 0 240 12" preserveAspectRatio="none" fill="none">
              <path d="M2 8 C 60 2, 150 2, 238 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </span>
        </h2>
        <p className="mt-5 max-w-md text-base leading-relaxed text-white/70">
          Watch how ADVOBIT takes a property from a single prompt to booked site visits.
        </p>
      </div>

      <div ref={wrapRef} className="relative mt-8 w-full" style={{ height: 440 * scale }}>
        <div className="absolute left-0 top-0 origin-top-left" style={{ width: 600, height: 440, transform: `scale(${scale})` }}>
          <div
            className="absolute left-[20px] top-[40px] h-[380px] w-[560px]"
            style={{ transform: "perspective(1800px) rotateY(-14deg) rotateX(5deg) rotateZ(-2deg)" }}
          >
            <div className="h-full w-full rounded-[28px] bg-white shadow-[12px_14px_0_0_#4a7ecb,0_40px_70px_-20px_rgba(0,0,0,0.6)]">
              <HeroStory />
            </div>
          </div>
          {FLOATS.map((c) => (
            <motion.div
              key={c.t}
              className={`absolute z-20 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.55)] ${c.cls}`}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5 + c.d, repeat: Infinity, ease: "easeInOut", delay: c.d }}
            >
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white ${c.bg}`}>
                <c.icon size={18} />
              </span>
              <div className="leading-tight">
                <div className="text-sm font-bold text-brand-900">{c.t}</div>
                <div className="text-xs text-slate-500">{c.s}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function AuthForm({ initialMode }: { initialMode: "login" | "signup" }) {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">(initialMode);
  const [show, setShow] = useState(false);
  const [pw, setPw] = useState("");
  const [loading, setLoading] = useState(false);

  const checks = [
    { ok: pw.length >= 8, t: "8+ characters" },
    { ok: /[A-Z]/.test(pw) && /[a-z]/.test(pw), t: "Upper & lower" },
    { ok: /\d/.test(pw), t: "A number" },
  ];
  const strength = checks.filter((c) => c.ok).length;

  const go = () => {
    setLoading(true);
    setTimeout(() => router.push("/dashboard"), 700);
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    go();
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <BrandPanel />

      <div className="relative flex items-center justify-center bg-gradient-to-br from-brand-900 via-[#0b2a5c] to-brand-800 px-5 pb-8 pt-20 lg:from-brand-50 lg:via-white lg:to-brand-100 lg:px-6 lg:py-6">
        <AuthBackdrop />
        <Link
          href="/"
          aria-label="Back to home"
          title="Back to home"
          className="group absolute left-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur transition hover:bg-white/20 lg:left-6 lg:top-6 lg:border-slate-200 lg:bg-white lg:text-brand-900 lg:shadow-card lg:hover:bg-brand-50"
        >
          <ArrowLeft size={18} className="transition-transform group-hover:-translate-x-0.5" />
        </Link>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 w-full max-w-md"
        >
          <div className="mb-5 text-center lg:hidden">
            <h2 className="text-2xl font-bold leading-tight text-white">
              Your entire marketing, <span className="text-brand-300">one login.</span>
            </h2>
            <p className="mt-1.5 text-sm text-white/70">AI creatives, ads, leads & site visits in one workspace.</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_30px_70px_-30px_rgba(9,30,63,0.3)]">
            <div className="flex flex-col items-start gap-2.5">
              <Link href="/" aria-label="ADVOBIT home" className="shrink-0 transition hover:opacity-80">
                <Image src="/images/logo-trim.png" alt="ADVOBIT" width={1200} height={281} priority className="h-9 w-auto" />
              </Link>
              <div>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.h1
                    key={mode}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="text-2xl font-bold leading-tight text-brand-900"
                  >
                    {mode === "login" ? "Welcome back 👋" : "Create your account"}
                  </motion.h1>
                </AnimatePresence>
                <p className="text-sm text-slate-500">
                  {mode === "login" ? "Log in to your ADVOBIT workspace" : "Start marketing smarter in minutes"}
                </p>
              </div>
            </div>

            <div className="relative mt-4 grid grid-cols-2 rounded-xl border border-slate-200 bg-slate-50 p-1 text-sm font-semibold">
              <motion.span
                className="absolute inset-y-1 w-[calc(50%-4px)] rounded-lg bg-white shadow-card"
                animate={{ left: mode === "login" ? 4 : "calc(50%)" }}
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
              {(["login", "signup"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={`relative z-10 rounded-lg py-2.5 transition-colors ${
                    mode === m ? "text-brand-700" : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  {m === "login" ? "Log in" : "Sign up"}
                </button>
              ))}
            </div>

            <form className="mt-4 space-y-3.5" onSubmit={handleSubmit}>
              <AnimatePresence initial={false}>
                {mode === "signup" && (
                  <motion.div
                    key="name"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="pb-1">
                      <Field label="Full name" icon={User} placeholder="Your full name" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <Field label="Email address" icon={Mail} type="email" placeholder="you@company.com" />

              <div>
                <Field
                  label="Password"
                  icon={Lock}
                  type={show ? "text" : "password"}
                  placeholder="••••••••"
                  onChange={setPw}
                  right={
                    <button
                      type="button"
                      aria-label={show ? "Hide password" : "Show password"}
                      onClick={() => setShow((v) => !v)}
                      className="text-slate-400 transition hover:text-brand-600"
                    >
                      {show ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  }
                />
                {mode === "signup" && pw.length > 0 && (
                  <div className="mt-2.5">
                    <div className="grid grid-cols-3 gap-1.5">
                      {[0, 1, 2].map((i) => (
                        <span
                          key={i}
                          className={`h-1 rounded-full transition-colors ${
                            i < strength ? (strength === 3 ? "bg-emerald-500" : "bg-amber-400") : "bg-slate-200"
                          }`}
                        />
                      ))}
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1">
                      {checks.map((c) => (
                        <span
                          key={c.t}
                          className={`flex items-center gap-1 text-[11px] font-medium ${c.ok ? "text-emerald-600" : "text-slate-400"}`}
                        >
                          <Check size={11} /> {c.t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {mode === "login" && (
                <div className="flex items-center justify-between text-sm">
                  <label className="flex cursor-pointer items-center gap-2 text-slate-500">
                    <input type="checkbox" className="h-4 w-4 rounded border-slate-300 accent-brand-600" /> Remember me
                  </label>
                  <a href="#" className="font-semibold text-brand-600 hover:underline">
                    Forgot password?
                  </a>
                </div>
              )}

              <Button type="submit" size="lg" disabled={loading} className="w-full">
                {loading ? (
                  <>
                    <Loader2 size={17} className="animate-spin" /> Taking you in…
                  </>
                ) : (
                  <>
                    {mode === "login" ? "Log in" : "Create account"}
                    <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </Button>
            </form>

            <div className="mt-4 flex items-center gap-3 text-[11px] font-medium tracking-wider text-slate-400">
              <div className="h-px flex-1 bg-slate-200" />
              OR CONTINUE WITH
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <Button type="button" variant="outline" onClick={go} icon={<GoogleIcon />}>
                Google
              </Button>
              <Button type="button" variant="outline" onClick={go} icon={<MicrosoftIcon />}>
                Microsoft
              </Button>
            </div>

            <p className="mt-4 text-center text-[11px] text-slate-400">
              By continuing you agree to ADVOBIT&apos;s{" "}
              <Link href="/terms" className="font-medium text-brand-600 hover:underline">Terms</Link> and{" "}
              <Link href="/privacy-policy" className="font-medium text-brand-600 hover:underline">Privacy Policy</Link>.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
