import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

export type PaymentReceipt = {
  payment: { provider_payment_id: string; paid_at: string; amount_minor: number; currency: string; status: string };
  subscription: { base_amount_minor: number; tax_amount_minor: number; starts_at: string; renews_at: string; billing_interval: string; status: string; metadata?: { package_label?: string } | null };
  schoolName: string;
  testMode?: boolean;
};

// Standard PDF fonts cannot reliably encode the rupee glyph. Use an explicit
// ISO currency label in the portable acknowledgement instead of risking a
// malformed PDF; the browser receipt continues to show the normal ₹ display.
const money = (minor: number, currency: string) =>
  `${currency.toUpperCase()} ${new Intl.NumberFormat("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(minor / 100)}`;
const date = (value: string) => new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "long", year: "numeric" }).format(new Date(value));
const packageName = (receipt: PaymentReceipt) => receipt.subscription.metadata?.package_label || "AI Classes subscription";
const escapeHtml = (value: string) => value.replace(/[&<>'\"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[c] ?? c);
const rows = (receipt: PaymentReceipt) => [
  ["School", receipt.schoolName], ["Package", packageName(receipt)], ["Billing cycle", receipt.subscription.billing_interval], ["Payment status", receipt.payment.status],
  ["Payment reference", receipt.payment.provider_payment_id], ["Payment date", date(receipt.payment.paid_at)],
  ["Subscription before GST", money(receipt.subscription.base_amount_minor, receipt.payment.currency)], ["GST", money(receipt.subscription.tax_amount_minor, receipt.payment.currency)],
  ["Total paid", money(receipt.payment.amount_minor, receipt.payment.currency)], ["Coverage", `${date(receipt.subscription.starts_at)} to ${date(receipt.subscription.renews_at)}`],
] as const;

/** Generates one A4 payment acknowledgement; it never claims to be a commercial GST invoice. */
export async function createPaymentReceiptPdf(receipt: PaymentReceipt) {
  const pdf = await PDFDocument.create(); const page = pdf.addPage([595.28, 841.89]);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold); const regular = await pdf.embedFont(StandardFonts.Helvetica);
  const ink = rgb(0.05, 0.09, 0.18); const teal = rgb(0.05, 0.46, 0.43);
  page.drawRectangle({ x: 0, y: 776, width: 595.28, height: 65, color: teal });
  page.drawText("Syllabus Synk", { x: 54, y: 806, size: 23, font: bold, color: rgb(1, 1, 1) });
  page.drawText("RASHI BHARTIYA INNOVATION LLP", { x: 54, y: 788, size: 10, font: regular, color: rgb(1, 1, 1) });
  page.drawText("syllabus-synk.in", { x: 410, y: 788, size: 10, font: regular, color: rgb(1, 1, 1) });
  page.drawText(receipt.testMode ? "QA TEST MODE PAYMENT ACKNOWLEDGEMENT" : "PAYMENT ACKNOWLEDGEMENT", { x: 54, y: 742, size: 15, font: bold, color: teal });
  let y = 708;
  for (const [label, value] of rows(receipt)) { page.drawText(`${label}:`, { x: 54, y, size: 10, font: bold, color: ink }); page.drawText(value, { x: 198, y, size: 10, font: regular, color: ink, maxWidth: 335 }); y -= 28; }
  const notice = receipt.testMode ? "QA Test Mode only — no real money was debited. This is not a commercial receipt or GST tax invoice." : "Payment acknowledgement only — a GST tax invoice is issued only after verified RBIL tax details are configured.";
  page.drawText(notice, { x: 54, y: y - 12, size: 9, font: regular, color: rgb(0.25, 0.3, 0.35), maxWidth: 487, lineHeight: 13 });
  page.drawText("GSTIN, registered address, SAC code and commercial invoice number are intentionally omitted pending RBIL/CA approval.", { x: 54, y: y - 48, size: 9, font: regular, color: rgb(0.25, 0.3, 0.35), maxWidth: 487 });
  return pdf.save();
}

export async function downloadPaymentReceiptPdf(receipt: PaymentReceipt) {
  const blob = new Blob([new Uint8Array(await createPaymentReceiptPdf(receipt))], { type: "application/pdf" }); const url = URL.createObjectURL(blob); const anchor = document.createElement("a");
  anchor.href = url; anchor.download = `syllabus-synk-payment-receipt-${receipt.payment.provider_payment_id}.pdf`; document.body.appendChild(anchor); anchor.click(); anchor.remove(); URL.revokeObjectURL(url);
}

/** Opens a separate A4 document so application navigation and widgets are never printed. */
export function printPaymentReceipt(receipt: PaymentReceipt) {
  const win = window.open("", "_blank", "noopener,noreferrer"); if (!win) throw new Error("Popup blocked. Allow popups to print this receipt.");
  const table = rows(receipt).map(([label, value]) => `<tr><th>${escapeHtml(label)}</th><td>${escapeHtml(value)}</td></tr>`).join("");
  const notice = receipt.testMode ? "QA Test Mode only — no real money was debited. This is not a commercial receipt or GST tax invoice." : "Payment acknowledgement only — a GST tax invoice is issued only after verified RBIL tax details are configured.";
  win.document.write(`<!doctype html><html><head><title>Syllabus Synk payment receipt</title><style>@page{size:A4;margin:16mm}body{font-family:Arial,sans-serif;color:#0c172c;margin:0}.brand{background:#0d756e;color:#fff;padding:18px 22px}.brand h1{font-size:22px;margin:0 0 5px}.brand p{font-size:10px;margin:0}.content{padding:24px 22px}h2{color:#0d756e;font-size:16px;margin:0 0 20px}table{border-collapse:collapse;width:100%;font-size:11px}th,td{border-bottom:1px solid #d5dce1;text-align:left;padding:10px 6px;vertical-align:top}th{width:30%}.notice{font-size:9px;color:#4b5563;margin-top:25px;line-height:1.45}@media print{button{display:none}}</style></head><body><section class="brand"><h1>Syllabus Synk</h1><p>RASHI BHARTIYA INNOVATION LLP · syllabus-synk.in</p></section><main class="content"><h2>${receipt.testMode ? "QA TEST MODE PAYMENT ACKNOWLEDGEMENT" : "PAYMENT ACKNOWLEDGEMENT"}</h2><table>${table}</table><p class="notice">${escapeHtml(notice)}<br><br>GSTIN, registered address, SAC code and commercial invoice number are intentionally omitted pending RBIL/CA approval.</p></main><script>window.onload=()=>window.print();</script></body></html>`);
  win.document.close();
}
