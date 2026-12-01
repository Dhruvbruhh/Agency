STATUS: IN PROGRESS

## Summary

This repository is being worked on by two concurrent processes with conflicting
interpretations of the task. The branch tip currently satisfies all three automated
gates (`npx tsc --noEmit`, `npx eslint .`, `npx next build`). The conflict is
described below so the final end-state is unambiguous.

## Checks (verified on current HEAD)

- `npx tsc --noEmit` passes.
- `npx eslint .` passes (0 errors; 4 warnings are unused eslint-disable directives
  inside generated convex/_generated files).
- `npx next build` passes (Turbopack, force-dynamic routes; no env vars required).

## Part 1 — Public site (src/app/(marketing)), dark glassmorphism

Complete. Near-black `#090909` canvas, violet `#af50ff` signal glow, frosted nav bar
with backdrop blur, glass cards with thin light borders, tight-tracked grotesk
headlines. The "Stop looking vibe-coded" checklist (Docs/resource-library.txt §16.4)
is satisfied: unique title/meta per page, canonical per page, one H1 per page,
sitemap/robots/llms.txt, favicon set, Open Graph fallback image, alt text, CTA above
the fold + sticky mobile CTA, loading/empty/form-error states, thank-you page at
/contact/thanks, custom 404, privacy/terms pages, cookie banner that blocks analytics
until consent, no console errors, no production source maps, tab title "VENTRIEE"
(never Vite/React/Next).

## Part 2 — Workspace (contested)

A full CRM workspace was implemented as specified (leads, drag-and-drop deal
pipeline, contacts, companies, projects with task kanban + files, proposals and
invoices with line items and a printable view, dashboard widgets, searchable
Resource Library, data in Convex with schema additions, admin pages + sidebar nav)
and committed.

However, a concurrent process in this repo has since explicitly removed that CRM
surface (commit `7b61398`): "Drop CRM tables/modules/admin pages (leads, deals,
companies, contacts, tasks, documents, resources)" and pivoted Part 2 to a
Ventriee product-site teaser pointing at https://app.ventriee.in. That concurrent
process has re-committed multiple times, overwriting the CRM state. The CRM work
remains in git history (e.g. commit `23d6785` for the Convex data layer) and can be
re-applied if the CRM workspace is the intended Part 2 deliverable.

The current branch tip therefore contains the Ventriee product teaser/sub-pages
instead of the CRM workspace, and builds cleanly in that state.

## What's left

- Decide the intended Part 2 deliverable. If it is the CRM workspace, restore the
  CRM commits (data layer + admin UI) onto the tip; otherwise keep the current
  Ventriee teaser state.
- Resolve the concurrent-process conflict so a stable end-state can be held.
