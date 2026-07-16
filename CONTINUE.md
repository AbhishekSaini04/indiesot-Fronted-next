# CONTINUE.md

**Phase 3 is complete and committed.** The homepage ships eight of PART5's nine sections; Case
Studies is blocked on owner facts (below). Working tree clean, all gates pass.

**Phase 4 (Products) has not been started, and is BLOCKED.** See "Phase 4 is blocked" below
before doing anything.

Delete this file once Phase 4 is committed.

---

## State

| Gate | Result |
| --- | --- |
| `npm run build` | ✅ exit 0 — `/` **107 kB**, `/dev/kitchen-sink` 111 kB First Load JS |
| `npm run lint` | ✅ exit 0 |
| `npx tsc --noEmit` | ✅ exit 0 |
| `npx prettier --check .` | ✅ clean |

`/` gained an entire homepage for **4 kB**, and none of it is icons — 68 `<svg>`s are
server-rendered and no client chunk contains one. It ships **zero route-specific client JS**.

**Client budget: 9 slots, 5 used** — `ThemeProvider`, `ThemeToggle`, `ScrollProgress`,
`NavLinks`, `MobileDrawer`. Unchanged by Phase 3.

**Read PROGRESS.md § "Phase 3 — Homepage"** for the six deviations, the type-split finding and
the full verification record.

---

## Phase 4 is blocked — read this first

**The consolidation has been done.** `productSummaries` in `content/products.ts` already contains
every fact this repository states about Dairy360, Print360 and Nexora. The search was exhaustive
— all 47 tracked documents, the full git history (nothing has ever been deleted), and the parent
directory. Do not repeat it; read the table in that file's header instead. Six fields exist:
`name`, `status`, `summary`, `cta.label`, `highlights`, `slug`. There is no seventh.

**Why there is no more — PART9 §Repository Principles, verbatim:**

> "This repository is the public marketing website for IndieSoft. It is **not** the codebase for
> Dairy360, Print360 or Nexora. Each product lives in its own repository and is represented here
> through marketing pages."

So there is no product code, no product README and no product architecture doc **in this
repository** to consolidate from, and no sibling repo beside it. `Product` additionally requires
`description`, `overview`, `features` (what/why/who each), `stack` (a reason per item), `roadmap`
and `faqs` — none of the six appears anywhere here.

**The unblock is access, not authorship:**

1. Point this repo at the three product repositories — per PART9 that is where this content
   already lives, in their READMEs and architecture docs.
2. Or paste the equivalent material across from them.

Either way it is consolidation. Writing the six fields from the six that exist would be inventing
features for shipped software.

**A false lead, so nobody chases it twice:** `PostgreSQL` and `Prisma` appear in PART13 and
INTEGRATION.md — both describe a **future backend for this website** — and in a blog title.
Neither is a claim about any product's stack. §14.3.10 flags that title's own premise as
unconfirmed for exactly this reason.

**Do not "unblock" by loosening the type.** The strictness is the point (§15.3): a product cannot
ship a half-populated page. Phase 3 shipped by *splitting* (`ProductSummary` for listings,
`Product` for pages), not by weakening — and that route does not extend to the product page, which
needs all eleven sections by definition.

**Known gap Phase 4 must reconcile:** §15.3's own section table names `benefits`, `architecture`
and `useCases` as page sections 3, 6 and 8, and its prose says the OQ-1 compromise that made them
optional *"is now removed"* — **but the interface it prints has none of them.** Table and
interface disagree. Decide which is authoritative before writing content against either.

**What IS buildable today:** `/products`, the listing, needs only `productSummaries` — it is
ROADMAP Milestone 5's first item and is not blocked. Only the three `[slug]` pages and their
`SoftwareApplication` JSON-LD are. Phase 5 (Services) is a comparable candidate: same shape of
blocker (`technologies`, `deliverables`), but its six overviews and capabilities already ship on
the homepage.

---

## Browser verification — owed, and NOT done

Nothing on this list has been looked at. Phase 3 verified everything checkable from emitted HTML
and CSS — which found a real Phase 2 bug (below) — but nobody has opened the site.

**New in Phase 3:**

- **Do the ecosystem connectors land on the node edges?** The geometry is deterministic *only
  while the four nodes render at equal height* (`grid-rows-4`, no gap — see below). **Check 320px
  especially**: a wrapping product name breaks row equality and every line lands slightly off.
- **Does the hero entrance run, and is the H1 ever invisible?** `both` fill mode holds
  `opacity: 0` until the animation starts — if the keyframes fail to match, the LCP element is
  blank. The CSS is in the stylesheet; nobody has watched it play.
- **Does the alternating flip read as alternating at `lg`?** Reading order is safe by
  construction (`order` is visual-only; DOM is always text-then-media). Whether it *looks* right
  is not checkable from markup.
- **`EditorialTwoColumn`'s sticky rail** — `lg:sticky` + `self-start`. A sticky element as tall
  as its container silently does nothing.
- **The Timeline** — 7 steps across 4 columns wraps to two rows by design. Does that still read
  as a sequence?
- **The dark band** (Careers CTA) — `.surface-inverse`, and the primary button inside carries
  ADR-018's near-black label. Worth one look.

**Carried from Phases 1–2, still owed:** the header fade vs its solid-always fallback (ADR-019);
the `<dialog>` exit transition in Safari/Firefox; focus entering the drawer and returning to the
trigger under NVDA/VoiceOver; Escape not swallowed by the backdrop; the skip link end-to-end;
body scroll lock; the 44×44 overlay at 320px; the focus-ring 3:1 sweep; navigation at 320 / 375 /
768 / 1024 / 1280 / 1536; zero console errors and hydration warnings; the Rich Results Test
(blocked on OQ-4).

**A-16 is the reason none of this is optional: Lighthouse scores ≥95 with a completely broken
focus trap.** Nothing automated will tell you.

---

## Things that will bite you

- **The gates are green on wrong output. Three phases running now.** Phase 1: `w-64` compiled to
  nothing; literal U+2028s in the serializer. Phase 2: `aria-haspopup` silently dropped. Phase 3:
  **`/` had shipped two `<main>` landmarks and two `id="main"` since Phase 2** — the Phase 0
  placeholder page kept its own while the layout added one. Phase 2's audit missed it because the
  regex matched `<main id="main" tabindex="-1"`, which only the layout's has. **Assert on counts,
  not on the variant you expect to find.** After building anything, serve it and parse the HTML.
- **TypeScript does not type-check hyphenated JSX attributes.** `<X aria-expanded={y} />` against
  a props interface that never declared it compiles, lints, builds — and silently drops it. If a
  component must forward an `aria-*`/`data-*` attribute, **declare it**. (Non-hyphenated props
  *are* checked — `Hero` passing `style` to `Eyebrow` was caught instantly.)
- **`cn()` rejects `ReactNode &&` chains.** `item.media && 'class'` can yield `0n` (ReactNode
  includes bigint) and `ClassValue` refuses it. Use `Boolean(item.media) && 'class'`. The narrow
  signature doing its job.
- **The ecosystem grid must never gain a `gap`.** `grid-rows-4` + uniform node heights puts the
  centres at exactly 12.5/37.5/62.5/87.5, which is what the SVG paths are locked to. A gap makes
  the centres depend on a height:gap ratio nothing in the CSS knows, and the lines land slightly
  off every node at every breakpoint. Separation comes from padding **inside** each row.
- **The closed spacing scale fails SILENTLY.** `0 1 2 3 4 5 6 8 10 12 16 20 24 28 32`. Sweep:
  ```bash
  ALLOWED=" 0 1 2 3 4 5 6 8 10 12 16 20 24 28 32 "
  grep -rhoE '\b(p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|gap|w|h|size|min-w|min-h|max-w|max-h|top|right|bottom|left|inset|scroll-mt)-[0-9]+\b' src/components src/app \
    | sort -u | while read -r u; do n="${u##*-}"; case "$ALLOWED" in *" $n "*) ;; *) echo "OFF-SCALE: $u";; esac; done
  ```
  44px is not on it and should not be — it is `--touch-target-min`: `h-(--touch-target-min)`.
- **Never stack a weight/tracking utility on a `text-*` step** — `text-h4` already sets family,
  size, weight AND letter-spacing. `font-bold` on top emits a second `font-weight` and CSS source
  order picks the winner (no tailwind-merge, ADR-003). If the step is wrong, change the step.
- **A Server Component cannot pass a function to anything rendering a DOM handler.** `Button`,
  `IconButton`, `ErrorState` are **Server-safe, not Server** — only a client parent may pass
  `onClick`/`onRetry`. The build catches it, which is correct.
- **`<h1>` is banned inside `components/` (A-3) — except `Hero`**, which renders once per route
  and whose title IS the page's H1. The constraint is now a placement rule: **no route may render
  two Heroes.** `EmptyState`/`ErrorState` take `level`, defaulting to 2.
- **Never `hover:shadow-md` on a card** (ADR-008). **Never set focus styles on a component** —
  globals.css §5 owns `:focus-visible` globally.
- **No raw hex** (F9). **No hardcoded domain** (F8). **F9 does not police CSS files** — a raw
  colour in `globals.css` passes lint; derive from a token via `color-mix` as the drawer backdrop
  does. `https://schema.org` is the one exemption, in `constants/schema.ts`.
- **U+2028/U+2029 must stay escape sequences** in `utils/serialize-json-ld.ts`. A literal passes
  every gate and breaks the first time a formatter tidies the file. Byte-scan **after** formatting.
- **Every new `ui/` primitive goes in the kitchen sink** (22 sections now), or Phase 1's exit
  criteria silently regress. `marketing/` compositions are exercised by `/` instead — they need a
  real viewport and real content to mean anything, which a pane cannot give them.
- `npm run build` needs `NEXT_PUBLIC_SITE_URL`. `.env.local` exists locally (gitignored).

---

## Known-incomplete, by design

Not bugs. Each is recorded so nobody "fixes" it into a lie.

- **Case Studies is missing from the homepage.** PART5 mandates exactly two, each with an
  **Outcome**. §14.3.8: an outcome "is not writeable under any circumstance" — it is a metric, and
  PART5's own Why IndieSoft section says "No fake metrics." `caseStudies` is `[]` and `CaseStudy`
  requires `outcome`. The section returns the day the owner supplies two real outcomes.
  **[OWNER INPUT REQUIRED] ×2.**
- **`products` is `[]`; `productSummaries` has all three.** The homepage cards ship; the product
  pages do not. Deliberate — see "Phase 4 is blocked".
- **`serviceGroups` is `[]`; `serviceSummaries` has all six.** Same shape: `technologies` is an
  unconfirmed claim about IndieSoft's stack, `deliverables` is unstated.
- **`industries` is `[]`.** PART5 says "Industries section at bottom" and no document names one.
  Dairy and K–12 are *inferable* from the products, but "industries we serve" is a claim about the
  client base. If the honest answer is "only the two our own products address", the owner has to
  say so.
- **The "Internships" CTA does not render.** It is in the data; its target
  `/careers#internships` is an anchor Phase 6 builds. `LIVE_TARGETS` filters it, so the button
  appears the moment the anchor does. **Phase 6 must uncomment it.**
- **The navbar and footer link to routes that 404** (`/products`, `/services`, `/careers`,
  `/blog`, `/about`, `/contact`). Scheduled, in PART1's route map, and they fail loudly into
  `not-found.tsx`. Phase 12 validates every link.
- **The footer renders `© 2026 IndieSoft`** — the publication year alone, which is true without
  `foundedYear`. Owner ruling 2026-07-16 replaced the old `© 0–2026` sentinel: **do not
  intentionally render invalid values.** Set `SITE.foundedYear` and it widens to `© {founded}–2026`
  automatically — `TODO(owner)` markers are at both config points. Not blocking. **OQ-5.**
- **No `Organization` JSON-LD** (logo required, blocked on OQ-9). **No `global-error.tsx`.**
  **The logo is a text wordmark** (OQ-9). **`use-reveal` is not built** — the hero uses CSS
  keyframes (§22.3), so it is owed only when a below-fold scroll reveal actually appears.

---

## Owner questions

> **These numbers are PROGRESS.md's, not `IMPLEMENTATION_PLAN.md` §5a's.** The two sets collide —
> the plan's OQ-3 is Framer Motion, not `--accent-ink`. Always name the document.

**Settled — do not re-ask:** `--accent-ink: #020617` (ADR-018, ratified — *"Accessibility takes
priority over white text"*; reopens only on a brand-palette change). OQ-2 footer columns
(four, ADR-016, shipped).

**Still open, roughly in order of how much they block:**

- **OQ-6 — product content.** Blocks Phase 4 entirely. The largest ask on this list: overview,
  features (what/why/who each), stack (a reason per item), roadmap, FAQs, ×3 products.
- **Two case-study outcomes.** Blocks the homepage's Case Studies section. Unwriteable by anyone
  but the owner.
- **OQ-5** — legal entity name and founded year. **No longer blocking the footer** (it renders
  `© 2026 IndieSoft`; set `SITE.foundedYear` to widen it). Still blocks `/contact`, which needs
  the address and email.
- **OQ-4** — the production domain. Blocks `lib/json-ld.ts` and all of Phase 9. Ten seconds.
- **OQ-9** — logo assets and social handles. Blocks the real logo, the footer social row, and the
  `Organization` schema on every page.
- **Service `technologies` and `deliverables`** — blocks the `/services` page (Phase 5), though
  the six overviews and capabilities already ship on the homepage.
- **Industries** — blocks the `/services` industries section.

---

## Do not skip ahead

`IMPLEMENTATION_ORDER.md`: *"Never skip ahead. Each phase must pass all quality gates before
moving to the next."* And its guiding principle, which is what the empty arrays above are:
*"If a feature cannot be completed to production quality, defer it, document it, and continue
with a clean codebase."*
