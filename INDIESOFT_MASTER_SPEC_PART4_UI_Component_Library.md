# IndieSoft Master Specification (Part 4)

# UI Component Library

## Philosophy

Build a small, consistent design system. Components must be reusable, accessible, and independent of page content.

---

# Component Categories

```
components/
├── ui/
├── layout/
├── marketing/
├── forms/
├── products/
├── careers/
└── blog/
```

---

# Core UI Primitives

## Container
Purpose:
- Standard page width
- max-w-6xl
- Horizontal padding
- Responsive

Props:
- size: default | narrow | wide
- as: semantic element

---

## Section

Purpose:
- Consistent vertical rhythm

Props:
- background
- padding
- id
- className

Never hardcode spacing.

---

## Heading

Props:
- level (h1-h6)
- eyebrow
- subtitle
- align

Rules:
- One H1 per page.
- Maintain heading hierarchy.

---

## Button

Variants:
- primary
- secondary
- ghost
- link

Sizes:
- sm
- md
- lg

States:
- default
- hover
- active
- focus-visible
- disabled
- loading

Accessibility:
- Keyboard operable
- Visible focus ring
- aria-busy during loading

---

## Badge

Use only for:
- Product status
- Blog category
- Technology tags

Status values:
- Available
- In Development
- Research
- Coming Soon

---

## Card

Reusable base.

Options:
- outlined
- elevated
- subtle

Never create page-specific cards if composition works.

---

## Divider

Horizontal and vertical variants.

Use semantic spacing.

---

## Prose

Used for:
- Blog
- Legal pages
- Long-form copy

Typography controlled centrally.

---

# Form Components

## Input

Supports:
- text
- email
- tel
- url

States:
- error
- success
- disabled

---

## Textarea

Auto-resize optional.

Character counter optional.

---

## Select

Keyboard accessible.

Native first unless custom behavior required.

---

## Checkbox

Accessible label.

Focus ring.

---

## Form Field

Composed of:
- Label
- Description
- Control
- Error
- Hint

---

# Layout Components

Navbar

Requirements:
- Sticky
- Accessible
- Keyboard navigation
- Mobile drawer
- Active link
- Theme toggle
- CTA button

---

Footer

Contains:
- Company
- Products
- Services
- Resources
- Legal
- Social

---

Breadcrumb

Only on nested routes.

Use schema-friendly markup.

---

# Marketing Components

Hero

Contains:
- Eyebrow
- Heading
- Description
- CTAs
- Product ecosystem visual

---

Feature Grid

Alternating layouts.

Avoid repetitive grids.

---

Timeline

Sequential process.

Accessible ordered list.

---

CTA Banner

Large, reusable.

No page-specific copy.

---

FAQ Accordion

Keyboard accessible.

Uses aria-expanded.

Animated with CSS.

---

# Product Components

Product Card

Fields:
- Name
- Status
- Description
- Stack
- Preview
- CTA

---

Dashboard Preview

Built using CSS.

No screenshots.

Reusable blocks.

---

Technology List

Uses icons and badges.

---

Case Study Preview

Problem

Solution

Architecture

Stack

CTA

---

# Career Components

Job Card

Internship Card

Hiring Process Timeline

Application Form

Benefits Grid

---

# Blog Components

Post Card

Author metadata

Reading time

Category badge

Related Posts

Table of Contents (future-ready)

---

# Utility Components

Theme Toggle

Skip Link

Scroll Progress

JsonLd

Visually Hidden

NoScript Notice (optional)

---

# Accessibility Checklist

Every component must support:

✓ Keyboard navigation

✓ Screen readers

✓ Focus visibility

✓ Proper ARIA

✓ Semantic HTML

✓ Color contrast

✓ Reduced motion

---

# Testing Checklist

For every reusable component verify:

- Mobile
- Tablet
- Desktop
- Dark mode
- Keyboard only
- Screen reader labels
- Loading state
- Empty state
- Error state (if applicable)

---

# Component API Rules

- Strongly typed props
- No any
- Composition over inheritance
- Forward refs where appropriate
- Accept className
- Accept children where logical
- Avoid prop explosion

---

# Kitchen Sink

Maintain `/dev/kitchen-sink`.

Render every primitive in:

- Light mode
- Dark mode
- All variants
- All states

This page is mandatory and acts as the visual regression reference for the project.
