"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import {
  Instagram,
  Facebook,
  Megaphone,
  MessageCircle,
  Gauge,
  BellRing,
  TrendingUp,
  Search,
  Check,
  type LucideIcon,
} from "lucide-react";

const STAGE_W = 720;
const STAGE_H = 560;

const COLS = [
  { name: "New", dot: "bg-sky-500" },
  { name: "Contacted", dot: "bg-amber-500" },
  { name: "Qualified", dot: "bg-brand-600" },
  { name: "Won", dot: "bg-emerald-500" },
];

type Lead = { id: string; name: string; src: LucideIcon; score: number; col: number };
const INITIAL: Lead[] = [
  { id: "rohit", name: "Rohit Mehta", src: Instagram, score: 78, col: 0 },
  { id: "priya", name: "Priya Mehra", src: MessageCircle, score: 85, col: 0 },
  { id: "ananya", name: "Ananya Gupta", src: Facebook, score: 64, col: 1 },
  { id: "amit", name: "Amit Kulkarni", src: Instagram, score: 71, col: 1 },
  { id: "vikram", name: "Vikram Singh", src: Megaphone, score: 92, col: 2 },
  { id: "neha", name: "Neha Patil", src: Megaphone, score: 95, col: 3 },
];
const ORDER = ["rohit", "ananya", "priya", "vikram", "amit", "neha"];

function FloatCard({
  className,
  delay = 0,
  icon,
  title,
  sub,
}: {
  className: string;
  delay?: number;
  icon: ReactNode;
  title: string;
  sub: string;
}) {
  return (
    <motion.div
      className={`absolute z-20 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_18px_40px_-12px_rgba(9,30,63,0.28)] ${className}`}
      animate={{ y: [0, -7, 0] }}
      transition={{ duration: 5 + delay, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-900 text-white">{icon}</span>
      <div className="leading-tight">
        <div className="text-[15px] font-bold text-brand-900">{title}</div>
        <div className="text-xs text-slate-500">{sub}</div>
      </div>
    </motion.div>
  );
}

function Pipeline() {
  const [leads, setLeads] = useState(INITIAL);
  const [n, setN] = useState(0);
  const [last, setLast] = useState<string>("Rohit Mehta");

  useEffect(() => {
    const id = setInterval(() => {
      setN((v) => v + 1);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (n === 0) return;
    const id = ORDER[(n - 1) % ORDER.length];
    setLeads((prev) =>
      prev.map((l) => {
        if (l.id !== id) return l;
        return { ...l, col: l.col >= 3 ? 0 : l.col + 1 };
      })
    );
    const lead = INITIAL.find((l) => l.id === id);
    if (lead) setLast(lead.name);
  }, [n]);

  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-[28px] bg-white">
      <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50/80 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        <span className="ml-3 text-[10px] font-medium text-slate-400">crm.advobit.com · Sales Pipeline</span>
      </div>

      <div className="flex min-h-0 flex-1 flex-col bg-gradient-to-br from-white to-brand-50/60 p-3.5">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[14px] font-bold leading-tight text-brand-900">Lead Pipeline</div>
            <div className="text-[9px] text-slate-500">Skyline Residency · 128 active leads</div>
          </div>
          <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[9px] text-slate-400">
            <Search size={10} /> Search leads…
          </div>
        </div>

        <LayoutGroup>
          <div className="mt-3 grid min-h-0 flex-1 grid-cols-4 gap-2">
            {COLS.map((c, ci) => {
              const items = leads.filter((l) => l.col === ci);
              return (
                <div key={c.name} className="flex min-h-0 flex-col rounded-xl bg-slate-100/70 p-1.5">
                  <div className="mb-1.5 flex items-center justify-between px-1 text-[9px] font-bold text-slate-600">
                    <span className="flex items-center gap-1">
                      <span className={`h-1.5 w-1.5 rounded-full ${c.dot}`} /> {c.name}
                    </span>
                    <span className="rounded-full bg-white px-1.5 text-[8px] text-slate-500">{items.length}</span>
                  </div>
                  <div className="space-y-1.5">
                    {items.map((l) => (
                      <motion.div
                        key={l.id}
                        layoutId={l.id}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        className="rounded-lg bg-white p-1.5 shadow-card ring-1 ring-slate-100"
                      >
                        <div className="flex items-center gap-1.5">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-600 text-[7px] font-bold text-white">
                            {l.name.split(" ").map((p) => p[0]).join("")}
                          </span>
                          <span className="truncate text-[8.5px] font-bold text-brand-900">{l.name}</span>
                        </div>
                        <div className="mt-1 flex items-center justify-between">
                          <l.src size={9} className="text-slate-400" />
                          <span
                            className={`rounded px-1 text-[7.5px] font-bold ${
                              l.score >= 85 ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                            }`}
                          >
                            {l.score}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </LayoutGroup>

        <div className="mt-2.5 flex h-8 items-center gap-2 rounded-lg bg-brand-900 px-3 text-white">
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500">
            <Check size={10} />
          </span>
          <div className="relative h-4 flex-1 overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={last + n}
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -12, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="absolute inset-0 truncate text-[10px] font-semibold"
              >
                WhatsApp follow-up sent to {last} · moved in pipeline
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CrmVisual() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => {
      setScale(Math.min(1, el.clientWidth / STAGE_W));
      setReady(true);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={wrapRef}
      className={`relative w-full transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}
      style={{ height: STAGE_H * scale }}
    >
      <div className="absolute left-0 top-0 origin-top-left" style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${scale})` }}>
        <div className="absolute left-[90px] top-[50px] h-[520px] w-[520px] rounded-full bg-gradient-to-br from-brand-200/70 to-brand-100/30" />
        <div
          className="absolute left-[70px] top-[110px] h-[400px] w-[570px]"
          style={{ transform: "perspective(1800px) rotateY(16deg) rotateX(6deg) rotateZ(3deg)" }}
        >
          <div className="h-full w-full rounded-[28px] bg-white shadow-[-14px_16px_0_0_#4a7ecb,0_40px_70px_-20px_rgba(9,30,63,0.45)]">
            <Pipeline />
          </div>
        </div>

        <FloatCard className="left-[10px] top-[60px]" delay={0.2} icon={<Gauge size={20} />} title="AI Lead Score" sub="Hot leads ranked first" />
        <FloatCard className="right-[0px] top-[30px]" delay={0.7} icon={<MessageCircle size={20} />} title="WhatsApp Auto-reply" sub="Within 30 seconds" />
        <FloatCard className="right-[-20px] top-[300px]" delay={1.1} icon={<TrendingUp size={20} />} title="18% conversion" sub="Lead to site visit" />
        <FloatCard className="bottom-[20px] left-[0px]" delay={0.5} icon={<BellRing size={20} />} title="Follow-up reminders" sub="Never miss a buyer" />
      </div>
    </div>
  );
}
