# CONTINUE.md

**Phase 10 is complete and committed.** The release-candidate audit found and fixed four real bugs
— one Critical, live since Phase 2. Working tree clean, all gates pass.

**Phase 11 (Performance) has not been started.**

**→ Read `RELEASE_CHECKLIST.md` and `KNOWN_ISSUES.md` first. They are this project's real state.**

Delete this file once Phase 11 is committed.

---

## State

| Gate | Result |
| --- | --- |
| `npm run build` | ✅ exit 0 — 19 static pages + 5 artifacts |
| `npm run lint` | ✅ exit 0, zero warnings |
| `npx tsc --noEmit` | ✅ exit 0 |
| `npx prettier --check .` | ✅ clean |
| Structural audit (12 pages) | ✅ **zero critical, zero high on any real route** |

| Route | First Load JS |
| --- | --- |
| 9 of 11 routes | 107 kB |
| `/careers/[slug]` · `/contact` | 110 kB — the two forms |
| `/dev/kitchen-sink` | 111 kB |

**Client budget: 9 slots, 8 used.**

**Read PROGRESS.md § "Phase 10"** for the four fixes and the three ways the audit tooling lied.

---

## ⛔ THE RELEASE IS NOT APPROVED — 2 CRITICAL OPEN

Both are owner decisions. Neither is closable by code.

1. **`/contact` cannot put anyone in touch with anyone** (`KNOWN_ISSUES.md` C-1). No email, phone
   or address exists (OQ-5) and the form persists nothing. A visitor submits, reads "we have your
   message", and **nothing happened**. The one defect on the site that actively misleads.
2. **No browser verification, ever** (C-2). Ten phases; **one image has been looked at**. A-16:
   Lighthouse scores ≥95 with a completely broken focus trap.

`DESIGN_QA_CHECKLIST.md` §Release Approval requires *"No known critical issues"* and *"QA checklist
complete"*. Neither holds.

---

## Next — Phase 11, Performance

`IMPLEMENTATION_ORDER.md` Phase 11: *"Review: Bundle size · Images · Dynamic imports · Core Web
Vitals. **Meet project budgets.**"*

Read only: `IMPLEMENTATION_PLAN.md` §19 / the performance budget section, `PART6`, plus
`RELEASE_CHECKLIST.md` §6. Grep; the plan is ~500 KB.

**Phase 10 already did most of the static half, so do not redo it:**

- **Bundle:** 102 kB shared, 107 kB on 9 of 11 routes, 110 kB on the two form routes. No duplicate
  utilities, no duplicate imports, no unnecessary client components, no dead modules. Recorded in
  PROGRESS.md § "Phase 10" § Performance.
- **Images:** **the site has ZERO rasters** (§16.10). `next/image` is **N/A and the DESIGN_QA gate
  must be marked so** — PART2/PART3/PART10 ban stock photography and mandate code-built visuals, so
  *"use next/image everywhere [there are images]"* is vacuously satisfied. **Do not add a raster to
  tick the box.** §16.10 exists specifically so Phase 11 does not stall on it.
- **Dynamic imports:** there are none, and that is likely correct — 8 client files, all leaves, the
  largest being two forms on two routes. `next/dynamic` on a 2 kB leaf buys a waterfall.

**So Phase 11's real work is Core Web Vitals, and it needs a browser.** LCP < 2.5s, CLS < 0.1, all
four Lighthouse categories ≥ 95 (PART6). The LCP element is **text on every route** — there are no
hero rasters — and the hero entrance is CSS with the element present in the SSR HTML at final
geometry, so it should be fast. **Should be. Nobody has measured it.**

Two things to check that the static pass cannot:

- **The `@media (prefers-reduced-motion)` and `animation-timeline: scroll()` paths** — ADR-019's
  header fade falls back to solid-always; confirm the fallback is what actually renders where
  unsupported.
- **CLS on the FAQ accordion.** `grid-template-rows: 0fr → 1fr` is a **documented** deviation from
  PART7's "avoid animating height", justified because a shift within 500ms of an interaction is
  excluded from CLS **by definition**. Confirm the definition holds in the field.

---

## Things that will bite you

- **A TOOL'S OUTPUT IS A CLAIM ABOUT THE TOOL UNTIL PROVEN OTHERWISE.** Six times now, and every one
  looked like a real bug:
  - Phase 5 — `grep "\.md\\:h-12"` found nothing on a utility that was present (Tailwind escapes the
    colon; use `grep -F '.md\:h-12{'`).
  - Phase 8 — `<time dateTime>` searched as lowercase found nothing on correct markup (React emits
    camelCase; HTML parses attributes case-insensitively).
  - Phase 9 — the manifest looked like mojibake; the bytes were clean UTF-8 (**the console reads
    cp1252**).
  - Phase 10 ×3 — see below.
  **Before believing a negative, prove the pattern matches something you know is there.**
- **NEXT STREAMS. RAW BYTE ORDER IS NOT DOM ORDER.** `<main>` holds a Suspense placeholder
  (`<template id="B:0">`) and the real content sits in `<div hidden id="S:0">` at the **end** of the
  HTML, relocated by `$RC()`. In the raw file the footer precedes the `<h1>` and the `<h1>` is
  outside `<main>`. **Element COUNTS are reliable; ORDER across shell-vs-chunk is not.** Strip
  `<script>`, then strip `<dialog>`/banner/`<footer>` before judging a heading outline.
- **`re.findall` with a capturing group returns the GROUP, not the match.** That turned every form
  control into the bare string `"input"` and reported 63 phantom unlabelled controls, including all
  five on `/contact`, which are correctly labelled. Use `(?:…)`.
- **`<header>`/`<footer>` are landmarks ONLY when not nested** in section/article/aside/nav/main.
  The kitchen sink's 23 `<header>`s live inside `<section>`s — valid, and not landmarks.
- **PARSE THE REFERENCE PAGE.** `/dev/kitchen-sink` carried **two `<main id="main">` and two skip
  links from Phase 2 to Phase 10** — the exact bug Phase 3 fixed on `/` — because nobody parsed the
  one page whose job is asserting every primitive is correct. It is `noindex` and dev-only; it is
  not exempt.
- **DO NOT NAME A FORBIDDEN UTILITY, CLASS, DOMAIN OR ADDRESS IN A COMMENT.** Describe it. Phase 5 —
  a comment arguing against `scroll-mt-[136px]` **compiled that utility into production CSS**
  (Tailwind v4 scans raw source text, comments included). Phase 6/7 — comments naming an off-scale
  height kept the sweep permanently dirty. Phase 7 — a plausible email in a comment hardcoded a
  domain and false-positived the contact sweep.
- **The sweeps have been CLEAN since Phase 7. Keep them that way.**
  ```bash
  ALLOWED=" 0 1 2 3 4 5 6 8 10 12 16 20 24 28 32 "
  grep -rhoE '\b(p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|gap|w|h|size|min-w|min-h|max-w|max-h|top|right|bottom|left|inset|scroll-mt)-[0-9]+\b' src/components src/app \
    | sort -u | while read -r u; do n="${u##*-}"; case "$ALLOWED" in *" $n "*) ;; *) echo "OFF-SCALE: $u";; esac; done
  grep -rn 'scroll-mt-\[\|w-\[\|h-\[\|p-\[\|gap-\[' src/components src/app     # the blind spot
  grep -rnoE '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}' src/ | grep -v example.com
  grep -nE 'export const (posts|openRoles).*\[\]' src/content/posts.ts src/content/careers.ts
  ```
- **The closed spacing scale fails SILENTLY** — an off-scale value emits **no CSS at all** (Phase 4
  shipped zero-height skeletons on that for three phases). **A bracketed value compiles regardless
  of the scale**, which is worse: silent, not loud.
- **F9 has ONE narrow exemption:** `constants/og-tokens.ts`, **F9 only** — Satori and a JSON manifest
  cannot read a CSS custom property. **F8 still binds it** (proven with a probe). Do not widen it.
  **`og-tokens.ts` is hand-synced with `globals.css` and nothing enforces it** — change a token
  there, change it here (`KNOWN_ISSUES.md` M-1).
- **CONTENT CAN SHIP BEFORE ITS SURFACE, AND NO GATE CAN SEE COPY.** `contact.mock.ts` promised "a
  reply within two business days" from Phase 0 — invisible for six phases because no form rendered
  it. **When you build a surface, read the strings it will display.**
- **A route that renders zero pages cannot be verified by building it.** `/careers/[slug]` and
  `/blog/[slug]` were each exercised under **temporary fixtures** — added, built, parsed, removed.
- **Count elements, not strings.** Any raw string appears twice in the HTML (RSC flight payload).
- **The sitemap must never list a URL that 404s.** It derives from the same `getAll()` that feeds
  `generateStaticParams` — **do not hand-add an entry.** Priorities come from `SITEMAP_PRIORITY`;
  do not inline a number.
- **`Disallow` is not `noindex`.** It prevents *crawling*, not indexing of a URL found elsewhere —
  and a disallowed page's `noindex` is **never read**. `/dev/kitchen-sink`'s real protection is that
  **nothing indexable links to it.**
- **FAQPage JSON-LD is only valid while every answer is in the DOM.** Native `<details>` keeps them
  there; a JS accordion that unmounted them would invalidate the schema on four routes and **look
  identical**.
- **`server-only` is a MODULE-level guard.** `career.mock.ts`/`blog.mock.ts` import content → client
  components may not touch them. `contact.mock.ts` imports none → `ContactForm` calls it directly.
  **The difference is the content import, not the domain.**
- **A Server Action is a public HTTP endpoint.** Client validation is a courtesy, never a control.
- **TypeScript does not type-check hyphenated JSX attributes.** `<X aria-expanded={y} />` against a
  props interface that never declared it compiles, lints, builds — and is silently dropped.
- **`cn()` rejects `ReactNode &&` chains** — use `Boolean(...)`. **Never stack a weight/tracking
  utility on a `text-*` step** — source order decides (no tailwind-merge, ADR-003).
- **`<h1>` is banned inside `components/` (A-3) — except `Hero`.** `EmptyState` takes `level`;
  `ProductCard` and `AlternatingSections` take `headingLevel` (tag, never size).
- **Never `hover:shadow-md` on a card** (ADR-008). **Never set focus styles on a component** —
  globals.css §5 owns `:focus-visible`. **`overflow-x: auto` clips that ring.**
- `npm run build` needs `NEXT_PUBLIC_SITE_URL` — `https://indiesoft.cloud` in production.

---

## Known-incomplete, by design

**`KNOWN_ISSUES.md` is authoritative.** Summary:

- **2 Critical:** `/contact` has no destination; no browser QA ever.
- **4 High:** provisional logo (a mark we drew — §16.9 forbids calling it official); `/blog` linked
  from the navbar with no articles; product pages at 3 of 11 sections; the OG image's typeface.
- **4 Medium:** `og-tokens` hand-synced; no PWA icons; `contact.mock`'s message; forms need JS.
- **3 Low / 2 Cosmetic:** see the file.

Deliberate, and **not** issues — content gaps with ledgers: `serviceGroups: []`, `industries: []`,
`openRoles: []`, `posts: []`, no Case Studies, no `JobPosting` schema, no `/legal/*`, `/about`
without Story or Open Source, `/careers` without Hiring process or Benefits. Each has a
`TODO(owner)` and a reason in `src/content/`.

---

## Owner questions

**Settled:** `--accent-ink: #020617` (ADR-018). OQ-2 footer columns (four, ADR-016). The footer
copyright. **OQ-4 — the production domain is `https://indiesoft.cloud`** (2026-07-16).

**`RELEASE_CHECKLIST.md` §8 is the full table with what each unblocks.** In order:

1. **OQ-6** — access to the three product repos. **The highest-value single answer**: 8 of 11
   sections ×3 routes, *and* blog articles 1–2.
2. **OQ-5** — legal entity, founded year, address, **contact email**, response time. **Blocks
   `/contact` outright** (Critical C-1).
3. **OQ-9** — the official logo (5 variants) + social handles. Blocks the provisional mark (H-1),
   PWA icons, apple-icon, `Organization.logo`, the footer social row.
4. A licensed **Space Grotesk `.ttf`** — the OG image's typeface (H-4). Small.
5. *"Is PostgreSQL + Prisma actually our stack?"* — blog article 3's **premise may be false**.
6. Blog author identity + publish dates · two case-study outcomes · OQ-7 open roles · hiring process
   · benefits · internship terms · company story · open-source repos · service deliverables /
   technologies / industries · OQ-8 legal text · `operatingSystem` ×2.

---

## Do not skip ahead

`IMPLEMENTATION_ORDER.md`: *"Never skip ahead. Each phase must pass all quality gates before moving
to the next."* Phase 10 adds *"Fix issues before continuing"* — **the code issues are fixed; the
browser issues have not been looked for.** And the guiding principle, which is what every empty
array is: *"If a feature cannot be completed to production quality, defer it, document it, and
continue with a clean codebase."*
