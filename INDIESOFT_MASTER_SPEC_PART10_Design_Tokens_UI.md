# IndieSoft Master Specification (Part 10)

# Design Tokens & UI Specification

## Purpose

This document standardizes every visual decision across the IndieSoft website.

The objective is consistency.

---

# Design Tokens

## Colors

Never use raw hex values inside components.

Create semantic CSS variables.

Examples:

--bg
--bg-subtle
--surface
--surface-hover
--ink
--ink-muted
--accent
--accent-hover
--line
--success
--warning
--danger

Map Tailwind utilities to these tokens.

---

## Spacing Scale

Base unit: 4px

Scale:

0
1
2
3
4
6
8
10
12
16
20
24
28
32

No arbitrary spacing values.

---

## Radius

sm
md
lg
xl
2xl
full

---

## Shadows

shadow-sm
shadow-md
shadow-lg

No custom shadows unless documented.

---

## Typography Scale

Display XL

Display L

H1

H2

H3

H4

Body Large

Body

Small

Caption

Each size must define:

font-size

line-height

letter-spacing

weight

---

# Grid System

Containers

narrow

default

wide

Sections

Default rhythm:

py-20

md:py-28

---

# Responsive Breakpoints

320

375

640

768

1024

1280

1536

Design intentionally for each breakpoint.

---

# Cards

Rules

Equal padding

Consistent radius

Hover only when interactive

No decorative borders

---

# Buttons

Primary

Secondary

Ghost

Link

Icon Button

Icon + Text

Loading Button

Every variant includes:

Hover

Focus

Disabled

Loading

Keyboard

---

# Forms

Input

Textarea

Select

Checkbox

Validation

Helper Text

Error Text

Success State

All controls use the same spacing.

---

# Navigation

Desktop

Sticky

Scroll-aware

Keyboard friendly

Mobile

Accessible drawer

Focus trap

Escape closes drawer

---

# Tables

Future-ready styling.

Support:

Striped rows

Hover rows

Responsive overflow

---

# Lists

Ordered

Unordered

Definition

Feature

Checklist

Timeline

Each has consistent spacing.

---

# Empty States

Illustration built with SVG.

Title

Description

Primary Action

Optional Secondary Action

---

# Error States

Friendly message

Retry button

Support link

---

# Loading States

Skeletons mirror final layout.

No layout shift.

---

# Icons

16

20

24

32

Only Lucide.

---

# Illustrations

Build using:

SVG

CSS

HTML

Never rely on external artwork.

---

# Dashboard Mockups

Reusable components.

Do not hardcode product screenshots.

---

# Motion Tokens

Duration

150

200

300

400

Easing

ease-out

ease-in-out

linear

---

# Z Index

Standard scale only.

Avoid arbitrary values.

---

# Accessibility Tokens

Minimum hit target

44x44

Focus ring

Visible

High contrast

---

# UI Consistency Checklist

✓ Typography follows scale

✓ Tokens used

✓ No arbitrary values

✓ Accessible contrast

✓ Responsive

✓ Dark mode

✓ Loading state

✓ Empty state

✓ Error state

✓ Hover only when appropriate

---

# Final Rule

Every new UI element should look like it has always belonged to the IndieSoft design system.

Never introduce one-off styles.
