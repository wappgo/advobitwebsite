"use client";

import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  MapPin,
  Bed,
  Bath,
  Ruler,
  MoreVertical,
  X,
  Edit,
  Eye,
  QrCode,
  Trash2,
  FileText,
  Building2,
  LayoutGrid,
  List,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Dropdown from "@/components/ui/Dropdown";
import PageHeader from "@/components/dashboard/PageHeader";

type PropertyType = "Apartment" | "Villa" | "Commercial" | "Plot";
type PropertyStatus = "For Sale" | "For Rent" | "Sold";

interface Property {
  id: string;
  title: string;
  project: string;
  type: PropertyType;
  status: PropertyStatus;
  price: string;
  location: string;
  bedrooms: string;
  bathrooms: string;
  area: string;
  description: string;
  image: string;
}

const PROJECTS = ["Skyline Residency", "Riverfront Towers", "Premium Villas", "Commercial Space"];
const TYPES: PropertyType[] = ["Apartment", "Villa", "Commercial", "Plot"];
const STATUSES: PropertyStatus[] = ["For Sale", "For Rent", "Sold"];

const IMAGES = [
  "photo-1600596542815-ffad4c1539a9",
  "photo-1512917774080-9991f1c4c750",
  "photo-1600585154340-be6161a56a0c",
  "photo-1545324418-cc1a3fa10c00",
  "photo-1560520653-9e0e4c89eb11",
  "photo-1480714378408-67cf0d13bc1b",
];

function img(id: string) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`;
}

const initialProperties: Property[] = [
  {
    id: "p1",
    title: "Skyline Residency — 3BHK Tower A",
    project: "Skyline Residency",
    type: "Apartment",
    status: "For Sale",
    price: "₹1.45 Cr",
    location: "Vijay Nagar, Indore",
    bedrooms: "3",
    bathrooms: "3",
    area: "1850",
    description: "A premium 3BHK apartment with skyline views, modular kitchen and dedicated parking.",
    image: img(IMAGES[0]),
  },
  {
    id: "p2",
    title: "Skyline Residency — 2BHK Tower B",
    project: "Skyline Residency",
    type: "Apartment",
    status: "For Rent",
    price: "₹28,000 / mo",
    location: "Vijay Nagar, Indore",
    bedrooms: "2",
    bathrooms: "2",
    area: "1280",
    description: "Compact and well-ventilated 2BHK, ideal for small families, close to schools and malls.",
    image: img(IMAGES[1]),
  },
  {
    id: "p3",
    title: "Riverfront Towers — 2BHK Sunset Wing",
    project: "Riverfront Towers",
    type: "Apartment",
    status: "For Sale",
    price: "₹92 Lakh",
    location: "Bhawarkua, Indore",
    bedrooms: "2",
    bathrooms: "2",
    area: "1120",
    description: "River-facing unit with a private balcony and resort-style amenities.",
    image: img(IMAGES[2]),
  },
  {
    id: "p4",
    title: "Riverfront Towers — 4BHK Penthouse",
    project: "Riverfront Towers",
    type: "Apartment",
    status: "Sold",
    price: "₹2.1 Cr",
    location: "Bhawarkua, Indore",
    bedrooms: "4",
    bathrooms: "4",
    area: "3200",
    description: "Duplex penthouse with private terrace garden and panoramic river views.",
    image: img(IMAGES[3]),
  },
  {
    id: "p5",
    title: "Premium Villas — Villa 14",
    project: "Premium Villas",
    type: "Villa",
    status: "For Sale",
    price: "₹3.6 Cr",
    location: "Bicholi Mardana, Indore",
    bedrooms: "5",
    bathrooms: "5",
    area: "4200",
    description: "Independent villa with private pool, home theatre and landscaped garden.",
    image: img(IMAGES[4]),
  },
  {
    id: "p6",
    title: "Premium Villas — Villa 7",
    project: "Premium Villas",
    type: "Villa",
    status: "For Rent",
    price: "₹85,000 / mo",
    location: "Bicholi Mardana, Indore",
    bedrooms: "4",
    bathrooms: "4",
    area: "3600",
    description: "Fully furnished villa ideal for corporate leasing, with servant quarters.",
    image: img(IMAGES[5]),
  },
  {
    id: "p7",
    title: "Commercial Space — Shop 101, High Street",
    project: "Commercial Space",
    type: "Commercial",
    status: "For Sale",
    price: "₹1.1 Cr",
    location: "AB Road, Indore",
    bedrooms: "",
    bathrooms: "",
    area: "950",
    description: "Ground floor retail shop on a high-footfall commercial strip, open frontage.",
    image: img(IMAGES[0]),
  },
  {
    id: "p8",
    title: "Commercial Space — Office Suite 4B",
    project: "Commercial Space",
    type: "Commercial",
    status: "For Rent",
    price: "₹55,000 / mo",
    location: "AB Road, Indore",
    bedrooms: "",
    bathrooms: "",
    area: "1400",
    description: "Fitted office suite with cabins, conference room and 24x7 power backup.",
    image: img(IMAGES[1]),
  },
  {
    id: "p9",
    title: "Open Plot — Sector 12",
    project: "Skyline Residency",
    type: "Plot",
    status: "For Sale",
    price: "₹68 Lakh",
    location: "Super Corridor, Indore",
    bedrooms: "",
    bathrooms: "",
    area: "2000",
    description: "Clear-titled residential plot near the upcoming metro corridor.",
    image: img(IMAGES[2]),
  },
];

const statusTone: Record<PropertyStatus, "success" | "info" | "default"> = {
  "For Sale": "success",
  "For Rent": "info",
  Sold: "default",
};

const emptyForm = {
  title: "",
  project: PROJECTS[0],
  type: "Apartment" as PropertyType,
  status: "For Sale" as PropertyStatus,
  price: "",
  location: "",
  bedrooms: "",
  bathrooms: "",
  area: "",
  description: "",
};

function Toast({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div className="fixed bottom-6 right-6 z-[100] rounded-lg border border-slate-200 bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-popover">
      {message}
    </div>
  );
}

function ModalShell({
  open,
  onClose,
  children,
  maxWidth = "max-w-lg",
}: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  maxWidth?: string;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/40" onClick={onClose} />
      <div className={`relative z-10 max-h-[90vh] w-full ${maxWidth} overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-popover`}>
        {children}
      </div>
    </div>
  );
}

export default function PropertiesPage() {
  const [tab, setTab] = useState<"all" | "projects">("all");
  const [properties, setProperties] = useState<Property[]>(initialProperties);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [typeFilter, setTypeFilter] = useState<string>("All");
  const [projectFilter, setProjectFilter] = useState<string>("All");

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Property | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");

  const [deleteTarget, setDeleteTarget] = useState<Property | null>(null);
  const [detail, setDetail] = useState<Property | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  }

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (search && !(p.title.toLowerCase().includes(search.toLowerCase()) || p.location.toLowerCase().includes(search.toLowerCase()))) return false;
      if (statusFilter !== "All" && p.status !== statusFilter) return false;
      if (typeFilter !== "All" && p.type !== typeFilter) return false;
      if (projectFilter !== "All" && p.project !== projectFilter) return false;
      return true;
    });
  }, [properties, search, statusFilter, typeFilter, projectFilter]);

  const grouped = useMemo(() => {
    const map = new Map<string, Property[]>();
    properties.forEach((p) => {
      const list = map.get(p.project) || [];
      list.push(p);
      map.set(p.project, list);
    });
    return Array.from(map.entries());
  }, [properties]);

  function openAddForm() {
    setEditing(null);
    setForm(emptyForm);
    setFormError("");
    setFormOpen(true);
  }

  function openEditForm(p: Property) {
    setEditing(p);
    setForm({
      title: p.title,
      project: p.project,
      type: p.type,
      status: p.status,
      price: p.price,
      location: p.location,
      bedrooms: p.bedrooms,
      bathrooms: p.bathrooms,
      area: p.area,
      description: p.description,
    });
    setFormError("");
    setFormOpen(true);
  }

  function submitForm() {
    if (!form.title.trim() || !form.price.trim()) {
      setFormError("Title and Price are required.");
      return;
    }
    if (editing) {
      setProperties((prev) => prev.map((p) => (p.id === editing.id ? { ...editing, ...form } : p)));
      showToast("Property updated successfully.");
    } else {
      const newProperty: Property = {
        id: `p${Date.now()}`,
        ...form,
        image: img(IMAGES[Math.floor(Math.random() * IMAGES.length)]),
      };
      setProperties((prev) => [newProperty, ...prev]);
      showToast("Property added successfully.");
    }
    setFormOpen(false);
  }

  function confirmDelete() {
    if (!deleteTarget) return;
    setProperties((prev) => prev.filter((p) => p.id !== deleteTarget.id));
    showToast("Property deleted.");
    setDeleteTarget(null);
  }

  const isResidential = (t: PropertyType) => t === "Apartment" || t === "Villa";

  return (
    <div className="space-y-6">
      <PageHeader
        title="Property Management"
        description="Manage your listings, projects and property landing pages."
        actions={
          <Button icon={<Plus size={16} />} onClick={openAddForm}>
            Add New Property
          </Button>
        }
      />

      {/* Tabs */}
      <div className="flex items-center gap-1 border-b border-slate-200">
        {(["all", "projects"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`-mb-px flex items-center gap-1.5 border-b-2 px-4 py-2.5 text-sm font-semibold transition-colors ${
              tab === t ? "border-brand-600 text-brand-600" : "border-transparent text-slate-500 hover:text-slate-700"
            }`}
          >
            {t === "all" ? <LayoutGrid size={15} /> : <Building2 size={15} />}
            {t === "all" ? "All Properties" : "Projects"}
          </button>
        ))}
      </div>

      {tab === "all" && (
        <>
          {/* Filters */}
          <Card className="p-4">
            <div className="flex flex-col gap-3 md:flex-row md:items-center">
              <div className="relative flex-1">
                <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by title or location..."
                  className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-700 placeholder:text-slate-400 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-brand-400 focus:outline-none"
              >
                <option>All</option>
                {STATUSES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-brand-400 focus:outline-none"
              >
                <option>All</option>
                {TYPES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
              <select
                value={projectFilter}
                onChange={(e) => setProjectFilter(e.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-brand-400 focus:outline-none"
              >
                <option>All</option>
                {PROJECTS.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </div>
          </Card>

          {/* Grid */}
          {filtered.length === 0 ? (
            <Card className="p-10 text-center text-sm text-slate-500">No properties match your filters.</Card>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((p) => (
                <Card key={p.id} hover className="overflow-hidden">
                  <div className="relative h-44 w-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image} alt={p.title} className="h-full w-full object-cover" />
                    <div className="absolute left-3 top-3">
                      <Badge tone={statusTone[p.status]}>{p.status}</Badge>
                    </div>
                    <div className="absolute right-2 top-2">
                      <Dropdown
                        trigger={
                          <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/90 text-slate-600 hover:bg-white">
                            <MoreVertical size={16} />
                          </button>
                        }
                      >
                        {(close) => (
                          <div className="py-1">
                            <button
                              onClick={() => {
                                openEditForm(p);
                                close();
                              }}
                              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
                            >
                              <Edit size={14} /> Edit
                            </button>
                            <button
                              onClick={() => {
                                showToast("Opening landing page preview (demo).");
                                close();
                              }}
                              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
                            >
                              <Eye size={14} /> View Landing Page
                            </button>
                            <button
                              onClick={() => {
                                showToast("QR code generated (demo).");
                                close();
                              }}
                              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
                            >
                              <QrCode size={14} /> Generate QR Code
                            </button>
                            <button
                              onClick={() => {
                                setDeleteTarget(p);
                                close();
                              }}
                              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                            >
                              <Trash2 size={14} /> Delete
                            </button>
                          </div>
                        )}
                      </Dropdown>
                    </div>
                  </div>
                  <div className="space-y-3 p-4">
                    <button onClick={() => setDetail(p)} className="text-left text-sm font-semibold text-slate-900 hover:text-brand-600">
                      {p.title}
                    </button>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <MapPin size={13} /> {p.location}
                    </div>
                    {isResidential(p.type) && (
                      <div className="flex items-center gap-4 text-xs text-slate-600">
                        <span className="flex items-center gap-1">
                          <Bed size={14} className="text-slate-400" /> {p.bedrooms || "-"}
                        </span>
                        <span className="flex items-center gap-1">
                          <Bath size={14} className="text-slate-400" /> {p.bathrooms || "-"}
                        </span>
                        <span className="flex items-center gap-1">
                          <Ruler size={14} className="text-slate-400" /> {p.area} sqft
                        </span>
                      </div>
                    )}
                    {!isResidential(p.type) && (
                      <div className="flex items-center gap-1.5 text-xs text-slate-600">
                        <Ruler size={14} className="text-slate-400" /> {p.area} sqft
                      </div>
                    )}
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-base font-bold text-slate-900">{p.price}</span>
                      <Button size="sm" variant="outline" onClick={() => setDetail(p)}>
                        View Details
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </>
      )}

      {tab === "projects" && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {grouped.map(([project, list]) => {
            const counts = STATUSES.map((s) => ({ s, n: list.filter((p) => p.status === s).length }));
            return (
              <Card key={project} hover className="overflow-hidden">
                <div className="relative h-32 w-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={list[0].image} alt={project} className="h-full w-full object-cover" />
                </div>
                <div className="space-y-3 p-4">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                      <Building2 size={15} />
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-slate-900">{project}</div>
                      <div className="text-xs text-slate-500">{list.length} listing{list.length > 1 ? "s" : ""}</div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {counts.filter((c) => c.n > 0).map((c) => (
                      <Badge key={c.s} tone={statusTone[c.s]}>
                        {c.n} {c.s}
                      </Badge>
                    ))}
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      setTab("all");
                      setProjectFilter(project);
                    }}
                  >
                    <List size={14} /> View Listings
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Add / Edit modal */}
      <ModalShell open={formOpen} onClose={() => setFormOpen(false)}>
        <div className="flex items-center justify-between border-b border-slate-200 p-5">
          <h3 className="text-base font-semibold text-slate-900">{editing ? "Edit Property" : "Add New Property"}</h3>
          <button onClick={() => setFormOpen(false)} className="text-slate-400 hover:text-slate-600">
            <X size={18} />
          </button>
        </div>
        <div className="space-y-4 p-5">
          {formError && <div className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-600">{formError}</div>}
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">Title *</label>
            <input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
              placeholder="e.g. Skyline Residency — 3BHK Tower C"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">Project</label>
              <select
                value={form.project}
                onChange={(e) => setForm({ ...form, project: e.target.value })}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-400 focus:outline-none"
              >
                {PROJECTS.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">Type</label>
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value as PropertyType })}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-400 focus:outline-none"
              >
                {TYPES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value as PropertyStatus })}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-400 focus:outline-none"
              >
                {STATUSES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">Price *</label>
              <input
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
                placeholder="e.g. ₹1.2 Cr"
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">Location</label>
            <input
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-400 focus:outline-none"
              placeholder="e.g. Vijay Nagar, Indore"
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">Bedrooms</label>
              <input
                value={form.bedrooms}
                onChange={(e) => setForm({ ...form, bedrooms: e.target.value })}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">Bathrooms</label>
              <input
                value={form.bathrooms}
                onChange={(e) => setForm({ ...form, bathrooms: e.target.value })}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">Area (sqft)</label>
              <input
                value={form.area}
                onChange={(e) => setForm({ ...form, area: e.target.value })}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-400 focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={3}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-400 focus:outline-none"
            />
          </div>
        </div>
        <div className="flex items-center justify-end gap-2 border-t border-slate-200 p-5">
          <Button variant="outline" onClick={() => setFormOpen(false)}>
            Cancel
          </Button>
          <Button onClick={submitForm}>{editing ? "Save Changes" : "Add Property"}</Button>
        </div>
      </ModalShell>

      {/* Delete confirm */}
      <ModalShell open={!!deleteTarget} onClose={() => setDeleteTarget(null)} maxWidth="max-w-sm">
        <div className="p-5">
          <h3 className="text-base font-semibold text-slate-900">Delete this property?</h3>
          <p className="mt-1 text-sm text-slate-500">This cannot be undone.</p>
          <div className="mt-5 flex items-center justify-end gap-2">
            <Button variant="outline" onClick={() => setDeleteTarget(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={confirmDelete}>
              Delete
            </Button>
          </div>
        </div>
      </ModalShell>

      {/* Detail panel */}
      <ModalShell open={!!detail} onClose={() => setDetail(null)} maxWidth="max-w-2xl">
        {detail && (
          <>
            <div className="flex items-center justify-between border-b border-slate-200 p-5">
              <h3 className="text-base font-semibold text-slate-900">{detail.title}</h3>
              <button onClick={() => setDetail(null)} className="text-slate-400 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>
            <div className="space-y-5 p-5">
              <div className="h-56 w-full overflow-hidden rounded-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={detail.image} alt={detail.title} className="h-full w-full object-cover" />
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">
                <div>
                  <div className="text-xs text-slate-400">Project</div>
                  <div className="font-medium text-slate-900">{detail.project}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Type</div>
                  <div className="font-medium text-slate-900">{detail.type}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Status</div>
                  <Badge tone={statusTone[detail.status]}>{detail.status}</Badge>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Price</div>
                  <div className="font-medium text-slate-900">{detail.price}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Location</div>
                  <div className="font-medium text-slate-900">{detail.location}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Area</div>
                  <div className="font-medium text-slate-900">{detail.area} sqft</div>
                </div>
                {isResidential(detail.type) && (
                  <>
                    <div>
                      <div className="text-xs text-slate-400">Bedrooms</div>
                      <div className="font-medium text-slate-900">{detail.bedrooms || "-"}</div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">Bathrooms</div>
                      <div className="font-medium text-slate-900">{detail.bathrooms || "-"}</div>
                    </div>
                  </>
                )}
              </div>
              <div>
                <div className="mb-1 text-xs text-slate-400">Description</div>
                <p className="text-sm text-slate-600">{detail.description}</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 p-6 text-slate-400">
                  <FileText size={22} />
                  <span className="text-xs font-medium">Floor Plan</span>
                </div>
                <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 p-6 text-slate-400">
                  <QrCode size={28} />
                  <span className="text-xs font-medium">Scan to view listing</span>
                </div>
              </div>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => showToast("Demo: brochure download simulated")}
              >
                <FileText size={15} /> Download Brochure
              </Button>
            </div>
          </>
        )}
      </ModalShell>

      <Toast message={toast} />
    </div>
  );
}
