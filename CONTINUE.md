# CONTINUE.md

**Phase 8 is complete and committed.** `/blog` and `/blog/[slug]` ship. Working tree clean, all
gates pass.

**Phase 9 (SEO & PWA) has not been started.**

Delete this file once Phase 9 is committed.

---

## State

**Every route in PART1's map now exists except `/legal/*`.** Phases 9–12 are audits and
site-wide artifacts, not new pages.

| Gate | Result |
| --- | --- |
| `npm run build` | ✅ exit 0 |
| `npm run lint` | ✅ exit 0 |
| `npx tsc --noEmit` | ✅ exit 0 |
| `npx prettier --check .` | ✅ clean |

| Route | First Load JS |
| --- | --- |
| `/` · `/products` · `/products/[slug]` ×3 · `/services` · `/careers` · `/about` · `/blog` · `/blog/[slug]` | 107 kB |
| `/careers/[slug]` · `/contact` | 110 kB — the two forms |
| `/dev/kitchen-sink` | 111 kB |

**Client budget: 9 slots, 8 used.** One left: `ThemeProvider`, `NavLinks`, `ThemeToggle`,
`MobileDrawer`, `theme script`, `ApplyForm`, `ContactForm`, `ScrollProgress`.

**Read PROGRESS.md § "Phase 8 — Blog"** for the seven deviations and the verification record.

---

## ⚠ Three routes should not launch as they are

None is a bug. All three are content gaps with a ledger, and all three are **owner decisions**:

1. **`/contact` has no contact details and its form persists nothing** (OQ-5). The page is correct
   and **has no destination** — nobody can reach anyone through it. **A form is not a contact
   method.**
2. **`/blog` has no articles** (OQ-6 + the author/date gap + article 3's premise). It renders "No
   posts yet". The navbar links to it.
3. **`/products/[slug]` ×3 render 3 of PDG's 11 sections** (OQ-6). PDG's Final Principle is "every
   product page should feel like a polished SaaS website"; three sections probably does not.

**`/careers/[slug]` and `/blog/[slug]` generate zero pages.** That is correct, not broken.

---

## Next — Phase 9, SEO & PWA

`IMPLEMENTATION_ORDER.md` Phase 9: Metadata · JSON-LD · Sitemap · Robots · Manifest · Open Graph ·
Canonicals. **"No service worker"** — that is explicit; do not add one.

Read only: `IMPLEMENTATION_PLAN.md` §10.4 (sitemap), §16 (metadata), the route table at ~line 1282
(it carries **the sitemap priority and robots directive for every route**), `PART6`. Grep; the plan
is ~500 KB.

**✅ OQ-4 IS ANSWERED — the production origin is `https://indiesoft.cloud`** (owner, 2026-07-16).
Phase 9 is unblocked. It is recorded in `.env.example`; the real value belongs in the **deploy
platform's environment**, and `.env.local` deliberately stays on `http://localhost:3000` so local
renders never emit production canonicals.

**It is the APEX, not `www`.** `resolveSiteUrl()` normalises to `.origin`, so that value IS the
canonical host for every URL the site emits. If the site is ever actually served from
`www.indiesoft.cloud`, `.env.example` and the deployment must change **together** — canonicals on
the apex while the site answers on `www` is a duplicate-content split that no test catches and
Search Console reports weeks later. Serve one, 301 the other.

Builds still need the variable present: `NEXT_PUBLIC_SITE_URL=https://indiesoft.cloud npm run build`
(or rely on `.env.local`'s localhost for dev).

Already done, so do not redo it:

- **`buildMetadata()` has shipped since Phase 0 and is applied on every route.** §16.2: Phase 9 is
  the site-wide artifacts plus an audit sweep; it is **not** "the phase where SEO starts".
  Retrofitting metadata onto fourteen routes means editing every route file twice.
- **JSON-LD already ships**: `Organization` (root layout, every route), `SoftwareApplication` ×3,
  `BreadcrumbList`, `FAQPage`, `BlogPosting`. Phase 9 **audits** the set; it does not build it.
  **`JobPosting` is deliberately not emitted** — see below.
- `SITEMAP_PRIORITY` is already in `constants/routes.ts`. The route table has per-route values.
- `serializeJsonLd` handles the U+2028/U+2029 and `</script>` escaping. Do not re-solve it.

**What Phase 9 actually has to build:** `sitemap.ts`, `robots.ts`, `manifest.ts`,
`opengraph-image.tsx`, and the audit.

**Watch for:**

- **`/dev/kitchen-sink` must be excluded from the sitemap AND `noindex`** (PART6). It is the one
  route on the site that must never be indexed.
- **The sitemap must enumerate through the repositories, not a literal list** — that is what keeps
  it honest (§10.4). `/products/[slug]` yields three; **`/careers/[slug]` and `/blog/[slug]` yield
  ZERO**. A sitemap listing a URL that 404s is a Search Console error, so the dynamic segments must
  contribute nothing while their content is empty.
- **`/opengraph-image` does not exist yet and `BlogPosting.image` already points at it**
  (`SITE.ogImage`). Any article landing before this route would emit an image URL that 404s.
  **Phase 9 and the first article must not be separated.**
- **`manifest.ts` needs icons** — OQ-9, unanswered. The logo is a text wordmark. A manifest with no
  icons is a degraded install prompt; a manifest pointing at icons that do not exist is a broken
  one. Same shape as `Organization.logo`: omit rather than invent.
- `SITE.themeColor` and `manifest.theme_color` **must be the same value** — `lib/site.ts` says why.

---

## Things that will bite you

- **A ZERO FROM A GREP IS A CLAIM ABOUT THE GREP UNTIL PROVEN OTHERWISE.** Three times now:
  Phase 5's `md\:` (Tailwind escapes the colon; use `grep -F '.md\:h-12{'`), Phase 8's `<time
  dateTime>` (React emits camelCase; HTML parses attributes case-insensitively). **Before believing
  a negative, prove the pattern matches something you know is there.**
- **DO NOT NAME A FORBIDDEN UTILITY, CLASS, DOMAIN OR ADDRESS IN A COMMENT.** Describe it. Three
  incidents: Phase 5 — a comment arguing against `scroll-mt-[136px]` **compiled that utility into
  production CSS** (Tailwind v4 scans raw source text, comments included). Phase 6/7 — comments
  warning about an off-scale height kept the off-scale sweep permanently dirty. Phase 7 — a
  plausible email in a comment hardcoded a domain (F8) and false-positived the contact sweep.
- **The sweeps are CLEAN as of Phase 7 and stayed clean through Phase 8. Keep them that way.**
  ```bash
  ALLOWED=" 0 1 2 3 4 5 6 8 10 12 16 20 24 28 32 "
  grep -rhoE '\b(p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|gap|w|h|size|min-w|min-h|max-w|max-h|top|right|bottom|left|inset|scroll-mt)-[0-9]+\b' src/components src/app \
    | sort -u | while read -r u; do n="${u##*-}"; case "$ALLOWED" in *" $n "*) ;; *) echo "OFF-SCALE: $u";; esac; done
  grep -rn 'scroll-mt-\[\|w-\[\|h-\[\|p-\[\|gap-\[' src/components src/app     # the blind spot: bracketed values
  grep -rnoE '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}' src/ | grep -v example.com   # invented contact info
  grep -rnoE 'https?://[a-zA-Z0-9.-]+' src/ | grep -v 'schema.org\|localhost\|w3.org'      # F8 hardcoded domains
  # fixture data must never ship — check the ARRAYS, not the word "fixture" (which
  # appears legitimately in prose describing the technique):
  grep -nE 'export const (posts|openRoles).*\[\]' src/content/posts.ts src/content/careers.ts
  ```
- **The closed spacing scale fails SILENTLY.** `0 1 2 3 4 5 6 8 10 12 16 20 24 28 32`; 44px is
  `--touch-target-min`. An off-scale value emits **no CSS at all** — Phase 4 shipped zero-height
  skeletons on that for three phases (fixed in Phase 7). **A bracketed value compiles regardless of
  the scale**, which is why it is the worse mistake: silent rather than loud.
- **CONTENT CAN SHIP BEFORE ITS SURFACE, AND NO GATE CAN SEE COPY.** `contact.mock.ts` promised "a
  reply within two business days" from Phase 0 — an invented SLA, invisible for six phases because
  no form rendered it. **When you build a surface, read the strings it will display.**
- **A route that renders zero pages cannot be verified by building it.** `/careers/[slug]` and
  `/blog/[slug]` were each exercised under **temporary fixtures** — added, built, parsed, removed
  before commit. Back the real content up first; confirm the arrays are `[]` before committing.
- **Count elements, not strings.** Next serialises the tree into the RSC flight payload, so **any
  raw string appears twice in the HTML**.
- **The gates are green on wrong output. Eight phases running.** Zero-height skeletons; literal
  U+2028s; `aria-haspopup` silently dropped; two `<main>` landmarks on `/`; a comment that emitted
  CSS; an invented SLA. **After building anything, parse the emitted HTML and the compiled CSS.**
- **FAQPage JSON-LD is only valid while every answer is in the DOM.** `FaqAccordion` uses native
  `<details>`, which keeps collapsed answers in the document. A JS accordion that unmounted them
  would silently invalidate the schema on four routes **and the page would look identical**.
- **`server-only` is a MODULE-level guard.** `career.mock.ts` and `blog.mock.ts` import content → a
  client component may not touch them (`ApplyForm` goes through `lib/actions/careers.ts`).
  `contact.mock.ts` imports none → `ContactForm` calls it directly. **The difference is the content
  import, not the domain.**
- **A Server Action is a public HTTP endpoint.** Client validation is a courtesy, never a control.
  Every export from a `'use server'` module becomes an endpoint.
- **`/services`' sticky stack is coupled arithmetic.** Navbar `h-20` (80px) + AnchorNav `md:h-12`
  (48px, border-box) = 128px = `md:scroll-mt-32`, the **last step on the scale**.
- **TypeScript does not type-check hyphenated JSX attributes.** `<X aria-expanded={y} />` against a
  props interface that never declared it compiles, lints, builds — and silently drops it.
- **`cn()` rejects `ReactNode &&` chains** — use `Boolean(...)`. **Never stack a weight/tracking
  utility on a `text-*` step** — source order decides (no tailwind-merge, ADR-003).
- **`<h1>` is banned inside `components/` (A-3) — except `Hero`.** `EmptyState` takes `level`.
  `/blog/[slug]` owns its `<h1>` directly because an article has no `primaryCta` to give Hero.
- **Never `hover:shadow-md` on a card** (ADR-008). **Never set focus styles on a component** —
  globals.css §5 owns `:focus-visible`. **`overflow-x: auto` clips that ring.**
- **`Badge`'s union is closed** to product status / blog category / technology tags.
- **U+2028/U+2029 must stay escape sequences** in `utils/serialize-json-ld.ts`. Byte-scan **after**
  formatting. Phase 9 touches JSON-LD — this is its phase.
- **Every new `ui/` primitive goes in the kitchen sink.** `marketing/`, `careers/`, `blog/` and
  `forms/` compositions are exercised by the real routes instead.
- `npm run build` needs `NEXT_PUBLIC_SITE_URL`.

---

## Browser verification — owed across every phase, none done

**This is now the largest outstanding risk on the project.** Eight phases of markup, zero
looked at. **A-16 is why it is not optional: Lighthouse scores ≥95 with a completely broken focus
trap.** Phase 10 (Accessibility) and Phase 11 (Performance) are where this comes due — but the list
below is already long enough that discovering it all in Phase 10 is a schedule risk, not a task.

**Phase 8:** `ScrollProgress` while scrolling — its first call site ever; confirm `scaleX` tracks
rather than smears. Does `/blog`'s empty state read as restraint or as an unfinished site?
**Phase 7:** the accordion's `0fr → 1fr` (the documented PART7 deviation) — confirm `min-h-0` is
doing its job, or the row never closes; **`<details name>` exclusive grouping in Safari/Firefox**,
the newest feature on the site; the contact form under NVDA/VoiceOver; the native `<select>`'s OS
picker on iOS/Android (the whole argument for native-over-custom); `/about` at 320px.
**Phase 6:** the apply form — submit empty → four errors announce **at once**. **With JS disabled it
does not work, by design** — confirm it fails visibly.
**Phase 5:** the sticky stack at 768–1024px; **the `md` boundary at exactly 768px**, where a
wrapping label grows the nav past 48px and breaks every offset; `prefers-reduced-motion` on an
anchor click (A-14's vestibular trigger).
**Phase 4:** do the product pages read as finished or unfinished? Rich Results Test (blocked OQ-4).
**Phase 3:** the ecosystem connectors at 320px — **now on two routes**; the hero entrance (`both`
fill mode holds `opacity: 0` until it runs); the timeline at 7 steps; the dark band.
**Phase 2:** header fade vs its solid-always fallback (ADR-019); the `<dialog>` exit transition;
focus entering the drawer and returning to the trigger; the skip link; body scroll lock.
**Phase 1:** the 44×44 overlay at 320px; the focus-ring 3:1 sweep.
**All phases:** 320 / 375 / 768 / 1024 / 1280 / 1536; zero console errors and hydration warnings.

---

## Known-incomplete, by design

- **`/blog` has no articles.** Three blockers, any one sufficient — author identity + dates
  (§14.4.2), OQ-6 for articles 1–2, and **article 3's premise may be false**. Ledger in
  `content/posts.ts`.
- **`body`'s representation is unresolved.** §11.8 says `readonly PostBlock[]`; §15 and the shipped
  type say `string`; **`PostBlock` is defined nowhere.** The first real article decides it.
- **No blog category filter** — its route shape is genuinely unresolved (`/blog/category/foo`
  collides with `/blog/[slug]`; `?category=` breaks static rendering). Lands with the posts.
- **`/contact` has no contact details** (OQ-5) and its form persists nothing.
- **`/about` omits Story and Open Source** — §14.4.2. §14.4.1's line: *"Approach, not history"*.
- **Product pages render 3 of PDG's 11 sections** (OQ-6 — access, not authorship). **Populate all
  three together** (§15.3).
- **`/services` renders 2 of PART5's 5 per-category fields.** **Populate all six together.**
  Industries absent (§14.3.6 — a claim about the client base).
- **`/careers` omits Hiring process and Benefits** — §14.4.2. `types/career.ts` declares no field
  for either, deliberately.
- **`/careers/[slug]` and `/blog/[slug]` generate ZERO pages.** Both segments build; every request
  404s through their own `not-found.tsx`.
- **No JobPosting JSON-LD** — `types/json-ld.ts` blocks it in full: `hiringOrganization` needs the
  legal name and `jobLocation` an address (OQ-5), and **the apply form is a mock**. Phase 9 must
  not "complete the set" by adding it.
- **No Tabs, no Modal, no TOC** — §21/§12.12: no v1 route needs them.
- **No legal routes.** OQ-8 unanswered; PART9's escape hatch omits them cleanly and `LIVE_TARGETS`
  withholds the links. **Do not ship an AI-drafted privacy policy.**
- **`content/company.ts` exports no `company` record** — `Company.contact.email` is required and
  unconstructible without OQ-5.
- **Case Studies is missing from the homepage.** §14.3.8: an outcome *"is not writeable under any
  circumstance"*. **[OWNER] ×2.**
- **`Organization` omits `logo`, `sameAs`, `contactPoint`** (OQ-9, OQ-5).
- **`operatingSystem` omitted for Dairy360 and Nexora** — inference, not fact (§18.5).
- **The footer renders `© 2026 IndieSoft`.** Set `SITE.foundedYear` to widen it.
- **The logo is a text wordmark** (OQ-9). **No `global-error.tsx`.** **`use-reveal` is not built.**

---

## Owner questions

> These numbers are PROGRESS.md's, not `IMPLEMENTATION_PLAN.md` §5a's — the two sets collide.

**Settled:** `--accent-ink: #020617` (ADR-018). OQ-2 footer columns (four, ADR-016). The footer
copyright. **OQ-4 — the production domain is `https://indiesoft.cloud`** (2026-07-16). Phase 9 and
the Rich Results Test are unblocked.

**Open, by how much they block:**

- **OQ-6 — access to the three product repositories.** Unblocks 8 of 11 sections on three routes
  **and blog articles 1 and 2**. The largest content item.
- **OQ-5 — legal entity, founded year, address, contact email, response time.** `/contact` has no
  destination without it; also `Organization.contactPoint` and any future JobPosting.
- **"Is PostgreSQL + Prisma actually our stack?"** Blocks blog article 3 — **its premise may be
  false**. If no, the article is retitled or replaced.
- **Blog author identity (name + role) and publish dates.** Blocks every article and `BlogPosting`.
- **OQ-9 — logo assets and social handles.** Now also blocks the **PWA manifest icons** (Phase 9).
- **Company story / founding narrative; open-source repos (or "none yet").** Two `/about` sections.
- **Two case-study outcomes.** Unblocks the homepage's Case Studies section.
- **OQ-7 — are there real open roles?** `/careers` ships either way.
- **Hiring process steps · employee benefits · internship programme terms.**
- **OQ-8 — privacy policy and terms text; jurisdiction.**
- **Service `deliverables` + `technologies` + a per-category CTA destination, and Industries.**
- **Confirm `operatingSystem` for Dairy360 and Nexora** — one word each.

---

## Do not skip ahead

`IMPLEMENTATION_ORDER.md`: *"Never skip ahead. Each phase must pass all quality gates before
moving to the next."* And its guiding principle, which is what every empty array above is:
*"If a feature cannot be completed to production quality, defer it, document it, and continue
with a clean codebase."*
