"use client";

import { useMemo, useState } from "react";
import {
  Search,
  List,
  Columns,
  X,
  Phone,
  Mail,
  Calendar,
  User,
  Building2,
  Facebook,
  Instagram,
  Target,
  MessageSquare,
  Globe,
  CheckCircle2,
  StickyNote,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import PageHeader from "@/components/dashboard/PageHeader";

type Status = "New" | "Contacted" | "Qualified" | "Interested" | "Converted" | "Lost";
type Source = "Facebook Ads" | "Instagram Ads" | "Google Ads" | "WhatsApp" | "Organic";

interface Note {
  text: string;
  date: string;
}

interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  property: string;
  source: Source;
  assignedTo: string;
  followUpDate: string;
  status: Status;
  notes: Note[];
}

const statuses: Status[] = ["New", "Contacted", "Qualified", "Interested", "Converted", "Lost"];
const salespeople = ["Priya Sharma", "Arjun Rao", "Karan Mehta", "Sneha Joshi"];

const statusTone: Record<Status, "info" | "warning" | "brand" | "success" | "danger" | "default"> = {
  New: "info",
  Contacted: "warning",
  Qualified: "brand",
  Interested: "success",
  Converted: "success",
  Lost: "danger",
};

const sourceIcon: Record<Source, typeof Facebook> = {
  "Facebook Ads": Facebook,
  "Instagram Ads": Instagram,
  "Google Ads": Target,
  WhatsApp: MessageSquare,
  Organic: Globe,
};

const initialLeads: Lead[] = [
  { id: "l1", name: "Rohit Mehta", phone: "+91 98765 43210", email: "rohit.mehta@example.com", property: "Skyline Residency", source: "Instagram Ads", assignedTo: "Priya Sharma", followUpDate: "2026-12-18", status: "New", notes: [{ text: "Inquired via Instagram ad on 3BHK units.", date: "2026-12-15" }] },
  { id: "l2", name: "Ananya Gupta", phone: "+91 98220 11223", email: "ananya.gupta@example.com", property: "Riverfront Towers", source: "Facebook Ads", assignedTo: "Arjun Rao", followUpDate: "2026-12-17", status: "Contacted", notes: [{ text: "Called, interested in 2BHK, wants site visit.", date: "2026-12-14" }] },
  { id: "l3", name: "Vikram Singh", phone: "+91 90987 65432", email: "vikram.singh@example.com", property: "Commercial Space", source: "Google Ads", assignedTo: "Karan Mehta", followUpDate: "2026-12-20", status: "Qualified", notes: [{ text: "Budget confirmed, shared brochure.", date: "2026-12-13" }] },
  { id: "l4", name: "Neha Kapoor", phone: "+91 91234 56780", email: "neha.kapoor@example.com", property: "Premium Villas", source: "WhatsApp", assignedTo: "Sneha Joshi", followUpDate: "2026-12-16", status: "New", notes: [] },
  { id: "l5", name: "Aditya Verma", phone: "+91 99887 76655", email: "aditya.verma@example.com", property: "Skyline Residency", source: "Organic", assignedTo: "Priya Sharma", followUpDate: "2026-12-19", status: "Interested", notes: [{ text: "Visited site, very positive, following up with pricing.", date: "2026-12-12" }] },
  { id: "l6", name: "Pooja Nair", phone: "+91 93456 12378", email: "pooja.nair@example.com", property: "Riverfront Towers", source: "Facebook Ads", assignedTo: "Arjun Rao", followUpDate: "2026-12-21", status: "Converted", notes: [{ text: "Booking confirmed, token amount received.", date: "2026-12-10" }] },
  { id: "l7", name: "Sandeep Yadav", phone: "+91 97654 32109", email: "sandeep.yadav@example.com", property: "Commercial Space", source: "Google Ads", assignedTo: "Karan Mehta", followUpDate: "2026-12-22", status: "Lost", notes: [{ text: "Went with a competitor project.", date: "2026-12-09" }] },
  { id: "l8", name: "Kavita Reddy", phone: "+91 90011 22334", email: "kavita.reddy@example.com", property: "Premium Villas", source: "Instagram Ads", assignedTo: "Sneha Joshi", followUpDate: "2026-12-18", status: "Qualified", notes: [] },
  { id: "l9", name: "Manish Tiwari", phone: "+91 98001 44556", email: "manish.tiwari@example.com", property: "Skyline Residency", source: "WhatsApp", assignedTo: "Priya Sharma", followUpDate: "2026-12-17", status: "Contacted", notes: [{ text: "Asked for floor plans via WhatsApp.", date: "2026-12-14" }] },
  { id: "l10", name: "Ritu Agarwal", phone: "+91 93322 11009", email: "ritu.agarwal@example.com", property: "Riverfront Towers", source: "Organic", assignedTo: "Arjun Rao", followUpDate: "2026-12-23", status: "Interested", notes: [] },
  { id: "l11", name: "Deepak Chauhan", phone: "+91 90876 54321", email: "deepak.chauhan@example.com", property: "Commercial Space", source: "Google Ads", assignedTo: "Karan Mehta", followUpDate: "2026-12-19", status: "New", notes: [] },
];

type Toast = { id: number; message: string };
let toastCounter = 0;

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [statusFilter, setStatusFilter] = useState<"All" | Status>("All");
  const [view, setView] = useState<"Table" | "Kanban">("Table");
  const [search, setSearch] = useState("");
  const [salespersonFilter, setSalespersonFilter] = useState<"All" | string>("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [dragLeadId, setDragLeadId] = useState<string | null>(null);

  function pushToast(message: string) {
    const id = ++toastCounter;
    setToasts((t) => [...t, { id, message }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3000);
  }

  function updateLead(id: string, patch: Partial<Lead>) {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  }

  const filteredLeads = useMemo(() => {
    return leads.filter((l) => {
      const matchesStatus = statusFilter === "All" || l.status === statusFilter;
      const matchesSearch =
        l.name.toLowerCase().includes(search.toLowerCase()) ||
        l.property.toLowerCase().includes(search.toLowerCase());
      const matchesSalesperson = salespersonFilter === "All" || l.assignedTo === salespersonFilter;
      return matchesStatus && matchesSearch && matchesSalesperson;
    });
  }, [leads, statusFilter, search, salespersonFilter]);

  const selectedLead = leads.find((l) => l.id === selectedId) ?? null;

  function handleDrop(status: Status) {
    if (!dragLeadId) return;
    const lead = leads.find((l) => l.id === dragLeadId);
    updateLead(dragLeadId, { status });
    if (lead && lead.status !== status) {
      pushToast(`${lead.name} moved to ${status}`);
    }
    setDragLeadId(null);
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Leads & CRM" description="Track, qualify and convert every lead in one place." />

      {/* Status filter chips */}
      <div className="flex flex-wrap items-center gap-2">
        {(["All", ...statuses] as const).map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              statusFilter === s
                ? "border-brand-600 bg-brand-600 text-white"
                : "border-slate-200 bg-white text-slate-600 hover:border-brand-300"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Controls row */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:max-w-xs">
            <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or property..."
              className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-700 placeholder:text-slate-400 focus:border-brand-400 focus:outline-none"
            />
          </div>
          <select
            value={salespersonFilter}
            onChange={(e) => setSalespersonFilter(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-brand-400 focus:outline-none"
          >
            <option value="All">All Salespeople</option>
            {salespeople.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-1 rounded-lg border border-slate-200 bg-white p-1">
          <button
            onClick={() => setView("Table")}
            className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium ${
              view === "Table" ? "bg-brand-600 text-white" : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            <List size={14} /> Table
          </button>
          <button
            onClick={() => setView("Kanban")}
            className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium ${
              view === "Kanban" ? "bg-brand-600 text-white" : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            <Columns size={14} /> Kanban
          </button>
        </div>
      </div>

      {view === "Table" ? (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/60 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <th className="px-5 py-3">Name</th>
                  <th className="px-3 py-3">Property Interested</th>
                  <th className="px-3 py-3">Source</th>
                  <th className="px-3 py-3">Assigned To</th>
                  <th className="px-3 py-3">Follow-up Date</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map((l) => {
                  const SourceIcon = sourceIcon[l.source];
                  return (
                    <tr
                      key={l.id}
                      onClick={() => setSelectedId(l.id)}
                      className="cursor-pointer border-b border-slate-100 last:border-0 hover:bg-slate-50/70"
                    >
                      <td className="px-5 py-3 font-medium text-slate-900">{l.name}</td>
                      <td className="px-3 py-3 text-slate-600">{l.property}</td>
                      <td className="px-3 py-3">
                        <span className="inline-flex items-center gap-1.5 text-slate-600">
                          <SourceIcon size={14} /> {l.source}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-slate-600">{l.assignedTo}</td>
                      <td className="px-3 py-3 text-slate-600">{l.followUpDate}</td>
                      <td className="px-5 py-3">
                        <Badge tone={statusTone[l.status]} dot>
                          {l.status}
                        </Badge>
                      </td>
                    </tr>
                  );
                })}
                {filteredLeads.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-5 py-10 text-center text-sm text-slate-400">
                      No leads match your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      ) : (
        <div className="flex gap-4 overflow-x-auto pb-2">
          {statuses
            .filter((s) => statusFilter === "All" || statusFilter === s)
            .map((status) => {
              const columnLeads = filteredLeads.filter((l) => l.status === status);
              return (
                <div
                  key={status}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => handleDrop(status)}
                  className="flex w-72 shrink-0 flex-col rounded-xl border border-slate-200 bg-slate-50/60 p-3"
                >
                  <div className="mb-3 flex items-center justify-between px-1">
                    <span className="text-sm font-semibold text-slate-900">{status}</span>
                    <span className="rounded-full bg-white px-2 py-0.5 text-xs font-medium text-slate-500 shadow-card">
                      {columnLeads.length}
                    </span>
                  </div>
                  <div className="flex-1 space-y-2">
                    {columnLeads.map((l) => {
                      const SourceIcon = sourceIcon[l.source];
                      return (
                        <div
                          key={l.id}
                          draggable
                          onDragStart={() => setDragLeadId(l.id)}
                          onClick={() => setSelectedId(l.id)}
                          className="cursor-pointer rounded-lg border border-slate-200 bg-white p-3 shadow-card transition-shadow hover:shadow-card-hover"
                        >
                          <div className="text-sm font-semibold text-slate-900">{l.name}</div>
                          <div className="mt-0.5 text-xs text-slate-500">{l.property}</div>
                          <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
                            <span className="flex items-center gap-1">
                              <SourceIcon size={12} /> {l.source}
                            </span>
                            <span>{l.assignedTo.split(" ")[0]}</span>
                          </div>
                        </div>
                      );
                    })}
                    {columnLeads.length === 0 && (
                      <div className="rounded-lg border border-dashed border-slate-200 p-4 text-center text-xs text-slate-400">
                        No leads
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
        </div>
      )}

      {/* Lead detail drawer */}
      {selectedLead && (
        <>
          <div className="fixed inset-0 z-40 bg-slate-900/20" onClick={() => setSelectedId(null)} />
          <LeadDrawer lead={selectedLead} onClose={() => setSelectedId(null)} onUpdate={updateLead} onToast={pushToast} />
        </>
      )}

      {/* Toasts */}
      <div className="fixed bottom-5 right-5 z-[60] flex flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-popover"
          >
            <CheckCircle2 size={15} className="text-emerald-500" />
            {t.message}
          </div>
        ))}
      </div>
    </div>
  );
}

function LeadDrawer({
  lead,
  onClose,
  onUpdate,
  onToast,
}: {
  lead: Lead;
  onClose: () => void;
  onUpdate: (id: string, patch: Partial<Lead>) => void;
  onToast: (msg: string) => void;
}) {
  const [noteText, setNoteText] = useState("");
  const SourceIcon = sourceIcon[lead.source];

  function addNote() {
    if (!noteText.trim()) return;
    const today = new Date().toISOString().slice(0, 10);
    onUpdate(lead.id, { notes: [...lead.notes, { text: noteText.trim(), date: today }] });
    setNoteText("");
    onToast("Note added");
  }

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-md overflow-y-auto border-l border-slate-200 bg-white shadow-popover">
      <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
        <h3 className="text-base font-semibold text-slate-900">Lead Details</h3>
        <button onClick={onClose} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600">
          <X size={18} />
        </button>
      </div>

      <div className="space-y-6 px-5 py-5">
        {/* Identity */}
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-base font-semibold text-brand-700">
            {initials(lead.name)}
          </span>
          <div>
            <div className="text-base font-semibold text-slate-900">{lead.name}</div>
            <Badge tone="brand" className="mt-1">
              <span className="flex items-center gap-1">
                <SourceIcon size={11} /> {lead.source}
              </span>
            </Badge>
          </div>
        </div>

        {/* Contact */}
        <div className="space-y-2 rounded-lg border border-slate-200 p-3">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Phone size={14} className="text-slate-400" /> {lead.phone}
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Mail size={14} className="text-slate-400" /> {lead.email}
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Building2 size={14} className="text-slate-400" /> {lead.property}
          </div>
        </div>

        {/* Assigned salesperson */}
        <div>
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-600">
            <User size={13} /> Assigned Salesperson
          </label>
          <select
            value={lead.assignedTo}
            onChange={(e) => {
              onUpdate(lead.id, { assignedTo: e.target.value });
              onToast("Salesperson updated");
            }}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-400 focus:outline-none"
          >
            {salespeople.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        {/* Follow up date */}
        <div>
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-600">
            <Calendar size={13} /> Follow-up Date
          </label>
          <input
            type="date"
            value={lead.followUpDate}
            onChange={(e) => {
              onUpdate(lead.id, { followUpDate: e.target.value });
              onToast("Follow-up date updated");
            }}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-400 focus:outline-none"
          />
        </div>

        {/* Status */}
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-600">Status</label>
          <div className="flex flex-wrap gap-1.5">
            {statuses.map((s) => (
              <button
                key={s}
                onClick={() => {
                  onUpdate(lead.id, { status: s });
                  onToast("Lead status updated");
                }}
                className={`rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
                  lead.status === s
                    ? "border-brand-600 bg-brand-600 text-white"
                    : "border-slate-200 text-slate-600 hover:border-brand-300"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-600">
            <StickyNote size={13} /> Notes &amp; Activity History
          </label>
          <div className="mb-3 max-h-48 space-y-2 overflow-y-auto">
            {lead.notes.length === 0 && <p className="text-xs text-slate-400">No notes yet.</p>}
            {[...lead.notes].reverse().map((n, i) => (
              <div key={i} className="rounded-lg bg-slate-50 p-2.5 text-xs">
                <div className="text-slate-700">{n.text}</div>
                <div className="mt-1 text-[11px] text-slate-400">{n.date}</div>
              </div>
            ))}
          </div>
          <textarea
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="Add a note about this lead..."
            rows={3}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-400 focus:outline-none"
          />
          <button
            onClick={addNote}
            className="mt-2 w-full rounded-lg bg-brand-600 px-3 py-2 text-sm font-semibold text-white hover:bg-brand-700"
          >
            Add Note
          </button>
        </div>
      </div>
    </div>
  );
}
