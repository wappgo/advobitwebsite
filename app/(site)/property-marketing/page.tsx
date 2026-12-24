import Image from "next/image";
import {
  Building2,
  MapPin,
  QrCode,
  FileText,
  Image as ImageIcon,
  Share2,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import SectionTag from "@/components/ui/SectionTag";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export const metadata = {
  title: "Property Marketing Hub",
  description: "Manage property inventory and generate landing pages, brochures and QR kits for every project.",
};


const modules = [
  { icon: Building2, title: "Property & Project Inventory", desc: "Centralise every listing with images, videos, floor plans and pricing." },
  { icon: MapPin, title: "Landing Pages", desc: "Auto-generate a dedicated marketing page for each property." },
  { icon: QrCode, title: "QR Code Generation", desc: "Create a scannable QR code for every listing and brochure." },
  { icon: FileText, title: "Brochures & Pricing Sheets", desc: "Export polished, on-brand brochures ready to share." },
  { icon: ImageIcon, title: "Media Library", desc: "Organise photos, videos and floor plans per project." },
  { icon: Share2, title: "Shareable Marketing Kits", desc: "Bundle assets for brokers and channel partners to distribute." },
];

const properties = [
  { image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop", title: "Skyline Residency", location: "Indore, Madhya Pradesh" },
  { image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop", title: "Riverfront Towers", location: "Indore, Madhya Pradesh" },
  { image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop", title: "Premium Villas", location: "Indore, Madhya Pradesh" },
];

export default function PropertyMarketingPage() {
  return (
    <div>
      <section className="bg-grid px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <SectionTag>Property Marketing Hub</SectionTag>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Every project, perfectly packaged
          </h1>
          <p className="mt-4 text-slate-500">
            Manage your property inventory and generate landing pages,
            brochures and QR kits for every listing — automatically.
          </p>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map((m) => (
              <Card key={m.title} hover className="p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                  <m.icon size={19} />
                </span>
                <h3 className="mt-4 text-sm font-semibold text-slate-900">{m.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{m.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-2xl font-bold text-slate-900">Sample Property Pages</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {properties.map((p) => (
              <Card key={p.title} hover className="overflow-hidden p-0">
                <div className="relative h-40 w-full">
                  <Image src={p.image} alt={p.title} fill className="object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-slate-900">{p.title}</h3>
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                    <MapPin size={12} /> {p.location}
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="flex items-center gap-1 text-xs font-semibold text-brand-600">
                      <CheckCircle2 size={13} /> Landing page live
                    </span>
                    <QrCode size={16} className="text-slate-400" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-900">Ready to package your next launch?</h2>
        <Button href="/dashboard/properties" className="mt-6" iconRight={<ArrowRight size={16} />}>
          Open Property Management
        </Button>
      </section>
    </div>
  );
}
