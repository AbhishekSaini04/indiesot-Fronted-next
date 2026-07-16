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
| 3 — Homepage | ✅ Complete (8 of 9 sections; Case Studies blocked) | 2026-07-16 |
| 4 — Products | ✅ Complete — routes, JSON-LD, SSG; 3 of 11 sections pending content | 2026-07-16 |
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
- **The footer copyright** rendered `© 0–2026 IndieSoft` as shipped — the `foundedYear` sentinel,
  deliberately visible so it could not ship unnoticed. **Superseded by owner ruling 2026-07-16:
  do not intentionally render invalid values.** It now renders `© 2026 IndieSoft` and widens to a
  range once `foundedYear` is configured. See the Phase 3 amendment below.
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

## Phase 3 — Homepage ✅

Eight of PART5's nine sections. **Case Studies is absent and blocked** — see below; it is the
one section no amount of engineering unblocks.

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
| `/` | 815 B | **107 kB** (was 103 kB) |
| `/dev/kitchen-sink` | 1.78 kB | 111 kB |

**`/` gained an entire homepage for 4 kB, and none of it is the icons.** Verified rather than
assumed: 68 inline `<svg>`s are server-rendered into the HTML, and grepping every client chunk
for `Factory`/`Printer`/`GraduationCap`/`Boxes`/`ShieldCheck` returns nothing. The 4 kB is
`next/link`'s router chunks for a page that now carries many links. The client budget is
untouched — still **5 of 9**, and `/` ships **zero route-specific client JavaScript** (§13.5).

### The type split — the finding that unblocked this phase

**§15.3 and §11.2 disagree, and the disagreement is load-bearing.** §15.3 makes every `Product`
field required and justifies the strictness on the grounds that *"Phase 4 is deferred rather than
stubbed"* — but §11.2 puts **ProductCard ×3 on the homepage in Phase 3**, and §14.3.4 supplies
every field a *card* needs (slug, status, summary, highlights and cta.label all verbatim). The
homepage was blocked not by missing content but by a type that could not express *"enough for a
card, not yet enough for a page"*.

Resolved by splitting rather than weakening:

- **`ProductSummary`** — slug, name, status, summary, highlights, `dashboard`, cta, icon.
  Populated for all three products. Consumed by `ProductCard`, `ProductGrid`.
- **`Product extends ProductSummary`** — description, overview, features, stack, roadmap, faqs.
  **Still `[]`.** Every one is OQ-6, every one is product-page content, and a half-populated
  product page remains unrepresentable — which was §15.3's entire purpose.
- Same split for **`ServiceGroupSummary`** / **`ServiceGroup`**: `technologies` is a checkable
  claim about IndieSoft's stack, and §14.3.10 establishes the stack is unconfirmed (the same fact
  that makes the "Why We Chose PostgreSQL + Prisma" post unwriteable). `deliverables` is unstated
  by any document. The homepage needs neither.

`dashboard` was added to `ProductSummary` because §15.3's own section table lists it as page
section 5 and its prose says the field was made required — **but the interface it prints never
grew it.** The dashboard specs moved from Phase 1's kitchen-sink fixtures to
`content/products.ts`, which §12.10 names as their real home.

**Known gap handed to Phase 4:** §15.3's table also names `benefits`, `architecture` and
`useCases` as page sections 3, 6 and 8, and its prose says the OQ-1 compromise that made them
optional *"is now removed"* — yet the printed interface has none of them. Phase 4 must reconcile
the table against the interface. Not added now: Phase 3 does not consume them, and inventing a
shape for content nobody has is the speculative abstraction PART9 forbids.

### Deviations from the plan, and why

1. **Case Studies is not built.** PART5 mandates "Exactly two" with Problem / Solution /
   Architecture / Technology / **Outcome**. §14.3.8 rules `outcome` *"is not writeable under any
   circumstance"* — an outcome is a metric and PART5's own Why IndieSoft section says *"No fake
   metrics."* `CaseStudy` requires it, `caseStudies` is `[]`, and MASTER_PROMPT's escape hatch
   governs: omit cleanly, document, never leave a placeholder. **[OWNER INPUT REQUIRED] ×2.**
2. **`LIVE_TARGETS` reinterpreted, and the mechanism's rule rewritten in the file.** Read
   literally — only routes built *so far* are live — Phase 3 would filter every action off both
   CTA bands, deleting two mandated sections and leaving a "CTA banner" with no CTA. It is also
   incoherent with the codebase: Phase 2's navbar links to all six scheduled routes and the
   hero's own "Explore products" links to `/products`. A rule the navbar and hero ignore but the
   CTA band obeys is not a rule. The set's own two named cases are the anchor
   (`/careers#internships` — **fails silently**) and PDG's aspirational CTAs (*"none of which have
   a v1 destination"*). So: **a target is live when it resolves in v1.** Scheduled routes fail
   loudly into `not-found.tsx`; the anchor and the never-CTAs do not. The six routes are now
   live; the anchor stays out until Phase 6 builds it.
3. **`Hero` renders the `<h1>`** — the one sanctioned exception to A-3's ban on `<h1>` inside
   `components/`. The rule exists to stop two H1s when a component repeats within a page; Hero
   renders exactly once per route, at the top, and its title IS the page's H1. The binding
   constraint becomes a placement rule: **no route may render two Heroes.**
4. **`TimelineStep` has no `icon`.** PART5 renders the process as "1 Discovery / 2 Planning / …" —
   the numeral is the marker, so an icon beside it is a second marker for the same thing (PART3:
   "No decorative icon overload"). Deleted rather than left unused. `FeatureItem` keeps its icon
   because a principle has no number to carry it.
5. **The ecosystem's connector paths are derived, not literal.** §12.9 prints six `d` strings for
   a geometry that assumes specific row heights. Deriving them from the same constants the layout
   uses (`RAIL_X`, `NODE_X`, `NODE_CENTERS`) is what makes "geometry-locked to the node grid" true
   rather than aspirational. Seven segments (4 stubs + 3 rails), interleaved so the entrance draws
   top-down in reading order.
6. **The ecosystem grid has NO `gap`, deliberately.** `grid-rows-4` with uniform node heights puts
   the centres at exactly 12.5 / 37.5 / 62.5 / 87.5 — deterministic, no measurement. Add a gap and
   the centres become `n(h+g) + h/2`, which depends on a ratio no CSS value here knows: the lines
   would render slightly off every node at every breakpoint. Separation comes from padding
   **inside** each row. §12.9's anti-mind-map rule 4 (uniform node size) is therefore also
   load-bearing for the connectors.

### Verifications performed

- **A REAL PHASE 2 BUG FOUND AND FIXED.** `app/page.tsx` still carried the Phase 0 placeholder's
  own `<main id="main">` while the Phase 2 layout added one too — so **`/` shipped two `<main>`
  landmarks and two elements with `id="main"` from Phase 2 until now.** A 1.3.1 violation and
  invalid HTML. Phase 2's audit missed it because the regex matched `<main id="main"
  tabindex="-1"` specifically, which only the layout's has. Phase 3 replaces the file; the
  homepage audit now asserts `count(<main>) === 1` and `count(id="main") === 1` rather than
  matching a variant.
- **40 assertions against the production server's HTML**, all passing: one `<main>`, one `<h1>`
  and it is the hero title; all four section ids; the hero eyebrow, supporting paragraph and both
  CTAs verbatim; PART5's "View all products" terminator.
- **Ecosystem (§12.9), parsed:** `preserveAspectRatio="none"` + `non-scaling-stroke` present; the
  SVG is `aria-hidden` with an `sr-only` figcaption carrying the meaning; **no `<text>` anywhere
  in the SVG** (§12.9 bans it outright); stroke is `var(--line)`, not a literal; exactly 7
  `.eco-line` segments and 4 `.eco-node`s; the root is not a link.
- **Products:** three cards, three dashboard previews each with an "Illustrative preview…"
  caption, statuses rendered as text (never colour alone), and Nexora's CTA is the honest "View
  roadmap" rather than "Explore Nexora".
- **The live-target filter works:** "View careers" renders, **"Internships" does not**, and
  `/careers#internships` appears nowhere in the document.
- **The entrance is CSS (§22.3):** `.hero-item` present, the H1 text is in the server HTML, and
  **no inline `opacity: 0` anywhere** — the blank-page failure mode a JS-animated hero ships.
- **Emitted-CSS audit:** `@keyframes hero-enter`, `.hero-item`, `@keyframes eco-draw`,
  `.eco-line { transform-box: fill-box }`, `.eco-node`, `max-w-sm`, and the reduced-motion kill
  all present. Off-scale spacing sweep clean. Phase 1's CSS invariants re-checked — no regression.
- **No icon leak:** grepped every client chunk for the product/principle icons — zero hits.

### Browser verification still outstanding — NOT claimed as done

New in Phase 3, on top of everything carried from Phases 1–2 (see CONTINUE.md):

| Check | Why it needs a browser |
| --- | --- |
| **The ecosystem connectors actually land on the node edges** | The geometry is deterministic *if* the rows are equal — which holds only while the four nodes render at the same height. Longest product name is "Print360"; nothing should wrap. **Unverified at 320px**, where wrapping would break the alignment. |
| **The hero entrance runs and the H1 is not invisible** | `both` fill mode holds `opacity: 0` until the animation starts. If the keyframes fail to match, the LCP element is blank. The CSS is in the emitted stylesheet; nobody has watched it play. |
| **The alternating flip reads correctly at `lg`** | `order` is visual-only and DOM order is always text-then-media, so reading order is safe by construction — but whether it *looks* alternating is not checkable from markup. |
| **`EditorialTwoColumn`'s sticky rail** | `lg:sticky` + `self-start`; a sticky element as tall as its container silently does nothing. |
| **The Timeline at 7 steps × 4 columns** | Wraps to two rows by design. Whether that reads as a sequence is a judgement call. |
| **The dark band (Careers CTA)** | `.surface-inverse` re-points every token in the subtree. The primary button inside it carries `--accent-ink-inverse` — the ADR-018 near-black label. Worth looking at once. |

### Amendment — the footer copyright (owner ruling, 2026-07-16)

**Ruling: use `© 2026 IndieSoft` until `foundedYear` is configured. Do not intentionally render
invalid values. Keep `TODO(owner)`.**

This reverses §19.1's sentinel design, which had the footer print the unset `foundedYear` as
`© 0–2026` on the reasoning that visibly-wrong beats plausibly-wrong. The ruling is right, and
the reason is that **the sentinel was answering the wrong question.** It framed the choice as
"render something invalid" versus "guess a founding year" — but a single-year notice is a third
option and it is simply **true**: `© 2026` asserts that this work is copyrighted in 2026, which
is the actual publication year and needs no owner input to be correct. Only the RANGE claims when
the company began, so only the range needs `foundedYear`. The fallback is not a placeholder
standing in for the real thing; it is a narrower true statement that widens on its own the moment
the year arrives.

- `footer.tsx` composes the notice: `foundedYear > 0 && foundedYear < buildYear` → a range,
  otherwise the build year alone. The `< buildYear` guard means a company founded this year gets
  `© 2026`, not `© 2026–2026`.
- `TODO(owner)` at both config points — `lib/site.ts` (`foundedYear`) and
  `content/navigation.ts` (`copyrightHolder`) — plus `types/site.ts` and `types/company.ts`.
- **One argument had to be replaced, not just moved.** `copyrightHolder: 'IndieSoft'` was
  previously justified *only* by the sentinel making the footer visibly broken. With the sentinel
  gone that justification is void, so the value now stands on its own: a copyright notice in a
  **trade name** is ordinary practice and not a misrepresentation — less precise than the
  registered entity, not false. What would NOT be safe is a guessed suffix ("IndieSoft Ltd"),
  which asserts a legal form and a jurisdiction. That remains unwriteable.
- The rendered-HTML audit inverted with it: it now asserts **no `© 0`** and **no range**, the
  latter because a range appearing would mean someone had invented a founding year.

---

## Phase 4 — Products ✅

`/products` and `/products/[slug]` ×3, statically generated, with SoftwareApplication and
BreadcrumbList JSON-LD. **Every product page renders 3 of PDG's 11 sections** — the other eight
need content that exists in no file here, and each is a `TODO(owner)`.

### Gates

| Gate | Result |
| --- | --- |
| `npm run build` | ✅ exit 0 — 3 slugs prerendered via `generateStaticParams` |
| `npm run lint` | ✅ exit 0 |
| `npm run typecheck` | ✅ exit 0 |
| `npx prettier --check .` | ✅ clean |

| Route | Size | First Load JS |
| --- | --- | --- |
| `/products` | 821 B | 107 kB |
| `/products/[slug]` ×3 | 821 B | 107 kB |

### The ruling that unblocked this phase

**Owner: "Unknown information should be marked TODO(owner)."** That reverses §15.3, which argued
at length that every `Product` field must be required — *"an optional field on a content type
means 'some products render this section and some don't', which is not what PDG says"*.

That reasoning was sound and it lost to the ruling, knowingly. The predicted consequence is
exactly what shipped: a three-section product page. The alternative was inventing features for
shipped software, which no type makes safe.

**What protects §15.3's intent now that the type doesn't:**

1. Every gap is a `TODO(owner)` in `content/products.ts`, named field by field, with the PDG
   section it blocks.
2. **A section renders only when its content exists.** No heading over an empty div, no lorem, no
   "coming soon" — verified against the emitted HTML on all four routes.
3. All three products lack the *same* fields, so the pages are consistent today. §15.3's real
   fear — one product rendering a section its neighbour lacks — arrives the day ONE product's
   content lands. **Populate all three together, or accept that asymmetry deliberately.**

### Deviations, and why

1. **`Product`'s six page fields are now optional** — the ruling above. `description`,
   `overview`, `features`, `stack`, `roadmap`, `faqs`.
2. **`Organization` JSON-LD pulled forward from Phase 9.** Not ambition — necessity.
   `SoftwareApplication.publisher` is an `@id` reference, and with no Organization emitted
   anywhere it pointed at an entity nothing defined: broken structured data on all three product
   pages. The Phase 2 deferral blamed OQ-9, but **that was the type's mistake, not the schema's**
   — schema.org does not require `logo`. It is now optional and omitted, as are `sameAs`
   (never emitted empty: an empty array claims the company has no presence anywhere) and
   `contactPoint`. An incomplete Organization is a degraded rich result; a missing one is no
   entity at all.
3. **`operatingSystem` is optional and keyed by slug.** §18.5: Print360 → `Android` is SOURCED
   (CONTENT_DATABASE: "built for Android devices"); Dairy360 and Nexora → "Web" is **inferred**,
   and §18.5 asks the owner to confirm before emitting. So Print360 carries it and the other two
   omit it. A `Record` rather than a default, because a default would silently give every future
   product a platform nobody confirmed.
4. **One preview per product page, not two.** §11.4 lists a `DashboardPreview` in the Hero AND a
   standalone "Dashboard / UI Preview" section. There is one spec per product, so both means the
   identical preview twice. PDG's Hero mandates a code-built preview by name, so the hero keeps
   it. A second presentation needs a second spec, not a second render.
5. **`TechnologyList` is not built**, though §11.3 puts it on the listing cards. `stack` is
   TODO(owner) on all three, so there is nothing to render. A component with no content is the
   speculative abstraction PART9 forbids; it lands with the data. Cards show `highlights`
   (PART5 verbatim) instead.
6. **`productSummaries` is now a derived view, not a second array.** Phase 3 shipped two
   hand-maintained arrays — a drift waiting to happen, where a status changed in one would put
   the homepage card and the product page in disagreement about the same product. `Product
   extends ProductSummary`, so one array satisfies both.
7. **The `[slug]` page wires `overview → Prose` conditionally** even though no product has one.
   `Prose` exists and the mapping is exact, so the section appears the moment the field is filled.
   The five sections whose components do NOT exist (Feature Showcase, Architecture, Stack,
   Roadmap, FAQ) are not wired — none could be exercised.

### Verifications performed

- **43 assertions against the production server's HTML**, all passing.
- **`publisher` resolves:** every `SoftwareApplication`'s `publisher['@id']` matches an
  `Organization['@id']` emitted on the same page — parsed, not assumed.
- **The honesty rule, machine-checked:** no `offers`, no `aggregateRating`, no `review` on any of
  the three. §18.5 calls a fabricated `aggregateRating` the highest-consequence honesty failure
  available in this codebase.
- **`operatingSystem`:** present and `"Android"` on Print360; **absent** on Dairy360 and Nexora.
- **No placeholders reached any page:** no `TODO`, no "coming soon", no lorem, no empty `<h2>`.
- **BreadcrumbList:** `Home > Products > {name}`, final item omits `item`, intermediates carry it.
- **A bad slug returns HTTP 404** (`dynamicParams = false`).
- **`/products` cards carry no preview** — PART5's field list has none; FIGMA gives the *home*
  card one. Same component, different variant.
- **Regression:** the shell, homepage and JSON-LD escaping suites all still pass. Two of my own
  assertions were stale and inverted with the behaviour — `verify-shell` asserted "no ld+json on
  the shell", which was correct for Phase 2 and is now the wrong test.
- **One false alarm worth recording:** the "preview renders once" check failed on all three until
  I looked — Next serialises the whole tree into the RSC flight payload, so *any raw string
  appears twice on every page*. The markup had exactly one `<figure>`. **Count elements, not
  strings.**

### Browser verification still outstanding — NOT claimed

| Check | Why |
| --- | --- |
| **Do the product pages look finished, or unfinished?** | Three sections is honest but thin. Whether a hero + preview + CTA reads as "a polished SaaS page" (PDG's Final Principle) is a judgement only a person can make — and the answer may be "wait for content before launching these routes". |
| The `device`-frame preview at `size="large"` in the hero's second column | Print360's frame is the one whose form factor differs; unverified at any width. |
| Rich Results Test on `SoftwareApplication` | Blocked on OQ-4 (needs a public URL). |

---

## Phase 5 — Services ✅

`/services`, one static route. PART5: *"One page only. Anchor navigation. Editorial layout."* Six
groups + a zero-JS sticky anchor nav. **Renders 2 of PART5's 5 per-category fields** — Overview and
Capabilities. Typical Deliverables, Technologies and the per-category CTA need content that exists
in no document; each is a `TODO(owner)` in `content/services.ts`. **Industries is absent.**

### Gates

| Gate | Result |
| --- | --- |
| `npm run build` | ✅ exit 0 — `/services` prerendered ○ Static |
| `npm run lint` | ✅ exit 0 |
| `npx tsc --noEmit` | ✅ exit 0 |
| `npx prettier --check .` | ✅ clean |

| Route | Size | First Load JS |
| --- | --- | --- |
| `/services` | 815 B | 107 kB |

**Client budget: 9 slots, 5 used — unchanged.** `/services` ships **zero route-specific client
JS**, which is the whole point of the AnchorNav ruling: the nav is `<a href="#id">`, the stickiness
is `position: sticky`, the smooth scroll is `scroll-behavior` from globals.css §5, and §9 disables
it under `prefers-reduced-motion`. Every part is CSS.

### The arithmetic §11.5 got wrong, and it would have shipped

§11.5: *"`scroll-margin-top` on each `<section id>` clears the sticky header."* **It accounts for
the header and not for the AnchorNav** — which §11.5 itself makes sticky in the same paragraph. A
jump link would have landed every heading underneath the nav that sent you there.

The fix is arithmetic, and the two numbers are now coupled in code and named in both files:

| | | |
| --- | --- | --- |
| `Navbar` | `h-20` | 80px |
| `AnchorNav` | `md:h-12`, sticky at `md:top-20` | 48px (border-box — the border is *inside*) |
| **sticky stack** | | **128px** |
| the six `<article id>` | `md:scroll-mt-32` | **128px** ✅ exact |

`scroll-mt-32` is the **last step on the closed spacing scale**, so there is no slack: change
`md:h-12` and the anchors break with no gate to catch it. Verified against the emitted CSS, not
assumed — `--spacing-20: 5rem`, `--spacing-12: 3rem`, `--spacing-32: 8rem`.

### Deviations from the plan, and why

1. **`AlternatingSections` gained `anchorOffset`** (`'header'` | `'header-and-nav'`) — the fix
   above. A closed union over a `Record`, like `Section`'s backgrounds; it is not a spacing knob.
   Defaults to `'header'`, so **every existing call site is byte-identical**.
2. **`AlternatingSections` gained `headingLevel`** (`2 | 3`, default `3`). §11.5 specifies
   `Heading level={2}` per group; the component hardcoded `<h3>`. On `/services` the six groups
   ARE the top-level sections under the hero's `<h1>`, so `h3` would skip a level (PART4:
   *"Maintain heading hierarchy"*). **It moves the tag, never the size** — `text-h2` either way,
   the same decoupling `Heading`'s `as` prop exists for. The homepage still renders `<h3>`.
3. **Mobile recomposes rather than shrinks.** Below `md` the nav is **not sticky** and the items
   **wrap**; above it, sticky and one row. Six labels wrap to three rows at 320px, and a 132px bar
   pinned over a 568px viewport is a quarter of the screen. PART3: *"Never simply shrink desktop
   layouts. Recompose layouts where needed."* This is why `anchorOffset` resolves to
   `scroll-mt-20` below `md` — nothing extra is sticky there.
   **The one-row-with-`overflow-x-auto` alternative was rejected on focus, not taste:** a
   horizontal scroll container computes `overflow-y` to `auto`, clipping the 2px-offset focus ring
   globals.css §5 owns — on a nav whose entire purpose is keyboard-reachable jump links.
4. **`serviceBlocks` and `serviceAnchors` now live in `content/services.ts`; `app/page.tsx` imports
   the first instead of mapping inline.** *This edits Phase 3, and deliberately.* Phase 5 is the
   moment the second call site appears, and the alternative was a second copy of the same six-line
   adapter — the drift §12.8 exists to prevent, where `/` and `/services` start describing the same
   service differently. It is the shape `content/cta.ts` already uses. **Rendered output is
   identical**, verified: the homepage still emits six `<article>`s with `scroll-mt-20` and nine
   `<h3>`s. `serviceAnchors` is derived from the same array the sections render, so the nav's ids
   cannot drift from their targets — a link that silently scrolls nowhere is invisible to every gate.
5. **Industries is not wired even conditionally — a deliberate departure from Phase 4's
   `overview` precedent.** That field was wired-but-empty because *the mapping was exact* and
   `Prose` existed. Here it is not: §11.5 sends Industries to `FeatureGrid`, which requires a
   `FeatureItem` per entry, which requires an **`icon` that `Industry` does not have**. Wiring it
   means choosing an icon per industry — inventing the presentation of content that does not exist,
   to exercise a path nobody can test. §14.3.6: *"No document names a single industry."*
6. **No per-group Deliverables / Technologies / CTA sections** (§11.5 lists all three).
   `TODO(owner)`; `TechnologyList` remains unbuilt, the same call as Phase 4 §5. The page closes
   with the shared `contactCta` band — PART5 gives each category a CTA and names no destination for
   one, and PART4 says *"No page-specific copy"*.
7. **No `ServiceRepository`, and this is not a deviation** — worth recording because it looks like
   one. `types/repositories.ts` declares four repositories (Product, Career, Blog, Contact); the
   plan names no fifth. The repositories are the seam for *entity collections that will come from
   an API*. Service copy is marketing content, and `/` already imports `serviceSummaries` from
   `content/` directly, as it does `principles`, `processSteps` and `cta`. `/services` follows the
   established pattern rather than inventing a seam PART13 never asked for.
8. **No `loading.tsx`** — unlike `/products`. That boundary exists on the product routes because
   they `await` a repository. `/services` awaits nothing, so there is no async boundary to suspend
   and a skeleton would be unreachable code. It lands if services ever move behind the seam.
9. **No JSON-LD.** §11.5's tree emits none. `Service` needs an `areaServed`, which is
   [OWNER INPUT REQUIRED] for the same reason `industries` is empty. Organization ships from the
   root layout on this route as on every other. Phase 9 audits the set.

### Verifications performed

All against the **emitted HTML and the compiled CSS**, never the source.

- **1 `<main>`, 1 `<h1>`, 0 `<h3>`** — `headingLevel={2}` took effect; the outline is h1 → h2 with
  no skip.
- **Six `<a href="#…">` match six `<article id="…">` exactly.** Diffed, not eyeballed; the only
  extra fragment on the page is the skip link's `#main`.
- **All 23 capabilities render**, per group: 4 · 4 · 4 · 3 · 4 · 4 — PART5's counts exactly.
- **`Cloud &amp; DevOps` escaped correctly** in both the `<h2>` and the `<meta name="description">`.
  §11.5 calls `/services` *"the route where the serialization bug bites"* — **it does not bite
  here**, and the reason is in the page header: that ruling governs `JSON.stringify` inside a
  `<script type="application/ld+json">`, and this route emits no JSON-LD. React escapes the meta
  attribute.
- **Every utility compiled**, checked by fixed-string match against the stylesheet:
  `md:h-12`, `md:top-20`, `md:sticky`, `md:flex-nowrap`, `md:scroll-mt-32`, `scroll-mt-20/32`,
  `h-(--touch-target-min)`. **The first attempt at this check produced seven false negatives** —
  Tailwind escapes the `md:` colon as a literal backslash, and the grep pattern did not. A
  "❌ MISSING" that is really a quoting bug is exactly how a real one gets waved through.
- **1 `ld+json` script element** (Organization). The *string* appears twice — RSC flight payload.
  **Count elements, not strings**, per Phase 4's note.
- **No duplicate ids. Preflight resets `ul` markers** (`menu,ol,ul{list-style:none}`), so the nav
  needs no `list-none` — matching Phase 2's `NavLinks`.
- **Byte-scan for literal U+2028/U+2029 across `src/`: none.** Run after Prettier.
- **Regression:** the homepage is unchanged by deviation 4 — six `<article>`s, `scroll-mt-20`,
  nine `<h3>`s, one `<h1>`.

### Two findings the sweep did not catch, and one it cannot

1. **My own comment compiled into the stylesheet.** The first draft of `anchorOffset`'s doc block
   argued against *"reaching for `scroll-mt-[136px]`"* — and **Tailwind v4 scans raw source text,
   comments included**, so the prose emitted a real `.scroll-mt-[136px]{scroll-margin-top:136px}`
   rule into the production CSS. The comment created the escape hatch it forbade. Caught by parsing
   the CSS; fixed; the file now carries a warning not to illustrate the point that way again.
   **An arbitrary value compiles regardless of the closed scale** — that is what makes this class of
   mistake silent, and why it is worse than an off-scale `w-64`, which at least fails loudly by
   rendering nothing.
2. **The CONTINUE.md sweep has two blind spots.** Its regex matches `scroll-mt-32` but not
   `scroll-mt-[136px]` — **bracketed arbitrary values, the exact thing the closed scale exists to
   prevent, are invisible to it**. It also cannot tell code from comments: its `w-64` hit is inside
   a `card-specimens.tsx` comment that says `w-64` would not compile. Both are recorded in
   CONTINUE.md with the wider pattern.

### A live defect in Phase 4, found and NOT fixed

**`h-64` and `w-40` emit no CSS at all.** The scale is closed, so `--spacing-64` and
`--spacing-40` do not exist and the utilities are dropped silently — verified: no rule of any form
for either appears in the stylesheet. Two files use them:

| File | Utility | Effect |
| --- | --- | --- |
| `app/products/loading.tsx:29` | `h-64` | the three skeleton cards have **zero height** |
| `app/products/[slug]/loading.tsx:14,16` | `w-40`, `h-64` | the bar has no width; the preview block has **zero height** |

**It does not block Phase 5 and was left alone under "do not modify previous phases".** Impact is
low — §10.3's own comment says these boundaries rarely paint while the routes are static — but they
are the first thing to paint the day the repositories move behind an API, which is precisely what
they were written for. **This is the `w-64` failure CONTINUE.md already warns about, still live.**
Two lines to fix; someone should own it.

### Browser verification still outstanding — NOT claimed

| Check | Why |
| --- | --- |
| **The sticky stack at `md`, 768–1024px** | The 80 + 48 = 128px arithmetic is verified in the CSS and unverified in a viewport. Click each of the six links and confirm the heading clears the nav. |
| **The `md` boundary itself (768px)** | Six labels on one row must fit 720px of container. Calculated to ≈557px; if a label wraps at exactly 768px the nav grows past 48px and every anchor lands short. |
| **The wrap-to-static nav at 320px** | Three rows, not sticky. Confirm it does not dominate the viewport and that the tap targets stay 44px. |
| **Focus ring on the nav links while stuck** | The ring is 2px at 2px offset on a 44px link in a 48px bar. No overflow container clips it *by construction*; unconfirmed by eye. |
| **`prefers-reduced-motion` on an anchor click** | globals.css §9 sets `scroll-behavior: auto`. A-14 calls smooth-scroll a documented vestibular trigger — this is the route where it fires. |
| **Does two sections per group read as "editorial"?** | PART5 asks for an editorial layout. Overview + capabilities, six times, with no media column is honest — whether it reads as finished is a judgement only a person can make. Same question the product pages carry. |

---

## Phase 6 — Careers ✅

`/careers` and `/careers/[slug]`, plus the mock application form. **`/careers/[slug]` generates
zero pages**, because `openRoles` is `[]` (OQ-7) and that is the honest v1 answer. **Two of
§11.6's six landing sections are absent** — Hiring process and Benefits, both [OWNER INPUT
REQUIRED] by name in §14.4.2. **No JobPosting JSON-LD**, and that one is not a gap.

**The homepage's "Internships" button renders for the first time since Phase 3.**

### Gates

| Gate | Result |
| --- | --- |
| `npm run build` | ✅ exit 0 — `/careers` static; `[slug]` prerenders 0 pages, legally |
| `npm run lint` | ✅ exit 0 |
| `npx tsc --noEmit` | ✅ exit 0 |
| `npx prettier --check .` | ✅ clean |

| Route | Size | First Load JS |
| --- | --- | --- |
| `/careers` | 825 B | 107 kB |
| `/careers/[slug]` | 3.24 kB | **109 kB** |

**Client budget: 9 slots, 6 used.** `ApplyForm` is the first route-specific client component
since Phase 2 and the only one outside the shell. It costs **+2 kB on `/careers/[slug]` alone** —
no other route moved. `/careers` itself ships zero route-specific client JS.

`/`, `/products` and `/products/[slug]` grew 821 B → 825 B. That is not drift: it is the
"Internships" button, which now renders (below).

### The button that was waiting for this phase

`content/cta.ts` has carried `'/careers#internships'` **commented out** since Phase 3, with the
homepage's Careers CTA rendering that action as **nothing**. Phase 6 ships
`<Section id="internships">` and uncomments the target in the same commit. Verified across both
pages: the homepage emits `href="/careers#internships"`, and `/careers` emits `id="internships"`.

§14.2.1 is why the mechanism exists, and it is worth restating because it is the one failure no
gate catches: **a missing anchor lands on a real page and silently does not scroll.** The build is
green, the link is not broken, and the button just quietly does nothing. `LIVE_TARGETS` and that
`id` are now two halves of one fact — rename the section and the line in `cta.ts` is the other
half of the change.

### The three deliverables that could not ship, and why

§14.4.2 lists **four separate Phase 6 blockers**. Three of them delete a section rather than
degrade it:

| Blocked | §14.4.2 row | Why it is not writeable |
| --- | --- | --- |
| **Open roles** | "Open positions: title, location, employment type, `datePosted`, responsibilities, requirements" | Six facts per role, none of them ours. `openRoles: []`. |
| **Hiring process** | "Hiring process steps" | "Screen → Take-home → Pair → Offer" describes a process that exists or does not, **and a candidate would prepare for it.** Unlike the seven DEVELOPMENT steps, which PART5 names verbatim (§14.3.7), no document names a single hiring stage. |
| **Employee benefits** | "Employee benefits" | **A benefit is a contractual fact.** Inventing "flexible hours" is not a copy liberty — it is a claim someone could accept a job on. |
| **Internship programme terms** | "Internship programme terms" | Whether a programme runs, when, and on what terms. The **section and its anchor ship anyway** — only the prose is missing. |

`Timeline` and `FeatureGrid` are both built and both already used. **The gap is content, not
components** — which is precisely why `types/career.ts` declares no `hiringProcess` or `benefits`
field at all rather than optional ones. An optional field invites a future author to fill it from
imagination; no field makes adding the slot a decision, taken with that comment in front of them.

### No JobPosting JSON-LD — the one not to "fix"

§10.2 and §11.6 both put `JobPosting` on `/careers/[slug]`. It is not emitted, and the ruling was
already written above the type in `types/json-ld.ts` before this phase started:

> *"BLOCKED IN FULL — every required property is a real-world fact that appears in no document…
> **the goal is not emitting this schema at all until applications reach a human.**"*

Three independent reasons, any one sufficient:

1. **`hiringOrganization` needs the legal entity name; `jobLocation` needs an address.** Both are
   OQ-5, unanswered. `Organization` ships without them because schema.org does not require them
   *there*; JobPosting does require them *here*.
2. **The apply form is a mock that persists nothing.** JobPosting advertises a role into Google
   Jobs. `directApply` would have to be `false` — and even then the schema sends real candidates
   to a form that drops their application, with Google's endorsement.
3. There is no role to describe.

The type stays, unused, as the record of what emitting it costs. Wire it when applications reach a
human **and** OQ-5 is answered — not when the first role lands. `BreadcrumbList` does ship: a
trail is a navigational fact about this site, not a claim about employment.

### Deviations from the plan, and why

1. **The `[slug]` segment generates zero pages, and ships anyway.** §11.6 is explicit — *"the
   route still must build"* — so the file exists now rather than arriving with the first opening.
   `dynamicParams = false` + an empty closed set means every `/careers/*` request 404s through the
   segment's own `not-found.tsx`, **which is currently the only thing the segment renders.** That
   made its copy load-bearing rather than a fallback, and it is why it does not say "this role has
   been filled" — we do not know that.
2. **The Server Action lives in `lib/actions/careers.ts`, not `app/careers/[slug]/actions.ts`.**
   Co-locating actions with routes is the Next convention; **nothing in `components/` imports from
   `app/`** anywhere in this codebase, and `ApplyForm` lives in `components/forms/`. Co-location
   would have made it the first component to point back up the stack, to buy proximity. §12.9
   fixes `ApplyForm`'s props at `{ jobSlug }`, so the action cannot arrive by prop either.
3. **`ApplyForm` uses `onSubmit`, not `<form action={…}>`.** The progressive-enhancement wiring is
   fewer lines and would be right if this posted somewhere. It does not — `apply()` is a mock. A
   `<form action>` works with JS disabled, which here means a full page navigation whose only
   outcome is a cheerful message that no application was recorded. **Requiring JS to reach a mock
   is the honest failure mode; silently "succeeding" without it is not.** First thing to revisit
   when applications reach a human.
4. **Validation runs twice, deliberately, through one function.** `lib/validation.ts` is called in
   the form and again in the action, because **a Server Action is a public HTTP endpoint** — Next
   gives it an ID and anything can POST to it. The client check saves a round trip; it is never a
   control.
5. **No `Badge` on `JobCard`.** PART4 closes Badge's union to product status / blog category /
   technology tags, and `badge.tsx` says a fourth use *"is a spec violation, not a design choice"*.
   Employment type is none of the three, so it renders as text with an icon. `Badge`'s `status`
   prop is typed `ProductStatus` and would not have accepted `EmploymentType` regardless.
6. **`Career.stack` renders through `FeatureList`, not `TechnologyList`.** §12.5 types
   `TechnologyList` as categorised groups with a **required `note`** per item (PDG: *"Avoid logo
   walls without explanation"*). `Career.stack` is a flat `string[]`. Inventing a category and a
   justification per entry to fit the richer component would be writing content, not rendering it.
7. **`types/career.ts` gained `life` and made `internships` optional.** `CareersPage` shipped in
   Phase 0 with no slot for PART5's "Life at IndieSoft" section, which §11.6 renders. `internships`
   became optional under Phase 4's owner ruling — the section ships, its prose does not.
8. **`lib/validation.ts` lands here, not in Phase 7.** `contact.mock.ts` already names the file;
   the apply form is simply the first consumer. The email pattern is **deliberately loose** —
   rejecting a real candidate's real address to feel rigorous is the worse failure by a wide
   margin, and deliverability is only ever proven by sending mail.

### Verifications performed

The `[slug]` segment renders **zero pages**, so nothing about it can be verified from the shipped
build. It was therefore exercised under a **temporary fixture role**, added to `content/careers.ts`,
built, parsed, and **removed before commit** — the real content was restored from a copy taken
before the patch, and `grep -rni 'fixture' src/` returns nothing. Everything below is from emitted
HTML and compiled chunks.

**Shipping state:**

- `/careers`: **1 `<main>`, 1 `<h1>`**, outline h1 → h2 with no skip. Both empty states render.
  `id="internships"` and `id="open-positions"` present.
- **1 `ld+json` element on `/careers` — Organization only.** No JobPosting anywhere.
- **No placeholders reached the page:** no `TODO`, no "coming soon", no lorem.
- **`[slug]` emits no HTML files at all** — `generateStaticParams` returned `[]`.
- Off-scale sweep clean for this phase; **bracketed-arbitrary sweep clean repo-wide.**
- Byte-scan for literal U+2028/U+2029: none.

**Under the fixture:**

- **All seven PART5 §Career Detail sections rendered** — Overview, Responsibilities, Requirements,
  Preferred skills, Technology stack, Application process, Apply form.
- **JSON-LD was `BreadcrumbList` + `Organization`. `JobPosting` absent** — confirmed by parsing
  `@type`, which is the only way to prove a negative here.
- **Every `<label for>` resolved to a real control `id`.** `useId` namespacing works.
- **`aria-describedby` was cloned onto the control**, and only where a hint existed — the three
  fields without one carry no attribute rather than a dangling reference. `form-field.tsx`'s
  central claim, verified rather than trusted.
- **`JobCard` is one link and one tab stop.** The "View role" affordance is a `<p>`, not a second
  anchor to the same place; the heading's stretched pseudo-element carries the click.
- **`JobList` switched branches correctly**: the fixture is `Full-time`, so Open positions rendered
  the card and Internships stayed empty.
- **THE CONTENT LAYER NEVER REACHED THE CLIENT.** Zero client chunks contained `openRoles`, the
  fixture's responsibilities, or its title. `submitApplication` appears in one client chunk as a
  `createServerReference` **ID and fetch stub — not the repository body**. That is the
  `server-only` guard plus the Server Action doing exactly the job INTEGRATION.md §3 designed them
  for, and it is the one thing the build passing already implied: had `ApplyForm` imported
  `careerRepository` directly, `server-only` would have failed it.

**Regression:** the homepage still has 1 `<h1>` and its six service blocks; the "Internships"
button now renders and its target resolves.

### Browser verification still outstanding — NOT claimed

| Check | Why |
| --- | --- |
| **The apply form, end to end** | The one thing the fixture proved statically and cannot prove live: submit empty → four errors announce at once; submit valid → the form is replaced by the success banner. Under NVDA/VoiceOver, since `role="alert"` vs `role="status"` is the entire design. |
| **The success path with JS disabled** | It does not work, by design (deviation 3). Confirm it fails *visibly* rather than appearing to submit. |
| **`/careers` at 320px** | Two empty states and a 2-column culture grid. |
| **The hero's `#open-positions` / `#internships` jumps** | `[id]:target`'s 80px clears the header; unverified in a viewport. |
| **Does a page of empty states read as honest or as broken?** | `/careers` currently has no roles, no hiring process and no benefits. It is truthful. Whether it reads as a company worth applying to is a judgement only a person can make — and the answer may be "answer OQ-7 before launching this route". |

---

## Phase 7 — Company ✅

`/about` and `/contact`, the FAQ with FAQPage JSON-LD, and the contact form. **`/about`
renders 6 of PART5's 8 sections** — Story and Open Source are owner facts. **`/contact` has no
contact details**, because no document contains one, and that is the defining fact about the route.

**Also fixed: Phase 4's zero-height loading skeletons, live since Phase 4.**

### Gates

| Gate | Result |
| --- | --- |
| `npm run build` | ✅ exit 0 — both routes static |
| `npm run lint` | ✅ exit 0 |
| `npx tsc --noEmit` | ✅ exit 0 |
| `npx prettier --check .` | ✅ clean |

| Route | Size | First Load JS |
| --- | --- | --- |
| `/about` | 828 B | 107 kB |
| `/contact` | 1.75 kB | **110 kB** |

**Client budget: 9 slots, 7 used.** `ContactForm` is the seventh. `/about` ships zero
route-specific client JS; the FAQ accordion is a Server Component on both.

### The bug fix, and the sweep that could never go green

**`h-64` and `w-40` emitted no CSS at all** — off the closed scale, so the utilities were dropped
silently and Phase 4's skeleton blocks had **zero height**. Three lines, two files, `h-32`/`w-32`.
Verified: both now compile.

Then the sweep still showed `h-64`. **All remaining hits were comments warning about it** —
including two I wrote in Phase 6. The sweep greps source text and cannot tell code from prose, so
naming the trap kept its own detector permanently dirty: a green run was impossible, every run
needed eyeballing, and a check nobody can trust is a check nobody reads. Three comments
genericised. **The off-scale sweep is now CLEAN for the first time in the project.**

This is Phase 5's lesson in its milder form — there, a comment arguing against an arbitrary
utility *compiled it into production CSS*. The general rule, now applied three times: **do not name
the forbidden thing in a comment.** Describe it.

### The response time that shipped by accident

`contact.mock.ts`'s success message read **"We will reply within two business days."** since Phase
0. That is not microcopy — **a response time is contact information**, it is OQ-5, and no document
states one. It survived six phases because **no form existed to render it**, and Phase 7 is the
phase that would have put an invented SLA on screen.

Corrected to a message that is true of a mock: it says we have the message, not that anyone will
reply or when. `ContactDetails.responseTime` now exists as an owner field, so the next person to
want one has somewhere honest to put it.

**Content can ship before its surface does, and no gate can see copy.** That is the finding.

### `/contact` has no contact details, and that is the route

§11.7: *"`/contact` is the only route where a contact address is unavoidable, and **no document
contains one**."* Email, phone, address and response time are all OQ-5. So the two-column split
§11.7 draws renders as **one column**, and `contact.details` is optional and absent.

Every alternative is an invented, checkable, publishable fact: a guessed address bounces and the
bounce is ours; a country read off the products' domain is inference; a reply-time is a commitment.

**A FORM IS NOT A CONTACT METHOD.** `contactRepository.submit()` is a mock that persists nothing —
PART6 mandates a mock for v1 and IMPLEMENTATION_ORDER Phase 7 asks for a "Mock submission flow", so
the mock is correct and sanctioned. But the honest summary is that **the route works and has no
destination.** Nobody can currently reach anyone through it.

> **This is a launch decision, not an engineering one. `/contact` should not launch until OQ-5 is
> answered.** The page is correct; it lacks a recipient. Populate `contact.details` and the info
> column appears with no code change.

### `/about` — 6 of PART5's 8 sections

| Section | Status |
| --- | --- |
| Mission · Vision | ✅ **CONTENT_DATABASE verbatim** (§14.3.1) — the only supplied copy on the page |
| How We Build | ✅ write-fresh (§14.4.1: *"Approach, not history"*) |
| Engineering Principles | ✅ **reuses `content/company.ts`** — same six as the homepage |
| Products | ✅ `EcosystemVisualization`'s second use (FIGMA: "About — Product Ecosystem") |
| Future Direction | ✅ write-fresh — direction, never a roadmap or a date |
| **Story** | ❌ §14.4.2, owner — **"Company story / founding narrative"** |
| **Open Source** | ❌ §14.4.2, owner — *"or 'none yet'"* |

**§14.4.1 draws the line in three words**: the writeable About sections are safe because they are
*"Approach, not history"*. **A story is history.** "Two engineers who kept meeting the same
problem…" is warm, plausible, and an invented fact about real people.

Open Source is included in the design and omitted from the page: §11.7 is explicit that FIGMA
omitting it is **not** evidence there is no open-source work (CRITIQUE §0.2). *"Nothing yet"* is a
legitimate answer that **removes the section** — which is why the field is optional and the section
is conditional rather than shipping "We believe in open source" over an empty list.

### The FAQ, and the seven questions that are not asked

§14.4.1 lists FAQ answers as write-fresh; §14.2 says PART5 supplies *"categories only, not one
question or answer"*. Together those make `content/faq.ts` the easiest file in the codebase to
fabricate in:

> **An answer that states a price, an SLA, a turnaround, a headcount or a location is an owner fact
> wearing a question mark.**

So a question whose honest answer we do not have **is not asked** — a question with a hedged
non-answer reads as evasion, where absence at least reads as absence. Ten questions ship across
PART5's five categories. Seven are recorded in the file as deliberately absent: cost, turnaround,
response time, location, team size, our stack (§14.3.10: unconfirmed), support contracts. **Support
has one entry** because every "how do I reach you about X" needs a channel OQ-5 blocks; the one
answerable question points at the form on the same page.

**The list is short. That is the honest length. Do not pad it.**

### Deviations from the plan, and why

1. **No `Tabs` component, and the deliverable list asked for "tabs/select".** §21's client-boundary
   table is explicit: *"`Modal`, `Tabs` — no route needs either in v1. **Reserve the tokens; don't
   build the components.**"* The FAQ groups by category through `FaqAccordion groupByCategory`
   (§11.7), and the subject chooser is `Select`, built in Phase 1 and native. Building Tabs would
   have been a speculative abstraction with no call site — the same call made for `TechnologyList`
   (Phase 4) and Industries (Phase 5).
2. **`/contact` renders one column, not §11.7's two.** No details to put in the second. Same
   reasoning as `AlternatingSections` splitting only when there IS a second thing: a half-empty
   grid is a hole, not a split.
3. **`ContactForm` imports `contact.mock.ts` DIRECTLY from a client component**, which looks like
   the exact mistake `server-only` exists to prevent. It is the deliberate exception (INTEGRATION.md
   §3): `server-only` is a **module-level** guard and `contact.mock.ts` imports no content, so there
   is nothing to leak and no Server Action is needed. `career.mock.ts` imports content, so all of it
   is guarded and `ApplyForm` needs `lib/actions/careers.ts`. **The difference is the content
   import, not the domain.** It imports the concrete mock rather than `repositories/index.ts`
   because that barrel also binds two `server-only` repositories.
4. **`buildFaqPageSchema` returns `null` for an empty list.** An FAQPage with no `mainEntity` is not
   a degraded rich result, it is a malformed one that Search Console reports as an error. Same shape
   as `Organization.sameAs` — omitted, never emitted empty.
5. **`AboutContent.principles` does not exist.** PART5 §About's "Engineering Principles" and PART5
   §Why IndieSoft's six are the same six; `/about` reuses `content/company.ts`. A second copy is how
   the homepage and `/about` start disagreeing about what we believe.
6. **`validateContact` shares `EMAIL_PATTERN` and `isBlank` with `validateApplication`.** Two email
   regexes in one codebase is how `/contact` starts accepting an address `/careers` rejects, and
   nobody notices until someone reports that one form works and the other does not.
7. **`company` is expected by §14.2's inventory but is still not exported.** `Company` requires
   `contact: ContactDetails` with a **required** `email` — unconstructible without OQ-5. `/about`
   reads `content/about.ts`; nothing needs the record yet. Not stubbed.
8. **No legal routes.** IMPLEMENTATION_ORDER Phase 7 lists `/about` and `/contact` only; §11.8 files
   `/legal/*` under "Phase 7, Milestone 8", and OQ-8 is unanswered. PART9's escape hatch is explicit
   that with no policy text **the legal routes are omitted cleanly** — and `LIVE_TARGETS` already
   withholds their links, so nothing dead-ends.

### Verifications performed

Against the emitted HTML and compiled CSS, never the source.

- **`/about`: 1 `<main>`, 1 `<h1>`**, outline h1 → h2, no skip. Mission and vision present
  **verbatim**. **Story and Open Source absent** from the markup.
- **`/contact`: 1 `<main>`, 1 `<h1>`, 1 `<form>`, 10 `<details>`, 2 `ld+json`** (Organization +
  FAQPage).
- **THE LOAD-BEARING CHECK — every one of the 10 FAQPage answers is present in the DOM while
  collapsed.** Parsed the emitted schema, then confirmed each `acceptedAnswer.text` appears in the
  markup. This is the property the whole native-`<details>` ruling exists to protect: a JS accordion
  that unmounted closed answers would leave the schema advertising questions Google cannot find, and
  **the page would look identical**.
- **No `<details>` carries `open`** — nothing pre-expanded. Exclusive grouping is per-category
  (2/2/3/2/1 = 10), so opening a Products question does not close a Company one.
- **The form is PART5's exactly:** name · email · company · subject · message. Every `<label for>`
  resolves to a real control id. Four subjects, in PART5's order. **Four required markers — Company
  is the one without**, and it is labelled "Optional." in words.
- **INVENTED CONTACT INFO SWEEP — clean.** No email address, phone number, "based in", or reply-time
  claim in the emitted HTML of either route. Repo-wide: **zero email literals, zero hardcoded
  domains** (F8). The sweep initially hit a plausible address inside my own comment; genericised for
  the same reason as the `h-64` comments.
- **Accordion CSS compiled:** `.faq-answer{grid-template-rows:0fr}` and
  `details[open]>.faq-answer{grid-template-rows:1fr}`.
- **Off-scale sweep: CLEAN, project-wide, for the first time.** Bracketed-arbitrary sweep clean.
  Byte-scan for literal U+2028/U+2029: none.

### Browser verification still outstanding — NOT claimed

| Check | Why |
| --- | --- |
| **The accordion's `0fr → 1fr` transition** | The documented PART7 deviation. Confirm it animates, that `min-h-0` is doing its job (without it the row never closes), and that reduced-motion flattens it via §9's 1ms collapse. |
| **The exclusive accordion** | `<details name>` is the newest thing on the site. Safari/Firefox support for exclusive groups is recent — confirm it degrades to independent toggles rather than breaking. |
| **The contact form end to end** | Submit empty → four errors announce at once; submit valid → the form is replaced by the banner. Under NVDA/VoiceOver, since `role="alert"` vs `role="status"` is the design. |
| **The native `<select>` on iOS and Android** | The whole argument for native-over-custom is the OS picker. Nobody has seen it. |
| **`/about` at 320px** | The ecosystem's second use — the connector geometry that Phase 3 never verified, now on a second route. |

---

## Phase 8 — Blog ✅

`/blog` and `/blog/[slug]`, `PostCard`/`PostMeta`/`RelatedPosts`, and `BlogPosting` JSON-LD.
**`posts` is `[]`**, so `/blog` renders its empty state and `/blog/[slug]` generates zero pages.
**Not one of PART5's three launch articles was written**, and that is the honest output — three
independent blockers stand, any one of which is sufficient.

### Gates

| Gate | Result |
| --- | --- |
| `npm run build` | ✅ exit 0 — `/blog` static; `[slug]` prerenders 0 pages |
| `npm run lint` | ✅ exit 0 |
| `npx tsc --noEmit` | ✅ exit 0 |
| `npx prettier --check .` | ✅ clean |

| Route | Size | First Load JS |
| --- | --- | --- |
| `/blog` | 831 B | 107 kB |
| `/blog/[slug]` | 1.27 kB | 107 kB |

**Client budget: 9 slots, 8 used.** `ScrollProgress` is the eighth — built in Phase 1 and, until
now, with **no call site anywhere**. It costs so little that `/blog/[slug]` still rounds to 107 kB:
a hook, a rAF read and a `transform`. `/blog` ships zero route-specific client JS.

### Why no article was written

| # | Title | Blocked by |
| --- | --- | --- |
| 1 | Building a Multi-Tenant Dairy ERP | **OQ-6** — needs owner technical detail |
| 2 | Offline-first Thermal Printing in React Native | **OQ-6** — same |
| 3 | Why We Chose PostgreSQL + Prisma | **Its premise may be false** |

Plus one that blocks all three: **author identity and publish dates are [OWNER INPUT REQUIRED]**
(§14.4.2). `BlogPost` requires `author` (name + role) and `publishedAt`, so a post **cannot be
constructed**. An invented byline is a claim that a named human wrote something; an invented date
is machine-readable and lands in `datePublished`.

**Articles 1 and 2 need MATERIAL.** §14.4.1 scopes them as *"Needs owner technical detail as input,
but the writing is ours"* — the same OQ-6 access gap as the product pages. PART5 demands *"400–600
words. Honest. Technical. **No AI filler.**"* **A 500-word technical article about a system nobody
here can read IS AI filler** — that is the definition of the thing PART5 bans, not a near miss.
Multi-tenancy has a dozen plausible implementations; picking one and describing it convincingly is
fabrication with citations.

**Article 3 needs PERMISSION, and that is a different kind of blocked.** §14.3.10: *"the title
asserts a real decision by real people. The only corroboration anywhere is PART13, which is a
blueprint for a **future** backend that does not exist in v1."* No amount of owner-supplied detail
fixes it if the answer is "we do not use Prisma" — **the article is then retitled or replaced, a
content decision rather than a writing task.** `content/posts.ts` carries the full ledger and
re-records the false lead: `PostgreSQL`/`Prisma` in PART13 and INTEGRATION.md describe **this
website's** future backend, not any product's stack.

### Deviations from the plan, and why

1. **The body stays `string`; `PostBlock` is not built. THE PLAN CONTRADICTS ITSELF HERE.** §11.8's
   tree says the body is *"`readonly PostBlock[]`, not a string"* and §12.7 repeats it — but
   **`PostBlock` is defined nowhere**: not in §15, not in the type inventory, not in the codebase.
   §15's own `BlogPost` says `readonly body: string`, and that is what Phase 0 shipped.
   Left standing deliberately: **the right representation cannot be chosen without a real article.**
   A 400–600 word technical piece may want headings, code blocks and figures — or four paragraphs.
   Inventing a block union to serve content that does not exist is a type, a renderer and a switch
   with zero call sites. `Prose`'s selectors are already descendant (`[&_p]`, not `[&>p]`) precisely
   so a future block renderer that wraps content in `<figure>`/`<section>` keeps working — §12.7
   anticipated it. **Whoever writes the first article resolves this, with the article in front of
   them.**
2. **No category filter, and its route shape is genuinely unresolved.** §11.8 draws
   *"`/blog?category=…` **or** `/blog/category/[slug]` (route shape per §4)"* — and §4 does not
   resolve it; nor does the route table. It cannot be settled by picking one:
   `/blog/category/foo` matches `DynamicRoute`'s `` `/blog/${string}` `` and **collides with
   `/blog/[slug]`**, and `?category=` reads `searchParams`, opting the route out of static
   rendering. With zero posts there are zero categories, so it renders nothing under either shape.
   **It lands with the posts**, when the collision can be judged against real slugs.
3. **`RelatedPosts` returns `null` when empty and takes no `emptyState` — the opposite of
   `JobList`.** The two look like the same problem and are not. Zero open roles is **information**:
   a candidate came to find out. Zero related posts is **not**: nobody arrives at an article wanting
   to know what resembles it, and "No related posts" answers a question they never asked while
   implying the archive is thin.
4. **`/blog/[slug]` does not use `Hero`.** Hero's `primaryCta` is **required**, and an article has
   none — its opening is a title, a byline and text. Routing it through Hero would mean inventing a
   call to action for a piece of writing. The `<h1>` is still the page's.
5. **No table of contents** (§12.12: *"a placeholder is a placeholder"*). The headings are not
   structured data until the body is — the TOC and deviation 1 are the same decision.
6. **`BlogPosting.author` refs the Organization while the visible byline names the person.** This
   looks like a bug and is the point: `types/json-ld.ts` types it as a ref "to avoid inventing a
   person". The page attributes the article to whoever wrote it; the structured data attributes it
   to the company that published it. The schema is the conservative half.
7. **`dateModified` is omitted rather than defaulted to `datePublished`.** They mean different
   things, and claiming an article was modified the day it was published — when nobody touched it —
   is a small, machine-readable, pointless untruth. Verified on both fixtures.

### Verifications performed

`/blog/[slug]` renders **zero pages**, so nothing about it is provable from the shipped build. It
was exercised under **two temporary fixture posts** — added, built, parsed, **removed before
commit**; the real content was restored from a copy taken beforehand. Same method as Phase 6.

**Shipping state:**

- `/blog`: **1 `<main>`, 1 `<h1>`**, empty state rendering. **No `BlogPosting` emitted** with zero
  posts — verified by grep, since the absence is the claim.
- `[slug]` emits **no HTML files at all**.
- Off-scale sweep **CLEAN** (held from Phase 7). Bracketed-arbitrary: none. Email literals: none.
  Hardcoded domains: none.

**Under the fixtures:**

- **1 `<main>`, 1 `<h1>`, one `<article id="post">`**, three `ld+json` (BlogPosting +
  BreadcrumbList + Organization).
- **`BlogPosting` is complete and correct**: `@id`, headline, description, `datePublished`,
  `author`→Organization, `publisher`→Organization, image, `mainEntityOfPage`, `articleSection`.
  **No `Person` in any schema on the page** — the property the ref exists to guarantee.
- **`dateModified` present on the fixture WITH `updatedAt`, absent on the one without.** The
  conditional works and does not default.
- **`<time dateTime="2026-07-16">` agrees with the schema's `datePublished`** — same fact, two
  renderings, neither reformatted. Rendered "July 16, 2026" from an explicit locale and UTC.
- **`ScrollProgress` renders** — its first call site since Phase 1.
- **`RelatedPosts` resolved the authored `relatedSlugs`** through `getRelated(slug, 3)`.
- **The featured post is NOT duplicated in the grid below it.**
- **One grep false negative worth recording:** `<time dateTime>` searched as lowercase `datetime`
  returned zero on markup that was correct — React emits the camelCase attribute and HTML parses it
  case-insensitively. Same class as Phase 5's `md\:` escaping. **A zero from a grep is a claim about
  the grep until proven otherwise.**

### Browser verification still outstanding — NOT claimed

| Check | Why |
| --- | --- |
| **`ScrollProgress` while scrolling** | Its first call site ever. `transform: scaleX()` with no transition, driven by rAF — confirm it tracks rather than smears, and that it does not repaint on the compositor's behalf. |
| **`/blog` empty state** | The route a visitor reaches from the navbar. Does "No posts yet" read as honest restraint or as an unfinished site? |
| **The reading measure at `narrow`** | 42rem ≈ 70ch. Unverifiable without a real article. |

---

## Phase 9 — SEO & PWA ✅

`sitemap.xml`, `robots.txt`, `manifest.webmanifest`, `opengraph-image` and `icon.svg`, plus the
audit of the metadata and JSON-LD that have shipped since Phase 0. **Unblocked by OQ-4** —
`https://indiesoft.cloud`, answered the same day.

**No service worker** (IMPLEMENTATION_ORDER Phase 9, explicit).

### Gates

| Gate | Result |
| --- | --- |
| `npm run build` | ✅ exit 0 — five new artifacts, all prerendered |
| `npm run lint` | ✅ exit 0 |
| `npx tsc --noEmit` | ✅ exit 0 |
| `npx prettier --check .` | ✅ clean |

| Artifact | Route |
| --- | --- |
| `sitemap.ts` | `/sitemap.xml` — 10 entries |
| `robots.ts` | `/robots.txt` |
| `manifest.ts` | `/manifest.webmanifest` |
| `opengraph-image.tsx` | `/opengraph-image` — a real 1200×630 PNG, 18 kB |
| `icon.svg` | `/icon.svg` — **provisional** mark |

**Client budget: 9 slots, 8 used — unchanged.** Every artifact is build-time.

### The sitemap is honest in both directions

**Verified bidirectionally, which is the only way this check means anything:**

- **Every one of the 10 URLs has a prerendered page. Zero 404s.** A sitemap listing a 404 is a
  Search Console error, not a cosmetic issue.
- **Only two pages are absent, both correctly:** `/_not-found` (a 404 page must never be listed) and
  `/dev/kitchen-sink`.

**`/legal/privacy` and `/legal/terms` are NOT in it — and §16.4's own code block lists them.** That
code was written when the legal routes were expected; OQ-8 is unanswered and Phase 7 omitted them
cleanly under PART9's escape hatch. **Emitting them would submit two 404s to Google on every
deploy.** `ROUTES.privacy`/`.terms` stay in the route map because the map is the route map, not the
build state.

**`/careers/[slug]` and `/blog/[slug]` contribute nothing**, because their repositories return `[]`.
That is the derivation doing its job: the same `getAll()` that feeds `generateStaticParams` feeds
the sitemap, so a page and its entry cannot drift — in either direction.

**No `lastModified` on static pages** (`new Date()` at build time claims every page changed on every
deploy — a false freshness signal, and the honesty rule governs machine-readable claims exactly as
it governs prose). **No `changeFrequency`** — §16.4 overrules §10.4's table; PART6 specifies
priorities only.

### The lint rule that caught the plan

**F9 fired on `constants/og-tokens.ts` — the very file §16.6 mandates to satisfy F9.**

§16.6: *"Import hex values from `src/constants/og-tokens.ts` so PART10's 'Never use raw hex values
inside components' is honoured by indirection… the two are the only places in the codebase where a
hex literal is legitimate."* But F9's scope is all of `src/`, so the sanctioned home is itself a
violation. The plan mandates a file the project's own lint rule forbids.

**The exemption is granted in the config and it is NARROWER than the precedent.** `site.ts` sits in
a blanket `ignores` (exempt from F8 *and* F9); `og-tokens.ts` is exempt from **F9 only** — a token
module has no business naming a domain, so F8 still binds it. **Proven, not asserted:** a probe
`https://` literal added to the file still failed the build, then was removed.

F9 also caught a **real** violation in the same run — the OG image drew the monogram's strokes with
an inline `#FFFFFF`. The rule was right (a hex inline is a hex inline even when it is only white)
and the fix was the missing `OG_TOKENS.accentInk`, not an exemption.

### Deviations from the plan, and why

1. **The OG image renders in Satori's default face, not Space Grotesk 700.** §16.6 specifies the
   face loaded from `src/assets/fonts/` as a **`.ttf`** (Satori supports ttf/otf/woff, **not
   woff2** — the format `next/font` prefers — so the face would load twice, by two mechanisms).
   **No font file is committed anywhere in this repository, and a typeface is a licensed binary
   asset, not something to generate.** The layout, tokens, proportions and 1200×630 are all correct;
   the wordmark is in the wrong family until someone commits the `.ttf` and adds `fonts: [...]`.
   **Fetching it from a CDN at build time is not the fix** — the build would then depend on a
   third-party host, which is what PART9's dependency policy exists to prevent.
2. **`manifest.ts` ships with NO `icons` array**, though PART6 requires one. **No logo asset exists**
   (OQ-9); §16.7's code references three `/icons/*.png` files and there is no `public/` directory.
   The choice was to omit the array or point it at three 404s. **An install prompt with no icon is
   degraded; one whose icons 404 is broken, and it fails silently** — the manifest parses,
   Lighthouse's audit fails with a message nobody reads, and the installed app has no icon. Same
   shape as `Organization.logo`: omitted rather than invented.
3. **`app/icon.svg` is a PROVISIONAL hand-authored monogram.** §16.9 sanctions this explicitly and
   the distinction matters: PART2/PART3/PART9 ban **stock photography and AI-generated
   illustration**, while PART10 mandates *"Illustrations — Build using SVG, CSS, HTML."* A
   hand-authored geometric monogram is squarely in the sanctioned category. PART3 does not ask us to
   *create* a logo — it **documents one that already exists** and nobody attached the files.
   **§16.9's third rule is non-negotiable and is honoured: "A mark we drew is not 'the official
   IndieSoft logo' until the owner says it is."** It says so in the file. **Replacing it is on the
   pre-launch gate.** Two colours only, both from globals.css §1; pure rects, no font dependency —
   a favicon that needs Space Grotesk renders as a fallback face on every machine without it.
4. **§16.9's `sharp` raster path is NOT taken.** It would generate the three PWA PNGs from that SVG
   via a devDependency and a one-off script. **Generating branded rasters from a placeholder is how
   a placeholder becomes the brand.** It lands with the real mark, in one commit.
5. **No per-route OG variants.** §16.6 reads "one branded image" as one branded *template* and adds
   `products/[slug]/opengraph-image.tsx` for the "Product name (when applicable)" slot. Deferred:
   the routes that would carry one render zero pages or TODO(owner) content, and a variant is worth
   building when the face is right.
6. **No `apple-icon.tsx`** (§16.8). It needs the raster path and an opaque background decision; it
   lands with the icon set.
7. **`manifest.description` reads `about.mission`** rather than §16.7's inlined literal. That module
   already owns the mission and `/about` renders it; two copies of one sentence is how the install
   prompt and the About page drift apart.

### Verifications performed

- **The sitemap, both directions** — see above. 10 entries, 0 missing pages, 2 justified omissions.
- **The OG image is a real PNG**: magic bytes verified, **1200×630 exactly** (PART6's mandate),
  18 kB, `content-type: image/png`.
- **AND IT WAS LOOKED AT.** Rendered and viewed — the first piece of this site's output anyone has
  seen in nine phases. The monogram reads, the accent rule and tagline land, the field is slate-50.
  The wordmark is visibly not Space Grotesk, which is deviation 1 confirmed rather than assumed.
- **`/dev/kitchen-sink`'s three mechanisms, each checked:** `<meta name="robots" content="noindex,
  nofollow">` (the actual instruction — `Disallow` prevents *crawling*, not indexing of a URL found
  elsewhere, and a disallowed page's `noindex` is **never read**); absent from the sitemap;
  disallowed in robots.txt. The real protection is the third thing no file can enforce: **nothing
  indexable links to it.**
- **No indexable route carries `noindex` by mistake** — all seven checked, all `index, follow`.
- **12 canonicals, all on `https://indiesoft.cloud`.** Every JSON-LD `@id` too.
- `robots.txt` and the manifest were read as emitted, not as authored.
- Off-scale sweep **CLEAN** (held since Phase 7). Emails, domains: none.

**One false alarm worth recording, and it is the third of its kind.** The manifest's `name` appeared
as `IndieSoft Â· Crafting…` — textbook mojibake. It is not: the raw bytes are `\xc2\xb7`, clean
UTF-8 for U+00B7, served as `application/manifest+json`. **My console reads cp1252.** After Phase
5's `md\:` escaping and Phase 8's `<time dateTime>` casing, the rule is now explicit in CONTINUE.md:
**a tool's output is a claim about the tool until proven otherwise.**

### Browser verification still outstanding — NOT claimed

| Check | Why |
| --- | --- |
| **The favicon at 16px** | The monogram was designed at 64px and viewed at 1200px. A three-rect "I" can turn to mush in a browser tab, which is the one size that matters for it. |
| **The OG card in a real unfurl** | Slack/X/LinkedIn composite against their own chrome and crop differently. The Rich Results Test is **now unblocked** by OQ-4 — run it on the three `SoftwareApplication` pages and `/contact`'s FAQPage. |
| **Install the PWA** | Manifest + HTTPS + no icons. Confirm it installs and that the missing icon degrades to the favicon rather than failing. |
| **`robots.txt` and `sitemap.xml` over HTTP** | Verified as build output, not as served responses. |

---

## Phase 10 — Accessibility / Release-candidate audit ✅

An audit phase: the deliverable is **findings and fixes**, not features. Every page was parsed —
landmarks, ids, headings, ARIA, labels, metadata — and every finding was chased to a verdict rather
than a count.

**Four real bugs found and fixed. One of them was Critical and had been live since Phase 2.**

New: `RELEASE_CHECKLIST.md`, `KNOWN_ISSUES.md`.

### Gates (STEP 1 and STEP 8)

| Gate | Result |
| --- | --- |
| `npm run build` | ✅ exit 0 — 19 static pages + 5 artifacts |
| `npm run lint` | ✅ exit 0, **zero warnings** |
| `npx tsc --noEmit` | ✅ exit 0 |
| `npx prettier --check .` | ✅ clean |

**Client budget: 9 slots, 8 used — unchanged.** No component was added.

### What was fixed

| # | Bug | Severity | Live since |
| --- | --- | --- | --- |
| 1 | **`/dev/kitchen-sink` rendered its own `<SkipLink>` and `<main id="main">` inside the layout's** — two `main` landmarks, two skip links, and **two elements sharing the id the skip link targets** | **CRITICAL** | **Phase 2** |
| 2 | **`/products` heading order skipped h1 → h3** | HIGH | Phase 4 |
| 3 | `/dev/kitchen-sink` emitted **three `<h1>`** | MEDIUM | Phase 1 |
| 4 | `SITEMAP_PRIORITY` was dead while `sitemap.ts` hardcoded the same PART6 numbers inline | MEDIUM | Phase 9 |

**#1 is the one that matters, and its lesson is sharper than the bug.** It is the *exact* defect
PROGRESS.md records Phase 3 fixing on `/` — *"the Phase 0 placeholder carried its own
`<main id="main">`… two main landmarks and two elements with the same id"*. The kitchen sink shipped
in Phase 1, before the Phase 2 shell existed, and carried the same thing. It survived eight phases
**because nobody parses the reference page** — the one page whose entire job is to assert that every
primitive is correct. A duplicate `id="main"` makes the single control that exists for keyboard
users land somewhere undefined.

**#2** was fixed with a `headingLevel` prop on `ProductCard`/`ProductGrid` — the pattern
`AlternatingSections` established in Phase 5. It moves the tag, never the size. `/products` passes
2 because its cards *are* the page's top-level content under the hero's `<h1>`; the homepage keeps
the default 3 because its cards sit under a section `<h2>`. **No section heading was invented to
paper over it** — the hero already says "Software we own end to end".

**#3** was fixed with `Heading`'s `as` prop, which the specimen two rows below already demonstrates
by name. The type-scale row rendered `level={1}` in two theme panes — two real `<h1>`s on a page
that already owned one.

**#4** was mine, from Phase 9. Two sources of truth for one fact, and the constant was the dead one.
`SITEMAP_PRIORITY` now carries all eleven values with their rationale, and `sitemap.ts` reads it and
writes none. **The emitted sitemap is byte-identical** — verified.

### What was found and deliberately NOT fixed

`KNOWN_ISSUES.md` carries all of it. The two that decide the release:

- **C-1 — `/contact` cannot put anyone in touch with anyone.** No email/phone/address (OQ-5) and the
  form persists nothing. **The one defect on the site that actively misleads:** a visitor submits,
  reads "we have your message", and nothing happened.
- **C-2 — no browser verification, ever.** Ten phases, one image looked at.

Also open: the provisional logo (H-1), `/blog` linked from the navbar with no articles (H-2),
product pages at 3 of 11 sections (H-3), the OG image's typeface (H-4).

The two `/dev/kitchen-sink` findings that remain are **cosmetic and correctly so**: an h2→h4 skip
(specimen *sample content*, not an outline) and duplicate heading text (the two-pane light/dark
design is the point of the page). Fixing either would alter what the specimens demonstrate, which
an audit has no remit to do.

### The audit tooling lied three times, and that is the finding

Every one looked like a real bug and was not. **The rule CONTINUE.md has carried since Phase 8 — *a
tool's output is a claim about the tool until proven otherwise* — applied to my own audit script:**

1. **63 "unlabelled controls", including all 5 on `/contact`.** `re.findall` with a *capturing*
   group returns the **group**, not the match — every control had been reduced to the bare string
   `"input"`. `/contact`'s controls are correctly labelled; Phase 7's verification stands.
2. **"23 `<header>` landmarks" on the kitchen sink.** `<header>` is a landmark **only when not
   nested** in section/article/aside/nav/main. All 23 sit inside `<section>`s. Valid, and not
   landmarks.
3. **"The footer precedes the `<h1>`" and "the h1 is outside `<main>`".** Both true of the raw
   bytes. **Next streams**: `<main>` holds a Suspense placeholder and the real content sits in
   `<div hidden id="S:0">` at the end of the file, relocated by `$RC()` at runtime. **Element counts
   are reliable; raw byte order across the shell and the streamed chunk is not the DOM order.**

The script now strips chrome (`<dialog>`, the banner, the footer) before checking heading order, and
excludes the kitchen sink's *deliberately* unlabelled specimens (`form-specimens.tsx` says so in
words: *"these specimens exercise the CONTROLS, not the field"*). **Finding #2 survived all three
corrections** — h1 and the h3s were both inside the same streamed chunk, and the fix reproduced
there.

### Verified clean (STEP 2)

Across all 12 pages, after the fixes:

- **1 `<h1>` per route** · **1 `<main>` per route** · **zero duplicate ids** · **zero heading skips**
  on any real route.
- **Every form control labelled** — `/contact` 5/5, `/careers/[slug]` 4/4 (under fixture).
- **Zero dangling `aria-describedby` / `aria-labelledby` / `aria-controls`.**
- **12 distinct `aria-*` attributes, all standard** — none invented. `aria-haspopup` emits (a past
  silently-dropped bug).
- **No positive `tabindex`.** **364 decorative SVGs `aria-hidden`.** **Zero `<img>` without alt** —
  vacuously: the site has **zero raster images** (§16.10).
- Canonical + description + `<title>` + `lang` on 12/12.

### Performance (STEP 3)

- **No unnecessary client components.** Eight files carry `'use client'`; each owns state, a
  browser-only hook, or a DOM handler. `nav-links` needs `usePathname`; `error-state-specimens` must
  be client to pass `onRetry` to a Server-*safe* component.
- **No duplicate utilities.** One `cn()` (hand-rolled — no `clsx`/`tailwind-merge` dependency,
  ADR-003). **One email regex**, shared by `validateContact` and `validateApplication` so the two
  forms cannot disagree about an address.
- **No duplicate imports** in any file. **No unimported modules.**
- **80 "unused exports" — 79 are false.** Nearly all are `*Props` interfaces exported beside their
  component (conventional), Next route conventions (`contentType`), same-file consumers, or the
  **deliberately** unused JSON-LD types that record what emitting `JobPosting` would cost. The one
  real hit was #4.
- **Bundles:** 102 kB shared; 107 kB on 9 of 11 routes; **110 kB only on the two form routes**.
  `/blog/[slug]` carries `ScrollProgress` and still rounds to 107 kB.

### Accessibility (STEP 4) — what code review can and cannot settle

Every interactive component was reviewed. The mechanisms are **present and correct in the markup**;
none has been *experienced*. `MobileDrawer` is the highest-risk and the review is reassuring:
native `<dialog>` + `showModal()` (platform focus trap, Escape, focus restoration, top layer), a
`close` listener so `aria-expanded` cannot desync when the platform closes it, body scroll lock (the
one thing the top layer does not give), and it closes on navigate — because Next does not unmount
the layout, so it would otherwise stay open over the new page with focus still trapped.

**None of that is verification.** `RELEASE_CHECKLIST.md` §4 ranks 13 browser-only checks by how
likely each is to be broken. **No browser verification is claimed anywhere in this phase.**

### Browser verification still outstanding — NOT claimed

**All of it.** See `RELEASE_CHECKLIST.md` §4 (browser), §5 (mobile), §6 (Lighthouse). The backlog is
ten phases deep and it is now **the largest risk on the project** — Phase 10's own gate says *"Fix
issues before continuing"*, and the issues a browser will surface have not been surfaced yet.

---

## Final visual / UX audit ✅

The first pass to **render and look at** every route — headless Chrome at 1440px desktop, the
kitchen sink's simultaneous light/dark panes, and numeric WCAG contrast from the tokens. Every prior
phase verified by parsing HTML/CSS; **this is the first time anyone saw the pixels.** Deliverable:
`VISUAL_REVIEW.md`, plus the finding updates in `KNOWN_ISSUES.md`.

### Gates

| Gate | Result |
| --- | --- |
| `npm run build` | ✅ exit 0 — 19 static pages + 5 artifacts |
| `npm run lint` | ✅ exit 0, zero warnings |
| `npx tsc --noEmit` | ✅ exit 0 |

**Client budget: 9 slots, 8 used — unchanged.** No component added.

### Verdict

**It reads as a premium software company** — clears the freelancer-portfolio / agency-template /
Bootstrap bar comfortably, and sits in the Linear/Clerk tier on hero, dark-mode craft, type and
component discipline. **The code-built dashboard previews are a genuine signature strength.**
**Contrast is AA across both themes, verified numerically** (the only sub-3:1 value is the
explicitly decorative border, WCAG-exempt). Where it falls short is **emptiness, not craft** —
owner-blocked content on the product and blog routes, and one layout pattern that left half the
viewport empty (fixed).

### The one fix — H-V3, the only implementable Critical/High

**`AlternatingSections` with no media stacked six blocks hard-left with the right ~45% of the
viewport empty**, on `/` (services), all of `/services`, and `/about` (how we build) — the least
premium pattern on the site, and a large share of the homepage. The component was built to
"alternate" a media side; with media owner-blocked it never split, so it stacked.

The blocks already carried a **capability checklist that stacked under the body**. Moved it into a
right-hand column → a genuine two-column split (description left, capabilities right). **Fills the
space with existing content — nothing invented** — and breaks the monotony. The original code
objected only to an *empty* right column ("a hole, not a split"); a checklist is content, so it is a
split. Presentational only: the media path, reading order and DOM order are unchanged. **Verified
rendered on all three surfaces.** ~15 lines, one file.

### Everything else — documented, not changed, and why

The other Critical/High findings are **not implementable without inventing content or reversing a
documented design decision**, so they are documented in `VISUAL_REVIEW.md` and left for the owner:

- **C-1 — `/contact` looks fully functional and goes nowhere.** The polish makes it *worse*: a
  complete-looking form that persists nothing (mock, OQ-5) with no fallback address. The one surface
  that actively misleads; the true launch blocker.
- **H-V1 / H-V2 — product detail pages (3 of 11 sections) and `/blog` (empty) render as unfinished.**
  Content-blocked (OQ-6); cannot invent product facts or articles.
- **M-V1 — no-visual heroes leave ~40% dead space** on 6 routes. **Deliberate and documented** in
  `hero.tsx` ("a half-empty grid is not a split, it is a gap"); reversing it is a visual-identity
  change needing sign-off, and would misalign against the left-aligned breadcrumbs. Left alone.
- **M-V2 — homepage featured cards: a void + an orphan.** The void comes from the documented
  `mt-auto`/`items-stretch` CTA-alignment choice; fixing it misaligns the CTAs. Left alone.
- **M-V3 — `/services` anchor nav low prominence;** L-V1 plain ecosystem connectors; L-V2 residual
  far-right whitespace (lands with service content). All documented.

**Discipline held: the audit tooling lied twice more, and neither became a finding.** A 390px
screenshot showed the *desktop* navbar inside a 390px frame (headless `--window-size` doesn't
emulate a phone) — so **no mobile finding is claimed as eyes-on**, and mobile QA stays a browser task
(C-2). And a post-build capture came back completely unstyled — a FOUC artifact from grabbing the
dev server mid-recompile after `npm run build` clobbered its CSS chunk (the dev-vs-build cache
collision from the runtime-recovery task), not a regression. Re-captured clean. **No browser
verification is claimed anywhere in this review.**

---

## Official contact information embedded ✅ (2026-07-16)

The owner supplied the two contact facts that had blocked `/contact` since Phase 0 —
**email `work.indiesoft@gmail.com`, phone `+91 9350069551`** — and they are now propagated
everywhere they belong. **This partly answers OQ-5** (email + phone); the legal entity name,
founded year, and street address remain open.

### Single source of truth

Both values live in **`SITE` (`src/lib/site.ts`)**, added to `SiteConfig`. Everything reads them
from there — nothing restates the literal. `content/*` cannot import `lib/` (lint rule F3), so the
facts sit in config and reach the copy layer through the page and layout, not through content.

### Where it now appears

| Surface | What ships |
| --- | --- |
| **Contact page** (`app/contact/page.tsx`) | An "Email us / Call us" block above the form — `mailto:work.indiesoft@gmail.com` and `tel:+919350069551` (display `+91 9350069551`; `tel:` strips the spaces). |
| **Footer** (every route) | Email and phone in the brand column, as `mailto:` / `tel:` links, kept out of the link columns to stay clean. |
| **Organization JSON-LD** (`lib/json-ld.ts`) | `contactPoint` now emitted — `email` + `telephone` (E.164, `+919350069551`), read from `SITE`. Previously omitted rather than guessed. |
| **Contact form success message** (`contact.mock.ts`) | Now points the visitor at the email as the channel that actually reaches someone — the mock still persists nothing. **No response time promised.** |
| **README** | A `## Contact` line with the official details and a pointer to `SITE`. |

### Verified in the emitted output

`mailto:` and `tel:` links present on the contact page **and** the footer; the visible email/phone
render; `Organization.contactPoint` carries both fields with the telephone in E.164. Gates:
`tsc` ✅, `build` ✅, `lint` ✅ (the one warning is unrelated — see below).

### Not changed, and why

- **Address / response time:** still `TODO(owner)` — a guessed address bounces and a response time
  is a commitment, not copy. `Organization` emits no `PostalAddress`; the contact page shows no SLA.
- **Kitchen-sink form specimens** (`ada@example.com`, `+91…`) are **demo placeholder text** on a
  `noindex` dev page, not owner contact — left untouched per "do not modify unrelated placeholders."
- **INTEGRATION.md** contains no owner-contact placeholder (its `email`/`phone` are API field names);
  nothing to replace.
- **`src/content/products.ts` carried an unrelated, uncommitted working-tree change** (the entire
  Nexora product entry deleted) that predates this task and was **not made as part of it.** It is
  left exactly as found — **not** folded into this commit — so the contact-info change stays
  scoped. See the deliverable report; if removing Nexora was intended it should be a separate,
  explicit change (as-is it also leaves `GraduationCap` an unused import, the lone build warning).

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
| ~~**OQ-4**~~ | ~~What is the production domain?~~ | — | ✅ **RESOLVED 2026-07-16 — `https://indiesoft.cloud`.** Owner-supplied; it appears in no specification document. Recorded in `.env.example`; the real value belongs in the **deploy platform's environment**, and `.env.local` stays on localhost so local renders do not emit production canonicals. **The apex, not `www`** — `resolveSiteUrl()` normalises to `.origin`, so this value IS the canonical host. If the site is ever served from `www`, that line and the deployment change together; canonicals on the apex while the site answers on `www` is a duplicate-content split no test catches. **Unblocks Phase 9** (sitemap, robots, manifest, OG) and the Rich Results Test. |
| **OQ-5** | Legal entity name, founded year, registered address, ~~contact email~~ · ~~contact phone~~. | Phase 7 (`/contact`) | **PARTLY ANSWERED (2026-07-16): email + phone supplied.** `work.indiesoft@gmail.com` and `+91 9350069551` are now in `SITE` (single source) and rendered on the contact page (`mailto:`/`tel:`), the footer, and `Organization.contactPoint`. **`/contact` now has a real destination.** Still open: **legal entity name** (footer copyright still shows the trade name `IndieSoft` — ordinary and true, not false), **founded year** (footer shows `© 2026`, the publication year alone; set `SITE.foundedYear` to widen the range), and a **street address** (`Organization` omits `PostalAddress`; a guessed one bounces). No response time is shown — a commitment, not copy, and none was supplied. |
| **OQ-6** | **Access to the Dairy360 / Print360 / Nexora repositories** — or their READMEs and architecture docs pasted across. Needed: overview, features (what/why/who each), stack with a reason per item, roadmap, FAQs. | Phase 4 (`[slug]` pages only) | **Reframed 2026-07-16 — this is an ACCESS question, not an authorship one.** The consolidation is done: `productSummaries` holds every fact this repo states (name, status, summary, cta.label, highlights, slug — six fields, exhaustively searched across all 47 docs, the full git history and the parent directory). **PART9 §Repository Principles is why there is no more: "It is not the codebase for Dairy360, Print360 or Nexora. Each product lives in its own repository."** Those repos are not here. `/products` (the listing) is unblocked and buildable off `productSummaries`; only the three `[slug]` pages are blocked. |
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
