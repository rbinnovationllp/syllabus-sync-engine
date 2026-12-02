import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { getMyBillingReceipts, createPortalSession } from "@/lib/payments.functions";
import { formatMoney } from "@/lib/ai-education-premium";
import { useSubscription } from "@/hooks/useSubscription";
import { getStripeEnvironment } from "@/lib/stripe";
export const Route = createFileRoute("/_authenticated/account/usage")({ component: Billing });
function Billing() {
  const get = useServerFn(getMyBillingReceipts),
    portal = useServerFn(createPortalSession);
  const receipts = useQuery({ queryKey: ["billing-receipts"], queryFn: () => get() });
  const { subscription, isActive } = useSubscription();
  const [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  return (
    <AppShell title="Billing">
      <section className="max-w-3xl space-y-6">
        <h1 className="text-3xl font-bold">Subscriptions and receipts</h1>
        <p>Manage AI class packages, renewals and teacher access in the AI Classes workspace.</p>
        <Button asChild>
          <Link to="/ai-education-premium">AI Classes subscriptions</Link>
        </Button>
        <div className="rounded-xl border p-5 space-y-3">
          <h2 className="text-xl font-semibold">Existing account billing</h2>
          <p>
            Existing payment records and subscriptions are preserved. For questions about an earlier
            plan, contact{" "}
            <a className="underline" href="mailto:admin@syllabus-synk.in">
              support
            </a>
            .
          </p>
          {isActive && subscription?.provider !== "razorpay" && (
            <Button
              disabled={busy}
              variant="outline"
              onClick={async () => {
                setBusy(true);
                setError("");
                try {
                  const result = await portal({
                    data: {
                      environment: getStripeEnvironment(),
                      returnUrl: window.location.origin + "/account/usage",
                    },
                  });
                  if (
                    "url" in result &&
                    typeof result.url === "string" &&
                    result.url
                  ) {
                    if (
                    "url" in result &&
                    typeof result.url === "string" &&
                    result.url
                  ) {
                    window.location.assign(result.url);
                  } else {
                    setError("Billing management is unavailable. Please contact support.");
                  }
                  } else {
                    setError("Billing management is unavailable. Please contact support.");
                  }
                } catch {
                  setError(
                    "Billing management is temporarily unavailable. Please contact support.",
                  );
                } finally {
                  setBusy(false);
                }
              }}
            >
              Manage existing subscription
            </Button>
          )}
          {error && <p role="alert">{error}</p>}
        </div>
        <h2 className="text-xl font-semibold">Payment receipts</h2>
        {receipts.isPending ? (
          <p>Loading receipts…</p>
        ) : receipts.isError ? (
          <p role="alert">Receipts are temporarily unavailable.</p>
        ) : !receipts.data?.length ? (
          <p>
            No receipts recorded here yet. AI class receipts are also available in your AI Classes
            workspace.
          </p>
        ) : (
          receipts.data.map((r) => (
            <article key={r.id} className="rounded-xl border p-5">
              <p className="break-all">
                {r.provider} · {r.provider_payment_id}
              </p>
              <p>{new Date(r.created_at).toLocaleDateString("en-IN")}</p>
              <p>Taxable value: {formatMoney(r.taxable_amount_minor / 100, r.currency)}</p>
              <p>GST: {formatMoney(r.gst_amount_minor / 100, r.currency)}</p>
              <p>Total paid: {formatMoney(r.total_amount_minor / 100, r.currency)}</p>
            </article>
          ))
        )}
        {!!receipts.data?.length && (
          <Button variant="outline" onClick={() => window.print()}>
            Print receipts
          </Button>
        )}
      </section>
    </AppShell>
  );
}
