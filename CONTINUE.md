# CONTINUE.md

**Phase 1 is complete and committed.** All 19 primitives PART4 mandates, plus the
DashboardPreview kit, each rendered in `/dev/kitchen-sink` in both themes. The working tree is
clean and all three gates pass.

**Phase 2 (Application Shell) has not been started.** Nothing is half-written.

Delete this file once Phase 2 is committed.

---

## State

| Gate | Result |
| --- | --- |
| `npm run build` | ✅ exit 0 — `/` **103 kB**, `/dev/kitchen-sink` **109 kB** First Load JS |
| `npm run lint` | ✅ exit 0 |
| `npx tsc --noEmit` | ✅ exit 0 |
| `npx prettier --check .` | ✅ clean |

**Read PROGRESS.md § "Phase 1 — Design System" first.** It carries the fourteen deviations, the
component tokens Phase 1 decided, the full verification record, and the browser-verification gap
below. This file is only what comes next and what will bite you.

Client budget: **9 slots, 3 used** (`ThemeProvider`, `ThemeToggle`, `ScrollProgress`).

---

## Browser verification — owed, and NOT done

Phase 1 verified everything that can be verified from emitted HTML and CSS, which is more than
it sounds (see PROGRESS.md — it caught two real bugs that all three gates missed). What it could
not do is look at the page. **These are not ticked and must not be reported as done.**

- **44×44 touch targets with the DevTools overlay at 320px.** `hit-area` is present in the
  markup on all 10 `sm` controls and `md` resolves to `--touch-target-min` in the emitted CSS.
  The overlay has not been run.
- **Focus ring 3:1 on every surface it can sit on** — `--bg`, `--surface`, `--accent`, the dark
  band. The token arithmetic says it passes and `outline-offset: 2px` is in the CSS. Not
  measured.
- **Responsive recomposition at 320 / 375 / 768 / 1024 / 1280 / 1536.** `Container`, `Section`,
  `PreviewSidebar` (hidden below `sm`) and the preview charts cannot be judged from markup.
- **Zero console errors / hydration warnings at runtime.** React logs mismatches to the browser
  console only — never to the server log or the build.
- **Visual appearance of DashboardPreview / Checkbox / Divider in both themes.** Rendered and
  structurally verified; nobody has looked at them.
- **Google Rich Results Test.** Blocked on OQ-4 (no public URL). The escaping half is verified by
  parsing the real emitted bytes.

Open `/dev/kitchen-sink`, toggle the theme, Tab through it, and drag the window to 320px. That
discharges all but the last.

---

## Next — Phase 2, Application Shell

`IMPLEMENTATION_ORDER.md` Phase 2. Read only: `IMPLEMENTATION_PLAN.md` §11.1 (root layout),
§12.3 (`layout/` inventory — authoritative), §13.2 (the client table), §20.1 (`<dialog>` ruling),
`INDIESOFT_MASTER_SPEC_PART4` (Layout Components), `PART3` (Navigation, Footer). The plan is
~500 KB — **do not read it whole**; grep for the section and read the line range.

Build: root layout · Navbar · mobile drawer · Footer · theme provider · error page · not-found.
Exit criterion: navigation works across all breakpoints.

Things already decided, so you do not re-litigate them:

- **`ThemeProvider` already exists and is already mounted** in the root layout
  (`components/layout/theme-provider.tsx`). Phase 2 consumes it; it does not author it.
- **Navbar splits four ways** and the split is a client-boundary decision first, a line-count one
  second: `sticky-header` (client, scroll), `nav-links` (client, `usePathname`), `mobile-drawer`
  (client, focus trap), `navbar` (**server shell**). Any PR that imports a server component
  *into* a client component instead of passing it as `children` has broken the pattern that keeps
  the whole navbar off the client bundle.
- **Try native `<dialog>` + `showModal()` for the drawer first** (§20.1). It gives focus trap,
  Escape, backdrop and scroll lock from the browser and deletes `use-focus-trap` outright. Fall
  back to `div` + a hand-rolled trap only if the slide animation proves impractical, and record
  an ADR either way.
- **Footer is four columns** — Company / Products / Resources / Legal, `/services` inside Company
  (ADR-016). It is data-driven from `content/navigation.ts`, so OQ-2 is a content edit, not a
  rework. A column renders only when it has links, which is what keeps the Legal column from
  shipping dead links before Phase 7.
- **`app/error.tsx` must be `"use client"`** — a Next framework constraint, not a design choice,
  and not counted against the client budget. Keep it a ~15-line shell that renders the Server
  Component `ErrorState`'s markup.
- **`Divider` and `VisuallyHidden` are built** and are what the Footer and Navbar want.
- `SITE.foundedYear` is `0` — a deliberate sentinel that renders visibly wrong rather than
  plausibly wrong. The footer copyright is blocked on **OQ-5**.

---

## Things that will bite you

Every one of these cost real time. None is hypothetical.

- **The closed spacing scale fails SILENTLY.** An off-scale utility drops out of the CSS and the
  build still exits 0. `w-64` did exactly this in Phase 1 — cards rendered with no width and all
  three gates passed. The scale is `0 1 2 3 4 5 6 8 10 12 16 20 24 28 32`. After adding a
  component, sweep it:
  ```bash
  ALLOWED=" 0 1 2 3 4 5 6 8 10 12 16 20 24 28 32 "
  grep -rhoE '\b(p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|gap|w|h|size|min-w|min-h|max-w|max-h|top|right|bottom|left|inset|scroll-mt)-[0-9]+\b' src/components src/app \
    | sort -u | while read -r u; do n="${u##*-}"; case "$ALLOWED" in *" $n "*) ;; *) echo "OFF-SCALE: $u";; esac; done
  ```
  **If you need a value that isn't there, that is the design system telling you something** —
  usually that the parent should be a grid.
- **44px is not on the scale and should not be.** It is `--touch-target-min`. Name the token:
  `h-(--touch-target-min)` / `size-(--touch-target-min)`. The `(--token)` shorthand compiles —
  verified in the emitted CSS.
- **Verify the CSS actually emitted, not just that the build passed.** Same for markup: parse it.
  Phase 1's two real bugs (`w-64`, and literal U+2028s in the serializer) were both invisible to
  `build`/`lint`/`tsc`.
- **`cn()` takes a flat variadic list of scalars only.** `cn(['a','b'])` and `cn({a:true})` do
  **not** work (ADR-003). There is no `tailwind-merge`. A caller needing to override padding wants
  a prop, not a merge library.
- **Never `hover:shadow-md` on a card.** It pops an overlay shadow onto a card in dark, where
  `raised` is deliberately `none`. Card hover is a colour change only (ADR-008).
- **Never set focus styles on a component.** globals.css §5 handles `:focus-visible` globally with
  `outline` + `outline-offset: 2px`. An inset ring on a `#2563EB` button is 1.00:1 — invisible.
- **Form borders are `--line-interactive`, never `--line`.** `--line` is decorative (1.48:1).
  Consume `forms/field-styles.ts` rather than restating the chain.
- **`aria-describedby` on a wrapper is inert.** It only announces on the focusable element itself.
  `FormField` clones it onto the control for exactly this reason — do not "simplify" that away.
- **No raw hex, anywhere** — lint rule F9. And no hardcoded domain — F8. `https://schema.org` is
  the one exemption and it lives in `constants/schema.ts` with the reason attached; import
  `SCHEMA_CONTEXT` rather than adding a second disable comment.
- **U+2028/U+2029 must stay escape sequences** in `utils/serialize-json-ld.ts`. A literal does not
  throw and passes every gate — it breaks the first time a formatter tidies the file. Byte-scan
  after formatting, not before.
- **Two custom-utility classes in one arbitrary variant is a coin flip.** `[&_p]:text-body` and
  `[&_p]:text-body-lg` both emit and source order picks. `prose.tsx` builds per-size for this
  reason — don't collapse it to base + override.
- **`.light` and `.dark` are both scoped regions.** Use them to force a theme on a subtree; that
  is what the kitchen sink panes do.
- **`use-mounted` has exactly one sanctioned call site** — `theme-toggle.tsx`. PART7's single
  hydration exemption, not a general escape hatch.
- **Every new primitive goes in the kitchen sink**, or Phase 1's exit criteria silently regress.
  Add one `sections/*-specimens.tsx` and one `SECTIONS` row; the frame renders it in both themes
  automatically. If your specimen contains a real `id`, use the `idPrefix` prop — the section is
  rendered twice and duplicate ids make `htmlFor` resolve to the wrong pane.
- `npm run build` needs `NEXT_PUBLIC_SITE_URL`. `.env.local` exists locally (gitignored); a fresh
  clone must create it from `.env.example`.

---

## Owner questions

> **These numbers are PROGRESS.md's, not `IMPLEMENTATION_PLAN.md` §5a's.** The two sets collide —
> the plan's OQ-3 is Framer Motion, not `--accent-ink`. Always name the document. See PROGRESS.md
> § Open owner questions.

**Settled — do not re-ask:**

- ✅ **`--accent-ink: #020617` — RATIFIED 2026-07-16 → ADR-018.** The dark primary button's
  near-black label on blue is **correct and final**. The owner reviewed it rendered and ruled:
  *"Accessibility takes priority over white text."* It reopens **only if the brand palette
  changes** — and then via the contrast audit, not by eye. It will look like a bug to anyone who
  has not read ADR-018; `globals.css` carries a STOP comment for exactly that reason. The same
  ruling governs `--accent-ink-inverse`: change one and you must change both.

**Still open:**

- **OQ-2** — footer columns. Blocks Phase 2, but it is a content edit either way. Recommendation
  and full reasoning in PROGRESS.md; four columns.
- **OQ-5** — legal entity name and founded year. Blocks the Phase 2 footer copyright.
- **OQ-4** — the production domain. Blocks `lib/json-ld.ts` and all of Phase 9. Ten-second
  answer, on the critical path.

---

## Do not skip ahead

`IMPLEMENTATION_ORDER.md`: *"Never skip ahead. Each phase must pass all quality gates before
moving to the next."* Phase 3 (Homepage) depends on Phase 2's shell; Phase 4 is blocked on OQ-6
regardless.
