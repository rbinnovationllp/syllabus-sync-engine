import { createFileRoute } from "@tanstack/react-router";
import {
  updateRazorpayRefundFromEvent,
  updateRazorpayPaymentFromEvent,
  upsertRazorpaySubscriptionFromEvent,
  verifyRazorpaySignature,
} from "@/lib/razorpay.webhook.server";

export const Route = createFileRoute("/api/public/razorpay/webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        // Demo instances never accept provider events. This protects the demo even if a
        // payment-provider URL is accidentally configured outside this repository.
        if (process.env.DEMO_DISABLE_ONLINE_PAYMENTS === "true") {
          return new Response("Not found", { status: 404 });
        }
        const body = await request.text();
        const signature = request.headers.get("x-razorpay-signature");
        if (!verifyRazorpaySignature(body, signature)) {
          return new Response("Invalid signature", { status: 400 });
        }
        const event = JSON.parse(body);
        const { handlePremiumPaymentEvent } =
          await import("@/lib/ai-education-premium-payment.server");
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        if (await handlePremiumPaymentEvent(event, supabaseAdmin))
          return Response.json({ received: true });
        switch (event.event) {
          case "subscription.activated":
          case "subscription.authenticated":
          case "subscription.charged":
          case "subscription.completed":
          case "subscription.cancelled":
          case "subscription.paused":
          case "subscription.pending":
          case "subscription.halted":
          case "subscription.resumed":
            await upsertRazorpaySubscriptionFromEvent(event);
            break;
          case "payment.captured":
          case "payment.failed":
            await updateRazorpayPaymentFromEvent(event);
            break;
          case "payment.refunded":
          case "refund.created":
          case "refund.processed":
            await updateRazorpayRefundFromEvent(event);
            break;
          default:
            break;
        }
        return Response.json({ received: true });
      },
    },
  },
});
