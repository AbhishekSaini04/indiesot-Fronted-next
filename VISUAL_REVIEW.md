# VISUAL_REVIEW.md

**IndieSoft website — final product design & UX audit, 2026-07-16.**
Reviewer role: Senior Product Designer / UX / Frontend / Design-System / Accessibility.

Companion to `RELEASE_CHECKLIST.md` and `KNOWN_ISSUES.md`.

---

## Methodology — and its one honest limit

**This is the first time any page of this site has been *rendered and looked at*.** Every prior
phase verified by parsing HTML and CSS. This audit rendered every route with headless Chrome and
examined the pixels, at **1440px desktop**, plus the kitchen sink's simultaneous light/dark panes,
plus numeric WCAG contrast computed from the tokens.

**Mobile viewports could NOT be captured faithfully.** Headless `--window-size` does not emulate a
phone — it lays the page out wider and crops the image, which is provable: a 390px capture shows the
*desktop* navbar (the `md:` CTA button, no hamburger) inside a 390px frame, an internally
contradictory state. Proper CDP device emulation was blocked by this Chrome build's WebSocket
origin policy. **So every responsive finding below at ≤768px is code-derived, not eyes-on, and
mobile QA remains a browser task** (this is `KNOWN_ISSUES.md` C-2, unchanged). Code scan found **no
fixed-pixel widths** in components and responsive grid/flex throughout, so the overflow *risk* is
low — but it is not *confirmed absent*.

Screenshots are in the session scratchpad, not committed.

---

## Verdict

**This reads as a premium software company, not a freelancer portfolio, agency template, or
Bootstrap landing page.** It clears that bar comfortably. Against the Stripe / Vercel / Linear /
Clerk reference set it holds up on typography, dark-mode craft, component discipline, and copy —
and its **code-built product dashboard previews are a genuine signature strength** most sites in
that tier do not have.

**Where it falls short of that tier is not craft — it is emptiness.** Three routes render mostly
blank because their content is owner-blocked (product detail pages, blog), and one layout pattern
left half the viewport empty on three pages (fixed in this pass). The polish is there; the content
to fill it, in places, is not — and that gap is documented, not a defect.

**One issue actively misleads and is the true launch blocker: `/contact` looks like a fully working
form and silently goes nowhere** (C-1).

---

## Strengths (what to protect)

- **The homepage hero.** The branching ecosystem visualization (IndieSoft → Dairy360 / Print360 /
  Nexora with status badges) is distinctive, on-brand, and connects cleanly. This is a real hero,
  not a stock template.
- **The dashboard previews.** Code-built product UI (sidebar, stat tiles, SVG trend chart, data
  table) that reads as a real screenshot without being one. The single most premium element on the
  site. Present on the homepage cards and product-page heroes.
- **Dark mode.** Cohesive slate-950 field, deep and calm. **Every text pair passes WCAG AA** —
  verified numerically (ink-muted 7.87:1 on bg, 6.96:1 on the subtle band; accent eyebrow 5.48:1 /
  4.85:1; the only sub-3:1 value is the explicitly *decorative* border, which is WCAG-exempt).
- **Typography.** Space Grotesk display + Inter body, a disciplined ten-step scale, generous
  measure. Headings have character; body is legible.
- **The 7-step process timeline and the editorial two-column sections** (Why IndieSoft, About
  mission, careers "life at") fill the width and give the long pages rhythm.
- **Forms.** Clean, correctly labelled (visible label + required asterisk + native select), good
  empty/error affordances.
- **Component discipline.** The kitchen sink confirms one coherent system — no drift, no rogue
  spacing, both themes correct side by side.

---

## Findings

Severity: **Critical** (misleads a user or blocks launch) · **High** (a visitor notices; not a lie)
· **Medium** (real, contained) · **Low** (minor) · **Cosmetic**.

Each: Problem · Why it matters · Fix · Effort · Impact. **Only two findings are implementable
without inventing content or reversing a documented design decision — one was fixed this pass.**

---

### CRITICAL

#### C-1 · `/contact` looks fully functional and goes nowhere
*(= KNOWN_ISSUES C-1, restated from the visual angle)*

- **Problem.** The contact form renders as a complete, polished, submittable form — five labelled
  fields, a subject select, a "Send message" button. On submit it shows "Thanks — we have your
  message." **Nothing is persisted; there is no recipient** (mock, OQ-5). And there is **no email,
  phone, or address anywhere on the page** to fall back to.
- **Why it matters.** The *better* the form looks, the worse this is — visual completeness is a
  promise. A visitor reasonably believes they made contact. This is the one place the site actively
  deceives, and it is a launch blocker.
- **Fix.** Owner: supply a real destination (OQ-5) and wire `contactRepository.submit()`. Until
  then, **do not launch `/contact`** as-is, or replace the form with a real mailto/address.
- **Effort.** Owner input + ~1 day wiring. **Impact.** Removes the only deceptive surface.

---

### HIGH

#### H-V1 · Product detail pages look unfinished — hero, one CTA band, footer
*(= KNOWN_ISSUES H-3; content-blocked; NOT fixed — cannot invent content)*

- **Problem.** `/products/dairy360|print360|nexora` render **3 of PDG's 11 sections**: a hero (with
  a strong preview), a CTA band, footer. Rendered, the page visibly *stops* — a large dark void
  where Overview, Features, Architecture, Tech Stack, Roadmap, FAQ should be.
- **Why it matters.** These are indexable, sitemap-listed routes. PDG's Final Principle is "every
  product page should feel like a polished SaaS website." Three sections does not.
- **Fix.** **Owner: OQ-6** (repo/architecture access). Then populate all three together (§15.3) —
  filling one product's roadmap and not the others trades consistent-thin for inconsistent-thin.
  **Cannot be fixed by design work; inventing product facts is forbidden.**
- **Effort.** Owner-blocked, then ~2–3 days. **Impact.** Turns the weakest routes into the strongest
  (the preview already carries them).

#### H-V2 · `/blog` is linked from the primary nav and is empty
*(= KNOWN_ISSUES H-2; content-blocked; NOT fixed)*

- **Problem.** "Blog" sits in the top nav; the page renders "No posts yet." Honest, well-written
  empty state — but it is a primary nav item leading to nothing.
- **Why it matters.** A premium site does not ship an empty section in its main navigation.
- **Fix.** Owner: OQ-6 + author identity/dates + confirm the article-3 stack premise. **Or** drop
  Blog from the nav until it has content (a one-line content decision, not done here as it is a
  product call).
- **Effort.** Owner-blocked. **Impact.** Removes a dead-end from the primary nav.

#### H-V3 · AlternatingSections left half the viewport empty on three pages — ✅ FIXED THIS PASS
- **Problem.** The service/approach blocks (homepage "What we can build for you", all of
  `/services`, About "How we build") rendered as a stack of left-aligned text blocks with the
  **entire right ~45% of the viewport empty** and heavy vertical gaps — six near-identical blocks
  reading as a plain document, the least premium pattern on the site. The component was designed to
  "alternate" a media side, but with no media (owner-blocked) it never split, so it stacked.
- **Why it matters.** This pattern spans a large share of the homepage and the whole of `/services`
  — the pages that answer "what can you build for me." Emptiness there reads as unfinished.
- **Fix applied.** The blocks already carry a capability checklist that *stacked under the body*.
  Moved it into the **right column** as a genuine two-column split (description left, capabilities
  right). Fills the space with **existing content — nothing invented** — and breaks the monotony.
  The original code objected only to an *empty* right column ("a hole, not a split"); a checklist is
  content, so it is a split. Purely presentational; the media path and reading order are unchanged.
  Verified rendered on `/`, `/services`, `/about`.
- **Effort.** Done (~15 lines, one component). **Impact.** The three highest-traffic content
  surfaces now use their full width and read as designed.

---

### MEDIUM (documented, not changed)

#### M-V1 · No-visual heroes leave ~40% dead space on the right (6 routes)
- **Problem.** `/products`, `/services`, `/careers`, `/about`, `/contact`, `/blog` render the hero
  as a `max-w-narrow` column pinned **left**, leaving the right ~40% empty in the most valuable
  above-the-fold space.
- **Why it matters.** The homepage hero (with its ecosystem visual) is balanced and premium; the
  content-page heroes, lacking that visual, look comparatively unfinished on first load.
- **Why NOT changed.** This is a **deliberate, documented decision** — `hero.tsx` reasons that a
  2-column split with no visual "is not a split, it is a gap," and chose the narrow-left column.
  Left-aligned heroes are a valid premium pattern (Linear, some Vercel). Reversing it site-wide is a
  visual-identity change that should have design sign-off, not a unilateral "polish" edit — and
  centering would misalign against the left-aligned breadcrumbs on `/products` and the detail routes.
- **Suggested fix (for owner/design decision).** Either center the no-visual hero content
  (`mx-auto text-center`, ~4 lines — but reconcile with breadcrumbs), or give these heroes a light
  code-built visual (a token/type specimen, a muted grid) to balance the right. **Do not** stretch
  the text wider — the measure is correct.
- **Effort.** ~0.5 day + sign-off. **Impact.** Materially lifts the first impression of 6 routes.

#### M-V2 · Homepage featured product cards: a void and an orphan
- **Problem.** In the 2-column featured grid, the shorter card (Print360: smaller preview, fewer
  highlights) stretches to match the taller one (Dairy360), opening a ~150px **empty gap** before
  its CTA. And with three products in two columns, the third (Nexora) sits **alone** with an empty
  cell beside it.
- **Why it matters.** The void reads as a rendering bug; the orphan unbalances the section.
- **Why NOT changed.** Both stem from a documented decision — `product-card.tsx` uses `mt-auto` +
  `items-stretch` specifically to **align the CTAs** across the row, accepting the void as the cost.
  Removing stretch fixes the void but misaligns CTAs (trading one issue for another); a 3-up featured
  layout is a redesign and featured cards need width for their previews.
- **Suggested fix.** Consider giving the three dashboard previews a shared min-height (equalizes the
  dominant height driver, shrinking the void) — but that touches preview specs, so validate per
  product. The orphan is inherent to 3-in-2-col; a "featured + two compact" split is the redesign
  option.
- **Effort.** ~0.5 day + validation. **Impact.** Tightens the centerpiece section.

#### M-V3 · The `/services` sticky anchor nav has low prominence
- **Problem.** The six-item anchor nav ("Product Engineering · Web · Mobile · …") is a thin row of
  muted text with a hairline border. It reads as a caption, not navigation, and is easy to miss.
- **Why it matters.** It is the only wayfinding on a long single page; low prominence undercuts its
  purpose.
- **Why NOT changed.** The "no active-section indicator / no scroll-spy" is a documented deliberate
  decision (zero-JS). Resting-state prominence is not explicitly deliberate, but bumping it is a
  subjective styling call better made with the anchor-scroll behavior seen live in a browser.
- **Suggested fix.** A subtle resting treatment — slightly stronger link color, or a faint pill on
  hover/`:target` — without adding JS. **Effort.** ~1–2h. **Impact.** Better wayfinding on `/services`.

#### M-V4 · The logo is a provisional monogram
*(= KNOWN_ISSUES H-1; brand-asset gap)*

- **Problem.** The favicon and OG mark are a hand-drawn "I" monogram. It renders cleanly, but it is
  explicitly **not** the official brand (§16.9).
- **Why it matters.** Shipping it makes a placeholder the brand by default.
- **Fix.** Owner: OQ-9. **Effort.** Owner-blocked. **Impact.** Real brand identity across tab, OG,
  future PWA icons.

---

### LOW

#### L-V1 · Ecosystem connector lines are plain
- **Problem.** The hero visualization's branch connectors are thin flat lines. Functional and clean,
  but visually the least-refined part of an otherwise standout element.
- **Fix.** Optional: a subtle gradient or slightly heavier stroke on the spine. **Effort.** ~1h.
  **Impact.** Minor polish to the signature element. **Not changed** — it works and is on-brand.

#### L-V2 · AlternatingSections still has far-right whitespace after the H-V3 fix
- **Problem.** The capability checklists are short (3–4 items), so the far-right ~20% remains empty
  even in the new two-column layout.
- **Why it matters.** Marginal — the layout now reads as intentional editorial spacing rather than
  emptiness. Fully filling it needs the per-service `deliverables`/`technologies` content (OQ), which
  is exactly what that column is designed to eventually hold.
- **Fix.** Lands with the service content. **Effort.** Owner-blocked. **Impact.** Marginal.

---

### COSMETIC

#### X-V1 · `/dev/kitchen-sink` heading-order skip (h2 → h4)
- Dev-only, `noindex`. The h4s are *sample content* inside Section-background specimens. Not a real
  outline. Documented in `KNOWN_ISSUES.md` X-1. **Not changed** — it is what the specimen shows.

---

## The 12 requested categories — summary

| # | Category | Verdict |
| --- | --- | --- |
| 1 | **Visual hierarchy** | Strong. Consistent eyebrow → h1/h2 → body rhythm, disciplined spacing scale, clear CTA hierarchy (primary blue / secondary outline / link). The AlternatingSections monotony (H-V3) was the one weak spot — fixed. |
| 2 | **Modern SaaS quality** | Clears the bar. Hero + previews + dark mode + type put it in the Linear/Clerk tier; content emptiness (owner-blocked) is what holds specific pages back. |
| 3 | **Hero** | Homepage hero excellent. Content-page heroes have dead right space (M-V1, deliberate). |
| 4 | **Navigation** | Desktop navbar clean; active link, sticky, theme toggle, CTA all present. Mobile drawer is code-correct (native `<dialog>`), **not eyes-on** (C-2). |
| 5 | **Product cards** | Compact `/products` grid is well-balanced; homepage featured cards have a void + orphan (M-V2). Badges, status, icons, CTAs all consistent. |
| 6 | **Services** | Grouping and copy strong; the six-block layout was the H-V3 issue (fixed). Anchor nav low-prominence (M-V3). Scroll behavior code-correct, **not eyes-on**. |
| 7 | **Typography** | Excellent — line height, measure (`max-w-narrow`), scale, paragraph spacing all consistent. |
| 8 | **Colors** | **AA-verified numerically** in both themes. Accent used with restraint. Status/badge colors correct. Links legible. |
| 9 | **Motion** | Restrained by design (CSS hero stagger, accordion `0fr→1fr`, no spinners). Runtime motion (hover/focus/reduced-motion) **not eyes-on**. |
| 10 | **Accessibility** | Structurally audited in Phase 10 (1 h1/route, 1 main, labelled controls, no dangling ARIA). Focus/keyboard/SR **not eyes-on** (C-2). |
| 11 | **Responsive** | Desktop verified. **≤768px code-derived only** — no fixed widths, responsive grids throughout; not eyes-on (C-2). |
| 12 | **Performance** | 107 kB First Load JS on 9/11 routes; zero raster images (all visuals code-built); 8 client components, all justified leaves. Bundles lean. |

---

## What was changed in this pass

**One finding (H-V3) — the only Critical/High that was implementable without inventing content or
reversing a documented design decision.** `src/components/marketing/alternating-sections.tsx`: the
text-only blocks now render their capability checklist in a right-hand column instead of stacked
under the body, turning three left-hugging pages into full-width two-column layouts. Presentational
only; no new content, no architecture change, no logic refactor. Verified rendered.

Everything else is documented above and in `KNOWN_ISSUES.md` and left for owner input (content) or
design sign-off (deliberate-decision reversals). Per the audit's own discipline: **no browser
verification is claimed anywhere in this review.**
