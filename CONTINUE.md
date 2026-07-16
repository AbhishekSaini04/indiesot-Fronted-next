# CONTINUE.md

**Phase 4 is complete and committed.** `/products` and all three `/products/[slug]` routes ship,
statically generated, with SoftwareApplication + BreadcrumbList JSON-LD. Working tree clean, all
gates pass.

**Phase 5 (Services) has not been started.**

Delete this file once Phase 5 is committed.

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
| `/` | 107 kB |
| `/products` · `/products/[slug]` ×3 | 107 kB |
| `/dev/kitchen-sink` | 111 kB |

**Client budget: 9 slots, 5 used** — unchanged since Phase 2. Every route in Phases 3–4 ships
**zero route-specific client JS**.

**Read PROGRESS.md § "Phase 4 — Products"** for the seven deviations and the verification record.

---

## The one thing to decide before launch

**Every product page renders 3 of PDG's 11 sections: Hero (with the code-built preview) · CTA,
plus Breadcrumb and JSON-LD.** That is honest and it may not be *enough*. PDG's Final Principle
is "Every product page should feel like a polished SaaS website" — three sections probably does
not, and **the right call may be to hold these three routes back from launch until content
arrives**, rather than ship thin pages. That is an owner decision, not an engineering one; the
routes work either way.

The eight missing sections are not a bug and not an oversight. `content/products.ts` carries the
complete `TODO(owner)` ledger, field by field, with the PDG section each one blocks:

```
TODO(owner): description   PDG §2 · PART11: ≤120 words before features
TODO(owner): overview      PDG §2
TODO(owner): features      PDG §4 · each must answer what/why/who
TODO(owner): stack         PDG §7 · a reason per item
TODO(owner): roadmap       PDG §9 · Now/Next/Future, no dates unless confirmed
TODO(owner): faqs          PDG §10
```

Plus PDG §3 Key Benefits, §6 Technical Architecture, §8 Use Cases — not even typed, because
adding three more empty optionals would be shape without substance.

**Where this lives, per PART9 §Repository Principles:** *"This repository… is NOT the codebase for
Dairy360, Print360 or Nexora. Each product lives in its own repository."* Those repos are not
present here or beside this one. The unblock is **access**, not authorship.

**When content arrives, populate all three products together.** §15.3's real objection to optional
fields was "some products render this section and some don't". Today all three lack the same
fields, so the pages are consistent. Filling one product's `roadmap` and not the others' is the
day that stops being true — do it deliberately or not at all.

**A false lead, so nobody chases it twice:** `PostgreSQL`/`Prisma` appear in PART13 and
INTEGRATION.md — both describe a *future backend for this website* — and in a blog title whose
premise §14.3.10 already flags as unconfirmed. Neither is a claim about any product's stack.

---

## Next — Phase 5, Services

`IMPLEMENTATION_ORDER.md` Phase 5. Read only: `IMPLEMENTATION_PLAN.md` §11.5 (the `/services`
tree), §12.4 (`marketing/` inventory), §14.3.5–6 (the six groups + Industries),
`PART5` (Services Page), `PART3`. Grep for the section; the plan is ~500 KB.

**It is one route.** PART5: *"Services Page — One page only. Anchor navigation. Editorial
layout."* Six groups + an Industries section at the bottom.

Already decided, so you do not re-litigate:

- **Zero client JS.** `AnchorNav` is plain `<a href="#id">` + `scroll-margin-top` +
  `scroll-behavior: smooth`. **There is no scroll-spy and no active-section indicator** — neither
  PART5 nor FIGMA asks for one (§13.3, §24.4). PART4's "Active link" is the *navbar's*, and it is
  pathname-based.
- **The six anchor ids already ship on the homepage** — `product-engineering`, `web`, `mobile`,
  `desktop`, `cloud-devops`, `ai`. `serviceSummaries` in `content/services.ts` has `id`, `name`,
  `overview` and `capabilities` for all six, PART5 verbatim where it matters.
- **`AlternatingSections` is built** and is what the homepage already uses for these.

**What blocks it**, and it is the same shape as Phase 4's blocker:

- `ServiceGroup` additionally requires **`deliverables`** (PART5 names the section, supplies no
  content) and **`technologies`** (a checkable claim about IndieSoft's stack — §14.3.10 says the
  stack is unconfirmed). `serviceGroups` is `[]` for that reason.
- **`industries` is `[]`.** PART5 says "Industries section at bottom" and no document names one.
  Dairy and K–12 are *inferable* from the products, but "industries we serve" is a claim about the
  client base.

Under the same owner ruling as Phase 4 — **mark unknowns `TODO(owner)` and proceed** — Phase 5 is
buildable now: split or relax `ServiceGroup` exactly as `Product` was, populate from
`serviceSummaries`, and let the Deliverables/Technologies/Industries sections render only when
their content exists.

---

## Things that will bite you

- **Count elements, not strings.** Next serialises the entire tree into the RSC flight payload, so
  **any raw string appears twice in the HTML**. A "renders once" assertion on a caption fails on
  every page. `(html.match(/<figure/g) ?? []).length` is a preview count; `Illustrative preview`
  is not.
- **My own audit assertions go stale.** Two inverted this phase: `verify-shell` asserted "no
  ld+json on the shell", which was *correct for Phase 2* and became the wrong test the moment
  Phase 4 emitted Organization. When behaviour changes deliberately, change the check with it —
  a green suite testing last phase's contract is worse than no suite.
- **The gates are green on wrong output. Four phases running.** `w-64` compiled to nothing;
  literal U+2028s; `aria-haspopup` silently dropped; two `<main>` landmarks on `/` since Phase 2.
  **After building anything, serve it and parse the HTML.**
- **TypeScript does not type-check hyphenated JSX attributes.** `<X aria-expanded={y} />` against
  a props interface that never declared it compiles, lints, builds — and silently drops it.
  Declare `aria-*`/`data-*` props you intend to forward.
- **`cn()` rejects `ReactNode &&` chains** — `item.media && 'class'` can yield `0n`. Use
  `Boolean(...)`.
- **The closed spacing scale fails SILENTLY.** `0 1 2 3 4 5 6 8 10 12 16 20 24 28 32`; 44px is
  `--touch-target-min`, named as `h-(--touch-target-min)`. Sweep after adding a component:
  ```bash
  ALLOWED=" 0 1 2 3 4 5 6 8 10 12 16 20 24 28 32 "
  grep -rhoE '\b(p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|gap|w|h|size|min-w|min-h|max-w|max-h|top|right|bottom|left|inset|scroll-mt)-[0-9]+\b' src/components src/app \
    | sort -u | while read -r u; do n="${u##*-}"; case "$ALLOWED" in *" $n "*) ;; *) echo "OFF-SCALE: $u";; esac; done
  ```
- **Never stack a weight/tracking utility on a `text-*` step** — it already sets family, size,
  weight and letter-spacing; a second `font-weight` is decided by CSS source order (no
  tailwind-merge, ADR-003).
- **A Server Component cannot pass a function to a DOM handler.** `Button`, `IconButton`,
  `ErrorState` are Server-**safe**, not Server.
- **`<h1>` is banned inside `components/` (A-3) — except `Hero`**, which renders once per route.
  The constraint is a placement rule: **no route may render two Heroes.** `EmptyState`/
  `ErrorState` take `level`, defaulting to 2.
- **Never `hover:shadow-md` on a card** (ADR-008). **Never set focus styles on a component** —
  globals.css §5 owns `:focus-visible`.
- **No raw hex (F9), no hardcoded domain (F8). F9 does not police CSS files** — derive from a
  token via `color-mix`, as the drawer backdrop does. `https://schema.org` is the one exemption,
  in `constants/schema.ts`.
- **U+2028/U+2029 must stay escape sequences** in `utils/serialize-json-ld.ts` — a literal passes
  every gate and breaks the first time a formatter tidies the file. Byte-scan **after** formatting.
- **Every new `ui/` primitive goes in the kitchen sink** (22 sections). `marketing/` compositions
  are exercised by the real routes instead.
- `npm run build` needs `NEXT_PUBLIC_SITE_URL`.

---

## Browser verification — owed across every phase, none done

Nothing has been looked at. **A-16 is why this is not optional: Lighthouse scores ≥95 with a
completely broken focus trap.**

**Phase 4:** do the product pages read as finished or unfinished? Print360's `device`-frame
preview at `size="large"` in the hero column. Rich Results Test (blocked on OQ-4).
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

- **Product pages render 3 of 11 sections** — see above. Not a bug; a content gap with a ledger.
- **Case Studies is missing from the homepage.** PART5 mandates exactly two, each with an
  **Outcome**; §14.3.8: an outcome "is not writeable under any circumstance" — it is a metric and
  PART5 says "No fake metrics". **[OWNER INPUT REQUIRED] ×2.**
- **`serviceGroups` and `industries` are `[]`** — Phase 5's blocker, above.
- **`Organization` omits `logo`, `sameAs`, `contactPoint`** (OQ-9, OQ-5). Omitted, never invented;
  `sameAs` is never emitted empty because that claims no presence anywhere.
- **`operatingSystem` omitted for Dairy360 and Nexora** — "Web" is inference, not fact (§18.5).
- **The footer renders `© 2026 IndieSoft`** — the publication year alone, true without
  `foundedYear`. Set `SITE.foundedYear` to widen it to a range. `TODO(owner)` markers at both
  config points.
- **The logo is a text wordmark** (OQ-9). **No `global-error.tsx`.** **`use-reveal` is not built.**
- **The navbar links to `/services`, `/careers`, `/blog`, `/about`, `/contact`** — scheduled
  routes that 404 loudly into `not-found.tsx` until their phase lands. Phase 12 validates links.
- **The "Internships" CTA does not render** — its `/careers#internships` anchor lands in Phase 6,
  which must uncomment it in `content/cta.ts`.

---

## Owner questions

> These numbers are PROGRESS.md's, not `IMPLEMENTATION_PLAN.md` §5a's — the two sets collide.

**Settled:** `--accent-ink: #020617` (ADR-018). OQ-2 footer columns (four, ADR-016). The footer
copyright (`© 2026 IndieSoft` until configured).

**Open, by how much they block:**

- **OQ-6 — access to the three product repositories**, or their READMEs/architecture docs pasted
  across. Unblocks 8 of 11 sections on three routes. The largest item on this list.
- **Two case-study outcomes.** Unblocks the homepage's Case Studies section.
- **Service `technologies` + `deliverables`, and Industries.** Phase 5 can ship without them under
  the TODO(owner) ruling, but thinner.
- **OQ-4 — the production domain.** Blocks the Rich Results Test and all of Phase 9. Ten seconds.
- **OQ-5** — legal entity, founded year, address, email. Blocks `/contact` (Phase 7).
- **OQ-9** — logo assets and social handles. Blocks the real logo, the footer social row, and
  `Organization.logo`/`sameAs`.
- **Confirm `operatingSystem` for Dairy360 and Nexora** — one word each, adds a property to their
  SoftwareApplication schema.

---

## Do not skip ahead

`IMPLEMENTATION_ORDER.md`: *"Never skip ahead. Each phase must pass all quality gates before
moving to the next."* And its guiding principle, which is what every empty array above is:
*"If a feature cannot be completed to production quality, defer it, document it, and continue
with a clean codebase."*
