"use client";

import { Instagram, Facebook } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import SectionTag from "@/components/ui/SectionTag";
import Accordion from "@/components/ui/Accordion";

const faqs = [
  { q: "What is ADVOBIT?", a: "ADVOBIT is an AI-powered real estate marketing and growth platform that brings content creation, social publishing, advertising, lead management and analytics into one workspace." },
  { q: "Do I need technical skills to use it?", a: "No. The platform is designed for builders, brokers and marketing teams — no design or ad-ops experience required." },
  { q: "Which platforms can I connect?", a: "Facebook, Instagram, YouTube and LinkedIn for publishing, plus Meta and Google Ads for advertising, and WhatsApp Business for lead communication, subject to each provider's API approval." },
  { q: "Can agencies manage multiple clients?", a: "Yes. Our Agency plan supports multi-client workspaces with separate branding, billing and reporting." },
  { q: "Is my data secure?", a: "Yes. Workspace data is isolated per account and access is controlled through role-based permissions." },
];

export default function FaqSection() {
  return (
    <>
      {/* 12. FAQ */}
      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <FadeIn className="text-center">
            <SectionTag>FAQ</SectionTag>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Frequently asked questions
            </h2>
          </FadeIn>
          <FadeIn delay={0.1} className="mt-10">
            <Accordion items={faqs} />
          </FadeIn>
        </div>
      </section>
    </>
  );
}
