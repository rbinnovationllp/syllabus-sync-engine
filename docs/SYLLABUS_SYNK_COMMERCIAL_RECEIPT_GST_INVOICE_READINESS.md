# Syllabus Synk commercial receipt and GST-invoice readiness

Status: **not approved for commercial invoicing**. This document separates payment acknowledgement from a statutory tax invoice.

## Implemented payment acknowledgement

- A branded Syllabus Synk / Rashi Bhartiya Innovation LLP payment-receipt PDF can be generated from a verified payment receipt.
- QA Test Mode documents state that no real money was debited and that they are not commercial receipts or GST tax invoices.
- The PDF includes the package, provider payment reference, payment date, pre-GST amount, GST amount, total paid, and coverage dates.
- It intentionally contains no GSTIN, registered address, SAC code, invoice sequence, place of supply, customer legal name, or input-tax-credit statement.

## Required before commercial GST invoices

RBIL and its CA must approve and supply, in writing:

1. Registered legal name and registered address exactly as they must appear.
2. GSTIN, state/UT code, and place-of-supply rules.
3. Applicable SAC/HSN classification and GST treatment for every AI Classes package.
4. Invoice numbering series, financial-year reset and credit-note/refund rules.
5. Buyer-information, tax-breakdown, reverse-charge and e-invoice/e-way-bill requirements, if applicable.
6. Retention, correction, cancellation, refund and credit-note workflow.

Only after those details are verified should a server-generated, immutable commercial tax invoice be introduced. It must not be produced from browser-held data or reused for Test Mode transactions.

## Delivery gate

The current PDF is a payment acknowledgement. It is not evidence that RBIL's commercial invoice design, GST treatment, or CA review has been completed.
