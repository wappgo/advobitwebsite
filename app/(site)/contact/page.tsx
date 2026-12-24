"use client";

import { Mail, MapPin, Phone, Send } from "lucide-react";
import Button from "@/components/ui/Button";
import FadeIn from "@/components/ui/FadeIn";

export default function ContactPage() {
  return (
    <div className="bg-grid px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-brand-700 shadow-sm">
            Get in Touch
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-brand-950 md:text-5xl">
            Let&apos;s talk about your{" "}
            <span className="gradient-text">growth</span>
          </h1>
          <p className="mt-4 text-brand-900/60">
            Questions about ADVOBIT? Our team typically replies within
            one business day.
          </p>
        </FadeIn>

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          <FadeIn className="lg:col-span-2">
            <div className="h-full space-y-5">
              <div className="flex items-start gap-4 rounded-2xl border border-brand-100 bg-white p-5 shadow-sm">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Mail size={18} />
                </span>
                <div>
                  <div className="text-sm font-semibold text-brand-950">Email</div>
                  <div className="text-sm text-brand-900/60">hello@advobit.com</div>
                </div>
              </div>
              <div className="flex items-start gap-4 rounded-2xl border border-brand-100 bg-white p-5 shadow-sm">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Phone size={18} />
                </span>
                <div>
                  <div className="text-sm font-semibold text-brand-950">Phone</div>
                  <div className="text-sm text-brand-900/60">+91 90000 00000</div>
                </div>
              </div>
              <div className="flex items-start gap-4 rounded-2xl border border-brand-100 bg-white p-5 shadow-sm">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <MapPin size={18} />
                </span>
                <div>
                  <div className="text-sm font-semibold text-brand-950">Office</div>
                  <div className="text-sm text-brand-900/60">Indore, Madhya Pradesh, India</div>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="lg:col-span-3">
            <form
              onSubmit={(e) => e.preventDefault()}
              className="rounded-2xl border border-brand-100 bg-white p-8 shadow-sm"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-medium text-brand-900">Full name</label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="mt-1 w-full rounded-lg border border-brand-100 bg-brand-50/50 px-4 py-2.5 text-sm text-brand-950 outline-none focus:border-brand-400 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-brand-900">Email address</label>
                  <input
                    type="email"
                    placeholder="you@company.com"
                    className="mt-1 w-full rounded-lg border border-brand-100 bg-brand-50/50 px-4 py-2.5 text-sm text-brand-950 outline-none focus:border-brand-400 focus:bg-white"
                  />
                </div>
              </div>
              <div className="mt-5">
                <label className="text-sm font-medium text-brand-900">Company</label>
                <input
                  type="text"
                  placeholder="Your company / agency"
                  className="mt-1 w-full rounded-lg border border-brand-100 bg-brand-50/50 px-4 py-2.5 text-sm text-brand-950 outline-none focus:border-brand-400 focus:bg-white"
                />
              </div>
              <div className="mt-5">
                <label className="text-sm font-medium text-brand-900">Message</label>
                <textarea
                  rows={4}
                  placeholder="Tell us what you need help with..."
                  className="mt-1 w-full resize-none rounded-lg border border-brand-100 bg-brand-50/50 px-4 py-2.5 text-sm text-brand-950 outline-none focus:border-brand-400 focus:bg-white"
                />
              </div>
              <Button type="submit" size="lg" className="mt-6" iconRight={<Send size={16} />}>
                Send Message
              </Button>
            </form>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
