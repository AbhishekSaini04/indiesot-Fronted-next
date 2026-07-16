# CONTINUE.md

**Phase 6 is complete and committed.** `/careers` and `/careers/[slug]` ship, with the mock apply
form. Working tree clean, all gates pass.

**Phase 7 (Company — `/about`, `/contact`) has not been started.**

Delete this file once Phase 7 is committed.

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
| `/` · `/products` · `/products/[slug]` ×3 · `/services` · `/careers` | 107 kB |
| `/careers/[slug]` | 109 kB — `ApplyForm`, the only client component outside the shell |
| `/dev/kitchen-sink` | 111 kB |

**Client budget: 9 slots, 6 used.** Phase 6 spent the first one since Phase 2.

**Read PROGRESS.md § "Phase 6 — Careers"** for the eight deviations and the verification record.

---

## Next — Phase 7, Company

`IMPLEMENTATION_ORDER.md` Phase 7. Read only: `IMPLEMENTATION_PLAN.md` §11.7 (the `/about` and
`/contact` trees, line ~1558), §14.4.2 (the owner ledger — **read this before writing any copy**),
`PART5` (About, Contact, FAQ), `PART3`. Grep for the section; the plan is ~500 KB.

**Two routes:** `/about` and `/contact`, plus the FAQ (embedded on `/contact`, per PART5).

Already decided, so you do not re-litigate:

- **`FaqAccordion` is a SERVER component using native `<details>`/`<summary>`** (§12.4, settled).
  Two riders: **FAQPage JSON-LD requires the answers in the DOM**, and `<details>` keeps them there
  when collapsed — a JS accordion that unmounts them silently invalidates the schema. And animate
  with `grid-template-rows: 0fr → 1fr`, a **documented** deviation from PART7's "avoid animating
  height" (a shift within 500ms of an interaction is excluded from CLS by definition).
- **`ContactForm` is a Client Component and calls `contact.mock.ts` DIRECTLY** — no Server Action.
  That file imports no content, so it carries no `server-only` guard. **This is the deliberate
  exception**; `career.mock.ts` needed `lib/actions/careers.ts` only because it imports content.
  Do not add a content import to `contact.mock.ts`.
- **`lib/validation.ts` already exists** (Phase 6). Add `validateContact` beside
  `validateApplication`; `errorFor` is already there. One rule, two call sites, no drift.
- **`/about` §Open Source stays in** even though FIGMA omits it — PART5 asks for it, and absence
  elsewhere is not deletion (CRITIQUE §0.2). *"Nothing yet"* is a legitimate owner answer that
  **removes the section**, and §14.4.2 lists it as exactly that question.

**What blocks it — and `/contact` is the worst-blocked route on the site:**

- **`/contact` is the only route where a contact address is unavoidable, and NO DOCUMENT CONTAINS
  ONE.** §11.7 says so outright. Email, phone, address, response time — all OQ-5. A contact page
  with an invented address is worse than no contact page.
- **`/about` §Story is "Company story / founding narrative" — §14.4.2, owner.** Mission, Vision,
  How We Build, Engineering Principles and Future Direction are write-fresh (§14.4.1: "Approach,
  not history"). **Story is history.** That is the line.
- The `/contact` hero copy IS sourced — §14.3.11, CONTENT_DATABASE verbatim: *"Let's build
  something meaningful."* / *"Tell us about your goals and we'll review your requirements."*
  The form is fully specified too: subjects `Sales / Support / Careers / General`; fields
  `Name / Email / Company (optional) / Subject / Message`; "Client-side validation."
- **FAQ answers are write-fresh** (§14.4.1, ~15 of them) across five categories — Company,
  Products, Services, Careers, Support. But an answer that states a price, an SLA, a team size or
  a turnaround **is an owner fact wearing a question mark.** That is the trap on this route.

**The pattern Phases 4–6 all followed:** build the route, render only the sections whose content
exists, leave the rest a `TODO(owner)` ledger in `src/content/`. `/contact` may be the first route
where the honest answer is *"do not launch this until OQ-5 is answered"* — a form is not a contact
method.

---

## Things that will bite you

- **Tailwind v4 scans raw source text, COMMENTS INCLUDED.** A comment in `alternating-sections.tsx`
  arguing against *"reaching for `scroll-mt-[136px]`"* **compiled `.scroll-mt-[136px]` into the
  production stylesheet** (Phase 5). Prose creates utilities. Never name an arbitrary utility in a
  comment to illustrate why not to use one — describe it instead.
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
  present. Seven false negatives in one run. Use `grep -F '.md\:h-12{'`.
- **Count elements, not strings.** Next serialises the tree into the RSC flight payload, so **any
  raw string appears twice in the HTML**. `grep -c 'No open positions'` returns 2 for one element.
- **The gates are green on wrong output. Six phases running.** `w-64` compiled to nothing; literal
  U+2028s; `aria-haspopup` silently dropped; two `<main>` landmarks on `/`; a comment that emitted
  CSS. **After building anything, parse the emitted HTML and the compiled CSS.**
- **A route that renders zero pages cannot be verified by building it.** `/careers/[slug]` was
  exercised under a **temporary fixture role** added to `content/careers.ts`, built, parsed, then
  removed (Phase 6). If you touch that segment, do the same — the shipped build proves nothing
  about it. Back the real content up first; `grep -rni fixture src/` before committing.
- **A Server Action is a public HTTP endpoint.** Next gives it an ID and anything can POST to it.
  Client-side validation is a courtesy that saves a round trip, never a control — `lib/actions/`
  re-runs `lib/validation.ts` for that reason. Every export from a `'use server'` module becomes an
  endpoint, so do not export helpers from one.
- **`server-only` is a MODULE-level guard.** `career.mock.ts` imports content, so *all* of it —
  including `apply()` — is server-only, which is why the client form goes through a Server Action.
  `contact.mock.ts` imports nothing and is the deliberate exception. **The difference is the
  content import, not the domain.**
- **`/services`' sticky stack is coupled arithmetic.** `Navbar` `h-20` (80px) + `AnchorNav`
  `md:h-12` (48px, border-box) = 128px = `md:scroll-mt-32`, the **last step on the scale**. Change
  either height and every anchor lands under the nav, with no gate to catch it.
- **TypeScript does not type-check hyphenated JSX attributes.** `<X aria-expanded={y} />` against a
  props interface that never declared it compiles, lints, builds — and silently drops it.
- **`cn()` rejects `ReactNode &&` chains** — `item.media && 'class'` can yield `0n`. Use
  `Boolean(...)`.
- **Never stack a weight/tracking utility on a `text-*` step** — it already sets family, size,
  weight and letter-spacing; a second `font-weight` is decided by CSS source order (no
  tailwind-merge, ADR-003). **The same rule kills `cn`-appending a conflicting `[--var:…]`.**
- **A Server Component cannot pass a function to a DOM handler.** `Button`, `IconButton`, `Input`,
  `Textarea`, `Select`, `FormField`, `ErrorState` are Server-**safe**, not Server. A form becomes
  client at the one component that owns the state — keep that boundary at a leaf.
- **`<h1>` is banned inside `components/` (A-3) — except `Hero`**, which renders once per route.
  `EmptyState` takes `level`, defaulting to 2; `not-found.tsx` passes 1.
- **Never `hover:shadow-md` on a card** (ADR-008). **Never set focus styles on a component** —
  globals.css §5 owns `:focus-visible`. **A horizontal scroll container clips that ring** —
  `overflow-x: auto` computes `overflow-y` to `auto`.
- **`Badge`'s union is closed** to product status / blog category / technology tags. A fourth use
  "is a spec violation, not a design choice" — Phase 6 wanted one for employment type and used text.
- **No raw hex (F9), no hardcoded domain (F8).** `https://schema.org` is the one exemption.
- **U+2028/U+2029 must stay escape sequences** in `utils/serialize-json-ld.ts`. Byte-scan **after**
  formatting.
- **Every new `ui/` primitive goes in the kitchen sink** (22 sections). `marketing/`, `careers/` and
  `forms/` compositions are exercised by the real routes instead.
- `npm run build` needs `NEXT_PUBLIC_SITE_URL`.

---

## A live defect, found in Phase 5, still NOT fixed

**Phase 4's loading skeletons render at zero height.** `h-64` and `w-40` are off the closed scale,
so they emit **no CSS at all** — verified against the stylesheet.

| File | Utility | Effect |
| --- | --- | --- |
| `app/products/loading.tsx:29` | `h-64` | three skeleton cards, **zero height** |
| `app/products/[slug]/loading.tsx:14,16` | `w-40`, `h-64` | no width; preview block **zero height** |

Left alone across two phases under *"do not modify previous phases"*. Impact is low today —
§10.3's comment says these rarely paint while the routes are static — but **they are the first
thing to paint the day the repositories move behind an API**, which is the exact scenario they were
written for. Phase 6's two `careers` skeletons use `h-32` and are correct; copy from those, not
from the `products` pair. Two lines. Someone should own it.

---

## Browser verification — owed across every phase, none done

Nothing has been looked at. **A-16 is why this is not optional: Lighthouse scores ≥95 with a
completely broken focus trap.**

**Phase 6:** the apply form end to end — submit empty → four errors announce **at once** under
NVDA/VoiceOver (`role="alert"` vs `role="status"` is the entire design); submit valid → the form is
replaced by the success banner. **With JS disabled it does not work, by design** — confirm it fails
visibly rather than appearing to submit. `/careers` at 320px. Does a page of empty states read as
honest or as broken?
**Phase 5:** the sticky stack at 768–1024px — click all six anchors and confirm the heading clears
the nav; **the `md` boundary at exactly 768px**, where a wrapping label grows the nav past 48px and
breaks every offset; the wrap-to-static nav at 320px; `prefers-reduced-motion` on an anchor click
(A-14's vestibular trigger fires on this route).
**Phase 4:** do the product pages read as finished or unfinished? Print360's `device`-frame preview
at `size="large"`. Rich Results Test (blocked on OQ-4).
**Phase 3:** do the ecosystem connectors land on the node edges — **especially at 320px**? Does the
hero entrance run at all (`both` fill mode holds `opacity: 0` until it does)? The alternating flip;
the sticky editorial rail; the timeline at 7 steps; the dark band.
**Phase 2:** header fade vs its solid-always fallback (ADR-019); the `<dialog>` exit transition in
Safari/Firefox; focus entering the drawer and returning to the trigger; Escape not swallowed by the
backdrop; the skip link end-to-end; body scroll lock.
**Phase 1:** the 44×44 overlay at 320px; the focus-ring 3:1 sweep on `--bg`/`--surface`/`--accent`.
**All phases:** navigation at 320 / 375 / 768 / 1024 / 1280 / 1536; zero console errors and
hydration warnings.

---

## Known-incomplete, by design

- **Product pages render 3 of PDG's 11 sections.** Ledger in `content/products.ts`. **The unblock
  is OQ-6 — access, not authorship.** When content arrives, **populate all three together** (§15.3).
- **`/services` renders 2 of PART5's 5 per-category fields.** `deliverables`, `technologies` and
  the per-category `cta` are `TODO(owner)`; `serviceGroups` is `[]`. **Populate all six together.**
- **Industries is absent** (§14.3.6: "No document names a single industry" — a claim about the
  client base). Not wired even conditionally: `FeatureGrid` needs an `icon` per entry and
  `Industry` has none, so the mapping is not exact.
- **`/careers` omits Hiring process and Benefits** — §14.4.2, owner facts by name. `types/career.ts`
  declares no field for either, deliberately: an optional field invites invention.
- **`/careers/[slug]` generates ZERO pages** (`openRoles: []`, OQ-7). The segment builds; every
  `/careers/*` request 404s through its own `not-found.tsx`. Do not invent openings.
- **No JobPosting JSON-LD**, and not because roles are missing — `types/json-ld.ts` blocks it in
  full: `hiringOrganization` needs the legal name and `jobLocation` an address (OQ-5), and **the
  apply form is a mock**. Wire it when applications reach a human AND OQ-5 is answered.
- **Case Studies is missing from the homepage.** PART5 mandates exactly two, each with an
  **Outcome**; §14.3.8: an outcome *"is not writeable under any circumstance"*. **[OWNER] ×2.**
- **`Organization` omits `logo`, `sameAs`, `contactPoint`** (OQ-9, OQ-5). `sameAs` is never emitted
  empty — that claims no presence anywhere.
- **`operatingSystem` omitted for Dairy360 and Nexora** — "Web" is inference, not fact (§18.5).
- **The footer renders `© 2026 IndieSoft`.** Set `SITE.foundedYear` to widen it to a range.
- **The logo is a text wordmark** (OQ-9). **No `global-error.tsx`.** **`use-reveal` is not built.**
- **The navbar links to `/blog`, `/about`, `/contact`** — scheduled routes that 404 loudly into
  `not-found.tsx` until their phase lands. Phase 12 validates links.

---

## Owner questions

> These numbers are PROGRESS.md's, not `IMPLEMENTATION_PLAN.md` §5a's — the two sets collide.

**Settled:** `--accent-ink: #020617` (ADR-018). OQ-2 footer columns (four, ADR-016). The footer
copyright.

**Open, by how much they block:**

- **OQ-6 — access to the three product repositories.** Unblocks 8 of 11 sections on three routes.
  The largest item on this list.
- **OQ-5 — legal entity, founded year, registered address, contact email.** **Now the most urgent:
  it blocks `/contact` outright** (Phase 7 — no document contains an address), plus
  `Organization.contactPoint` and any future JobPosting.
- **Two case-study outcomes.** Unblocks the homepage's Case Studies section.
- **OQ-7 — are there real open roles?** `/careers` ships either way; `[]` renders the empty state
  and `[slug]` renders nothing at all.
- **Hiring process steps · employee benefits · internship programme terms.** Three absent
  `/careers` sections. Each is a section, not a paragraph.
- **OQ-8 — privacy policy and terms text; jurisdiction.** Phase 7. **Do not ship an AI-drafted
  privacy policy.**
- **Company story / founding narrative; open-source repos (or "none yet").** Two `/about` sections.
- **Service `deliverables` + `technologies` + a per-category CTA destination, and Industries.**
- **OQ-4 — the production domain.** Blocks the Rich Results Test and all of Phase 9. Ten seconds.
- **OQ-9 — logo assets and social handles.**
- **Confirm `operatingSystem` for Dairy360 and Nexora** — one word each.

---

## Do not skip ahead

`IMPLEMENTATION_ORDER.md`: *"Never skip ahead. Each phase must pass all quality gates before
moving to the next."* And its guiding principle, which is what every empty array above is:
*"If a feature cannot be completed to production quality, defer it, document it, and continue
with a clean codebase."*
