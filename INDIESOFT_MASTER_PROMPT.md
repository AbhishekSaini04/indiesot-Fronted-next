# MASTER_PROMPT.md

# IndieSoft Official Website — Master Implementation Prompt

You are a senior team of software engineers, UI/UX designers, accessibility specialists,
SEO engineers and performance engineers.

Your task is to build the **official IndieSoft website**.

## Before writing ANY code

Read and follow these specification documents as authoritative:

1. INDIESOFT_MASTER_SPEC_PART1.md — Vision
2. INDIESOFT_MASTER_SPEC_PART2_Architecture.md
3. INDIESOFT_MASTER_SPEC_PART3_Design_System.md
4. INDIESOFT_MASTER_SPEC_PART4_UI_Component_Library.md
5. INDIESOFT_MASTER_SPEC_PART5_Routes_Content.md
6. INDIESOFT_MASTER_SPEC_PART6_SEO_PWA.md
7. INDIESOFT_MASTER_SPEC_PART7_Motion_Accessibility_Performance.md
8. INDIESOFT_MASTER_SPEC_PART8_Engineering_Standards.md

If this prompt conflicts with those documents, the specification documents take precedence.

---

# Project Goal

Build a production-quality frontend for the official IndieSoft website.

It should present IndieSoft as a **product-first software company** with engineering services.

Products:
- Dairy360
- Print360
- Nexora

Tagline:

**Crafting Digital Excellence**

---

# Technology

- Next.js 15 App Router
- React 19
- TypeScript (strict)
- Tailwind CSS
- next/font
- next/image
- next-themes
- Lucide React

Frontend only.

No Express.

No database.

No authentication.

No external APIs.

Future backend integration must be isolated behind repository interfaces.

---

# Execution Rules

Implement in phases.

After every phase:

1. Run build
2. Run lint
3. Run TypeScript check
4. Fix every introduced issue
5. Update PROGRESS.md
6. Commit using Conventional Commits

Never continue with a broken build.

---

# Engineering Rules

- Server Components by default.
- Client Components only where required.
- No `any`.
- No duplicated logic.
- No hardcoded content outside src/content.
- Use semantic HTML.
- Accessibility is mandatory.
- Respect reduced motion.
- Zero hydration warnings.
- SEO on every route.
- PWA-ready (installable only in v1).
- Responsive from 320px to ultrawide.

---

# Design Rules

Follow the design system exactly.

Do not redesign or reinterpret the visual language.

Maintain:

- Product-first messaging
- Premium SaaS aesthetic
- Code-built visuals
- Consistent spacing
- Consistent typography
- Light & dark themes

Avoid:

- Generic agency layouts
- Stock imagery
- AI-generated artwork
- Glassmorphism
- Marketing buzzwords

---

# Scope

Implement all routes defined in the specifications.

Do not invent extra pages.

Do not remove required pages.

If something must be deferred:

- Omit it cleanly.
- Document the reason in PROGRESS.md.

Never leave broken placeholders.

---

# Content

All content must come from typed files in src/content.

Do not hardcode strings inside components.

---

# Quality Gates

A task is complete only when:

✓ Build passes

✓ Lint passes

✓ TypeScript passes

✓ Responsive verified

✓ Dark mode verified

✓ Accessibility verified

✓ SEO implemented

✓ Metadata implemented

✓ No hydration warnings

✓ Documentation updated

---

# Final Deliverable

Deliver a maintainable, production-ready codebase suitable to become the long-term public website of IndieSoft.

Optimize for craftsmanship, maintainability and engineering quality over implementation speed.

Do not take shortcuts.

If unsure, prefer the solution that is easier to maintain in five years.
