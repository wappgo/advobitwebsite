"use client";

import { ReactNode, useState } from "react";
import { X, CheckCircle2, CreditCard, Download } from "lucide-react";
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
  wide = false,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  wide?: boolean;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/40" onClick={onClose} />
      <div className={`relative z-10 w-full ${wide ? "max-w-3xl" : "max-w-md"} rounded-xl border border-slate-200 bg-white p-5 shadow-popover`}>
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

/* ---------------- data ---------------- */

type Plan = {
  name: string;
  monthly: number | null;
  features: string[];
};

const plans: Plan[] = [
  {
    name: "Starter",
    monthly: 999,
    features: ["AI content studio (limited credits)", "1 social account per platform", "Basic content calendar"],
  },
  {
    name: "Professional",
    monthly: 2499,
    features: ["Full AI Content Studio", "Connect up to 5 social accounts", "Lead generation & CRM"],
  },
  {
    name: "Business",
    monthly: 7999,
    features: ["Everything in Professional", "Unlimited social accounts", "Property marketing hub"],
  },
  {
    name: "Enterprise",
    monthly: null,
    features: ["Everything in Business", "Custom AI marketing agents", "White-label agency portal"],
  },
];

const usageMeters = [
  { label: "AI Generation Credits", used: 420, total: 1000 },
  { label: "Social Accounts Connected", used: 3, total: 5 },
  { label: "Team Members", used: 4, total: 10 },
];

type Invoice = { id: string; date: string; amount: string; status: "Paid" };

const invoices: Invoice[] = [
  { id: "INV-2026-011", date: "1 Nov 2026", amount: "₹2,499", status: "Paid" },
  { id: "INV-2026-010", date: "1 Oct 2026", amount: "₹2,499", status: "Paid" },
  { id: "INV-2026-009", date: "1 Sep 2026", amount: "₹2,499", status: "Paid" },
  { id: "INV-2026-008", date: "1 Aug 2026", amount: "₹2,499", status: "Paid" },
  { id: "INV-2026-007", date: "1 Jul 2026", amount: "₹2,499", status: "Paid" },
];

function Progress({ pct }: { pct: number }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
      <div className="h-full rounded-full bg-brand-600" style={{ width: `${Math.min(pct, 100)}%` }} />
    </div>
  );
}

export default function BillingPage() {
  const { toast, show } = useToast();

  const [currentPlan, setCurrentPlan] = useState<Plan>(plans[1]);
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [cancelled, setCancelled] = useState(false);

  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [cardError, setCardError] = useState("");

  function selectPlan(plan: Plan) {
    setCurrentPlan(plan);
    setUpgradeOpen(false);
    setCancelled(false);
    show(`Plan updated to ${plan.name}`);
  }

  function confirmCancel() {
    setCancelled(true);
    setCancelOpen(false);
    show("Subscription cancellation scheduled");
  }

  function saveCard() {
    if (!cardName || !cardNumber || !cardExpiry || !cardCvv) {
      setCardError("All fields are required");
      return;
    }
    setPaymentOpen(false);
    setCardName("");
    setCardNumber("");
    setCardExpiry("");
    setCardCvv("");
    setCardError("");
    show("Payment method updated");
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Billing & Subscription"
        description="Manage your plan, usage and payment details."
      />

      {/* Current plan */}
      <FadeIn>
        <Card className="p-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-semibold text-slate-900">{currentPlan.name} Plan</h3>
                <Badge tone="brand">Current</Badge>
              </div>
              <p className="mt-1 text-sm text-slate-500">
                {currentPlan.monthly ? `₹${currentPlan.monthly.toLocaleString("en-IN")}/month` : "Custom pricing"} · Renews on 1 Jan 2027
              </p>
              {cancelled && (
                <p className="mt-1.5 text-xs font-medium text-amber-600">Cancels on 1 Jan 2027</p>
              )}
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setCancelOpen(true)}>Cancel Subscription</Button>
              <Button onClick={() => setUpgradeOpen(true)}>Upgrade Plan</Button>
            </div>
          </div>
        </Card>
      </FadeIn>

      {/* Usage meters */}
      <div className="grid gap-4 sm:grid-cols-3">
        {usageMeters.map((u) => (
          <FadeIn key={u.label}>
            <Card className="h-full p-5">
              <div className="text-sm font-medium text-slate-700">{u.label}</div>
              <div className="mt-3">
                <Progress pct={(u.used / u.total) * 100} />
              </div>
              <div className="mt-2 text-xs text-slate-500">{u.used} / {u.total} used</div>
            </Card>
          </FadeIn>
        ))}
      </div>

      {/* Payment method */}
      <FadeIn>
        <Card className="p-5">
          <h3 className="text-sm font-semibold text-slate-900">Payment Method</h3>
          <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-14 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
                <CreditCard size={18} />
              </span>
              <div>
                <div className="text-sm font-medium text-slate-900">•••• •••• •••• 4242</div>
                <div className="text-xs text-slate-500">Visa · Expires 08/29</div>
              </div>
            </div>
            <Button variant="outline" onClick={() => setPaymentOpen(true)}>Update Payment Method</Button>
          </div>
        </Card>
      </FadeIn>

      {/* Billing history */}
      <FadeIn>
        <Card className="p-5">
          <h3 className="text-sm font-semibold text-slate-900">Billing History</h3>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-400">
                  <th className="pb-2 font-medium">Invoice #</th>
                  <th className="pb-2 font-medium">Date</th>
                  <th className="pb-2 font-medium">Amount</th>
                  <th className="pb-2 font-medium">Status</th>
                  <th className="pb-2 font-medium text-right">Download</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {invoices.map((inv) => (
                  <tr key={inv.id}>
                    <td className="py-2.5 font-medium text-slate-900">{inv.id}</td>
                    <td className="py-2.5 text-slate-600">{inv.date}</td>
                    <td className="py-2.5 text-slate-600">{inv.amount}</td>
                    <td className="py-2.5"><Badge tone="success">{inv.status}</Badge></td>
                    <td className="py-2.5 text-right">
                      <button
                        onClick={() => show("Demo: invoice download simulated")}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                        aria-label={`Download ${inv.id}`}
                      >
                        <Download size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </FadeIn>

      {/* Upgrade modal */}
      <Modal open={upgradeOpen} onClose={() => setUpgradeOpen(false)} title="Upgrade Plan" wide>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => (
            <div key={plan.name} className="flex flex-col rounded-lg border border-slate-200 p-4">
              <div className="text-sm font-semibold text-slate-900">{plan.name}</div>
              <div className="mt-1 text-xl font-bold text-slate-900">
                {plan.monthly ? `₹${plan.monthly.toLocaleString("en-IN")}` : "Custom"}
                {plan.monthly && <span className="text-xs font-normal text-slate-500">/month</span>}
              </div>
              <ul className="mt-3 flex-1 space-y-1.5 text-xs text-slate-600">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-1.5">
                    <CheckCircle2 size={13} className="mt-0.5 shrink-0 text-brand-600" /> {f}
                  </li>
                ))}
              </ul>
              <Button
                className="mt-4 w-full"
                variant={plan.name === currentPlan.name ? "outline" : "primary"}
                disabled={plan.name === currentPlan.name}
                onClick={() => selectPlan(plan)}
              >
                {plan.name === currentPlan.name ? "Current Plan" : "Select"}
              </Button>
            </div>
          ))}
        </div>
      </Modal>

      {/* Cancel confirm */}
      <Modal open={cancelOpen} onClose={() => setCancelOpen(false)} title="Cancel Subscription">
        <p className="text-sm text-slate-600">
          Cancel your {currentPlan.name} plan? You&apos;ll lose access to premium features at the end of your billing period.
        </p>
        <div className="mt-4 flex justify-end gap-2">
          <Button variant="outline" onClick={() => setCancelOpen(false)}>Keep Plan</Button>
          <Button variant="danger" onClick={confirmCancel}>Cancel Subscription</Button>
        </div>
      </Modal>

      {/* Payment method modal */}
      <Modal open={paymentOpen} onClose={() => setPaymentOpen(false)} title="Update Payment Method">
        <div className="space-y-3">
          <div>
            <label className="text-xs font-medium text-slate-600">Cardholder Name</label>
            <input
              value={cardName}
              onChange={(e) => { setCardName(e.target.value); setCardError(""); }}
              placeholder="Name on card"
              className="mt-1 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm focus:border-brand-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-600">Card Number</label>
            <input
              value={cardNumber}
              onChange={(e) => { setCardNumber(e.target.value); setCardError(""); }}
              placeholder="•••• •••• •••• ••••"
              className="mt-1 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm focus:border-brand-400 focus:outline-none"
            />
          </div>
          <div className="flex gap-3">
            <div className="flex-1">
              <label className="text-xs font-medium text-slate-600">Expiry</label>
              <input
                value={cardExpiry}
                onChange={(e) => { setCardExpiry(e.target.value); setCardError(""); }}
                placeholder="MM/YY"
                className="mt-1 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm focus:border-brand-400 focus:outline-none"
              />
            </div>
            <div className="flex-1">
              <label className="text-xs font-medium text-slate-600">CVV</label>
              <input
                value={cardCvv}
                onChange={(e) => { setCardCvv(e.target.value); setCardError(""); }}
                placeholder="•••"
                className="mt-1 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm focus:border-brand-400 focus:outline-none"
              />
            </div>
          </div>
          {cardError && <p className="text-xs text-red-500">{cardError}</p>}
          <Button className="w-full" onClick={saveCard}>Save Card</Button>
        </div>
      </Modal>

      <ToastHost toast={toast} />
    </div>
  );
}
