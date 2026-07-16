# CONTINUE.md

**Phase 5 is complete and committed.** `/services` ships — one static route, six groups, a zero-JS
sticky anchor nav. Working tree clean, all gates pass.

**Phase 6 (Careers) has not been started.**

Delete this file once Phase 6 is committed.

---

## State

| Gate | Result |
| --- | --- |
| `npm run build` | ✅ exit 0 |
| `npm run lint` | ✅ exit 0 |
| `npx tsc --noEmit` | ✅ exit 0 |
| `npx prettier --check .` | ✅ clean |

| Route | First Load JS |
| --- | --- |
| `/` · `/products` · `/products/[slug]` ×3 · `/services` | 107 kB |
| `/dev/kitchen-sink` | 111 kB |

**Client budget: 9 slots, 5 used** — unchanged since Phase 2. Every route in Phases 3–5 ships
**zero route-specific client JS**.

**Read PROGRESS.md § "Phase 5 — Services"** for the nine deviations and the verification record.

---

## Next — Phase 6, Careers

`IMPLEMENTATION_ORDER.md` Phase 6. Read only: `IMPLEMENTATION_PLAN.md` §11.6 (the `/careers` tree,
line ~1524), §12.6 (`careers/` inventory), `PART5` (Careers, Career Detail), `PART3`. Grep for the
section; the plan is ~500 KB.

**Two routes:** `/careers` and `/careers/[slug]`, plus a mock application form.

Already decided, so you do not re-litigate:

- **`id="internships"` on `/careers` is load-bearing** — it is the homepage Careers CTA's target.
  **Phase 6 must uncomment `'/careers#internships'` in `LIVE_TARGETS` (`content/cta.ts`) once the
  anchor id exists.** Until then the "Internships" button renders as nothing. That mechanism exists
  precisely because a missing anchor fails *silently*; do not uncomment it before the id ships.
- **`JobCard` is ONE component**, not Job + Internship — `Career.type: 'job' | 'internship'`
  (§12.6, PART4: *"Never create page-specific cards if composition works"*).
- **PART4's "Hiring Process Timeline", "Benefits Grid" and "Application Form" justify no new
  files** — they are `marketing/timeline.tsx`, `marketing/feature-grid.tsx` and
  `forms/apply-form.tsx`. `Timeline` is already built and used on `/`; `/careers` is its second use
  and `/careers/[slug]` its third.
- **`careers.ts` is `[]` and that is a legitimate shippable state** (OQ-7). `JobList` takes a
  **required** `emptyState`; `EmptyState` is already built. Zero roles → `/careers/[slug]`
  generates zero static paths and `JobPosting` JSON-LD never renders — **the route must still
  build**. Do not invent openings: a fabricated JobPosting is an honesty violation *and*, as
  structured data, a search-engine one.

**What is new in Phase 6, and it is the first of its kind:** `ApplyForm` is a **Client Component** —
the first route-specific client JS since Phase 2. It comes out of the 9-slot budget (5 used). PART5:
*"Mock application form"*; §11.6 wires it to `careerRepository.apply()`, which already exists.

---

## Things that will bite you

- **Tailwind v4 scans raw source text, COMMENTS INCLUDED.** A comment in `alternating-sections.tsx`
  arguing against *"reaching for `scroll-mt-[136px]`"* **compiled `.scroll-mt-[136px]` into the
  production stylesheet**. Prose creates utilities. Do not name an arbitrary utility in a comment
  to illustrate why not to use one — describe it instead.
- **The spacing sweep below has two blind spots.** It matches `scroll-mt-32` but **not
  `scroll-mt-[136px]`** — bracketed arbitrary values, the exact escape hatch the closed scale
  exists to close, are invisible to it. It also cannot tell code from comments (its `w-64` hit is
  inside a comment saying `w-64` would not compile). **An arbitrary value compiles regardless of
  the scale**; an off-scale bare number fails loudly by rendering nothing. The silent one is worse.
- **The closed spacing scale fails SILENTLY.** `0 1 2 3 4 5 6 8 10 12 16 20 24 28 32`; 44px is
  `--touch-target-min`, named as `h-(--touch-target-min)`. Sweep after adding a component:
  ```bash
  ALLOWED=" 0 1 2 3 4 5 6 8 10 12 16 20 24 28 32 "
  grep -rhoE '\b(p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|gap|w|h|size|min-w|min-h|max-w|max-h|top|right|bottom|left|inset|scroll-mt)-[0-9]+\b' src/components src/app \
    | sort -u | while read -r u; do n="${u##*-}"; case "$ALLOWED" in *" $n "*) ;; *) echo "OFF-SCALE: $u";; esac; done
  # ...and the part the sweep misses:
  grep -rn 'scroll-mt-\[\|w-\[\|h-\[\|p-\[\|gap-\[' src/components src/app
  ```
- **Grep the COMPILED CSS with fixed strings, not patterns.** Tailwind escapes `md:` as a literal
  backslash (`.md\:h-12{…}`), so `grep "\.md\\:h-12"` returns nothing on a utility that is
  present. Seven false negatives in one run this phase. Use `grep -F '.md\:h-12{'`.
- **Count elements, not strings.** Next serialises the tree into the RSC flight payload, so **any
  raw string appears twice in the HTML**. `(html.match(/<figure/g) ?? []).length` is a count;
  `Illustrative preview` is not.
- **The gates are green on wrong output. Five phases running.** `w-64` compiled to nothing;
  literal U+2028s; `aria-haspopup` silently dropped; two `<main>` landmarks on `/`; a comment that
  emitted CSS. **After building anything, parse the emitted HTML and the compiled CSS.**
- **My own audit assertions go stale.** `verify-shell` asserted "no ld+json on the shell", correct
  for Phase 2 and wrong the moment Phase 4 emitted Organization. When behaviour changes
  deliberately, change the check with it.
- **`/services`' sticky stack is coupled arithmetic.** `Navbar` `h-20` (80px) + `AnchorNav`
  `md:h-12` (48px, border-box) = 128px = `md:scroll-mt-32`, the **last step on the scale**. Change
  either height and every anchor lands under the nav, with no gate to catch it. Both files say so.
- **TypeScript does not type-check hyphenated JSX attributes.** `<X aria-expanded={y} />` against a
  props interface that never declared it compiles, lints, builds — and silently drops it.
- **`cn()` rejects `ReactNode &&` chains** — `item.media && 'class'` can yield `0n`. Use
  `Boolean(...)`.
- **Never stack a weight/tracking utility on a `text-*` step** — it already sets family, size,
  weight and letter-spacing; a second `font-weight` is decided by CSS source order (no
  tailwind-merge, ADR-003). **The same rule kills `cn`-appending a conflicting `[--var:…]`.**
- **A Server Component cannot pass a function to a DOM handler.** `Button`, `IconButton`,
  `ErrorState` are Server-**safe**, not Server.
- **`<h1>` is banned inside `components/` (A-3) — except `Hero`**, which renders once per route.
  The constraint is a placement rule: **no route may render two Heroes.**
- **Never `hover:shadow-md` on a card** (ADR-008). **Never set focus styles on a component** —
  globals.css §5 owns `:focus-visible`. **A horizontal scroll container clips that ring** —
  `overflow-x: auto` computes `overflow-y` to `auto`. It is why `/services`' nav wraps rather than
  scrolls.
- **No raw hex (F9), no hardcoded domain (F8). F9 does not police CSS files.**
  `https://schema.org` is the one exemption, in `constants/schema.ts`.
- **U+2028/U+2029 must stay escape sequences** in `utils/serialize-json-ld.ts`. Byte-scan **after**
  formatting.
- **Every new `ui/` primitive goes in the kitchen sink** (22 sections). `marketing/` compositions
  are exercised by the real routes instead — which is why `AnchorNav` has no specimen.
- `npm run build` needs `NEXT_PUBLIC_SITE_URL`.

---

## A live defect, found in Phase 5, deliberately NOT fixed

**Phase 4's loading skeletons render at zero height.** `h-64` and `w-40` are off the closed scale,
so they emit **no CSS at all** — verified against the stylesheet, not inferred.

| File | Utility | Effect |
| --- | --- | --- |
| `app/products/loading.tsx:29` | `h-64` | three skeleton cards, **zero height** |
| `app/products/[slug]/loading.tsx:14,16` | `w-40`, `h-64` | no width; preview block **zero height** |

It does not block Phase 5, so it was left alone under *"do not modify previous phases"*. Impact is
low today — §10.3's comment says these rarely paint while the routes are static — but **they are
the first thing to paint the day the repositories move behind an API**, which is the exact scenario
they were written for. Two lines. Someone should own it.

---

## Browser verification — owed across every phase, none done

Nothing has been looked at. **A-16 is why this is not optional: Lighthouse scores ≥95 with a
completely broken focus trap.**

**Phase 5:** the sticky stack at 768–1024px — click all six anchors and confirm the heading clears
the nav; **the `md` boundary at exactly 768px**, where a wrapping label grows the nav past 48px and
breaks every offset; the wrap-to-static nav at 320px; the focus ring on a stuck nav link;
`prefers-reduced-motion` on an anchor click (A-14's vestibular trigger fires on this route).
**Phase 4:** do the product pages read as finished or unfinished? Print360's `device`-frame preview
at `size="large"`. Rich Results Test (blocked on OQ-4).
**Phase 3:** do the ecosystem connectors land on the node edges — **especially at 320px**, where a
wrapping product name breaks the row equality the geometry depends on? Does the hero entrance run
at all (`both` fill mode holds `opacity: 0` until it does)? The alternating flip; the sticky
editorial rail; the timeline at 7 steps; the dark band.
**Phase 2:** header fade vs its solid-always fallback (ADR-019); the `<dialog>` exit transition in
Safari/Firefox; focus entering the drawer and returning to the trigger under NVDA/VoiceOver;
Escape not swallowed by the backdrop; the skip link end-to-end; body scroll lock.
**Phase 1:** the 44×44 overlay at 320px; the focus-ring 3:1 sweep on `--bg`/`--surface`/
`--accent`/the dark band.
**All phases:** navigation at 320 / 375 / 768 / 1024 / 1280 / 1536; zero console errors and
hydration warnings.

---

## Known-incomplete, by design

- **Product pages render 3 of PDG's 11 sections.** Not a bug; a content gap with a ledger in
  `content/products.ts`. **The unblock is OQ-6 — access, not authorship.** PART9: *"This
  repository… is NOT the codebase for Dairy360, Print360 or Nexora."* When content arrives,
  **populate all three together** (§15.3).
- **`/services` renders 2 of PART5's 5 per-category fields** — Overview and Capabilities.
  `deliverables`, `technologies` and the per-category `cta` are `TODO(owner)` in
  `content/services.ts`; `serviceGroups` is `[]` for that reason. **Populate all six groups
  together**, same rule.
- **Industries is absent.** §14.3.6: *"No document names a single industry."* Dairy and K–12 are
  inferable from the products, but "industries we serve" is a claim about the **client base**.
  `industries` is `[]`. Not wired even conditionally — `FeatureGrid` needs an `icon` per entry and
  `Industry` has none, so the mapping is not exact (unlike Phase 4's `overview → Prose`).
- **Case Studies is missing from the homepage.** PART5 mandates exactly two, each with an
  **Outcome**; §14.3.8: an outcome *"is not writeable under any circumstance"* — it is a metric and
  PART5 says *"No fake metrics"*. **[OWNER INPUT REQUIRED] ×2.**
- **`Organization` omits `logo`, `sameAs`, `contactPoint`** (OQ-9, OQ-5). `sameAs` is never emitted
  empty — that claims no presence anywhere.
- **`operatingSystem` omitted for Dairy360 and Nexora** — "Web" is inference, not fact (§18.5).
- **The footer renders `© 2026 IndieSoft`** — the publication year alone, true without
  `foundedYear`. Set `SITE.foundedYear` to widen it to a range.
- **The logo is a text wordmark** (OQ-9). **No `global-error.tsx`.** **`use-reveal` is not built.**
- **The navbar links to `/careers`, `/blog`, `/about`, `/contact`** — scheduled routes that 404
  loudly into `not-found.tsx` until their phase lands. Phase 12 validates links.
- **The "Internships" CTA does not render** — Phase 6, above.

---

## Owner questions

> These numbers are PROGRESS.md's, not `IMPLEMENTATION_PLAN.md` §5a's — the two sets collide.

**Settled:** `--accent-ink: #020617` (ADR-018). OQ-2 footer columns (four, ADR-016). The footer
copyright (`© 2026 IndieSoft` until configured).

**Open, by how much they block:**

- **OQ-6 — access to the three product repositories**, or their READMEs/architecture docs pasted
  across. Unblocks 8 of 11 sections on three routes. The largest item on this list.
- **Two case-study outcomes.** Unblocks the homepage's Case Studies section.
- **OQ-7 — are there real open roles?** Phase 6 ships either way; `[]` renders the empty state.
- **Service `deliverables` + `technologies` + a per-category CTA destination, and Industries.**
  `/services` shipped without them; it is thinner for it.
- **OQ-4 — the production domain.** Blocks the Rich Results Test and all of Phase 9. Ten seconds.
- **OQ-5** — legal entity, founded year, address, email. Blocks `/contact` (Phase 7).
- **OQ-9** — logo assets and social handles. Blocks the real logo, the footer social row, and
  `Organization.logo`/`sameAs`.
- **Confirm `operatingSystem` for Dairy360 and Nexora** — one word each.

---

## Do not skip ahead

`IMPLEMENTATION_ORDER.md`: *"Never skip ahead. Each phase must pass all quality gates before
moving to the next."* And its guiding principle, which is what every empty array above is:
*"If a feature cannot be completed to production quality, defer it, document it, and continue
with a clean codebase."*
