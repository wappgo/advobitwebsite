"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import HeroStory from "@/components/home/HeroStory";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  LayoutDashboard,
  Home,
  Megaphone,
  Users,
  Sparkles,
  Plug,
  Bell,
  ChevronDown,
  Play,
  Radio,
  Wallet,
  Instagram,
  Facebook,
  Linkedin,
  ImageIcon,
  UserRound,
  Target,
  TrendingUp,
  UserPlus,
  MessageCircle,
} from "lucide-react";

const STAGE_W = 720;
const STAGE_H = 560;

function FloatCard({
  className,
  delay = 0,
  icon,
  title,
  sub,
  children,
}: {
  className: string;
  delay?: number;
  icon?: ReactNode;
  title: string;
  sub: string;
  children?: ReactNode;
}) {
  return (
    <motion.div
      className={`absolute z-20 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_18px_40px_-12px_rgba(9,30,63,0.28)] ${className}`}
      animate={{ y: [0, -7, 0] }}
      transition={{ duration: 5 + delay, repeat: Infinity, ease: "easeInOut", delay }}
    >
      {icon && (
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-900 text-white">
          {icon}
        </span>
      )}
      {children}
      <div className="leading-tight">
        <div className="text-[15px] font-bold text-brand-900">{title}</div>
        <div className="text-xs text-slate-500">{sub}</div>
      </div>
    </motion.div>
  );
}

export default function HeroVisual() {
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
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${scale})` }}
      >
        {/* big soft circle behind */}
        <div className="absolute left-[90px] top-[50px] h-[520px] w-[520px] rounded-full bg-gradient-to-br from-brand-200/70 to-brand-100/30" />

        {/* tilted dashboard */}
        <div
          className="absolute left-[80px] top-[120px] h-[380px] w-[560px]"
          style={{ transform: "perspective(1800px) rotateY(-20deg) rotateX(7deg) rotateZ(-4deg)" }}
        >
          <div className="h-full w-full rounded-[28px] bg-white shadow-[14px_16px_0_0_#4a7ecb,0_40px_70px_-20px_rgba(9,30,63,0.45)]">
            <HeroStory />
          </div>
        </div>

        {/* floating cards */}
        <FloatCard className="left-[150px] top-[58px]" delay={0.2} title="Social Media" sub="4 platforms">
          <div className="flex items-center gap-1.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white">
              <Instagram size={16} />
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1877f2] text-white">
              <Facebook size={16} />
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0a66c2] text-white">
              <Linkedin size={15} />
            </span>
          </div>
        </FloatCard>

        <FloatCard
          className="right-[10px] top-[8px]"
          delay={0.6}
          icon={<Sparkles size={22} />}
          title="AI Creative Ready"
          sub="Reel, poster & copy"
        />
        <FloatCard
          className="right-[-30px] top-[250px]"
          delay={1}
          icon={<Megaphone size={20} />}
          title="4.2x ROAS"
          sub="Meta + Google Ads"
        />
        <FloatCard
          className="bottom-[40px] left-[0px]"
          delay={0.9}
          icon={<MessageCircle size={20} />}
          title="Auto Follow-up"
          sub="WhatsApp in 30 sec"
        />
      </div>
    </div>
  );
}
