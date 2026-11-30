# Qatar A/C Repair Service — website demo

A responsive Next.js, React and TypeScript website for AC repair and maintenance services across Qatar. Public pages cover the homepage, About, services directory, nine service detail pages, contact, FAQ and service request flow. The site includes click-to-call links, prefilled WhatsApp links, a sticky mobile contact bar and a demo-only admin dashboard.

## Run locally

Requirements: Node.js 20+ and pnpm 11.25.0.

```bash
corepack prepare pnpm@11.25.0 --activate
pnpm install
pnpm dev
```

Open `http://localhost:3000`. For a production compile, run `pnpm build`; run `pnpm start` to serve the compiled site. The production command honors the platform-provided `PORT` and defaults to 3000.

## Demo admin

Open `/admin`. Demo access code: `COOL24`.

The demo admin gate is not production authentication. Enquiries, request status and notes, service descriptions/visibility, FAQs and editable content/settings use browser `localStorage`. This data is local to the current browser and device, is not secure, is not visible to the business, and is not synchronized across users. Some admin image upload controls are UI-only and do not persist files. The demo metrics are sample values until an enquiry is submitted.

The service request form creates a reference and stores a local demo enquiry, then offers a WhatsApp handoff. A request is not a confirmed service appointment until the company responds. The contact form opens WhatsApp with a prepared message; it does not send email.

## Production deployment

The root `Dockerfile` installs dependencies from the pinned pnpm lockfile, builds the Next.js application, and starts the production server on the supplied `PORT` (default 3000). The website is deployed as a container, with `/` as the unauthenticated health endpoint. Configure `NEXT_PUBLIC_SITE_URL` to the actual public domain so the sitemap emits canonical absolute entries; update `public/robots.txt` with that sitemap URL after the domain is set.

## Before production use

Replace localStorage and demo authentication with a secure shared backend such as Supabase (including proper authentication, access policies, database schema and file storage). Configure email notifications or the WhatsApp Business API only when the business supplies the required credentials and approved message flows. Confirm additional factual business copy with the owner. Never use the demo dashboard for real customer data.
