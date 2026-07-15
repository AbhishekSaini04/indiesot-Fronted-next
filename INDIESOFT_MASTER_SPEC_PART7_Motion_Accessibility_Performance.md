# IndieSoft Master Specification (Part 7)

# Motion, Accessibility & Performance Engineering

## Philosophy

Motion should support comprehension, never distract from it.
Performance is a feature.
Accessibility is a requirement.

---

# Motion Principles

Use animation to:

- Guide attention
- Reinforce hierarchy
- Explain relationships
- Confirm interactions

Never animate purely for decoration.

---

# Allowed Motion

Framer Motion may be used only for:

1. Hero entrance
2. Scroll reveal utility
3. Mobile navigation drawer

Everything else should use CSS transitions.

---

# Timing

Use only these durations:

- 150ms
- 200ms
- 300ms
- 400ms

No animation should exceed 500ms.

---

# Easing

Use consistent easing:

- ease-out (entrance)
- ease-in-out (UI)
- linear (progress)

---

# Animate Only

- opacity
- transform

Avoid animating:

- width
- height
- margin
- padding
- top/left
- box-shadow on large elements

Prevent layout shifts.

---

# Hydration Safety

Server-rendered HTML must match client HTML.

Never:

- render different trees on mount
- depend on window during SSR
- gate whole pages behind mounted state

Theme toggle alone may wait for mount.

---

# Server vs Client Decision Tree

Default:

Server Component

Use Client Component only if:

- state
- event handlers
- effects
- browser APIs
- Framer Motion

Keep client components as leaf nodes.

---

# Loading States

Every async-ready component should define:

- Loading
- Empty
- Error
- Success

Prefer skeletons over spinners.

---

# Skeleton Rules

Match final layout.

Do not cause layout shift.

Animate with subtle shimmer.

Disable shimmer when reduced motion is enabled.

---

# Error Handling

User-facing errors should:

- Explain what happened
- Suggest next step
- Avoid technical jargon

Log technical details separately in future backend.

---

# Reduced Motion

Respect prefers-reduced-motion.

Disable:

- reveals
- parallax
- transitions
- staggered animations

Replace with instant appearance.

---

# Accessibility Engineering

Keyboard:

Everything reachable.

Logical tab order.

Visible focus.

No keyboard traps.

---

# Screen Readers

Every icon-only control:

aria-label

Decorative SVGs:

aria-hidden

Meaningful images:

descriptive alt

---

# Forms

Associate labels correctly.

Announce errors.

Never rely on placeholder text as labels.

---

# Color

Never rely on color alone.

Use icons or text for status.

---

# Performance Engineering

Prioritize:

1. HTML
2. CSS
3. Images
4. JavaScript

Ship less JavaScript.

---

# React Guidelines

Avoid unnecessary re-renders.

Memoize only when measured.

Prefer pure components.

Avoid deep prop drilling.

---

# Bundle Strategy

Audit after every phase.

Prefer native APIs.

Avoid heavy dependencies.

---

# Images

Use SVG where possible.

Dashboard previews built from HTML/CSS.

Optimize all raster assets.

---

# Dark Mode

Theme values come from CSS variables.

Never duplicate entire stylesheets.

---

# Code Review Checklist

Every PR should verify:

✓ Build passes

✓ TypeScript passes

✓ Lint passes

✓ No hydration warnings

✓ Accessible

✓ Responsive

✓ Dark mode

✓ Reduced motion

✓ Performance budget respected

✓ No duplicated logic

---

# Launch Checklist

- All routes render
- SEO validated
- Sitemap generated
- Robots generated
- Manifest generated
- JSON-LD verified
- Lighthouse budgets met
- Keyboard navigation complete
- Mobile verified
- Tablet verified
- Desktop verified
- JS disabled sanity check
- Theme switching verified
- Contact flow verified (mock)
- Careers flow verified (mock)

---

# Engineering Principle

Prefer removing a feature over shipping a broken feature.

Every line of code should improve maintainability, accessibility, performance or user experience.
