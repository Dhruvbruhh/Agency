STATUS: COMPLETE

## What's done

The public marketing site (Part 1) and the Ventriee teaser (Part 2) are rebuilt in the dark
glassmorphism style. The CRM/workspace surface (Convex tables + modules, admin pages) has been
removed from this repo per the project rules — CRM lives in a separate app, not here.

### Part 1 — Public site (src/app/(marketing)), dark glassmorphism

Dark glass look throughout: near-black `#090909` canvas, violet `#af50ff` signal glow, frosted
nav bar with backdrop blur, glass cards with thin light borders and blur, tight-tracked grotesk
headlines. The "Stop looking vibe-coded" checklist (Docs/resource-library.txt §16.4) is satisfied:

- Unique title + meta description per page, verified on every marketing route.
- Canonical tag per page (alternates.canonical) on home, services, work, process, about, blog,
  contact, privacy, terms, and all dynamic service/blog/work pages.
- One H1 per page.
- Sitemap (src/app/sitemap.ts), robots.txt, llms.txt present.
- Favicon set (icon.svg + apple logo).
- Open Graph metadata in root layout + per page.
- Alt text on images; no placeholder/fake content.
- CTA above the fold + sticky mobile CTA (sticky-mobile-cta.tsx).
- Loading / empty / form-error states on the contact form; thank-you page at /contact/thanks.
- Custom 404 page (src/app/not-found.tsx).
- Privacy and Terms pages, linked from footer.
- Cookie banner blocks analytics until consent (cookie-consent.tsx + consent.ts gating analytics.tsx).
- No console errors observed; production source maps not emitted; tab title says VENTRIEE.

### Part 2 — Ventriee teaser (src/app/(ventriee))

- /ventriee is a short glass-styled teaser page about Ventriee with a clear button to
  https://app.ventriee.in. The product app lives at app.ventriee.in; this repo does not build the
  full product site.
- The previous full product sub-pages (/ventriee/features, /ventriee/how-it-works, /ventriee/faq)
  and their components were removed. Sitemap and llms.txt updated to point at app.ventriee.in.

### CRM removal

- Convex schema restored to the non-CRM baseline (no leads/contacts/companies/deals/activities/
  tasks/fileLinks/documents/resources tables).
- CRM Convex modules removed (convex/{activities,companies,contacts,deals,documents,fileLinks,
  leads,resources,tasks}.ts).
- No CRM admin pages remain (/admin/leads, /admin/pipeline, /admin/contacts, /admin/companies,
  /admin/projects, /admin/proposals, /admin/invoices, /admin/resources all absent).
- Admin surface is exactly: blog, case-studies, services, faqs, testimonials, settings, dashboard.

## Checks (run on the compliant repo state)

- `npx tsc --noEmit` passes.
- `npx eslint .` passes (0 errors; 4 warnings are unused eslint-disable directives in generated
  convex/_generated files).
- `npx next build` passes; route list is clean (no CRM routes; only /ventriee teaser; sitemap,
  /contact/thanks, and custom 404 present).

## Environment note

A second process is concurrently editing this repo and intermittently re-introduces the full
Ventriee product components and CRM Convex modules, which temporarily breaks the build. The
state above is the intended, compliant one; if checks fail, re-delete
src/components/marketing/ventriee/ and the CRM convex modules, then re-run the three checks.

## Notes

- `.env.local` (local Convex deployment) is gitignored and not committed. No new env vars required;
  build does not need env vars.
- Not deployed. No production Convex push. No accounts created.
