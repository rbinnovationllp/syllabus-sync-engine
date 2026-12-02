# Syllabus Synk AI Classes — Razorpay Integration Rectification

**Status:** Local implementation and isolated QA validation in progress. Not approved for production deployment.

## Authoritative purchase workflow

The AI Classes purchase workflow is intentionally separate from the legacy generic `priceId` / `src/lib/plans.ts` Razorpay subscription flow:

1. The AI Classes catalogue row is the price and entitlement authority.
2. An authorised school administrator creates a server-side quote with `premium_create_quote`.
3. The server creates a Razorpay **Order** for the immutable, GST-inclusive quote total.
4. The browser receives only Razorpay's public key, order ID, amount and currency.
5. The server verifies the checkout signature, then independently retrieves the Razorpay Order and captured Payment and compares them with the stored quote.
6. `premium_settle_payment` creates the paid subscription, 12-month or monthly term, receipt snapshot and grade entitlements. A duplicate payment is idempotent.

This order-based approach is required for the Complete School special package: it is a one-time ₹85,000 annual payment with no automatic renewal. A Razorpay recurring Plan must **not** be used for this package.

Monthly and ordinary annual AI Classes purchases are also currently prepaid terms. Renewal is initiated deliberately by the school through a new quote; no automatic recurring debit is created. This prevents a generic Razorpay Plan from becoming a second, conflicting price authority.

### Renewal and expiry behaviour — verified from code

- A monthly payment grants one calendar-month term; the school must start and pay for a new quote to renew.
- An annual group payment grants one calendar-year term; renewal is also a new, manual quote and payment.
- No AI Classes payment path creates a Razorpay Subscription, and no automatic recurring debit is implemented.
- `premium_has_class` and the application entitlement reader both fail closed once `renews_at` or the corresponding entitlement `ends_at` has passed. Access is therefore automatically unavailable when a term expires without renewal.
- The subscription screen displays the paid coverage end date and labels expired access. No scheduled email, in-app renewal reminder, or automatic renewal job was found. This is a product gap, not a payment-security gap.
- The Complete School special offer remains exactly one prepaid annual Order and has no automatic renewal.

## Approved catalogue

| Catalogue code | Coverage | Monthly INR | Annual INR | Minor-unit amount | Entitlements |
|---|---|---:|---:|---:|---|
| `classes_3_5` | 3–5 | ₹2,500 | ₹25,000 | 250000 / 2500000 | 3, 4, 5 |
| `classes_6_8` | 6–8 | ₹3,000 | ₹30,000 | 300000 / 3000000 | 6, 7, 8 |
| `classes_9_10` | 9–10 | ₹3,000 | ₹30,000 | 300000 / 3000000 | 9, 10 |
| `classes_11_12` | 11–12 | ₹3,000 | ₹30,000 | 300000 / 3000000 | 11, 12 |
| `classes_3_8` | 3–8 | ₹5,500 | ₹55,000 | 550000 / 5500000 | 3–8 |
| `classes_3_10` | 3–10 | ₹8,500 | ₹85,000 | 850000 / 8500000 | 3–10 |
| `classes_3_12` | 3–12 | ₹11,500 | ₹1,15,000 | 1150000 / 11500000 | 3–12 |
| `classes_3_12_school` | 3–12 (special) | Not offered | ₹85,000 | — / 8500000 | 3–12 |

All displayed INR prices are GST-inclusive at 18%. The server recomputes tax/base values from the catalogue snapshot; client prices are never trusted. New combined rows are introduced by `20261129000100_ai_classes_combined_package_catalog.sql`.

The migration was applied once to the isolated `Syllabus-Synk-QA` database after its project-reference guard verified `fkkbsehmjemlgjiayxny`. A second run applied zero files and verified 83 approved migrations. Production was not contacted.

## Razorpay configuration

No `RAZORPAY_PLAN_MAP_JSON` is required by the active AI Classes purchase route. Do not add plan IDs to that generic mapping: it is for the retired generic `priceId` flow and would not activate AI Classes entitlements.

Required server-only variables for AI Classes Order checkout:

```ini
RAZORPAY_KEY_ID=rzp_test_or_live_public_key
RAZORPAY_KEY_SECRET=server_only_secret
RAZORPAY_WEBHOOK_SECRET=server_only_webhook_secret
RAZORPAY_ENV=test
```

QA configuration inspection on 2026-11-29 found the four Razorpay variables and a QA callback/base-URL variable absent. `QA_PAYMENT_MODE` remains configured, so mocked-payment QA can continue; genuine Razorpay Test Mode validation cannot begin until the four server-only values and a secure public QA callback URL are configured. No values were read or printed.

### 2026-11-29 Test Mode credential validation

The owner-authorised latest Razorpay credential download was validated locally without printing it. Its Key ID has the `rzp_test_` prefix. `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, and `RAZORPAY_ENV=test` were then written only to Git-ignored `.env.qa`; no production environment file was opened or changed. The QA project guard passed and a bounded read-only Razorpay Test Mode `GET /v1/plans?count=1` request returned HTTP 200.

The remaining requirements for a genuine Test Mode payment are:

- `RAZORPAY_WEBHOOK_SECRET` in `.env.qa` (server-only), created when the Test Mode dashboard webhook is added;
- a temporary public HTTPS URL terminating at the local QA server;
- Razorpay Test Mode webhook URL: `https://<temporary-qa-host>/api/public/razorpay/webhook`;
- webhook events: `payment.captured`, `order.paid`, `payment.failed`, `payment.refunded`, `refund.created`, and `refund.processed`.

`cloudflared` is not installed locally. A free, temporary Cloudflare Tunnel is the recommended callback mechanism because it exposes no inbound port and can be stopped immediately after the test. Do not use a production domain, VPS, or Live Mode webhook for this validation.

### Temporary callback readiness

`cloudflared` was subsequently installed from the owner-supplied download and verified as a current Windows executable. A temporary Quick Tunnel to the isolated QA server on local port 3100 was created and its HTTPS root returned HTTP 200. The URL is deliberately not stored in this repository because it is ephemeral and anyone with it can reach the temporary test server. The tunnel will be stopped after Test Mode validation.

After the server was restarted so it inherited the newly configured QA webhook secret, the same harmless HMAC-signed `payment.failed` probe was accepted by both the local callback and the public Quick Tunnel callback (HTTP 200). The probe used an unknown synthetic payment ID with no order ID, and did not create an order, payment, receipt, subscription or entitlement. This validates the endpoint path, signature verification and tunnel forwarding; a Razorpay-originated webhook remains pending an actual Test Mode Checkout payment.

### Demonstration payment hold

For the owner-authorised urgent school demonstration only, `DEMO_DISABLE_ONLINE_PAYMENTS=true` is configured solely in Git-ignored `.env.qa`. The AI Classes quote handler rejects checkout before a Razorpay Order can be created, and the rebuilt UI disables the payment button with this text:

> Online subscription payments will be available shortly. Please contact our team for school onboarding and subscription assistance.

This does not modify production payments, existing subscriptions, Razorpay Plans, production variables or the approved catalogue. Remove the QA-only switch only after the deferred Test Mode payment validation is resumed.

The pre-created `RAZORPAY_SS_AI_V2_*_PLAN_ID` values must remain server-only and are **not used** until a separate approved recurring-debit implementation is designed, migrated, and tested. There is deliberately no competing JSON mapping.

## Required owner dashboard actions (Test Mode first)

1. Configure the webhook URL `/api/public/razorpay/webhook` in Razorpay Test Mode for `payment.captured`, `order.paid`, and `payment.refunded`.
2. Store the Test Mode key ID, key secret and webhook secret only in the isolated QA server environment.
3. Make one test payment per supported AI Classes catalogue offer. Confirm the quote, captured payment, receipt, entitlement grades and expiry date.
4. Test a failed payment and a duplicate webhook. Neither may grant entitlement twice.
5. Before any live activation, obtain separate owner approval for the live credentials and webhook. No existing Razorpay Plan needs to be changed for the current Order-based checkout.

### 2026-12-01 captured Test Mode evidence and receipt boundary

**Genuine provider evidence (isolated QA):** a Classes 3–5 monthly Razorpay Test Mode Order for ₹2,500 is paid/captured. Read-only provider and QA inspection confirm its INR amount, matching local order/payment linkage, correct ₹2,118.64 + ₹381.36 GST snapshot, active Classes 3–5 entitlement, and 1 December 2026–1 January 2027 term. The separate earlier attempted Order has ₹0 paid and no entitlement. No live transaction occurred.

**Browser evidence (owner-operated QA):** the payment receipt correctly displayed the provider reference, tax breakdown, term dates, Test Mode disclaimer and separate unpaid-attempt section. The receipt is an acknowledgement only. A branded downloadable PDF acknowledgement has been added; it is explicitly non-commercial in QA and omits GSTIN, registered address, SAC code and invoice number. See `docs/SYLLABUS_SYNK_COMMERCIAL_RECEIPT_GST_INVOICE_READINESS.md` for the RBIL/CA approval gate.

**Still pending:** an independently observed Razorpay Dashboard webhook-delivery log for the captured payment; Print/Close/PDF click-through in the browser; additional owner-authorised hosted Test Mode transactions for renewal, annual, cancellation, refund and special-bundle lifecycle evidence. The 23 automated lifecycle groups are simulated regression evidence, not additional provider transactions.

### Public QA PDF acknowledgement acceptance — 1 December 2026

**PASS (owner-operated authenticated browser):** the captured Classes 3–5 monthly Test Mode payment's standalone **Download PDF** was downloaded and independently inspected. It is a single-page A4 pdf-lib acknowledgement with correct Syllabus Synk/RBIL branding, authorised school/subscription, payment reference and captured status, ₹2,118.64 base, ₹381.36 GST, `INR 2,500.00` total, and 01 December 2026–01 January 2027 coverage. The QA Test Mode/non-commercial disclaimer is prominent. No webpage content, invented commercial-tax field, text overlap or layout issue appears. This closes the PDF download verification only; Print/Close and provider Dashboard delivery-log checks remain separate.

### 2026-12-02 — Payment regression refresh

**PASS (simulated local regression):** all 23 pricing/lifecycle groups continue to pass after the receipt correction. This includes exact ₹2,500 Classes 3–5 GST math, immutable quote enforcement, captured-only entitlement, failed/abandoned-payment no-access, signed event validation, duplicate settlement idempotency, expiry, cancellation, combined packages and the annual-only ₹85,000 Complete School package. This does not replace the outstanding Razorpay Test Mode Dashboard delivery-log evidence for the already captured provider payment, and it does not start any additional payment.

### 2026-12-02 — Historical webhook evidence limitation

**PASS (configuration):** owner inspection confirms the QA callback endpoint is enabled with its secret and the relevant Test Mode event types.

**NOT VERIFIED (genuine delivery):** Dashboard delivery logs are unavailable because the captured payment is outside Razorpay's reported three-hour history window. Read-only QA inspection verifies only a captured payment state at `2026-12-01T14:46:37.963361Z`; the schema has no webhook audit record/signature result/HTTP status field and local logs contain no payment reference. Browser callback and provider API reconciliation remain distinct from a provider-originated webhook. Duplicate protection remains supported by the already passing disposable-local signed-event/idempotency suite; a live replay was not attempted because it is prohibited.

### 2026-12-02 — Security-candidate payment regression

**PASS (isolated candidate; no new payment):** after the dependency remediation, the candidate passed the same 23-group payment/pricing regression, real-JWT entitlement checks (Classes 3–5 allowed; Classes 6–12 denied), and QA RLS/session tests. No additional Razorpay checkout, provider event replay, refund, credential change, or production action was performed. The captured ₹2,500 Test Mode payment and its active entitlement remain unchanged.

### 2026-12-02 — Durable audit regression

**PASS (controlled QA fixture, not a provider delivery):** the candidate now records signature and processing outcomes without retaining raw webhook content. A HMAC-valid no-op fixture recorded `processed` with HTTP 200; the identical body was deduplicated; and an invalid-signature fixture recorded `invalid_signature` with HTTP 400. The active captured payment count remained one. This improves future evidence collection but does not retroactively establish a Razorpay-originated delivery for the preserved payment.

### Receipt-print correction — 1 December 2026

The former browser print action was intentionally replaced because it printed the whole AI Classes page. Print now uses a receipt-only A4 document; Download PDF produces a separate one-page A4 acknowledgement. The generated document was structurally validated against the captured QA fixture. It contains `INR 2,500.00` rather than a rupee glyph because the portable standard PDF font cannot safely encode that glyph; the amount and GST breakdown are unchanged. Neither output is a commercial GST tax invoice.

## Verification scope

- Package overlap checks reject a new paid package that overlaps an active paid grade term.
- The Complete School special package rejects monthly requests server-side and grants all ten grades only after captured-payment validation.
- Webhooks are signature-checked before any Premium event handling; provider diagnostics remain server-side.
- Historical subscriptions and receipts are preserved because catalogue changes apply only to future quotes.

## Open decision

If automatic recurring debits are later required for the seven ordinary group/combined offers, approve a separate design. It will require a forward migration to store Razorpay subscription IDs and lifecycle states, signature verification for subscription checkout, and renewal/refund logic. It must not use a recurring plan for `classes_3_12_school`.
