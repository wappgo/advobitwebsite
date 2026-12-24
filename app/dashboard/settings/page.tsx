"use client";

import { ReactNode, useState } from "react";
import {
  User,
  Building2,
  Bell,
  Link2,
  Shield,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
  Megaphone,
  MessageSquare,
  Monitor,
  Laptop,
  Smartphone,
  X,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import PageHeader from "@/components/dashboard/PageHeader";
import FadeIn from "@/components/ui/FadeIn";
import ConnectModal from "@/components/dashboard/ConnectModal";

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

/* ---------------- toggle switch ---------------- */

function Switch({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      aria-pressed={checked}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${checked ? "bg-brand-600" : "bg-slate-200"}`}
    >
      <span
        className={`absolute left-0 top-0.5 h-5 w-5 rounded-full bg-white shadow-card transition-transform ${
          checked ? "translate-x-5" : "translate-x-0.5"
        }`}
      />
    </button>
  );
}

/* ---------------- field input ---------------- */

function Field({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <div>
      <label className="text-xs font-medium text-slate-600">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm focus:border-brand-400 focus:outline-none"
      />
    </div>
  );
}

/* ---------------- sections ---------------- */

const sections = [
  { key: "profile", label: "Profile", icon: User },
  { key: "workspace", label: "Workspace", icon: Building2 },
  { key: "notifications", label: "Notifications", icon: Bell },
  { key: "integrations", label: "Integrations", icon: Link2 },
  { key: "security", label: "Security", icon: Shield },
] as const;

type SectionKey = (typeof sections)[number]["key"];

type Integration = {
  name: string;
  icon: typeof Facebook;
  color: string;
  connected: boolean;
  account?: string;
};

const initialIntegrations: Integration[] = [
  { name: "Facebook", icon: Facebook, color: "text-blue-600 bg-blue-50", connected: true },
  { name: "Instagram", icon: Instagram, color: "text-pink-500 bg-pink-50", connected: true },
  { name: "YouTube", icon: Youtube, color: "text-red-500 bg-red-50", connected: false },
  { name: "LinkedIn", icon: Linkedin, color: "text-sky-600 bg-sky-50", connected: false },
  { name: "Google Ads", icon: Megaphone, color: "text-amber-600 bg-amber-50", connected: true },
  { name: "WhatsApp Business", icon: MessageSquare, color: "text-emerald-600 bg-emerald-50", connected: false },
];

type Session = {
  id: number;
  icon: typeof Monitor;
  device: string;
  location: string;
  lastActive: string;
};

const initialSessions: Session[] = [
  { id: 1, icon: Monitor, device: "Chrome on Windows", location: "Mumbai, India", lastActive: "Active now" },
  { id: 2, icon: Laptop, device: "Safari on macOS", location: "Pune, India", lastActive: "2 hours ago" },
  { id: 3, icon: Smartphone, device: "ADVOBIT App on Android", location: "Mumbai, India", lastActive: "Yesterday" },
];

export default function SettingsPage() {
  const { toast, show } = useToast();
  const [active, setActive] = useState<SectionKey>("profile");

  // profile
  const [name, setName] = useState("Aarav Sharma");
  const [email, setEmail] = useState("aarav.sharma@advobit.com");
  const [phone, setPhone] = useState("+91 98765 43210");

  // workspace
  const [workspaceName, setWorkspaceName] = useState("ADVOBIT");
  const [timezone, setTimezone] = useState("Asia/Kolkata (IST)");
  const [language, setLanguage] = useState("English");

  // notifications
  const [notif, setNotif] = useState({
    email: true,
    leads: true,
    budget: false,
    weekly: true,
    reviews: false,
  });

  // integrations
  const [integrations, setIntegrations] = useState<Integration[]>(initialIntegrations);
  const [disconnectTarget, setDisconnectTarget] = useState<Integration | null>(null);
  const [connectTarget, setConnectTarget] = useState<string | null>(null);

  // security
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [twoFactor, setTwoFactor] = useState(true);
  const [sessions, setSessions] = useState<Session[]>(initialSessions);

  function toggleIntegration(name: string) {
    const target = integrations.find((i) => i.name === name);
    if (!target) return;
    if (target.connected) {
      setDisconnectTarget(target);
      return;
    }
    setConnectTarget(name);
  }

  function handleConnected(name: string, account: string) {
    setIntegrations((prev) => prev.map((i) => (i.name === name ? { ...i, connected: true, account } : i)));
    show(`${name} connected`);
  }

  function confirmDisconnect() {
    if (!disconnectTarget) return;
    setIntegrations((prev) =>
      prev.map((i) => (i.name === disconnectTarget.name ? { ...i, connected: false } : i))
    );
    show(`${disconnectTarget.name} disconnected`);
    setDisconnectTarget(null);
  }

  function updatePassword() {
    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError("All fields are required");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError("New passwords do not match");
      return;
    }
    setPasswordError("");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    show("Password updated");
  }

  function logoutSession(id: number) {
    setSessions((prev) => prev.filter((s) => s.id !== id));
    show("Session logged out");
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Manage your account, workspace and security preferences." />

      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Section tabs */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 lg:w-56 lg:shrink-0 lg:flex-col lg:overflow-visible lg:pb-0">
          {sections.map((s) => (
            <button
              key={s.key}
              onClick={() => setActive(s.key)}
              className={`flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                active === s.key ? "bg-brand-50 text-brand-700" : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <s.icon size={16} />
              {s.label}
            </button>
          ))}
        </div>

        {/* Content panel */}
        <div className="flex-1 space-y-6">
          {active === "profile" && (
            <FadeIn>
              <Card className="p-5">
                <h3 className="text-sm font-semibold text-slate-900">Profile</h3>
                <div className="mt-4 flex items-center gap-4">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-lg font-semibold text-brand-700">
                    AS
                  </span>
                  <Button variant="outline" size="sm" onClick={() => show("Demo: avatar updated")}>
                    Change Avatar
                  </Button>
                </div>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <Field label="Name" value={name} onChange={setName} />
                  <Field label="Email" value={email} onChange={setEmail} type="email" />
                  <Field label="Phone" value={phone} onChange={setPhone} />
                </div>
                <Button className="mt-5" onClick={() => show("Profile updated")}>Save Changes</Button>
              </Card>
            </FadeIn>
          )}

          {active === "workspace" && (
            <FadeIn>
              <Card className="p-5">
                <h3 className="text-sm font-semibold text-slate-900">Workspace</h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <Field label="Workspace Name" value={workspaceName} onChange={setWorkspaceName} />
                  <div>
                    <label className="text-xs font-medium text-slate-600">Timezone</label>
                    <select
                      value={timezone}
                      onChange={(e) => setTimezone(e.target.value)}
                      className="mt-1 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm"
                    >
                      <option>Asia/Kolkata (IST)</option>
                      <option>Asia/Dubai (GST)</option>
                      <option>Europe/London (GMT)</option>
                      <option>America/New_York (EST)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-slate-600">Default Language</label>
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      className="mt-1 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm"
                    >
                      <option>English</option>
                      <option>Hindi</option>
                      <option>Marathi</option>
                      <option>Gujarati</option>
                    </select>
                  </div>
                </div>
                <Button className="mt-5" onClick={() => show("Workspace settings updated")}>Save Changes</Button>
              </Card>
            </FadeIn>
          )}

          {active === "notifications" && (
            <FadeIn>
              <Card className="p-5">
                <h3 className="text-sm font-semibold text-slate-900">Notifications</h3>
                <div className="mt-4 divide-y divide-slate-100">
                  {[
                    { key: "email" as const, label: "Email notifications", desc: "Receive general updates via email." },
                    { key: "leads" as const, label: "New lead alerts", desc: "Get notified instantly when a new lead comes in." },
                    { key: "budget" as const, label: "Campaign budget alerts", desc: "Alerts when a campaign nears its budget limit." },
                    { key: "weekly" as const, label: "Weekly summary report", desc: "A digest of performance sent every Monday." },
                    { key: "reviews" as const, label: "Review alerts", desc: "Notify when a new customer review is posted." },
                  ].map((n) => (
                    <div key={n.key} className="flex items-center justify-between gap-4 py-3">
                      <div>
                        <div className="text-sm font-medium text-slate-900">{n.label}</div>
                        <div className="text-xs text-slate-500">{n.desc}</div>
                      </div>
                      <Switch
                        checked={notif[n.key]}
                        onChange={(v) => setNotif((prev) => ({ ...prev, [n.key]: v }))}
                      />
                    </div>
                  ))}
                </div>
              </Card>
            </FadeIn>
          )}

          {active === "integrations" && (
            <FadeIn>
              <Card className="p-5">
                <h3 className="text-sm font-semibold text-slate-900">Integrations</h3>
                <div className="mt-4 divide-y divide-slate-100">
                  {integrations.map((i) => (
                    <div key={i.name} className="flex items-center justify-between gap-4 py-3">
                      <div className="flex items-center gap-3">
                        <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${i.color}`}>
                          <i.icon size={16} />
                        </span>
                        <div>
                          <div className="text-sm font-medium text-slate-900">{i.name}</div>
                          <Badge tone={i.connected ? "success" : "default"} dot>
                            {i.connected ? "Connected" : "Not Connected"}
                          </Badge>
                          {i.connected && i.account && (
                            <span className="ml-2 text-xs text-slate-500">{i.account}</span>
                          )}
                        </div>
                      </div>
                      <Button
                        variant={i.connected ? "outline" : "primary"}
                        size="sm"
                        onClick={() => toggleIntegration(i.name)}
                      >
                        {i.connected ? "Disconnect" : "Connect"}
                      </Button>
                    </div>
                  ))}
                </div>
              </Card>
            </FadeIn>
          )}

          {active === "security" && (
            <FadeIn>
              <div className="space-y-6">
                <Card className="p-5">
                  <h3 className="text-sm font-semibold text-slate-900">Change Password</h3>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <Field label="Current Password" value={currentPassword} onChange={setCurrentPassword} type="password" />
                    <div />
                    <Field label="New Password" value={newPassword} onChange={setNewPassword} type="password" />
                    <Field label="Confirm New Password" value={confirmPassword} onChange={setConfirmPassword} type="password" />
                  </div>
                  {passwordError && <p className="mt-2 text-xs text-red-500">{passwordError}</p>}
                  <Button className="mt-5" onClick={updatePassword}>Update Password</Button>
                </Card>

                <Card className="p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900">Two-Factor Authentication</h3>
                      <p className="text-xs text-slate-500">Add an extra layer of security to your account.</p>
                    </div>
                    <Switch
                      checked={twoFactor}
                      onChange={(v) => {
                        setTwoFactor(v);
                        show(v ? "Two-factor authentication enabled" : "Two-factor authentication disabled");
                      }}
                    />
                  </div>
                </Card>

                <Card className="p-5">
                  <h3 className="text-sm font-semibold text-slate-900">Active Sessions</h3>
                  <div className="mt-3 divide-y divide-slate-100">
                    {sessions.map((s) => (
                      <div key={s.id} className="flex items-center justify-between gap-4 py-3">
                        <div className="flex items-center gap-3">
                          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
                            <s.icon size={16} />
                          </span>
                          <div>
                            <div className="text-sm font-medium text-slate-900">{s.device}</div>
                            <div className="text-xs text-slate-500">{s.location} · {s.lastActive}</div>
                          </div>
                        </div>
                        <Button variant="outline" size="sm" onClick={() => logoutSession(s.id)}>
                          Log out
                        </Button>
                      </div>
                    ))}
                    {sessions.length === 0 && (
                      <p className="py-3 text-sm text-slate-400">No active sessions.</p>
                    )}
                  </div>
                </Card>
              </div>
            </FadeIn>
          )}
        </div>
      </div>

      {/* Disconnect confirm */}
      <Modal open={!!disconnectTarget} onClose={() => setDisconnectTarget(null)} title="Disconnect Integration">
        <p className="text-sm text-slate-600">
          Disconnect <span className="font-semibold text-slate-900">{disconnectTarget?.name}</span>? Scheduled posts for this platform will stop running.
        </p>
        <div className="mt-4 flex justify-end gap-2">
          <Button variant="outline" onClick={() => setDisconnectTarget(null)}>Cancel</Button>
          <Button variant="danger" onClick={confirmDisconnect}>Disconnect</Button>
        </div>
      </Modal>

      <ConnectModal platform={connectTarget} onClose={() => setConnectTarget(null)} onConnected={handleConnected} />
      <ToastHost toast={toast} />
    </div>
  );
}
