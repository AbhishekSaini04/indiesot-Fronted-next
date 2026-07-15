# PROGRESS.md

Status of the IndieSoft website against `IMPLEMENTATION_ORDER.md`'s phases and exit criteria.

**The Global Quality Gate applies to every phase** and is not restated per row:

```bash
npm run build      # exit 0
npm run lint       # exit 0
npm run typecheck  # exit 0  (alias for tsc --noEmit)
```

Then verify: responsive layouts, dark mode, keyboard navigation, no hydration warnings, no
console errors. Then update this file. Then commit using Conventional Commits.

---

## Phase status

| Phase | Status | Closed |
| --- | --- | --- |
| 0 — Project Bootstrap | ✅ Complete | 2026-07-15 |
| 1 — Design System | ✅ Complete | 2026-07-16 |
| 2 — Application Shell | ✅ Complete | 2026-07-16 |
| 3 — Homepage | ⬜ Not started | |
| 4 — Products | ⬜ Blocked (OQ-6) | |
| 5 — Services | ⬜ Not started | |
| 6 — Careers | ⬜ Blocked (OQ-7) | |
| 7 — Company & Legal | ⬜ Blocked (OQ-5, OQ-8) | |
| 8 — Blog | ⬜ Not started | |
| 9 — SEO & PWA | ⬜ Blocked (OQ-4, OQ-9) | |
| 10 — Accessibility | ⬜ Not started | |
| 11 — Performance | ⬜ Not started | |
| 12 — Production Readiness | ⬜ Not started | |

---

## Phase 0 — Project Bootstrap ✅

### Exit criteria

| Criterion | Result |
| --- | --- |
| Clean build | ✅ `next build` exits 0 |
| Clean lint | ✅ `eslint .` exits 0 across 38 files |
| Clean types | ✅ `tsc --noEmit` exits 0 |
| Theme loads | ✅ Tokens, `.dark` overrides, `.surface-inverse` band, fluid type utilities, focus ring and reduced-motion block all verified present in the compiled CSS |
| No hydration warnings | ✅ Nothing renders client-side yet; `suppressHydrationWarning` is in place on `<html>` for next-themes in Phase 2 |
| No placeholder routes | ✅ Only `/` exists. No stub routes were scaffolded |
| Token reconciliation recorded | ✅ DESIGN.md (pre-existing derivation) + ADR log appended |
| Baseline First Load JS measured | ✅ See below |

### Baseline performance

Measured from a production build, recorded per the added gate step ("Audit bundle size after
each phase"):

| Route | Size | First Load JS |
| --- | --- | --- |
| `/` | 123 B | **103 kB** |
| `/_not-found` | 992 B | 103 kB |
| Shared by all | | 102 kB |

CSS: 27 kB (the full token layer + the utilities actually used).

Budget context: this is the framework floor with zero components built. Phase 11's budget
work starts from here.

### Verifications performed

Two items the specification explicitly flagged for verification at install:

1. **`--spacing: initial` closes Tailwind v4's dynamic scale — CONFIRMED against 4.3.2.**
   `p-7` (not in the permitted scale) does not compile; `m-8` (in scale) does. PART10's
   "No arbitrary spacing values" is therefore enforced by the build, and the fallback lint
   rule DESIGN.md contemplated is not needed.
2. **The lint layer rules actually fire — CONFIRMED.** F1, F2, F8 and F9 were each probed
   with a deliberate violation and each produced an error. This mattered: a flat config that
   silently matches no files exits 0 and looks identical to a passing one.

### Deviations from the plan, and why

Each of these is a place where the specification's own text could not be implemented as
written. None were silent.

1. **`@types/react-dom@19.2.7` does not exist.** The dependency ledger pins the `@types`
   packages to React's version, but they version independently. Corrected to the real
   published versions: `@types/react@19.2.17`, `@types/react-dom@19.2.3`,
   `@types/node@22.20.1`. All other pins in the ledger were verified live against npm and
   are exact.
2. **`eslint.config.mjs` could not be `import next from 'eslint-config-next'`.** The plan
   presents that as a drop-in flat config; `eslint-config-next@15.5.20` ships eslintrc-style
   configs only, with no flat export. The configs are bridged with `FlatCompat`
   (`@eslint/eslintrc`), which is the mechanism `create-next-app` itself generates for
   Next 15. The F1–F9 rules are unchanged and verified firing.
3. **F7 permits `@/types`.** The forbidden-edge table says `lib/site.ts` may import
   *nothing*, but the plan's own reference implementation of that file imports `SiteConfig`.
   Importing a type is a contract, not behaviour. F7 forbids content, lib, components, hooks
   and utils.
4. **`IconName` is not a string union.** The type inventory implies one, but
   `lucide-react@1.24.0` exports neither a name union nor an `icons` map, and
   hand-maintaining a name → component record would import all ~1,600 icons and defeat the
   per-icon tree-shaking the dependency ledger relies on. Content therefore stores the icon
   component itself, typed as `Icon = LucideIcon`. Revisit in Phase 1 when the icon
   primitives land.
5. **`career.mock.ts` is `server-only` including `apply()`.** The plan scopes the guard to
   "the reads", implying `apply` stays client-callable — which cannot hold, because
   `server-only` is a module-level guard and the module must import content for its reads.
   Phase 6's client apply form reaches `apply()` through a Server Action instead. This keeps
   the content layer out of the browser bundle and leaves the v2 swap untouched.
   `contact.mock.ts` remains the deliberate exception: it imports no content, so forms call
   it directly.
6. **`Product` is implemented as the type inventory's code block, not its section table.**
   The two disagree — the table maps PDG sections to `benefits` / `dashboard` /
   `architecture` / `useCases` fields the interface does not declare. The code block is
   authoritative here. Phase 4 extends the type when real product content lands; `products.ts`
   is `[]` today, so the cost of this is zero.
7. **`app/page.tsx` renders site identity, not the homepage.** Next.js cannot build without
   a route, and "theme loads" cannot be verified without something rendering. It renders
   `SITE.name` / `tagline` / `description` from `lib/site.ts` — real configuration, not
   invented copy or a "coming soon" stub. Phase 3 replaces it entirely.

### Deferred out of Phase 0, deliberately

Files the plan lists in the repository tree that were **not** created, because they would be
dead code today and the standards reject speculative abstractions:

| Deferred | To | Why |
| --- | --- | --- |
| `constants/motion.ts`, `constants/z-index.ts` | Phase 1 | Tailwind v4 is CSS-first, so `globals.css` already holds the durations and z-scale. A JS copy would have zero consumers and would create exactly the "second design system" the theme blueprint forbids. |
| `constants/icons.ts`, `constants/validation.ts`, `constants/content.ts` | Phases 1 / 6 / 8 | No consumer until the primitives, forms and blog exist. |
| `utils/format-date.ts`, `utils/reading-time.ts`, `utils/serialize-json-ld.ts` | Phases 8 / 8 / 1 | Phase 0's utility deliverable is `cn.ts` only. |
| `types/json-ld.ts`, `types/preview.ts` | Phases 9 / 1 | Land with the `JsonLd` component and the DashboardPreview kit. |
| `lib/json-ld.ts`, `lib/validation.ts` | Phases 9 / 7 | Same. |
| `content/company.ts`, `content/home.ts`, `content/microcopy.ts`, `content/process.ts`, `content/legal/*` | Phases 2 / 3 / 7 | Object-shaped copy files whose every field is owner-supplied. An "empty typed" `Company` is not representable — every field is required — and inventing values would be fabrication. Array-shaped content files (`products`, `services`, `careers`, `faq`, `posts`, `case-studies`, `industries`) ship empty and typed as specified. |
| `LICENSE` | **Blocked — OQ-1** | A permanent legal decision about a public repository. Not an engineer's call. |
| `CHANGELOG.md` | v1.0.0 tag | PART8: "CHANGELOG.md (future)". |
| `.github/ISSUE_TEMPLATE/*`, `PULL_REQUEST_TEMPLATE.md` | Phase 1 | To be copied 1:1 from `GITHUB_ISSUE_TEMPLATES.md`. Note that document also needs correcting first: its "Milestone Mapping" lists only 10 milestones, silently omitting Marketing Shell, About & Contact and Accessibility. Fix it in the errata PR **before** the board is created, or three milestones will have no label to attach issues to. |
| Moving the 27 spec documents into `docs/` | Phase 1 | The bootstrap checklist puts them there. They are currently at the repository root, where they were committed. A pure `git mv` with no content change — deferred only to keep this commit's diff reviewable. |

`.github/workflows/ci.yml` **was** added: install → lint → typecheck → build on Node 22.22.3.
It costs an hour and PART8's standards are unenforceable without it. It sets
`NEXT_PUBLIC_SITE_URL` explicitly, because the build is designed to fail without one.

---

## Phase 1 — Design System ✅

**All 19 primitives PART4 mandates, plus the DashboardPreview kit.** Every one renders in the
kitchen sink, in all variants and states, in forced-light and forced-dark panes side by side.

Landed across two commits: the first thirteen, then `divider · visually-hidden · checkbox ·
form-field · breadcrumb · json-ld · scroll-progress` + the six-primitive preview kit.

### Gates

| Gate | Result |
| --- | --- |
| `npm run build` | ✅ exit 0 |
| `npm run lint` | ✅ exit 0 |
| `npm run typecheck` | ✅ exit 0 |
| `npx prettier --check .` | ✅ clean |

### First Load JS

| Route | Size | First Load JS |
| --- | --- | --- |
| `/` | 123 B | **103 kB** — unchanged across the whole phase |
| `/dev/kitchen-sink` | 6.59 kB | **109 kB** |

Two numbers worth reading. `/` held at 103 kB from Phase 0 through a `ThemeProvider` mounted in
the root layout — it renders no UI and receives `children` already server-rendered, so it costs
nothing measurable. And the kitchen sink moved only 6.28 → 6.59 kB while gaining eight
primitives: everything added this phase is a Server Component except `ScrollProgress`, so the
page grew in HTML, not JavaScript.

### Shipped

| Directory | Files |
| --- | --- |
| `components/ui/` | `container` `section` `eyebrow` `heading` `button` `icon-button` `badge` `card` `divider` `prose` `skip-link` `visually-hidden` `json-ld` `scroll-progress` `theme-toggle` |
| `components/forms/` | `input` `select` `textarea` `checkbox` `form-field` + `field-styles.ts` (shared state contract, not a component) |
| `components/layout/` | `theme-provider` (**pulled forward from Phase 2**) `breadcrumb` |
| `components/products/` | `dashboard-preview` + `preview/` × 6 (`frame` `sidebar` `topbar` `stat-row` `table` `chart`) |
| `hooks/` | `use-mounted` `use-scroll-progress` |
| `types/` | `json-ld.ts` (6 schemas + 3 sub-objects) `preview.ts`; `BreadcrumbItem` added to `navigation.ts` |
| `utils/` | `serialize-json-ld.ts` |
| `constants/` | `schema.ts` |
| `app/dev/kitchen-sink/` | `page.tsx` `kitchen-sink-section.tsx` `specimen.tsx` + `sections/*.tsx` ×11 → **18 sections** |

Still not built, deliberately: `constants/z-index.ts`, `motion.ts`, `icons.ts` — **no consumer
has appeared.** `globals.css` already holds these values and a JS copy with no consumer is the
"second design system" the blueprint forbids. `lib/json-ld.ts` (the schema builders) is Phase 9
work and is blocked on OQ-4 regardless: every `@id` derives from the production domain.

### Component tokens decided here

The token work left these explicitly out of scope; they are Phase 1's calls.

- **Button / IconButton heights** — `sm` 32px + `hit-area`, `md` `--touch-target-min` (44px)
  natively, `lg` 48px. `md` names the token rather than a spacing step because 44px is an
  accessibility constant, not a rhythm step, and is deliberately not on the closed scale.
- **Card padding** — fixed `p-6`, no prop. `cn()` has no conflict resolution (ADR-003), so a
  caller's `className="p-8"` would be source-order roulette rather than an override.
- **Elevation mapping (ADR-008)** — lives in `card.tsx` and nowhere else. `outlined` → surface
  (no shadow), `elevated` → raised (`shadow-sm` in light; the slate ramp in dark, where
  `--shadow-raised` is `0 0 #0000`), `subtle` → `--line-muted`.
- **Badge status palette** — `Available` → success, `In Development` → warning, `Research` and
  `Coming Soon` → **neutral**. `--accent` on `--surface-hover` is 3.98:1 in dark and fails AA,
  and there is no `--accent-subtle` to reach for; inventing one to decorate two statuses would
  be the second design system the blueprint forbids. The two neutral statuses are distinguished
  by label and icon — two non-colour channels, which is what PART7 actually asks for.
- **Form control borders** — `--line-interactive`, never the decorative `--line` (1.48:1). An
  input's border is its boundary and WCAG 1.4.11 wants 3:1.

### Deviations from the plan, and why

1. **`ThemeProvider` pulled forward from Phase 2** *(owner-approved)*. §12.3 assigns it to Phase
   2, but Phase 1's exit criteria depend on it: ThemeToggle is a Phase 1 primitive and without a
   provider mounted `setTheme` is a no-op, so it would ship as dead code — which PART14 gates on.
   Phase 2 now consumes the file rather than authoring it.
2. **`Eyebrow` extracted as a standalone primitive** *(owner-approved)*. PART4 models eyebrow as
   a `Heading` prop and lists no such component; the brief named it directly. Both shipped —
   `Heading` composes `Eyebrow`, so there is one definition, not two. Phase 3's `Hero` consumes
   `Eyebrow` directly.
3. **`IconButton` built in Phase 1**, ahead of its §12 slot. ThemeToggle is icon-only and would
   otherwise hand-roll the button utility chain, duplicating it (PART8).
4. **`forms/field-styles.ts` added** — not in §12's file list. Input, Select and Textarea share
   one state contract; three copies is the duplication PART8 forbids, and the kind that rots
   quietly when only two of three get updated.
5. **`globals.css` §1 now reads `:root, .light`** — the one Phase 0 edit, and it unblocks a
   Phase 1 exit criterion. Light was not a scoped region, only dark was, so a light subtree
   inside `html.dark` was inexpressible and the mandated side-by-side kitchen sink would render
   dark-on-dark in dark mode. No token is duplicated and specificity is unchanged.
6. **`Button` / `IconButton` accept `onClick`.** §12 lists neither. Both are "Server-safe", not
   "Server" — the distinction means client parents use them, and without `onClick` MobileDrawer
   and ThemeToggle must hand-roll their own buttons. Passing a function from a *Server*
   component still fails the build, which is the correct outcome.
7. **Button `loading` is a staggered opacity pulse, not a spinner.** PART3 Motion Language says
   "No spin"; PART7 permits opacity and transform only. The stagger reads `--duration-fast`, so
   the reduced-motion block flattens it to static dots — the state is carried by `aria-busy` and
   `disabled`, never by the animation.
8. **`JsonLd`'s prop is `schema`, not `data`.** The plan contradicts itself: §12.1 and §23.2 both
   say `schema` (§12.1 explicitly: *"never `data`, never `object`"*), while §18.3's code snippet
   says `data`. §8.3 states §12 is the authoritative inventory, and §23.2 agrees with it two to
   one. `schema` wins; §18.3's snippet is the outlier.
9. **`constants/schema.ts` added** — not in any file list. Lint rule F8 (*"never hardcode a
   domain"*) fires on `https://schema.org`, which is a false positive: F8 exists to stop the
   PRODUCTION domain being baked in, and the JSON-LD vocabulary IRI is not ours, never resolves
   against our host, and would be nonsense passed through `absoluteUrl()`. The exemption is
   granted **once**, in one module, with the reason attached — rather than as three scattered
   disable comments that each read as someone silencing an inconvenient rule.
10. **`FormField` clones `aria-describedby` onto its control child.** This codebase avoids action
    at a distance, and this is the exception. ARIA `describedby` only announces when it sits on
    the focusable element itself; on a wrapping `<div>` it is **inert** — it looks correct in the
    markup, passes review, and silently announces nothing. The alternative is a step the caller
    can forget, and a component whose entire job is "the wiring cannot be forgotten" must not
    have a forgettable step. A non-element child is passed through untouched rather than guessed
    at.
11. **`preview-table.tsx` renders `<div>`s, not a `<table>`.** It is *not* `ui/table.tsx`, which
    §12.12 defers. Every cell is invented sample data; a real `<table>` announces itself as a
    data table and invites cell-by-cell navigation of figures that mean nothing. Non-semantic
    markup means the semantics never existed to be suppressed.
12. **`PreviewTopbar`'s badge is a local `<span>`, not `ui/badge.tsx`.** PART4 caps Badge at three
    uses (product status, blog category, technology tag) and an app's connectivity indicator is a
    fourth. Reaching for the real Badge there would be a spec violation dressed up as reuse.
13. **DashboardPreview specimen specs live in the kitchen sink, not `src/content/products.ts`.**
    That file is their real home (§12.10) and is deliberately `[]` — product content is
    [OWNER INPUT REQUIRED] (OQ-6). They are specimen fixtures for a design-system reference page,
    not site content, and they move to `products.ts` in Phase 4 when the real material arrives.
14. **`KitchenSinkSection` takes a `Specimens` component, not `children`.** The frame renders each
    section twice, so a pre-rendered `children` element could not be handed a distinct `idPrefix`
    — and every `FormField`/`Checkbox` id would then appear twice on one page. Duplicate ids are
    not cosmetic here: `htmlFor` resolves to the first match, so the dark pane's labels would
    focus the light pane's inputs, breaking the exact behaviour those specimens demonstrate.

### Verifications performed

- **Both themes, simultaneously.** Every section renders its specimens twice, in forced `.light`
  and `.dark` panes, so the comparison holds whichever theme the page itself is in.
- **Emitted-CSS audit.** The closed spacing scale fails *silently* — an off-scale utility drops
  from the CSS and the build still exits 0. Every new file was swept for off-scale spacing
  utilities and each token-based utility was confirmed present in the built CSS:
  `h-(--touch-target-min)`, `size-(--touch-target-min)`, `hit-area`, `max-w-narrow|default|wide`,
  `.light,:root`, `.dark [data-elevated]`, and Prose's custom-utility arbitrary variants.
  **This caught a real bug:** `w-64`/`w-80` in the card specimens compiled to nothing and the
  cards had no width. Replaced with a grid — which is also how cards are sized on real routes.
- **Rendered-HTML audit** against the production server: `data-elevated` ×4, `aria-busy="true"`
  ×4, `aria-invalid="true"` ×6, `hit-area` on all 10 `sm` controls, **0 icon-only buttons
  without an accessible name**, SkipLink first in document order, disabled anchor-buttons
  carrying `role="link" aria-disabled="true"` and leaving the tab order.
- **Hydration.** ThemeToggle renders the same disabled placeholder on the server and on the
  first client render, so there is no mismatch by construction — and the placeholder is the real
  control's geometry, not `null`, so hydration causes no layout shift. `useScrollProgress`
  returns 0 during SSR and on the first client render, which is also the correct value at the
  top of a document — server and first client render agree.
- **THE MANDATORY JSON-LD VERIFICATION (§18.3, §23.2) — done, and it passes.** §23.2 is explicit
  that a unit test on `serializeJsonLd` does not prove the React rendering path is clean, so the
  check parses the **actual bytes the production server emitted**, the way a crawler would. The
  kitchen sink block carries a literal `&`, a literal `<`, and a `</script>` breakout attempt.
  All eleven assertions pass: the wire carries `&` and `<` and **no `&amp;`**; no raw
  `</script>` survives inside the block; and `JSON.parse` of the emitted script returns
  `"Cloud & DevOps"` with a real ampersand. The live bug is confirmed fixed on the real path,
  not in theory.
- **BreadcrumbList against Google's rule**, parsed from the emitted HTML: the final item omits
  `item`, every intermediate item carries one, positions are 1-based and sequential.
- **ARIA targets all resolve.** Parsed from the emitted HTML: 56 `id` attributes, **all unique**
  (18 light / 18 dark — proving the pane scoping works); 14 `aria-describedby` targets, **zero
  dangling**; 22 `label[for]` targets, **zero dangling**. A dangling `aria-describedby` drops the
  announcement silently, which is why this is checked rather than assumed.
- **U+2028/U+2029 are escape sequences, verified by byte scan** — and re-verified *after*
  Prettier ran, because the whole hazard is that a formatter silently normalises them to spaces.
  **This caught a real bug:** the first draft of `serialize-json-ld.ts` contained the literal
  characters. It did not throw (the regex is built via `new RegExp`, not a literal) and all three
  gates passed — it would have broken the first time anything reformatted the file.

### Browser verification still outstanding — NOT claimed as done

These need a human at a real browser. They are the honest gap in Phase 1's exit criteria and are
carried into Phase 10's audit rather than ticked here.

| Check | Status |
| --- | --- |
| 44×44 touch targets, DevTools overlay at 320px | `hit-area` is applied and present in the markup on all 10 `sm` controls, and `md` resolves to `--touch-target-min` in the emitted CSS. **The overlay itself has not been run.** |
| Focus ring clears 3:1 on `--bg`, `--surface`, `--accent`, the dark band | The token layer's own arithmetic says it does (4.94:1 light / 7.93:1 dark on `--bg`) and `outline-offset: 2px` is confirmed in the CSS. **Not measured in a browser.** |
| Responsive recomposition at 320 / 375 / 768 / 1024 / 1280 / 1536 | `Container`, `Section`, `PreviewSidebar` (hidden below `sm`) and the preview charts are all viewport-dependent by design and cannot be judged from markup. |
| Zero console errors / hydration warnings at runtime | Reasoned above and structurally sound, but React logs hydration mismatches to the browser console only — not to the server log or the build. |
| DashboardPreview / Checkbox / Divider visual appearance in both themes | Rendered and structurally verified. **Nobody has looked at them.** |
| Google Rich Results Test on the JSON-LD | §18.3 asks for it. Requires a public URL — blocked on OQ-4 (no production domain). The escaping half is verified above by parsing the real emitted bytes. |

### What Phase 1 hands to later phases

The primitives that exist to unblock a specific later gate, so their exit criteria are already
satisfied when those phases open:

| Primitive | Unblocks |
| --- | --- |
| `Breadcrumb` | Phase 4 exit criterion (*"Breadcrumbs"*), plus `/careers/[slug]`, `/blog/[slug]`, `/legal/*` |
| `JsonLd` + `serialize-json-ld` + `types/json-ld.ts` | Phase 4's JSON-LD exit criterion and all of Phase 9. The builders (`lib/json-ld.ts`) remain Phase 9 and are blocked on OQ-4. |
| `FormField` + `Checkbox` | Phase 6 (`ApplyForm`) and Phase 7 (`ContactForm`) |
| `ScrollProgress` | Phase 8 (`/blog/[slug]` only — it is not layout chrome) |
| `DashboardPreview` kit | Phase 3 (home product cards ×3) and Phase 4 (product pages ×3) |
| `Divider` · `VisuallyHidden` | Phase 2 (Footer, Navbar) |

Client-component budget: **9 slots, 3 used** — `ThemeProvider`, `ThemeToggle`, `ScrollProgress`.
Six remain for Phase 2's `StickyHeader`/`NavLinks`/`MobileDrawer`, Phase 6/7's two forms, and
`Reveal`. That is exactly the allowlist in §13.5, with nothing added.

---

## Phase 2 — Application Shell ✅

Root layout · Navbar · mobile drawer · Footer · ThemeProvider · `not-found.tsx` · `error.tsx`.
Every route on the site now renders inside the shell.

### Gates

| Gate | Result |
| --- | --- |
| `npm run build` | ✅ exit 0 |
| `npm run lint` | ✅ exit 0 |
| `npm run typecheck` | ✅ exit 0 |
| `npx prettier --check .` | ✅ clean |

### First Load JS

| Route | Size | First Load JS |
| --- | --- | --- |
| `/` | 127 B | **103 kB** — unchanged by the entire shell |
| `/_not-found` | 127 B | **103 kB** |
| `/dev/kitchen-sink` | 1.78 kB | **111 kB** |

**`/` holding at 103 kB while gaining a navbar, a drawer and a footer is the headline number.**
The shell added two client components to the root layout (`NavLinks`, `MobileDrawer`) and cost
nothing measurable, because everything around them — `Navbar`, `Logo`, `Button`, `Container`,
`Footer`, `FooterColumn` — stayed server-rendered. Deleting `StickyHeader` (ADR-019) is part of
why: the scroll read that would have run on every route is now CSS.

### Client-component budget: 9 slots, **5 used**

| Slot | Component | Note |
| --- | --- | --- |
| 1 | `ThemeProvider` | Phase 1. The one sanctioned non-leaf. |
| 2 | `ThemeToggle` | Phase 1. |
| 3 | `ScrollProgress` | Phase 1. `/blog/[slug]` only. |
| 4 | `NavLinks` | **Phase 2.** `usePathname` for PART4's Active link. |
| 5 | `MobileDrawer` | **Phase 2.** Leaf. |

`app/error.tsx` carries `"use client"` as a **framework requirement** and is not counted (§13.5).
`error-state-specimens.tsx` is `"use client"` too — it is a `/dev` reference page, outside the
budget, which counts client components on the public site.

**`StickyHeader` was in the plan's allowlist and is not built** (ADR-019) — four slots remain for
Phase 6/7's two forms and `Reveal`.

### Shipped

| Directory | Files |
| --- | --- |
| `components/layout/` | `site-header` `navbar` `nav-links` `mobile-drawer` `logo` `footer` `footer-column` |
| `components/ui/` | `empty-state` `error-state` |
| `app/` | `layout.tsx` (rewired) `not-found.tsx` `error.tsx` |
| `content/` | `navigation.ts` — `footerColumns` ×4 + `footer` authored |
| `styles/` | `globals.css` §10 — the header scroll animation and the `<dialog>` reset/transitions |

### Deviations from the plan, and why

1. **`StickyHeader` is deleted; `site-header.tsx` is a Server Component** *(owner-approved)* →
   **ADR-019**. PART3's transparent→solid is a CSS scroll-driven animation. The plan flagged this
   itself (*"it would delete this component — not today"*); Safari shipped it, so today arrived.
   Degrades safely to solid-always, which is what A-15 prescribes for mobile anyway.
2. **`NavLinks` is a client leaf** *(owner-approved)*. PART4's "Active link" needs `usePathname`,
   which has no Server Component equivalent — a layout cannot know the route. Scoped to the
   `<ul>`, so the rest of the navbar stays server.
3. **`EmptyState` and `ErrorState` built in Phase 2.** They are §12.1 `ui/` primitives that PART4
   does not name, so Phase 1 (scoped to PART4's list) did not build them. §11.8 maps
   `not-found.tsx` and `error.tsx` onto them, so they land here. Both are in the kitchen sink.
4. **`ErrorState` takes `onRetry`, not §12.1's `retryHref`.** Next's error boundary hands down a
   `reset()` function; a "retry" that navigates elsewhere is a link wearing a retry's label.
   `retryHref` had no consumer — PART9: *"Prefer deletion over dead code."*
5. **`EmptyState`/`ErrorState` take a `level` prop.** A-3 bans `<h1>` inside anything in
   `components/`. Defaults to 2, so the consumers that sit under an existing hero (`/blog`'s empty
   category, `/careers`' zero openings) cannot emit a second H1; `not-found.tsx` and `error.tsx`
   opt into 1 explicitly.
6. **`IconButton` now declares `aria-expanded` / `aria-haspopup` / `aria-controls`.** A Phase 1
   file changed because a bug blocked Phase 2 — see the verification note below. Nothing else in
   Phase 1 was touched.
7. **`logo.tsx` renders a styled text wordmark, not the mark.** §11.1 calls for two CSS-toggled
   SVGs; the assets are [OWNER INPUT REQUIRED] (OQ-9) and no document ships one. An invented mark
   is not a logo, it is a fake. One file changes when the assets arrive.
8. **No `Organization` JSON-LD on the root layout.** §11.1 puts it there, but `logo` is required
   by `OrganizationSchema` and is blocked on OQ-9, as are `sameAs` and `contactPoint`. Emitting it
   with an invented logo URL would be a machine-readable false claim on every page of the site.
   Deferred to Phase 9 — MASTER_PROMPT's "omit it cleanly".
9. **No `global-error.tsx`.** A §10.1 root-segment file, not in Phase 2's brief. It catches
   root-layout errors, must render its own `<html>`/`<body>` and cannot use the theme provider —
   a different component with different constraints. Outstanding; see CONTINUE.md.

### Verifications performed

- **The rendered-HTML audit caught a real accessibility bug that all three gates missed.**
  `MobileDrawer` passed `aria-expanded` and `aria-haspopup` to `IconButton`, whose props
  interface never declared them. **TypeScript does not type-check hyphenated JSX attributes**, so
  it compiled, linted and built cleanly — and silently dropped both. The drawer trigger shipped
  with no disclosure state at all. Fixed by declaring them on `IconButton` and forwarding;
  `aria-controls` added while there. This is the second phase running where the gates were green
  and the emitted output was wrong.
- **The build caught the Server/Client boundary**, exactly as Phase 1's deviation #6 predicted:
  the first draft of the `ErrorState` specimen was a Server Component passing `onRetry`, and
  `<button onClick>` cannot be server-rendered. Split into a `"use client"` specimen file, which
  mirrors the only real call site (`app/error.tsx`). The prediction was written down a phase
  before it fired.
- **Landmarks, parsed from the production server's HTML:** exactly one `<header>`, one
  `<main id="main" tabindex="-1">`, one `<footer>`; primary and mobile navs both labelled; three
  labelled footer column navs.
- **Skip link (A-2 — the top-3 "implemented but broken"):** present, `sr-only`, **first in
  document order before `<header>`**, and its target carries `tabIndex={-1}` — without which the
  viewport moves but focus does not, and the link silently does nothing for the only users it
  exists for. The 80px `scroll-margin-top` that clears the sticky header was already in
  globals.css §5.
- **Drawer:** native `<dialog>`, rendered at all times (H-11), **not `open` on load**, labelled,
  and the trigger now carries all three disclosure attributes.
- **Every `<button>` on the shell has an `aria-label`** (A-8) — 3 of 3.
- **Footer:** Company/Products/Resources render as labelled navs; **the Legal column renders
  nothing and there is no `/legal/` link anywhere in the document.** The empty-column mechanism
  works, so Phase 7 populates content and the column appears with no component change.
- **The `foundedYear` sentinel is doing its job:** the footer renders **`© 0–2026 IndieSoft`** —
  visibly, unmissably wrong. It blocks release rather than shipping a plausible lie, which is the
  only reason using the brand name as the interim `copyrightHolder` is honest. OQ-5.
- **404 returns HTTP 404**, keeps the header/footer/skip link, owns exactly one `<h1>`, is
  `noindex`, and offers a way back — PART11: not a dead end.
- **Client budget verified by grep**, not by assertion: exactly five `"use client"` files under
  `src/components/`. No `sticky-header.tsx`. No `use-focus-trap.ts` — the hook inventory is two
  of the sanctioned three (`use-reveal` lands with Phase 3's scroll reveals).
- **Emitted-CSS audit:** `@keyframes header-solid`, `.site-header::before`,
  `animation-timeline: scroll()`, `animation-range: 0 var(--spacing-20)`, the `.drawer` reset,
  `@starting-style`, `allow-discrete`, and the `color-mix` backdrop all present. Off-scale
  spacing sweep clean.

### Browser verification still outstanding — NOT claimed as done

Carried forward and added to. See CONTINUE.md.

| Check | Why it needs a browser |
| --- | --- |
| **The header fade actually runs** (ADR-019) | Both states are acceptable — fade, or solid-always — so this is a verification item, not a blocker. But which one is live is unknown until someone scrolls. |
| **`<dialog>` exit transition in Safari and Firefox** (§20.1 criterion 1) | The only real compatibility question. Bounded failure: drop the exit transition, close instantly. |
| **Focus enters the drawer on open and returns to the trigger on close**, under NVDA + VoiceOver (§20.1 criterion 2) | A platform guarantee of `showModal()`, but A-16 is explicit that Lighthouse scores ≥95 with a completely broken focus trap. Nothing automated will tell us. |
| **The backdrop does not swallow Escape** (§20.1 criterion 3) | Same. |
| **Skip link end-to-end** — Tab from the address bar, Enter, confirm focus lands in `<main>` and is not obscured | A-2 says test this by hand; the markup being right is necessary, not sufficient. |
| **Body scroll lock** while the drawer is open | Needs a real scroll on a real touch device. |
| Navigation at 320 / 375 / 768 / 1024 / 1280 / 1536 | Phase 2's stated exit criterion. Cannot be judged from markup. |
| Zero console errors / hydration warnings | React logs mismatches to the browser console only. |

---

## Open owner questions

Every one of these is a fact no document in the 27-document set contains. None can be
invented: each is either a legal commitment, a public factual claim about the company, or
structured data a search engine will index.

> **⚠ These OQ numbers are this file's own and do NOT match `IMPLEMENTATION_PLAN.md` §5a.**
> The two sets were numbered independently and they collide. The plan's **OQ-3 is Framer
> Motion** (resolved, dropped, ADR-002); **this file's OQ-3 was `--accent-ink`** (resolved,
> ADR-018). Likewise the plan's OQ-1 is the product-page section list, OQ-5 is the LICENCE,
> OQ-6 is *"no repeated layouts"*, OQ-7 is the design spike — none of which match the rows
> below. Only OQ-4 (the production domain) means the same thing in both.
>
> **Always say which document you mean.** An approval of "OQ-3" is ambiguous across the repo,
> and against the plan it reads as re-opening Framer Motion. Worth renumbering one set in the
> errata PR; not done here because these numbers are already cited in commit messages.

| # | Question | Blocks | Consequence if unanswered |
| --- | --- | --- | --- |
| **OQ-1** | Which licence does this repository carry? | Phase 0 (open) | `LICENSE` is absent. A public repo with no licence grants no rights. |
| **OQ-2** | Are the footer columns Company / Products / Resources / Legal — four, or five with Services split out? | Phase 2 | Content edit only. The footer is data-driven, so this is not a rework risk. |
| ~~**OQ-3**~~ | ~~Confirm `--accent-ink: #020617`~~ | — | ✅ **RESOLVED 2026-07-16 → ADR-018.** Owner reviewed it rendered and ruled: *"Accessibility takes priority over white text."* Closed; reopens only if the brand palette changes. |
| **OQ-4** | **What is the production domain?** | Phase 0 → 9 | The build fails without `NEXT_PUBLIC_SITE_URL`. Canonicals, sitemap, robots, OG and every JSON-LD `@id` derive from it. Ten-second answer; on the critical path. |
| **OQ-5** | Legal entity name, founded year, registered address, contact email. | Phase 2, 7 | `SITE.foundedYear` is `0` — a deliberate sentinel that renders visibly wrong rather than plausibly wrong. The footer copyright and `/contact` are blocked. |
| **OQ-6** | Full product content for Dairy360, Print360, Nexora: overview, features (what/why/who each), stack with a reason per item, roadmap, FAQs, architecture. | Phase 4 | `products.ts` is `[]`. The `Product` type is deliberately strict, so a product cannot ship a half-populated page. Phase 4 is deferred, not stubbed. |
| **OQ-7** | Are there real open roles? | Phase 6 | `careers.ts` is `[]` — a valid shippable state that renders the empty state. **Do not invent openings:** a fabricated JobPosting is an honesty violation and, as structured data, a search-engine one. |
| **OQ-8** | Privacy policy and terms-of-service text; jurisdiction. | Phase 7 | **Do not ship an AI-drafted privacy policy.** It is both an honesty-rule violation and a legal liability. If unsupplied, the two legal routes and the footer Legal column are omitted cleanly and this line is the record of why. |
| **OQ-9** | Logo assets (5 variants) and social handles. | Phase 9 | Until supplied the navbar renders the wordmark as styled text — an honest placeholder, not a fake mark. `twitter:site` / `creator` are omitted rather than guessed. |

---

## Standing obligations

Added to the Global Quality Gate per the plan; they apply from the phase named onward.

- **Kitchen sink renders every primitive, variant and state** (from Phase 1). With all
  automated testing deferred, `/dev/kitchen-sink` is the project's only visual regression
  mechanism, which makes it load-bearing for the Phase 10 and 11 audits.
- **Per-route First Load JS recorded here after every phase.** The published gate has no
  performance step; deferring everything to Phase 11 is how LCP and CLS regressions become
  structural.
- **`scripts/contrast.js` should move into the repo and run in CI.** The contrast audit is
  true only until someone edits a hex.
