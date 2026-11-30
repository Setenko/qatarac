# Qatar A/C Repair Service — Implementation Plan

## Product scope and implementation

Build a complete, responsive public-facing website for Qatar A/C Repair Service using Next.js, React, TypeScript, and Tailwind CSS. Use the official verified business details from the supplied brief. The main journey is: select a service, then call or open WhatsApp, request a technician, and wait for the company to respond. Do not invent an office address, credentials, company history, testimonials, experience, response times, warranty, or prices.

Public routes: `/`, `/about`, `/contact`, `/faq`, `/book-service`, `/services/[slug]` for the nine specified services, and `/admin` for an interactive demo-only management area. The admin route is excluded from indexing and is protected only by an explicitly labeled demo gate. The public pages include real content in initial server-rendered HTML and route-specific metadata. Add `public/manus-routes.json`, `public/robots.txt`, and `public/sitemap.xml`; do not guess a canonical public origin. Add LocalBusiness and Service JSON-LD using only verified information.

The booking/contact form validates required fields, creates an inquiry reference, stores demo enquiries in browser localStorage, displays the unconfirmed-request disclaimer, and offers WhatsApp continuation. Admin views and edits those local demo records, notes, statuses, service visibility/descriptions, editable demo website copy/settings, and sample-only overview metrics. State clearly that localStorage is device/browser-local and neither a real booking system nor shared or secure production storage. Keep storage access client-side and structure data access to permit later Supabase replacement.

Use direct `tel:`, `mailto:`, and prefilled `https://wa.me/97455474323` links. Add the requested floating WhatsApp control, service-specific messages, and mobile sticky Call / WhatsApp / Book Service bar. Include useful internal links between services and common navigation/footer links.

## Project structure

- `app/`: Next.js App Router layouts, public routes, dynamic service pages, admin route, global CSS, route metadata and not-found handling.
- `components/`: shared header, announcement bar, footer, CTA/contact actions, service cards, forms, FAQ disclosures, admin shell and reusable UI.
- `data/`: verified business constants, nine service descriptions, FAQ content, and demo-only metrics.
- `lib/`: formatting, validation, inquiry model, localStorage adapter, WhatsApp URL builder, and schema helpers.
- `public/`: generated/optimized HVAC visual assets, route manifest, sitemap and robots file.
- `plan.md`, `TODO.md`: approved implementation/design plan and detailed outcome criteria.

## Design direction

Use a distinct **Gulf technical editorial** visual language: polished HVAC service-company confidence with subtle Qatar context, not generic stock-template styling.

- **Core principles:** high legibility at a glance; service clarity before decorative content; contact actions always close at hand; truthful, calm reassurance.
- **Color philosophy:** deep navy `#102A43` signals dependability; professional blue `#1479C9` and bright blue `#28A9E0` signal cool air and action; clean white/light grey surfaces keep technical detail readable; restrained orange `#F5A623` highlights urgent availability and key moments; charcoal `#202A35` anchors body text.
- **Layout paradigm:** editorial two-column hero with staggered service bands, generous content widths, asymmetric image crops, and compact high-contrast contact strips. Use a clear responsive card layout only where comparison/scanning benefits.
- **Signature elements:** a thin airflow-line motif; an availability/status pill; small engineering-style numbered section labels.
- **Interaction philosophy:** direct, low-friction transitions; buttons identify their action; form fields are grouped and mobile-friendly; admin operations have visible demo context and status feedback.
- **Animation:** restrained 160–240 ms fades/vertical reveals and button feedback; honor `prefers-reduced-motion`; no motion required to access content.
- **Typography:** use a clean sans-serif pairing with a sturdy display face and highly legible body face (system fallbacks included); strong, compact headline hierarchy; readable body text and visible form labels.
- **Brand essence:** Qatar-wide, always-available AC help for homes and businesses; practical, clear, responsive.
- **Brand voice:** calm, direct, service-oriented. Examples: “Professional AC repair & maintenance in Qatar — available 24/7.” “Tell us what your AC is doing; our team will follow up to arrange service.”
- **Wordmark/logo:** original typographic wordmark paired with a simple angular airflow/snowflake-in-duct mark; no invented corporate seal or certification.
- **Signature brand color:** bright airflow blue `#28A9E0`.

## Constraints and dependencies

The project is initialized with the managed server feature but no managed database. The requested first-client-demo local storage and no-paid-service constraint are honored. The demo admin authentication is not real security; persistent shared records, real accounts, email notifications and WhatsApp Business API need a later production integration. Use the managed development runtime and verify it by HTTP. Add a complete page route manifest before first server start. Keep dependency declarations and lockfile in the project; set package manager version and lifecycle permissions before installing. Preview is for review only; do not publish unless explicitly requested.
