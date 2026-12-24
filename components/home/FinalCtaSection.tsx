"use client";

import { Sparkles, ArrowRight } from "lucide-react";
import CtaBackdrop from "@/components/home/CtaBackdrop";
import FadeIn from "@/components/ui/FadeIn";
import Button from "@/components/ui/Button";

export default function FinalCtaSection() {
  return (
    <>
      {/* 13. Strong CTA */}
      <section className="px-4 py-24 sm:px-6">
        <FadeIn className="relative mx-auto max-w-[88rem] overflow-hidden rounded-3xl text-center shadow-[0_30px_80px_-25px_rgba(9,30,63,0.6)]">
          <CtaBackdrop />

          <div className="relative px-8 py-16 md:px-16 md:py-20">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/90 backdrop-blur">
              <Sparkles size={13} /> Get Started Today
            </span>
            <h2 className="mx-auto mt-5 text-3xl font-bold tracking-tight text-white md:text-4xl">
              Your Entire Real Estate Marketing.{" "}
              <span className="bg-gradient-to-r from-brand-300 to-white bg-clip-text text-transparent box-decoration-clone">
                Powered by AI.
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/70">
              Join hundreds of builders, brokers and agencies growing faster with ADVOBIT.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                href="/signup"
                size="lg"
                variant="white"
                iconRight={<ArrowRight size={16} />}
              >
                Get Started
              </Button>
              <Button href="/talk-to-sales" variant="outlineLight" size="lg">
                Talk to Sales
              </Button>
            </div>

          </div>
        </FadeIn>
      </section>
    </>
  );
}
