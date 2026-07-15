# REPOSITORY_BOOTSTRAP_CHECKLIST.md

# IndieSoft Website — Repository Bootstrap Checklist

## Purpose

This document is the final preparation guide before writing production code.

It ensures the repository starts with a clean foundation and remains maintainable.

---

# Repository Initialization

## Create Repository

Repository name:

indiesoft-website

Visibility:

Public (recommended) or Private during development.

Default branch:

main

---

# Branch Protection

Protect `main`.

Require:

- Pull Request
- Passing checks
- Up-to-date branch
- At least one review (future)

---

# Required Files

- README.md
- LICENSE
- .gitignore
- .editorconfig
- .gitattributes
- .prettierignore
- .npmrc
- tsconfig.json
- next.config.ts
- eslint.config.js

---

# Folder Skeleton

src/
app/
components/
content/
hooks/
lib/
styles/
types/
utils/
constants/
public/

---

# Package Quality

Pin package versions.

Do not use "latest".

Remove unused dependencies regularly.

---

# Scripts

npm run dev

npm run build

npm run lint

npm run typecheck

npm run format (optional)

---

# Environment

Create:

.env.example

Never commit secrets.

Document every variable.

---

# CI Pipeline (Future)

Run on every PR:

- Install
- Lint
- Type check
- Build

Block merge if any step fails.

---

# Code Ownership

Assign owners for:

- Architecture
- Design System
- Content
- SEO
- Accessibility
- Performance

Single maintainer is acceptable initially.

---

# Release Tags

Use semantic tags:

v0.1.0

v0.2.0

v1.0.0

---

# GitHub Labels

feature

bug

documentation

performance

accessibility

seo

design

good first issue

help wanted

---

# Issue Template

Include:

Summary

Acceptance Criteria

Dependencies

Testing Notes

Screenshots (if UI)

---

# Pull Request Template

Include:

Summary

Screenshots

Checklist

Breaking Changes

Documentation Updated

---

# Security

Enable:

- Secret scanning
- Dependabot
- Code scanning (future)

Review dependency updates monthly.

---

# First Commit Checklist

✓ Project scaffold

✓ Folder structure

✓ Documentation imported

✓ Build succeeds

✓ Lint succeeds

✓ Type check succeeds

---

# Ready to Build

The repository is considered ready when:

- Documentation exists
- Standards are agreed
- Tooling is configured
- CI strategy is defined
- Development workflow is documented

Only then should feature development begin.

---

# Final Principle

A clean repository creates a clean product.

Start with discipline and maintain it throughout the lifetime of the project.

Craft Digital Excellence.
