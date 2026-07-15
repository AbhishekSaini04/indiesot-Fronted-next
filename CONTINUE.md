# CONTINUE.md

**Phase 2 is complete and committed.** The application shell is live: every route renders inside
`SkipLink → SiteHeader/Navbar → <main id="main"> → Footer`. The working tree is clean and all
gates pass.

**Phase 3 (Homepage) has not been started.** Nothing is half-written.

Delete this file once Phase 3 is committed.

---

## State

| Gate | Result |
| --- | --- |
| `npm run build` | ✅ exit 0 — `/` **103 kB**, `/dev/kitchen-sink` **111 kB** First Load JS |
| `npm run lint` | ✅ exit 0 |
| `npx tsc --noEmit` | ✅ exit 0 |
| `npx prettier --check .` | ✅ clean |

`/` held at **103 kB across the entire shell** — the navbar, drawer and footer cost nothing
measurable, because everything except `NavLinks` and `MobileDrawer` stayed server-rendered.

**Read PROGRESS.md § "Phase 2 — Application Shell" first** for the nine deviations and the full
verification record. This file is what comes next and what will bite you.

**Client budget: 9 slots, 5 used** — `ThemeProvider`, `ThemeToggle`, `ScrollProgress`,
`NavLinks`, `MobileDrawer`. Four remain for Phase 6/7's two forms and `Reveal`. `StickyHeader`
was in the plan's allowlist and **is not built** (ADR-019).

---

## Browser verification — owed, and NOT done

Phase 2 verified everything checkable from emitted HTML and CSS, and that caught a real
accessibility bug the gates missed (see below). What it could not do is look at the page or press
a key. **None of these are ticked.**

**New in Phase 2:**

- **Does the header fade actually run?** (ADR-019) `animation-timeline: scroll()` is in the
  emitted CSS. Both outcomes are acceptable — the fade, or the solid-always fallback — so this is
  not a blocker, but nobody knows which one is live. **Scroll the page and look.**
- **The `<dialog>` exit transition in Safari and Firefox** (§20.1 criterion 1). The only real
  compatibility question in the drawer. Bounded failure: drop the exit transition, close
  instantly — which is what reduced-motion users already get.
- **Focus enters the drawer on open and returns to the trigger on close**, under NVDA and
  VoiceOver (§20.1 criterion 2), and **Escape is not swallowed by the backdrop** (criterion 3).
  Both are platform guarantees of `showModal()`, but A-16 is explicit: **Lighthouse scores ≥95
  with a completely broken focus trap.** Nothing automated will tell you.
- **The skip link, end to end.** Tab from the address bar, press Enter, confirm focus lands in
  `<main>` and is not hidden behind the sticky header. A-2 says test this by hand; correct markup
  is necessary, not sufficient.
- **Body scroll lock** while the drawer is open — needs a real touch device.
- **Navigation at 320 / 375 / 768 / 1024 / 1280 / 1536** — Phase 2's stated exit criterion, and
  not judgeable from markup.
- **Zero console errors / hydration warnings** — React logs mismatches to the browser console
  only, never to the build or the server log.

**Carried from Phase 1, still owed:** the 44×44 overlay at 320px; the focus-ring 3:1 sweep on
`--bg`/`--surface`/`--accent`/the dark band; the visual appearance of the Phase 1 primitives; the
Rich Results Test (blocked on OQ-4).

Opening the site, toggling the theme, tabbing through, opening the drawer with a keyboard and
dragging to 320px discharges nearly all of it in ten minutes.

---

## Next — Phase 3, Homepage

`IMPLEMENTATION_ORDER.md` Phase 3. Read only: `IMPLEMENTATION_PLAN.md` §11.2 (the `/` component
tree), §12.4 (`marketing/` inventory — authoritative), §12.9 (the ecosystem visualization —
it owns that component's markup), §14.3 (content inventory), §22.3 (hero entrance),
`PART5` (Homepage Blueprint), `PART3` (Layout Principles, Signature Element). The plan is ~500 KB
— **do not read it whole**; grep for the section and read the line range.

Sections, in PART5's order: Hero → Products → Services → Why IndieSoft → Development Process →
Case Studies → Careers CTA → Contact CTA. Exit criteria: product-first messaging, responsive, SEO
metadata.

Things already decided, so you do not re-litigate them:

- **`/` is a Server Component with ZERO route-specific client JS** (§13.5). Seven of ten route
  shapes ship none; `/` is one of them. If a homepage section wants a client component, that is an
  ADR, not a detail.
- **The hero entrance is CSS `@keyframes` + `animation-delay`** (§22.3), never a JS animation.
  The `<h1>` is the LCP element on `/` — there are no raster hero images anywhere on this site —
  and an opacity-0-until-hydrated hero is the single decision that can fail PART6's LCP < 2.5s
  budget by itself.
- **`EcosystemVisualization` is a Server Component, CSS-only, zero JS** (§12.9). HTML nodes + one
  `aria-hidden` SVG connector layer behind them; percentage-space geometry with
  `preserveAspectRatio="none"` + `vector-effect="non-scaling-stroke"`, so it lands on node edges
  at every breakpoint **with no measurement** — no `useEffect`, no `ResizeObserver`. §12.9 bans
  SVG `<text>` outright and lists six falsifiable rules for not looking like a mind map. Read it
  before writing any of it.
- **`DashboardPreview` is built** (Phase 1) and the home product cards consume it. The three
  specs currently live in the kitchen sink as specimen fixtures; **they move to
  `src/content/products.ts` in Phase 4** when the real content arrives (OQ-6).
- **`ProductCard` is one component**, `variant='featured'|'compact'` + `showPreview` — §12.8 calls
  a `HomeProductCard`/`ProductsListCard` split "the named risk".
- **`CtaBanner` takes `content`, never inline copy** — PART4: "No page-specific copy." The
  keyed records live in `src/content/cta.ts`.
- **The home Careers CTA's dark band is the `Section`'s job** (`background="dark"` →
  `.surface-inverse`), not a CtaBanner variant.
- **`LIVE_TARGETS` in `content/cta.ts` still contains only `/`.** The Careers CTA's "Internships"
  button targets `/careers#internships`, an anchor that does not exist until Phase 6 —
  `CtaBanner` filters through this set, so the button renders as nothing until then. Uncomment
  each route as its phase lands.
- **Phase 3 is buildable and Phase 4 is not.** `products.ts` is `[]` and blocked on OQ-6; the
  homepage needs product *highlights*, which PART5 gives verbatim. Write those into
  `src/content/products.ts` only if they fit the strict `Product` type — otherwise the homepage
  cards are blocked too, and that is a finding to record, not to code around.

---

## Things that will bite you

Every one of these cost real time. None is hypothetical.

- **TypeScript does not type-check hyphenated JSX attributes.** `<IconButton aria-expanded={x} />`
  against a props interface that never declared `aria-expanded` compiles, lints, builds — and
  **silently drops the attribute**. That shipped a drawer trigger with no disclosure state, and
  only an audit of the emitted HTML found it. If a component must forward an `aria-*` or `data-*`
  attribute, **declare it on the props interface**. Assume nothing about attributes you did not
  see in the rendered output.
- **The gates are green on wrong output. Twice now.** Phase 1: `w-64` compiled to nothing and
  cards had no width; literal U+2028s in the serializer. Phase 2: the `aria-haspopup` drop. After
  building anything, serve it and parse the HTML.
- **The closed spacing scale fails SILENTLY.** The scale is `0 1 2 3 4 5 6 8 10 12 16 20 24 28 32`.
  Sweep after adding a component:
  ```bash
  ALLOWED=" 0 1 2 3 4 5 6 8 10 12 16 20 24 28 32 "
  grep -rhoE '\b(p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|gap|w|h|size|min-w|min-h|max-w|max-h|top|right|bottom|left|inset|scroll-mt)-[0-9]+\b' src/components src/app \
    | sort -u | while read -r u; do n="${u##*-}"; case "$ALLOWED" in *" $n "*) ;; *) echo "OFF-SCALE: $u";; esac; done
  ```
  **If you need a value that isn't there, that is the design system telling you something.**
  44px is not on it and should not be — it is `--touch-target-min`; name the token:
  `h-(--touch-target-min)`.
- **Never stack a weight/tracking utility on a `text-*` step.** `text-h4` already sets the family,
  the size, the weight AND the letter-spacing. Adding `font-bold` emits a second `font-weight`
  for the same element and, with no tailwind-merge (ADR-003), **CSS source order picks the
  winner** — a coin flip that looks like a decision. If the step is wrong, change the step.
- **A Server Component cannot pass a function to anything that renders a DOM handler.** `Button`,
  `IconButton` and `ErrorState` accept `onClick`/`onRetry` and are **Server-safe, not Server** —
  only a client parent may pass one. The build catches it, which is the correct outcome.
- **`<dialog open>` as a React prop does not open a modal dialog.** It opens a non-modal one — no
  focus trap, no backdrop, no top layer. Only `showModal()` is modal. And listen to the `close`
  event rather than setting state per handler, or `aria-expanded` lies the first time someone
  presses Escape.
- **`cn()` takes a flat variadic list of scalars only.** `cn(['a','b'])` and `cn({a:true})` do
  **not** work (ADR-003).
- **Never `hover:shadow-md` on a card** — it pops an overlay shadow onto a card in dark, where
  `raised` is deliberately `none`. Card hover is a colour change only (ADR-008).
- **Never set focus styles on a component.** globals.css §5 owns `:focus-visible` globally with
  `outline` + `outline-offset: 2px`. An inset ring on a `#2563EB` button is 1.00:1 — invisible.
- **Form borders are `--line-interactive`**, never the decorative `--line` (1.48:1).
- **`aria-describedby` on a wrapper is inert** — it only announces on the focusable element.
  `FormField` clones it onto the control for exactly this reason.
- **No raw hex, anywhere** — lint rule F9. No hardcoded domain — F8. **F9 does not police CSS
  files**, so a raw colour in `globals.css` passes lint: the drawer backdrop derives its scrim
  from `--bg-inverse` via `color-mix` rather than a literal, and the next one has to do the same
  by hand.
- **`https://schema.org` is the one F8 exemption** and it lives in `constants/schema.ts` with the
  reason attached. Import `SCHEMA_CONTEXT`; do not add a second disable comment.
- **U+2028/U+2029 must stay escape sequences** in `utils/serialize-json-ld.ts`. A literal does not
  throw and passes every gate — it breaks the first time a formatter tidies the file. Byte-scan
  **after** formatting.
- **`use-mounted` has exactly one sanctioned call site** — `theme-toggle.tsx`.
- **`<h1>` is banned inside `components/`** (A-3) — the page owns it. `EmptyState`/`ErrorState`
  take a `level` prop defaulting to 2 for this reason.
- **Every new primitive goes in the kitchen sink**, or Phase 1's exit criteria silently regress.
  If your specimen contains a real `id`, use the `idPrefix` prop — the section renders twice and
  duplicate ids make `htmlFor` resolve to the wrong pane.
- `npm run build` needs `NEXT_PUBLIC_SITE_URL`. `.env.local` exists locally (gitignored).

---

## Known-incomplete, by design

Not bugs. Each is recorded here so nobody "fixes" it into a lie.

- **The navbar links to routes that do not exist yet.** `/products`, `/services`, `/careers`,
  `/blog`, `/about` and `/contact` land in Phases 3–8 and 404 until then. That is why
  `not-found.tsx` shipped in Phase 2 and offers a way back. **This is not the `/legal` case:**
  those routes are in PART1's route map and are scheduled. Phase 12 validates every link.
- **The footer renders `© 0–2026 IndieSoft`.** The `0` is `SITE.foundedYear`, a deliberate
  sentinel — visibly, unmissably wrong so it cannot ship unnoticed. It is also the **only reason
  using the brand name as the interim `copyrightHolder` is honest**: remove the sentinel and that
  line becomes a quiet false claim about who owns the copyright. Blocked on **OQ-5**.
- **The Legal footer column renders nothing** and there is no `/legal/` link in the document.
  Phase 7 adds the entries to `content/navigation.ts` and the column appears — no component
  change.
- **No `Organization` JSON-LD anywhere**, though §11.1 puts it on the root layout. `logo` is
  required by `OrganizationSchema` and blocked on OQ-9, as are `sameAs` and `contactPoint`.
  Deferred to Phase 9.
- **The logo is a styled text wordmark**, not a mark (OQ-9). One file changes when assets arrive.
- **No `global-error.tsx`.** A §10.1 root-segment file, outside Phase 2's brief. It catches
  root-layout errors, must render its own `<html>`/`<body>` and cannot use the theme provider.
  Worth landing before Phase 12.
- **`use-reveal` is not built.** It is one of the three sanctioned hooks and arrives with Phase 3's
  below-the-fold scroll reveals. The hero does **not** use it (§22.3).

---

## Owner questions

> **These numbers are PROGRESS.md's, not `IMPLEMENTATION_PLAN.md` §5a's.** The two sets collide —
> the plan's OQ-3 is Framer Motion, not `--accent-ink`. Always name the document.

**Settled — do not re-ask:**

- ✅ **`--accent-ink: #020617` — RATIFIED → ADR-018.** The dark primary button's near-black label
  on blue is correct and final: *"Accessibility takes priority over white text."* Reopens **only
  if the brand palette changes**, and then via the contrast audit, not by eye. `globals.css`
  carries a STOP comment. The same ruling governs `--accent-ink-inverse` — change one, change both.
- ✅ **OQ-2 — footer columns.** Four: Company · Products · Resources · Legal, `/services` inside
  Company (ADR-016). Built and shipped in Phase 2.

**Still open:**

- **OQ-5** — legal entity name and founded year. **Now visibly blocking**: the footer renders
  `© 0–2026`.
- **OQ-4** — the production domain. Blocks `lib/json-ld.ts` and all of Phase 9. Ten-second answer,
  on the critical path.
- **OQ-9** — logo assets and social handles. Blocks the real logo, the footer social row, and the
  `Organization` schema on every page.
- **OQ-6** — product content. Blocks Phase 4 entirely, and possibly the Phase 3 product cards —
  check whether PART5's verbatim highlights satisfy the strict `Product` type before assuming
  Phase 3 is unblocked.

---

## Do not skip ahead

`IMPLEMENTATION_ORDER.md`: *"Never skip ahead. Each phase must pass all quality gates before
moving to the next."*
