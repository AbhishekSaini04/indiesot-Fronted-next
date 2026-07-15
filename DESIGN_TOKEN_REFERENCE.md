# DESIGN_TOKEN_REFERENCE.md

# IndieSoft Design Token Reference

## Purpose

This document is the implementation reference for translating the design system into code.

---

# Token Naming Convention

Use semantic tokens.

Never expose implementation colors directly.

Examples:

--bg
--bg-subtle
--surface
--surface-elevated
--ink
--ink-muted
--accent
--accent-hover
--line

---

# Color Mapping

Light Theme

bg -> slate-50

surface -> white

ink -> #0F172A

accent -> #2563EB

line -> slate-200

Dark Theme

bg -> #020617

surface -> #0F172A

ink -> #F8FAFC

accent -> #3B82F6

line -> slate-700

---

# Typography Tokens

Display XL

Display L

Heading 1

Heading 2

Heading 3

Heading 4

Body Large

Body

Small

Caption

---

# Spacing Tokens

4

8

12

16

20

24

32

40

48

64

80

112

---

# Radius Tokens

sm

md

lg

xl

2xl

full

---

# Elevation Tokens

surface

raised

overlay

modal

---

# Border Tokens

Default

Muted

Interactive

Focus

---

# Motion Tokens

Fast

Normal

Medium

Slow

Reduced Motion

---

# Z Index Scale

base

dropdown

sticky

overlay

modal

toast

---

# Component Mapping

Button

Card

Input

Textarea

Select

Navbar

Footer

Hero

Timeline

Product Card

Each consumes semantic tokens only.

---

# CSS Variable Structure

:root

Light Theme

.dark

Dark Theme

Never duplicate component styles.

---

# Token Governance

Adding a token requires:

- clear use case
- documentation
- no existing equivalent

Avoid token sprawl.

---

# QA

✓ No raw colors in components

✓ No arbitrary spacing

✓ Consistent typography

✓ Dark mode parity

✓ Accessible contrast

---

# Final Principle

Design tokens are the contract between design and engineering.

Every visual decision should be traceable to a documented token.
