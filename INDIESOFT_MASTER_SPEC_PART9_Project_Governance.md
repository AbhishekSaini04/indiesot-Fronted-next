# IndieSoft Master Specification (Part 9)

# Contributor Guide, Project Governance & Future Roadmap

## Purpose

This document defines how the IndieSoft website should evolve after the first public release.

The goal is to keep the project consistent as contributors, products and features grow.

---

# Repository Principles

This repository is the public marketing website for IndieSoft.

It is **not** the codebase for Dairy360, Print360 or Nexora.

Each product lives in its own repository and is represented here through marketing pages.

---

# Branch Strategy

main
- Production

develop
- Integration

feature/*
- New features

fix/*
- Bug fixes

hotfix/*
- Production fixes

docs/*
- Documentation only

---

# Pull Request Requirements

Every pull request must include:

- Purpose
- Scope
- Screenshots (UI changes)
- Accessibility impact
- Performance impact
- SEO impact
- Breaking changes
- Checklist completion

---

# Review Standards

Reject changes that:

- Duplicate logic
- Introduce inconsistent design
- Ignore accessibility
- Increase bundle size without justification
- Add unnecessary dependencies
- Hardcode content
- Bypass TypeScript

---

# Dependency Policy

Prefer built-in browser APIs.

Before adding a package ask:

1. Can this be built easily?
2. Is it actively maintained?
3. Is it tree-shakeable?
4. Does Next.js already solve this?
5. Is the bundle impact acceptable?

Document why each dependency exists.

---

# Content Governance

All content belongs in src/content.

Future CMS integration must replace the content source only.

UI should remain unchanged.

---

# Product Lifecycle

Statuses:

Available

In Development

Research

Coming Soon

Do not invent additional statuses.

Each product page should include:

Overview

Features

Technology

Roadmap

FAQ

CTA

---

# Blog Standards

Every article should:

- Solve a technical problem
- Share engineering decisions
- Avoid clickbait
- Include diagrams where useful
- Be technically accurate

Recommended categories:

Engineering

AI

ERP

Mobile

Cloud

Architecture

Company

---

# Media Standards

Use:

SVG

HTML

CSS

Optimized PNG when necessary

Avoid:

Stock photos

Random illustrations

Decorative animations

---

# Release Checklist

Before every production release:

✓ Build succeeds

✓ Lint succeeds

✓ Types pass

✓ Links checked

✓ Metadata verified

✓ Sitemap regenerated

✓ Manifest verified

✓ Lighthouse audited

✓ Responsive tested

✓ Dark mode tested

✓ Accessibility spot-check

✓ Contact flow tested

---

# Quarterly Audit

Review:

- Dependencies
- Broken links
- SEO
- Performance
- Accessibility
- Content freshness
- Product information
- Careers
- Legal pages

---

# Future Roadmap

Version 1

- Marketing website
- Product pages
- Careers
- Blog
- Contact

Version 2

- Backend integration
- CMS
- Search
- Newsletter
- Analytics

Version 3

- Customer portal
- Documentation
- Product changelogs
- Public roadmap
- Media kit

---

# Contributor Philosophy

Every contribution should leave the project:

- Cleaner
- Faster
- More accessible
- Better documented
- Easier to maintain

If a change does not improve the project, reconsider it.

---

# Final Statement

The IndieSoft website should reflect the same engineering standards expected from the products it represents.

Craft every page with intention.

Craft every interaction with care.

Craft Digital Excellence.
