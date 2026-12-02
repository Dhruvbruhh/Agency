STATUS: COMPLETE

## Fix list (2026-12-02)

All 8 items from the site review are fixed; `npx tsc --noEmit`, `npx eslint .`, and
`npx next build` all pass, and the browser console is free of errors on `/`, `/work`,
every `/work/<slug>`, `/ventriee`, `/services`, `/about`, and `/contact`.

1. Hero — replaced the client-animated hero (empty ~4s, then only a giant pixel "VENTRIEE"
   wordmark) with a server-rendered diveflow.uk-style hero: large tight headline ("We design
   & build software people love to use."), one-line subcopy, two glass pill CTAs (Start a
   project / See our work), soft gradient glows on near-black. Content is visible
   immediately and is never gated by an animation; reduced-motion safe (no JS entrance
   dependency).
2. SplitFlapText hydration — the component now renders the final text on the server and only
   scrambles after mount on the client (`useState` lazy-init = target string, chars scrambled
   inside the mount effect).
3. Hyperspeed crash — WebGL is probed once at first render (lazy state initializer); when
   unavailable, a static gradient fallback renders instead of letting
   `EffectComposer.addPass` throw on a null context. App construction/init is also wrapped so
   a runtime failure degrades to the fallback.
4. Non-boolean attribute warning — removed the stray `pointer-events-none` prop on a
   `<motion.div>` in the old hero (it belonged in className); the rewritten hero uses
   class-based `pointer-events-none`.
5. Work page iframes — twoplus.fit and donayan.com (send CSP `frame-ancestors`) are flagged
   `blocksFraming`; `LivePreview` renders a glass browser-frame card with a static preview
   (existing OG/screenshot image, else a styled name/domain card) and a "Visit site" link
   instead of an iframe. Also fixed `getWebsitePreview` to resolve relative `og:image`
   values against the site origin (seven-greens was publishing a relative OG image).
6. Page titles — title template is used once and the brand is written as "Ventriee" in
   titles/meta/OG/siteName across the root layout and all public pages (removed duplicated
   "VENTRIEE | VENTRIEE" suffixes).
7. Work header contrast — the intro description was brightened to `text-almost-white/70` and
   low-contrast `text-graphite` labels in the showreel/work views were bumped to
   `text-steel` (WCAG AA).
8. Repo root — deleted `build.log` and added `/build.log` to `.gitignore`; no stray marker
   files remain.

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
