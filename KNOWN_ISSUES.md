# KNOWN_ISSUES.md

**IndieSoft website — open issues.** Phase 10 release-candidate audit (2026-07-16), updated by the
**final visual/UX audit (2026-07-16)** — the first pass to *render and look at* every route.
Companion to `RELEASE_CHECKLIST.md` and `VISUAL_REVIEW.md`.

**Only real issues.** Nothing here is speculative, and nothing that was fixed is listed as open —
fixes are in PROGRESS.md. Deliberate omissions (`serviceGroups: []`, absent Case Studies, no
`JobPosting`) are **not issues**: they are content gaps with ledgers, listed only where they change
what a visitor or crawler experiences.

**Visual-audit findings carry a `-V` id** (e.g. M-V1) and cross-reference `VISUAL_REVIEW.md`. Where a
visual finding restates an existing one, both ids are given.

| Severity | Meaning |
| --- | --- |
| **Critical** | Misleads a user, or blocks release outright |
| **High** | A visitor or crawler notices; not a lie |
| **Medium** | Real defect risk; contained |
| **Low** | Correct today, will bite later |
| **Cosmetic** | Untidy; no functional impact |

**Open: 2 Critical · 4 High · 6 Medium · 4 Low · 2 Cosmetic.**
**Closed by the visual audit: 1** (H-V3, the AlternatingSections empty-column layout).

---

## CRITICAL

### C-1 — `/contact` cannot put anyone in touch with anyone, and does not say so

**The form is a mock that persists nothing**, and the page carries **no email, phone or address**
because no document contains one (OQ-5). A visitor fills it in, reads *"Thanks — we have your
message and we will get back to you"*, and **nothing happened**. There is no inbox and no recipient.

That message is already the honest version: Phase 7 removed *"We will reply within two business
days"*, an invented SLA that had shipped since Phase 0 and was invisible for six phases because no
form existed to render it. But honest microcopy does not make the page functional.

- **Impact:** a user believes they have made contact. This is the one defect on the site that
  actively misleads.
- **Not a bug:** PART6 mandates a mock for v1 and IMPLEMENTATION_ORDER Phase 7 asks for a "Mock
  submission flow". The route is correct and **has no destination**.
- **Fix:** OQ-5, then populate `contact.details` (the info column appears with no code change) and
  point `contactRepository.submit()` at something real.
- **Until then:** **do not launch `/contact`**, or launch it with the form removed and a real
  address in its place. A form is not a contact method.

### C-2 — No browser verification has ever been performed, on any phase

Ten phases of markup. **One image has been looked at** — the OG card, in Phase 9. Everything else
is verified by parsing emitted HTML and CSS, which is real verification and **cannot see** a broken
focus trap, a contrast failure, a clipped focus ring, or a layout that collapses at 320px.

- **Impact:** the accessibility and responsive claims in every phase record are *mechanically*
  verified and *experientially* unverified. **A-16 is precisely this: Lighthouse scores ≥95 with a
  completely broken focus trap.**
- **Highest-risk unknown:** focus entering the mobile drawer and returning to its trigger.
- **Fix:** `RELEASE_CHECKLIST.md` §4 and §5, ranked. `/dev/kitchen-sink` covers most of it in one
  pass — it is the only visual-regression mechanism the project has, and it is now correct enough to
  trust (its own duplicate-`<main>` bug was fixed in this audit).
- **This cannot be closed by code.** It needs a person, a browser, and a screen reader.

---

## HIGH

### H-1 — The logo is a mark we drew, and shipping it makes it the brand

`app/icon.svg` is a **provisional** hand-authored monogram. §16.9 sanctions drawing one (the bans
are on stock photography and AI-generated illustration; PART10 mandates code-built SVG) and is
explicit about the rest: *"A mark we drew is **not** 'the official IndieSoft logo' until the owner
says it is."*

- **Impact:** it is the favicon and the OG image's mark. Ship it and a placeholder becomes the brand
  by default — the one place in this project where an engineering decision could quietly become a
  brand fact.
- **Fix:** OQ-9. It is already on the pre-launch gate.

### H-2 — `/blog` is linked from the navbar and has no articles

`posts` is `[]`. The route renders *"No posts yet"*. Three independent blockers: author identity and
publish dates are owner facts (a post **cannot be constructed** without them), articles 1–2 need
OQ-6 technical detail, and **article 3's premise may be false**.

- **Impact:** a primary nav item leads to an empty page.
- **Fix:** OQ-6 + author/dates. Or drop `/blog` from the navbar until it has content — a content
  decision.

### H-3 — Product pages render 3 of PDG's 11 sections

Hero (with preview) · CTA · Breadcrumb + JSON-LD. The other eight need content in no file here
(OQ-6). PDG's Final Principle: *"Every product page should feel like a polished SaaS website."*

- **Impact:** three indexable, sitemap-listed routes that read as unfinished.
- **Fix:** OQ-6. **Populate all three together** (§15.3) — filling one product's roadmap and not the
  others is the day the pages stop being consistently thin and start being inconsistently thin.

### H-4 — The OG image is set in the wrong typeface

PART3's display face is Space Grotesk; the card renders in Satori's built-in face. §16.6 specifies
loading a `.ttf` from `src/assets/fonts/` — **no font is committed and a typeface is a licensed
binary asset, not something to generate.**

- **Impact:** every social unfurl is off-brand. Layout, tokens, proportions and 1200×630 are all
  correct — **confirmed by viewing the rendered PNG.**
- **Fix:** commit `SpaceGrotesk-Bold.ttf` (Satori supports ttf/otf/woff, **not** woff2) and add
  `fonts: [...]`. **Do not fetch it from a CDN at build time** — that makes the build depend on a
  third-party host, which PART9's dependency policy exists to prevent.

---

## MEDIUM

### M-1 — `og-tokens.ts` is hand-synced with `globals.css`, and nothing enforces it

Five hexes are **copied by hand** from `globals.css` §1. A CSS custom property cannot be imported
into TypeScript, so there is no mechanism to keep them in step.

- **Impact:** change `--accent` and the OG image and PWA `theme_color` silently keep the old blue.
  No gate catches it; F9 cannot see a *stale* value, only a raw one.
- **Fix:** none cheap. **The mitigation is the comment in the file** and this entry. A build-time
  extractor is a real option and a Phase 11+ decision.

### M-2 — The PWA manifest has no icons

PART6 requires `icons`, maskable icons and an apple-touch icon. **No logo asset exists** (OQ-9) and
there is no `public/` directory. The array is **omitted rather than pointed at three 404s** — same
call as `Organization.logo`.

- **Impact:** the install prompt falls back to the favicon or a screenshot. Lighthouse's
  installability audit will flag it.
- **Fix:** OQ-9 → generate the three PNGs (§16.9's `sharp` script). **Not done from the provisional
  mark**: generating branded rasters from a placeholder is how a placeholder becomes the brand.

### M-3 — `contact.mock` says "we have your message" and nothing has it

The success message is true of a *page* receiving a submission and false of a *company* receiving
one. It is the most honest available string for a mock, and it is still not the truth a visitor
infers.

- **Impact:** the user-facing half of C-1.
- **Fix:** ships with C-1. Do not soften the copy further — the fix is a real endpoint, not better
  wording.

### M-4 — The two forms require JavaScript and fail closed

Both use `onSubmit`, not `<form action={…}>`. Deliberate (a progressively-enhanced form would work
without JS, producing a page navigation whose only outcome is a cheerful message that nothing was
recorded), but the failure mode is **unverified**.

- **Impact:** with JS off, submitting should do nothing visible rather than appear to succeed.
- **Fix:** none until submissions reach a human — **then revisit `<form action>` first.**
- **Verify:** `RELEASE_CHECKLIST.md` §4 item 4.

### M-V1 — No-visual heroes leave ~40% dead space on the right (6 routes)

`/products`, `/services`, `/careers`, `/about`, `/contact`, `/blog` pin the hero to a `max-w-narrow`
column on the **left**, leaving the right ~40% of the most valuable above-the-fold space empty. The
homepage hero (with its ecosystem visual) is balanced; these look comparatively unfinished on load.

- **Impact:** weaker first impression on every content route.
- **Not changed — deliberate.** `hero.tsx` documents the choice ("a half-empty grid is not a split,
  it is a gap") and left-aligned heroes are a valid premium pattern. Reversing it site-wide is a
  visual-identity change needing design sign-off, and centering would misalign against the
  left-aligned breadcrumbs on `/products` and the detail routes.
- **Fix (owner/design call):** center the no-visual hero (reconcile breadcrumbs) **or** give these
  heroes a light code-built visual. See `VISUAL_REVIEW.md` M-V1.

### M-V2 — Homepage featured product cards: a void and an orphan

The shorter featured card (Print360) stretches to match the taller (Dairy360), opening a ~150px
empty gap before its CTA; and three products in a 2-column grid orphans the third (Nexora) alone.

- **Impact:** the void reads as a rendering bug; the orphan unbalances the centerpiece.
- **Not changed — trade-off.** The `mt-auto` + `items-stretch` that causes the void is a documented
  choice to **align CTAs** across the row; removing it misaligns them. A 3-up featured layout is a
  redesign. See `VISUAL_REVIEW.md` M-V2.
- **Fix (consider):** a shared min-height on the three dashboard previews shrinks the void (validate
  per product, as it touches preview specs).

### M-V3 — The `/services` sticky anchor nav has low prominence

The six-item anchor nav is a thin row of muted text with a hairline border — it reads as a caption,
not navigation, and is the only wayfinding on a long single page.

- **Impact:** users may miss the in-page navigation.
- **Not changed:** resting-state prominence is a subjective styling call better made with the
  anchor-scroll seen live. The "no scroll-spy / no active indicator" part is deliberate (zero-JS).
- **Fix:** a subtle resting/hover/`:target` treatment, no JS added. See `VISUAL_REVIEW.md` M-V3.

---

## LOW

### L-1 — `Career.stack` and `Product.stack` will collide with `TechnologyList`

§12.5 types `TechnologyList` as categorised groups with a **required `note`** per item (PDG:
*"Avoid logo walls without explanation"*). `Career.stack` is a flat `string[]` and renders through
`FeatureList`. When OQ-6 lands and `TechnologyList` is finally built, the careers page will either
grow a second shape or need re-typing.

- **Fix:** decide when `TechnologyList` is built, not before.

### L-2 — `contactSubjects` and `footerColumns` are exported but used only in their own files

Both are consumed one line below their declaration; nothing imports either. `contactSubjects` was
exported because §11.7 draws `ContactForm subjects={contactSubjects}`, but `/contact` passes
`contact.subjects` instead.

- **Impact:** none. Two redundant access paths to one array.
- **Fix:** delete the exports — a cleanup, deliberately not done in an audit whose remit excludes
  refactors.

### L-3 — `SITEMAP_PRIORITY.legal` is unused

Retained because it is **PART6's own value**. The sitemap omits `/legal/*` because the routes do not
exist (OQ-8), not because the number is wrong.

- **Fix:** it becomes live the day the legal routes ship. Leave it.

### L-V1 — Ecosystem connector lines are plain

The hero visualization's branch connectors are thin flat lines — the least-refined part of an
otherwise standout element.

- **Impact:** marginal; the element still reads well. **Fix:** optional subtle gradient/heavier
  spine stroke (~1h). Not changed — it works and is on-brand.

### L-V2 — AlternatingSections still has far-right whitespace after the H-V3 fix

The capability checklists are short (3–4 items), so the far-right ~20% stays empty even in the new
two-column layout.

- **Impact:** marginal — now reads as intentional spacing, not emptiness. **Fix:** lands with the
  per-service `deliverables`/`technologies` content (OQ), which that column is designed to hold.

---

## COSMETIC

### X-1 — `/dev/kitchen-sink` has a heading-order skip (h2 → h4)

`layout-specimens.tsx` renders `<Heading level={4}>` as **sample content** inside the Section
background specimens, directly under the section's `<h2>`.

- **Impact:** none. `noindex`, dev-only, and the page is a specimen catalogue whose headings are
  samples rather than a document outline.
- **Not fixed:** the h4 is what the specimen demonstrates — a heading inside a Section band.
  Changing it would alter the sample. Out of an audit's remit.

### X-2 — `/dev/kitchen-sink` repeats every heading text twice

Each section renders its specimens in **forced-light and forced-dark panes**, so every sample
appears twice by design.

- **Impact:** none. Duplicate heading *text* is not a violation; duplicate `id`s are, and there are
  none.
- **Not fixed:** the two-pane layout is the point of the page.

---

## Closed by the Phase 10 audit

Recorded here so they are not re-reported. Detail in PROGRESS.md § "Phase 10".

| Was | Severity | Live since |
| --- | --- | --- |
| `/dev/kitchen-sink` rendered **two `<main id="main">`** and **two skip links** — two landmarks and a duplicate id on the target the skip link points at | **Critical** | Phase 2 |
| `/products` heading order skipped **h1 → h3** | High | Phase 4 |
| `/dev/kitchen-sink` emitted **three `<h1>`** | Medium | Phase 1 |
| `SITEMAP_PRIORITY` was dead while `sitemap.ts` hardcoded the same PART6 numbers inline — two sources of truth | Medium | Phase 9 |

## Closed by the final visual audit

| Was | Severity | Live since |
| --- | --- | --- |
| **H-V3** — `AlternatingSections` with no media stacked six blocks left with the **right ~45% of the viewport empty** on `/`, `/services` and `/about`. Fixed by moving the existing capability checklist into a right-hand column (presentational; no content invented). | **High** | Phase 3 |
