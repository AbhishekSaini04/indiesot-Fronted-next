# DEVELOPER_ONBOARDING.md

# IndieSoft Website — Developer Onboarding Guide

## Welcome

Welcome to the IndieSoft website project.

This repository is the public-facing website for IndieSoft and represents the engineering standards of the company. Treat every contribution as production-quality work.

---

# Before You Start

Read these documents in order:

1. MASTER_PROMPT.md
2. IMPLEMENTATION_ORDER.md
3. PART1–PART14 specifications
4. DESIGN_QA_CHECKLIST.md
5. GITHUB_PROJECT_ROADMAP.md

Do not start coding before understanding the architecture.

---

# Local Setup

Prerequisites:

- Node.js LTS
- npm
- Git

Install:

```bash
npm install
npm run dev
```

Quality checks:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

---

# Project Philosophy

- Product-first
- Accessibility-first
- SEO-first
- Performance-first
- Server Components by default
- Reusable UI primitives

---

# Coding Rules

- Never use `any`
- Never duplicate logic
- Never hardcode content
- Use semantic HTML
- Respect design tokens
- Update documentation with behavioral changes

---

# Branching

Create feature branches:

feature/<name>
fix/<name>
docs/<name>

Merge through reviewed pull requests only.

---

# Definition of Ready

Before starting a task:

- Requirements understood
- Dependencies identified
- Existing components reviewed
- Acceptance criteria defined

---

# Definition of Done

A task is complete only if:

- Build passes
- Lint passes
- TypeScript passes
- Responsive verified
- Accessibility verified
- Dark mode verified
- Documentation updated
- No known regressions

---

# Common Commands

```bash
npm run dev
npm run build
npm run lint
npx tsc --noEmit
```

---

# Communication

When making architectural decisions:

- Document the reason
- Prefer maintainability
- Avoid speculative abstractions
- Keep changes focused

---

# Future Backend

The frontend is intentionally backend-agnostic.

Integrate through repository interfaces only.

Do not couple UI components directly to API implementations.

---

# Engineering Culture

We value:

- Craftsmanship
- Clarity
- Simplicity
- Reliability
- Long-term thinking

Every pull request should leave the project better than it was before.

Craft Digital Excellence.
