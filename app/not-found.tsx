import Link from "next/link";
import Button from "@/components/ui/Button";
import { ArrowRight, Compass } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white px-6 py-28 text-center">
        <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-brand-200/40 blur-3xl" />
        <div className="relative mx-auto max-w-xl">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-900 text-white shadow-popover">
            <Compass size={26} />
          </span>
          <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-brand-600">Error 404</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            This page took a different route
          </h1>
          <p className="mt-4 text-slate-500">
            The page you are looking for does not exist or has moved. Let&apos;s get you back on track.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/" size="lg" iconRight={<ArrowRight size={18} />}>
              Back to Home
            </Button>
            <Button href="/features" variant="outline" size="lg">
              Explore Features
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
