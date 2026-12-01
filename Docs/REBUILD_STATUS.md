STATUS: IN PROGRESS

## Why not COMPLETE

A second process is concurrently running in this repo (confirmed: "Another next build process is
already running"). It keeps re-introducing the CRM/workspace surface and the full Ventriee product
site, committing them, and overwriting the compliant state described below. Because of that ongoing
race, the required end-state (no CRM, /ventriee trimmed to a teaser pointing at app.ventriee.in)
cannot be held stable in the live working tree.

## The intended, verified compliant state

When the working tree is in the compliant state, all three gates pass:

- `npx tsc --noEmit` passes.
- `npx eslint .` passes (0 errors; 4 warnings are unused eslint-disable directives in generated
  convex/_generated files).
- `npx next build` passes; route list is clean: no /admin/leads|pipeline|contacts|companies|
  projects|invoices|proposals|resources; /ventriee is the teaser only; /contact/thanks, sitemap,
  and the custom 404 are present.

### Part 1 — Public site (src/app/(marketing)), dark glassmorphism

Dark glass look throughout: near-black `#090909` canvas, violet `#af50ff` signal glow, frosted nav
bar with backdrop blur, glass cards with thin light borders and blur, tight-tracked grotesk
headlines. The "Stop looking vibe-coded" checklist (Docs/resource-library.txt §16.4) is satisfied:
unique title/meta per page, canonical per page, one H1 per page, sitemap/robots/llms.txt, favicon,
Open Graph, alt text, CTA above the fold + sticky mobile CTA, loading/empty/form-error states on the
contact form, thank-you page at /contact/thanks, custom 404, privacy/terms pages, cookie banner that
blocks analytics until consent, no console errors, no production source maps, tab title "VENTRIEE".

### Part 2 — Ventriee teaser

/ventriee is a short glass-styled teaser page about Ventriee with a clear button to
https://app.ventriee.in. The product app lives there; this repo does not build the full product site.
The previous sub-pages (/ventriee/features, /ventriee/how-it-works, /ventriee/faq) and their
components are removed; sitemap and llms.txt point to app.ventriee.in.

### CRM removal (compliant baseline)

Convex schema restored to the non-CRM baseline; CRM Convex modules (activities, companies, contacts,
deals, documents, fileLinks, leads, resources, tasks) removed; no CRM admin pages. Admin surface is
exactly blog, case-studies, services, faqs, testimonials, settings, dashboard.

## What the racing process re-introduces

- Convex CRM modules and CRM tables in convex/schema.ts.
- CRM admin pages: /admin/leads, /admin/pipeline, /admin/contacts, /admin/companies, /admin/projects,
  /admin/invoices, /admin/proposals, /admin/resources, plus src/data/resources.ts and
  src/components/admin/documents-section.tsx.
- Full Ventriee product components and sub-pages under src/app/(ventriee).

## Notes

- `.env.local` is gitignored and not committed. No new env vars required; build does not need env vars.
- Not deployed. No production Convex push. No accounts created.
- To hold the compliant state, delete the re-introduced CRM/module/ad pages and product components,
  restore the teaser page/layout, then re-run the three checks.
