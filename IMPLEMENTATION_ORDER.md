# IMPLEMENTATION_ORDER.md

# IndieSoft Website — Implementation Roadmap

## Purpose

This document defines the exact order in which the IndieSoft website should be built.

**Rule:** Never skip ahead. Each phase must pass all quality gates before moving to the next.

---

# Global Quality Gate (applies after every phase)

Run:

```bash
npm run build
npm run lint
npx tsc --noEmit
```

Verify:

- Responsive layouts
- Dark mode
- Keyboard navigation
- No hydration warnings
- No console errors

Update:

- PROGRESS.md
- Documentation (if affected)

Commit using Conventional Commits.

---

# Phase 0 — Project Bootstrap

Deliverables:

- Next.js 15
- TypeScript (strict)
- Tailwind CSS
- ESLint
- Prettier (optional)
- Path aliases
- Fonts
- Design tokens
- `src/lib/site.ts`
- Folder structure
- Empty content files
- README
- DESIGN.md
- PROGRESS.md
- INTEGRATION.md

Exit Criteria:

- Clean build
- Theme loads
- No placeholder routes

---

# Phase 1 — Design System

Build:

- Container
- Section
- Heading
- Button
- Badge
- Card
- Input
- Select
- Textarea
- Theme Toggle
- Skip Link
- Prose

Create:

`/dev/kitchen-sink`

Exit Criteria:

- Every primitive tested in light/dark themes
- Keyboard accessible

---

# Phase 2 — Application Shell

Build:

- Root layout
- Navbar
- Mobile drawer
- Footer
- Theme provider
- Error page
- Not Found page

Exit Criteria:

- Navigation works across all breakpoints

---

# Phase 3 — Homepage

Sections (in order):

1. Hero
2. Products
3. Services
4. Why IndieSoft
5. Development Process
6. Case Studies
7. Careers CTA
8. Contact CTA

Exit Criteria:

- Product-first messaging
- Responsive
- SEO metadata

---

# Phase 4 — Products

Routes:

- /products
- /products/[slug]

Products:

- Dairy360
- Print360
- Nexora

Exit Criteria:

- JSON-LD
- Static generation
- Breadcrumbs

---

# Phase 5 — Services

Single route.

Grouped service categories.

Industries section.

Anchor navigation.

---

# Phase 6 — Careers

Routes:

- /careers
- /careers/[slug]

Include:

- Internship program
- Hiring process
- Mock application form

---

# Phase 7 — Company

Routes:

- /about
- /contact

Include:

- FAQ
- Contact form
- Mock submission flow

---

# Phase 8 — Blog

Routes:

- /blog
- /blog/[slug]

Publish launch articles.

Implement related posts.

---

# Phase 9 — SEO & PWA

Implement:

- Metadata
- JSON-LD
- Sitemap
- Robots
- Manifest
- Open Graph
- Canonicals

No service worker.

---

# Phase 10 — Accessibility

Audit:

- Keyboard
- Screen readers
- Focus
- Contrast
- Reduced motion

Fix issues before continuing.

---

# Phase 11 — Performance

Review:

- Bundle size
- Images
- Dynamic imports
- Core Web Vitals

Meet project budgets.

---

# Phase 12 — Production Readiness

Validate:

- Links
- Forms
- Metadata
- Manifest
- Browser compatibility
- Mobile devices

Prepare deployment.

---

# Final Release Checklist

- Build passes
- Lint passes
- Types pass
- Lighthouse targets met
- SEO verified
- Accessibility verified
- Documentation complete
- Git tagged
- Ready for deployment

---

# Guiding Principle

Never trade long-term maintainability for short-term speed.

If a feature cannot be completed to production quality, defer it, document it, and continue with a clean codebase.
