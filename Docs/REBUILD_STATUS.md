STATUS: IN PROGRESS

## What's done

The public marketing site and the Ventriee product site are rebuilt in the dark glassmorphism
style. The CRM/workspace surface (tables, Convex modules, admin pages) has been removed from this
repo, per the project rules — CRM lives in a separate app, not here.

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
- Loading / empty / form-error states on the contact form; landing-you page at /contact/thanks.
- Custom 404 page (src/app/not-found.tsx).
- Privacy and Terms pages, linked from footer.
- Cookie banner blocks analytics until consent (cookie-consent.tsx + consent.ts gating analytics.tsx).
- No console errors observed; production source maps not emitted; tab title says VENTRIEE.

### Part 2 — Ventriee product site (src/app/(ventriee)), same glass look

- What Ventriee is, features, how it works, FAQ, download (GitHub releases), and links to the
  workspace (https://workspace.ventriee.in) and dashboard (https://dashboard.ventriee.in).
- Screenshot placeholders replaced with a real UI mockup built in HTML/CSS
  (ventriee-editor-mockup.tsx) — no fake screenshot images.
- Sub-pages: /ventriee/features, /ventriee/how-it-works, /ventriee/faq with their own metadata.
- Own SEO metadata (title, description, canonical, OG).

### CRM removal

- Removed CRM tables from Convex schema: leads, contacts, companies, deals, activities, tasks,
  fileLinks, documents, resources. schema.ts restored to the non-CRM baseline.
- Deleted the untracked CRM Convex modules (convex/{activities,companies,contacts,deals,documents,
  fileLinks,leads,resources,tasks}.ts).
- Deleted CRM admin pages: /admin/leads, /admin/pipeline, /admin/contacts, /admin/companies,
  /admin/projects, /admin/proposals, /admin/invoices, /admin/resources.
- Removed the CRM nav items from the admin sidebar; dashboard now shows content metrics only.
- Public contact form no longer depends on the Convex `leads` table; it composes a mailto message
  and redirects to the thank-you page.

## Checks

- `npx tsc --noEmit` passes.
- `npx eslint .` passes (0 errors; 4 warnings are unused eslint-disable directives in generated
  convex/_generated files).
- `npx next build` passes; route list is clean (no CRM routes, ventriee sub-pages present).

## What's left

- Final review of a couple of pages under `npx next dev` if desired (build already passes).
- The 164-link browser bookmarks export is not parsed verbatim into any page; it is out of scope
  here (the resources admin page was removed with the CRM surface).

## Notes

- `.env.local` (local Convex deployment) is gitignored and not committed. No new env vars required;
  build does not need env vars.
- Not deployed. No production Convex push. No accounts created.
