STATUS: IN PROGRESS

## Summary

Agency website rebuilt with a dark glassmorphism look. All three automated gates pass:
`npx tsc --noEmit`, `npx eslint .`, and `npx next build`. The Ventriee product site is
trimmed to a teaser pointing at https://app.ventriee.in, and the CRM/workspace has been
removed from this repo (it lives in a separate app). The client work list is exactly as
specified.

Note on concurrency: this repo has been worked on by two concurrent processes with
conflicting interpretations. The current branch tip is the intended end-state described
below: no CRM, a Ventriee teaser only, and a passing build.

## Part 1 - Public site (src/app/(marketing)), dark glassmorphism

Complete. Near-black `#090909` canvas, violet `#af50ff` signal glow, frosted nav bar with
backdrop blur, glass cards with thin light borders, tight-tracked grotesk headlines, smooth
scroll reveals. Styling borrows only the look of the reference site, never its content.

"Stop looking vibe-coded" checklist (Docs/resource-library.txt section 16.4):

- Unique title/meta per page; canonical per page; one H1 per page.
- sitemap.xml generates from PROJECTS (`src/app/sitemap.ts`); robots.txt and llms.txt in `public/`.
- Favicon set (icon.svg, favicon.svg, logo.png apple icon).
- Open Graph image set (root layout references /logo.png).
- Alt text on meaningful images; skip-link present.
- CTA above the fold + sticky mobile CTA.
- Loading/empty/form-error states; thank-you page at /contact/thanks.
- Custom 404 (src/app/not-found.tsx).
- Privacy/terms pages; cookie banner blocks analytics until consent.
- No placeholder content; no console errors; no production source maps; tab title "VENTRIEE".

Client work list (src/lib/projects-data.ts), exactly:

- Clients: donayan.com, twoplus.fit, 7greens.in, quintelist.in, gym56.cc.cd, policyadda.co.in.
- Our products: techsc0ut.vercel.app, exyo.cc.cd.
  Ramagya Sports Academy removed everywhere (data, case studies, showreel, sitemap).

## Part 2 - Ventriee teaser

The full Ventriee product/install site lives at https://app.ventriee.in (separate app). In
this repo `/ventriee` is a short glass teaser with a clear button to the app. The previous
full product site (hero/features/how-it-works/download/editor-mockup/links components and
/faq, /features, /how-it-works sub-pages) was removed.

## CRM / workspace removed

Convex CRM tables and functions (leads, deals, companies, contacts, tasks, documents,
resources, activities, fileLinks) removed from `convex/schema.ts` and `convex/`. Admin CRM
pages (leads, pipeline, companies, contacts, invoices, proposals, resources, projects) and
the `documents-section` component removed. Kept admin pages: blog, case studies, services,
FAQs, testimonials, settings, dashboard — all in the glass style. High content (blog, case
studies, services, FAQs, testimonials, settings) is managed via Convex.

## Checks (run on current HEAD)

- `npx tsc --noEmit` passes.
- `npx eslint .` passes (0 errors, 0 warnings; convex/_generated ignored).
- `npx next build` passes (Turbopack; force-dynamic routes; builds without env vars).
- Verified route table includes /ventriee teaser and no leftover /ventriee/* sub-routes.
