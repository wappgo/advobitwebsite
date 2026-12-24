"use client";

import { ReactNode, useState } from "react";
import { Plus, Trash2, X, ShieldCheck } from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import PageHeader from "@/components/dashboard/PageHeader";
import FadeIn from "@/components/ui/FadeIn";

/* ---------------- local toast ---------------- */

type ToastState = { id: number; message: string } | null;

function useToast() {
  const [toast, setToast] = useState<ToastState>(null);
  function show(message: string) {
    const id = Date.now();
    setToast({ id, message });
    window.setTimeout(() => {
      setToast((t) => (t && t.id === id ? null : t));
    }, 2600);
  }
  return { toast, show };
}

function ToastHost({ toast }: { toast: ToastState }) {
  if (!toast) return null;
  return (
    <div className="fixed bottom-6 left-1/2 z-[100] -translate-x-1/2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-popover">
      {toast.message}
    </div>
  );
}

/* ---------------- modal shell ---------------- */

function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/40" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md rounded-xl border border-slate-200 bg-white p-5 shadow-popover">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
          <button onClick={onClose} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600">
            <X size={16} />
          </button>
        </div>
        <div className="mt-4">{children}</div>
      </div>
    </div>
  );
}

/* ---------------- types & seed data ---------------- */

type Role = "Admin" | "Manager" | "Marketer" | "Sales";
type Status = "Active" | "Invited" | "Suspended";

type Member = {
  id: number;
  name: string;
  email: string;
  role: Role;
  status: Status;
  lastActive: string;
};

const statusTone: Record<Status, "success" | "warning" | "default"> = {
  Active: "success",
  Invited: "warning",
  Suspended: "default",
};

const roles: Role[] = ["Admin", "Manager", "Marketer", "Sales"];

const initialMembers: Member[] = [
  { id: 1, name: "Aarav Sharma", email: "aarav.sharma@advobit.com", role: "Admin", status: "Active", lastActive: "Today" },
  { id: 2, name: "Priya Nair", email: "priya.nair@advobit.com", role: "Manager", status: "Active", lastActive: "Yesterday" },
  { id: 3, name: "Karan Desai", email: "karan.desai@advobit.com", role: "Marketer", status: "Active", lastActive: "2 days ago" },
  { id: 4, name: "Simran Kaur", email: "simran.kaur@advobit.com", role: "Sales", status: "Active", lastActive: "3 days ago" },
  { id: 5, name: "Devansh Rao", email: "devansh.rao@advobit.com", role: "Marketer", status: "Suspended", lastActive: "2 weeks ago" },
  { id: 6, name: "Ishita Malhotra", email: "ishita.malhotra@advobit.com", role: "Sales", status: "Active", lastActive: "5 hours ago" },
];

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

const roleInfo: { role: Role; desc: string }[] = [
  { role: "Admin", desc: "Full access including billing, workspace settings and team management." },
  { role: "Manager", desc: "Manages campaigns and team members, but cannot access billing." },
  { role: "Marketer", desc: "Creates and schedules content, ads and social posts." },
  { role: "Sales", desc: "Manages leads and CRM only — no access to campaigns or settings." },
];

export default function TeamPage() {
  const { toast, show } = useToast();
  const [members, setMembers] = useState<Member[]>(initialMembers);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [removeTarget, setRemoveTarget] = useState<Member | null>(null);

  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<Role>("Marketer");
  const [inviteMessage, setInviteMessage] = useState("");
  const [inviteError, setInviteError] = useState("");

  function updateRole(id: number, role: Role) {
    setMembers((prev) => prev.map((m) => (m.id === id ? { ...m, role } : m)));
    show("Role updated");
  }

  function confirmRemove() {
    if (!removeTarget) return;
    setMembers((prev) => prev.filter((m) => m.id !== removeTarget.id));
    show(`${removeTarget.name} removed from the team`);
    setRemoveTarget(null);
  }

  function sendInvite() {
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inviteEmail);
    if (!validEmail) {
      setInviteError("Enter a valid email address");
      return;
    }
    const newMember: Member = {
      id: Date.now(),
      name: inviteEmail.split("@")[0].replace(/[._]/g, " "),
      email: inviteEmail,
      role: inviteRole,
      status: "Invited",
      lastActive: "—",
    };
    setMembers((prev) => [newMember, ...prev]);
    setInviteOpen(false);
    setInviteEmail("");
    setInviteMessage("");
    setInviteError("");
    show("Invitation sent");
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Team Management"
        description="Manage who has access to your marketing workspace."
        actions={
          <Button icon={<Plus size={15} />} onClick={() => setInviteOpen(true)}>
            Invite Member
          </Button>
        }
      />

      <FadeIn>
        <Card className="p-5">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-400">
                  <th className="pb-2 font-medium">Member</th>
                  <th className="pb-2 font-medium">Role</th>
                  <th className="pb-2 font-medium">Status</th>
                  <th className="pb-2 font-medium">Last Active</th>
                  <th className="pb-2 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {members.map((m) => (
                  <tr key={m.id}>
                    <td className="py-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-700">
                          {initials(m.name)}
                        </span>
                        <div className="min-w-0">
                          <div className="truncate font-medium text-slate-900">{m.name}</div>
                          <div className="truncate text-xs text-slate-500">{m.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3">
                      <select
                        value={m.role}
                        onChange={(e) => updateRole(m.id, e.target.value as Role)}
                        className="h-8 rounded-lg border border-slate-200 bg-white px-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                      >
                        {roles.map((r) => (
                          <option key={r} value={r}>{r}</option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3">
                      <Badge tone={statusTone[m.status]} dot>{m.status}</Badge>
                    </td>
                    <td className="py-3 text-slate-500">{m.lastActive}</td>
                    <td className="py-3 text-right">
                      <button
                        onClick={() => setRemoveTarget(m)}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                        aria-label={`Remove ${m.name}`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </FadeIn>

      <FadeIn delay={0.05}>
        <Card className="p-5">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
              <ShieldCheck size={15} />
            </span>
            <h3 className="text-sm font-semibold text-slate-900">Roles & Permissions</h3>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {roleInfo.map((r) => (
              <div key={r.role} className="rounded-lg border border-slate-200 p-4">
                <div className="text-sm font-semibold text-slate-900">{r.role}</div>
                <p className="mt-1.5 text-xs text-slate-500">{r.desc}</p>
              </div>
            ))}
          </div>
        </Card>
      </FadeIn>

      {/* Invite modal */}
      <Modal open={inviteOpen} onClose={() => setInviteOpen(false)} title="Invite Team Member">
        <div className="space-y-3">
          <div>
            <label className="text-xs font-medium text-slate-600">Email address</label>
            <input
              type="email"
              value={inviteEmail}
              onChange={(e) => {
                setInviteEmail(e.target.value);
                setInviteError("");
              }}
              placeholder="name@advobit.com"
              className="mt-1 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm focus:border-brand-400 focus:outline-none"
            />
            {inviteError && <p className="mt-1 text-xs text-red-500">{inviteError}</p>}
          </div>
          <div>
            <label className="text-xs font-medium text-slate-600">Role</label>
            <select
              value={inviteRole}
              onChange={(e) => setInviteRole(e.target.value as Role)}
              className="mt-1 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm"
            >
              {roles.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-600">Personal message (optional)</label>
            <textarea
              value={inviteMessage}
              onChange={(e) => setInviteMessage(e.target.value)}
              rows={3}
              placeholder="Join our marketing workspace..."
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-400 focus:outline-none"
            />
          </div>
          <Button className="w-full" onClick={sendInvite}>Send Invite</Button>
        </div>
      </Modal>

      {/* Remove confirm */}
      <Modal open={!!removeTarget} onClose={() => setRemoveTarget(null)} title="Remove Team Member">
        <p className="text-sm text-slate-600">
          Remove <span className="font-semibold text-slate-900">{removeTarget?.name}</span> from the team?
          They will lose access to this workspace immediately.
        </p>
        <div className="mt-4 flex justify-end gap-2">
          <Button variant="outline" onClick={() => setRemoveTarget(null)}>Cancel</Button>
          <Button variant="danger" onClick={confirmRemove}>Remove</Button>
        </div>
      </Modal>

      <ToastHost toast={toast} />
    </div>
  );
}
