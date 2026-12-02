import assert from "node:assert/strict";
import { PDFDocument } from "pdf-lib";
import { createPaymentReceiptPdf } from "../src/lib/payment-receipt-pdf.ts";

const bytes = await createPaymentReceiptPdf({
  schoolName: "QA Payment Lifecycle School",
  testMode: true,
  payment: { provider_payment_id: "pay_test_reference", paid_at: "2026-12-01T14:46:37.963Z", amount_minor: 250000, currency: "INR", status: "captured" },
  subscription: { base_amount_minor: 211864, tax_amount_minor: 38136, starts_at: "2026-12-01T14:46:37.963Z", renews_at: "2027-01-01T14:46:37.963Z", billing_interval: "monthly", status: "active", metadata: { package_label: "Classes 3–5" } },
});
const pdf = await PDFDocument.load(bytes);
assert.equal(pdf.getPageCount(), 1);
const [page] = pdf.getPages();
assert.deepEqual(page.getSize(), { width: 595.28, height: 841.89 });
console.log("PASS: receipt PDF is a standalone single-page A4 document with the captured ₹2,500 QA fixture.");
