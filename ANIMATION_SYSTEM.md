# ANIMATION_SYSTEM.md

# IndieSoft Motion & Interaction System

## Purpose

Define a consistent motion language for the entire IndieSoft ecosystem so every interaction feels intentional, fast and professional.

---

# Motion Philosophy

Motion should:

- Guide attention
- Explain relationships
- Confirm user actions
- Never distract from content

If removing an animation improves clarity, remove it.

---

# Motion Principles

1. Functional over decorative.
2. Fast over dramatic.
3. Predictable over surprising.
4. Accessible by default.

---

# Timing Tokens

Fast: 150ms

Normal: 200ms

Medium: 300ms

Slow: 400ms

Never exceed 500ms.

---

# Easing

Use only:

- ease-out (entrance)
- ease-in-out (UI interactions)
- linear (progress indicators)

---

# Allowed Animations

## Page

- Fade
- Subtle translateY
- Opacity

## Components

- Button hover
- Card hover
- Navigation drawer
- Accordion
- Modal
- Tabs

## Hero

A single entrance sequence on first load.

---

# Scroll Reveals

Reveal only when entering viewport.

Animate:

- opacity
- transform

Never animate layout.

---

# Hover States

Interactive elements only.

Cards:

- Slight elevation
- Border emphasis

Buttons:

- Color transition
- Optional subtle scale (max 1.02)

Links:

- Underline or color transition.

---

# Loading Animations

Prefer skeletons.

Avoid spinning loaders unless waiting exceeds ~500ms.

---

# Reduced Motion

Respect `prefers-reduced-motion`.

Disable:

- Scroll reveals
- Stagger
- Parallax
- Hero entrance

Keep state changes instant.

---

# Navigation

Desktop:

- Smooth color transitions

Mobile:

- Slide drawer
- Backdrop fade
- Focus trapped

Escape closes drawer.

---

# Forms

Input:

- Focus transition
- Error transition
- Success transition

Do not shake inputs.

---

# Product Visuals

Dashboard previews may animate small indicators, charts or highlights.

Avoid autoplay loops.

---

# Accessibility

Motion must never:

- Trigger seizures
- Hide essential information
- Prevent interaction
- Delay usability

---

# QA Checklist

✓ No layout shift

✓ Transform/opacity only

✓ Reduced motion works

✓ Keyboard interaction unaffected

✓ Performance unaffected

✓ No hydration mismatch

---

# Final Principle

Motion is part of the design system, not decoration.

Every transition should reinforce IndieSoft's engineering quality.
