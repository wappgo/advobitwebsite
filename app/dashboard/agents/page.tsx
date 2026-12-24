"use client";

import { useState } from "react";
import { Bot, X, Loader2, CheckCircle2, Send, History } from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import PageHeader from "@/components/dashboard/PageHeader";

interface Permission {
  label: string;
  checked: boolean;
}

interface Agent {
  id: string;
  name: string;
  description: string;
  active: boolean;
  instructions: string;
  permissions: Permission[];
}

const initialAgents: Agent[] = [
  {
    id: "campaign-planner",
    name: "Campaign Planner Agent",
    description: "Builds 30-day marketing plans and schedules posts across platforms for each project.",
    active: true,
    instructions:
      "Plan a 30-day multi-platform marketing campaign for the specified project. Prioritize Instagram and Facebook, balance organic and paid posts, and align tone with ADVOBIT's premium brand voice.",
    permissions: [
      { label: "Can publish content without approval", checked: false },
      { label: "Can adjust ad budget up to ₹10,000/day", checked: true },
    ],
  },
  {
    id: "content-generation",
    name: "Content Generation Agent",
    description: "Generates social captions, ad creatives and brochure copy from property details.",
    active: true,
    instructions:
      "Generate on-brand captions, ad creatives and brochure copy using the property's title, price, location and amenities. Keep copy concise, benefit-led and consistent with ADVOBIT's tone.",
    permissions: [
      { label: "Can publish content without approval", checked: false },
      { label: "Can use customer testimonials in creatives", checked: true },
    ],
  },
  {
    id: "lead-followup",
    name: "Lead Follow-up Agent",
    description: "Sends timely WhatsApp and email follow-ups to new and stale leads automatically.",
    active: false,
    instructions:
      "Follow up with new leads within 1 hour and re-engage stale leads after 3 days of inactivity via WhatsApp, using a friendly, helpful tone and relevant property details.",
    permissions: [
      { label: "Can send WhatsApp messages automatically", checked: true },
      { label: "Can send follow-up emails automatically", checked: false },
    ],
  },
  {
    id: "review-response",
    name: "Review Response Agent",
    description: "Drafts and sends replies to customer reviews across review platforms.",
    active: true,
    instructions:
      "Draft a warm, professional reply to each incoming review that acknowledges specific feedback. Escalate reviews rated 2 stars or below for manual review instead of auto-sending.",
    permissions: [
      { label: "Can auto-send replies to 4★ and 5★ reviews", checked: true },
      { label: "Can auto-send replies to 3★ and below", checked: false },
    ],
  },
  {
    id: "competitor-intel",
    name: "Competitor Intelligence Agent",
    description: "Tracks nearby competitor listings, pricing shifts and ad activity on a weekly basis.",
    active: false,
    instructions:
      "Monitor competitor project pricing, new launches and ad activity within a 5km radius weekly. Summarize notable changes and flag significant pricing undercuts.",
    permissions: [
      { label: "Can access public competitor listing data", checked: true },
      { label: "Can send weekly summary email to management", checked: true },
    ],
  },
];

type LogStatus = "pending" | "Approved" | "Rejected" | "Completed";

interface LogEntry {
  id: string;
  agent: string;
  time: string;
  description: string;
  status: LogStatus;
}

const initialLog: LogEntry[] = [
  {
    id: "l1",
    agent: "Campaign Planner Agent",
    time: "10 min ago",
    description: "Drafted a 30-day marketing plan for Skyline Residency, awaiting your approval.",
    status: "pending",
  },
  {
    id: "l2",
    agent: "Review Response Agent",
    time: "45 min ago",
    description: "Replied to a 5★ Google review from Priya Sharma.",
    status: "Completed",
  },
  {
    id: "l3",
    agent: "Lead Follow-up Agent",
    time: "2 hr ago",
    description: "Sent a WhatsApp follow-up to Rohit Mehta regarding Riverfront Towers.",
    status: "Completed",
  },
  {
    id: "l4",
    agent: "Content Generation Agent",
    time: "4 hr ago",
    description: "Generated 6 ad creatives for the Premium Villas festive campaign, awaiting your approval.",
    status: "pending",
  },
  {
    id: "l5",
    agent: "Competitor Intelligence Agent",
    time: "Yesterday",
    description: "Flagged a 6% price drop by a nearby competitor project.",
    status: "Completed",
  },
];

const resultPool = [
  "✓ 12 social posts drafted",
  "✓ 4 ad creatives generated",
  "✓ 30-day posting schedule created",
  "✓ Facebook & Instagram ad campaign draft ready",
  "✓ Lead capture workflow configured",
];

interface RunResult {
  id: string;
  prompt: string;
  approved: boolean;
}

function Toast({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div className="fixed bottom-6 right-6 z-[100] rounded-lg border border-slate-200 bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-popover">
      {message}
    </div>
  );
}

function Switch({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button
      type="button"
      onClick={onChange}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
        checked ? "bg-brand-600" : "bg-slate-200"
      }`}
    >
      <span
        className={`inline-block transform rounded-full bg-white shadow transition-transform ${
          checked ? "translate-x-6" : "translate-x-1"
        }`}
        style={{ height: 18, width: 18 }}
      />
    </button>
  );
}

export default function AgentsPage() {
  const [agents, setAgents] = useState<Agent[]>(initialAgents);
  const [configuring, setConfiguring] = useState<Agent | null>(null);
  const [draftInstructions, setDraftInstructions] = useState("");
  const [draftPermissions, setDraftPermissions] = useState<Permission[]>([]);
  const [log, setLog] = useState<LogEntry[]>(initialLog);
  const [toast, setToast] = useState<string | null>(null);

  const [runPrompt, setRunPrompt] = useState("Promote our new 3BHK project in Indore for the next 30 days");
  const [running, setRunning] = useState(false);
  const [results, setResults] = useState<RunResult[]>([]);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  }

  function toggleActive(id: string) {
    setAgents((prev) => prev.map((a) => (a.id === id ? { ...a, active: !a.active } : a)));
  }

  function openConfigure(agent: Agent) {
    setConfiguring(agent);
    setDraftInstructions(agent.instructions);
    setDraftPermissions(agent.permissions.map((p) => ({ ...p })));
  }

  function saveConfigure() {
    if (!configuring) return;
    setAgents((prev) =>
      prev.map((a) =>
        a.id === configuring.id ? { ...a, instructions: draftInstructions, permissions: draftPermissions } : a
      )
    );
    showToast("Agent configuration saved.");
    setConfiguring(null);
  }

  function resolveLog(id: string, status: "Approved" | "Rejected") {
    setLog((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
    showToast(`Action ${status.toLowerCase()}.`);
  }

  function runAgent() {
    if (!runPrompt.trim() || running) return;
    setRunning(true);
    setTimeout(() => {
      setResults((prev) => [{ id: `res${Date.now()}`, prompt: runPrompt, approved: false }, ...prev]);
      setRunning(false);
    }, 1500);
  }

  function approveResult(id: string) {
    setResults((prev) => prev.map((r) => (r.id === id ? { ...r, approved: true } : r)));
    showToast("Campaign plan approved.");
  }

  function discardResult(id: string) {
    setResults((prev) => prev.filter((r) => r.id !== id));
  }

  return (
    <div className="space-y-6">
      <PageHeader title="AI Marketing Agents" description="Configure autonomous agents that plan, create and respond on your behalf." />

      {/* Run an Agent panel */}
      <Card className="border-brand-200 bg-brand-50/40 p-5">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white">
            <Bot size={17} />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Run an Agent</h3>
            <p className="text-xs text-slate-500">Describe what you want and let an agent build the plan.</p>
          </div>
        </div>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <input
            value={runPrompt}
            onChange={(e) => setRunPrompt(e.target.value)}
            placeholder="Promote our new 3BHK project in Indore for the next 30 days"
            className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
          />
          <Button onClick={runAgent} disabled={running}>
            {running ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />}
            {running ? "Generating..." : "Run Agent"}
          </Button>
        </div>

        {results.length > 0 && (
          <div className="mt-4 space-y-3">
            {results.map((r) => (
              <Card key={r.id} className="p-4">
                <p className="text-sm text-slate-600">
                  Here's the generated plan for: <span className="font-medium text-slate-900">&ldquo;{r.prompt}&rdquo;</span>
                </p>
                <div className="mt-3 space-y-1.5">
                  {resultPool.map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm text-slate-700">
                      <CheckCircle2 size={15} className="text-emerald-500" />
                      {item.replace("✓ ", "")}
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {r.approved ? (
                    <Badge tone="success">Approved</Badge>
                  ) : (
                    <>
                      <Button size="sm" onClick={() => approveResult(r.id)}>
                        Approve & Publish
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => discardResult(r.id)}>
                        Discard
                      </Button>
                    </>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}
      </Card>

      {/* Agent grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {agents.map((agent) => (
          <Card key={agent.id} hover className="p-5">
            <div className="flex items-start justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                <Bot size={18} />
              </span>
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-slate-500">{agent.active ? "Active" : "Paused"}</span>
                <Switch checked={agent.active} onChange={() => toggleActive(agent.id)} />
              </div>
            </div>
            <h3 className="mt-3 text-sm font-semibold text-slate-900">{agent.name}</h3>
            <p className="mt-1 text-xs text-slate-500">{agent.description}</p>
            <Button size="sm" variant="outline" className="mt-4 w-full" onClick={() => openConfigure(agent)}>
              Configure
            </Button>
          </Card>
        ))}
      </div>

      {/* Activity log */}
      <Card className="p-5">
        <div className="flex items-center gap-2">
          <History size={16} className="text-slate-400" />
          <h3 className="text-sm font-semibold text-slate-900">Agent Activity Log</h3>
        </div>
        <div className="mt-3 space-y-3">
          {log.map((l) => (
            <div key={l.id} className="flex flex-col gap-2 rounded-lg px-1 py-2.5 hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <div className="text-sm font-medium text-slate-900">{l.agent}</div>
                <div className="truncate text-xs text-slate-500">{l.description}</div>
                <div className="text-xs text-slate-400">{l.time}</div>
              </div>
              <div className="shrink-0">
                {l.status === "pending" ? (
                  <div className="flex gap-2">
                    <Button size="sm" onClick={() => resolveLog(l.id, "Approved")}>
                      Approve
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => resolveLog(l.id, "Rejected")}>
                      Reject
                    </Button>
                  </div>
                ) : (
                  <Badge tone={l.status === "Approved" ? "success" : l.status === "Rejected" ? "danger" : "default"}>
                    {l.status}
                  </Badge>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Configure modal */}
      {configuring && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40" onClick={() => setConfiguring(null)} />
          <div className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-popover">
            <div className="flex items-center justify-between border-b border-slate-200 p-5">
              <h3 className="text-base font-semibold text-slate-900">Configure {configuring.name}</h3>
              <button onClick={() => setConfiguring(null)} className="text-slate-400 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>
            <div className="space-y-4 p-5">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">Instructions</label>
                <textarea
                  value={draftInstructions}
                  onChange={(e) => setDraftInstructions(e.target.value)}
                  rows={5}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
                />
              </div>
              <div>
                <label className="mb-2 block text-xs font-medium text-slate-600">Permissions</label>
                <div className="space-y-2">
                  {draftPermissions.map((p, i) => (
                    <label key={p.label} className="flex items-center gap-2 text-sm text-slate-700">
                      <input
                        type="checkbox"
                        checked={p.checked}
                        onChange={() =>
                          setDraftPermissions((prev) => prev.map((perm, idx) => (idx === i ? { ...perm, checked: !perm.checked } : perm)))
                        }
                        className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-400"
                      />
                      {p.label}
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 border-t border-slate-200 p-5">
              <Button variant="outline" onClick={() => setConfiguring(null)}>
                Cancel
              </Button>
              <Button onClick={saveConfigure}>Save</Button>
            </div>
          </div>
        </div>
      )}

      <Toast message={toast} />
    </div>
  );
}
