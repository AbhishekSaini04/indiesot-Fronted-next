# CONTINUE.md

Handoff written because context ran low after Phase 0. **Phase 0 is complete and committed**
(`ddb2055`); the working tree is clean and all three gates pass. Phase 1 was not started — no
partial work is left behind.

Delete this file once Phase 1 is committed.

---

## Completed work — Phase 0 ✅

Commit `ddb2055` — `build(setup): scaffold Next.js 15 app with strict TypeScript, design tokens and repository interfaces`

| Gate | Result |
| --- | --- |
| `npm run build` | ✅ exit 0 — `/` at **103 kB** First Load JS, CSS 27 kB |
| `npm run lint` | ✅ exit 0 — 38 files |
| `npm run typecheck` | ✅ exit 0 |

What exists now:

- **Toolchain, exact pins** — Next 15.5.20, React 19.2.7, TS 5.9.3 strict, Tailwind 4.3.2
  (CSS-first, no `tailwind.config.ts`), ESLint 9 flat config, next-themes 0.4.6,
  lucide-react 1.24.0, server-only, Prettier. `.npmrc` sets `save-exact=true`.
- **`src/styles/globals.css`** — the complete token layer: light/dark semantic tokens, the
  theme-invariant inverse set (`.surface-inverse`), the `.dark .surface-elevated` accent
  re-point, elevation roles, closed spacing scale, radius, containers, the 10 fluid type
  utilities, `hit-area`, `visually-hidden`, focus ring, reduced-motion block.
- **`src/types/*`** — 13 files + barrel. **`src/constants/`** — `routes.ts`, `product-status.ts`.
  **`src/utils/cn.ts`**. **`src/lib/`** — `site.ts`, `url.ts`, `metadata.ts`, `fonts.ts`,
  `repositories/` (4 mocks + composition root).
- **`src/content/*`** — seven array-shaped files, empty and typed, plus `navigation.ts` and
  `cta.ts`.
- **`src/app/layout.tsx`** (fonts, `metadataBase`, title template/default,
  `suppressHydrationWarning`) and **`src/app/page.tsx`** (site identity from `SITE`;
  **Phase 3 replaces it entirely**).
- **Docs** — README.md, PROGRESS.md, INTEGRATION.md written; ADR log (ADR-000…ADR-015)
  appended to the existing DESIGN.md. `.github/workflows/ci.yml`.

Read **PROGRESS.md** first: it carries the seven plan deviations, the deferred-file table, and
the nine open owner questions with their blocking phase.

---

## Remaining work — Phase 1: Design System

Read only: `IMPLEMENTATION_PLAN.md` (§11 component tree, **§12 component inventory — the
authoritative one**), `INDIESOFT_MASTER_SPEC_PART3_Design_System.md`,
`INDIESOFT_MASTER_SPEC_PART4_UI_Component_Library.md`, `TAILWIND_THEME_BLUEPRINT.md`.

`IMPLEMENTATION_PLAN.md` is ~500 KB — **do not read it whole**. Grep for the section, then read
the line range. §12 starts at line 1620; §8.3's annotated component tree is at line 822.

### Build these 19 primitives

The phase list names 12; PART4 mandates ~19. The extra seven are not padding — `Breadcrumb` is a
Phase 4 exit dependency, `JsonLd` a Phase 9 one, `Form Field` a Phase 6/7 one.

| Directory | Files |
| --- | --- |
| `components/ui/` | `container.tsx` `section.tsx` `heading.tsx` `button.tsx` `icon-button.tsx` `badge.tsx` `card.tsx` `divider.tsx` `prose.tsx` `skip-link.tsx` `visually-hidden.tsx` `scroll-progress.tsx` `json-ld.tsx` `theme-toggle.tsx` |
| `components/forms/` | `input.tsx` `select.tsx` `textarea.tsx` `checkbox.tsx` `form-field.tsx` |
| `components/layout/` | `breadcrumb.tsx` (chrome, not a content primitive) |

Plus the `DashboardPreview` kit (`components/products/preview/*`) — §27 R2 treats it as a
first-class design-system component, not page decoration.

### Support files Phase 1 also lands

- `src/utils/serialize-json-ld.ts` — escapes `< > & U+2028 U+2029` to `\uXXXX`. Full
  implementation is in the plan at §23.2 (line ~4122). **Write U+2028/U+2029 as escape
  sequences, never literals** — a literal U+2028 in a regex is a SyntaxError.
- `src/types/json-ld.ts` — six hand-rolled interfaces (schema-dts is rejected).
- `src/hooks/use-mounted.ts` (ThemeToggle only), `src/hooks/use-scroll-progress.ts`.
- `src/constants/z-index.ts`, `motion.ts`, `icons.ts` — **only if a real consumer appears**.
  They were deferred in Phase 0 precisely because `globals.css` already holds these values and a
  JS copy with no consumer is the "second design system" the blueprint forbids.

### `/dev/kitchen-sink`

Mandatory. Compose from `app/dev/kitchen-sink/sections/*.tsx` — one file is impossible under
the ~300-line rule. Must render **every** primitive, variant and state: `default, hover, active,
focus-visible, disabled, loading` plus `Loading / Empty / Error`. With all automated testing
deferred, this page is the project's only visual regression mechanism and the Phase 10/11 audits
depend on it. Give it `robots: { index: false, follow: false }` via `buildMetadata({ index: false })`.

### Exit criteria (beyond the global gate)

- Every primitive rendered in light **and** dark, all variants, all states.
- Keyboard accessible.
- 44×44 touch targets verified with the DevTools overlay at 320 px (`hit-area` exists for this).
- Focus ring clears 3:1 on every surface it can sit on: `--bg`, `--surface`, `--accent`, the dark band.
- Record `/dev/kitchen-sink` First Load JS in PROGRESS.md.

Closing commit: `feat(ui): add design system primitives and kitchen sink reference page`

---

## Next files to edit, in order

1. `src/components/ui/container.tsx` — `size: default | narrow | wide`, `as`. The `max-w-*`
   utilities already exist (`max-w-default` = 72rem = 1152 px). **FIGMA_BLUEPRINT's 1200 px is
   an arithmetic error** — do not "fix" the container to match it.
2. `src/components/ui/section.tsx` — `background`, `padding`, `id`, `className`. Section rhythm
   is `py-20` / `md:py-28` (both in the closed spacing scale).
3. `src/components/ui/heading.tsx` — `level`, `eyebrow`, `subtitle`, `align`. Must use the
   `text-h1`…`text-h4` utilities; **there is no other sanctioned way to set a font size**.
4. `src/components/ui/button.tsx` — `primary|secondary|ghost|link` × `sm|md|lg`. Renders
   `<button>` or `<a>`. **Server component** — a caller needing `onClick` is itself the client.
   `md` height should be 44 px to meet the touch target natively; `sm` needs `hit-area`.
5. `src/components/ui/card.tsx` — the one place the elevation mapping lives (ADR-008).
6. …then the rest of the table above, kitchen sink last.

### Things that will bite you

- **`cn()` takes a flat variadic list of scalars only.** `cn(['a','b'])` and `cn({a:true})` do
  **not** work (ADR-003). There is no `tailwind-merge` — if a caller needs to override padding,
  the answer is a `size` prop, not a merge library.
- **Never `hover:shadow-md` on a card.** It pops an overlay shadow onto a card in dark, where
  `raised` is deliberately `none`. Card hover is `--surface` → `--surface-hover` plus `--line` →
  `--line-interactive` (ADR-008).
- **Never replace the focus ring with an inset `box-shadow`/`ring`.** A `#2563EB` ring on a
  `#2563EB` button is 1.00:1 — invisible. `outline` + `outline-offset: 2px` lifts it onto `--bg`.
- **No raw hex, anywhere** — lint rule F9 fails the build. Use semantic tokens only.
- **`p-7` will not compile.** The spacing scale is closed to 15 steps (verified against 4.3.2).
  If you need a value that isn't there, that is the design system telling you something.
- **ThemeToggle is the one sanctioned `use-mounted` call site.** It needs next-themes, but the
  **ThemeProvider is a Phase 2 deliverable** — decide whether to pull the provider forward or
  land ThemeToggle's markup now and wire it in Phase 2. `suppressHydrationWarning` is already on
  `<html>`.
- **The `Icon` type is the lucide component itself**, not a name string (ADR-014). Phase 1 is the
  right moment to revisit that if the icon primitives make a name union tractable.
- `npm run build` needs `NEXT_PUBLIC_SITE_URL`. `.env.local` exists locally (gitignored) with
  `http://localhost:3000`; a fresh clone must create it from `.env.example`.

### Owner questions that touch Phase 1

- **OQ-3** — confirm `--accent-ink: #020617` (dark primary button carries a near-black label on
  blue, because white is 3.68:1 and fails AA). This is the most visible design decision in the
  system and it is unratified. See DESIGN.md §9.1.
- Component-level tokens (button heights per size, card padding per variant) were explicitly
  left out of scope by the token work and are Phase 1's to decide.
