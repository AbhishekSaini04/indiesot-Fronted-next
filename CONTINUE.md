# CONTINUE.md

**Phase 9 is complete and committed.** `sitemap.xml`, `robots.txt`, `manifest.webmanifest`,
`opengraph-image` and a provisional `icon.svg` all ship. Working tree clean, all gates pass.

**Phase 10 (Accessibility) has not been started.**

Delete this file once Phase 10 is committed.

---

## State

**Every route in PART1's map exists except `/legal/*`, and every site-wide artifact ships.**
Phases 10–12 are audits — no new pages, no new content.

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
| `/sitemap.xml` · `/robots.txt` · `/manifest.webmanifest` · `/opengraph-image` · `/icon.svg` | build-time |

**Client budget: 9 slots, 8 used.** One left.

**Read PROGRESS.md § "Phase 9 — SEO & PWA"** for the seven deviations and the verification record.

---

## ⚠ THE BIGGEST RISK ON THIS PROJECT IS NOW PHASE 10 ITSELF

**Nine phases of markup. One image has been looked at.** That is the OG card, rendered in Phase 9 —
the only pixel of this site anyone has seen. Everything else is verified by parsing HTML and CSS,
which is real verification and **cannot see a broken focus trap, a 3:1 failure, or a layout that
collapses at 320px.**

**A-16 is the reason this is not optional: Lighthouse scores ≥95 with a completely broken focus
trap.** The backlog below is nine phases deep. **Discovering it all inside Phase 10 is a schedule
risk, not a task** — budget for it, and expect Phase 10 to find real bugs rather than confirm none.

The highest-value items, roughly in order of how likely they are to be broken:

1. **Focus entering the mobile drawer and returning to the trigger** (Phase 2, A-2/A-16). A
   `<dialog>` with a hand-rolled trap is the single most likely broken thing on the site.
2. **The apply and contact forms end to end** (Phases 6/7) — submit empty → **all errors announce at
   once** under NVDA/VoiceOver. `role="alert"` vs `role="status"` is the entire design.
   **With JS disabled the forms do not work, by design** — confirm they fail *visibly*.
3. **`<details name>` exclusive accordion in Safari/Firefox** (Phase 7) — the newest feature on the
   site. Confirm it degrades to independent toggles rather than breaking.
4. **The accordion's `0fr → 1fr`** — confirm `min-h-0` is doing its job, or the row never closes.
5. **`/services`' sticky stack at exactly 768px**, where a wrapping label grows the nav past 48px
   and breaks every anchor offset. Coupled arithmetic with no gate.
6. **The ecosystem connectors at 320px** — now on two routes (`/` and `/about`).
7. **The favicon at 16px.** The monogram was designed at 64px and viewed at 1200px.
8. `prefers-reduced-motion` on a `/services` anchor click (A-14's vestibular trigger).
9. The 44×44 overlay at 320px; the focus-ring 3:1 sweep on `--bg`/`--surface`/`--accent`/the band.
10. Header fade vs its solid-always fallback (ADR-019); the skip link; body scroll lock.
11. **All routes at 320 / 375 / 768 / 1024 / 1280 / 1536; zero console errors and hydration
    warnings.**

`/dev/kitchen-sink` is the fastest way through most of 9 and 10 — it is the project's only visual
regression reference and it exists for exactly this.

---

## Next — Phase 10, Accessibility

`IMPLEMENTATION_ORDER.md` Phase 10: *"Audit: Keyboard · Screen readers · Focus · Contrast · Reduced
motion. **Fix issues before continuing.**"*

Read only: `IMPLEMENTATION_PLAN.md` §22 (the accessibility risk register — **A-1 … A-16, this is the
phase they were written for**), `PART7`. Grep; the plan is ~500 KB.

**This is an audit phase. Its deliverable is findings and fixes, not features.** Everything below is
already claimed to be true in code comments — Phase 10's job is to prove or disprove each one:

- `FormField` clones `aria-describedby` **onto the control**, because on a wrapper it is inert
  (verified in the HTML; never heard).
- The skip link's `tabIndex={-1}` on `<main>` is "the load-bearing half" (A-2).
- `<h1>` appears exactly once per route; `EmptyState` takes `level`.
- Focus rings are `outline` + `outline-offset: 2px`, never inset — "a #2563EB ring on a #2563EB
  button is 1.00:1, invisible".
- Reduced motion collapses every duration to 1ms and kills the hero/ecosystem animations outright.
- `Timeline` is a real `<ol>`; `FeatureList` is a real `<ul>`; the accordion is native `<details>`.

**`scripts/contrast.js` should move into the repo and run in CI** — a standing obligation since
Phase 1. The contrast audit is true only until someone edits a hex, and **Phase 9 just added five
hexes** in `constants/og-tokens.ts`.

---

## Things that will bite you

- **A TOOL'S OUTPUT IS A CLAIM ABOUT THE TOOL UNTIL PROVEN OTHERWISE.** Three times now, and every
  one looked like a real bug:
  - Phase 5 — `grep "\.md\\:h-12"` returned nothing on a utility that was present. Tailwind escapes
    the colon; use `grep -F '.md\:h-12{'`.
  - Phase 8 — `<time dateTime>` searched as lowercase `datetime` returned zero on correct markup.
    React emits camelCase; HTML parses attributes case-insensitively.
  - Phase 9 — the manifest showed `IndieSoft Â· …`, textbook mojibake. The bytes were clean UTF-8;
    **the console reads cp1252.**
  **Before believing a negative, prove the pattern matches something you know is there.**
- **DO NOT NAME A FORBIDDEN UTILITY, CLASS, DOMAIN OR ADDRESS IN A COMMENT.** Describe it. Phase 5 —
  a comment arguing against `scroll-mt-[136px]` **compiled that utility into production CSS**
  (Tailwind v4 scans raw source text, comments included). Phase 6/7 — comments naming an off-scale
  height kept the off-scale sweep permanently dirty. Phase 7 — a plausible email in a comment
  hardcoded a domain and false-positived the contact sweep.
- **The sweeps have been CLEAN since Phase 7. Keep them that way.**
  ```bash
  ALLOWED=" 0 1 2 3 4 5 6 8 10 12 16 20 24 28 32 "
  grep -rhoE '\b(p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|gap|w|h|size|min-w|min-h|max-w|max-h|top|right|bottom|left|inset|scroll-mt)-[0-9]+\b' src/components src/app \
    | sort -u | while read -r u; do n="${u##*-}"; case "$ALLOWED" in *" $n "*) ;; *) echo "OFF-SCALE: $u";; esac; done
  grep -rn 'scroll-mt-\[\|w-\[\|h-\[\|p-\[\|gap-\[' src/components src/app     # the blind spot: bracketed values
  grep -rnoE '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}' src/ | grep -v example.com   # invented contact info
  grep -nE 'export const (posts|openRoles).*\[\]' src/content/posts.ts src/content/careers.ts   # fixture data
  ```
- **F9 has ONE narrow exemption and it is not a licence.** `constants/og-tokens.ts` is exempt from
  **F9 only** — Satori and a JSON manifest cannot read a CSS custom property, so the hexes must be
  literals there. **F8 still binds it** (proven with a probe). Do not widen it, and **do not add a
  hex anywhere else**: F9 caught a real inline `#FFFFFF` in the OG image in the same run that it
  caught the token file, and the fix was the missing token, not an exemption.
- **`og-tokens.ts` is copied from `globals.css` §1 BY HAND and nothing enforces it.** A CSS custom
  property cannot be imported into TypeScript. **Change a token there, change it here.**
- **The closed spacing scale fails SILENTLY.** An off-scale value emits **no CSS at all** — Phase 4
  shipped zero-height skeletons on that for three phases. **A bracketed value compiles regardless of
  the scale**, which is why it is worse: silent rather than loud.
- **CONTENT CAN SHIP BEFORE ITS SURFACE, AND NO GATE CAN SEE COPY.** `contact.mock.ts` promised "a
  reply within two business days" from Phase 0 — an invented SLA, invisible for six phases because
  no form rendered it. **When you build a surface, read the strings it will display.**
- **A route that renders zero pages cannot be verified by building it.** `/careers/[slug]` and
  `/blog/[slug]` were each exercised under **temporary fixtures** — added, built, parsed, removed.
- **Count elements, not strings.** Next serialises the tree into the RSC flight payload, so **any
  raw string appears twice in the HTML**.
- **The gates are green on wrong output. Nine phases running.** Zero-height skeletons; literal
  U+2028s; `aria-haspopup` silently dropped; two `<main>` landmarks on `/`; a comment that emitted
  CSS; an invented SLA. **Parse the emitted HTML and the compiled CSS — and now, look at it.**
- **The sitemap must never list a URL that 404s.** It derives from the same `getAll()` that feeds
  `generateStaticParams`, so the two cannot drift — **do not hand-add an entry.** `/legal/*` is
  absent because those routes do not exist; add them in the same commit that adds the pages.
- **`Disallow` is not `noindex`.** It prevents *crawling*, not indexing of a URL discovered
  elsewhere — and a disallowed page's `noindex` is **never read**. `/dev/kitchen-sink`'s real
  protection is that **nothing indexable links to it**. Do not add a footer link "for convenience".
- **FAQPage JSON-LD is only valid while every answer is in the DOM.** Native `<details>` keeps them
  there. A JS accordion that unmounted them would invalidate the schema on four routes **and look
  identical**.
- **`server-only` is a MODULE-level guard.** `career.mock.ts`/`blog.mock.ts` import content → client
  components may not touch them. `contact.mock.ts` imports none → `ContactForm` calls it directly.
  **The difference is the content import, not the domain.**
- **A Server Action is a public HTTP endpoint.** Client validation is a courtesy, never a control.
- **`/services`' sticky stack is coupled arithmetic.** Navbar `h-20` (80px) + AnchorNav `md:h-12`
  (48px, border-box) = 128px = `md:scroll-mt-32`, the **last step on the scale**.
- **TypeScript does not type-check hyphenated JSX attributes.** `<X aria-expanded={y} />` against a
  props interface that never declared it compiles, lints, builds — and silently drops it. **This is
  Phase 10's problem specifically.**
- **`cn()` rejects `ReactNode &&` chains** — use `Boolean(...)`. **Never stack a weight/tracking
  utility on a `text-*` step** — source order decides (no tailwind-merge, ADR-003).
- **`<h1>` is banned inside `components/` (A-3) — except `Hero`.** `EmptyState` takes `level`.
- **Never `hover:shadow-md` on a card** (ADR-008). **Never set focus styles on a component** —
  globals.css §5 owns `:focus-visible`. **`overflow-x: auto` clips that ring.**
- **U+2028/U+2029 must stay escape sequences** in `utils/serialize-json-ld.ts`. Byte-scan **after**
  formatting.
- `npm run build` needs `NEXT_PUBLIC_SITE_URL` — `https://indiesoft.cloud` in production,
  `.env.local`'s localhost for dev.

---

## Known-incomplete, by design

**Three routes should not launch as they are** — none is a bug; all are owner decisions:

1. **`/contact` has no contact details and its form persists nothing** (OQ-5). **A form is not a
   contact method.**
2. **`/blog` has no articles** — author identity + dates, OQ-6, and **article 3's premise may be
   false**.
3. **`/products/[slug]` ×3 render 3 of PDG's 11 sections** (OQ-6).

- **`app/icon.svg` is a PROVISIONAL mark we drew.** §16.9 sanctions it and forbids calling it
  official. **"Replace provisional mark with official brand assets" is on the pre-launch gate.**
- **The manifest has NO icons** (OQ-9) — omitted rather than pointing at 404s. **The PWA is
  installable but iconless**, and may never be auto-prompted (Chromium's `beforeinstallprompt`
  heuristic weighs a fetch handler; PART6 accepts that trade).
- **The OG image is in Satori's default face, not Space Grotesk** — no `.ttf` is committed and a
  typeface is a licensed asset. Layout and tokens are right; the family is not.
- **No per-route OG variants, no `apple-icon`, no PWA rasters, no `sharp` script.** All land with the
  real mark.
- **No `/legal/*`** (OQ-8). **Do not ship an AI-drafted privacy policy.**
- **`/careers/[slug]` and `/blog/[slug]` generate ZERO pages.** Correct, not broken.
- **No JobPosting JSON-LD** — blocked in full by `types/json-ld.ts`: `hiringOrganization` needs the
  legal name, `jobLocation` an address (OQ-5), and **the apply form is a mock**.
- **`/about` omits Story and Open Source**; **`/services` renders 2 of 5 per-category fields** and
  no Industries; **`/careers` omits Hiring process and Benefits**. All §14.4.2 owner facts.
- **Case Studies is missing from the homepage** — an outcome *"is not writeable under any
  circumstance"*. **[OWNER] ×2.**
- **`Organization` omits `logo`, `sameAs`, `contactPoint`** (OQ-9, OQ-5).
- **`operatingSystem` omitted for Dairy360 and Nexora** — inference, not fact.
- **The footer renders `© 2026 IndieSoft`.** Set `SITE.foundedYear` to widen it.
- **No Tabs, Modal, TOC, `global-error.tsx`, or `use-reveal`.** No v1 route needs them.

---

## Owner questions

**Settled:** `--accent-ink: #020617` (ADR-018). OQ-2 footer columns (four, ADR-016). The footer
copyright. **OQ-4 — the production domain is `https://indiesoft.cloud`** (2026-07-16).

**Open, by how much they block:**

- **OQ-6 — access to the three product repositories.** Unblocks 8 of 11 sections on three routes
  **and blog articles 1 and 2**. The largest item.
- **OQ-5 — legal entity, founded year, address, contact email, response time.** `/contact` has no
  destination without it; also `Organization.contactPoint` and any JobPosting.
- **OQ-9 — the official logo (5 variants) and social handles.** Now blocks **the PWA icons, the
  apple-icon, and replacing the provisional mark before launch** — plus `Organization.logo` and the
  footer social row.
- **A Space Grotesk `.ttf`** (licensed) for the OG image. Small, and the OG card is wrong until then.
- **"Is PostgreSQL + Prisma actually our stack?"** Blocks blog article 3 — **its premise may be
  false**.
- **Blog author identity (name + role) and publish dates.** Blocks every article.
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
moving to the next."* Phase 10 adds its own: *"**Fix issues before continuing.**"* And the guiding
principle, which is what every empty array above is: *"If a feature cannot be completed to
production quality, defer it, document it, and continue with a clean codebase."*
