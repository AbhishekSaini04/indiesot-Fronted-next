# DESIGN_QA_CHECKLIST.md

# IndieSoft Design QA & Release Review Guide

## Purpose

Use this checklist before merging major UI changes or releasing to production.

The goal is consistency, quality and confidence.

---

# Page Review

For every page verify:

- Correct page title
- One H1 only
- Logical heading hierarchy
- Responsive layout
- No overflow
- No layout shift
- Dark mode verified
- Light mode verified

---

# Visual Consistency

## Typography

✓ Correct font families

✓ Type scale followed

✓ Consistent line height

✓ Consistent spacing

---

## Colors

✓ Semantic tokens only

✓ Accent used intentionally

✓ Status colors correct

✓ WCAG AA contrast

---

## Layout

✓ Container width correct

✓ Section rhythm consistent

✓ Alignment clean

✓ No accidental asymmetry

✓ No repeated layouts more than twice

---

# Components

Review every reusable component.

Buttons

Cards

Forms

Navbar

Footer

Timeline

FAQ

Product Cards

Theme Toggle

Verify:

- Hover
- Focus
- Active
- Disabled
- Loading (where applicable)

---

# Accessibility

✓ Keyboard navigation

✓ Skip link

✓ Focus visible

✓ ARIA labels

✓ Screen reader text

✓ Reduced motion

✓ Touch targets ≥ 44×44

---

# SEO

✓ Metadata

✓ Canonical

✓ Open Graph

✓ JSON-LD

✓ Sitemap

✓ Robots

✓ Descriptive URLs

---

# Performance

✓ Images optimized

✓ next/image used

✓ Fonts optimized

✓ Minimal client JS

✓ Lighthouse targets met

---

# Motion

✓ Uses approved durations

✓ Transform/opacity only

✓ No distracting effects

✓ Reduced-motion respected

---

# Forms

✓ Validation copy

✓ Success state

✓ Error state

✓ Keyboard submission

✓ Mock API response

---

# Products

For every product page:

✓ Overview

✓ Features

✓ Technology

✓ Roadmap

✓ FAQ

✓ CTA

✓ SoftwareApplication schema

---

# Blog

✓ Reading experience

✓ Prose styles

✓ Heading hierarchy

✓ Internal links

✓ BlogPosting schema

---

# Careers

✓ JobPosting schema

✓ Requirements

✓ Responsibilities

✓ Apply flow

---

# Browser Matrix

Chrome

Edge

Firefox

Safari

Android Chrome

iOS Safari

---

# Responsive Matrix

320
375
390
768
1024
1280
1536

Portrait and landscape where applicable.

---

# Release Approval

A release is approved only when:

- Build passes
- Lint passes
- Types pass
- QA checklist complete
- Documentation updated
- No known critical issues

Reviewer:

____________________

Date:

____________________

Version:

____________________

---

# Final Principle

Every release should leave visitors with the impression that IndieSoft values engineering quality, attention to detail and long-term reliability.
