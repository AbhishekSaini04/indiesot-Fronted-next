# IndieSoft Master Specification (Part 8)

# Engineering Standards, Development Workflow & Definition of Done

## Purpose

This document defines how the IndieSoft website is engineered, reviewed, maintained and extended.

Quality, consistency and long-term maintainability take priority over speed.

---

# Engineering Principles

1. Build for the next five years, not the next five days.
2. Prefer clarity over cleverness.
3. Prefer composition over inheritance.
4. Prefer deletion over dead code.
5. Every feature should be testable and replaceable.
6. Frontend must remain backend-agnostic.

---

# Naming Conventions

## Files

Use kebab-case

Examples:

product-card.tsx

theme-toggle.tsx

contact-form.tsx

---

## Components

PascalCase

ProductCard

HeroSection

Footer

---

## Hooks

useTheme

useMounted

useScrollProgress

---

## Constants

UPPER_SNAKE_CASE

or exported const values.

---

## Routes

Lowercase only.

Use meaningful slugs.

---

# TypeScript

strict: true

Rules

- Never use any.
- Prefer unknown over any.
- Avoid type assertions.
- Export interfaces from src/types.
- Share common types.
- Document complex types.

---

# React

Server Components first.

Client Components only when required.

Avoid deeply nested component trees.

Extract repeated logic into hooks.

Avoid unnecessary context providers.

---

# Tailwind CSS

Use semantic utilities.

Avoid arbitrary values.

Use design tokens.

No duplicated utility chains.

Create helper components instead of repeating layouts.

---

# Imports

Order

1. React / Next
2. External packages
3. Internal aliases
4. Relative imports
5. Styles

Use path aliases.

---

# Git Workflow

Main branches

main
develop

Feature branches

feature/...
fix/...
docs/...
refactor/...

Use Conventional Commits.

---

# Pull Request Checklist

- Build passes
- Lint passes
- TypeScript passes
- Responsive verified
- Dark mode verified
- Accessibility checked
- No hydration warnings
- Content sourced from src/content
- Performance unchanged or improved

---

# Documentation

Maintain:

README.md

DESIGN.md

PROGRESS.md

INTEGRATION.md

CHANGELOG.md (future)

Architecture decisions should be recorded.

---

# Security

No secrets in repository.

No API keys.

Sanitize future HTML.

Escape user content.

Prefer CSP-friendly patterns.

---

# Backend Integration Rules

Frontend communicates through repository interfaces.

Replace only repository implementation when Express API is introduced.

UI should remain unchanged.

Future endpoints:

POST /api/contact

POST /api/careers/apply

GET /api/products

GET /api/blog

GET /api/careers

Document request/response contracts before implementation.

---

# Testing Strategy

Future:

Unit tests

Component tests

Accessibility tests

End-to-end tests

Visual regression

Keep components deterministic.

---

# Versioning

Semantic Versioning

0.x during development

1.0.0 for first public release

Maintain CHANGELOG.

---

# Deployment

Support

Vercel

Netlify

Docker

Node + Nginx

Keep environment variables centralized.

---

# Maintenance

Quarterly audits:

Accessibility

Dependencies

Performance

SEO

Broken links

Content freshness

---

# Definition of Done

A feature is complete only when:

✓ Requirements implemented

✓ Responsive

✓ Accessible

✓ Dark mode supported

✓ Reduced motion respected

✓ Types complete

✓ Build succeeds

✓ Lint succeeds

✓ No hydration warnings

✓ SEO implemented

✓ Metadata complete

✓ Documentation updated

✓ No duplicated logic

✓ Ready for future Express integration

---

# Final Principle

Craft software with the same care you expect from the products you admire.

Every decision should make IndieSoft easier to maintain, easier to extend, and more trustworthy for its users.
