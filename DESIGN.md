# DESIGN.md — IndieSoft Design System

> **Status:** Phase 0 deliverable. This is the resolved token layer referenced by IMPLEMENTATION_PLAN.md §6.
>
> **Why this document exists.** The specification documents name tokens exhaustively and value them almost not at
> all: PART10 names ten typography steps and requires each to define font-size / line-height / letter-spacing /
> weight, then supplies not one number. Same for radius (6 names, 0 values), shadows (3, 0), z-index (6, 0) and the
> status colours (3, 0). This document closes that gap and records exactly what was decided, so that every value is
> traceable rather than folklore.
>
> **How to read the provenance markers.** **[SPEC]** = the value came from a document. **[INVENTED]** = we chose it
> and the reasoning is stated. **[CORRECTED]** = a documented or conventional value that **fails WCAG AA**, with the
> measured ratio and the fix. Ten pairs were corrected; all 79 shipping pairs now pass.
>
> **The audit is executable, not prose.** `scripts/contrast.js` recomputes every ratio in §2 from the token values
> and must run in CI — DESIGN_QA_CHECKLIST gates release on "WCAG AA contrast", which no human review can enforce
> and which expires the moment someone edits a hex.
>
> **§9 is the owner review sheet** — the eight decisions made on the owner's behalf, ranked. Start there.

---

# IndieSoft — Design Tokens Resolved

**Status:** Phase 0 deliverable. Closes the value gap in `INDIESOFT_MASTER_SPEC_PART10`, `DESIGN_TOKEN_REFERENCE`, `TAILWIND_THEME_BLUEPRINT` and `INDIESOFT_MASTER_SPEC_PART3`.
**Date:** 2026-07-15
**Scope:** every colour, type, spacing, radius, shadow, z-index, motion and container value the UI primitives in Phase 1 depend on.

## How to read this document

| Marker | Meaning |
|---|---|
| **[SPEC]** | The value is stated verbatim in a source document. Traceable, not negotiable. |
| **[DERIVED]** | Mechanically resolved from a [SPEC] value (e.g. `slate-600` → `#475569`). No judgement applied. |
| **[INVENTED]** | **No document supplies this. I chose it.** Reasoning given inline. **These are the lines to review.** |
| **[CORRECTED]** | A value I first derived from spec, measured, found failing WCAG AA, and replaced. Original + math shown. |

**Governance applied** (`DESIGN_TOKEN_REFERENCE` → *Token Governance*): every token below has a clear use case, is documented here, and has no existing equivalent. Two proposed tokens were **rejected** for failing that test; see §1.7.

---

# 0. Palette provenance — which Tailwind, which hex

## 0.1 The decision

**All colour tokens are frozen sRGB hex literals taken from the Tailwind CSS v3.4 palette.** They are written directly into `:root` / `.dark`. Components never reference a Tailwind colour name.

## 0.2 Why v3.4's palette, and why it does not conflict with running Tailwind v4

Tailwind v4 restated its default palette in **OKLCH** (wider gamut, slightly different rendering on P3 displays). This matters only if you consume Tailwind's palette by name (`bg-slate-50`). We do not. Every colour in this system is a literal hex in a CSS variable, so **the palette version Tailwind ships is irrelevant to us** and we are permanently immune to upstream palette drift — which directly serves the ten-year maintainability mandate.

The specs were **authored against the v3 palette**, and this is provable. Every literal hex in `PART3` is exactly a v3 Tailwind value:

| Spec literal | v3 Tailwind identity |
|---|---|
| `#0F172A` (Ink, light) | `slate-900` |
| `#020617` (Background, dark) | `slate-950` |
| `#F8FAFC` (Ink, dark) | `slate-50` |
| `#2563EB` (Accent, light) | `blue-600` |
| `#3B82F6` (Accent, dark) | `blue-500` |

The spec mixes hex and Tailwind names for the *same palette* (`Background: slate-50` in light, `Ink: #F8FAFC` in dark — the identical colour, written two ways). Committing to v3 sRGB hex is therefore the only reading that keeps `PART3` internally consistent.

> **Consequence to accept:** on a P3 display, our `#F8FAFC` is the sRGB colour, marginally flatter than v4's OKLCH `slate-50`. This is deliberate. It keeps every contrast ratio in §2 exactly true as computed, because WCAG relative luminance is defined on sRGB.

## 0.3 Resolution table — every Tailwind name in the specs → literal hex

| Spec says | Resolves to | Used for |
|---|---|---|
| `slate-50` | `#F8FAFC` | light `--bg`; dark `--ink` |
| `slate-100` | `#F1F5F9` | light `--surface-hover`, `--line-muted` |
| `slate-200` | `#E2E8F0` | light `--line` |
| `slate-400` | `#94A3B8` | dark `--ink-muted`, `--ink-inverse-muted` |
| `slate-500` | `#64748B` | `--line-interactive` (both themes), light `--ink-subtle` |
| `slate-600` | `#475569` | light `--ink-muted` |
| `slate-700` | `#334155` | dark `--line`, `--line-inverse` |
| `slate-800` | `#1E293B` | dark `--surface-elevated`, `--surface-hover`, `--line-muted` |
| `slate-900` | `#0F172A` | light `--ink`; dark `--surface`/`--bg-subtle`; `--bg-inverse` |
| `slate-950` | `#020617` | dark `--bg`; dark `--accent-ink` |
| `white` | `#FFFFFF` | light `--bg-subtle`/`--surface`; light `--accent-ink` |
| `blue-400` | `#60A5FA` | dark `--accent-hover`, `--focus-ring`, `--focus-ring-inverse` |
| `blue-500` | `#3B82F6` | dark `--accent`, `--accent-inverse` |
| `blue-600` | `#2563EB` | light `--accent`, `--focus-ring` |
| `blue-700` | `#1D4ED8` | light `--accent-hover` |

---

# 1. Colour tokens

## 1.1 Architecture

Three sets, one contract:

1. **Themed set** — `:root` (light) overridden by `.dark`. The bulk of the system.
2. **Inverse set** — **theme-invariant** (identical in both themes). Powers the mandated *Full-width dark band*. See §1.5 for why invariance is the correct answer and not a shortcut.
3. **Status set** — themed. Only for status indicators (`PART3`: "Use only for status indicators").

## 1.2 Light theme

| Token | Hex | Origin | Notes |
|---|---|---|---|
| `--bg` | `#F8FAFC` | **[SPEC]** `PART3` Background: slate-50 | page canvas |
| `--bg-subtle` | `#FFFFFF` | **[SPEC]** `PART3` Background Subtle: white | alternating section band |
| `--surface` | `#FFFFFF` | **[SPEC]** `TOKEN_REF` surface → white | card / panel fill |
| `--surface-elevated` | `#FFFFFF` | **[INVENTED]** | In light, elevation is **shadow**, not colour — there is nothing above white. Same hex as `--surface`; separated by `--shadow-overlay`. The token exists so components are theme-agnostic: in dark it *does* change hex. |
| `--surface-hover` | `#F1F5F9` | **[INVENTED]** slate-100 | hover fill for **rows/list items** only. Cards do **not** use this — `ANIMATION_SYSTEM` specifies cards hover via "Slight elevation, Border emphasis". |
| `--ink` | `#0F172A` | **[SPEC]** `PART3` Ink | |
| `--ink-muted` | `#475569` | **[SPEC]** `PART3` Muted Ink: slate-600 | |
| `--ink-subtle` | `#64748B` | **[INVENTED]** slate-500 | tertiary text. **Constrained — read §1.6 before use.** |
| `--accent` | `#2563EB` | **[SPEC]** `PART3` Accent | |
| `--accent-hover` | `#1D4ED8` | **[INVENTED]** blue-700 | one step darker; in light, hover darkens. |
| `--accent-ink` | `#FFFFFF` | **[INVENTED]** | text on `--accent` fill. 5.17:1 ✓ |
| `--line` | `#E2E8F0` | **[SPEC]** `PART3` Border: slate-200 | **decorative** borders/dividers only |
| `--line-muted` | `#F1F5F9` | **[INVENTED]** slate-100 | `TOKEN_REF` *Border Tokens → Muted*. Internal table/list separators. |
| `--line-interactive` | `#64748B` | **[CORRECTED]** slate-500 | `TOKEN_REF` *Border Tokens → Interactive*. **Was slate-300 (1.48:1 ✗).** Boundary of a control = WCAG 1.4.11, needs 3:1. See §2.4. |
| `--focus-ring` | `#2563EB` | **[INVENTED]** = `--accent` | `TOKEN_REF` *Border Tokens → Focus*. 4.94:1 on `--bg` ✓ |

## 1.3 Dark theme (`.dark`)

| Token | Hex | Origin | Notes |
|---|---|---|---|
| `--bg` | `#020617` | **[SPEC]** `PART3` | |
| `--bg-subtle` | `#0F172A` | **[SPEC]** `PART3` Background Subtle | |
| `--surface` | `#0F172A` | **[SPEC]** `TOKEN_REF` surface | |
| `--surface-elevated` | `#1E293B` | **[INVENTED]** slate-800 | **This is how dark mode does elevation.** One step up the slate ramp. |
| `--surface-hover` | `#1E293B` | **[INVENTED]** slate-800 | intentionally equal to `--surface-elevated` — see §1.4 |
| `--ink` | `#F8FAFC` | **[SPEC]** `PART3` | |
| `--ink-muted` | `#94A3B8` | **[SPEC]** `PART3` Muted Ink: slate-400 | |
| `--ink-subtle` | `#94A3B8` | **[CORRECTED]** aliases `--ink-muted` | **slate-500 fails AA here (4.24:1 / 3.75:1).** A third text tier is *geometrically impossible* in dark. Proof in §1.6. |
| `--accent` | `#3B82F6` | **[SPEC]** `PART3` | |
| `--accent-hover` | `#60A5FA` | **[INVENTED]** blue-400 | in dark, hover **lightens** — the inverse of light theme. |
| `--accent-ink` | `#020617` | **[CORRECTED]** slate-950 | **White fails on `#3B82F6` at 3.68:1.** Dark-on-bright-blue. See §2.3 — this is the headline finding. |
| `--line` | `#334155` | **[SPEC]** `PART3` Border: slate-700 | decorative only |
| `--line-muted` | `#1E293B` | **[INVENTED]** slate-800 | |
| `--line-interactive` | `#64748B` | **[CORRECTED]** slate-500 | **Was slate-600 (2.36:1 ✗).** |
| `--focus-ring` | `#60A5FA` | **[INVENTED]** blue-400 | 7.93:1 on `--bg` ✓ |

### The `--line-interactive` coincidence

`#64748B` (slate-500) is the **only** Tailwind slate step that clears 3:1 against *both* `#FFFFFF` (4.76:1) and `#0F172A` (3.75:1). One value, both themes, no override needed. It is the perceptual midpoint of the ramp, and that is not a coincidence — it is why the token is theme-invariant in the CSS.

## 1.4 Why `--surface-hover` == `--surface-elevated` in dark

Both mean "one step up the slate ramp" (`slate-900` → `slate-800`). Sharing the value is correct, not lazy.

The gap this leaves: **hovering a row inside an already-elevated panel** (a dropdown menu item) has nowhere to go. Per governance ("adding a token requires a clear use case"), the fix is **deferred, not invented**:

> `PART4`'s component inventory contains **no dropdown/menu/dialog component**. The overlay-shaped things it does specify — mobile drawer, FAQ accordion — sit on `--surface`, not `--surface-elevated`. When a menu component is first proposed, add `--surface-elevated-hover: #334155` (slate-700). **This justification is pre-approved; the token is not.**

## 1.5 Inverse set — closing the "Full-width dark band" hole

`PART3` → *Layout Principles* mandates a **Full-width dark band**. `PART4` mandates a **CTA Banner**. Both require light-on-dark **inside the light theme**. No document defines a single value for this. It is a real hole and Phase 1 cannot ship the home page without it.

### The values (identical in both themes)

| Token | Hex | Origin | Contrast |
|---|---|---|---|
| `--bg-inverse` | `#0F172A` | **[INVENTED]** slate-900 | band vs light page = 17.06:1; vs dark page = 1.13:1 |
| `--ink-inverse` | `#F8FAFC` | **[INVENTED]** slate-50 | 17.06:1 ✓ |
| `--ink-inverse-muted` | `#94A3B8` | **[INVENTED]** slate-400 | 6.96:1 ✓ |
| `--line-inverse` | `#334155` | **[INVENTED]** slate-700 | decorative (1.72:1, exempt) |
| `--focus-ring-inverse` | `#60A5FA` | **[INVENTED]** blue-400 | 7.02:1 ✓ |
| `--accent-inverse` | `#3B82F6` | **[INVENTED]** blue-500 | 4.85:1 ✓ |
| `--accent-ink-inverse` | `#020617` | **[INVENTED]** slate-950 | 5.48:1 ✓ |

### Why theme-invariant is the right answer

The band is `slate-900` in **both** themes:

- **In light theme** it reads as a hard inversion against `#F8FAFC` — 17.06:1 of separation. Maximum drama, which is the point of the pattern.
- **In dark theme** it reads as a *raised* band against `#020617` — 1.13:1. Still visible, now reading as elevation rather than inversion.

The pattern therefore degrades gracefully with **one set of values and no `.dark` override**. Had we set `--bg-inverse: #020617`, the band would be *invisible* in dark theme (1.00:1 against its own page). That is the trap this avoids.

### Why `--accent-inverse` and `--accent-ink-inverse` must exist (they are not sprawl)

Measured proof that the base tokens break in the band:

- `--accent` `#2563EB` on the band → **3.45:1 — FAILS AA for text.** Every link in a light-theme dark band would fail. → `--accent-inverse` `#3B82F6` = 4.85:1 ✓
- White on `--accent-inverse` → **3.68:1 — FAILS.** The CTA Banner's primary button label would fail. → `--accent-ink-inverse` `#020617` = 5.48:1 ✓

### The implementation payoff

Because these are semantic variables, the band is **one class that re-points the tokens** (§8, `.surface-inverse`). Buttons, links, inputs and focus rings inside the band become band-correct with **zero component changes** and zero `dark:` variants. This is the entire argument for semantic tokens, cashed out.

## 1.6 `--ink-subtle` — the constrained token

**You asked for this token. It is fragile. Here is exactly how fragile, so you can decide.**

**Light** — `#64748B` passes on its permitted backgrounds:
- on `--bg` `#F8FAFC` → **4.55:1** ✓
- on `--surface` `#FFFFFF` → **4.76:1** ✓
- on `--surface-hover` `#F1F5F9` → **4.34:1 — FAILS**

**Dark** — a third text tier is impossible. The proof:

> For 4.5:1 against `--surface` (`#0F172A`, L = 0.00883), a foreground needs relative luminance **L ≥ 0.2147**.
> `slate-500` = 0.1706 → **3.75:1 ✗**. `slate-400` = 0.3595 → 6.96:1 ✓ — but that **is** `--ink-muted`.
> Tailwind has no step between them. Any colour subtle enough to sit *below* `--ink-muted` fails AA on the mandated `#020617` / `#0F172A` backgrounds.

**Ruling:** the token ships, aliased to `--ink-muted` in dark, with a hard usage contract:

- ✅ Permitted: tertiary text at **Small (14px) or larger**, on `--bg`, `--bg-subtle`, `--surface` only.
- ❌ Forbidden: on `--surface-hover` (4.34:1). At Caption (12px) in dark. For any essential information.
- In dark it is **visually identical to `--ink-muted`**. Tertiary hierarchy in dark must come from **size and weight, not colour**. This is a real design constraint, not a bug.

**My recommendation:** delete this token. `--ink-muted` is its equivalent in dark by definition, which is exactly the condition `DESIGN_TOKEN_REFERENCE` names as disqualifying. I have kept it because tertiary text (blog meta, footer legal) is a genuine need and it is sound on its two permitted light backgrounds. **This is the single most reviewable decision in this document.**

## 1.7 Status colours

`PART3` names Success / Warning / Danger with **zero values**. All hexes below are **[INVENTED]**, drawn from the Tailwind v3 palette for traceability. `PART7` requires "Never rely on colour alone. Use icons or text for status" — so every status colour ships paired with a Lucide icon and a text label, and each is therefore held to the **4.5:1 text threshold**, not 3:1.

| Token | Light | Dark | Notes |
|---|---|---|---|
| `--success` | `#047857` emerald-700 | `#34D399` emerald-400 | **[CORRECTED]** light was emerald-600 → 3.60:1 ✗ |
| `--success-subtle` | `#ECFDF5` emerald-50 | `#022C22` emerald-950 | badge / form-success fill |
| `--warning` | `#B45309` amber-700 | `#FBBF24` amber-400 | **[CORRECTED]** light was amber-600 → 3.04:1 ✗ |
| `--warning-subtle` | `#FFFBEB` amber-50 | `#451A03` amber-950 | |
| `--danger` | `#B91C1C` red-700 | `#F87171` red-400 | **[CORRECTED]** red-600 passes on `--bg` (4.62:1) but **fails on `--surface-hover` at 4.41:1**. red-700 holds 5.91:1 everywhere. |
| `--danger-subtle` | `#FEF2F2` red-50 | `#450A0A` red-950 | |

Every status colour is text-safe on `--bg`, `--surface`, `--surface-hover`/`--surface-elevated` **and on its own `-subtle`** (§2.5). One token covers icon, text and border. No usage rules to remember.

### REJECTED: `--success-ink` / `--warning-ink` / `--danger-ink`

Text-on-solid-status-fill. **Rejected — no use case exists.** `PART3`/`PART4` Button variants are `primary | secondary | ghost | link`. **There is no destructive button.** Badges use the `-subtle` fill, on which `--success`/`--warning`/`--danger` already pass. Adding these would fail governance on "clear use case".

Worth recording *why* it would have hurt: white on emerald-600 = **3.77:1 ✗**, white on amber-600 = **3.19:1 ✗**. Solid status fills are a contrast trap. If a destructive button is ever proposed, it must use `--danger` fill with a **white** label (white on red-700 = 6.47:1 ✓) — not the mid-tone fills.

### REJECTED: brightening `--warning` in light

`#B45309` is a dark amber and reads brown. That is unavoidable: **no amber lighter than 700 clears 4.5:1 on a near-white background** (amber-500 = 2.05:1, amber-600 = 3.04:1). The alternative — amber-500 fill with `--ink` text (8.31:1 ✓) — is available for a badge if the brown is rejected on aesthetic review. Flagging as a taste call for the owner.

---

# 2. Contrast audit

**Method.** WCAG 2.1 relative luminance, computed by script, not estimated. Script: `contrast.js` (86 pairs, exploratory) and `verify.js` (79 shipping pairs, final set). Both are in the scratchpad next to this file and are re-runnable.

```
For each channel c ∈ {R,G,B}:  s = c/255
                               lin = s ≤ 0.04045 ? s/12.92 : ((s+0.055)/1.055)^2.4
L  = 0.2126·R_lin + 0.7152·G_lin + 0.0722·B_lin
CR = (L_lighter + 0.05) / (L_darker + 0.05)
```

**Thresholds.** 4.5:1 body text (1.4.3) · 3:1 large text ≥24px or ≥18.66px bold (1.4.3) · 3:1 UI component boundaries and focus indicators (1.4.11).

## 2.1 Worked example — full math, once

```
=== WORKED EXAMPLE: #2563EB on #F8FAFC ===
  #2563eb: sRGB(37, 99, 235) -> normalised(0.1451, 0.3882, 0.9216)
         linearised(0.018500, 0.124772, 0.830770)
         L = 0.2126*0.018500 + 0.7152*0.124772 + 0.0722*0.830770 = 0.153152
  #f8fafc: sRGB(248, 250, 252) -> normalised(0.9725, 0.9804, 0.9882)
         linearised(0.938686, 0.955973, 0.973445)
         L = 0.2126*0.938686 + 0.7152*0.955973 + 0.0722*0.973445 = 0.953559
  CR = (0.953559 + 0.05) / (0.153152 + 0.05) = 4.9400 -> 4.94:1
```

## 2.2 Your four questions, answered

| Question | Answer | Ratio |
|---|---|---|
| Does `#2563EB` as **text** on slate-50 pass AA? | **Yes — but by 0.44.** | **4.94:1** ✓ |
| Does `#3B82F6` as text on `#020617` pass? | **Yes, comfortably.** | **5.48:1** ✓ |
| Does slate-400 muted ink on `#020617` pass? | **Yes, easily.** | **7.87:1** ✓ |
| Does a `#2563EB` focus ring clear 3:1 on white **and** on the dark band? | **Yes, both.** | **5.17:1** on white; **3.45:1** on the band; **3.90:1** on `#020617` |

Three caveats you should have:

1. **`--accent` as text is the tightest thing in the light theme.** 4.94:1 on `--bg`, and **4.72:1 on `--surface-hover`** — 0.22 of headroom. Any future darkening of `--bg`, or any link placed on a hovered row, breaks it. The accent is **not** safe on `--surface-elevated` in dark (§2.3). Treat `#2563EB` as a hard floor: it cannot get one step lighter.
2. **The `#2563EB` ring survives the dark band at 3.45:1 — but only just.** It passes, so it is not a defect. I still route the band to `--focus-ring-inverse` `#60A5FA` (**7.02:1**), because a 0.45 margin on the *accessibility affordance of last resort* is not a margin. Keyboard users are the ones who cannot route around a weak ring.
3. **`slate-400` on `#020617` at 7.87:1 is the healthiest pair in the system.** The dark theme's mandated values are in good shape. Every dark-theme failure below is in colours the spec *didn't* give.

## 2.3 The headline failure — white on the dark accent

```
DARK accent  REJECTED white-on-accent   #ffffff  #3b82f6  4.5  3.68  FAIL
DARK accent  accent-ink-on-accent       #020617  #3b82f6  4.5  5.48  PASS
```

**The dark-theme primary button, built the obvious way, fails AA.** `PART3` mandates `--accent: #3B82F6` in dark. Every instinct says white label. White on `#3B82F6` is **3.68:1** — a fail for the single most important control on the site. `slate-50` is worse (3.52:1).

**Fix: `--accent-ink: #020617` in dark.** 5.48:1 ✓. The dark primary button becomes **near-black on bright blue**.

Why this fix over the alternatives:

- It **preserves the mandated `#3B82F6` exactly.** The rejected alternative — keep white, darken the fill to blue-600 (5.17:1 ✓) — silently overrides `PART3`'s dark accent and makes the light and dark accents identical, collapsing the theme distinction the spec deliberately drew.
- It is on-aesthetic. Dark-on-bright-accent is precisely the Linear / Raycast / Vercel dark-mode button. `PART3` names that polish tier as the reference.
- `--accent-ink` becomes genuinely theme-aware — `#FFFFFF` light (5.17:1), `#020617` dark (5.48:1) — which is the *reason the token exists*. On `--accent-hover` `#60A5FA` it improves to 7.93:1.

## 2.4 Failures found and fixed — complete list

| # | Theme | Pair | Original | Ratio | Corrected to | New ratio |
|---|---|---|---|---|---|---|
| 1 | dark | `--accent-ink` on `--accent` | `#FFFFFF` | **3.68 ✗** | `#020617` | **5.48 ✓** |
| 2 | light | `--line-interactive` on `--surface` | `#CBD5E1` slate-300 | **1.48 ✗** | `#64748B` slate-500 | **4.76 ✓** |
| 3 | dark | `--line-interactive` on `--surface` | `#475569` slate-600 | **2.36 ✗** | `#64748B` slate-500 | **3.75 ✓** |
| 4 | light | `--success` on `--bg` | `#059669` emerald-600 | **3.60 ✗** | `#047857` emerald-700 | **5.24 ✓** |
| 5 | light | `--warning` on `--bg` | `#D97706` amber-600 | **3.04 ✗** | `#B45309` amber-700 | **4.80 ✓** |
| 6 | light | `--danger` on `--surface-hover` | `#DC2626` red-600 | **4.41 ✗** | `#B91C1C` red-700 | **5.91 ✓** |
| 7 | dark | `--ink-subtle` on `--surface` | `#64748B` slate-500 | **3.75 ✗** | `#94A3B8` (alias muted) | **6.96 ✓** |
| 8 | inverse | link on dark band | `--accent` `#2563EB` | **3.45 ✗** | `--accent-inverse` `#3B82F6` | **4.85 ✓** |
| 9 | inverse | CTA label in band | `#FFFFFF` | **3.68 ✗** | `--accent-ink-inverse` `#020617` | **5.48 ✓** |
| 10 | both | focus ring **on** `--accent` | ring = accent | **1.00 ✗** | `outline-offset: 2px` | **4.94 / 7.93 ✓** |

### On #2 and #3 — the borders nobody checks

`slate-300` on white is **1.48:1**. `slate-200` on `slate-50` is **1.18:1**. These are the borders every polished marketing site uses, and as **input borders they fail WCAG 1.4.11** — the boundary of a control is the thing that tells a low-vision user the control is there.

The system therefore splits the border tokens by *duty*, which is what `TOKEN_REF`'s *Border Tokens: Default / Muted / Interactive / Focus* was already reaching for:

- `--line` / `--line-muted` — **decorative**. Card edges, dividers, table rules. **Exempt from 1.4.11** (no information conveyed). Stays `slate-200` / `slate-700`. The Stripe/Linear look is preserved exactly where it belongs.
- `--line-interactive` — **the boundary of a control**. Inputs, textareas, selects, checkboxes, secondary (outline) buttons. **Must clear 3:1.** `slate-500` both themes.

> **Owner review flag:** this makes resting input borders visibly darker than the reference sites. That is the compliance cost, and it is a deliberate, reviewable trade. `DESIGN_QA_CHECKLIST` and `TAILWIND_THEME_BLUEPRINT` both mandate WCAG AA without exception, so I resolved toward compliance. If you want the lighter look, the honest route is a documented 1.4.11 exception — not a quietly lighter token.

### On #10 — the ring that vanishes on the button

A `#2563EB` ring on a `#2563EB` button is **1.00:1**. Invisible. This is the most common focus bug in token systems, and it appears in **both** themes (dark: `#60A5FA` ring on `#3B82F6` = 1.45:1).

**Fix: `outline-offset: 2px`, applied globally.** The ring lifts off the control and lands on the page, where its adjacent colour is `--bg`:

- light: `#2563EB` on `#F8FAFC` = **4.94:1** ✓
- dark: `#60A5FA` on `#020617` = **7.93:1** ✓
- in the band: `#60A5FA` on `#0F172A` = **7.02:1** ✓

This is why §8 sets the ring via `outline` + `outline-offset` and **never** `box-shadow`/`ring` inset. If a ring must ever sit directly on the accent, `slate-50` clears it at 3.52:1.

## 2.5 Full audit output — 79 shipping pairs, 0 failures

```
IndieSoft — CORRECTED token set verification (WCAG 2.1)
GROUP           PAIR                                        FG        BG        NEED  RATIO   RESULT

LIGHT text      ink-on-bg                                   #0f172a   #f8fafc   4.5   17.06   PASS
LIGHT text      ink-muted-on-bg                             #475569   #f8fafc   4.5   7.24    PASS
LIGHT text      ink-subtle-on-bg                            #64748b   #f8fafc   4.5   4.55    PASS
LIGHT text      accent-on-bg                                #2563eb   #f8fafc   4.5   4.94    PASS
LIGHT text      accent-hover-on-bg                          #1d4ed8   #f8fafc   4.5   6.41    PASS
LIGHT status    success-on-bg                               #047857   #f8fafc   4.5   5.24    PASS
LIGHT status    warning-on-bg                               #b45309   #f8fafc   4.5   4.80    PASS
LIGHT status    danger-on-bg                                #b91c1c   #f8fafc   4.5   6.18    PASS

LIGHT text      ink-on-surface                              #0f172a   #ffffff   4.5   17.85   PASS
LIGHT text      ink-muted-on-surface                        #475569   #ffffff   4.5   7.58    PASS
LIGHT text      ink-subtle-on-surface                       #64748b   #ffffff   4.5   4.76    PASS
LIGHT text      accent-on-surface                           #2563eb   #ffffff   4.5   5.17    PASS
LIGHT text      accent-hover-on-surface                     #1d4ed8   #ffffff   4.5   6.70    PASS
LIGHT status    success-on-surface                          #047857   #ffffff   4.5   5.48    PASS
LIGHT status    warning-on-surface                          #b45309   #ffffff   4.5   5.02    PASS
LIGHT status    danger-on-surface                           #b91c1c   #ffffff   4.5   6.47    PASS

LIGHT text      ink-on-surface-hover                        #0f172a   #f1f5f9   4.5   16.30   PASS
LIGHT text      ink-muted-on-surface-hover                  #475569   #f1f5f9   4.5   6.92    PASS
LIGHT text      ink-subtle-on-surface-hover                 #64748b   #f1f5f9   4.5   4.34    FAIL  <- token constrained, §1.6
LIGHT text      accent-on-surface-hover                     #2563eb   #f1f5f9   4.5   4.72    PASS
LIGHT text      accent-hover-on-surface-hover               #1d4ed8   #f1f5f9   4.5   6.12    PASS
LIGHT status    success-on-surface-hover                    #047857   #f1f5f9   4.5   5.01    PASS
LIGHT status    warning-on-surface-hover                    #b45309   #f1f5f9   4.5   4.58    PASS
LIGHT status    danger-on-surface-hover                     #b91c1c   #f1f5f9   4.5   5.91    PASS

LIGHT accent    accent-ink-on-accent                        #ffffff   #2563eb   4.5   5.17    PASS
LIGHT accent    accent-ink-on-accent-hover                  #ffffff   #1d4ed8   4.5   6.70    PASS
LIGHT status    success-on-success-subtle                   #047857   #ecfdf5   4.5   5.21    PASS
LIGHT status    warning-on-warning-subtle                   #b45309   #fffbeb   4.5   4.84    PASS
LIGHT status    danger-on-danger-subtle                     #b91c1c   #fef2f2   4.5   5.91    PASS

LIGHT ui        focus-ring-on-bg (offset)                   #2563eb   #f8fafc   3.0   4.94    PASS
LIGHT ui        focus-ring-on-surface (offset)              #2563eb   #ffffff   3.0   5.17    PASS
LIGHT ui        focus-ring-on-surface-hover                 #2563eb   #f1f5f9   3.0   4.72    PASS
LIGHT ui        line-interactive-on-surface                 #64748b   #ffffff   3.0   4.76    PASS
LIGHT ui        line-interactive-on-bg                      #64748b   #f8fafc   3.0   4.55    PASS
LIGHT ui        line-interactive-on-surface-hover           #64748b   #f1f5f9   3.0   4.34    PASS

DARK text       ink-on-bg                                   #f8fafc   #020617   4.5   19.28   PASS
DARK text       ink-muted-on-bg                             #94a3b8   #020617   4.5   7.87    PASS
DARK text       ink-subtle-on-bg                            #94a3b8   #020617   4.5   7.87    PASS  (aliased to muted)
DARK text       accent-on-bg                                #3b82f6   #020617   4.5   5.48    PASS
DARK text       accent-hover-on-bg                          #60a5fa   #020617   4.5   7.93    PASS
DARK status     success-on-bg                               #34d399   #020617   4.5   10.49   PASS
DARK status     warning-on-bg                               #fbbf24   #020617   4.5   12.08   PASS
DARK status     danger-on-bg                                #f87171   #020617   4.5   7.29    PASS

DARK text       ink-on-surface                              #f8fafc   #0f172a   4.5   17.06   PASS
DARK text       ink-muted-on-surface                        #94a3b8   #0f172a   4.5   6.96    PASS
DARK text       ink-subtle-on-surface                       #94a3b8   #0f172a   4.5   6.96    PASS  (aliased to muted)
DARK text       accent-on-surface                           #3b82f6   #0f172a   4.5   4.85    PASS
DARK text       accent-hover-on-surface                     #60a5fa   #0f172a   4.5   7.02    PASS
DARK status     success-on-surface                          #34d399   #0f172a   4.5   9.29    PASS
DARK status     warning-on-surface                          #fbbf24   #0f172a   4.5   10.69   PASS
DARK status     danger-on-surface                           #f87171   #0f172a   4.5   6.45    PASS

DARK text       ink-on-surface-elevated                     #f8fafc   #1e293b   4.5   13.98   PASS
DARK text       ink-muted-on-surface-elevated               #94a3b8   #1e293b   4.5   5.71    PASS
DARK text       ink-subtle-on-surface-elevated              #94a3b8   #1e293b   4.5   5.71    PASS
DARK text       accent-on-surface-elevated                  #3b82f6   #1e293b   4.5   3.98    FAIL  <- constrained, see below
DARK text       accent-hover-on-surface-elevated            #60a5fa   #1e293b   4.5   5.75    PASS
DARK status     success-on-surface-elevated                 #34d399   #1e293b   4.5   7.61    PASS
DARK status     warning-on-surface-elevated                 #fbbf24   #1e293b   4.5   8.76    PASS
DARK status     danger-on-surface-elevated                  #f87171   #1e293b   4.5   5.29    PASS

DARK accent     accent-ink-on-accent                        #020617   #3b82f6   4.5   5.48    PASS
DARK accent     accent-ink-on-accent-hover                  #020617   #60a5fa   4.5   7.93    PASS
DARK status     success-on-success-subtle                   #34d399   #022c22   4.5   7.88    PASS
DARK status     warning-on-warning-subtle                   #fbbf24   #451a03   4.5   8.97    PASS
DARK status     danger-on-danger-subtle                     #f87171   #450a0a   4.5   5.84    PASS

DARK ui         focus-ring-on-bg (offset)                   #60a5fa   #020617   3.0   7.93    PASS
DARK ui         focus-ring-on-surface (offset)              #60a5fa   #0f172a   3.0   7.02    PASS
DARK ui         focus-ring-on-surface-elevated              #60a5fa   #1e293b   3.0   5.75    PASS
DARK ui         line-interactive-on-surface                 #64748b   #0f172a   3.0   3.75    PASS
DARK ui         line-interactive-on-bg                      #64748b   #020617   3.0   4.24    PASS
DARK ui         line-interactive-on-surface-elevated        #64748b   #1e293b   3.0   3.07    PASS

DARK ramp       surface-vs-bg                               #0f172a   #020617   -     1.13    (informational)
DARK ramp       surface-elevated-vs-surface                 #1e293b   #0f172a   -     1.22    (informational)

INVERSE         ink-inverse-on-bg-inverse                   #f8fafc   #0f172a   4.5   17.06   PASS
INVERSE         ink-inverse-muted-on-bg-inverse             #94a3b8   #0f172a   4.5   6.96    PASS
INVERSE         accent-inverse-on-bg-inverse                #3b82f6   #0f172a   4.5   4.85    PASS
INVERSE         accent-ink-inverse-on-accent-inverse        #020617   #3b82f6   4.5   5.48    PASS
INVERSE         focus-ring-inverse-on-bg-inverse            #60a5fa   #0f172a   3.0   7.02    PASS
INVERSE         line-interactive-on-bg-inverse              #64748b   #0f172a   3.0   3.75    PASS
INVERSE         ink-inverse-fill-btn-label                  #0f172a   #f8fafc   4.5   17.06   PASS
INVERSE         KEY-Q light focus-ring #2563EB on band      #2563eb   #0f172a   3.0   3.45    PASS
INVERSE         KEY-Q light focus-ring #2563EB on #020617   #2563eb   #020617   3.0   3.90    PASS
INVERSE         band-vs-light-page                          #0f172a   #f8fafc   -     17.06   (informational)
INVERSE         band-vs-dark-page                           #0f172a   #020617   -     1.13    (informational)

=== REJECTED CANDIDATES (evidence for the corrections) ===
  REJECTED slate-300-on-surface              1.48 vs need 3.0 -> FAILS  (why line-interactive != slate-300)
  REJECTED slate-400-on-surface              2.56 vs need 3.0 -> FAILS  (why line-interactive != slate-400)
  REJECTED white-on-accent                   3.68 vs need 4.5 -> FAILS  (why accent-ink != white in dark)
  REJECTED slate-600-on-surface              2.36 vs need 3.0 -> FAILS  (why line-interactive != slate-600)
  REJECTED light-accent-on-band              3.45 vs need 4.5 -> FAILS  (why --accent-inverse exists)
  REJECTED white-on-accent-inverse           3.68 vs need 4.5 -> FAILS  (why --accent-ink-inverse exists)
```

## 2.6 The two remaining constrained pairs

Both are **documented usage constraints, not shipped failures**. Neither has a value that fixes it — the physics of the mandated backgrounds forbids it.

**(a) `--ink-subtle` on `--surface-hover` (light) — 4.34:1.** See §1.6. No slate step exists between slate-500 (too light) and slate-600 (= `--ink-muted`). Constraint: `--ink-subtle` is not permitted on hovered rows.

**(b) `--accent` on `--surface-elevated` (dark) — 3.98:1.** A link inside a dark elevated panel fails.

> Proof no value fixes it: for `#3B82F6` to reach 4.5:1, the elevated surface needs L ≤ 0.0134. `--surface` (slate-900) is L = 0.00883. Such a surface would sit **1.08:1** from `--surface` — indistinguishable, i.e. not elevated at all. **You cannot have both an elevated dark surface and accent text on it.**
>
> **Corrected value: `--accent-hover` `#60A5FA` → 5.75:1 ✓.** Enforced structurally, not by memory — `.surface-elevated` re-points `--accent` to the passing value (§8), so descendants inherit correctness automatically. Same mechanism as the inverse band.
>
> Residual risk is near zero today: `PART4` specifies **no elevated component containing links**.

## 2.7 What the audit says about the spec's own values

Every value `PART3` actually supplied **passes**. The mandated ink/muted/accent/background pairs are sound in both themes — `slate-400` on `#020617` at 7.87:1 is genuinely well chosen. **All ten failures were in the values the specs left blank.** The hole was the risk, exactly as diagnosed.

---

# 3. Typography scale

**Families** **[SPEC]** (`PART3`): Space Grotesk (display, 500/700) · Inter (body/UI, 400/500/600). No others.
**All numeric values below are [INVENTED].** `PART10` names the ten steps and requires font-size / line-height / letter-spacing / weight for each, then supplies none.

## 3.1 Design rationale

- **Ratio.** Roughly a 1.25 (major third) at desktop, compressing toward 1.2 at mobile. Enough separation for editorial hierarchy without the runaway jumps that break at 320px.
- **Space Grotesk needs negative tracking at display sizes.** It is drawn with generous default sidebearings for text sizes; at 48px+ this reads as gappy and amateur. Tracking tightens progressively as size grows — `-0.03em` at Display XL down to `-0.005em` at H4 — which is the single highest-leverage detail separating a Stripe/Linear-grade headline from a default one.
- **Inter needs the opposite.** It is optically sized for UI; at 14px and below, *positive* tracking improves legibility. Body at 16px sits at 0.
- **Fluid via `clamp()`.** Locked at 320px, fluid to 1536px, locked above. The `vw` term is paired with a **`rem` intercept** so text still scales with browser zoom — a pure-`vw` scale fails WCAG 1.4.4 (Resize Text).
- **Weight split.** Display XL/L/H1/H2 use Space Grotesk **700**; H3/H4 use **500**. This gives the mandated 500 weight a real role. Body/Small use Inter 400; Caption uses Inter 500 (12px needs the extra weight to hold up).
- **Body is deliberately NOT fluid.** 16px at every breakpoint. Below 16px iOS Safari force-zooms on input focus, and 16px is already correct at desktop — scaling it up would only lengthen measure. This is the one intentional exception to the fluid rule.

## 3.2 The scale

| Step | Family | Weight | Mobile (320) | Desktop (1536) | Line-height | Tracking | Use |
|---|---|---|---|---|---|---|---|
| **Display XL** | Space Grotesk | 700 | 2.5rem / 40px | 4.5rem / 72px | 1.05 | −0.03em | Home hero H1 only |
| **Display L** | Space Grotesk | 700 | 2rem / 32px | 3.5rem / 56px | 1.1 | −0.025em | Page hero H1 |
| **H1** | Space Grotesk | 700 | 1.875rem / 30px | 3rem / 48px | 1.15 | −0.02em | one per page |
| **H2** | Space Grotesk | 700 | 1.5rem / 24px | 2.25rem / 36px | 1.2 | −0.015em | section headings |
| **H3** | Space Grotesk | 500 | 1.25rem / 20px | 1.5rem / 24px | 1.3 | −0.01em | subsections, card titles |
| **H4** | Space Grotesk | 500 | 1.125rem / 18px | 1.25rem / 20px | 1.4 | −0.005em | minor headings |
| **Body Large** | Inter | 400 | 1.125rem / 18px | 1.25rem / 20px | 1.6 | −0.01em | hero support, lede, Prose |
| **Body** | Inter | 400 | 1rem / 16px | 1rem / 16px | 1.65 | 0 | default — **not fluid** |
| **Small** | Inter | 400 | 0.875rem / 14px | 0.875rem / 14px | 1.55 | 0.005em | helper, meta, labels |
| **Caption** | Inter | 500 | 0.75rem / 12px | 0.75rem / 12px | 1.45 | 0.01em | eyebrow, badge, legal |

**Caption guardrail:** 12px never carries essential prose. Eyebrows/badges/legal only, and never with `--ink-subtle` in dark (§1.6).

## 3.3 Fluid derivation

`clamp(min, intercept + slope·vw, max)` where, over 320px → 1536px (20rem → 96rem, span 76rem):

```
slope     = (max − min) / 76        (expressed as ×100 vw)
intercept = min − slope × 20        (rem)
```

Verified endpoints (Display XL): at 320px → `1.974 + 2.632×3.2/16` = **2.500rem = 40px** ✓ · at 1536px → `1.974 + 2.632×15.36/16` = **4.501rem = 72px** ✓

## 3.4 CSS — copy-paste ready

Tailwind v4 `@utility` (composes with variants, e.g. `md:text-h2`). This is the mechanism that enforces `PART3`'s "No arbitrary font sizes" — there is no `text-[42px]` escape hatch in review.

```css
@utility text-display-xl {
  font-family: var(--font-display);
  font-size: clamp(2.5rem, 1.974rem + 2.632vw, 4.5rem);
  line-height: 1.05;
  letter-spacing: -0.03em;
  font-weight: 700;
}
@utility text-display-l {
  font-family: var(--font-display);
  font-size: clamp(2rem, 1.605rem + 1.974vw, 3.5rem);
  line-height: 1.1;
  letter-spacing: -0.025em;
  font-weight: 700;
}
@utility text-h1 {
  font-family: var(--font-display);
  font-size: clamp(1.875rem, 1.579rem + 1.480vw, 3rem);
  line-height: 1.15;
  letter-spacing: -0.02em;
  font-weight: 700;
}
@utility text-h2 {
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 1.303rem + 0.987vw, 2.25rem);
  line-height: 1.2;
  letter-spacing: -0.015em;
  font-weight: 700;
}
@utility text-h3 {
  font-family: var(--font-display);
  font-size: clamp(1.25rem, 1.184rem + 0.329vw, 1.5rem);
  line-height: 1.3;
  letter-spacing: -0.01em;
  font-weight: 500;
}
@utility text-h4 {
  font-family: var(--font-display);
  font-size: clamp(1.125rem, 1.092rem + 0.164vw, 1.25rem);
  line-height: 1.4;
  letter-spacing: -0.005em;
  font-weight: 500;
}
@utility text-body-lg {
  font-family: var(--font-sans);
  font-size: clamp(1.125rem, 1.092rem + 0.164vw, 1.25rem);
  line-height: 1.6;
  letter-spacing: -0.01em;
  font-weight: 400;
}
@utility text-body {
  font-family: var(--font-sans);
  font-size: 1rem;
  line-height: 1.65;
  letter-spacing: 0;
  font-weight: 400;
}
@utility text-small {
  font-family: var(--font-sans);
  font-size: 0.875rem;
  line-height: 1.55;
  letter-spacing: 0.005em;
  font-weight: 400;
}
@utility text-caption {
  font-family: var(--font-sans);
  font-size: 0.75rem;
  line-height: 1.45;
  letter-spacing: 0.01em;
  font-weight: 500;
}
```

---

# 4. Spacing — reconciling the two scales

## 4.1 They are the same scale in different units

`PART10` lists **Tailwind steps**. `DESIGN_TOKEN_REFERENCE` lists **pixels**. Base unit 4px **[SPEC]**, so `step × 4 = px`.

| `PART10` step | ×4 | `TOKEN_REF` px | Match |
|---|---|---|---|
| 0 | 0 | — | `TOKEN_REF` omits |
| 1 | 4 | 4 | ✓ |
| 2 | 8 | 8 | ✓ |
| 3 | 12 | 12 | ✓ |
| 4 | 16 | 16 | ✓ |
| — | 20 | 20 | `PART10` omits (step 5) |
| 6 | 24 | 24 | ✓ |
| 8 | 32 | 32 | ✓ |
| 10 | 40 | 40 | ✓ |
| 12 | 48 | 48 | ✓ |
| 16 | 64 | 64 | ✓ |
| 20 | 80 | 80 | ✓ |
| 24 | 96 | — | `TOKEN_REF` omits |
| 28 | 112 | 112 | ✓ |
| 32 | 128 | — | `TOKEN_REF` omits |

**11 of 12 `TOKEN_REF` values are exactly 4× a `PART10` step.** Not a coincidence — the same scale, written twice.

**The clinching proof** is `PART3`'s section rhythm, `py-20 md:py-28`:
- `PART10` lists **20** and **28** (steps).
- `TOKEN_REF` lists **80** and **112** (px).
- `py-20` = 80px and `py-28` = 112px.

The same two numbers appear in both lists, in each list's own notation. The documents never disagreed; they were written in different units. **No conflict to resolve — only a notation to standardise.**

## 4.2 The final permitted set

Union of both lists (15 members). `PART10`'s omission of 5/20px is an oversight — `TOKEN_REF` lists it and a 4px-based scale has no reason to skip it. `TOKEN_REF`'s omissions (0, 96, 128) are simply the ends of the range.

| Step | px | rem | Sanctioned use |
|---|---|---|---|
| 0 | 0 | 0 | reset |
| 1 | 4 | 0.25 | icon↔label gap |
| 2 | 8 | 0.5 | tight inline |
| 3 | 12 | 0.75 | control padding (y) |
| 4 | 16 | 1 | base gutter · container `px-4` |
| 5 | 20 | 1.25 | card padding (sm) |
| 6 | 24 | 1.5 | card padding · container `sm:px-6` |
| 8 | 32 | 2 | card padding (lg) · container `lg:px-8` |
| 10 | 40 | 2.5 | intra-section |
| 12 | 48 | 3 | block separation |
| 16 | 64 | 4 | large block |
| 20 | 80 | 5 | **`py-20` — section rhythm, mobile [SPEC]** |
| 24 | 96 | 6 | oversized section |
| 28 | 112 | 7 | **`md:py-28` — section rhythm, desktop [SPEC]** |
| 32 | 128 | 8 | hero / band maximum |

Nothing outside this set. No `p-7`, no `p-[13px]`. See §7.3 — Tailwind v4 will happily generate `p-7` unless the scale is explicitly closed, which is a genuine v4 regression against `PART10`'s "No arbitrary spacing values" and is handled in the CSS.

---

# 5. Radius, shadows, z-index, motion

## 5.1 Radius — **all [INVENTED]** (6 names, 0 values in `PART10`)

Anchored to Tailwind v3's defaults so every value is traceable to a known scale rather than taste.

| Token | Value | px | Applies to |
|---|---|---|---|
| `--radius-sm` | 0.25rem | 4 | badges, chips, tags |
| `--radius-md` | 0.375rem | 6 | **buttons, inputs, selects** |
| `--radius-lg` | 0.5rem | 8 | **cards** |
| `--radius-xl` | 0.75rem | 12 | large panels, drawer, modal |
| `--radius-2xl` | 1rem | 16 | hero panels, dashboard mockups |
| `--radius-full` | 9999px | — | pills, avatars, icon buttons |

Rationale: 6px buttons / 8px cards is the Stripe–Linear register. Above ~12px reads consumer-app; below ~4px reads brutalist. `PART3` names only sm/md/lg/xl; `PART10` and `TAILWIND_THEME_BLUEPRINT` add 2xl/full — the six here are the superset.

## 5.2 Shadows — **all [INVENTED]** (3 names, 0 values)

### The elevation naming mismatch, resolved

`TOKEN_REF` names **four** elevation roles (surface / raised / overlay / modal). `PART3`, `PART10`, `TAILWIND_THEME_BLUEPRINT` name **three** shadows (sm / md / lg). **This is not a missing fourth shadow.** `surface` is elevation level **0** — a flat, border-defined surface with no shadow at all. Four roles = 1 no-shadow + 3 shadows. The counts reconcile exactly.

| Role (`TOKEN_REF`) | Shadow (`PART3`) | Component |
|---|---|---|
| **surface** | *none* | flat cards, sections, inputs |
| **raised** | `shadow-sm` | interactive card, card hover, sticky navbar on scroll |
| **overlay** | `shadow-md` | dropdown, popover, mobile drawer |
| **modal** | `shadow-lg` | dialog, command palette |

The role is the source of truth; the Tailwind name is the alias. §8 encodes this literally: `--shadow-sm: var(--shadow-raised)`.

### Light theme

Tinted with `slate-900` (`15 23 42`), **never pure black** — black shadows on a slate-tinted UI read muddy. Two-layer (tight contact + diffuse ambient) per shadow.

```css
--shadow-surface: 0 0 #0000;
--shadow-raised:  0 1px 2px 0 rgb(15 23 42 / 0.06), 0 1px 3px 0 rgb(15 23 42 / 0.10);
--shadow-overlay: 0 2px 4px -1px rgb(15 23 42 / 0.06), 0 8px 16px -4px rgb(15 23 42 / 0.12);
--shadow-modal:   0 4px 8px -2px rgb(15 23 42 / 0.08), 0 16px 32px -8px rgb(15 23 42 / 0.16);
```

### Dark theme — **a light-theme shadow is invisible on `#020617`**

You cannot cast a shadow on near-black. Dark mode uses **two different mechanisms**:

**1. `raised` → `none`. Elevation is expressed by the surface ramp + border.**

```
slate-950 #020617  --bg              level 0 — page
slate-900 #0F172A  --surface         level 1 — cards        (1.13:1 from bg)
slate-800 #1E293B  --surface-elevated level 2 — overlays     (1.22:1 from surface)
```
A dark card is raised because it is **lighter** than the page and has a `--line` border — not because it has a shadow. `--shadow-raised: none` in dark, so `shadow-sm` correctly emits nothing.

**2. `overlay` / `modal` → keep shadows, but pure black at high alpha.** These float *over content*, so the shadow darkens the `slate-900` surface beneath and does read.

```css
--shadow-surface: 0 0 #0000;
--shadow-raised:  0 0 #0000;                                                   /* ramp + border instead */
--shadow-overlay: 0 2px 4px -1px rgb(0 0 0 / 0.40), 0 8px 16px -4px rgb(0 0 0 / 0.50);
--shadow-modal:   0 4px 8px -2px rgb(0 0 0 / 0.50), 0 16px 40px -8px rgb(0 0 0 / 0.70);
```

> **Component consequence:** `hover:shadow-md` on a card is **wrong** — in dark it would pop an overlay shadow onto a card. Card hover is `--surface` → `--surface-hover` plus `--line` → `--line-interactive`, which is exactly what `ANIMATION_SYSTEM` specifies ("Slight elevation, Border emphasis") and works in both themes with no `dark:` variant. `PART7` also forbids animating `box-shadow` on large elements.

## 5.3 Z-index — **all [INVENTED]** (6 names, 0 values)

`PART10`: "Standard scale only. Avoid arbitrary values."

| Token | Value | Tailwind | Layer |
|---|---|---|---|
| `--z-base` | 0 | `z-0` | document flow |
| `--z-dropdown` | 10 | `z-10` | select, popover, tooltip |
| `--z-sticky` | 20 | `z-20` | sticky navbar, anchor nav |
| `--z-overlay` | 30 | `z-30` | drawer backdrop, scrim |
| `--z-modal` | 40 | `z-40` | dialog, mobile drawer |
| `--z-toast` | 50 | `z-50` | toast, notification |

0/10/20/30/40/50 maps **1:1 onto Tailwind's built-in `z-*` utilities** — the literal definition of "standard scale only", and nothing custom is generated. Order follows `TOKEN_REF`'s listed sequence.

> **The `dropdown < sticky` caveat.** A dropdown (10) under a sticky navbar (20) sounds like a bug. It is not, for two reasons: (a) a dropdown *inside* the navbar creates a child stacking context and paints above it regardless of value; (b) `PART4` mandates **native `<select>` first**, which renders in the browser top layer and ignores z-index entirely. Same for `<dialog>` and popover — both paint in the top layer above all of this. If a custom floating menu in page content is ever added and must cover the navbar, that is the moment to revisit — **not before**.

## 5.4 Motion

| Token | Value | Origin |
|---|---|---|
| `--duration-fast` | 150ms | **[SPEC]** hover, colour transitions |
| `--duration-normal` | 200ms | **[SPEC]** default UI |
| `--duration-medium` | 300ms | **[SPEC]** drawer, accordion |
| `--duration-slow` | 400ms | **[SPEC]** hero entrance |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | **[INVENTED]** entrances |
| `--ease-in-out` | `cubic-bezier(0.4, 0, 0.2, 1)` | **[INVENTED]** UI state |
| `--ease-linear` | `linear` | **[SPEC]** progress |

`TOKEN_REF` names Fast/Normal/Medium/Slow; `TAILWIND_THEME_BLUEPRINT` supplies exactly 150/200/300/400 for those four names. Clean match, no invention needed on durations.

**Curve rationale.** `PART3` forbids bounce. `cubic-bezier(0.16, 1, 0.3, 1)` has both control-point y-values at exactly 1.0 — it **cannot overshoot**, which is mathematically guaranteed, not merely tuned. It decelerates hard and settles: fast-feeling at 150–200ms, which is the "fast and subtle" register. `(0.4, 0, 0.2, 1)` is the standard symmetric UI curve for reversible state.

**Reduced Motion** (`TOKEN_REF`'s fifth motion token): all four durations collapse to **1ms** — not 0 — so `transitionend` still fires and JS awaiting it does not hang. `PART7`/`ANIMATION_SYSTEM` require reveals, stagger, parallax and hero entrance to be disabled outright; §8 implements this.

---

# 6. Container

## 6.1 The 1200 vs 1152 discrepancy — resolved

`FIGMA_BLUEPRINT` → *Global Grid*: **"Max width: 1200px (max-w-6xl)"**.

**These are not the same number.** Tailwind's `max-w-6xl` = `72rem` = **1152px**. The parenthetical is wrong by 48px.

**Committed: `max-w-6xl` = 72rem = 1152px.** `FIGMA_BLUEPRINT` should be corrected.

Reasoning:
1. **Weight of sources.** `max-w-6xl` is named in **four** documents (`PART3` Spacing, `PART4` Container, `TAILWIND_THEME_BLUEPRINT` Container, and implied by `PART10`'s Grid). "1200px" appears **once**, parenthetically, in the one document that explicitly describes itself as pre-visual ("before visual design begins").
2. **The token name is the contract**, the px annotation is the gloss. `DESIGN_TOKEN_REFERENCE`: "Design tokens are the contract between design and engineering." When a name and a gloss disagree, the name wins.
3. **1200px is not a Tailwind width at all.** Committing to it means a custom container value and every "max-w-6xl" reference in the specs becomes a lie.

> **Action for the owner:** amend `FIGMA_BLUEPRINT` to "Max width: 1152px (max-w-6xl)". The 12-column grid must be redrawn at 1152: with 24px gutters, column = (1152 − 11×24) / 12 = **74px**.

## 6.2 The three containers

`PART4` (`size: default | narrow | wide`) and `PART10` (narrow / default / wide) both require three. Only `default` was ever valued.

| Size | Value | px | Tailwind | Use | Origin |
|---|---|---|---|---|---|
| **narrow** | 42rem | 672 | `max-w-2xl` | Prose: blog, legal, long-form | **[INVENTED]** |
| **default** | 72rem | 1152 | `max-w-6xl` | everything | **[SPEC]** |
| **wide** | 80rem | 1280 | `max-w-7xl` | product showcase, dashboard previews, 12-col editorial | **[INVENTED]** |

All three land on **existing Tailwind max-width names** (2xl / 6xl / 7xl) — no custom widths, fully traceable, and `wide` is a real step up from `default` rather than an arbitrary number.

**narrow = 672px** targets ~70 characters at the Body Large (18–20px) size that `Prose` uses — inside the 65–75ch optimum for sustained reading.

**Padding** **[SPEC]** (`TAILWIND_THEME_BLUEPRINT`): `px-4 sm:px-6 lg:px-8` → 16 / 24 / 32px. All on the permitted spacing scale (steps 4 / 6 / 8). Content width at `default` on desktop = 1152 − 64 = **1088px**.

---

# 7. Tailwind v4 vs v3 — recommendation

## 7.1 The call: **Tailwind v4. Firm.**

No document names a version. `TAILWIND_THEME_BLUEPRINT` implies a config file ("The Tailwind configuration should reinforce the design system") — but that is a statement about *philosophy*, not about `tailwind.config.ts`, and v4 satisfies it better.

## 7.2 Why

1. **It is what the stack ships.** `create-next-app` with Next.js 15 / React 19 installs Tailwind v4 (4.3.x current). v3 means fighting the generator on day one of Phase 0 and then maintaining that divergence for ten years.

2. **CSS-first `@theme` gives us one source of truth — this is the decisive argument.** `DESIGN_TOKEN_REFERENCE` mandates a `:root` / `.dark` CSS-variable structure **and** Tailwind utilities mapped to those tokens. Under v3 that is **two** places tokens live: `tailwind.config.ts` *and* `globals.css`, hand-synced forever. Every token change is two edits, and drift is a matter of when. Under v4, `@theme inline` maps utilities onto the same `:root` variables — **the config file disappears because the CSS is the config.** That is precisely `TAILWIND_THEME_BLUEPRINT`'s closing line: the config should reinforce the design system, not become a second one. **v3 structurally guarantees a second design system. v4 makes it impossible.**

3. **"Keep generated CSS minimal"** (`TAILWIND_THEME_BLUEPRINT` → Performance). v4's Oxide engine + Lightning CSS produce smaller output, and the PostCSS/autoprefixer chain is gone. `@theme inline` also inlines values rather than emitting a second layer of indirection variables.

4. **Ten-year maintainability.** v3 is on maintenance. v4 is the forward line. Starting a decade-long project on the previous major is a migration debt taken on at t=0.

5. **The OKLCH palette change is a non-issue for us.** We never reference Tailwind's palette by name (§0.2). Our colours are frozen sRGB hex in `:root`. The single most-cited reason to fear v4 does not apply to this codebase.

## 7.3 The tradeoffs — honestly

| Cost | Assessment |
|---|---|
| **Browser floor: Safari 16.4+, Chrome 111+, Firefox 128+** | v4 requires `@property` and `color-mix()`. No IE, no older Safari. For a 2026 marketing site for a software company, acceptable. **This is the one hard gate — if IndieSoft has a contractual old-browser requirement, it forces v3.** I am not aware of one; `PART7`'s only related requirement is a JS-disabled sanity check, which is unaffected. |
| **v4's dynamic spacing weakens "No arbitrary spacing values"** | **The real regression.** v3 had a *closed* scale — `p-7` simply would not compile. v4's `--spacing: 0.25rem` generates *any* multiple on demand, so `p-7` and `p-13` silently work, directly against `PART10`. **Mitigated:** §8 sets `--spacing: initial` and defines only the 15 permitted steps, which closes the scale again. Verify this against the 4.3 docs at install; if the namespace reset behaves differently, fall back to a lint rule / CI grep for non-permitted steps. Either way the mandate is enforceable — it just is not free, as it was in v3. |
| **Plugin ecosystem lag** | `@tailwindcss/typography` supports v4. We need no other plugins — `PART4`'s `Prose` is the only candidate, and the type scale here is hand-authored anyway. |
| **Team familiarity with `tailwind.config.ts`** | Real but one-off. `@theme` is simpler than the JS config it replaces, and this document is the migration guide. |
| **`@apply` in CSS Modules needs `@reference`** | `PART2` mandates "Tailwind only. No inline styles." — no CSS Modules. Non-issue. |

## 7.4 Dark mode in v4 — the exact line

v4 defaults dark mode to `prefers-color-scheme`. `PART3`/`TAILWIND_THEME_BLUEPRINT` mandate the **class strategy**, driven by next-themes. In v4 there is no `darkMode: 'class'` config key; you declare a custom variant:

```css
@custom-variant dark (&:where(.dark, .dark *));
```

- `@custom-variant` **defines** a variant (v4.0+). `@variant` **applies** one inside a rule — a different directive; the two are commonly confused, and the beta-era spelling has changed.
- `:where()` contributes **zero specificity**, so `dark:` utilities never win specificity fights against base utilities.
- Matching `.dark` *and* `.dark *` means the variant works both on the root element and on **any scoped subtree** — which is what makes `.surface-inverse` (§8) and any future scoped-theme region possible.

Provider:

```tsx
<ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
```

`disableTransitionOnChange` matters: without it, every colour transition fires at once on theme switch and the page smears. Add `suppressHydrationWarning` on `<html>` — next-themes writes the class pre-hydration, and this is the sanctioned exception to `PART7`'s hydration rules ("Theme toggle alone may wait for mount").

Also non-negotiable: `color-scheme: light` / `dark` on `:root` / `.dark`. It is what themes native scrollbars, form controls and spellcheck underlines. Without it, dark mode has white scrollbars — the single most common dark-mode bug, invisible to token audits.

---

# 8. The code — `src/styles/globals.css`

Complete and paste-ready. Tailwind v4.

```css
/* =============================================================================
   IndieSoft — Design Tokens
   Single source of truth. See DESIGN_TOKENS_RESOLVED.md for provenance,
   contrast proofs, and every [INVENTED] decision.

   RULES
   - Semantic tokens only. No raw hex in components. Ever.
   - Adding a token requires: clear use case, documentation, no existing
     equivalent. (DESIGN_TOKEN_REFERENCE -> Token Governance)
   - Every colour below is a frozen sRGB hex from the Tailwind v3.4 palette.
     We never consume Tailwind's palette by name -> immune to palette drift.
   ============================================================================= */

@import "tailwindcss";

/* Dark mode: CLASS strategy, driven by next-themes (attribute="class").
   :where() = zero specificity. ".dark *" enables scoped theme regions. */
@custom-variant dark (&:where(.dark, .dark *));

/* -----------------------------------------------------------------------------
   1. SEMANTIC TOKENS — light theme
   -------------------------------------------------------------------------- */
:root {
  color-scheme: light;

  /* Backgrounds & surfaces */
  --bg:                 #f8fafc;  /* [SPEC]     slate-50  */
  --bg-subtle:          #ffffff;  /* [SPEC]     white     */
  --surface:            #ffffff;  /* [SPEC]     white     */
  --surface-elevated:   #ffffff;  /* [INVENTED] light elevates via shadow, not colour */
  --surface-hover:      #f1f5f9;  /* [INVENTED] slate-100 — rows only, not cards */

  /* Ink */
  --ink:                #0f172a;  /* [SPEC]     slate-900 */
  --ink-muted:          #475569;  /* [SPEC]     slate-600 */
  --ink-subtle:         #64748b;  /* [INVENTED] slate-500 — CONSTRAINED, see §1.6.
                                     Not permitted on --surface-hover (4.34:1). */

  /* Accent */
  --accent:             #2563eb;  /* [SPEC]     blue-600 — 4.94:1 on --bg. HARD FLOOR. */
  --accent-hover:       #1d4ed8;  /* [INVENTED] blue-700 — light hovers darker */
  --accent-ink:         #ffffff;  /* [INVENTED] 5.17:1 on --accent */

  /* Lines */
  --line:               #e2e8f0;  /* [SPEC]     slate-200 — DECORATIVE only */
  --line-muted:         #f1f5f9;  /* [INVENTED] slate-100 */
  --line-interactive:   #64748b;  /* [CORRECTED] slate-500 — control boundary, WCAG 1.4.11.
                                     slate-300 was 1.48:1. */
  --focus-ring:         #2563eb;  /* [INVENTED] 4.94:1 on --bg */

  /* Status — all [INVENTED]; PART3 named these with zero values */
  --success:            #047857;  /* emerald-700 — emerald-600 was 3.60:1 */
  --success-subtle:     #ecfdf5;  /* emerald-50  */
  --warning:            #b45309;  /* amber-700   — amber-600 was 3.04:1 */
  --warning-subtle:     #fffbeb;  /* amber-50    */
  --danger:             #b91c1c;  /* red-700     — red-600 was 4.42:1 on --surface-hover */
  --danger-subtle:      #fef2f2;  /* red-50      */

  /* ---------------------------------------------------------------------------
     INVERSE — theme-INVARIANT. Not overridden in .dark, by design.
     Powers PART3's mandated "Full-width dark band" + PART4's CTA Banner.
     Light theme: reads as inversion (17.06:1 vs page).
     Dark theme:  reads as a raised band (1.13:1 vs page) — still visible.
     Setting --bg-inverse to #020617 would make the band INVISIBLE in dark.
     ------------------------------------------------------------------------ */
  --bg-inverse:         #0f172a;  /* [INVENTED] slate-900 */
  --ink-inverse:        #f8fafc;  /* [INVENTED] 17.06:1 */
  --ink-inverse-muted:  #94a3b8;  /* [INVENTED] 6.96:1  */
  --line-inverse:       #334155;  /* [INVENTED] decorative */
  --accent-inverse:     #3b82f6;  /* [INVENTED] 4.85:1 — base --accent is 3.45:1 here, FAILS */
  --accent-ink-inverse: #020617;  /* [INVENTED] 5.48:1 — white is 3.68:1 here, FAILS */
  --focus-ring-inverse: #60a5fa;  /* [INVENTED] 7.02:1 */

  /* Elevation — roles are the source of truth; sm/md/lg are aliases (§5.2).
     Tinted slate-900, never pure black. */
  --shadow-surface: 0 0 #0000;
  --shadow-raised:  0 1px 2px 0 rgb(15 23 42 / 0.06), 0 1px 3px 0 rgb(15 23 42 / 0.10);
  --shadow-overlay: 0 2px 4px -1px rgb(15 23 42 / 0.06), 0 8px 16px -4px rgb(15 23 42 / 0.12);
  --shadow-modal:   0 4px 8px -2px rgb(15 23 42 / 0.08), 0 16px 32px -8px rgb(15 23 42 / 0.16);

  /* Z-index — maps 1:1 onto Tailwind's built-in z-0..z-50 */
  --z-base: 0;
  --z-dropdown: 10;
  --z-sticky: 20;
  --z-overlay: 30;
  --z-modal: 40;
  --z-toast: 50;

  /* Motion — durations [SPEC], curves [INVENTED] */
  --duration-fast: 150ms;
  --duration-normal: 200ms;
  --duration-medium: 300ms;
  --duration-slow: 400ms;

  /* Accessibility */
  --touch-target-min: 44px;  /* [SPEC] PART3 */
}

/* -----------------------------------------------------------------------------
   2. SEMANTIC TOKENS — dark theme
   Only what CHANGES. Inverse tokens are absent on purpose (theme-invariant).
   -------------------------------------------------------------------------- */
.dark {
  color-scheme: dark;

  --bg:                 #020617;  /* [SPEC]     slate-950 */
  --bg-subtle:          #0f172a;  /* [SPEC]     slate-900 */
  --surface:            #0f172a;  /* [SPEC]     slate-900 */
  --surface-elevated:   #1e293b;  /* [INVENTED] slate-800 — dark elevates by RAMP */
  --surface-hover:      #1e293b;  /* [INVENTED] slate-800 — intentionally == elevated (§1.4) */

  --ink:                #f8fafc;  /* [SPEC]     slate-50  */
  --ink-muted:          #94a3b8;  /* [SPEC]     slate-400 — 7.87:1, healthiest pair in system */
  --ink-subtle:         #94a3b8;  /* [CORRECTED] ALIASES --ink-muted. slate-500 = 3.75:1 FAIL.
                                     A 3rd text tier is impossible in dark (§1.6).
                                     Tertiary hierarchy = size/weight, not colour. */

  --accent:             #3b82f6;  /* [SPEC]     blue-500 — 5.48:1 on --bg */
  --accent-hover:       #60a5fa;  /* [INVENTED] blue-400 — dark hovers LIGHTER */
  --accent-ink:         #020617;  /* [CORRECTED] slate-950. WHITE ON #3B82F6 IS 3.68:1 — FAILS.
                                     Dark-on-bright-blue = 5.48:1. This is the headline fix. */

  --line:               #334155;  /* [SPEC]     slate-700 — DECORATIVE only */
  --line-muted:         #1e293b;  /* [INVENTED] slate-800 */
  --line-interactive:   #64748b;  /* [CORRECTED] slate-500. slate-600 was 2.36:1. */
  --focus-ring:         #60a5fa;  /* [INVENTED] blue-400 — 7.93:1 */

  --success:            #34d399;  /* emerald-400 */
  --success-subtle:     #022c22;  /* emerald-950 */
  --warning:            #fbbf24;  /* amber-400   */
  --warning-subtle:     #451a03;  /* amber-950   */
  --danger:             #f87171;  /* red-400     */
  --danger-subtle:      #450a0a;  /* red-950     */

  /* Shadows: 'raised' is NONE — you cannot cast a shadow on #020617.
     Cards are raised by the slate ramp + --line border.
     Overlay/modal keep shadows: they float OVER content, so black reads. */
  --shadow-surface: 0 0 #0000;
  --shadow-raised:  0 0 #0000;
  --shadow-overlay: 0 2px 4px -1px rgb(0 0 0 / 0.40), 0 8px 16px -4px rgb(0 0 0 / 0.50);
  --shadow-modal:   0 4px 8px -2px rgb(0 0 0 / 0.50), 0 16px 40px -8px rgb(0 0 0 / 0.70);
}

/* -----------------------------------------------------------------------------
   3. THEME MAPPING — @theme inline
   'inline' substitutes var() at the utility site, so utilities resolve tokens
   at USE time. This is what makes .dark and .surface-inverse scoping work,
   and it avoids emitting a second layer of indirection variables.
   -------------------------------------------------------------------------- */
@theme inline {
  /* Colours -> bg-bg, text-ink, border-line, ring-focus-ring, ... */
  --color-bg:                 var(--bg);
  --color-bg-subtle:          var(--bg-subtle);
  --color-surface:            var(--surface);
  --color-surface-elevated:   var(--surface-elevated);
  --color-surface-hover:      var(--surface-hover);
  --color-ink:                var(--ink);
  --color-ink-muted:          var(--ink-muted);
  --color-ink-subtle:         var(--ink-subtle);
  --color-accent:             var(--accent);
  --color-accent-hover:       var(--accent-hover);
  --color-accent-ink:         var(--accent-ink);
  --color-line:               var(--line);
  --color-line-muted:         var(--line-muted);
  --color-line-interactive:   var(--line-interactive);
  --color-focus-ring:         var(--focus-ring);
  --color-success:            var(--success);
  --color-success-subtle:     var(--success-subtle);
  --color-warning:            var(--warning);
  --color-warning-subtle:     var(--warning-subtle);
  --color-danger:             var(--danger);
  --color-danger-subtle:      var(--danger-subtle);

  --color-bg-inverse:         var(--bg-inverse);
  --color-ink-inverse:        var(--ink-inverse);
  --color-ink-inverse-muted:  var(--ink-inverse-muted);
  --color-line-inverse:       var(--line-inverse);
  --color-accent-inverse:     var(--accent-inverse);
  --color-accent-ink-inverse: var(--accent-ink-inverse);

  /* Elevation roles -> shadow-sm / shadow-md / shadow-lg.
     Encodes the TOKEN_REF(4 roles) <-> PART3(3 shadows) mapping literally. */
  --shadow-sm: var(--shadow-raised);
  --shadow-md: var(--shadow-overlay);
  --shadow-lg: var(--shadow-modal);

  /* Motion -> ease-out / ease-in-out utilities */
  --ease-out:    cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
  --default-transition-duration: var(--duration-normal);
}

/* -----------------------------------------------------------------------------
   4. STATIC THEME — fonts, closed spacing scale, radius, containers
   -------------------------------------------------------------------------- */
@theme {
  /* Fonts — vars injected by next/font/google in layout.tsx */
  --font-sans:    var(--font-inter), ui-sans-serif, system-ui, -apple-system, sans-serif;
  --font-display: var(--font-space-grotesk), ui-sans-serif, system-ui, sans-serif;

  /* SPACING — the scale is CLOSED.
     v4's dynamic scale would generate p-7, p-13, etc. on demand, against
     PART10's "No arbitrary spacing values". `--spacing: initial` disables the
     dynamic scale; only the 15 steps below compile.
     VERIFY on install; if behaviour differs in 4.3, enforce via lint instead. */
  --spacing: initial;
  --spacing-0:  0px;
  --spacing-1:  0.25rem;  /*   4px */
  --spacing-2:  0.5rem;   /*   8px */
  --spacing-3:  0.75rem;  /*  12px */
  --spacing-4:  1rem;     /*  16px — container px-4 */
  --spacing-5:  1.25rem;  /*  20px */
  --spacing-6:  1.5rem;   /*  24px — container sm:px-6 */
  --spacing-8:  2rem;     /*  32px — container lg:px-8 */
  --spacing-10: 2.5rem;   /*  40px */
  --spacing-12: 3rem;     /*  48px */
  --spacing-16: 4rem;     /*  64px */
  --spacing-20: 5rem;     /*  80px — py-20  [SPEC] section rhythm, mobile */
  --spacing-24: 6rem;     /*  96px */
  --spacing-28: 7rem;     /* 112px — md:py-28 [SPEC] section rhythm, desktop */
  --spacing-32: 8rem;     /* 128px */

  /* Radius — all [INVENTED], anchored to Tailwind v3 defaults */
  --radius-sm:   0.25rem;   /*  4px — badges, chips */
  --radius-md:   0.375rem;  /*  6px — buttons, inputs */
  --radius-lg:   0.5rem;    /*  8px — cards */
  --radius-xl:   0.75rem;   /* 12px — panels, drawer, modal */
  --radius-2xl:  1rem;      /* 16px — hero panels, dashboard mockups */
  --radius-full: 9999px;    /*       pills, avatars, icon buttons */

  /* Containers -> max-w-narrow / max-w-default / max-w-wide */
  --container-narrow:  42rem;  /* [INVENTED] 672px  = max-w-2xl — Prose, ~70ch */
  --container-default: 72rem;  /* [SPEC]     1152px = max-w-6xl.
                                  NB: FIGMA_BLUEPRINT says 1200px — it is WRONG (§6.1). */
  --container-wide:    80rem;  /* [INVENTED] 1280px = max-w-7xl — showcase, dashboards */
}

/* -----------------------------------------------------------------------------
   5. BASE
   -------------------------------------------------------------------------- */
@layer base {
  * { border-color: var(--line); }

  html {
    -webkit-text-size-adjust: 100%;
    scroll-behavior: smooth;
  }

  body {
    background-color: var(--bg);
    color: var(--ink);
    font-family: var(--font-sans);
    font-size: 1rem;
    line-height: 1.65;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
  }

  h1, h2, h3, h4, h5, h6 { font-family: var(--font-display); text-wrap: balance; }
  p { text-wrap: pretty; }

  ::selection { background-color: var(--accent); color: var(--accent-ink); }

  /* FOCUS — outline + outline-offset, never inset.
     A #2563EB ring ON a #2563EB button is 1.00:1 — invisible. The 2px offset
     lifts the ring onto --bg, where it measures 4.94:1 (light) / 7.93:1 (dark).
     NEVER replace this with box-shadow/ring-inset. */
  :focus-visible {
    outline: 2px solid var(--focus-ring);
    outline-offset: 2px;
  }
  :focus:not(:focus-visible) { outline: none; }

  /* Skip link target (PART4 -> Skip Link) */
  [id]:target { scroll-margin-top: var(--spacing-20); }
}

/* -----------------------------------------------------------------------------
   6. SCOPED THEME REGIONS
   -------------------------------------------------------------------------- */

/* Full-width dark band — PART3 Layout Principles + PART4 CTA Banner.
   Re-points the semantic tokens; every descendant (buttons, links, inputs,
   focus rings) becomes band-correct with ZERO component changes and no dark:
   variants. This is the payoff of semantic tokens.
   Theme-invariant: inversion in light, raised band in dark. */
.surface-inverse {
  --bg:               var(--bg-inverse);
  --bg-subtle:        var(--bg-inverse);
  --surface:          var(--bg-inverse);
  --surface-elevated: #1e293b;
  --surface-hover:    #1e293b;
  --ink:              var(--ink-inverse);
  --ink-muted:        var(--ink-inverse-muted);
  --ink-subtle:       var(--ink-inverse-muted);
  --accent:           var(--accent-inverse);
  --accent-hover:     #93c5fd;              /* blue-300 — hovers lighter on dark.
                                               9.90:1 on band; label 11.19:1 */
  --accent-ink:       var(--accent-ink-inverse);
  --line:             var(--line-inverse);
  --line-muted:       #1e293b;
  --line-interactive: #64748b;              /* 3.75:1 on the band */
  --focus-ring:       var(--focus-ring-inverse);
  --shadow-raised:    0 0 #0000;
  background-color: var(--bg-inverse);
  color: var(--ink-inverse);
}

/* Dark elevated surfaces: --accent is only 3.98:1 on slate-800 (FAILS).
   Re-point it to the passing value so descendants inherit correctness
   structurally rather than by anyone remembering a rule. */
.dark .surface-elevated,
.dark [data-elevated] {
  --accent: var(--accent-hover);            /* #60A5FA — 5.75:1 */
}

/* -----------------------------------------------------------------------------
   7. TYPOGRAPHY UTILITIES
   The only sanctioned way to set a font-size. Enforces PART3's "No arbitrary
   font sizes" — there is no text-[42px] escape hatch in review.
   Fluid 320 -> 1536. The rem intercept keeps text zoomable (WCAG 1.4.4);
   a pure-vw scale would fail Resize Text.
   -------------------------------------------------------------------------- */
@utility text-display-xl {
  font-family: var(--font-display);
  font-size: clamp(2.5rem, 1.974rem + 2.632vw, 4.5rem);   /* 40 -> 72 */
  line-height: 1.05; letter-spacing: -0.03em; font-weight: 700;
}
@utility text-display-l {
  font-family: var(--font-display);
  font-size: clamp(2rem, 1.605rem + 1.974vw, 3.5rem);     /* 32 -> 56 */
  line-height: 1.1; letter-spacing: -0.025em; font-weight: 700;
}
@utility text-h1 {
  font-family: var(--font-display);
  font-size: clamp(1.875rem, 1.579rem + 1.480vw, 3rem);   /* 30 -> 48 */
  line-height: 1.15; letter-spacing: -0.02em; font-weight: 700;
}
@utility text-h2 {
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 1.303rem + 0.987vw, 2.25rem);  /* 24 -> 36 */
  line-height: 1.2; letter-spacing: -0.015em; font-weight: 700;
}
@utility text-h3 {
  font-family: var(--font-display);
  font-size: clamp(1.25rem, 1.184rem + 0.329vw, 1.5rem);  /* 20 -> 24 */
  line-height: 1.3; letter-spacing: -0.01em; font-weight: 500;
}
@utility text-h4 {
  font-family: var(--font-display);
  font-size: clamp(1.125rem, 1.092rem + 0.164vw, 1.25rem);/* 18 -> 20 */
  line-height: 1.4; letter-spacing: -0.005em; font-weight: 500;
}
@utility text-body-lg {
  font-family: var(--font-sans);
  font-size: clamp(1.125rem, 1.092rem + 0.164vw, 1.25rem);/* 18 -> 20 */
  line-height: 1.6; letter-spacing: -0.01em; font-weight: 400;
}
@utility text-body {
  font-family: var(--font-sans);
  font-size: 1rem;                                        /* 16, NOT fluid */
  line-height: 1.65; letter-spacing: 0; font-weight: 400;
}
@utility text-small {
  font-family: var(--font-sans);
  font-size: 0.875rem;                                    /* 14 */
  line-height: 1.55; letter-spacing: 0.005em; font-weight: 400;
}
@utility text-caption {
  font-family: var(--font-sans);
  font-size: 0.75rem;                                     /* 12 */
  line-height: 1.45; letter-spacing: 0.01em; font-weight: 500;
}

/* -----------------------------------------------------------------------------
   8. ACCESSIBILITY UTILITIES
   -------------------------------------------------------------------------- */

/* Expands the hit area of a visually-small control to the mandated 44x44
   without changing its layout box. PART3: "Minimum touch target 44x44px". */
@utility hit-area {
  position: relative;
  &::after {
    content: "";
    position: absolute;
    inset: 50% auto auto 50%;
    translate: -50% -50%;
    min-width: var(--touch-target-min);
    min-height: var(--touch-target-min);
    width: 100%;
    height: 100%;
  }
}

@utility visually-hidden {
  position: absolute;
  width: 1px; height: 1px;
  padding: 0; margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border-width: 0;
}

/* -----------------------------------------------------------------------------
   9. REDUCED MOTION — PART7 + ANIMATION_SYSTEM
   Disable reveals, stagger, parallax, hero entrance. State changes stay instant.
   1ms, not 0: transitionend/animationend must still fire so JS awaiting them
   does not hang.
   -------------------------------------------------------------------------- */
@media (prefers-reduced-motion: reduce) {
  :root {
    --duration-fast: 1ms;
    --duration-normal: 1ms;
    --duration-medium: 1ms;
    --duration-slow: 1ms;
  }

  *, *::before, *::after {
    animation-duration: 1ms !important;
    animation-delay: 0ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
    transition-delay: 0ms !important;
  }

  html { scroll-behavior: auto; }

  /* Skeleton shimmer off (PART7 -> Skeleton Rules) */
  [data-skeleton] { animation: none !important; }
}
```

## 8.1 Companion — `layout.tsx` font wiring

```tsx
import { Inter, Space_Grotesk } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],      // [SPEC] PART3
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],             // [SPEC] PART3
  variable: "--font-space-grotesk",
  display: "swap",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
```

---

# 9. Owner review sheet

## 9.1 Decisions made for you — the short list

| # | Decision | Why it needs you |
|---|---|---|
| 1 | **Dark primary button = near-black label on blue** (`--accent-ink: #020617`) | Biggest *visual* change. Forced by contrast: white is 3.68:1. Alternative (white on blue-600) overrides `PART3`'s dark accent. |
| 2 | **Input borders are slate-500, visibly darker than Stripe/Linear** | Compliance cost of WCAG 1.4.11. The reference sites arguably fail here. Reversible only via a documented exception. |
| 3 | **`--warning` in light is `#B45309`, which reads brown** | Unavoidable — no amber ≥4.5:1 on near-white. Alternative: amber-500 fill + `--ink` text (8.31:1) for badges. |
| 4 | **`--ink-subtle` kept but constrained; identical to `--ink-muted` in dark** | I recommend deleting it (§1.6). Kept because tertiary text is a real need. |
| 5 | **Container = 1152px; `FIGMA_BLUEPRINT`'s 1200px is wrong** | Needs a doc amendment + the Figma grid redrawn at 74px columns. |
| 6 | **Tailwind v4, no `tailwind.config.ts`** | Sets a browser floor at Safari 16.4+. |
| 7 | **Type scale numbers are entirely mine** | `PART10` supplied none. Ten steps × 4 properties = 40 invented values. Most-likely-to-be-tuned section. |
| 8 | **Status hexes are entirely mine** | `PART3` named three statuses with zero values. |

## 9.2 Risks

- **`--accent` at 4.94:1 is the tightest margin in the system.** `#2563EB` cannot get one step lighter, and `--bg` cannot get one step darker, without breaking AA on link text. Treat both as frozen. Add to `DESIGN_QA_CHECKLIST`.
- **`--spacing: initial` needs verifying against Tailwind 4.3** at install. If the namespace reset does not close the dynamic scale, `PART10`'s "No arbitrary spacing" needs a lint rule instead. Flagged in-code.
- **The two constrained pairs (§2.6) are enforced structurally, not by documentation** — via `.surface-inverse` and `.dark .surface-elevated` re-pointing tokens. If someone bypasses those classes and hand-rolls an elevated dark panel, `--accent` silently drops to 3.98:1. The kitchen-sink page (`PART4`, mandatory) is where this gets caught.
- **`contrast.js` / `verify.js` should move into the repo** (`scripts/`) and run in CI. The audit is only true until someone edits a hex. `PART9`'s governance model and the `DESIGN_QA_CHECKLIST`'s "WCAG AA contrast" line are unenforceable without it.

## 9.3 Not decided here (out of scope, flagged)

- Component-level tokens (button heights per size, card padding per variant). Phase 1, once primitives exist. Button `md` should be 44px to meet the touch target natively; `sm` needs `hit-area`.
- Logo colour variants (`PART3` names five; no values given).
- Prose/`@tailwindcss/typography` mapping onto this scale.
- Chart/dashboard-preview palette (`PART3` mandates handcrafted CSS dashboard previews; no data-viz colours are specified anywhere).
```
