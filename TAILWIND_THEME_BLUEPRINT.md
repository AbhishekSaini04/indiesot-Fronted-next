# TAILWIND_THEME_BLUEPRINT.md

# IndieSoft Tailwind Theme Blueprint

## Purpose

Define the Tailwind theme foundation before implementation.

---

# Theme Strategy

Use semantic tokens mapped to CSS variables.

Never reference raw colors in components.

Example:

--bg
--surface
--surface-hover
--ink
--ink-muted
--accent
--line

---

# Typography

Display:
- Space Grotesk

Body:
- Inter

---

# Container

Default:
max-w-6xl

Padding:
px-4
sm:px-6
lg:px-8

---

# Spacing Scale

Use Tailwind spacing scale.

Avoid arbitrary values.

---

# Border Radius

sm
md
lg
xl
2xl
full

---

# Elevation

shadow-sm

shadow-md

shadow-lg

---

# Breakpoints

sm
md
lg
xl
2xl

Design mobile-first.

---

# Motion Tokens

Fast: 150ms

Normal: 200ms

Medium: 300ms

Slow: 400ms

---

# Component Tokens

Buttons

Cards

Inputs

Badges

Navbar

Footer

All consume semantic colors only.

---

# Dark Mode

Use class strategy.

All colors from CSS variables.

No duplicated styles.

---

# Utility Philosophy

Prefer reusable component classes over repeated utility chains.

---

# Accessibility

Minimum contrast:

WCAG AA

Focus ring:

Visible in all themes.

---

# Performance

Keep generated CSS minimal.

Avoid unnecessary custom utilities.

---

# Final Principle

The Tailwind configuration should reinforce the design system rather than become a second design system.
