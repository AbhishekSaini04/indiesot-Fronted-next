# CONTINUE.md

Handoff after the Phase 1 primitives landed. **Phase 1 is PARTIAL, not complete** — 13 of the
19 primitives PART4 mandates. The working tree is clean, all three gates pass, and nothing is
half-written: every shipped component is done, in all variants and states, in both themes.

Delete this file once Phase 1 closes.

---

## What just landed

Commit — `feat(ui): add design system primitives and kitchen sink reference page`

| Gate | Result |
| --- | --- |
| `npm run build` | ✅ exit 0 — `/` **103 kB**, `/dev/kitchen-sink` **109 kB** First Load JS |
| `npm run lint` | ✅ exit 0 |
| `npx tsc --noEmit` | ✅ exit 0 |

**Read PROGRESS.md § "Phase 1 — Design System" first.** It carries the seven deviations, the
component tokens this phase decided (button heights, card padding, the elevation mapping, the
badge status palette), and the verification record. The rest of this file is only what is left.

Shipped: `ui/` — `container` `section` `eyebrow` `heading` `button` `icon-button` `badge` `card`
`prose` `skip-link` `theme-toggle`. `forms/` — `input` `select` `textarea` + `field-styles.ts`.
`layout/theme-provider.tsx` (pulled forward from Phase 2, owner-approved — Phase 2 now consumes
it, does not author it). `hooks/use-mounted.ts`. `app/dev/kitchen-sink/` + `sections/*.tsx` ×7.

---

## Remaining work — close Phase 1

Read only: `IMPLEMENTATION_PLAN.md` §12 (inventory — authoritative, starts line 1620),
`INDIESOFT_MASTER_SPEC_PART4_UI_Component_Library.md`. The plan is ~500 KB — **do not read it
whole**; grep for the section and read the line range.

### The six outstanding primitives

The task brief scoped Phase 1 to twelve; PART4 mandates ~19. The remainder are not padding —
`Breadcrumb` is a Phase 4 exit dependency, `JsonLd` a Phase 9 one, `FormField` a Phase 6/7 one.

| Directory | Files |
| --- | --- |
| `components/ui/` | `divider.tsx` `visually-hidden.tsx` `json-ld.tsx` `scroll-progress.tsx` |
| `components/forms/` | `checkbox.tsx` `form-field.tsx` |
| `components/layout/` | `breadcrumb.tsx` (chrome, not a content primitive) |

Plus the `DashboardPreview` kit (`components/products/preview/*`) — §12.10 treats it as a
first-class design-system component, not page decoration.

### Support files still owed

- `src/utils/serialize-json-ld.ts` — escapes `< > & U+2028 U+2029` to `\uXXXX`. Implementation
  is in the plan at §23.2 (~line 4122). **Write U+2028/U+2029 as escape sequences, never
  literals** — a literal U+2028 in a regex is a SyntaxError.
- `src/types/json-ld.ts` — six hand-rolled interfaces + three shared sub-objects. schema-dts is
  rejected.
- `src/hooks/use-scroll-progress.ts`.
- `src/constants/z-index.ts`, `motion.ts`, `icons.ts` — **only if a real consumer appears.**
  Still none. `globals.css` already holds these values; a JS copy with no consumer is the
  "second design system" the blueprint forbids.

### Add each new primitive to the kitchen sink

Non-negotiable — PART4 says *"Render every primitive"*, and with automated testing deferred this
page is the only visual regression mechanism the Phase 10/11 audits have. Add one
`sections/*-specimens.tsx` and one `SECTIONS` row in `page.tsx`; the light/dark pane frame is
already built and renders your specimens in both themes automatically.

### Exit criteria still unmet

- The six primitives above, each in the kitchen sink.
- **44×44 verified with the DevTools overlay at 320px.** `hit-area` is applied and present in
  the markup on all 10 `sm` controls, but the overlay check itself needs a browser session.
- **Focus ring clears 3:1 on every surface it can sit on** — `--bg`, `--surface`, `--accent`,
  the dark band. The token layer's own arithmetic says it does; unverified in a browser.
- Re-record `/dev/kitchen-sink` First Load JS in PROGRESS.md once the remaining sections land.

---

## Things that will bite you

Most of these cost real time this phase. They are not hypothetical.

- **The closed spacing scale fails SILENTLY.** `w-64` compiled to nothing, the build exited 0,
  and the cards had no width — found by grepping the built CSS, not by any gate. After adding a
  component, check your utilities actually emitted:
  ```bash
  CSS=$(ls -t .next/static/css/*.css | head -1); grep -o '\.w-64{[^}]*}' "$CSS"
  ```
  The scale is 0 1 2 3 4 5 6 8 10 12 16 20 24 28 32. **If you need a value that isn't there,
  that is the design system telling you something** — usually that the parent should be a grid.
- **44px is not on the scale, and should not be.** It is `--touch-target-min`. Name the token:
  `h-(--touch-target-min)`. The `(--token)` shorthand compiles — verified in the emitted CSS.
- **`cn()` takes a flat variadic list of scalars only.** `cn(['a','b'])` and `cn({a:true})` do
  **not** work (ADR-003). There is no `tailwind-merge`. A caller needing to override padding
  wants a prop, not a merge library — see `card.tsx`'s note.
- **Never `hover:shadow-md` on a card.** It pops an overlay shadow onto a card in dark, where
  `raised` is deliberately `none`. Card hover is a colour change only (ADR-008).
- **Never replace the focus ring with an inset `box-shadow`/`ring`.** A `#2563EB` ring on a
  `#2563EB` button is 1.00:1 — invisible. globals.css §5 handles `:focus-visible` globally with
  `outline` + `outline-offset`; no component should set focus styles at all.
- **Form borders are `--line-interactive`, never `--line`.** `--line` is decorative and measures
  1.48:1. Consume `forms/field-styles.ts` rather than restating the chain.
- **No raw hex, anywhere** — lint rule F9 fails the build.
- **Two custom-utility classes in one arbitrary variant is a coin flip.** `[&_p]:text-body` and
  `[&_p]:text-body-lg` both emit and CSS source order picks the winner. `prose.tsx` builds its
  body styles per-size for exactly this reason — don't "simplify" it to base + override.
- **`.light` is now a scoped region alongside `.dark`.** Use it if you need to force a theme on
  a subtree; that is what the kitchen sink panes do.
- **`use-mounted` has exactly one sanctioned call site** — `theme-toggle.tsx`. It is PART7's
  single hydration exemption, not a general escape hatch. Anywhere else means the component is
  reading browser state it should have received as a prop.
- **The `Icon` type is the lucide component itself**, not a name string (ADR-014). Unchanged —
  lucide-react 1.24.0 exports no name union, and a hand-rolled record would import the whole
  pack and defeat tree-shaking.
- `npm run build` needs `NEXT_PUBLIC_SITE_URL`. `.env.local` exists locally (gitignored); a
  fresh clone must create it from `.env.example`.

---

## Owner questions that touch Phase 1

- **OQ-3 — still unratified, and now shipping.** `--accent-ink: #020617`: the dark primary
  button carries a near-black label on blue, because white is 3.68:1 and fails AA. This is the
  most visible design decision in the system and it is live in every primary Button on
  `/dev/kitchen-sink`. **Look at the dark pane and confirm it.** See DESIGN.md §9.1.
- **OQ-2** (footer columns) lands in Phase 2, not here.

---

## Do not begin Phase 2 until Phase 1 closes

Phase 2 is the application shell — Navbar, mobile drawer, Footer, error and not-found pages.
`ThemeProvider` is already built and mounted in the root layout; Phase 2 consumes it.
`IMPLEMENTATION_ORDER.md`: *"Never skip ahead. Each phase must pass all quality gates before
moving to the next."*
