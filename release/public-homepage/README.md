# Static homepage release candidate

`index.html` is a self-contained public landing page candidate for `https://www.syllabus-synk.in/`.

## Included scope

- Classes 3–12 AI education positioning only.
- Draft curriculum/academic-review disclaimer.
- Approved GST-inclusive INR package presentation, including combined packages and the ₹85,000 annual-only Complete School package.
- Demonstration/enquiry mailto actions and existing `/auth` sign-in link.
- Responsive CSS and SEO/Open Graph metadata.

## Explicit exclusions

- No JavaScript, Supabase request, database read/write, payment initiation, Razorpay key, checkout, customer data, QA account, test payment or e-book purchase link.
- No claim of CBSE approval, formal academic approval, certification or commercial invoice availability.
- No change to the existing application routes, database schema, PM2 process or Nginx configuration.

## Proposed future deployment shape — not authorised or executed

Serve this file only for the exact root path (`location = /`) through a reviewed Nginx static-file location, while retaining the current application upstream for `/auth`, authenticated routes, APIs and assets. This avoids serving any database-dependent application change as part of the homepage release.

Before a future approved release: back up the existing Nginx file and homepage response, verify this page over local HTTP, test desktop/mobile and links, then change only the exact-root location. Rollback is removal of that exact-root location and Nginx configuration restore; it does not affect PM2, the database or payment services.
