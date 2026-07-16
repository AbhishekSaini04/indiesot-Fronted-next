# RELEASE_SIGNOFF.md

**IndieSoft website — production launch sign-off.**
Reviewer: Staff Engineer + Design Director (final release gate). Date: 2026-07-16.
Commit reviewed: `da684e1`. Working tree clean. Domain: `https://indiesoft.cloud`.

Sources of record: `PROGRESS.md`, `KNOWN_ISSUES.md`, `RELEASE_CHECKLIST.md`, `VISUAL_REVIEW.md`.
Gates verified green at this commit: `npm run build`, `npm run lint`, `npx tsc --noEmit`, `prettier`.

---

## 1. Executive summary

**This is one of the best-engineered marketing sites I have reviewed, sitting on top of a real
content gap. The build quality is production-grade; the site is not yet launch-ready — and the
distance between those two facts is owner input and one live QA pass, not engineering work.**

The foundation is exceptional. Ten routes plus a design-system reference page, every one statically
generated at ~107 kB First Load JS, on a strict repository-pattern architecture where the data seam
for a future backend already exists and is enforced by lint rules. Server Components are the default;
the entire site spends **8 of a 9-slot client-JS budget**, and most of that is one theme provider,
two forms, and a scroll bar. Design is a single coherent token system, verified AA-contrast in both
themes, with a genuine signature element — code-built product dashboard previews that read as real
screenshots without being one. The copy that exists is honest, specific, and free of the marketing
filler the brief forbade.

What holds it back is equally clear and almost entirely **not the engineer's to fix**:

1. **`/contact` looks like a working form and silently goes nowhere** — the one surface that
   actively misleads a visitor. It is a mock with no destination and no fallback address, because no
   contact details exist in any source (OQ-5).
2. **Nobody has ever opened this site in a browser.** Every phase was verified by parsing HTML/CSS
   and, latterly, desktop screenshots. Keyboard, screen-reader, focus-trap, reduced-motion, mobile,
   and Lighthouse remain **unverified in a live browser** — and A-16 (the project's own risk
   register) exists precisely because a site can score ≥95 on Lighthouse with a broken focus trap.
3. **Several routes are content-thin by design and owner-blocked**: product detail pages render 3 of
   11 sections, `/blog` is empty and linked from the primary nav, `/services` shows 2 of 5
   per-group fields. The engineering to display that content is built and waiting; the content is
   not authorable without repository access (OQ-6) and owner facts.
4. **Trust signals are weak for a B2B software vendor**: no verifiable contact path, no company
   registration or address, no case studies with outcomes, a provisional (hand-drawn) logo, and an
   empty blog. The site's own engineering quality is its strongest trust signal, which is fitting —
   but not sufficient on its own.

The correct reading is **"blocked, not broken."** Nothing needs to be re-architected, redesigned, or
rewritten. A defined set of owner inputs plus one accessibility/browser QA pass moves this from a
polished shell to a launch-ready product.

---

## 2. Launch readiness score

# **74 / 100 — Conditional. Not cleared for immediate launch.**

The score is deliberately split, because the two lenses disagree and the disagreement is the story:

> **Engineering & craft readiness: ~94/100.** Production-grade.
> **Content & go-live readiness: ~58/100.** Owner-blocked and unverified-live.
> **Weighted launch readiness: 74/100.**

### Dimension scorecard

| Dimension | Score | One-line rationale |
| --- | ---: | --- |
| **Architecture** | 96 | Repository seam, server-first, one composition root, layering enforced by ESLint (F1–F9). Best-in-class. |
| **Maintainability** | 94 | ADRs, provenance headers, closed spacing scale, kitchen-sink regression page. Deduction: `og-tokens` hand-synced with no enforcement; documentation surface is large. |
| **Design consistency** | 93 | One token system, both themes correct, verified in the kitchen sink. Minor: residual right-whitespace in AlternatingSections; plain ecosystem connectors. |
| **SEO** | 92 | Canonicals, five JSON-LD types, a sitemap honest in both directions, robots, OG image — all on the real domain. Deduction: meta descriptions unread by a human; Rich Results Test not run. |
| **Performance** | 88 | 107 kB First Load JS, zero raster images, static generation, text-LCP. Deduction: **no Lighthouse / CWV run in a real browser.** Strong by construction, unmeasured in field. |
| **UX** | 82 | Strong flows, honest empty states, excellent forms. Held down by content thinness and the contact dead-end. |
| **Accessibility** | 80 | Structurally excellent — one h1/route, one main, labelled controls, native `<dialog>` focus trap, AA contrast. **Never verified with a real screen reader or keyboard.** Cannot score higher for launch. |
| **Product positioning** | 85 | Clear "product-first engineering company," honest differentiation. Undercut by the thin product pages that should be its proof. |
| **Content quality** | 68 | What exists is genuinely excellent; large swaths are owner-blocked empty. Honesty is admirable; the site is under-populated. |
| **Trust signals** | 60 | The weakest axis. No real contact path, no legal/company facts, no outcomes, provisional logo, empty blog. Engineering credibility only partly compensates. |

**Why not higher:** two Critical blockers and a genuinely under-populated content layer prevent an
honest production launch today. **Why not lower:** there is no engineering defect, no architectural
risk, no security or correctness concern; every gap is documented with a ledger and a clear unblock.

---

## 3. Blocking issues

**These must clear before launch. None is an engineering defect; all are owner input or one QA pass.**

### B1 · `/contact` cannot put anyone in touch with anyone (CRITICAL)
The form is a mock that persists nothing, and the page carries no email, phone, or address (OQ-5).
A visitor submits, reads "we have your message," and nothing happened. The polish makes it worse — a
complete-looking form is a promise. **Unblock:** owner supplies contact details + a real submission
destination, *or* the form is replaced with a real address/mailto. **Do not launch `/contact` as-is.**

### B2 · No live browser / accessibility / device QA has ever been performed (CRITICAL)
Ten phases verified by parsing markup and desktop screenshots. Keyboard traversal, NVDA/VoiceOver,
the mobile-drawer focus trap, reduced-motion, the `<details>` accordion, mobile viewports (320–768),
and Lighthouse are **all unverified live.** The code is correct on inspection; that is not the same
as observed. **Unblock:** one structured QA pass against `RELEASE_CHECKLIST.md` §4–§6 across the
browser and device matrix, plus a Lighthouse run (target ≥95 all categories, CWV budgets).

### B3 · Primary-nav routes render as unfinished (HIGH — owner-blocked content)
`/blog` is in the top nav and shows "No posts yet." The three `/products/[slug]` pages render 3 of
PDG's 11 sections and visibly stop. **Unblock:** OQ-6 (product repo/architecture access) to populate
product pages; author the three launch articles (or drop Blog from the nav until it has content —
a one-line product decision). Populate all three product pages together (§15.3).

### B4 · Brand identity is provisional (HIGH — owner-blocked)
The favicon and OG mark are a hand-drawn monogram, explicitly **not** the official logo (§16.9); the
PWA manifest ships with no icons rather than point at 404s; the OG wordmark renders in the wrong
typeface because no licensed Space Grotesk `.ttf` is committed. **Unblock:** OQ-9 (official logo, 5
variants) + a licensed `.ttf`; then generate the PWA/apple icons and per-route OG variants.

### B5 · Legal surface is absent (HIGH — owner-blocked, jurisdiction-dependent)
No `/legal/privacy` or `/legal/terms` (OQ-8), and the `Organization` schema omits legal name and
address. A public site that collects form input generally needs a privacy policy; whether this is a
hard blocker is a legal call, not an engineering one. **Do not ship an AI-drafted policy.**

> **Meta-blocker:** every one of B1, B3–B5 traces to unanswered owner questions — **OQ-5 (contact +
> legal entity), OQ-6 (product access), OQ-8 (legal text), OQ-9 (brand assets)**. The single
> highest-leverage action for launch is answering those four. B2 is the one blocker the team owns
> outright.

---

## 4. Non-blocking improvements

Real, worth doing, not launch-gating. Full detail in `KNOWN_ISSUES.md` / `VISUAL_REVIEW.md`.

- **M-V1 · No-visual heroes leave ~40% dead space** on six content routes. A *deliberate, documented*
  choice in `hero.tsx`; a design-director call to revisit (center, or add a light code-built visual)
  — not a defect.
- **M-V2 · Homepage featured cards** have a void (uneven card heights) and an orphaned third card.
  Inherent to the documented CTA-alignment choice; consider equal-height previews.
- **M-V3 · `/services` anchor nav** reads as a caption, not navigation — low resting prominence.
- **M-1 · `og-tokens.ts` is hand-synced with `globals.css`** with no enforcement; a build-time token
  extractor would close the drift risk.
- **M-3 · `contact.mock` success copy** ("we have your message") is the honest ceiling for a mock;
  it resolves with B1.
- **SEO polish:** get a human to read the 18 meta descriptions (they are public factual claims);
  run the Rich Results Test now that the domain is live; add `Organization.logo`/`sameAs`/
  `contactPoint` once assets and handles exist.
- **Content depth:** two homepage case studies with real outcomes; `/about` Story and Open Source;
  `/services` deliverables/technologies/industries; `/careers` hiring process and benefits. All
  owner-blocked, all with ledgers.
- **L-V1/L-V2 · Cosmetic:** plain ecosystem connectors; residual far-right whitespace in the newly
  two-column AlternatingSections (fills when service content lands).

---

## 5. Top 20 future enhancements

Ranked by value-to-effort for the first two quarters post-launch.

1. **Wire the contact and apply forms to the real backend** (PART13 Express API). The repository seam
   and Server Action already exist — this is a drop-in swap of the mock, not new architecture.
2. **Populate the three product detail pages** to PDG's 11 sections once OQ-6 lands. The single
   biggest lift to positioning and trust; the previews already carry the hero.
3. **Publish the three launch blog articles** and establish a real cadence.
4. **Replace the provisional logo** with official assets; generate PWA icons, apple-icon, and
   per-route OG images; add the licensed display `.ttf` for the OG wordmark.
5. **Two homepage case studies with real outcomes** — the missing proof-of-work.
6. **Ship `/legal/privacy` + `/legal/terms`** with real, jurisdiction-correct policy text.
7. **Lighthouse CI in the pipeline** — gate PRs on ≥95 all categories and Core Web Vitals budgets.
8. **Automated visual-regression testing** (Playwright screenshots of the kitchen sink + every route,
   light and dark) to lock the design system against drift.
9. **Privacy-respecting analytics** (Plausible or self-hosted) — there is currently no telemetry, so
   there is no signal on what visitors do.
10. **Client error monitoring** (e.g. Sentry) for the two client forms and the theme layer.
11. **Blog category filter** — resolve the deferred `/blog/category/[slug]` vs `?category` route
    shape and implement it.
12. **Blog table-of-contents** with heading extraction (the component slot is already reserved).
13. **`JobPosting` JSON-LD + real roles** once the legal entity and address exist.
14. **Add `Organization.logo`/`sameAs`/`contactPoint`** to structured data with the brand assets.
15. **Demo-booking / waitlist flows** for the PDG CTAs ("Request a demo", "Join the waitlist") that
    currently have no v1 destination.
16. **Headless CMS** for the content layer — it is already 1:1 mappable to collections (§14.5),
    making this a low-friction migration for non-engineer authors.
17. **RSS + newsletter** for the blog once it has a cadence.
18. **Set `SITE.foundedYear`** to widen the footer copyright from a single year to a range (one line).
19. **i18n scaffolding** if non-English markets are on the roadmap (`SITE.locale` is `en`, single).
20. **Expand the kitchen sink into an interactive component explorer** (or Storybook) for the team —
    it is already the visual-regression reference; making it interactive lowers onboarding cost.

---

## 6. Technical debt

**Unusually low — this codebase carries deliberate deferrals with ledgers rather than accrued debt.**
Being precise about the distinction:

**Genuine debt (small):**
- **`og-tokens.ts` hand-synced with `globals.css`** — five hexes duplicated with no enforcement (a
  CSS custom property can't be imported into TS). A stale token would ship silently. *Mitigation in
  place: a comment and `KNOWN_ISSUES.md` M-1. Fix: a build-time extractor.*
- **`BlogPost.body` type ambiguity** — `string` in the shipped type, `readonly PostBlock[]` in
  §11.8/§12.7, and `PostBlock` defined nowhere. Deliberately unresolved until the first real article
  forces the representation. Honest, but a decision deferred is a decision owed.
- **`Career.stack` / `Product.stack` vs `TechnologyList`** — flat `string[]` today; `TechnologyList`
  expects categorised groups with a required note. When it's built, the careers/product stacks need
  reconciliation (L-1).
- **A few unused exports** (`contactSubjects`, `footerColumns`, `SITEMAP_PRIORITY.legal`) — trivial,
  documented, intentional-for-now.

**Not debt (deliberate, with a clean unblock):** the mock repositories (the v2 swap is one file per
domain), every empty content array, the absent `JobPosting`, the missing legal routes, the
provisional logo. These are governed deferrals, not shortcuts.

**Operational footgun (documented):** running `npm run build` against a live `next dev` corrupts the
dev server's manifest (shared `.next/`), producing a transient 500. Not code debt, but worth a
`predev`/`prebuild` guard or a CI note. Root cause and fix are recorded in `PROGRESS.md`.

**Test coverage is the one structural gap worth naming plainly:** there is no automated test suite —
verification has been manual/parse-based throughout, by explicit project decision. For a codebase
this disciplined it has held up, but item 7/8 above (Lighthouse CI + visual regression) should be
treated as the first post-launch investment, not a nice-to-have.

---

## 7. Product roadmap suggestions

**Phase 0 — Unblock (pre-launch, ~1–2 weeks, mostly owner):** Answer OQ-5/6/8/9. Wire the contact
form. Populate the three product pages and publish the three articles (or de-nav Blog). Ship legal.
Land the real logo + OG font. **Then** run the full browser/device/Lighthouse QA pass (B2).

**Phase 1 — Launch (v1.0):** Ship with the above clear. Turn on analytics and error monitoring at
go-live so the first week produces signal. Submit the sitemap and run the Rich Results Test.

**Phase 2 — Backend & credibility (v1.1, first month):** Swap mock repositories for the Express API
(the seam is ready). Add case studies with outcomes. Establish blog cadence. `JobPosting` schema +
real roles. Lighthouse CI + visual-regression tests as the standing quality gates.

**Phase 3 — Scale & self-serve (v1.2–v2):** Headless CMS so non-engineers author content. Demo/
waitlist conversion flows. Blog categories, TOC, RSS. Consider i18n if markets expand. Evaluate the
PWA beyond "installable" (the `next-pwa` path is documented) only if usage justifies it.

**Guiding principle for the roadmap:** the site's differentiator is that *it is itself the proof of
the engineering it sells.* Every roadmap item should either deepen that proof (product pages, case
studies, blog) or preserve it (CI gates, visual regression). Resist feature-adding that dilutes it.

---

## 8. Final launch recommendation

# **CONDITIONAL GO — approved to launch when the blocking checklist clears. NO-GO for immediate release.**

**As Staff Engineer, I sign off the engineering.** Architecture, maintainability, performance-by-
construction, SEO plumbing, and code quality are production-grade and carry no defect, security, or
correctness risk I would hold a release for. This is a codebase I would be glad to inherit.

**As Design Director, I sign off the design system and visual craft**, with the noted non-blocking
polish items, and I confirm the site clears the premium-SaaS bar it was measured against.

**Neither of us can sign off launch today**, for two reasons that are not about the code:

- **It would mislead a visitor.** A contact form that goes nowhere, on a page with no other way to
  reach the company, is a trust failure a launch review must stop (B1).
- **It has never been observed running.** Signing off accessibility and mobile from source inspection
  alone would violate the project's own A-16 principle. One QA pass converts "correct on paper" to
  "verified" (B2).

**The path to GO is short and defined:** answer four owner questions (OQ-5/6/8/9), wire the contact
form, run one browser/device/accessibility/Lighthouse pass, and populate or de-nav the thin routes.
None of it is engineering rework. When `RELEASE_CHECKLIST.md` shows those cleared and no open
Critical remains, **this launches with confidence.**

Until then: **staging-ready, not production-ready.**

---

| Sign-off | Verdict | Condition |
| --- | --- | --- |
| **Engineering (Staff Engineer)** | ✅ Approved | No conditions on the code. |
| **Design (Design Director)** | ✅ Approved | Non-blocking polish tracked. |
| **Content & Trust** | ⛔ Blocked | OQ-5/6/8/9; case studies; real contact path. |
| **Live QA (A11y / Mobile / Lighthouse)** | ⛔ Not performed | One structured pass required (B2). |
| **OVERALL LAUNCH** | **CONDITIONAL GO** | Ship when B1–B2 clear and no open Critical remains. |

_Reviewer: ______________________  Date: ____________  Go-live approved on: _____________
