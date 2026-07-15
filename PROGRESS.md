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
| 1 — Design System | 🟡 Partial — 13 of 19 primitives | |
| 2 — Application Shell | ⬜ Not started | |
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

## Phase 1 — Design System 🟡

Partial: **13 of the 19 primitives PART4 mandates.** The scope was set by the task brief's
explicit twelve-item list; the six outstanding are itemised below and Phase 1 does **not**
close until they land. Everything shipped is complete — all variants, all states, both themes.

### Gates

| Gate | Result |
| --- | --- |
| `npm run build` | ✅ exit 0 |
| `npm run lint` | ✅ exit 0 |
| `npm run typecheck` | ✅ exit 0 |

### First Load JS

| Route | Size | First Load JS |
| --- | --- | --- |
| `/` | 123 B | **103 kB** — unchanged by the ThemeProvider pull-forward |
| `/dev/kitchen-sink` | 6.28 kB | **109 kB** |

`/` holding at 103 kB is the number that matters: `ThemeProvider` entered the root layout this
phase and cost nothing measurable, because it renders no UI and receives `children` already
server-rendered.

### Shipped

| Directory | Files |
| --- | --- |
| `components/ui/` | `container.tsx` `section.tsx` `eyebrow.tsx` `heading.tsx` `button.tsx` `icon-button.tsx` `badge.tsx` `card.tsx` `prose.tsx` `skip-link.tsx` `theme-toggle.tsx` |
| `components/forms/` | `input.tsx` `select.tsx` `textarea.tsx` + `field-styles.ts` (shared state contract, not a component) |
| `components/layout/` | `theme-provider.tsx` — **pulled forward from Phase 2**, see below |
| `hooks/` | `use-mounted.ts` |
| `app/dev/kitchen-sink/` | `page.tsx` `kitchen-sink-section.tsx` `specimen.tsx` + `sections/*.tsx` ×7 |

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
  control's geometry, not `null`, so hydration causes no layout shift.

### Outstanding before Phase 1 can close

`Divider`, `VisuallyHidden`, `Checkbox`, `FormField`, `Breadcrumb`, `JsonLd` (+
`utils/serialize-json-ld.ts`, `types/json-ld.ts`), `ScrollProgress` (+
`hooks/use-scroll-progress.ts`), and the `DashboardPreview` kit. PART4's kitchen sink cannot be
complete without them. `Breadcrumb` is a Phase 4 exit dependency, `JsonLd` a Phase 9 one,
`FormField` a Phase 6/7 one. See CONTINUE.md.

**Not yet verified:** the 44×44 overlay at 320px in the DevTools overlay, and the focus-ring
3:1 sweep on `--accent` and the dark band. Both need a browser session.

---

## Open owner questions

Every one of these is a fact no document in the 27-document set contains. None can be
invented: each is either a legal commitment, a public factual claim about the company, or
structured data a search engine will index.

| # | Question | Blocks | Consequence if unanswered |
| --- | --- | --- | --- |
| **OQ-1** | Which licence does this repository carry? | Phase 0 (open) | `LICENSE` is absent. A public repo with no licence grants no rights. |
| **OQ-2** | Are the footer columns Company / Products / Resources / Legal — four, or five with Services split out? | Phase 2 | Content edit only. The footer is data-driven, so this is not a rework risk. |
| **OQ-3** | Confirm the `--accent-ink: #020617` decision — the dark primary button carries a near-black label on blue, because white measures 3.68:1 and fails AA. | Phase 1 | See DESIGN.md §9.1. Reversing it means overriding the spec's mandated dark accent. |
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
