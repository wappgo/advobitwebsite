import Link from "next/link";

export type LegalSection = { title: string; body: string[] };

export default function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  badge?: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
  other?: { href: string; label: string };
}) {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-3xl px-6 py-14 text-slate-700">
        <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">{title}</h1>
        <p className="mt-2 text-sm text-slate-500">Last updated: {updated}</p>
        <p className="mt-6 leading-relaxed">{intro}</p>

        {sections.map((s, i) => (
          <section key={s.title} className="mt-8">
            <h2 className="text-lg font-semibold text-slate-900">
              {i + 1}. {s.title}
            </h2>
            <div className="mt-2 space-y-2 leading-relaxed">
              {s.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>
        ))}

        <p className="mt-10 border-t border-slate-200 pt-6 text-sm text-slate-500">
          Questions? <Link href="/contact" className="font-medium text-brand-700 hover:underline">Contact us</Link>.
        </p>
      </div>
    </div>
  );
}
