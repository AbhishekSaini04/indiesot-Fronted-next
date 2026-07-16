# CONTINUE.md

**Phase 7 is complete and committed.** `/about` and `/contact` ship, with the FAQ, FAQPage JSON-LD
and the mock contact form. Working tree clean, all gates pass.

**Phase 8 (Blog) has not been started.**

Delete this file once Phase 8 is committed.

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
| `/` · `/products` · `/products/[slug]` ×3 · `/services` · `/careers` · `/about` | 107 kB |
| `/careers/[slug]` · `/contact` | 110 kB — the two forms, the only client code outside the shell |
| `/dev/kitchen-sink` | 111 kB |

**Client budget: 9 slots, 7 used.**

**Read PROGRESS.md § "Phase 7 — Company"** for the eight deviations and the verification record.

---

## ⚠ Two routes should not launch as they are

Neither is a bug. Both are content gaps with a ledger, and both are **owner decisions**:

1. **`/contact` has no contact details and its form persists nothing.** No document contains an
   email, phone, address or response time (OQ-5). The page is correct and **has no destination** —
   nobody can currently reach anyone through it. **A form is not a contact method.** Answer OQ-5,
   populate `contact.details`, and the info column appears with no code change.
2. **`/products/[slug]` ×3 render 3 of PDG's 11 sections** (OQ-6). PDG's Final Principle is "every
   product page should feel like a polished SaaS website"; three sections probably does not.

---

## Next — Phase 8, Blog

`IMPLEMENTATION_ORDER.md` Phase 8. Read only: `IMPLEMENTATION_PLAN.md` §11.8 (the `/blog` trees,
line ~1586), §12.7 (`blog/` inventory), §14.3.10 (**the blog content ruling — read this first**),
§14.4.2, `PART5` (Blog). Grep for the section; the plan is ~500 KB.

**Two routes:** `/blog` and `/blog/[slug]`, plus related posts.

Already decided, so you do not re-litigate:

- **`BlogRepository` has a third method — `getRelated(slug, limit)`.** `limit` is **required**; no
  implicit default (§12.7). It is already declared in `types/repositories.ts` and implemented in
  `blog.mock.ts`.
- **The post body is `readonly PostBlock[]`, NOT a string** (§11.8). `Prose` wraps the block
  renderer. Do not reach for `dangerouslySetInnerHTML` or a markdown dependency.
- **`ScrollProgress` is a Client Component** on `/blog/[slug]` — it is **already built**
  (`ui/scroll-progress.tsx`, with `hooks/use-scroll-progress.ts`). It costs the 8th of 9 budget
  slots when the route wires it.
- **`PostCard` has `variant: 'default' | 'featured'`** — one component. FIGMA's "featured post +
  grid of remaining" is a variant, not a second card (§12.7).
- **The category filter is plain `<a>` links**, not client state (§11.8).
- **Defer the TOC heading-extraction logic** — ship the typed component and the slot, or omit
  cleanly (§12.7).
- `/blog` renders `EmptyState` when a category is empty. PART11 supplies the copy verbatim:
  **"No blog posts found in this category."**

**What blocks it — and read §14.3.10 before writing a word:**

- **Article 3, "Why We Chose PostgreSQL + Prisma", may have a FALSE PREMISE.** It asserts a real
  technical decision by real people, and **§14.3.10 says the stack is unconfirmed**. The only
  corroboration anywhere is PART13 — a blueprint for a **future backend that does not exist in v1**.
  §14.4.2 lists "Is PostgreSQL + Prisma actually our stack?" as an owner question. **Do not write
  the post, and do not write its meta description, until the owner confirms the stack.** A false
  lead already burned one phase: `PostgreSQL`/`Prisma` in PART13 and INTEGRATION.md describe this
  website's future backend, not any product's stack.
- **Blog author identity (name + role) and publish dates are [OWNER INPUT REQUIRED]** (§14.4.2).
  `BlogPosting` JSON-LD requires `datePublished`, and `author` is typed as a **`@id` ref to
  Organization** precisely to avoid inventing a person (`types/json-ld.ts`). An invented byline is
  a claim about a real human; an invented date is machine-readable.
- **`BlogPostingSchema.image` is REQUIRED** by the type. Check what that resolves to before wiring
  it — `SITE.ogImage` exists, `/opengraph-image` does not ship until Phase 9.
- Articles 1 and 2 are writeable per §14.4.1 — *"Needs owner technical detail as input, but the
  writing is ours"*. That input is OQ-6, the same blocker as the product pages. **400–600 words,
  honest, technical, no AI filler** (PART5).

**The likely honest outcome:** `posts: []`, `/blog` renders the empty state, `/blog/[slug]`
generates zero pages — the same shape as `/careers/[slug]`. **Verify that segment under a temporary
fixture post**, exactly as Phase 6 did; a route that renders zero pages cannot be verified by
building it.

---

## Things that will bite you

- **DO NOT NAME A FORBIDDEN UTILITY, CLASS, DOMAIN OR ADDRESS IN A COMMENT.** Describe it. Three
  incidents now:
  1. Phase 5 — a comment arguing against `scroll-mt-[136px]` **compiled that utility into the
     production stylesheet**. Tailwind v4 scans raw source text, comments included.
  2. Phase 6/7 — comments warning about the off-scale height kept the off-scale sweep permanently
     dirty, because it greps source and cannot tell code from prose. A check that can never go green
     is a check nobody reads.
  3. Phase 7 — a plausible email in a comment hardcoded a domain (F8) and false-positived the
     invented-contact-info sweep, the one audit protecting `/contact`.
- **The sweeps are CLEAN as of Phase 7 — keep them that way.** A green run is now trustworthy for
  the first time; the moment one comment re-dirties it, every future run needs eyeballing again.
  ```bash
  ALLOWED=" 0 1 2 3 4 5 6 8 10 12 16 20 24 28 32 "
  grep -rhoE '\b(p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|gap|w|h|size|min-w|min-h|max-w|max-h|top|right|bottom|left|inset|scroll-mt)-[0-9]+\b' src/components src/app \
    | sort -u | while read -r u; do n="${u##*-}"; case "$ALLOWED" in *" $n "*) ;; *) echo "OFF-SCALE: $u";; esac; done
  grep -rn 'scroll-mt-\[\|w-\[\|h-\[\|p-\[\|gap-\[' src/components src/app     # the blind spot: bracketed values
  grep -rnoE '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}' src/ | grep -v example.com   # invented contact info
  grep -rnoE 'https?://[a-zA-Z0-9.-]+' src/ | grep -v 'schema.org\|localhost\|w3.org'      # F8 hardcoded domains
  ```
- **The closed spacing scale fails SILENTLY.** `0 1 2 3 4 5 6 8 10 12 16 20 24 28 32`; 44px is
  `--touch-target-min`, named as `h-(--touch-target-min)`. An off-scale value emits **no CSS at
  all** — Phase 4 shipped zero-height skeletons on that for three phases. **An arbitrary
  (bracketed) value compiles regardless of the scale**, which is why it is the worse mistake: it
  fails silently rather than loudly.
- **CONTENT CAN SHIP BEFORE ITS SURFACE, AND NO GATE CAN SEE COPY.** `contact.mock.ts` promised "a
  reply within two business days" from Phase 0 — an invented SLA that sat invisible for six phases
  because no form rendered it. When you build a surface, **read the strings it will display**, not
  just the code that displays them.
- **Grep the COMPILED CSS with fixed strings, not patterns.** Tailwind escapes `md:` as a literal
  backslash (`.md\:h-12{…}`). Use `grep -F '.md\:h-12{'` — seven false negatives in one run once.
- **Count elements, not strings.** Next serialises the tree into the RSC flight payload, so **any
  raw string appears twice in the HTML**.
- **The gates are green on wrong output. Seven phases running.** Zero-height skeletons; literal
  U+2028s; `aria-haspopup` silently dropped; two `<main>` landmarks on `/`; a comment that emitted
  CSS; an invented SLA. **After building anything, parse the emitted HTML and the compiled CSS.**
- **A route that renders zero pages cannot be verified by building it.** `/careers/[slug]` was
  exercised under a **temporary fixture role** — built, parsed, removed before commit. `/blog/[slug]`
  will need the same. Back the real content up first; `grep -rni fixture src/` before committing.
- **FAQPage JSON-LD is only valid while every answer is in the DOM.** `FaqAccordion` uses native
  `<details>`, which keeps collapsed answers in the document. **A JS accordion that unmounted them
  would silently invalidate the schema on four routes and the page would look identical.** Same
  class of trap as `BlogPosting` — the schema and the markup must agree.
- **A Server Action is a public HTTP endpoint.** Client-side validation is a courtesy that saves a
  round trip, never a control — `lib/actions/` re-runs `lib/validation.ts`. Every export from a
  `'use server'` module becomes an endpoint.
- **`server-only` is a MODULE-level guard.** `career.mock.ts` imports content → all of it is
  guarded → `ApplyForm` needs a Server Action. `contact.mock.ts` imports none → `ContactForm` calls
  it directly. **The difference is the content import, not the domain.** `blog.mock.ts` imports
  content, so a client component may not touch it.
- **`/services`' sticky stack is coupled arithmetic.** Navbar `h-20` (80px) + AnchorNav `md:h-12`
  (48px, border-box) = 128px = `md:scroll-mt-32`, the **last step on the scale**.
- **TypeScript does not type-check hyphenated JSX attributes.** `<X aria-expanded={y} />` against a
  props interface that never declared it compiles, lints, builds — and silently drops it.
- **`cn()` rejects `ReactNode &&` chains** — use `Boolean(...)`.
- **Never stack a weight/tracking utility on a `text-*` step** — source order decides (no
  tailwind-merge, ADR-003).
- **A Server Component cannot pass a function to a DOM handler.** `Button`, `Input`, `Textarea`,
  `Select`, `FormField`, `ErrorState` are Server-**safe**, not Server.
- **`<h1>` is banned inside `components/` (A-3) — except `Hero`.** `EmptyState` takes `level`.
- **Never `hover:shadow-md` on a card** (ADR-008). **Never set focus styles on a component** —
  globals.css §5 owns `:focus-visible`. **`overflow-x: auto` clips that ring.**
- **`Badge`'s union is closed** to product status / blog category / technology tags. `/blog` is the
  `category` variant's first real use.
- **U+2028/U+2029 must stay escape sequences** in `utils/serialize-json-ld.ts`. Byte-scan **after**
  formatting.
- **Every new `ui/` primitive goes in the kitchen sink.** `marketing/`, `careers/`, `blog/` and
  `forms/` compositions are exercised by the real routes instead.
- `npm run build` needs `NEXT_PUBLIC_SITE_URL`.

---

## Browser verification — owed across every phase, none done

Nothing has been looked at. **A-16 is why this is not optional: Lighthouse scores ≥95 with a
completely broken focus trap.**

**Phase 7:** the accordion's `0fr → 1fr` transition (the documented PART7 deviation) — confirm
`min-h-0` is doing its job, or the row never closes; **`<details name>` exclusive grouping in
Safari/Firefox**, the newest feature on the site — confirm it degrades to independent toggles
rather than breaking; the contact form end to end under NVDA/VoiceOver; the native `<select>`'s OS
picker on iOS/Android (the entire argument for native-over-custom); `/about` at 320px.
**Phase 6:** the apply form end to end — submit empty → four errors announce **at once**. **With JS
disabled it does not work, by design** — confirm it fails visibly. `/careers` at 320px.
**Phase 5:** the sticky stack at 768–1024px; **the `md` boundary at exactly 768px**, where a
wrapping label grows the nav past 48px and breaks every offset; `prefers-reduced-motion` on an
anchor click (A-14's vestibular trigger fires there).
**Phase 4:** do the product pages read as finished or unfinished? Rich Results Test (blocked OQ-4).
**Phase 3:** the ecosystem connectors at 320px — **now on two routes**; the hero entrance (`both`
fill mode holds `opacity: 0` until it runs); the timeline at 7 steps; the dark band.
**Phase 2:** header fade vs its solid-always fallback (ADR-019); the `<dialog>` exit transition;
focus entering the drawer and returning to the trigger; the skip link; body scroll lock.
**Phase 1:** the 44×44 overlay at 320px; the focus-ring 3:1 sweep.
**All phases:** 320 / 375 / 768 / 1024 / 1280 / 1536; zero console errors and hydration warnings.

---

## Known-incomplete, by design

- **`/contact` has no contact details** (OQ-5) and its form persists nothing. See the warning above.
- **`/about` omits Story and Open Source** — §14.4.2, owner. §14.4.1's line is *"Approach, not
  history"*: a story is history. "Nothing yet" for Open Source **removes** the section.
- **Product pages render 3 of PDG's 11 sections.** Ledger in `content/products.ts`. **OQ-6 —
  access, not authorship.** When content arrives, **populate all three together** (§15.3).
- **`/services` renders 2 of PART5's 5 per-category fields.** `serviceGroups` is `[]`. **Populate
  all six together.** Industries absent (§14.3.6 — a claim about the client base).
- **`/careers` omits Hiring process and Benefits** — §14.4.2. `types/career.ts` declares no field
  for either, deliberately.
- **`/careers/[slug]` generates ZERO pages** (`openRoles: []`, OQ-7). The segment builds; every
  `/careers/*` request 404s through its own `not-found.tsx`.
- **No JobPosting JSON-LD** — `types/json-ld.ts` blocks it in full: `hiringOrganization` needs the
  legal name and `jobLocation` an address (OQ-5), and **the apply form is a mock**.
- **No Tabs and no Modal components** — §21: *"no route needs either in v1. Reserve the tokens;
  don't build the components."*
- **No legal routes.** OQ-8 unanswered; PART9's escape hatch omits them cleanly and `LIVE_TARGETS`
  already withholds the links. **Do not ship an AI-drafted privacy policy.**
- **`content/company.ts` exports no `company` record** — `Company.contact.email` is required and
  unconstructible without OQ-5. Nothing needs it yet.
- **Case Studies is missing from the homepage.** §14.3.8: an outcome *"is not writeable under any
  circumstance"*. **[OWNER] ×2.**
- **`Organization` omits `logo`, `sameAs`, `contactPoint`** (OQ-9, OQ-5).
- **`operatingSystem` omitted for Dairy360 and Nexora** — inference, not fact (§18.5).
- **The footer renders `© 2026 IndieSoft`.** Set `SITE.foundedYear` to widen it.
- **The logo is a text wordmark** (OQ-9). **No `global-error.tsx`.** **`use-reveal` is not built.**
- **The navbar links to `/blog`** — 404s loudly into `not-found.tsx` until Phase 8 lands.

---

## Owner questions

> These numbers are PROGRESS.md's, not `IMPLEMENTATION_PLAN.md` §5a's — the two sets collide.

**Settled:** `--accent-ink: #020617` (ADR-018). OQ-2 footer columns (four, ADR-016). The footer
copyright.

**Open, by how much they block:**

- **OQ-5 — legal entity, founded year, registered address, contact email, response time.**
  **The most urgent: `/contact` has no destination without it.** Also blocks
  `Organization.contactPoint` and any future JobPosting.
- **OQ-6 — access to the three product repositories.** Unblocks 8 of 11 sections on three routes,
  **and blog articles 1 and 2** (§14.4.1: the technical detail is owner input, the writing is ours).
- **"Is PostgreSQL + Prisma actually our stack?"** Blocks blog article 3 entirely — **its premise
  may be false** (§14.3.10). Phase 8's first question.
- **Blog author identity (name + role) and publish dates.** Blocks `BlogPosting` JSON-LD.
- **Company story / founding narrative; open-source repos (or "none yet").** Two `/about` sections.
- **Two case-study outcomes.** Unblocks the homepage's Case Studies section.
- **OQ-7 — are there real open roles?** `/careers` ships either way.
- **Hiring process steps · employee benefits · internship programme terms.** Three `/careers`
  sections.
- **OQ-8 — privacy policy and terms text; jurisdiction.**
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
