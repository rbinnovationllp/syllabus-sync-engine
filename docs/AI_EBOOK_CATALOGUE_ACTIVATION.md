# AI e-book catalogue activation

The homepage catalogue is intentionally presentational until RBIL confirms publishing information for each individual Class 3–12 book.

## Current public configuration

- Ten class entries, Classes 3 through 12, are stored in `src/lib/ai-ebook-catalogue.ts`.
- All ten use neutral labels because the repository does not contain approved publication titles, cover assets, marketplace listings or direct-sale URLs.
- Kindle and RBIL purchase controls are non-clickable until a confirmed URL is added to the matching catalogue entry.
- Existing AI Classes subscription checkout is not reused: it sells school AI Classes packages, not individual e-books.

## Information required before enabling a purchase option

For each class, RBIL must supply:

1. The approved publication title, description and licensed cover-image URL.
2. The confirmed Amazon Kindle URL for every intended marketplace.
3. The approved RBIL direct-purchase URL, price, tax treatment, fulfilment method, refund terms and customer-support process.
4. Confirmation that the supplied e-book content passed the required curriculum, rights and publishing review.

Add only confirmed URLs and prices to the catalogue. Do not point an e-book control at the AI Classes subscription checkout unless a separate reviewed e-book product and fulfilment flow have been implemented.
