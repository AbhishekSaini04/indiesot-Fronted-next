# IndieSoft Website — Implementation Plan

> **Status:** Complete. Implementation may begin at Phase 0.
> **Scope:** the production frontend for the official IndieSoft website — Next.js 15 App Router, React 19,
> TypeScript strict, Tailwind, frontend only.
> **Authority:** this plan is subordinate to the specification documents. Where it decides something the specs left
> open, it says so and records an ADR. Where the specs conflict, it says so rather than choosing quietly.

## Required-section index

The project constitution requires twenty-two specific sections. Every one is present:

| Required section | Where |
|---|---|
| repository structure | §8 |
| dependency graph | §9 |
| component tree | §11 |
| route tree | §10 |
| content architecture | §14 |
| design token mapping | §6 |
| implementation order | §25 |
| estimated milestones | §26 |
| potential risks | §27 |
| hydration risks | §19 |
| accessibility risks | §20 |
| SEO strategy | §16 |
| performance strategy | §21 |
| server vs client component decisions | §13 |
| reusable component inventory | §12 |
| utility inventory | §23 |
| hooks inventory | §24 |
| type inventory | §15 |
| animation inventory | §22 |
| JSON-LD inventory | §18 |
| metadata inventory | §17 |
| future Express integration points | §28 |

## Contents

| § | Section |
|---|---|
| §1 | [Executive summary](#1-executive-summary) |
| §2 | [How to read this plan — document precedence (ADR-000)](#2-how-to-read-this-plan-document-precedence-adr-000) |
| §3 | [What the audit found — the nature of this specification](#3-what-the-audit-found-the-nature-of-this-specification) |
| §4 | [Conflict register](#4-conflict-register) |
| §5 | [OWNER QUESTIONNAIRE](#5-owner-questionnaire) |
| §6 | [Design token mapping](#6-design-token-mapping) |
| §7 | [Errata — one docs PR](#7-errata-one-docs-pr) |
| §8 | [Repository structure](#8-repository-structure) |
| §9 | [Dependency graph](#9-dependency-graph) |
| §10 | [Route tree](#10-route-tree) |
| §11 | [Component tree — composition per route](#11-component-tree-composition-per-route) |
| §12 | [Reusable component inventory](#12-reusable-component-inventory) |
| §13 | [Server vs client component decisions](#13-server-vs-client-component-decisions) |
| §14 | [Content architecture — src/content](#14-content-architecture-srccontent) |
| §15 | [Type inventory — src/types](#15-type-inventory-srctypes) |
| §16 | [SEO strategy](#16-seo-strategy) |
| §17 | [Metadata inventory](#17-metadata-inventory) |
| §18 | [JSON-LD inventory](#18-json-ld-inventory) |
| §19 | [Hydration risks](#19-hydration-risks) |
| §20 | [Accessibility risks](#20-accessibility-risks) |
| §21 | [Performance strategy](#21-performance-strategy) |
| §22 | [Animation inventory](#22-animation-inventory) |
| §23 | [Utility inventory](#23-utility-inventory) |
| §24 | [Hooks inventory](#24-hooks-inventory) |
| §25 | [Implementation order — the definitive phase plan](#25-implementation-order-the-definitive-phase-plan) |
| §26 | [Estimated milestones](#26-estimated-milestones) |
| §27 | [Potential risks](#27-potential-risks) |
| §28 | [Future Express integration points](#28-future-express-integration-points) |
| §29 | [ADR index](#29-adr-index) |

---

## 1. Executive summary

This document is the build plan for the IndieSoft marketing website: a Next.js 15 App Router / React 19 / TypeScript (strict) / Tailwind CSS frontend, no backend, deployed as a static-first marketing site with three product pages, a services page, a blog, careers, and legal pages.

It exists because the specification does not. Twenty-seven markdown documents describe the site — exhaustively in places, and not at all in others — but none of them is a plan. This document converts them into a sequence an engineer can execute, records the decisions the documents left open, and states plainly what nobody can build until the owner answers a question.

**What was audited.** All 27 specification documents were read in full by 88 analyst agents across ten lenses (architecture, components, content, motion, SEO, utilities, ordering, hydration, accessibility, conflicts). The agents surfaced **26 candidate conflicts**. Each was independently re-verified by a panel that voted on whether the two quoted passages genuinely cannot both be satisfied. **Five were confirmed; 21 were refuted.** A completeness critic then adjudicated every analyst-vs-analyst disagreement and found that four of the five confirmed conflicts were *the same footer question*, filed four times by four agents at three different severities with opposite recommendations. After deduplication: **two distinct real conflicts.** Both are in §5a. Everything else is settled — either by the documents themselves or by an engineering decision recorded here as an ADR (§29).

**Both real conflicts are now closed.** The owner has ruled on four items and they are no longer open questions:

| Item | Ruling | Recorded as |
|---|---|---|
| **OQ-1** — product detail page section list and order | **PRODUCT_DESIGN_GUIDELINES' 11-section order.** Hero → Overview → Key Benefits → Feature Showcase → Dashboard/UI Preview → Technical Architecture → Technology Stack → Use Cases → Roadmap → FAQ → CTA. **Problem/Solution are dropped from the product page** and stay in the Case Study component. | **ADR-015** |
| **OQ-2** — footer columns | **Four columns** — Company / Products / Resources / Legal, `/services` inside Company; social, copyright and the optional theme toggle in the bottom row. Data-driven from `src/content/navigation.ts`. | **ADR-016** |
| **OQ-3** — Framer Motion | **Dropped. CSS only.** `use-reveal` is therefore **required**, not optional. | **ADR-002** (now Accepted) |
| **Sequencing** | **Build Phases 0–3 now; defer fact-blocked work** (the Phase 4/6/7/8 content) cleanly into PROGRESS.md rather than stubbing it — MASTER_PROMPT's own escape hatch. | **ADR-017** |

**What remains open:** OQ-4 (production domain — the hard blocker), OQ-5 (LICENSE + repository visibility), OQ-6 ("no repeated layouts" scope, worth ~20 days), OQ-7 (the design spike), and **the whole of §5b's fact table**. The resolved questions are kept in §5a with their reasoning intact — the reasoning is the record of *why*, and deleting it would invite the same argument twice.

**The headline finding: the spec is unusually coherent, and that is not the good news it sounds like.**

For 27 documents produced in sequence, a 2-in-26 real-conflict rate is remarkable. The documents agree with each other about the footer's bottom row, the six service groups, the four product statuses, the breakpoints, the radius scale, the client-component boundary, the OG image template, and the hero's supporting copy length — repeatedly, across three to five restatements each. Most of what looked like contradiction turned out to be **hierarchy**: a general document naming a category, a specific document enumerating its members. PART1's nine services and PART5's six service groups are not a conflict; all nine map into the six with no residue.

The risk on this project is not contradiction. **It is absence.**

- **76 of 98 identified gaps cannot be honestly invented.** There is no domain, no contact email, no phone number, no address, no social URL, no logo file, no legal entity name, no jurisdiction, no founding year, no named client, no real job opening, no case-study outcome, no blog author, and no per-product tech stack anywhere in 27 documents. Every one of these is a factual claim about a real company. We will not write them. §5b tables each one with its blocked phase and its honest fallback.
- **The design token *values* are missing entirely.** This is the single largest implementation blocker after the domain. PART10 names ten typographic sizes and states that each "must define: font-size / line-height / letter-spacing / weight" — then supplies **not one number**. Radius: six names, zero values. Shadows: three names, zero values. Z-index: six names, zero values. Status colors: three names, zero hex codes — and DESIGN_QA_CHECKLIST gates the release on "✓ Status colors correct", against nothing. `Design tokens` is a Phase 0 deliverable and Phase 1 builds every primitive on top of it. **This is the critical path.** It is also, mercifully, a *design* task and not a fact-finding one — it needs a designer for a day, not the owner for a week (§5a, OQ-7).

One token gap is worth naming here because no analyst caught it and it blocks an accessibility gate: PART3 mandates a **"Full-width dark band"** as a required layout pattern, and FIGMA_BLUEPRINT puts the Careers CTA in one. A dark band requires light ink on a dark surface **in the light theme** — an inversion, not a theme switch. No document defines an inverse token. PART10's twelve tokens have no `--bg-inverse` or `--ink-inverse`. Phase 0's token set must add `--bg-inverse`, `--ink-inverse`, `--ink-inverse-muted`, `--line-inverse`, `--focus-ring-inverse`, or the dark band cannot be built and its focus ring cannot clear 3:1.

**Schedule.** One analyst produced a bottom-up estimate of **73–103 engineering days (≈3.5–5 months, one senior engineer)**, with visuals alone at 22–32 days (≈30% of the project). No other analyst cross-checked it. Treat it as **one analyst's bottom-up estimate, unreviewed** — not a consensus and not a commitment. It is the only number anchored in enumerated work, and its warning is fair: anyone quoting four to six weeks has not read PART4, PART10 or PRODUCT_DESIGN_GUIDELINES. It also carries named swing factors that move it materially: a 5–8 day design spike (OQ-7), a ~15% stall contingency, and the layout-variety rule (OQ-6) at up to ~20 days depending on scope. Present and track it as a range with those factors named, never as a total.

---

## 2. How to read this plan — document precedence (ADR-000)

The documents do not rank themselves below PART8. Three of the ten analyst lenses opened with a precedence model and **all three were wrong in the same direction.** This section fixes that, and it is recorded as ADR-000 because PART8 requires that "Architecture decisions should be recorded".

The only ranking statement in the entire corpus is MASTER_PROMPT, lines 12–23, verbatim:

> "Read and follow these specification documents as authoritative:
> 1. INDIESOFT_MASTER_SPEC_PART1.md — Vision
> 2. INDIESOFT_MASTER_SPEC_PART2_Architecture.md
> 3. INDIESOFT_MASTER_SPEC_PART3_Design_System.md
> 4. INDIESOFT_MASTER_SPEC_PART4_UI_Component_Library.md
> 5. INDIESOFT_MASTER_SPEC_PART5_Routes_Content.md
> 6. INDIESOFT_MASTER_SPEC_PART6_SEO_PWA.md
> 7. INDIESOFT_MASTER_SPEC_PART7_Motion_Accessibility_Performance.md
> 8. INDIESOFT_MASTER_SPEC_PART8_Engineering_Standards.md
>
> If this prompt conflicts with those documents, the specification documents take precedence."

**Read the antecedent.** "Those documents" is the numbered list immediately above it: **PART1–PART8, and nothing else.** PART9 through PART14 are not on it. Neither is PRODUCT_DESIGN_GUIDELINES, FIGMA_BLUEPRINT, ANIMATION_SYSTEM, CONTENT_DATABASE_TEMPLATE, DESIGN_QA_CHECKLIST, DESIGN_TOKEN_REFERENCE, TAILWIND_THEME_BLUEPRINT, IMPLEMENTATION_ORDER, GITHUB_PROJECT_ROADMAP, GITHUB_ISSUE_TEMPLATES, REPOSITORY_BOOTSTRAP_CHECKLIST, or DEVELOPER_ONBOARDING. **PART9–PART14 and all 13 auxiliary documents have no declared authority whatsoever.** PART12's own "If requirements conflict, follow the master specification" points the same way — and PART12 is itself unranked.

### The ladder

| Rank | Documents | Authority |
|---|---|---|
| **1** | PART1–PART8 | Authoritative, by MASTER_PROMPT lines 12–23. |
| **2** | MASTER_PROMPT | Binding, but explicitly defers to rank 1. |
| **3** | PART9–PART14 | Undeclared authority. Treat as authoritative-by-subject where they do not contradict rank 1. |
| **4** | Auxiliary docs (PRODUCT_DESIGN_GUIDELINES, FIGMA_BLUEPRINT, ANIMATION_SYSTEM, CONTENT_DATABASE_TEMPLATE, DESIGN_QA_CHECKLIST, DESIGN_TOKEN_REFERENCE, TAILWIND_THEME_BLUEPRINT, IMPLEMENTATION_ORDER, GITHUB_*, REPOSITORY_BOOTSTRAP_CHECKLIST, DEVELOPER_ONBOARDING) | Most-specific-by-subject. **Never overrides rank 1.** |
| **5** | PART-vs-PART at equal specificity | No rule arbitrates. **Owner decides.** |

### Why this is not pedantry

It flips a live arbitration and confirms another.

- **It flips OQ-1 (product detail page sections).** Two analyst lenses resolved toward PRODUCT_DESIGN_GUIDELINES on "most specific document wins" — it is, after all, the dedicated product-page handbook, and it says so: *"defines a consistent standard for every current and future product page"*. But PART5 is on the authoritative list and **PRODUCT_DESIGN_GUIDELINES is not on it at all.** The two tie-break rules now point in exactly opposite directions. That is precisely why it is the owner's decision and not an analyst's, and why both lenses that quietly drew the page tree from PDG overstepped. See §5a, OQ-1.
- **It confirms the Framer Motion reasoning.** "The specs outrank the prompt, therefore Framer Motion is permitted" is *textually sound* — PART1 lists it and PART7 permits it, and both are on the list. MASTER_PROMPT's omission does not override them. That conclusion survives. We are declining it anyway, on engineering grounds, and PART7's own word is *"may"* — declining a permission violates nothing. See §5a, OQ-3.
- **It sharpens OQ-6.** DESIGN_QA_CHECKLIST says "✓ No repeated layouts more than twice". PART3's own Design Review Checklist says "✓ No repeated layouts" — **no qualifier at all.** The *stricter* phrasing sits in the *higher-authority* document. See §5a, OQ-6.

**Rank 4 is not "ignore".** Auxiliary documents are the most specific text we have on their subjects and we follow them by default — CONTENT_DATABASE_TEMPLATE is the editorial source, ANIMATION_SYSTEM is the motion system, TAILWIND_THEME_BLUEPRINT is the theme. Rank 4 means only this: **when a rank-4 document contradicts PART1–PART8, PART1–PART8 wins, and the rank-4 document gets a docs PR** (§7).

---

## 3. What the audit found — the nature of this specification

The audit's most useful finding is not in any conflict register. It is a single line nobody quoted. **PART1, line 145, verbatim:**

> "The complete engineering specification is intentionally split into multiple documents because a full 30–40 page specification exceeds the response-size limits of ChatGPT."

And line 147: *"Subsequent parts **should** include:"* — aspirational, not descriptive.

**These specifications are LLM-generated scaffolding.** They are not a human specification with hidden owner knowledge behind the omissions. This one fact explains, in a stroke, every pattern that ten independent lenses diagnosed as ten separate defects:

- **Why token names are exhaustive and token values are absent.** A generated list of ten typographic size names does not have ten design decisions behind it. Nobody chose 3.75rem and forgot to write it down; nobody chose anything.
- **Why the domain, contact details, logo, roles, outcomes and dates are missing from all 27 documents.** The generator had none of them.
- **Why the same decision is restated three to five times with drift.** The footer, the product page sections, the spacing scale — each generated afresh, each slightly different.
- **Why PART3 contradicts itself.** Its Navigation section says "CTA: Start a Project"; its Copywriting section says "Sentence case." Same document, same generation run, no reconciliation pass.

### The two consequences that govern this plan

**1. Do not read absence as deliberate deferral.** Several analysts inferred intent from silence — "FIGMA_BLUEPRINT drops the Open Source section, so perhaps there are no open-source repos". Maybe. Or the generator produced a shorter list that day. Both readings are available and the documents cannot distinguish them. **Ask; don't infer.** This is why §5b is a questionnaire and not a set of assumptions. It is also why we will not "fill in" a section list, a stack, or an outcome by reasoning about what a company like this probably has.

**2. "The documents are the source of truth" has a floor.** Where a document asserts a *fact*, it can simply be wrong — and it is wrong for a mundane reason: nobody checked the arithmetic. FIGMA_BLUEPRINT says "Max width: 1200px (max-w-6xl)"; `max-w-6xl` is 72rem = **1152px**. The two halves of one line contradict each other. **This is an erratum, not a conflict.** It gets corrected briskly in a docs PR (§7), not litigated and not escalated to the owner.

**One caution about this lens, learned the hard way.** An earlier draft of this section filed PART1/MASTER_PROMPT/PART6's *"installable PWA without a service worker"* as a second erratum, on the widely-held belief that Chromium's install criteria require a service worker with a fetch handler. **The specs are right and that erratum was wrong.** Chrome removed the service-worker requirement for installation in **Chrome 108 (Android) / 112 (desktop)**; installability is now manifest + icons + HTTPS. (The residual nuance: the *automatic* `beforeinstallprompt` heuristic still weighs a fetch handler, so a site without one is installable but may not be auto-prompted.) It has been struck from §7, and the owner escalation built on it has been struck from the risk register. **"The documents can be wrong" is a floor, not a licence** — check the fact before filing the erratum, because an erratum against a correct spec is the same defect pointed the other way.

### What this does *not* mean

It does not mean the specifications are bad or should be discarded. They are detailed, internally consistent to a degree that surprised the audit, and correct on nearly everything they actually commit to. PART7's server/client decision tree is genuinely good engineering. PART13 is a clean contract document. PART11's brand voice is specific and usable. **The documents are excellent at the *shape* of the site and empty at its *facts*.** Build the shape; ask for the facts.

---

## 4. Conflict register

All 26 candidates, with the panel vote. **Twenty-one were refuted.** That is a finding, not a failure — a refuted candidate means two documents that *appeared* to disagree provably do not, and every one cleared here is a question that will never be asked again. Reporting them as conflicts would have wasted the owner's time on 21 non-decisions.

Vote notation: `n/3` = analysts who voted "genuine conflict". Confirmation required 2/3.

### 4.1 Confirmed (5 raw → 2 distinct) — **both now RESOLVED by the owner**

| # | Candidate | Vote | Verdict | Resolution |
|---|---|---|---|---|
| **C1** | Product detail page section list **and** order. PART5: Hero/Overview/**Problem**/**Solution**/Architecture/Features/Technology/Roadmap/FAQ/CTA. PRODUCT_DESIGN_GUIDELINES: Hero/Overview/**Key Benefits**/Feature Showcase/**Dashboard**/Architecture/Tech Stack/**Use Cases**/Roadmap/FAQ/CTA. Architecture cannot be both before and after Features. | 2/3 | **CONFIRMED → RESOLVED** | **Owner ruled: PDG's 11-section order wins** (Hero → Overview → Key Benefits → Feature Showcase → Dashboard/UI Preview → Technical Architecture → Technology Stack → Use Cases → Roadmap → FAQ → CTA). **Problem/Solution are dropped from the product page** and stay in the Case Study component. → **ADR-015**; PART5's list corrected in the docs PR (§7, E12). See OQ-1. |
| **C2** | Footer: four columns (PART3) vs five incl. Services (PART5). | 2/3 | **CONFIRMED → RESOLVED** | **Owner ruled: four columns** — Company / Products / Resources / Legal, `/services` inside Company; social + copyright + optional theme toggle in the bottom row. → **ADR-016**. Duplicate of C3/C4/C5. See OQ-2. |
| **C3** | Footer columns (PART3+FIGMA vs PART5). *Filed independently, severity: minor, recommends four.* | 2/3 | **CONFIRMED — duplicate of C2** | Merged into OQ-2; resolved with it. |
| **C4** | Footer columns (PART3 vs PART5, typing angle). *Filed independently, severity: minor, recommends four.* | 2/3 | **CONFIRMED — duplicate of C2** | Merged into OQ-2; resolved with it. |
| **C5** | Footer columns (PART3 vs PART5+PART4). *Filed independently, severity: major, recommends **five**.* | 2/3 | **CONFIRMED — duplicate of C2** | Merged into OQ-2; resolved with it. **Note the outcome: the lone dissenting recommendation did not carry.** |

**Both distinct conflicts are closed.** The register stays as filed — a resolved conflict is not a deleted one, and the vote record is what shows the owner *why* each question reached them. Nothing in §4 is now blocking.

**On C2–C5.** Four agents found the same footer question, assigned it three different severities (minor / minor / major / major), and recommended **four columns 3–1 against five**. Had this shipped as filed, the owner would have opened a list of five conflicts, discovered four were one question, and received contradictory advice on it. This is exactly the waste the audit was meant to prevent. Deduplicated to one question with one recommendation in OQ-2.

**On C1 vs R18.** The product-page conflict appears twice in the register — confirmed at 2/3 as C1, and refuted at 1/3 as R18 by a different panel that read the section *sets* as unionable. Both panels are describing the same passages. The confirming panel is right and the refuting panel missed the load-bearing half: the **sets** can be unioned, but the **order** cannot. Architecture before Features and Features before Architecture are not reconcilable by any union. C1 stands — **and the owner's ruling vindicates it**: the answer picked an order (PDG's), which is exactly the axis R18's panel said did not need one.

### 4.2 Refuted (21) — and why each is not a conflict

| # | Candidate | Vote | Why it is not a conflict |
|---|---|---|---|
| R1 | Hero primary/secondary CTAs inverted (PART5 vs CONTENT_DATABASE_TEMPLATE) | 0/3 | **Different components.** PART5's pair sits under `# Navigation` — it is the *navbar* CTA. CONTENT_DB's sits under `# Homepage / ## Hero`. Both ship: navbar = "Start a project"; hero primary = "Explore products", secondary = "Start a project". |
| R2 | CTA casing: sentence case rule vs CONTENT_DB's Title Case | 1/3 | **Errata.** PART3 and PART11 *state the rule*; PART3's own Navigation section and CONTENT_DB merely *use* Title Case incidentally. An explicit style rule stated twice beats incidental usage. Sentence case wins → §7. |
| R3 | Contact response `{ok, message}` (PART6) vs `{success, message, data, errors}` (PART13) | 0/3 | **Different layers.** PART6 types the **domain** value the UI consumes; PART13 is the **wire** format. PART13's own architecture mandates the API Client layer that maps between them. Not a conflict — it is the design working. |
| R4 | `/legal/privacy` and `/legal/terms` required by PART1 but in no phase or milestone | 1/3 | **Omission, not contradiction.** No document says not to build them. Fix: Phase 7, renamed "Company & Legal" / Milestone 8. |
| R5 | `app/(marketing)/` drawn as an empty sibling of real segments | 0/3 | **Incoherent diagram, not a conflict.** No document contradicts another. As drawn the group is dead; the obvious repair (`app/(marketing)/page.tsx` beside `app/page.tsx`) is a **hard build failure** — two files resolving to `/`. REPOSITORY_BOOTSTRAP_CHECKLIST shows a flat `app/`. → ADR-001. |
| R6 | PART3's "150–300ms" vs the 400ms duration token | 0/3 | **Most-specific resolves it, 4–1.** PART7, PART10, ANIMATION_SYSTEM and TAILWIND_THEME_BLUEPRINT all define 400ms. PART3's range is stale prose → §7. |
| R7 | Unversioned endpoints (PART6/PART8) vs `/api/v1/*` (PART13) | 1/3 | **PART13 is the contract document** and says so. It wins on subject-matter authority: `/api/v1/*`, `GET /posts`, apply via `:slug` + `phone`, no `jobId`. Documentation-only in v1 → §7. |
| R8 | Spacing: Tailwind steps (PART10) vs pixels (DTR); sets genuinely differ | 1/3 | **Unit mismatch, not a value conflict.** PART10 *is* the token spec ("Design Tokens & UI Specification"); DTR is downstream implementation reference. Adopt PART10's scale; restate DTR in the same units → §7. |
| R9 | "Three presets only" (PART3) vs four elevation tokens (DTR) | 0/3 | **A reconciliation exists.** DTR's four names are **roles**, not shadows: `surface`→none, `raised`→sm, `overlay`→md, `modal`→lg. Satisfies "three presets" exactly → ADR-011. |
| R10 | MASTER_PROMPT's stack omits Framer Motion; PART1/PART7 include it | 0/3 | **The precedence rule resolves it cleanly** — PART1/PART7 outrank the prompt, so FM is *permitted*. Filed only as an owner-intent signal → OQ-3. |
| R11 | PART2's five-item client-component "only" list vs components that must be client | 0/3 | **Illustrative, not exhaustive.** PART7 has an actual "Server vs Client Decision Tree" and it governs. Reword PART2 → §7. |
| R12 | FIGMA: "Max width: 1200px (max-w-6xl)" | 0/3 | **Arithmetic error, 3–1.** `max-w-6xl` = 72rem = **1152px**. PART3, PART4 and TAILWIND all say `max-w-6xl` with no pixel claim → §7. |
| R13 | About page: 8 sections (PART5) vs 6 (FIGMA) | 0/3 | **Rank 1 beats rank 4** (§2). PART5's list governs. But *"Open Source"* is **entangled with a fact gap** — it needs real repos. See §5b. |
| R14 | PART4 mandates Divider/Checkbox/Form Field; Phase 1 lists none | 0/3 | **Omission.** PART4's kitchen sink already requires "Render **every** primitive". Add Divider, Checkbox, Form Field, Breadcrumb, JsonLd, VisuallyHidden, ScrollProgress to Phase 1. |
| R15 | Services flat list: 9 (PART1) vs 8 (CONTENT_DB) | 0/3 | **Hierarchy.** PART5's **six ServiceGroups** are what render; PART1's 9 and CONTENT_DB's 8 become `capabilities[]`. All 9 map with no residue. Reconcile the flat lists → §7. |
| R16 | Container max-width 1200px vs 1152px | 0/3 | **Duplicate of R12.** Same line, same arithmetic error. |
| R17 | Spacing scale under any unit interpretation | 0/3 | **Duplicate of R8.** |
| R18 | Product detail page sections/order | 1/3 | **Duplicate of C1 — and this panel is wrong.** Sets union; order does not. C1's 2/3 confirmation stands. |
| R19 | CTA casing, incl. PART3's internal self-contradiction | 1/3 | **Duplicate of R2.** |
| R20 | "Animate transform/opacity only" vs ANIMATION_SYSTEM's color + box-shadow transitions | 0/3 | **Different rules.** The transform/opacity rule governs *entrance and scroll* animation (compositor-only, large-area). Color and elevation on hover are small-area interaction feedback that never triggers layout. Not the same subject. |
| R21 | GitHub labels: `documentation` vs `docs`; one adds `refactor` | 0/3 | **No build consequence.** Two label sets for the same repo; pick one at bootstrap in five seconds. Not worth a register entry, let alone an owner's attention. |

---

## 5. OWNER QUESTIONNAIRE

**This is the most important section in this document.** Everything else is either settled or waiting on this.

Seven decisions and one fact table. **Three of the seven decisions are now answered** (OQ-1, OQ-2, OQ-3) and a fourth ruling — sequencing — arrived alongside them; **four decisions remain open** (OQ-4, OQ-5, OQ-6, OQ-7), as does the entire fact table. The fact table is the harder half — **nothing in it can be answered by engineering, by inference, or by a plausible guess.** Each row is a factual claim about IndieSoft. We will not write any of them.

**The OQ numbers do not move.** Resolved questions keep their number and their argument, marked **RESOLVED** with the answer and the ADR that records it. Two reasons: the numbers are cited from §1, §2, §4, §7, §29 and from five other sections of this plan, and renumbering would silently repoint every one of those; and the reasoning under a resolved question is the record of *why* it was resolved. Deleting it invites the same argument a second time, with nothing on file to stop it.

**Status at a glance:**

| # | Question | Status | Answer |
|---|---|---|---|
| **OQ-1** | Product page section list and order | **RESOLVED** | PDG's 11-section order; Problem/Solution dropped → **ADR-015** |
| **OQ-2** | Footer: four columns or five | **RESOLVED** | Four → **ADR-016** |
| **OQ-3** | Framer Motion | **RESOLVED** | Dropped; CSS only; `use-reveal` required → **ADR-002** |
| **OQ-4** | Production domain | **OPEN** — hard blocker | — |
| **OQ-5** | LICENSE and repository visibility | **OPEN** | — |
| **OQ-6** | "No repeated layouts" scope | **OPEN** — worth ~20 days | — |
| **OQ-7** | Design spike | **OPEN** — ask (1) is not optional | — |
| **§5b** | The fact table (F1–F14) | **OPEN, in full** | — |

**Sequencing (ruled, no OQ number — it was never a question we asked).** Build **Phases 0–3 now**; defer the fact-blocked work — the Phase 4, 6, 7 and 8 content — **cleanly into PROGRESS.md rather than stubbing it**. This is MASTER_PROMPT's own escape hatch (*"If something must be deferred: Omit it cleanly. Document the reason in PROGRESS.md."*) applied at the plan level instead of the section level. It means the open items above **stop blocking the start of work** — but every one of them still blocks the phase named against it, and §5b's timing note is unchanged: late answers cause rework, not just delay. → **ADR-017**.

### 5a. Decisions

---

#### OQ-1 — Product detail page: which section list, and in what order? **RESOLVED — PRODUCT_DESIGN_GUIDELINES' 11-section order. → ADR-015**

> **The answer.** Hero → Overview → Key Benefits → Feature Showcase → Dashboard/UI Preview → Technical Architecture → Technology Stack → Use Cases → Roadmap → FAQ → CTA.
> **Problem and Solution are dropped from the product page.** They stay in the Case Study component, which is where PART4 puts them and where the evidence below said they belonged all along.
> **Consequences:** PART5's section list is corrected in the docs PR (§7, E12) so no stale list survives. The product page tree may now be drawn from PDG — the resolution two analyst lenses reached early is now the owner's, which is what makes it usable. `/products/[slug]` composes Hero, Overview, FeatureGrid, FeatureShowcase, DashboardPreview, ArchitectureDiagram, TechStack, UseCases, Roadmap, FaqAccordion, CtaBanner.

*The original argument is retained below. It is the record of why this reached the owner rather than being decided by an analyst, and the reason the ruling is safe to rely on.*

**It was the only decision in this document with no recommendation attached, because the rules genuinely pointed both ways.**

| Source | Sections | Authority |
|---|---|---|
| **PART5** | Hero → Overview → **Problem** → **Solution** → Architecture → Features → Technology → Roadmap → FAQ → CTA (10) | **Rank 1** (on MASTER_PROMPT's authoritative list) |
| **PRODUCT_DESIGN_GUIDELINES** | Hero → Overview → **Key Benefits** → Feature Showcase → **Dashboard/UI Preview** → Architecture → Tech Stack → **Use Cases** → Roadmap → FAQ → CTA (11) | **Rank 4** (most-specific: *"defines a consistent standard for every current and future product page"*) |

**Why no analyst could decide this.** "Most specific document wins" → PRODUCT_DESIGN_GUIDELINES, corroborated 2–1 by FIGMA_BLUEPRINT on ordering (Features before Architecture). MASTER_PROMPT's authoritative list (§2) → PART5, because PDG and FIGMA **are not on it at all**. The two tie-break rules contradict each other. Two analyst lenses silently resolved toward PDG and drew the page tree accordingly; that resolution was not theirs to make. **The owner has now made it, and it landed on PDG** — so the page tree they drew is correct, but it is correct because of the ruling, not because of their shortcut. The distinction matters the next time an analyst is tempted to skip an escalation on the grounds that they can guess the answer.

**The irreducible core:** Architecture cannot be both before and after Features. The *sets* can be unioned. The *order* cannot.

**Constraint on any answer:** it must be a **superset of the 6-section minimum** that PART9 and DESIGN_QA_CHECKLIST independently agree on — Overview, Features, Technology, Roadmap, FAQ, CTA. (That agreement is a hierarchy, not a conflict.)

**Useful evidence, offered without prejudice — and it is the evidence the ruling followed:** PART4's "Case Study Preview" is exactly *Problem / Solution / Architecture / Stack / CTA*, and PART5 mandates Problem/Solution on **both** the product page and the case study. Problem/Solution look like case-study furniture that leaked onto the product page during generation. That was a hypothesis about the generator (§3), not evidence about the product — but the owner's ruling puts Problem/Solution back in the case study and only there, which is what the hypothesis predicted.

**The constraint check passes.** PDG's 11 sections are a superset of the 6-section minimum: Overview ✓, Feature Showcase ✓ (Features), Technology Stack ✓, Roadmap ✓, FAQ ✓, CTA ✓.

**Still true, and now the operative risk:** the sections this list adds are **fact-blocked**. Technical Architecture, Technology Stack and Roadmap each require real per-product knowledge that no document contains (§5b, F7). **Choosing PDG's list did not make PDG's list buildable.** Under the sequencing ruling (ADR-017) the fact-blocked sections are omitted cleanly and recorded in PROGRESS.md; the buildable remainder — Hero, Overview, Key Benefits, Feature Showcase, Dashboard/UI Preview, Use Cases, FAQ, CTA — is what Phase 4 ships until F7 returns. Use Cases and Dashboard/UI Preview need checking against F7 too: a use case is a claim about who uses the product.

---

#### OQ-2 — Footer: four columns or five? **RESOLVED — four. → ADR-016**

> **The answer.** **Four columns — Company, Products, Resources, Legal** — with the `/services` link inside Company. Social links, copyright and the optional theme toggle in the bottom row. Built data-driven from `src/content/navigation.ts`.
> **Consequences:** PART5's word *"Columns"* is corrected in the docs PR (§7, E8) — that erratum is no longer pending. The Legal column's link visibility is governed by `LIVE_TARGETS` in `src/content/cta.ts`, the same mechanism that governs the Careers CTA (E11), so no Legal link renders before Phase 7 builds its route.

*The recommendation is retained below, as handed to the owner and as accepted.*

The recommendation was four, and it was a 30-second confirmation rather than an open question. Three arguments settled it:

1. **PART4 does not support the five-column reading, despite being cited for it.** PART4 says the footer *"Contains: Company, Products, Services, Resources, Legal, Social"* — **"Contains", not "Columns"** — and its list includes **Social**, which PART5 and FIGMA both place in the bottom row, not as a column. PART4's list is demonstrably a **membership** list. Read consistently, it requires only that a Services link and social links exist *somewhere* in the footer. **The five-column camp is PART5, alone.**
2. **Corroboration is 3–1 for four.** PART3 (*"Four-column layout."*) + FIGMA_BLUEPRINT (*"Four columns: Company / Products / Resources / Legal"*) + CONTENT_DATABASE_TEMPLATE, which declares itself *"the editorial source of truth until a CMS replaces it"* and lists Company/Products/Resources/Legal/Social.
3. **A Services column is bad IA on this site's own terms.** PART5: *"Services Page — One page only. Anchor navigation."* A Services column would be six anchor links into a single route.

Four columns satisfies PART3 verbatim, FIGMA verbatim, CONTENT_DB verbatim, PART4's "contains" verbatim, and PART5's bottom row. It leaves **only PART5's word "Columns"** unmet, which we correct in the docs PR (§7).

**Why it is here at all:** PART3 and PART5 are both rank 1 and each owns a different axis of one decision (layout vs content IA), so no rule mechanically arbitrates (§2, rank 5).

**De-risked either way:** the footer is built data-driven from `src/content/navigation.ts`, so a reversal is a content edit, not a component rewrite. **Confirm before Phase 2 / Milestone 3** — the footer is global chrome and a late reversal is site-wide.

---

#### OQ-3 — Drop Framer Motion. **RESOLVED — dropped. → ADR-002**

**Owner ruled: do not install Framer Motion.** Hero entrance, scroll reveal and mobile drawer are all CSS. The
argument is kept below because it is the record of *why*, and because one consequence propagates further than it
looks: with Framer Motion gone, `use-reveal` becomes **required** (FM would otherwise have supplied it), which is why
§24's hook inventory reads the way it does. PART1's stack list is corrected in the errata PR (§7) so the documents
stop implying a dependency that does not exist.

PART1 lists *"Framer Motion (limited)"* and PART7 permits it for exactly three uses. Both are rank 1, so it is **permitted** — the precedence rule is clear and we are not disputing it. But PART7's word is *"may"*: **declining a permission violates nothing.** Four reasons:

1. **The hero entrance is an LCP bug, not a preference.** The hero `<h1>` is the LCP element on `/`. A Framer Motion hero renders `opacity: 0` in the SSR HTML and animates only after the bundle downloads, parses and hydrates. On Lighthouse's mobile profile (4× CPU throttle, Slow 4G) that is the difference between ~1.0s and ~2.5–3.5s against PART6's **LCP < 2.5s**. This one decision can fail the primary performance budget by itself. CSS `@keyframes` + `animation-delay` paints the H1 in the SSR HTML and animates on the compositor before any JS exists. **CSS is not a compromise here; it is strictly better.**
2. **~34 kB gz against ~10 kB of headroom**, for three effects. A stock Next 15 / React 19 baseline is already ~85–90 kB gz — the framework is ~90% of the budget (ADR-008).
3. **All three sanctioned uses are trivially CSS.** Reveal = IntersectionObserver + an attribute toggle, ~15 lines (PART7: *"Prefer native APIs"*). Drawer = `translateX` on `data-state`. FM's only real edge is exit animation, and the drawer stays permanently mounted anyway for the focus trap.
4. **Zero components need it** — including the signature ecosystem visualization, which a CSS-only design keeps as a **Server Component**.

Against it: PART6 *"No heavy libraries"*, PART7 *"Ship less JavaScript"*, PART12 *"Avoid: Heavy dependencies"*, PART9's five-question dependency gate.

**Why this was asked rather than decided:** MASTER_PROMPT's stack list omits Framer Motion, and so did the audit brief the owner issued — a signal the owner may already have intended to ban it. Confirming beat assuming. The permission in PART1/PART7 was real, so declining it was the owner's call to make, not ours. → **ADR-002, ratified.**

---

#### OQ-4 — Production domain. **[OWNER INPUT REQUIRED]** — hard blocker

**No document names it.** Every document routes *around* it: PART6 (*"Canonical URLs / Generated from SITE.url only. Never hardcode domains."*), PART2 (*"Site config only in lib/site.ts"*), PART13 (`NEXT_PUBLIC_SITE_URL`), PART14 (*"Canonical domain selected"* — an unchecked box). Twenty-seven documents, twenty-seven careful evasions, zero domains.

**Hard-blocks Phase 9 / Milestone 10:** canonical URLs, `sitemap.ts`, absolute OG image URLs, `manifest.start_url`, and Organization JSON-LD `url`.

**Cannot be invented:** a domain is a factual claim, and a wrong one is an SEO hazard that outlives the mistake — a canonical pointing at a domain you don't own is worse than no canonical.

**Fallback:** develop against `NEXT_PUBLIC_SITE_URL` with a local default and **fail the production build if it is unset** rather than shipping a guess. That defers the block to deploy day but does not remove it. **We need this by Phase 0** — `lib/site.ts` is a Phase 0 deliverable and every route's metadata reads from it.

---

#### OQ-5 — LICENSE and repository visibility. **[OWNER INPUT REQUIRED]**

REPOSITORY_BOOTSTRAP_CHECKLIST lists **LICENSE** under "# Required Files" and says *"Visibility: Public (recommended)"*. It does not say which license, and no other document mentions it.

This is a legal/ownership decision about your company's public marketing site, made once, permanently. It is on the **First Commit Checklist** — a Phase 0 blocker — and it takes ten seconds to answer and cannot be answered by us.

**Two questions:** (1) Public or private repository? (2) If public: which license? Note that a marketing site is not a library — the usual OSS choices (MIT, Apache-2.0) grant rights to copy your brand presentation, which is probably not the intent. **If public, "All Rights Reserved" via a proprietary LICENSE file is the conventional answer for a company website**, and it satisfies the checklist. [ENGINEERING DECISION — recommendation only; the choice is legal, not technical.]

**Fallback if unanswered:** private repository, no LICENSE file, PROGRESS.md notes the deferral per MASTER_PROMPT's *"Omit it cleanly. Document the reason in PROGRESS.md."* Going public later is one command; un-publishing is not.

---

#### OQ-6 — "No repeated layouts": page-scoped or site-scoped? **Worth ~20 days.**

**Recommendation: page-scoped, ≤2 instances per page.**

The rule appears **twice, in two strengths, and the stricter one is in the higher-authority document:**

- **PART3** (rank 1), Design Review Checklist: *"✓ No repeated layouts"* — **no qualifier at all.**
- **DESIGN_QA_CHECKLIST** (rank 4): *"✓ No repeated layouts more than twice"*.

Both are bare checklist bullets under "before considering a page complete", so both read as **page-scoped**, and DESIGN_QA reads as a quantified refinement of PART3 rather than a contradiction — a hierarchy. **But you should know that the recommendation we're making is an interpretation of the weaker of the two phrasings**, and that the stricter one carries more authority.

**Why it costs money.** Page-scoped: a section pattern may appear at most twice *on any one page*, and `/services` may reuse the same split layout across its six groups because that is one page's rhythm. Site-scoped: every section on all ~15 routes must be visually distinct from every other, which means bespoke layouts most of the way down. **The delta is roughly 20 engineering days** and it lands squarely in the 22–32 days already budgeted for visuals.

**Decide:** confirm page-scoped (recommended), or fund site-scoped and we re-baseline the estimate.

---

#### OQ-7 — Fund a 5–8 day design spike before Phase 3. **Recommended.**

**The token values do not exist** (§1). This is not a fact gap — it is a design gap, and it is on the critical path:

| Token family | Names given | Values given |
|---|---|---|
| Typography scale | 10 (Display XL → Caption), across **three** documents | **Zero** |
| Radius | 6 (sm → full) | **Zero** |
| Shadows | 3 (sm / md / lg) | **Zero** |
| Z-index | 6 (base → toast) | **Zero** |
| Status colors | 3 (success / warning / danger) | **Zero** |
| Container narrow / wide | 2 | **Zero** (only `default` = `max-w-6xl`) |
| Colors | 12 named in PART10 | **6 light + 6 dark** in PART3 |
| Inverse tokens (dark band) | **0** — nobody named them | **Zero** |

`Design tokens` is a **Phase 0 deliverable** and Phase 1 builds every primitive on top of it. Guessing produces a design system nobody chose, discovered at Phase 11's design QA, when every page is built on it.

**Two asks, different sizes:**

1. **~1 day of a designer, before Phase 0 closes** — to set the token values above, including the five missing inverse tokens (`--bg-inverse`, `--ink-inverse`, `--ink-inverse-muted`, `--line-inverse`, `--focus-ring-inverse`) that PART3's mandatory *"Full-width dark band"* requires and no document defines. **This one is not optional.** Without it Phase 1 is guesswork and DESIGN_QA's "✓ Status colors correct" gate has nothing to check against.
2. **5–8 days of design, before Phase 3** — to design the actual page compositions. The documents specify structure exhaustively and visual design not at all, and 30% of this project is visuals (22–32 days). Building 15 routes' worth of bespoke layout from prose descriptions, without comps, is where the ~15% stall contingency gets spent.

**If (2) is declined:** we build to the documents' structure with a conservative visual language, and accept that Phase 11's design QA will generate rework. Say so now and we will carry it in the estimate rather than discover it. [ENGINEERING DECISION — the sizing is ours; the funding is yours.]

---

### 5b. Facts we cannot invent (blocking, by phase)

**None of these can be answered by engineering.** Each is a factual claim about IndieSoft — a client, an outcome, a date, a channel, a person, a stack. The honesty rule names several of them explicitly. We will not write a plausible version of any row below, and an engineer who finds one of these blank should stop and escalate, not fill it in.

**Several rows may honestly resolve to "nothing to say yet."** That is a legitimate answer, and an important one: it **changes the section list, not the copy.** MASTER_PROMPT provides the escape hatch verbatim — *"If something must be deferred: Omit it cleanly. Document the reason in PROGRESS.md."* An honestly omitted section beats a fabricated one every time.

| # | Fact needed | Blocks | Why it cannot be invented | Honest fallback if unavailable |
|---|---|---|---|---|
| **F1** | **Contact email, phone, address** | Phase 7 (`/contact`), footer, Organization JSON-LD | A contact channel that doesn't work is worse than none. FIGMA's Contact screen requires a "Contact information" block; PART14 audits *"✓ Contact details verified"*. | Ship the contact **form** only; omit the info block; PROGRESS.md records why. JSON-LD omits `contactPoint`. **At least one real channel is needed to launch** — a contact page with no way to reach anyone fails PART14's audit. |
| **F2** | **Social profile URLs / handles** | Footer bottom row, Organization `sameAs`, `twitter:site` meta | Linking a handle you don't own is a live misdirection. Required by PART3, PART4, PART5, FIGMA, CONTENT_DB, PART6 — **not one URL exists in 27 documents.** | Render **zero** social icons (data-driven footer → empty array, no dead UI). Omit `sameAs`. Omit `twitter:site` (Twitter Card still validates without it). Fully clean. |
| **F3** | **Logo assets** (5 variants per PART3: full-colour light/dark, mono black/white, icon-only) | Navbar, favicon, PWA + maskable + apple-touch icons, OG image | **"Logos" is named in the honesty rule.** No asset exists and no document describes the mark's geometry — yet PART3 specifies a clear-space rule keyed to *"the height of the 'I' symbol"*, a symbol nobody has drawn. FIGMA's handoff gate: *"✓ Logo variants available"*. | Wordmark in the brand typeface as an interim navbar mark; favicon/PWA icons generated from it. **This is a stopgap, not a solution** — it blocks the OG image and the icon set at Phase 9. A real mark is needed before launch. |
| **F4** | **Legal entity name, jurisdiction / governing law, registered address, effective dates** | Phase 7 (`/legal/privacy`, `/legal/terms`) | These are legally operative statements. An invented jurisdiction in a Terms of Service is not a placeholder; it is a false representation. | **Partially derivable, and worth saying:** the *substance* of the privacy policy largely follows from the architecture — PART6 says *"Analytics: Not included in v1"*, there is no auth, no database and no cookies, so the honest policy is short and mostly "we don't collect anything". **The entity, jurisdiction and effective date can never be derived.** Fallback: ship the derivable body with the entity/jurisdiction/date slots empty and the route **unpublished** until filled. Do not publish a policy with a guessed entity. |
| **F5** | **Real job openings** (title, description, location, employment type, `datePosted`, `validThrough`) | Phase 6 (`/careers`, `/careers/[slug]`) | Fabricating a role invites real applications for a job that does not exist. PART11: *"Write honestly. Don't promise unrealistic perks."* JobPosting schema demands every field above. | **Build the empty state and ship it.** PART10 specifies the Empty State anatomy and PART11 the tone. `/careers` with an honest "no open roles right now" is a *correct* page. `/careers/[slug]` generates zero static params — a valid dynamic route with no instances. **Likely outcome, and completely fine.** |
| **F6** | **Case study outcomes for Dairy360 and Print360** | Phase 3 (homepage Case Studies); Phase 4 if OQ-1 lands on PART5 | Outcomes are claims about what happened to real users. | **An outcome need not be a number** — this is important and was nearly mis-filed as a conflict with *"no fake metrics"*. *"Dairy360 runs multi-tenant milk collection with SNF/FAT analytics in production"* is an outcome with zero invented statistics, and PART11 asks for *"Concrete outcomes"* and *"Avoid exaggerated claims"* in the same breath. So the bar is low — **but nobody has stated what actually happened.** Fallback: omit the Outcome section; the case study preview still carries Problem/Solution/Architecture/Stack/CTA. |
| **F7** | **Per-product architecture, technology stack, and roadmap** — for each of Dairy360, Print360, Nexora | Phase 4 / Milestone 5 — **all three product pages** | **A roadmap is a public commitment.** PRODUCT_DESIGN_GUIDELINES itself says *"Do not promise dates unless confirmed"*. A fabricated architecture diagram is a technical lie about a shipping product. **PART5 supplies only feature highlights** — no stack, no architecture, no roadmap, for any product. | **Thinly derivable:** Print360 → React Native (PART5, corroborated by CONTENT_DB's "built for Android"). Nothing else. Fallback: drop Architecture, Tech Stack and Roadmap from the product pages and ship the 6-section minimum (Overview, Features, Technology→omit, Roadmap→omit, FAQ, CTA). **This interacts with OQ-1:** choosing PDG's richer 11-section list does not make its extra sections buildable. Decide OQ-1 knowing that ~4 of its sections are fact-blocked. |
| **F8** | **Blog: author identity, publish dates, and source material for 3 titled-but-unwritten articles** | Phase 8 / Milestone 9 | PART5 demands *"400–600 words. Honest. Technical. **No AI filler.**"* PART4 requires *"Author metadata"* — a **real person**. **An agent cannot honestly author a first-person account of engineering work it did not do.** This is not a capability limit; it is what "honest" means. | Omit the blog from v1, or publish only articles a real author writes. `/blog` ships with PART10/PART11's specified empty state. **Related (R8):** PART9 recommends seven categories and three articles exist — most category views will be empty regardless, and "Related Posts" across 3 posts always means "the other two". |
| **F9** | **Is "Why We Chose PostgreSQL + Prisma" even TRUE?** | Phase 8 | **The sharpest finding in the audit, and it is not a writing question.** The title asserts a real decision made by real people. **Its only corroboration anywhere is PART13 — a blueprint for a *future* backend that does not exist in v1.** Dairy360, Print360 and Nexora presumably have real backends; **no document says what they are.** The article may describe an architecture the company has never adopted. Writing it would mean publishing a false claim about your own stack, under a real byline. | **Do not write it until you confirm the premise.** If the products don't run PostgreSQL + Prisma, the correct action is to **delete the title from the content plan** — not to write it about PART13's hypothetical backend. Same test applies to *"Building a Multi-Tenant Dairy ERP"*. |
| **F10** | **FAQ content across 5 categories** (Company, Products, Services, Careers, Support) | Phase 7 (`/contact`), FAQPage JSON-LD, product page FAQs | PART5 mandates the five categories; PART2 reserves `content/faq.ts`; **no Q&A exists.** Answering Support and Company questions truthfully requires real facts: support channels, response times, engagement model, pricing. **FAQPage JSON-LD publishes these answers to search engines as your official position.** | **A small subset is derivable** — questions about the products' existence and stated features, answered from PART5. Most is not. Fallback: ship only the categories with real answers; a 3-question FAQ that is true beats a 20-question FAQ that is invented. Depends on F1 (a Support FAQ needs a support channel). |
| **F11** | **Industries served** | Phase 5 (`/services`) | **Listing industries served implies clients in them, and the honesty rule names clients explicitly.** PART5 requires an *"Industries section at bottom"*; no document names one industry. | **Safe derivable subset: the three product domains only** — dairy, printing/retail, K–12 education — framed as *product domains*, not as clients served. Anything beyond needs owner input. If even that overstates it, omit the section. |
| **F12** | **Founding year** | Footer copyright range, Organization JSON-LD `foundingDate`, `/about` Story | PART14 audits *"✓ Copyright year correct"*, and a `©2019–2026` range needs a real start. A date is a fact. | Render `© {buildYear}` alone (single year, no range) until supplied. Omit `foundingDate` from JSON-LD. Cheap, honest, and reversible in one content edit. |
| **F13** | **Company story, mission/vision substance, team facts** | Phase 7 (`/about`) | PART5 mandates a Story section. A company's origin story is the least inventable thing on this list. | Ship `/about` with only the sections that have real substance. **A short honest About page is not a failure.** |
| **F14** | **Open-source repositories or contributions** | Phase 7 (`/about` Open Source section) | PART5's `/about` mandates an *"Open Source"* section; **no document names a single repo.** | **This one has a tell.** FIGMA_BLUEPRINT's 6-section About list drops Open Source entirely — which *may* be tacit acknowledgement there are none, or may be the generator producing a shorter list (§3). **Do not infer; ask.** If there are no public repos: **drop the section** (per MASTER_PROMPT's omit-cleanly rule) rather than fake it, and note that this **also settles R13** — the About section-list question resolves itself the moment you answer this. |

**Timing.** Issue this questionnaire **at Phase 0**. F1–F4 and F12 are needed by Phases 7–9 — roughly three months out — which sounds comfortable and is not: F3 (logo) has a design lead time, F4 (legal) has a lawyer in the loop, and F9 needs someone to actually check what the products run. **F5, F7, F8, F9 and F14 change section lists**, so late answers cause rework, not just delay. The fallbacks above are what we build if an answer never arrives; they are all honest, and several are the better page.

---

---

## 6. Design token mapping

> **Where the detail lives.** This section is the *mapping* — the contract between design and engineering. The full
> derivation (worked contrast maths, the fluid-type algebra, the complete `globals.css`, and the eight decisions
> made on the owner's behalf) is a standalone artifact that becomes **`DESIGN.md`** in Phase 0, which
> `IMPLEMENTATION_ORDER.md` mandates as a Phase 0 deliverable anyway. Nothing is lost; it is filed where the specs
> already asked for it.

### 6.1 The hole this section closes

This was the plan's single largest gap, and it sits on the critical path: *Design tokens* is a Phase 0 deliverable
and every Phase 1 primitive is built on it. The token documents specify **names exhaustively and values almost not
at all**:

| Token family | Names given | Values given in the specs |
|---|---|---|
| Colours | 12 named across `PART10` | **6 light + 6 dark** (`PART3`) |
| Typography scale | 10 steps, in **three** documents | **Zero.** `PART10` demands each step define font-size / line-height / letter-spacing / weight, then supplies not one number |
| Radius | 6 (sm→full) | **Zero** |
| Shadows | 3 (sm/md/lg) | **Zero** |
| Z-index | 6 (base→toast) | **Zero** — `PART10` says only "Standard scale only" |
| Status colours | 3 (success/warning/danger) | **Zero** — yet `DESIGN_QA_CHECKLIST` gates release on "✓ Status colors correct" |
| Container narrow/wide | 2 | **Zero** (only `default` = `max-w-6xl` is ever valued) |
| Inverse / on-dark set | **0** | **Zero** — and `PART3` mandates a "Full-width dark band" that cannot be built without it |

**This is a design task, not a fact-finding task.** Unlike §5b's fact table, nothing here requires the owner to
*know* anything — it requires someone to *decide*. Every value below is now decided, traceable, and contrast-verified.
Values marked **[SPEC]** come from a document; **[INVENTED]** and **[CORRECTED]** are ours and are listed for review
in `DESIGN.md` §9.

### 6.2 Token architecture — three sets, one contract

1. **Themed set** — `:root` (light), overridden by `.dark`. The bulk of the system.
2. **Inverse set** — **theme-invariant** (identical hexes in both themes). Powers the mandated full-width dark band.
3. **Status set** — themed. Status indicators only (`PART3`: *"Use only for status indicators"*).

Components consume **semantic tokens only**. No raw hex appears in any component — enforced by lint rule F9 (§9a),
whose only exemptions are `src/constants/og-tokens.ts`, `opengraph-image.tsx` and `apple-icon.tsx`, which render
outside the CSS cascade and therefore cannot read a variable.

### 6.3 Colour mapping — token → light → dark → exposure

| Token | Light | Dark | Origin | Tailwind exposure |
|---|---|---|---|---|
| `--bg` | `#F8FAFC` slate-50 | `#020617` slate-950 | **[SPEC]** | `bg-bg` |
| `--bg-subtle` | `#FFFFFF` | `#0F172A` slate-900 | **[SPEC]** | `bg-bg-subtle` |
| `--surface` | `#FFFFFF` | `#0F172A` | **[SPEC]** | `bg-surface` |
| `--surface-elevated` | `#FFFFFF` | `#1E293B` slate-800 | **[INVENTED]** | `bg-surface-elevated` |
| `--surface-hover` | `#F1F5F9` slate-100 | `#1E293B` | **[INVENTED]** | `bg-surface-hover` |
| `--ink` | `#0F172A` | `#F8FAFC` | **[SPEC]** | `text-ink` |
| `--ink-muted` | `#475569` slate-600 | `#94A3B8` slate-400 | **[SPEC]** | `text-ink-muted` |
| `--ink-subtle` | `#64748B` slate-500 | `#94A3B8` *(aliases muted)* | **[INVENTED]** | `text-ink-subtle` — **constrained, see 6.5** |
| `--accent` | `#2563EB` | `#3B82F6` | **[SPEC]** | `text-accent` / `bg-accent` |
| `--accent-hover` | `#1D4ED8` blue-700 | `#60A5FA` blue-400 | **[INVENTED]** | `hover:bg-accent-hover` |
| `--accent-ink` | `#FFFFFF` | `#020617` | **[CORRECTED]** | `text-accent-ink` |
| `--line` | `#E2E8F0` slate-200 | `#334155` slate-700 | **[SPEC]** | `border-line` — **decorative only** |
| `--line-muted` | `#F1F5F9` slate-100 | `#1E293B` slate-800 | **[INVENTED]** | `border-line-muted` |
| `--line-interactive` | `#64748B` slate-500 | `#64748B` slate-500 | **[CORRECTED]** | `border-line-interactive` — **control boundaries** |
| `--focus-ring` | `#2563EB` | `#60A5FA` | **[INVENTED]** | `outline-focus-ring` |

**Inverse set** (identical in both themes — this is deliberate, see 6.6):

| Token | Value | Contrast |
|---|---|---|
| `--bg-inverse` | `#0F172A` slate-900 | 17.06:1 vs the light page; 1.13:1 vs the dark page |
| `--ink-inverse` | `#F8FAFC` | 17.06:1 ✓ |
| `--ink-inverse-muted` | `#94A3B8` | 6.96:1 ✓ |
| `--line-inverse` | `#334155` | decorative (exempt from 1.4.11) |
| `--focus-ring-inverse` | `#60A5FA` | 7.02:1 ✓ |
| `--accent-inverse` | `#3B82F6` | 4.85:1 ✓ |
| `--accent-ink-inverse` | `#020617` | 5.48:1 ✓ |

**Status set** — all hexes **[INVENTED]**; `PART7` forbids relying on colour alone, so each ships paired with a
Lucide icon and a text label and is therefore held to the **4.5:1 text threshold, not 3:1**:

| Token | Light | Dark |
|---|---|---|
| `--success` / `--success-subtle` | `#047857` emerald-700 / `#ECFDF5` | `#34D399` emerald-400 / `#022C22` |
| `--warning` / `--warning-subtle` | `#B45309` amber-700 / `#FFFBEB` | `#FBBF24` amber-400 / `#451A03` |
| `--danger` / `--danger-subtle` | `#B91C1C` red-700 / `#FEF2F2` | `#F87171` red-400 / `#450A0A` |

### 6.4 Contrast audit — 10 failures found, all fixed, 79 shipping pairs pass

Every pair was computed with the WCAG relative-luminance formula, not estimated, and **independently reproduced
with a second implementation** before adoption. The script (`scripts/contrast.js`) ships in the repo and runs in CI —
the audit is only true until someone edits a hex.

**The finding that matters most: the dark primary button, built the obvious way, fails AA.**

```
white   #FFFFFF on --accent #3B82F6  →  3.68:1   FAIL   (needs 4.5)
slate-50 #F8FAFC on --accent #3B82F6 →  3.52:1   FAIL
#020617          on --accent #3B82F6 →  5.48:1   PASS   ← the fix
```

`PART3` mandates `--accent: #3B82F6` in dark. Every instinct says a white label. White fails. The fix — `--accent-ink:
#020617`, i.e. **near-black on bright blue** — is chosen over the alternative (keep white, darken the fill to blue-600)
because it **preserves the spec's mandated accent exactly** rather than silently overriding it, and because
dark-on-bright-accent is precisely the Linear/Raycast/Vercel dark-mode button that `PART3` names as the reference tier.

| # | Theme | Pair | Was | Ratio | Corrected to | Now |
|---|---|---|---|---|---|---|
| 1 | dark | `--accent-ink` on `--accent` | `#FFFFFF` | **3.68 ✗** | `#020617` | **5.48 ✓** |
| 2 | light | `--line-interactive` on `--surface` | slate-300 | **1.48 ✗** | slate-500 | **4.76 ✓** |
| 3 | dark | `--line-interactive` on `--surface` | slate-600 | **2.36 ✗** | slate-500 | **3.75 ✓** |
| 4 | light | `--success` on `--bg` | emerald-600 | **3.60 ✗** | emerald-700 | **5.24 ✓** |
| 5 | light | `--warning` on `--bg` | amber-600 | **3.04 ✗** | amber-700 | **4.80 ✓** |
| 6 | light | `--danger` on `--surface-hover` | red-600 | **4.41 ✗** | red-700 | **5.91 ✓** |
| 7 | dark | `--ink-subtle` on `--surface` | slate-500 | **3.75 ✗** | alias `--ink-muted` | **6.96 ✓** |
| 8 | inverse | link on the dark band | `#2563EB` | **3.45 ✗** | `--accent-inverse` | **4.85 ✓** |
| 9 | inverse | CTA label in the band | `#FFFFFF` | **3.68 ✗** | `--accent-ink-inverse` | **5.48 ✓** |
| 10 | both | focus ring **on** `--accent` | ring = accent | **1.00 ✗** | `outline-offset: 2px` | **4.94 / 7.93 ✓** |

**Every value the specs actually supplied passes.** All ten failures were in the blanks — which is the strongest
possible argument that filling those blanks was the right Phase 0 investment.

Two findings deserve singling out:

- **#2/#3 — the borders nobody checks.** slate-300 on white is 1.48:1; slate-200 on slate-50 is 1.18:1. These are
  the borders every polished marketing site uses, and **as input borders they fail WCAG 1.4.11** — the boundary of a
  control is what tells a low-vision user the control exists. The system therefore splits borders **by duty**, which
  is what `DESIGN_TOKEN_REFERENCE`'s *Default / Muted / Interactive / Focus* was already reaching for: `--line` stays
  slate-200 for **decorative** rules (card edges, dividers — genuinely exempt from 1.4.11), while `--line-interactive`
  is slate-500 for **control boundaries**. `#64748B` is the only slate step clearing 3:1 against *both* `#FFFFFF`
  (4.76:1) and `#0F172A` (3.75:1) — one value, both themes, no override. **Owner-visible consequence:** resting input
  borders are visibly darker than Stripe/Linear. That is the compliance cost. The honest route to the lighter look is
  a documented 1.4.11 exception, not a quietly lighter token.
- **#10 — the ring that vanishes.** A `#2563EB` ring on a `#2563EB` button is **1.00:1**: invisible, in both themes.
  Fixed globally with `outline-offset: 2px`, which lifts the ring onto `--bg`. This is why the focus ring is set via
  `outline` + `outline-offset` and **never** an inset `box-shadow`/`ring`.

### 6.5 `--ink-subtle` — shipped, but constrained

A third text tier is **geometrically impossible** in dark mode. Proof: for 4.5:1 against `--surface` (`#0F172A`,
L = 0.00883) a foreground needs L ≥ 0.2147. slate-500 = 0.1706 → 3.75:1 ✗. slate-400 = 0.3595 → 6.96:1 ✓ — but
slate-400 *is* `--ink-muted`. Tailwind has no step between them. Anything subtle enough to sit below `--ink-muted`
fails AA on the spec's own mandated backgrounds.

The token ships aliased to `--ink-muted` in dark, with a hard contract: permitted at Small (14px)+ on `--bg`,
`--bg-subtle`, `--surface` only; forbidden on `--surface-hover` (4.34:1) and at Caption size in dark. **Tertiary
hierarchy in dark comes from size and weight, not colour.** This is the most reviewable decision in the token set —
`DESIGN.md` §9 recommends deleting it.

### 6.6 The inverse set closes a hole no document noticed

`PART3` mandates a **"Full-width dark band"** layout pattern and `FIGMA_BLUEPRINT` puts the Careers CTA in one. A
dark band needs **light ink on dark surface inside the light theme** — and no document defines a single inverse
token. Phase 3 cannot ship the homepage without them.

The band is `slate-900` in **both** themes, and that invariance is the design, not a shortcut: in light it reads as a
hard inversion (17.06:1 of separation — the drama is the point); in dark it reads as a *raised* band (1.13:1 — still
visible, now reading as elevation). Setting `--bg-inverse: #020617` instead would make the band **invisible in dark
mode** (1.00:1 against its own page). That is the trap avoided.

`--accent-inverse` and `--accent-ink-inverse` are not sprawl — they are forced: `--accent` `#2563EB` on the band is
**3.45:1 and fails**, so every link in a light-theme dark band would fail without them.

**The payoff:** the band is *one class that re-points the tokens* (`.surface-inverse`). Buttons, links, inputs and
focus rings inside it become band-correct with **zero component changes and zero `dark:` variants**. That is the
entire argument for semantic tokens, cashed out.

### 6.7 Typography — all 40 values [INVENTED]

Families **[SPEC]**: Space Grotesk (display, 500/700) · Inter (body/UI, 400/500/600). No others.

| Step | Family | Weight | Mobile (320) | Desktop (1536) | Line-height | Tracking |
|---|---|---|---|---|---|---|
| Display XL | Space Grotesk | 700 | 40px | 72px | 1.05 | −0.03em |
| Display L | Space Grotesk | 700 | 32px | 56px | 1.1 | −0.025em |
| H1 | Space Grotesk | 700 | 30px | 48px | 1.15 | −0.02em |
| H2 | Space Grotesk | 700 | 24px | 36px | 1.2 | −0.015em |
| H3 | Space Grotesk | 500 | 20px | 24px | 1.3 | −0.01em |
| H4 | Space Grotesk | 500 | 18px | 20px | 1.4 | −0.005em |
| Body Large | Inter | 400 | 18px | 20px | 1.6 | −0.01em |
| **Body** | Inter | 400 | **16px** | **16px** | 1.65 | 0 |
| Small | Inter | 400 | 14px | 14px | 1.55 | 0.005em |
| Caption | Inter | 500 | 12px | 12px | 1.45 | 0.01em |

Four decisions worth knowing:

- **Space Grotesk needs negative tracking at display sizes.** It carries generous sidebearings drawn for text sizes;
  at 48px+ they read gappy and amateur. Progressive tightening (−0.03em → −0.005em) is the single highest-leverage
  detail separating a Stripe-grade headline from a default one. **Inter needs the opposite** — positive tracking at
  14px and below.
- **Fluid via `clamp()` with a `rem` intercept**, not pure `vw`. A pure-`vw` scale fails **WCAG 1.4.4 (Resize Text)**
  because it stops responding to browser zoom.
- **Body is deliberately not fluid.** 16px everywhere: below 16px iOS Safari force-zooms on input focus, and 16px is
  already correct at desktop — scaling it up only lengthens the measure past comfortable.
- **The weight split gives the mandated 500 a real job.** Display/H1/H2 at 700; H3/H4 at 500.

### 6.8 Spacing, radius, elevation, z-index, motion

**Spacing** — `PART10` (Tailwind steps 0–32) and `DESIGN_TOKEN_REFERENCE` (px, 4–112) are **the same scale in
different units**, not a conflict: step × 4px = px. Permitted set: `0 1 2 3 4 6 8 10 12 16 20 24 28 32`. Under
Tailwind v4 this needs `--spacing: initial` plus explicit steps, or v4's dynamic scale silently generates `p-7` and
defeats `PART10`'s "No arbitrary spacing".

**Radius** [INVENTED], anchored to Tailwind v3 defaults for traceability: `sm` 4px (badges) · `md` 6px (**buttons,
inputs**) · `lg` 8px (**cards**) · `xl` 12px (panels, drawer) · `2xl` 16px (hero panels, mockups) · `full`.
6px buttons / 8px cards is the Stripe–Linear register; above ~12px reads consumer-app, below ~4px reads brutalist.

**Elevation — the naming mismatch resolved.** `DESIGN_TOKEN_REFERENCE` names **four** roles; `PART3` mandates
**"Three presets only"**. This is not a missing fourth shadow: `surface` is elevation level **0**, a flat
border-defined surface with no shadow. Four roles = 1 no-shadow + 3 shadows. The counts reconcile exactly.

| Role | Shadow | Component |
|---|---|---|
| surface | *none* | flat cards, sections, inputs |
| raised | `shadow-sm` | interactive card hover, navbar on scroll |
| overlay | `shadow-md` | dropdown, popover, mobile drawer |
| modal | `shadow-lg` | dialog |

**Dark mode cannot cast a shadow on near-black.** So `raised` → `none` in dark, and elevation is expressed by the
surface ramp plus a border (`#020617` page → `#0F172A` card → `#1E293B` overlay); only `overlay`/`modal`, which float
*over* content, keep shadows (pure black, high alpha). **Component consequence:** `hover:shadow-md` on a card is
wrong — it would pop an overlay shadow onto a card in dark. Card hover is `--surface` → `--surface-hover` plus
`--line` → `--line-interactive`, which is exactly what `ANIMATION_SYSTEM` specifies ("Slight elevation, Border
emphasis"), works in both themes with no `dark:` variant, and respects `PART7`'s ban on animating `box-shadow`.

**Z-index** [INVENTED]: `base` 0 · `dropdown` 10 · `sticky` 20 · `overlay` 30 · `modal` 40 · `toast` 50.

**Motion** [SPEC]: 150 / 200 / 300 / 400ms; ease-out (entrance), ease-in-out (UI), linear (progress). `PART3`'s
"150–300ms" is stale prose — four documents define the 400 token (§7 Errata).

**Container**: `narrow` 768px (prose, legal, blog body) · `default` **1152px** (`max-w-6xl`) · `wide` 1280px.
`FIGMA_BLUEPRINT`'s *"Max width: 1200px (max-w-6xl)"* is an arithmetic error — `max-w-6xl` is 72rem = **1152px**
(§7 Errata). The Figma grid needs redrawing at 74px columns.

### 6.9 Tailwind v4 — the version call (ADR-007) [ENGINEERING DECISION]

**Recommendation: Tailwind v4 (4.3.2), CSS-first, no `tailwind.config.ts`.**

The documents never name a version, and `TAILWIND_THEME_BLUEPRINT` implies a config file. The decisive argument is
not that `create-next-app` ships v4 — it is this: `DESIGN_TOKEN_REFERENCE` mandates a `:root`/`.dark` CSS-variable
structure **and** Tailwind utilities mapped onto those tokens. Under v3 that is **two places tokens live, hand-synced
for ten years**. v4's `@theme inline` maps utilities onto the same `:root` variables, so the second home disappears.
That is literally `TAILWIND_THEME_BLUEPRINT`'s closing line — *"the configuration should reinforce the design system
rather than become a second design system"*. **v3 structurally guarantees the second design system the blueprint
forbids.**

Costs, stated honestly:

- **Browser floor rises to Safari 16.4+** (v4 requires `@property` and `color-mix()`). Acceptable for a 2026 marketing
  site; it is a real narrowing and belongs in the ADR.
- **Dark mode needs an explicit variant** — v4 defaults to `prefers-color-scheme`, and `next-themes` drives a class:
  ```css
  @custom-variant dark (&:where(.dark, .dark *));
  ```
  (`@custom-variant` *defines*; `@variant` *applies* — the two are commonly confused.)
- **v4's dynamic spacing** must be closed with `--spacing: initial` or `PART10`'s "no arbitrary spacing" is
  unenforceable. Flagged to verify against 4.3 at install.

### 6.10 Residual risks

- **`--accent` at 4.94:1 on `--bg` is the tightest margin in the system.** `#2563EB` cannot go one step lighter and
  `--bg` cannot go one step darker without breaking AA on link text. **Freeze both.** Add to `DESIGN_QA_CHECKLIST`.
- **Two pairs are physically unfixable** and are enforced *structurally* — via `.surface-inverse` and
  `.dark .surface-elevated` re-pointing tokens — rather than by documentation. If someone hand-rolls an elevated dark
  panel bypassing those classes, `--accent` silently drops to 3.98:1. **The mandatory kitchen sink (`PART4`) is where
  this gets caught**, which is a concrete argument for building it in Phase 1 as specified.
- **`scripts/contrast.js` must run in CI.** `DESIGN_QA_CHECKLIST`'s "WCAG AA contrast" line is unenforceable by human
  review, and the audit expires the moment someone edits a hex.
- **Out of scope here, flagged:** component-level tokens (button heights — `md` should be 44px to meet the touch
  target natively; card padding per variant) land in Phase 1 once primitives exist; logo colour variants
  ([OWNER INPUT REQUIRED], `PART3` names five with no values); the Prose/typography mapping; and the
  dashboard-preview chart palette, which `PART3` mandates as handcrafted CSS but for which **no document specifies a
  single data-visualisation colour**.

---

## 7. Errata — one docs PR

Spec text that is **wrong**, not conflicting. No decision required; these are corrections. Land as a single documentation PR.

**Two must land before their phase or they cost rework:** the endpoint contract before Phase 9 (INTEGRATION.md would otherwise ship self-contradictory), and the legal-routes phase assignment before Phase 7.

| # | Document | Wrong text | Correction | Why |
|---|---|---|---|---|
| E1 | PART6, PART8 | `/api/contact`, `/api/careers/apply`, `/api/blog`; `jobId` in the apply payload | `/api/v1/contact`, `/api/v1/posts`, `/api/v1/careers/:slug/apply` with `phone`; no `jobId` | **PART13 is the contract document** — *"defines the contracts between the frontend and the future backend"* — and wins on subject-matter authority. Three divergences: version prefix, resource name (`blog` vs `posts`), and a **structurally different** apply contract. Documentation-only in v1, but **land before Phase 9**. |
| E2 | PART3 | *"Fast and subtle. 150–300ms."* | Match the token set: 150 / 200 / 300 / **400**ms | Stale prose, 4–1 against: PART7 (*"Use only these durations: 150ms, 200ms, 300ms, 400ms"*), PART10, ANIMATION_SYSTEM (*"Slow: 400ms"*), TAILWIND_THEME_BLUEPRINT. **DESIGN_QA audits "✓ Uses approved durations" without saying which list is approved** — this erratum is what makes that gate executable. |
| E3 | DESIGN_TOKEN_REFERENCE | Spacing as pixels: `4 8 12 16 **20** 24 32 40 48 64 80 112` | Restate in PART10's Tailwind steps: `0 1 2 3 4 6 8 10 12 16 20 24 28 32` | **The sets genuinely differ, and both docs ban arbitrary spacing** — so the mismatch produces false lint/QA failures. DTR permits **20px (step-5)** which PART10 excludes; PART10 permits 96px and 128px which DTR omits. PART10 *is* the token spec; DTR is downstream. |
| E4 | DESIGN_TOKEN_REFERENCE | Four elevation tokens (`surface`/`raised`/`overlay`/`modal`) presented as a parallel system to PART3's three shadows | Document the mapping (ADR-011). These are **roles**, not a fourth shadow. | Two incompatible naming systems for one thing. An implementer cannot know whether to emit `shadow-sm` or `--elevation-raised`. |
| E5 | FIGMA_BLUEPRINT | *"Max width: 1200px (max-w-6xl)"* | *"Max width: 1152px (max-w-6xl)"* | **The two halves of one line contradict each other.** `max-w-6xl` = 72rem = **1152px**; 1200px is a custom token and `max-w-7xl` is 1280px. 3–1 against (PART3, PART4, TAILWIND all say `max-w-6xl` with no pixel claim). Left unfixed: a designer builds a 1200px grid, an engineer ships `max-w-6xl`, **every column measurement is 48px out.** |
| E6 | PART3 (Navigation), PART5, CONTENT_DATABASE_TEMPLATE | Title Case CTAs: *"CTA: Start a Project"*, *"Explore Products"*, *"View Roadmap"* | Sentence case: *"Start a project"*, *"Explore products"*, *"View roadmap"* | **PART3 contradicts itself** — its Copywriting section says *"Sentence case."* and gives *"Good: Explore products / Start a project"*, and its own Navigation section then violates it. PART11 (the brand voice authority) lists every CTA in sentence case. The rule wins over incidental usage. **Blast radius: four documents, including the one that declares itself the editorial source of truth** — and CONTENT_DB is the file an implementer copies verbatim into `src/content`. Left unfixed it propagates silently to every button on the site. |
| E7 | PART2 | *"Client Components **only** for: Theme toggle, Mobile navigation, Contact form, Apply form, Motion wrappers."* | Reword as illustrative; point to PART7's Server vs Client Decision Tree. | That *"only"* is exhaustive language, and PART4 mandates components absent from the list that **cannot** be Server Components: Scroll Progress (scroll listeners — PART8 even names `useScrollProgress`), and `error.tsx`, which **Next.js requires to be a client component** because it takes a `reset()` handler. PART7 has an actual decision tree and it admits them; PART2's list is prose. *(FAQ Accordion is **not** an example here — ADR-004 keeps it a Server Component.)* |
| E8 | PART5 | *"# Footer / **Columns** / Company / Products / Services / Resources / Legal"* | *"Contains"*, per PART4's phrasing — or restate as four columns per OQ-2. | The word *"Columns"* is the **only** thing OQ-2's four-column resolution leaves unmet. Fix it and PART3, PART4, PART5, FIGMA and CONTENT_DB all agree. **Pending OQ-2.** |
| E9 | PART1 | *"Framer Motion (limited)"* in the technology stack | Remove. | **Pending OQ-3 sign-off.** A stack list that names a dependency the project does not install will mislead every future reader — and PART1 is the first document anyone opens. |
| E10 | GITHUB_ISSUE_TEMPLATES | *"# Milestone Mapping"* lists **10**: Foundation, Design System, Homepage, Products, Services, Careers, Blog, SEO & PWA, Performance, Production | List **13**, matching GITHUB_PROJECT_ROADMAP | GITHUB_PROJECT_ROADMAP defines Milestones 1–13. The templates' mapping **silently drops three**: **Marketing Shell** (M3), **About & Contact** (M8) and **Accessibility** (M11). An issue filed against the template's list cannot be assigned to three real milestones — including the one that owns the global footer. |
| E11 | PART5 (Careers CTA) | *"Buttons / View careers / **Internships**"* | Target `/careers#internships`. Add the anchor id to the Careers page's Internships section in Phase 6. | **`Internships` is a button with no destination.** `View careers` → `/careers`. `Internships` → **nothing**: PART1's route map has no `/careers/internships`, and MASTER_PROMPT says *"Do not invent extra pages"*. PART5's Careers landing **does** list *"Internships"* as a section, so an anchor is the only legal target. This is MASTER_PROMPT's *"Never leave broken placeholders"* and it bites in **Phase 3** (homepage), **three phases before `/careers` exists** — the same cross-phase dead-link trap as the footer's Legal column. **Same fix: drive the CTA from `src/content/cta.ts` and render the button only when its target exists.** |

**Also worth fixing, lower priority:** PART1's 9 services vs CONTENT_DB's 8 (reconcile the flat lists; PART5's six groups are what render, so nothing breaks); CONTENT_DATABASE_TEMPLATE needs an explicit precedence line, since it declares itself *"the editorial source of truth"* while PART3, PART5 and PART11 all carry copy strings and no tiebreak is stated (this is the root cause of E6); PART1/MASTER_PROMPT/PART6's *"installable PWA without a service worker"* claim, which is **factually wrong** — Chromium's install criteria require a manifest **plus** a service worker with a fetch handler, so what ships is a shortcut, not an install (iOS Safari's Add to Home Screen works without one). Reword to "manifest-ready", or ship a minimal no-op SW — but that contradicts *"No service worker in v1"* and is therefore an owner call, not an erratum. Flagged here rather than in §5a because "manifest-ready" costs nothing and is honest.

---

---

## 8. Repository structure

This tree is the reconciliation of three documents that each describe the repository from a different angle: **PART2** (the `src/` layout and the type/content/lib layering), **PART4** (the component categories and the mandatory kitchen sink), and **REPOSITORY_BOOTSTRAP_CHECKLIST** (the root files, the `public/` tree, the scripts and the First Commit Checklist). Where they overlap they agree; where they drift, the filename rulings in CRITIQUE §4.7 decide, and each such entry is annotated below.

Three structural decisions are already settled and are simply implemented here rather than re-argued:

- **`app/` is flat. There is no `app/(marketing)/` route group** (ADR-001). PART2 draws the group as an empty sibling of `about/`, `blog/`, `careers/` … with `layout.tsx` and `page.tsx` at the `app/` root, so in PART2's own diagram the group contains nothing and emits nothing. The obvious "repair" — adding `app/(marketing)/page.tsx` while `app/page.tsx` exists — is a hard build failure (two files resolving to `/`). REPOSITORY_BOOTSTRAP_CHECKLIST's folder skeleton shows a bare `app/`.
- **Form controls live in `components/forms/`, not `components/ui/`** (CRITIQUE §4.5). PART4's directory listing is the subject matter; PART2's "reusable primitives" sentence is prose making a different point.
- **There is no `components/ui/motion/` directory.** Framer Motion is dropped (CRITIQUE §4.2), so reveal and hero entrance are CSS `@keyframes` plus one ~15-line `use-reveal` hook. `hero-entrance.tsx` disappears entirely — the hero animates from a class in `globals.css` with no wrapper component at all.

### 8.1 Root

```text
indiesoft-website/                  # repo name per REPOSITORY_BOOTSTRAP_CHECKLIST
├── .editorconfig                   # ┐ REPOSITORY_BOOTSTRAP_CHECKLIST "# Required Files".
├── .gitattributes                  # │ .gitattributes: `* text=eol=lf` — the team is on Windows
├── .gitignore                      # │ (env: win32) and CRLF in the repo breaks nothing until it
├── .npmrc                          # │ breaks CI diffs. .npmrc: `save-exact=true`, enforcing
├── .prettierignore                 # ┘ BOOTSTRAP's "Pin package versions. Do not use 'latest'."
├── .env.example                    # BOOTSTRAP: "Create .env.example. Document every variable."
│                                   #   v1 has exactly one: NEXT_PUBLIC_SITE_URL (PART13 env list).
│                                   #   Value is [OWNER INPUT REQUIRED] — no document names a domain.
├── LICENSE                         # BOOTSTRAP required file. Choice is [OWNER INPUT REQUIRED] —
│                                   #   a permanent legal decision about a public repo (CRITIQUE §2.6).
│                                   #   Phase 0 blocker on the First Commit Checklist.
├── README.md                       # ┐ PART1 "Deliverables" + PART8 "# Documentation".
├── DESIGN.md                       # │ The four mandated docs. See §8.6 for required contents —
├── PROGRESS.md                     # │ they are deliverables with defined scope, not placeholders.
├── INTEGRATION.md                  # ┘
├── CHANGELOG.md                    # PART8: "CHANGELOG.md (future)" — created at the v1.0.0 tag, not before.
├── package.json                    # scripts per BOOTSTRAP: dev, build, start, lint, typecheck, format (optional)
├── package-lock.json               # committed; npm 10.9.8 local
├── tsconfig.json                   # BOOTSTRAP required. strict: true (PART8). paths: { "@/*": ["./src/*"] }
├── next.config.ts                  # BOOTSTRAP required. TypeScript, not .mjs — BOOTSTRAP names `next.config.ts`
├── postcss.config.mjs              # `@tailwindcss/postcss` only (Tailwind v4 has no autoprefixer step)
├── eslint.config.mjs               # BOOTSTRAP names "eslint.config.js"; flat config in ESM requires .mjs
│                                   #   unless package.json sets type:module. Same file, ESM extension.
│                                   #   Carries the layer rule from §9a. PART8: "No eslint-disable."
├── .prettierrc                     # BOOTSTRAP lists .prettierignore as required, which implies a config
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── feature_request.md      # ┐
│   │   ├── bug_report.md           # │ GITHUB_ISSUE_TEMPLATES.md, copied 1:1
│   │   ├── documentation.md        # │
│   │   └── design_review.md        # ┘
│   ├── PULL_REQUEST_TEMPLATE.md    # GITHUB_ISSUE_TEMPLATES.md
│   └── workflows/
│       └── ci.yml                  # BOOTSTRAP "CI Pipeline (Future)": install → lint → typecheck → build.
│                                   #   Node 22.22.3 (matches local). Add now: it costs an hour and
│                                   #   PART8's standards are unenforceable without it.
├── docs/
│   └── … the 27 specification .md files …   # BOOTSTRAP First Commit: "Documentation imported"
├── public/
│   ├── logo/                       # PART3 "# Logo Usage" — five variants. All five are
│   │   ├── logo-light.svg          #   [OWNER INPUT REQUIRED]: no logo asset exists in any document,
│   │   ├── logo-dark.svg           #   and PART2 forbids inventing brand artwork. Until supplied,
│   │   ├── logo-mono-black.svg     #   the navbar renders the wordmark as styled text (Space Grotesk
│   │   ├── logo-mono-white.svg     #   700) — an honest placeholder, not a fake mark.
│   │   └── logo-icon.svg           # PART3: icon-only mark for favicon / PWA / social avatar
│   └── icons/                      # PART6 "# Manifest". The ONLY rasters in the repo (CRITIQUE §2.2).
│       ├── icon-192.png            #   Referenced from manifest.ts by URL — never through next/image.
│       ├── icon-512.png            #   Derived from logo-icon.svg once it exists.
│       └── icon-maskable-512.png   #   purpose: "maskable", 20% safe-zone padding.
└── src/                            # §8.2–§8.5
```

`public/` has no `favicon.ico`, no `robots.txt` and no `sitemap.xml`: all three are produced by App Router file conventions (`app/icon.svg`, `app/robots.ts`, `app/sitemap.ts`) and a static duplicate would silently win over the generated one.

### 8.2 `src/app/`

Enumerated in full in §10. Summarised here only as a directory:

```text
src/app/                            # PART2 tree; flat, no route group (ADR-001)
├── layout.tsx  page.tsx  loading.tsx  error.tsx  global-error.tsx  not-found.tsx
├── sitemap.ts  robots.ts  manifest.ts  icon.svg  apple-icon.tsx  opengraph-image.tsx
├── favicon.ico                     # App Router convention — legacy fallback for crawlers and old
│                                   #   browsers that ignore icon.svg. Derived from the same mark.
│                                   #   §8.5 bans it from public/, not from app/: the app/ file IS the
│                                   #   generated-convention route, so nothing is shadowed.
├── about/  blog/  careers/  contact/  legal/  products/  services/
└── dev/kitchen-sink/               # PART4: "This page is mandatory."
```

There is no `src/app/api/`. MASTER_PROMPT: *"No Express. No database."* PART6 reserves `/api/*` in robots for a future that v1 does not build.

```text
src/assets/                         # build-time inputs. NOT public/ — nothing here is served.
└── fonts/
    └── SpaceGrotesk-Bold.ttf       # Satori (the ImageResponse renderer) needs the raw font BYTES at
                                    #   build time — `new URL('../../../assets/fonts/…', import.meta.url)`
                                    #   + fs.readFile. next/font cannot supply them: it emits CSS and
                                    #   hashed URLs, not an ArrayBuffer. In public/ the file would also be
                                    #   downloadable by visitors for no reason. Consumed by
                                    #   opengraph-image.tsx and apple-icon.tsx only (§10.1).
```

### 8.3 `src/components/` — exactly the seven declared categories

PART2 and PART4 both declare seven: `ui, layout, marketing, forms, products, careers, blog`. No eighth is introduced (PART12: *"Avoid creating duplicates"*). PART4's "Utility Components" bucket (Theme Toggle, Skip Link, Scroll Progress, JsonLd, Visually Hidden) is not one of the seven, so it lands in `ui/` — with two exceptions. The theme **provider** goes to `layout/`, because IMPLEMENTATION_ORDER Phase 2 and ROADMAP M3 group it with the application shell. `Breadcrumb` also goes to `layout/`: PART4 scopes it to *"nested routes"* — it is site chrome that a route slots in, not a content primitive.

**This tree is generated from the component inventory in §12, which is authoritative.** §12 is the inventory section — it carries the props, the S/C column and the reuse map, and its collapses (three "careers components" that are really `Timeline` + `FeatureGrid` + `ApplyForm`) are direct PART4 citations. Where this section previously drew a file §12 does not list, §12 wins and the file is gone. Every deletion is recorded in §12.12 with its reason, not silently dropped.

```text
src/components/
├── ui/                              # PART2 "Reusable primitives" + PART4 "# Core UI Primitives"
│   ├── container.tsx                # props: size (default|narrow|wide), as. default = max-w-6xl = 1152px
│   ├── section.tsx                  # props: background, padding, id, className [PART4]
│   ├── heading.tsx                  # props: level, eyebrow, subtitle, align [PART4]
│   ├── button.tsx                   # primary|secondary|ghost|link × sm|md|lg. Renders <button> or <a>;
│   │                                #   SERVER — a caller needing onClick is itself the client component.
│   ├── icon-button.tsx              # PART10 "Icon Button". Required `label` → PART7 "Every icon-only
│   │                                #   control: aria-label". Used by ThemeToggle, MobileDrawer, PreviewTopbar.
│   ├── badge.tsx                    # PART4: product status | blog category | technology tag
│   ├── card.tsx                     # outlined | elevated | subtle. The one place the elevation mapping lives.
│   ├── divider.tsx                  # horizontal + vertical. Added per CRITIQUE §5 "Missing Phase 1 primitives"
│   ├── prose.tsx                    # blog, legal, long-form. Wraps the blog block renderer (§12.7).
│   ├── feature-list.tsx             # items + icon; variant feature|checklist. PART10 Lists.
│   ├── skeleton.tsx                 # PART7: "Prefer skeletons over spinners."
│   ├── empty-state.tsx              # PART10 "# Empty States" — SVG illustration, title, description, action
│   ├── error-state.tsx              # PART10 "# Error States" — message, retry, support link
│   ├── skip-link.tsx                # PART4 Utility. SERVER. href="#main" (§10.1).
│   ├── visually-hidden.tsx          # PART4 Utility. SERVER.
│   ├── scroll-progress.tsx          # PART4 Utility. "use client" — use-scroll-progress. Blog detail only.
│   ├── json-ld.tsx                  # PART6: "Create reusable JsonLd component". SERVER. Prop is `schema:
│   │                                #   JsonLdSchema` — never `data`, never `object`. Renders the serialized
│   │                                #   string as <script> CHILDREN. No dangerouslySetInnerHTML.
│   ├── theme-toggle.tsx             # "use client". The one sanctioned use-mounted call site (PART7).
│   ├── reveal.tsx                   # "use client". ~15 lines: use-reveal (IntersectionObserver) toggles
│   │                                #   a data-attribute; the animation itself is CSS. Wraps SERVER children
│   │                                #   via a children slot — same pattern as StickyHeader, so the revealed
│   │                                #   subtree stays server-rendered. Client slot 9 of 9 (§13.5).
│   └── noscript-notice.tsx          # PART4 "NoScript Notice (optional)" — OPTIONAL. Build only if PART7's
│                                    #   JS-disabled pass surfaces a real need; otherwise omit cleanly.
│   # NOT built: table.tsx — PART10 "Tables: Future-ready styling"; no v1 route renders a data table (§12.12).
├── layout/
│   ├── theme-provider.tsx           # "use client". next-themes. IMPL_ORDER Phase 2 / ROADMAP M3.
│   ├── navbar.tsx                   # SERVER shell. The scroll read lives in sticky-header.tsx, not here.
│   ├── nav-links.tsx                # "use client" (usePathname → PART4 "Active link").
│   │                                #   [CRITIQUE §4.7: not nav-link.tsx]
│   ├── sticky-header.tsx            # "use client". PART3: "Sticky transparent → solid on scroll."
│   │                                #   Children-slot wrapper: toggles a class, nav content stays server.
│   ├── mobile-drawer.tsx            # "use client". PART10 focus trap + Escape.
│   │                                #   [CRITIQUE §4.7: not mobile-nav.tsx]
│   ├── footer.tsx                   # SERVER. Data-driven from content/navigation.ts (CRITIQUE §3.1).
│   │                                #   FOUR columns — Company / Products / Resources / Legal, /services
│   │                                #   inside Company (ADR-016). Renders "© {foundedYear}–{buildYear}".
│   │                                #   Does NOT export revalidate.
│   ├── footer-column.tsx            # SERVER. title + links. ×4.
│   └── breadcrumb.tsx               # PART4: "Only on nested routes." SERVER. Emits BreadcrumbList JSON-LD
│                                    #   via JsonLd. Chrome, not a content primitive — hence layout/.
├── marketing/
│   ├── hero.tsx                     # SERVER. Entrance is a CSS class; the H1 is in the SSR HTML.
│   │                                #   Reused by NINE routes; badge + visual slots prevent a second hero.
│   ├── ecosystem-visualization.tsx  # SERVER. PART3 Signature Element, SVG+CSS. [CRITIQUE §4.7]
│   ├── ecosystem-node.tsx           # SERVER. Extracted to keep the parent under PART2's ~300-line rule.
│   ├── feature-grid.tsx             # "Alternating layouts. Avoid repetitive grids." PART4's "Benefits Grid"
│   │                                #   IS this component (§12.8).
│   ├── alternating-sections.tsx     # PART3 "Alternating content blocks"; FIGMA six service groups.
│   ├── editorial-two-column.tsx     # PART3 "Editorial two-column"; FIGMA "Why IndieSoft".
│   ├── timeline.tsx                 # PART4: "Accessible ordered list." THREE sites: home process,
│   │                                #   careers hiring, careers/[slug] application.
│   ├── cta-banner.tsx               # PART4: "No page-specific copy." content: CtaBannerContent
│   │                                #   = { id, title, description?, actions }. 7+ sites.
│   ├── faq-accordion.tsx            # SERVER. Native <details>/<summary>, grid-template-rows 0fr→1fr.
│   │                                #   <summary> is the FIRST child; the <h3> goes INSIDE it (§20 A-6).
│   │                                #   (CRITIQUE §4.3 — the deviation from PART7's "avoid animating
│   │                                #   height" is recorded in DESIGN.md, not committed silently.)
│   └── anchor-nav.tsx               # SERVER. Plain <a href="#id">, zero JS, no scroll-spy. /services only.
│   # NOT built: why-indiesoft.tsx, industries.tsx — both are FeatureGrid / EditorialTwoColumn
│   #   compositions the route assembles (§12.8). A named wrapper per section is the page-specific
│   #   component PART4 forbids. case-study-preview.tsx moved to products/ (it renders an
│   #   ArchitectureDiagram and a TechnologyList — its dependencies are all there).
├── forms/                           # PART4 "# Form Components" — the controls live here (CRITIQUE §4.5)
│   ├── input.tsx                    # text|email|tel|url; error|success|disabled. SERVER-safe, forwardRef.
│   ├── textarea.tsx                 # Dumb by design: no auto-resize, no counter — both need state and
│   │                                #   would make every textarea on the site a client component (§12.2).
│   ├── select.tsx                   # PART4: "Native first unless custom behavior required."
│   ├── checkbox.tsx
│   ├── form-field.tsx               # Label + Description + Control + Error + Hint [PART4]
│   ├── field-error.tsx              # PART7: "Announce errors." role="alert". Rendered into FormField's
│   │                                #   error slot; separate file so ContactForm and ApplyForm share one
│   │                                #   announcement behaviour. Fold into form-field.tsx if it stays trivial.
│   ├── form-status.tsx              # PART2: "Shared success and error UI." role="status" aria-live="polite".
│   ├── contact-form.tsx             # "use client". Leaf.
│   └── apply-form.tsx               # "use client". Leaf; receives jobSlug as a prop from the server page.
│                                    #   Fields: name, email, phone, portfolio?, resume, coverLetter.
│                                    #   PART13 is the contract: apply via :slug + phone, no jobId. SETTLED.
├── products/
│   ├── product-card.tsx             # Name, Status, Description, Stack, Preview, CTA [PART4].
│   │                                #   variant featured|compact + showPreview — ONE component for the
│   │                                #   home centerpiece and the /products grid (§12.8, the named risk).
│   ├── product-grid.tsx
│   ├── dashboard-preview.tsx        # SERVER. Parent of the whole preview/ kit; switches over spec.blocks.
│   │                                #   Data-driven from src/content/products.ts — the three previews are
│   │                                #   CONTENT, not three hand-built layouts (§12.10).
│   ├── technology-list.tsx          # PART4: "Uses icons and badges." `note` is REQUIRED — PDG "Avoid logo
│   │                                #   walls without explanation."
│   ├── architecture-diagram.tsx     # PRODUCT_DESIGN_GUIDELINES: Client → API → Business → Database. SVG/CSS.
│   │                                #   variant full|inline — the inline render is what CaseStudyPreview uses.
│   ├── product-roadmap.tsx          # Now / Next / Future. PDG: "Do not promise dates unless confirmed."
│   ├── case-study-preview.tsx       # PART4: Problem / Solution / Architecture / Stack / CTA. PART5:
│   │                                #   "Exactly two." Home only. THIS is where Problem/Solution live —
│   │                                #   they are not product-page sections (ADR-015).
│   └── preview/                     # PART4: "Built using CSS. No screenshots. Reusable blocks."
│       ├── preview-frame.tsx        #   All SERVER — CSS-only, per PART7 "Dashboard previews built from
│       ├── preview-sidebar.tsx      #   HTML/CSS". variant browser|app|device; 'device' is what stops
│       ├── preview-topbar.tsx       #   Print360 becoming a bespoke Print360Preview.
│       ├── preview-stat-row.tsx     #   [CRITIQUE §4.7: not preview-stat.tsx — it renders a ROW of stats]
│       ├── preview-table.tsx
│       └── preview-chart.tsx        #   Inline SVG. No chart library (PART6 "No heavy libraries").
├── careers/
│   ├── job-card.tsx                 # role: Career, discriminated by Career.type: 'job'|'internship'.
│   └── job-list.tsx                 # roles + REQUIRED emptyState. Both /careers sections use it.
│   # NOT built: internship-card.tsx (JobCard + Career.type), hiring-process-timeline.tsx
│   #   (marketing/timeline.tsx — its third use), benefits-grid.tsx (marketing/feature-grid.tsx).
│   #   PART4 lists all three under "Career Components" and the same document says "Never create
│   #   page-specific cards if composition works". The collapse is documented, not silent (§12.6).
└── blog/
    ├── post-card.tsx                # variant default|featured
    ├── post-meta.tsx                # author, date, reading time
    └── related-posts.tsx            # BlogRepository.getRelated(slug, limit) — limit is REQUIRED
    # NOT built: table-of-contents.tsx. A placeholder is a placeholder: MASTER_PROMPT forbids them and
    #   PART14 gates on "No dead code". BlogPost.body is `readonly PostBlock[]`, so the headings are
    #   already structured data — building the real TOC is trivial the day a post needs one (§12.12).
```

### 8.4 `src/content/`, `src/lib/`, `src/types/`

PART2 names six content files. The site needs more, because MASTER_PROMPT says *"Do not hardcode strings inside components"* and PART2 says *"All user-facing copy lives in `src/content`."* PART2's list is demonstrably illustrative rather than exhaustive: it contains no navigation file even though PART2's own type layer requires a `Navigation` interface and CONTENT_DATABASE_TEMPLATE ships a Navigation table. Files marked **[+]** are additions forced by the no-hardcoded-strings rule, not inventions.

```text
src/content/
├── products.ts        # PART2 ✔ — dairy360, print360, nexora
├── services.ts        # PART2 ✔ — SIX ServiceGroups (PART5); PART1's 9 / CONTENT_DATABASE's 8
│                      #   become capabilities[] inside them. Hierarchy, not conflict.
├── careers.ts         # PART2 ✔ — exports []. [OWNER INPUT REQUIRED]: no document names one open role.
│                      #   /careers renders the Empty state until roles exist. Do not invent openings.
├── faq.ts             # PART2 ✔ — categories: Company, Products, Services, Careers, Support
├── company.ts         # PART2 ✔ — mission/vision (CONTENT_DATABASE_TEMPLATE); foundedYear is
│                      #   [OWNER INPUT REQUIRED] and the footer copyright depends on it.
├── posts.ts           # PART2 ✔ — three launch articles
├── navigation.ts      # [+] Navbar + the four footer columns + social. The footer reads this file, so
│                      #   the Legal column can be filled in Phase 7 without touching footer.tsx.
├── home.ts            # [+] hero eyebrow / H1 / copy / CTAs, verbatim from CONTENT_DATABASE_TEMPLATE.
│                      #   Hero primary = "Explore products"; secondary = "Start a project" (sentence case).
├── cta.ts             # [+] shared CTA copy + targets. The Careers CTA's "Internships" button resolves to
│                      #   /careers#internships — the only legal target (CRITIQUE §2.3); render a CTA
│                      #   only when its target exists, so Phase 3 ships no dead link into Phase 6.
├── process.ts         # [+] PART5 Development Process, 7 steps
├── case-studies.ts    # [+] PART5: "Exactly two" — Dairy360, Print360
├── industries.ts      # [+] PART5 Services: "Industries section at bottom."
├── microcopy.ts       # [+] PART11 Microcopy + Error / Success / Validation strings
└── legal/
    ├── privacy.ts     # [+] /legal/privacy. Body text is [OWNER INPUT REQUIRED] — a legal document
    └── terms.ts       # [+] /legal/terms.   about a real company cannot be drafted by an engineer.
```

`src/content/footer.ts` from the analyst tree is **deleted**: footer columns are navigation, they live in `navigation.ts`, and two files describing the same links is exactly the drift CRITIQUE §0.2 diagnoses in the specs themselves.

```text
src/lib/                             # project- and framework-aware (the lib/ vs utils/ boundary, §4.7)
├── site.ts                          # PART2: "Site config only in lib/site.ts". Config ONLY — no functions.
│                                    #   url, name, tagline, foundedYear, social, ogImage.
├── url.ts                           # absoluteUrl(path). [§4.7 — keeps site.ts config-only.]
│                                    #   PART6: "Generated from SITE.url only. Never hardcode domains."
├── fonts.ts                         # next/font/google: Space Grotesk 500/700, Inter 400/500/600, swap
├── metadata.ts                      # buildMetadata(). [§4.7 — not seo.ts.] PART6's own name.
│                                    #   Title template "%s · IndieSoft"; fallback "IndieSoft · Crafting
│                                    #   Digital Excellence"; canonical, OG, twitter, robots.
├── json-ld.ts                       # [§4.7 — not schema.ts.] Six typed builders: organization,
│                                    #   softwareApplication, blogPosting, jobPosting, faqPage, breadcrumbList
├── validation.ts                    # PART2 "Shared validation"; PART13 "Mirror validation on frontend."
│                                    #   Hand-rolled, returns FieldError[]. No zod (see §9b).
└── repositories/
    ├── index.ts                     # composition root — the four bindings that swap mock→API at v2
    ├── product.mock.ts              # `import 'server-only'` — reads src/content
    ├── career.mock.ts               # `import 'server-only'` for reads
    ├── blog.mock.ts                 # `import 'server-only'`
    └── contact.mock.ts              # NO server-only — called from the client form. Imports no content.

src/types/                           # PART8: "Export interfaces from src/types."
├── index.ts                         # barrel
├── product.ts                       # Product; ProductStatus = 'Available'|'In Development'|'Research'|'Coming Soon'
│                                    #   PART9: "Do not invent additional statuses."
├── service.ts                       # ServiceGroup { …, capabilities: string[] }
├── career.ts                        # Career, ApplicationInput
├── faq.ts                           # FAQ, FaqCategory
├── blog.ts                          # BlogPost, PostQuery
├── company.ts                       # Company
├── navigation.ts                    # Navigation, NavItem, FooterColumn
├── page-metadata.ts                 # PageMetadata — NOT `Metadata`; PART2's name collides with
│                                    #   `import type { Metadata } from 'next'` (CRITIQUE §4.6).
├── forms.ts                         # ContactInput; FieldError { field, message }; SubmissionResult
│                                    #   { ok: boolean; message: string; errors?: FieldError[] }
├── repositories.ts                  # the four interfaces (PART13)
├── json-ld.ts                       # [§4.7 — not schema.ts.] Six hand-rolled interfaces; schema-dts rejected.
└── common.ts                        # Paginated<T>, AsyncState

src/hooks/                           # EXACTLY four (CRITIQUE §4.2)
├── use-mounted.ts                   # PART7's single sanctioned exemption. ThemeToggle only.
├── use-scroll-progress.ts           # PART4 Utility "Scroll Progress"
├── use-reveal.ts                    # ~15 lines of IntersectionObserver. Restored by the FM ruling.
└── use-focus-trap.ts                # PART10 "Focus trap / Escape closes drawer". DELETE if <dialog> wins
                                     #   the Phase 2 drawer spike — native showModal() traps focus for free.
# Not authored: useTheme (next-themes exports it). useReducedMotion (a JS media-query read is a
# hydration hazard; the CSS @media override covers 100% of the animation inventory).

src/utils/                           # PURE. Imports nothing from content/, lib/site, or next.
├── cn.ts                            # ~10-line conditional joiner. clsx AND tailwind-merge rejected (§9b).
├── serialize-json-ld.ts             # escapes < > & U+2028 U+2029 → \uXXXX. See §9b / CRITIQUE §4.8.
├── format-date.ts
└── reading-time.ts                  # PART4 blog "Reading time"

src/constants/
├── routes.ts                        # route paths (structure; copy lives in content/navigation.ts)
├── motion.ts                        # 150 | 200 | 300 | 400 — 400ms is permitted (PART7/PART10/ANIMATION_SYSTEM)
└── z-index.ts                       # base, dropdown, sticky, overlay, modal, toast (DESIGN_TOKEN_REFERENCE)

src/styles/
└── globals.css                      # DESIGN_TOKEN_REFERENCE "# CSS Variable Structure": :root / .dark.
                                     # Tailwind v4 @theme maps utilities onto the variables — there is NO
                                     # tailwind.config.ts (v4 is CSS-first). Also home to every @keyframes,
                                     # the reveal/hero entrances, and the single
                                     # @media (prefers-reduced-motion: reduce) override block.
```

### 8.5 What is deliberately absent

| Not created | Why |
|---|---|
| `app/(marketing)/` | ADR-001. Dead as drawn; the repair is a route collision. |
| `tailwind.config.ts` | Tailwind 4.3.2 is CSS-first. Config lives in `@theme` inside `globals.css`. |
| `src/lib/repositories/api/` | PART13's API layer is v2. DEVELOPER_ONBOARDING: *"Avoid speculative abstractions."* The swap procedure is documented in INTEGRATION.md instead — documentation is not a directory. |
| `ContentRepository`, `MediaRepository` | PART13 "Future CMS". Same rule. |
| `src/components/ui/motion/` | Framer Motion is dropped; `reveal.tsx` is a single file in `ui/`. |
| `public/favicon.ico`, `public/robots.txt` | Produced by `app/icon.svg` and `app/robots.ts`. A static file would shadow the generated one. |
| Any raster in a page | PART2/PART3/PART9/PART10 all forbid photography and stock illustration. See §9b `next/image`. |

### 8.6 The four mandated docs — required contents

PART1 lists these under Deliverables and PART8 requires *"Architecture decisions should be recorded"*. They are scoped deliverables, and an empty `DESIGN.md` fails PART1 as surely as a missing one.

| File | Must contain |
|---|---|
| `README.md` | What the site is; the toolchain with exact versions; `npm ci` → `dev`/`build`/`lint`/`typecheck`; the `src/` map; the `lib/` vs `utils/` purity rule; a pointer to `docs/`. |
| `DESIGN.md` | The ADR log. At minimum: ADR-000 precedence ladder; ADR-001 no route group; ADR-002 drop Framer Motion; ADR-003 hand-rolled `cn()`; ADR-004 `<details>` FAQ **and its documented deviation from PART7's "avoid animating height"**; ADR-005 form controls in `forms/`; ADR-006 `PageMetadata` naming; ADR-007 JSON-LD as script children; ADR-008 elevation mapping; ADR-009 `theme_color = #F8FAFC`; ADR-010 bundle budgets; ADR-011 **`next/image` gate marked N/A** with its justification (CRITIQUE §2.2 — the site has zero raster subjects, and the correct response to an unsatisfiable checkbox is a written N/A, never a raster introduced to tick it). |
| `PROGRESS.md` | Phase 0–12 status against IMPLEMENTATION_ORDER's exit criteria; the open owner questions (OQ-1, OQ-2, licence, domain, founded year, roles, legal copy) with their blocking phase. |
| `INTEGRATION.md` | PART6's required headings per endpoint (Method, Endpoint, Request body, Validation, Response, Possible errors, Authentication (future)); PART13's `/api/v1/*` contract as authoritative over PART6's and PART8's older paths; the domain-vs-wire mapping for `SubmissionResult`; the **residual seam** (a future 422 carrying field errors); the four-step v2 swap procedure. |

---

## 9. Dependency graph

The section title is ambiguous and both readings are load-bearing (CRITIQUE §1.1), so both are written and labelled. **§9a** is the one that survives into code review as an enforceable lint rule; **§9b** is a spec deliverable, because PART9 requires *"Document why each dependency exists."*

### 9a. Module dependency graph

```mermaid
graph TD
  subgraph core["no-dependency core"]
    types["src/types<br/>interfaces only"]
    constants["src/constants"]
    utils["src/utils<br/>pure — no content, no next"]
  end

  content["src/content<br/>typed copy"]
  site["src/lib/site.ts<br/>config only"]
  url["src/lib/url.ts<br/>absoluteUrl()"]
  meta["src/lib/metadata.ts<br/>buildMetadata()"]
  jsonld["src/lib/json-ld.ts<br/>builders"]
  validation["src/lib/validation.ts"]
  reposRead["repositories/*.mock<br/>read — server-only"]
  reposWrite["repositories/contact.mock<br/>write — client-callable"]
  hooks["src/hooks<br/>client only"]
  ui["components/ui"]
  layoutc["components/layout"]
  feature["components/marketing · products<br/>components/careers · blog"]
  forms["components/forms<br/>client leaves"]
  app["src/app<br/>routes — Server Components"]

  content --> types
  reposRead --> types
  reposRead --> content
  reposWrite --> types
  reposWrite --> validation
  url --> site
  meta --> types
  meta --> url
  jsonld --> types
  jsonld --> url
  validation --> types
  ui --> utils
  ui --> constants
  ui --> types
  hooks --> utils
  layoutc --> ui
  layoutc --> content
  layoutc --> hooks
  feature --> ui
  feature --> types
  forms --> ui
  forms --> validation
  forms --> reposWrite
  forms --> content
  app --> reposRead
  app --> content
  app --> meta
  app --> jsonld
  app --> feature
  app --> layoutc
  app --> ui
```

The build order falls straight out of the graph and matches IMPLEMENTATION_ORDER Phases 0→2 exactly: `types` → `content` → `lib` → `ui` → `layout` → routes.

**One rule the documents never state, and it matters more than the rest combined.** The read repositories import `src/content`. If a client component imports one, the entire content layer — every product description, every FAQ, every service group — is serialized into the client bundle, in direct violation of PART6 *"Avoid unnecessary JavaScript"* and PART7 *"Ship less JavaScript."* Hence `import 'server-only'` at the top of `product.mock.ts`, `career.mock.ts` and `blog.mock.ts`, which turns the mistake into a build error rather than a 200 kB regression nobody notices. `contact.mock.ts` is the deliberate exception: it is called from the contact form, and it imports no content.

#### Forbidden-edge table

| # | Forbidden edge | Governing document |
|---|---|---|
| F1 | `types/` → anything (except other `types/`) | PART8 *"Export interfaces from src/types."* Interfaces are the leaf contract. |
| F2 | `utils/` → `content/`, `lib/`, `components/`, `next` | The purity test (CRITIQUE §4.7). `utils/` = pure; `lib/` = project- and framework-aware. |
| F3 | `content/` → `components/`, `lib/`, `hooks/` | PART2 *"Components only receive typed data."*; PART9 *"Future CMS integration must replace the content source only."* An edge here means the CMS swap touches components. |
| F4 | `components/ui/` → `content/`, `lib/repositories/` | PART2 *"Never place business logic inside UI primitives."*; PART4 *"independent of page content"*. |
| F5 | `lib/repositories/` → `components/` | PART13 *"The frontend must never depend on Express implementation details."* — and the inverse layering. |
| F6 | any client component → `lib/repositories/*.mock` read methods, or `src/content` | The `server-only` rule above. Data arrives as typed props from a server parent. |
| F7 | `lib/site.ts` → anything | Config only. Behaviour belongs in `url.ts` (§4.7). |
| F8 | any module → a hardcoded domain literal | PART6 *"Generated from SITE.url only. Never hardcode domains."* |
| F9 | any component → a raw hex colour | PART10 *"Never use raw hex values inside components."* |
| F10 | `app/**/page.tsx`, `app/**/layout.tsx` → `"use client"` | PART2 *"Avoid client page wrappers."* (`error.tsx` / `global-error.tsx` are framework-mandated exceptions.) |

F1–F7 are mechanically enforceable today. F8/F9 are ESLint `no-restricted-syntax` regex rules — a `#[0-9a-f]{3,8}` literal outside `globals.css`, and a `https?://` literal outside `site.ts`. F10 is a grep in review.

#### The actual rule config

`eslint.config.mjs`. This is a real, drop-in flat config, not a sketch.

```js
import next from 'eslint-config-next';

/** Layer rule per §9a. Each block restricts what a directory may import. */
const layers = [
  {
    files: ['src/types/**'],
    zones: [{ target: '.', from: ['@/content/*', '@/lib/*', '@/components/*', '@/hooks/*', '@/utils/*'] }],
    message: 'F1: src/types is the leaf contract. It imports nothing.',
  },
  {
    files: ['src/utils/**'],
    zones: [{ target: '.', from: ['@/content/*', '@/lib/*', '@/components/*', '@/hooks/*', 'next', 'next/*'] }],
    message: 'F2: src/utils must stay pure. Anything framework- or project-aware belongs in src/lib.',
  },
  {
    files: ['src/content/**'],
    zones: [{ target: '.', from: ['@/components/*', '@/lib/*', '@/hooks/*'] }],
    message: 'F3: content is data. It may import types only, so a CMS swap replaces the source alone.',
  },
  {
    files: ['src/components/ui/**'],
    zones: [{ target: '.', from: ['@/content/*', '@/lib/repositories/*'] }],
    message: 'F4: UI primitives are content-independent. Pass data in as props.',
  },
  {
    files: ['src/lib/repositories/**'],
    zones: [{ target: '.', from: ['@/components/*', '@/hooks/*'] }],
    message: 'F5: repositories must not depend on the view layer.',
  },
  {
    files: ['src/lib/site.ts'],
    zones: [{ target: '.', from: ['@/**'] }],
    message: 'F7: site.ts is configuration only. Helpers go in lib/url.ts.',
  },
];

export default [
  ...next,
  ...layers.map(({ files, zones, message }) => ({
    files,
    rules: {
      'no-restricted-imports': ['error', {
        patterns: zones.flatMap((z) => z.from).map((group) => ({ group: [group], message })),
      }],
    },
  })),
  {
    // F8 + F9 — literals that must not exist outside their one legal home.
    files: ['src/**/*.{ts,tsx}'],
    ignores: ['src/lib/site.ts'],
    rules: {
      'no-restricted-syntax': ['error',
        {
          selector: "Literal[value=/^https?:\\/\\//]",
          message: 'F8: never hardcode a domain. Use absoluteUrl() from @/lib/url (PART6).',
        },
        {
          selector: "Literal[value=/^#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/]",
          message: 'F9: never use a raw hex value in a component. Use a design token (PART10).',
        },
      ],
    },
  },
];
```

Two notes an engineer will hit. First, `no-restricted-imports` `patterns` does not see relative paths — `../../content/products` slips through — so the `@/*` alias is **mandatory** for all cross-directory imports; add `eslint-plugin-import`'s `no-relative-parent-imports` if that becomes a real leak rather than a theoretical one. Second, F6 (`server-only`) is enforced by the `server-only` package's own build-time throw, which is stronger than lint and needs no rule; do not try to duplicate it in ESLint. `opengraph-image.tsx` legitimately contains colours, so it is exempted from F9 alongside `globals.css` — [ENGINEERING DECISION]: an `ImageResponse` is not a component and cannot read CSS variables.

### 9b. Package dependency ledger

PART9's Dependency Policy asks five questions of every package: *"1. Can this be built easily? 2. Is it actively maintained? 3. Is it tree-shakeable? 4. Does Next.js already solve this? 5. Is the bundle impact acceptable?"* — and demands *"Document why each dependency exists."* This table is that document. Versions are exact, per REPOSITORY_BOOTSTRAP_CHECKLIST: *"Pin package versions. Do not use 'latest'."* All were verified live against npm.

**dependencies**

| Package | Version | Why it exists | Q1 build it? | Q2 maintained? | Q3 tree-shakeable? | Q4 Next solves it? | Q5 bundle |
|---|---|---|---|---|---|---|---|
| `next` | `15.5.20` | Mandated by PART1 and MASTER_PROMPT. Supplies the App Router, `next/font`, `ImageResponse`, and the metadata/sitemap/robots/manifest file conventions this plan leans on throughout. **Pinned to 15, not npm's current default 16.2.10** — the spec says 15, and a major the specs have never seen is not a Phase 0 experiment. | No | Yes | n/a | It *is* Next | baseline |
| `react` | `19.2.7` | Mandated; required peer of Next 15. | No | Yes | n/a | — | baseline |
| `react-dom` | `19.2.7` | Mandated. | No | Yes | n/a | — | baseline |
| `next-themes` | `0.4.6` | Mandated by PART1/MASTER_PROMPT. Class-strategy dark mode (TAILWIND_THEME_BLUEPRINT: *"Use class strategy"*) plus the pre-hydration inline script — the thing that makes MASTER_PROMPT's *"Zero hydration warnings"* achievable at all. | **Yes, and don't.** Hand-rolled FOUC-free theming is the classic own-goal: you rebuild the inline script, `matchMedia`, storage sync and the SSR mismatch guard, and get them subtly wrong. | Yes | Yes | No | ~2 kB gz |
| `lucide-react` | `1.24.0` | Mandated. PART2: *"Lucide only… Do not mix icon packs."* | No (icons are content) | Yes | Yes — per-icon ESM named imports | No | ~0.4 kB gz per icon; only imported icons ship |
| `server-only` | `0.0.1` | Enforces F6 at build time. Zero runtime. Ships with the Next ecosystem and is the officially sanctioned mechanism. | Not safely — the alternative is code review catching every mistake forever | Yes (Vercel) | n/a | This *is* Next's answer | 0 |

**devDependencies**

| Package | Version | Why |
|---|---|---|
| `typescript` | `5.9.3` | PART8 `strict: true`. **Not 7.0.2** — that exists, but it is the brand-new native port, and this is a ten-year bet on a marketing site, not a proving ground. Revisit in a year. |
| `@types/react` / `@types/react-dom` / `@types/node` | `19.2.7` / `19.2.7` / `22.x` | Match the runtime + Node 22.22.3. |
| `tailwindcss` | `4.3.2` | Mandated. v4 is CSS-first: `@theme` in `globals.css`, no `tailwind.config.ts`. Both token docs describe a semantic CSS-variable layer with Tailwind mapped on top, and that indirection survives either major — so this is an engineering call, ADR'd, not an owner question. |
| `@tailwindcss/postcss` | `4.3.2` | The v4 PostCSS plugin. Must track `tailwindcss` exactly. |
| `eslint` | `9.x` | BOOTSTRAP requires an eslint config; PART8's *"No eslint-disable"* is meaningless without one. |
| `eslint-config-next` | `15.5.20` | Must match `next`. |
| `prettier` | `3.x` | IMPLEMENTATION_ORDER Phase 0 calls it optional; BOOTSTRAP lists `.prettierignore` as **required** and `npm run format` as optional. Include the tool; keep the script optional. |

**Rejected — the most valuable rows in this table**

| Package | Verdict | Reasoning |
|---|---|---|
| `framer-motion` (`12.x`) | **REJECTED** — pending a one-line owner sign-off | PART7 permits it (*"may be used"*) for exactly three effects; declining a permission violates nothing. Q5 kills it: **~34 kB gz against ~10 kB of headroom**. Q1 kills it too — all three uses are trivially CSS. And Q5 is not really the argument: an FM hero renders `opacity: 0` in the SSR HTML and animates only after download + parse + hydrate. The hero H1 is the LCP element on `/`. On Lighthouse's mobile profile that is the difference between ~1.0s and ~2.5–3.5s against PART6's **LCP < 2.5s** — this one dependency can fail the primary performance budget by itself. CSS `@keyframes` paints the H1 in the SSR HTML and animates on the compositor before any JS exists. **CSS is not the compromise here; it is strictly better.** Consequence: delete Framer Motion from PART1's stack list in the errata PR, so the docs stop implying a dependency that is not there. |
| `clsx` | **REJECTED** | Q1: *"Yes — about ten lines."* That is the honest answer and it is dispositive. `src/utils/cn.ts` is a hand-rolled conditional joiner. |
| `tailwind-merge` | **REJECTED for now** | ~7 kB gz *in the client bundle* against ~10 kB of headroom, on a site where PART6 says *"No heavy libraries"* and PART12 *"Avoid: heavy dependencies"*. The real argument for it is correctness — a caller passing `className="px-8"` to a Button that sets `px-4` gets source-order roulette — and it is a fair point. But PART4's Component API Rules and PART10's *"Never introduce one-off styles"* mean that call **should not exist**; the design-system answer is a `size` prop, not a merge library papering over an API violation. **If real conflict pain appears in Phase 1's kitchen sink, add `tailwind-merge` alone (never `clsx`) with an ADR.** |
| `cva` | **REJECTED** | No document mentions it. Variant maps are object literals. |
| `zod` / `yup` | **REJECTED** | Q1: five contact fields and six apply fields. Hand-rolled typed validators in `lib/validation.ts` satisfy PART13's *"Mirror validation on frontend"* at zero client cost. Revisit only when a real backend forces shared schemas. |
| `schema-dts` | **REJECTED** | PART6 says *"Use typed objects"*, and six hand-rolled interfaces in `src/types/json-ld.ts` are typed objects. Both audit lenses reached this independently. |
| `next/image` | **Ships with Next; expected usage: ZERO** | Not a rejection — an observation with a release-gate consequence. PART2: *"No stock photography. No AI generated illustrations."* PART3: *"Dashboard previews are handcrafted using HTML/CSS. No screenshots."* PART10: *"Illustrations — Build using SVG, CSS, HTML."* Count the rasters: the PWA icons (referenced from `manifest.ts` **by URL**, not through `next/image`) and the OG image (generated by `ImageResponse`, not `next/image`). The logo is SVG and renders as two CSS-toggled elements. So PART6's *"Use next/image everywhere"* is vacuously satisfied by having no images, and **DESIGN_QA's "✓ next/image used" is an unsatisfiable release gate**. Mark it N/A in DESIGN.md (ADR-011) with that justification. Do not introduce a raster to tick a checkbox. Revisit only if PNGs ever land inside a page. |
| `@next/bundle-analyzer` | **Deferred** | PART6/PART7 require *"Audit bundle size after each phase"*; `next build` already prints per-route First Load JS, which is the number the budget is written against. Add only when an audit needs to know *why*, not *how much*. |
| any analytics SDK | **REJECTED for v1** | PART6: *"Analytics / Not included in v1… Document only."* |
| `next-pwa` / any service worker | **REJECTED for v1** | PART6: *"No service worker in v1"*, *"Document future next-pwa integration."* Note the docs' own claim of an "installable PWA without a service worker" is an erratum, not a requirement to satisfy. |

---

## 10. Route tree

The route map is fixed by PART1 and repeated by IMPLEMENTATION_ORDER. MASTER_PROMPT: *"Do not invent extra pages. Do not remove required pages."* `/dev/kitchen-sink` is not an invention — PART4 says *"Maintain /dev/kitchen-sink… This page is mandatory."*

Every route is **statically rendered (SSG)**. Every dynamic segment sets `export const dynamicParams = false`, so an unknown slug 404s through its segment's `not-found.tsx` rather than attempting a runtime render — which is what makes IMPLEMENTATION_ORDER Phase 4's *"Static generation"* exit criterion checkable. Nothing on this site reads a request, a cookie or a header, so nothing forces dynamic rendering.

### 10.1 Root segment files

| File | Purpose | Rendering | Sitemap | Robots |
|---|---|---|---|---|
| `app/layout.tsx` | ROOT. `<html lang="en" suppressHydrationWarning>` (required for next-themes to reach MASTER_PROMPT's *"Zero hydration warnings"*). Loads `lib/fonts`, wraps `ThemeProvider`, renders SkipLink → StickyHeader/Navbar → `<main id="main">` → Footer. Exports the fallback metadata via `buildMetadata()` and the **Organization** JSON-LD (PART6: root). **Must not export `revalidate`** — it is a route-segment config, and exporting it here applies ISR site-wide and collides with PART6's *"Static pages where possible"* and with the Netlify/self-hosted/Docker targets PART6 requires (CRITIQUE §1.8). | — | — | — |
| `app/page.tsx` | `/` — Hero → Products → Services → Why IndieSoft → Process → Case Studies → Careers CTA → Contact CTA. LCP element is the H1: text, no raster, entrance animated in CSS. | static | ✅ priority 1.0 | index, follow |
| `app/loading.tsx` | Shell skeleton. PART7: *"Prefer skeletons over spinners… Skeletons mirror final layout. No layout shift."* | — | — | — |
| `app/error.tsx` | `"use client"` — a React framework requirement, and the one client component PART2's list omits. Copy per PART11: *"We couldn't submit your message right now. Please try again in a moment."*-register, never *"Something went wrong."* | — | — | — |
| `app/global-error.tsx` | `"use client"`. Catches root-layout errors; must render its own `<html>`/`<body>`. Cannot use the theme provider — inline the light background. | — | — | — |
| `app/not-found.tsx` | 404. IMPL_ORDER Phase 2 *"Not Found page"*. Offers navigation back, not a dead end. | static | ❌ | noindex (Next sets 404 status; crawlers drop it) |
| `app/sitemap.ts` | PART2 ✔ / PART6. Built from `SITE.url` via `absoluteUrl()` + the repositories, so it can never drift from the routes. **Excludes `/dev/*`.** Priorities in §10.4. | — | — | — |
| `app/robots.ts` | PART2 ✔ / PART6. Allow all; `disallow: ['/dev/', '/api/']` (`/api/` reserved for the future); `host` + `sitemap` from `SITE.url`. | — | — | — |
| `app/manifest.ts` | PART2 ✔ / PART6. `name`, `short_name`, `description`, `display: 'standalone'`, `start_url: '/'`, icons 192/512 + maskable 512 from `public/icons/`. **`theme_color: '#F8FAFC'`, `background_color: '#F8FAFC'`** — not the accent: `viewport.themeColor` and `manifest.theme_color` feed the same browser surface and must agree, and PART1 is *"Light-first"* (CRITIQUE §2.5). No service worker in v1. | — | — | — |
| `app/icon.svg` | PART3: *"Use the icon-only mark for: Favicon."* [ENGINEERING DECISION] a **static SVG**, not an `icon.tsx` `ImageResponse`: a favicon generated as a 32×32 raster at build time is strictly worse than the vector we already have, and `ImageResponse` cannot read our CSS variables anyway. Blocked on the logo asset. | — | — | — |
| `app/apple-icon.tsx` | 180×180 via `ImageResponse`. Apple requires a raster and does not honour transparency; generating it from the mark + a solid `#F8FAFC` field keeps the only checked-in binaries the three PWA PNGs. | build-time | — | — |
| `app/opengraph-image.tsx` | 1200×630 via `ImageResponse` (PART6). Logo + accent + clean background. Reused for Twitter — **no `twitter-image.tsx`**: Next falls back to the OG image automatically, and a second near-identical file is exactly PART8's *"prefer deletion over dead code"*. | build-time | — | — |

### 10.2 Content routes

| File | URL | Rendering | `generateStaticParams` | Sitemap | Robots | Notes |
|---|---|---|---|---|---|---|
| `app/products/page.tsx` | `/products` | static | — | ✅ 0.9 | index, follow | Card grid. FIGMA: *"Filters reserved for future"* — do not build them. |
| `app/products/loading.tsx` | — | — | — | — | — | Grid skeleton. |
| `app/products/[slug]/page.tsx` | `/products/dairy360`, `/print360`, `/nexora` | static, `dynamicParams = false` | `['dairy360','print360','nexora']` (PART1, PART5, CONTENT_DATABASE, ROADMAP M5) | ✅ 0.8 each | index, follow | `generateMetadata` per product. JSON-LD: **SoftwareApplication** (PART5) + **BreadcrumbList** (PART6). **Section list and order are OQ-1 — the owner's call.** Whatever lands must be a superset of the six-section minimum PART9 and DESIGN_QA independently agree on (Overview, Features, Technology, Roadmap, FAQ, CTA). Do not start this page before OQ-1 returns. |
| `app/products/[slug]/opengraph-image.tsx` | — | build-time | inherits the parent's params | — | — | PART6: *"Product name (when applicable)."* |
| `app/products/[slug]/loading.tsx`, `not-found.tsx` | — | — | — | — | — | `not-found.tsx` is what `dynamicParams = false` renders. |
| `app/services/page.tsx` | `/services` | static | — | ✅ 0.8 | index, follow | PART5: *"One page only. Anchor navigation."* Six `ServiceGroup`s + Industries. AnchorNav is **plain `<a href="#id">` + `scroll-margin-top` + `scroll-behavior: smooth`, zero JS, no scroll-spy** — neither PART5 nor FIGMA asks for an active-section indicator, so there is no client component on this route at all. Meta description contains *"Cloud & DevOps"* — see §10.5. |
| `app/careers/page.tsx` | `/careers` | static | — | ✅ 0.6 | index, follow | Life at IndieSoft, culture, hiring process, **`<section id="internships">`** (the only legal target for PART5's "Internships" CTA — CRITIQUE §2.3), open positions. `careers.ts` is empty, so this renders the Empty state (PART10/PART11). That is honest; a fabricated opening is not. |
| `app/careers/loading.tsx` | — | — | — | — | — | |
| `app/careers/[slug]/page.tsx` | `/careers/:slug` | static, `dynamicParams = false` | `await careerRepository.getAll()` → **currently `[]`** → the segment builds zero pages, legally | ✅ per role (0.5) | index, follow | **JobPosting** + BreadcrumbList JSON-LD. `[OWNER INPUT REQUIRED]`: no document names one open role. A `JobPosting` schema for an invented job is a structured-data lie to Google, not just a content gap. |
| `app/careers/[slug]/loading.tsx`, `not-found.tsx` | — | — | — | — | — | |
| `app/blog/page.tsx` | `/blog` | static | — | ✅ 0.7 | index, follow | Categories, Latest, Featured, All Posts (PART5). |
| `app/blog/loading.tsx` | — | — | — | — | — | |
| `app/blog/[slug]/page.tsx` | three slugs | static, `dynamicParams = false` | `building-a-multi-tenant-dairy-erp`, `offline-first-thermal-printing-in-react-native`, `why-we-chose-postgresql-and-prisma` — titles fixed by PART5 + CONTENT_DATABASE; slugs derived per PART8 (*"Lowercase only. Use meaningful slugs."*) | ✅ 0.6 each | index, follow | **BlogPosting** + BreadcrumbList. ScrollProgress + RelatedPosts (`getRelated(slug, limit)`). `[OWNER INPUT REQUIRED]` — article #3's *premise* may be false: *"Why We Chose PostgreSQL + Prisma"* asserts a real decision by real people, and the only corroboration anywhere is PART13, a blueprint for a backend that does not exist in v1. Confirm the stack before writing, and derive the meta description from the finished article, never before. |
| `app/blog/[slug]/loading.tsx`, `not-found.tsx` | — | — | — | — | — | |
| `app/about/page.tsx` | `/about` | static | — | ✅ 0.6 | index, follow | Mission, Vision, Story, How We Build, Engineering Principles, Products, Open Source, Future Direction (PART5). Story/founding date `[OWNER INPUT REQUIRED]`. |
| `app/contact/page.tsx` | `/contact` | static | — | ✅ 0.7 | index, follow | FIGMA split: info left / form right; FAQ below with **FAQPage** JSON-LD. The `<details>` accordion keeps answers in the DOM, so the schema stays valid. Contact details are `[OWNER INPUT REQUIRED]` — an email address is a fact about the company. |
| `app/legal/privacy/page.tsx` | `/legal/privacy` | static | — | ✅ 0.2 | index, follow | **Phase 7, "Company & Legal"** — required by PART1's route map but named in no phase or milestone in any document. The footer is data-driven from `content/navigation.ts`, so the Legal column stays empty and dead-link-free until this ships. Text `[OWNER INPUT REQUIRED]`. |
| `app/legal/terms/page.tsx` | `/legal/terms` | static | — | ✅ 0.2 | index, follow | Same. |
| `app/dev/kitchen-sink/page.tsx` | `/dev/kitchen-sink` | static | — | ❌ **excluded** | **noindex, nofollow** | PART4: *"This page is mandatory. Render every primitive"* × light/dark × every variant × every state. Three independent guards, because one is not enough: (1) `export const metadata = { robots: { index: false, follow: false } }`; (2) `disallow: '/dev/'` in `robots.ts`; (3) omitted from `sitemap.ts`. Renders under the root layout — no document requires it to be chrome-free, and a route group to make it so would be the speculative abstraction DEVELOPER_ONBOARDING forbids. It is also where the JSON-LD escaping fix is verified (§10.5). |

There is no `app/legal/page.tsx`: `/legal` is not in PART1's route map, and MASTER_PROMPT forbids inventing pages. `/legal` therefore 404s, which is correct — nothing links to it.

### 10.3 Why `loading.tsx` exists on statically rendered routes

It looks like dead code and it is not. The repositories are `Promise`-returning by contract, so any segment awaiting one gets a `loading.tsx` boundary if one exists. With `generateStaticParams` + static rendering these files rarely paint in v1. They exist because PART6 requires an *"ISR-ready architecture"*: the day `repositories/index.ts` swaps a mock for an API implementation, every one of these segments needs a skeleton, and adding them then is a change across seven directories. Adding them now is free. They are also the only place PART7's *"Skeletons mirror final layout. No layout shift."* gets exercised at all.

### 10.4 Sitemap

`app/sitemap.ts` builds every URL through `absoluteUrl()` from `SITE.url` (PART6: *"Generated from SITE.url only. Never hardcode domains."*) and enumerates dynamic routes through the repositories rather than a literal list — so a new product cannot ship missing from the sitemap.

| Group | Priority | `changeFrequency` [ENGINEERING DECISION] |
|---|---|---|
| `/` | 1.0 | monthly |
| `/products` | 0.9 | monthly |
| `/products/[slug]`, `/services` | 0.8 | monthly |
| `/blog`, `/contact` | 0.7 | weekly / yearly |
| `/about`, `/careers`, `/blog/[slug]` | 0.6 | monthly / yearly |
| `/careers/[slug]` | 0.5 | weekly |
| `/legal/*` | 0.2 | yearly |
| `/dev/*` | — | **excluded** |

PART6 supplies the priorities for Home / Products / Services / Blog / Legal; the rest are interpolated. `changeFrequency` values are ours — no document names one — and they are a hint Google has said for years it largely ignores, so this table is not worth a second meeting.

### 10.5 The one bug that must not survive to production

The `/services` meta description and the service list both contain the string **"Cloud & DevOps"**. React escapes text children (`&` → `&amp;`), and `<script>` is an HTML **raw-text** element, so the parser does **not** decode the entity back. Rendered naively, every crawler reads `Cloud &amp; DevOps` out of our structured data. This is live, not hypothetical.

The fix is `src/utils/serialize-json-ld.ts`, escaping `<`, `>`, `&`, U+2028 and U+2029 to `\uXXXX`, with the result rendered as `<script>` **children** by a server `components/ui/json-ld.tsx`. Escaping all five neutralises `</script>` breakout *and* leaves nothing for React to escape, which makes both rendering paths byte-identical — and it satisfies PART6's *"No dangerouslySetInnerHTML unless audited"* by never touching the API. Verification is a step in the kitchen sink, not a hope: render a string containing `&` and `<`, view source, run the Rich Results Test.

---

---

## 11. Component tree — composition per route

This section shows what composes what, per route. It is the contract Phase 3–8 build against: a page is a
composition of existing components and a `<Section>` wrapper, never a place where new layout is invented. Every
route's section list is now settled: OQ-1 (product detail) was the last open one and is **RESOLVED (ADR-015)** in
favour of PRODUCT_DESIGN_GUIDELINES' eleven-section order — see §11.4.

Three conventions govern every tree below and are not repeated per route:

- **`Section` owns spacing and background.** PART4: *"Props: background, padding, id, className. Never hardcode
  spacing."* PART3's *"Full-width dark band"* is `<Section background="dark">`, not a component variant. The dark
  band is an **inverted** band in both themes and depends on the `--bg-inverse` / `--ink-inverse` /
  `--focus-ring-inverse` tokens that CRITIQUE §1.6 adds to the Phase 0 token set — no route below can ship its dark
  band until those tokens land.
- **`Container` owns width.** `max-w-6xl` = 1152px (settled; FIGMA's "1200px" is an arithmetic error).
- **One `<h1>` per page** (PART4 `Heading`), rendered by that route's `Hero`.

### 11.1 Root layout — `app/layout.tsx`

Flat `app/`; no `(marketing)` route group (ADR-001).

```
RootLayout (Server)
├── ThemeProvider ......................... Client — next-themes; wraps children, does not render UI
├── SkipLink href="#main" ................. Server
├── StickyHeader .......................... Client shell (scroll state only)
│   └── Navbar nav={navigation} ........... Server — passed as children, stays server-rendered
│       ├── Logo .......................... Server — two CSS-toggled SVGs (hydration risk H-10)
│       ├── NavLinks items={nav.primary} .. Client — usePathname for the active link
│       ├── ThemeToggle ................... Client
│       ├── Button variant="primary" href="/contact" → "Start a project"
│       └── MobileDrawer items cta ........ Client
├── <main id="main">{children}</main>
├── Footer columns={footer.columns} social={footer.social} legalName={company.legalName}
│   ├── FooterColumn ×4 ................... Company · Products · Resources · Legal   [OQ-2 RESOLVED — ADR-016]
│   └── bottom row: SocialLinks · "© {foundedYear}–{buildYear} {legalName}"
└── JsonLd schema={organizationSchema} .... Server — PART6 "Organization on every page"
```

Notes that bind the build:

- The navbar CTA is **"Start a project"** and the casing is sentence case (settled). PART5's CTA pair under
  `# Navigation` is the navbar's, not the hero's.
- `Footer` is rendered entirely from `src/content/navigation.ts`. This is what lets the Legal column populate in
  Phase 7 without touching a component, and it is why the (now-settled) column count was never a rework risk.
  **OQ-2 is RESOLVED (ADR-016): four columns** — Company · Products · Resources · Legal, `/services` inside Company,
  social + copyright + optional theme toggle in the bottom row.
- `SkipLink` targets **`#main`**, and `<main id="main">` carries `tabIndex={-1}` plus a `scroll-margin-top` that
  clears the sticky header — without the former the skip lands the focus ring nowhere, and both halves are the
  load-bearing part of the pattern.
- The copyright year is `{foundedYear}–{buildYear}` computed in a **Server Component at build time**. Do **not**
  `export const revalidate` — it is a route-segment config, and exporting it from `app/layout.tsx` applies ISR to
  every route on the site (CRITIQUE §1.8). The year advances on redeploy; PART14's monthly content review catches
  the rollover.
- `foundedYear` and `legalName` are **[OWNER INPUT REQUIRED]** — no document states either.

### 11.2 `/` — `app/page.tsx` (Phase 3, Milestone 4)

```
├── Section
│   └── Hero
│       ├── title / description / eyebrow
│       ├── primaryCta   → "Explore products"  → /products
│       ├── secondaryCta → "Start a project"   → /contact
│       └── visual={<EcosystemVisualization root nodes/>}   → EcosystemNode ×4
├── Section id="products"                          [PART5 "Products (Centerpiece)"]
│   ├── Heading level={2}
│   ├── ProductGrid variant="featured"
│   │   └── ProductCard ×3 (Dairy360 · Print360 · Nexora)
│   │       ├── Badge variant="status"
│   │       ├── DashboardPreview spec={product.preview}     [FIGMA — home cards carry a preview]
│   │       ├── FeatureList (highlights)
│   │       └── Button variant="link" → "Explore {name}"
│   └── Button variant="link" → "View all products"
├── Section id="services"
│   └── AlternatingSections items={serviceGroups}  ×6        [PART5 — six ServiceGroups, settled]
├── Section id="why"
│   └── EditorialTwoColumn → FeatureGrid (engineering principles)   [PART5 "No fake metrics"]
├── Section id="process"
│   └── Timeline steps={process.steps}                       [FIGMA — horizontal desktop / vertical mobile]
├── Section id="case-studies"
│   └── CaseStudyPreview ×2                                  [PART5 "Exactly two"]
├── Section background="dark"                                [PART3 dark band · FIGMA "Careers CTA"]
│   └── CtaBanner content={cta.careers}
│       ├── Button → "View careers"  → /careers
│       └── Button → "Internships"   → /careers#internships  [CRITIQUE §2.3]
└── Section
    └── CtaBanner content={cta.contact}
```

The "Internships" button has **no destination in PART1's route map** and MASTER_PROMPT forbids inventing pages. The
only legal target is the anchor `/careers#internships`, which requires `id="internships"` on the Careers section
built in Phase 6 — i.e. the homepage ships in Phase 3 with a link into a route that does not yet exist. Same fix as
the footer Legal column: drive the CTA from `src/content/cta.ts` and render each action only when its target exists.

Homepage content is heavily **[OWNER INPUT REQUIRED]**: the two case studies need real outcomes, and PART5's own
*"No fake metrics"* rule means the Why section cannot be filled with invented numbers.

### 11.3 `/products` — Phase 4, Milestone 5

```
├── Breadcrumb items                                [emits BreadcrumbList JSON-LD via JsonLd]
├── Hero (no visual)
├── ProductGrid variant="compact"
│   └── ProductCard showPreview={false} ×3          [PART5 card fields: Name, Description, Status,
│       ├── Badge variant="status"                   Technologies, CTA — no preview]
│       ├── TechnologyList variant="compact"
│       └── Button variant="link"
└── Section → CtaBanner content={cta.contact}
```

### 11.4 `/products/[slug]` — **OQ-1 RESOLVED (ADR-015)**

The section list *and* order were the one genuinely irreducible conflict on the site: PART5 is on MASTER_PROMPT's
authoritative list, PRODUCT_DESIGN_GUIDELINES is the most-specific document but is **not** on that list, and the two
tie-break rules pointed in opposite directions. That made it an owner call rather than an analyst's, and **the owner
has answered: PDG's eleven-section order wins.** Problem/Solution are **dropped from the product page** — they stay
in `CaseStudyPreview`, where PART4 puts them.

```
├── Breadcrumb  (+ BreadcrumbList JSON-LD)
├── Hero badge={<Badge variant="status"/>} visual={<DashboardPreview spec={product.preview}/>}
│         primaryCta → "Start a project" · secondaryCta → "View all products"
├── Section Overview               → Prose
├── Section Key Benefits           → FeatureGrid
├── Section Feature Showcase       → AlternatingSections   [PDG "Do not list features without context"]
├── Section Dashboard / UI Preview → DashboardPreview size="large"
├── Section Technical Architecture → ArchitectureDiagram
├── Section Technology Stack       → TechnologyList
├── Section Use Cases              → FeatureGrid
├── Section Roadmap                → ProductRoadmap
├── Section id="faq"               → FaqAccordion items={product.faqs}   (+ FAQPage JSON-LD)
├── Section                        → CtaBanner content={cta.product}
└── JsonLd schema={softwareApplicationSchema}                            [PART5 · PART6 · DESIGN_QA]
```

Why the answer holds up, recorded so the reasoning survives the decision:

- It is a **superset of the six-section minimum** PART9 and DESIGN_QA independently agree on — Overview, Features,
  Technology, Roadmap, FAQ, CTA. Both candidate orders satisfied this; the minimum never arbitrated between them.
- FIGMA corroborates Features-before-Architecture 2–1, which is the axis the two orders actually disputed.
- Problem/Solution were **case-study furniture that leaked**: PART4's Case Study Preview is exactly
  *"Problem / Solution / Architecture / Stack / CTA"*, and PART5 mandates Problem/Solution on both the product page
  and the case study. Dropping them from the product page removes the duplication at its origin.

**PART5's section list is corrected in the errata docs PR** so no stale order survives. Component impact is nil: the
page composes the same inventory either way, which is why Phase 4 was never blocked on this.

### 11.5 `/services` — Phase 5, Milestone 6 (single route; PART5 *"One page only."*)

```
├── Hero
├── AnchorNav items={serviceGroups}          ← SERVER. Plain <a href="#id">. Zero JS. No scroll-spy.
├── AlternatingSections ×6
│   └── per group (id={group.slug}, scroll-margin-top):
│       ├── Heading level={2}
│       ├── Prose (overview)
│       ├── FeatureList (capabilities)       ← PART1's 9 / CONTENT_DATABASE's 8 flat services map in here
│       ├── FeatureList (typical deliverables)
│       ├── TechnologyList groups
│       └── Button variant="link"
├── Section id="industries" → FeatureGrid    [PART5 "Industries section at bottom"]
└── Section → CtaBanner content={cta.contact}
```

`AnchorNav` is a Server Component (settled). PART5 says *"Anchor navigation."* and FIGMA says *"Sticky anchor
navigation."* — **neither asks for an active-section indicator**. PART4's *"Active link"* belongs to the Navbar and
is pathname-based. `scroll-margin-top` on each `<section id>` clears the sticky header; `scroll-behavior: smooth`
on the root is disabled under `prefers-reduced-motion: reduce`. Stickiness is `position: sticky`, which is CSS.

The `/services` meta description contains the literal string **"Cloud & DevOps"** — see §12's JSON-LD note; this is
the route where the serialization bug bites.

### 11.6 `/careers` and `/careers/[slug]` — Phase 6, Milestone 7

```
/careers
├── Hero
├── Section "Life at IndieSoft"  → EditorialTwoColumn
├── Section "Engineering culture" → FeatureGrid
├── Section "Hiring process"     → Timeline           ← same component as the homepage process
├── Section "Benefits"           → FeatureGrid        ← PART4's "Benefits Grid" is this
├── Section id="internships"     → JobList roles={internships} emptyState
├── Section "Open positions"     → JobList roles={jobs} emptyState
│   └── JobCard ×n → EmptyState when none
└── Section → CtaBanner content={cta.contact}

/careers/[slug]
├── Breadcrumb  (+ BreadcrumbList JSON-LD)
├── Hero
├── Section Overview            → Prose
├── Section Responsibilities    → FeatureList variant="checklist"
├── Section Requirements        → FeatureList variant="checklist"
├── Section Preferred skills    → FeatureList
├── Section Technology stack    → TechnologyList      ← reused from products/
├── Section Application process → Timeline            ← third Timeline use
├── Section → ApplyForm jobSlug={role.slug}           ← Client
└── JsonLd schema={jobPostingSchema}
```

`id="internships"` is load-bearing: it is the homepage CTA's target (§11.2).

**Whether any job openings exist is [OWNER INPUT REQUIRED]**, and "none" is a legitimate answer — which is why
`JobList` takes a required `emptyState` and why `EmptyState` is a Phase 1 primitive rather than a nice-to-have. If
there are zero roles, `/careers/[slug]` generates zero static paths and `JobPosting` JSON-LD never renders; the
route still must build. Do not invent openings to make the page look populated.

### 11.7 `/about` and `/contact`

```
/about
├── Hero
├── Section Mission · Vision · Story → EditorialTwoColumn / Prose
├── Section "How we build"          → AlternatingSections
├── Section "Engineering principles" → FeatureGrid
├── Section "Products"              → EcosystemVisualization   ← second use (FIGMA "About — Product Ecosystem")
├── Section "Open source"           → Prose        [PART5 only; FIGMA omits it — hierarchy, include it]
├── Section "Future direction"      → Prose
└── Section → CtaBanner content={cta.contact}

/contact                                                       [FIGMA "Split layout"]
├── Hero (compact)
├── Section — two columns:
│   ├── contact info (email · location · response time)        [OWNER INPUT REQUIRED — none stated anywhere]
│   └── ContactForm subjects={contactSubjects}                 ← Client
├── Section id="faq" → FaqAccordion groupByCategory            ← same component as the product FAQ
└── JsonLd schema={faqPageSchema}
```

FIGMA omitting Open Source is **not** evidence there is no open-source work (CRITIQUE §0.2: the specs are
LLM-generated scaffolding — absence is not deferral). PART5 asks for the section; include it, and ask the owner what
goes in it. *"Nothing yet"* is a legitimate answer that removes the section rather than filling it with filler.

`/contact` is the only route where a contact address is unavoidable, and **no document contains one**.

### 11.8 Blog, legal, error routes, kitchen sink

```
/blog                                                          [Phase 8, Milestone 9]
├── Hero
├── category filter → plain <a> links to /blog?category=… or /blog/category/[slug]  (route shape per §4)
├── PostCard variant="featured" ×1                             [FIGMA]
└── PostCard variant="default" grid → EmptyState if none       [PART11 "No blog posts found in this category."]

/blog/[slug]
├── ScrollProgress target="#post"                              ← Client
├── Breadcrumb
├── Hero · PostMeta author publishedAt readingMinutes category
├── <article id="post"> → Prose (wraps the PostBlock renderer — body is readonly PostBlock[], not a string)
├── RelatedPosts posts={await getRelated(slug, 3)} → PostCard
└── JsonLd schema={blogPostingSchema}

/legal/privacy · /legal/terms                                  [Phase 7 "Company & Legal", Milestone 8]
└── Breadcrumb · Heading level={1} · Prose

app/not-found.tsx → EmptyState        [Phase 2, Milestone 3]
app/error.tsx     → ErrorState        ← "use client" is required by Next for error boundaries (see §13)

app/dev/kitchen-sink/page.tsx         [PART4 — mandatory; PART6 excludes /dev/* from the sitemap]
└── KitchenSinkSection ×~20, one per primitive, from app/dev/kitchen-sink/sections/*.tsx
```

Blog post *content* is **[OWNER INPUT REQUIRED]** and the titles carry a factual hazard: "Why We Chose PostgreSQL +
Prisma" asserts a real decision by real people, and the only corroboration anywhere is PART13 — a blueprint for a
**future** backend that does not exist in v1 (CRITIQUE §1.10). The article's premise may be false. Do not write the
post, and do not write its meta description, until the owner confirms the stack.

---

## 12. Reusable component inventory

Naming basis: PART8 — kebab-case files (`product-card.tsx`), PascalCase exports (`ProductCard`). Directory set is
fixed and identical in PART2 and PART4: `ui/ layout/ marketing/ forms/ products/ careers/ blog/` (the two documents
list them in different orders; that is cosmetic).

Form controls live in **`forms/`**, not `ui/` (ADR-005). PART4 is the component-library document and its directory
listing is the subject matter; PART2's *"reusable primitives"* list is prose making a different point (that
primitives exist and carry no business logic). A `forms/` primitive is still a reusable primitive — this
contradicts nothing in PART2, and it keeps `FormField`, `FormStatus`, `ContactForm` and `ApplyForm` co-located with
the controls they compose.

**The Phase 1 / Milestone 2 primitive list is incomplete and that is an error in the phase list, not a licence to
skip.** Phase 1 names Container, Section, Heading, Button, Badge, Card, Prose, Theme Toggle, Input, Textarea,
Select, Skip Link, Kitchen Sink. PART4 additionally mandates **Divider, Checkbox, Form Field, Breadcrumb, JsonLd,
VisuallyHidden, ScrollProgress**, and PART4's kitchen sink says *"Render every primitive… All variants, All
states"* — the kitchen sink cannot be complete without them, so Phase 1 cannot close without them. They are marked
**+P1** below and must be sequenced into Milestone 2.

### 12.1 `src/components/ui/`

| File | Export | Props | S/C | Mandated by | Reused by |
|---|---|---|---|---|---|
| `container.tsx` | `Container` | `{ size?: 'narrow'\|'default'\|'wide'; as?: ElementType; className?: string; children: ReactNode }` | Server | PART4 *"size: default \| narrow \| wide, as: semantic element"*; PART10 | Every route |
| `section.tsx` | `Section` | `{ background?: 'default'\|'subtle'\|'dark'; padding?: 'default'\|'compact'\|'none'; id?: string; as?: ElementType; className?: string; children: ReactNode }` | Server | PART4 *"background, padding, id, className. Never hardcode spacing"*; PART3 dark band | Every route |
| `heading.tsx` | `Heading` | `{ level: 1\|2\|3\|4\|5\|6; eyebrow?: string; subtitle?: string; align?: 'left'\|'center'; as?: ElementType; children: ReactNode }` | Server | PART4 *"level (h1–h6), eyebrow, subtitle, align. One H1 per page"* | Every route |
| `button.tsx` | `Button` | `{ variant?: 'primary'\|'secondary'\|'ghost'\|'link'; size?: 'sm'\|'md'\|'lg'; loading?: boolean; disabled?: boolean; iconLeft?: LucideIcon; iconRight?: LucideIcon; href?: string; type?: 'button'\|'submit' }` + `forwardRef` | Server-safe | PART4 variants/sizes/states, *"aria-busy during loading"*; PART10 | Every route |
| `icon-button.tsx` | `IconButton` | `{ icon: LucideIcon; label: string; variant?: ButtonVariant; size?: ButtonSize }` | Server-safe | PART10 *"Icon Button"*; PART7 *"Every icon-only control: aria-label"* | ThemeToggle, MobileDrawer, PreviewTopbar |
| `badge.tsx` | `Badge` | `{ variant: 'status'\|'category'\|'tech'; status?: ProductStatus; icon?: LucideIcon; children: ReactNode }` | Server | PART4 *"Use only for: Product status, Blog category, Technology tags"*; PART7 *"Never rely on color alone"* → `icon` | `/`, `/products`, `/products/[slug]`, `/blog`, `/blog/[slug]`, ecosystem nodes |
| `card.tsx` | `Card` | `{ variant?: 'outlined'\|'elevated'\|'subtle'; interactive?: boolean; as?: ElementType; className?: string; children: ReactNode }` | Server | PART4 *"outlined / elevated / subtle"*; PART10 *"Hover only when interactive"* | Base of every card on the site |
| `divider.tsx` **+P1** | `Divider` | `{ orientation?: 'horizontal'\|'vertical'; className?: string }` | Server | PART4 *"Divider — Horizontal and vertical variants"* | Footer, Prose, previews |
| `prose.tsx` | `Prose` | `{ size?: 'default'\|'lg'; children: ReactNode }` | Server | PART4 *"Blog, Legal pages, Long-form copy"* | `/blog/[slug]`, `/legal/*`, `/about`, product Overview |
| `feature-list.tsx` | `FeatureList` | `{ items: string[]; icon?: LucideIcon; variant?: 'feature'\|'checklist' }` | Server | PART10 Lists (*Ordered/Unordered/Definition* fall to `Prose`; *Timeline* lives in `marketing/`) | `/`, `/services`, `/careers/[slug]`, product cards |
| `skeleton.tsx` | `Skeleton` | `{ variant?: 'text'\|'block'\|'card'; className?: string }` | Server | PART7 *"Prefer skeletons over spinners"*; PART10 | `loading.tsx` boundaries |
| `empty-state.tsx` | `EmptyState` | `{ title: string; description: string; action?: CtaAction; secondaryAction?: CtaAction; illustration?: ReactNode }` | Server | PART10 *"Illustration built with SVG. Title. Description. Primary Action. Optional Secondary"*; PART11 | `/blog`, `/careers`, `not-found` |
| `error-state.tsx` | `ErrorState` | `{ title: string; description: string; retryHref?: string; supportHref?: string }` | Server | PART10 *"Friendly message / Retry button / Support link"*; PART11 | `app/error.tsx` (rendered by a client boundary) |
| `visually-hidden.tsx` **+P1** | `VisuallyHidden` | `{ as?: ElementType; children: ReactNode }` | Server | PART4 Utility Components | Site-wide |
| `skip-link.tsx` | `SkipLink` | `{ href?: string; children?: ReactNode }` | Server | PART4 Utility; PART6/PART14 a11y checklists | Root layout |
| `theme-toggle.tsx` | `ThemeToggle` | `{}` | **Client** | PART2 client list; PART4 Utility | Navbar, optional footer bottom row |
| `scroll-progress.tsx` **+P1** | `ScrollProgress` | `{ target?: string }` | **Client** | PART4 Utility *"Scroll Progress"*; PART8 `useScrollProgress` | `/blog/[slug]` only |
| `json-ld.tsx` **+P1** | `JsonLd` | `{ schema: JsonLdSchema }` | Server | PART4 Utility; PART6 *"Create reusable JsonLd component… Use typed objects"* | Every route |
| `noscript-notice.tsx` | `NoScriptNotice` | `{ message: string }` | Server | PART4 *"NoScript Notice (optional)"* — **optional** | Build only if PART7's JS-disabled pass surfaces a real need; otherwise omit cleanly (MASTER_PROMPT) |
| ~~`table.tsx`~~ | — | — | — | PART10 *"Tables: **Future-ready styling**"* | **Deferred.** No v1 route renders a data table (PART9 *"Avoid speculative abstractions"*). The dashboard-preview table is a different, non-semantic component (§12.9) |

**`JsonLd` is not a thin wrapper — it is a bug fix.** It renders the serialized schema as `<script>` **children**,
never via `dangerouslySetInnerHTML`, using `src/utils/serialize-json-ld.ts` which escapes `<`, `>`, `&`, U+2028 and
U+2029 to `\uXXXX`. React escapes text children (`&` → `&amp;`) and `<script>` is an HTML **raw-text** element, so
the parser does **not** decode the entity back. Ship `"Cloud & DevOps"` naively and crawlers read
`Cloud &amp; DevOps`. That exact string is in the service list **and** the `/services` meta description — this is a
live bug on a shipping route, not a hypothesis. Escaping all **five** characters to `\uXXXX` neutralizes
`</script>` breakout *and* leaves nothing for React to escape, making both rendering paths byte-identical, and
satisfies PART6's *"No dangerouslySetInnerHTML unless audited"* by avoiding the API entirely. The implementation is
owned by §18.3 — use it verbatim, and note that U+2028/U+2029 must be written as escape sequences (`' '`), never
as literal characters, which an editor will silently "tidy" into spaces. `src/types/json-ld.ts` hand-rolls **six
schema types plus three shared sub-objects** (Organization | SoftwareApplication | BlogPosting | JobPosting |
FAQPage | BreadcrumbList, plus PostalAddress, Place, ContactPoint); `schema-dts` is rejected. Verify in the kitchen sink by rendering `&` and `<`, viewing source, and
running the Rich Results Test.

### 12.2 `src/components/forms/`

| File | Export | Props | S/C | Mandated by | Reused by |
|---|---|---|---|---|---|
| `form-field.tsx` **+P1** | `FormField` | `{ id: string; label: string; description?: string; hint?: string; error?: string; required?: boolean; children: ReactNode }` | Server | PART4 *"Composed of: Label, Description, Control, Error, Hint"*; PART7 *"Never rely on placeholder text as labels"* | ContactForm, ApplyForm, kitchen sink |
| `input.tsx` | `Input` | `{ type?: 'text'\|'email'\|'tel'\|'url'; state?: 'default'\|'error'\|'success' } & InputHTMLAttributes` + `forwardRef` | Server-safe | PART4 *"Supports: text email tel url. States: error success disabled"* | ContactForm, ApplyForm |
| `textarea.tsx` | `Textarea` | `{ state?: 'default'\|'error'\|'success'; rows?: number } & TextareaHTMLAttributes` + `forwardRef` | Server-safe | PART4 | ContactForm, ApplyForm |
| `select.tsx` | `Select` | `{ options: SelectOption[]; placeholder?: string } & SelectHTMLAttributes` + `forwardRef` | Server-safe | PART4 *"Native first unless custom behavior required"* → native `<select>`, zero JS | ContactForm |
| `checkbox.tsx` **+P1** | `Checkbox` | `{ id: string; label: string } & InputHTMLAttributes` | Server-safe | PART4 *"Accessible label. Focus ring"*; PART10 | Kitchen sink; any consent field the owner requires |
| `form-status.tsx` | `FormStatus` | `{ state: 'idle'\|'submitting'\|'success'\|'error'; message?: string }` — renders `role="status"` / `aria-live="polite"` | Server-safe | PART2 *"Shared success and error UI"*; PART7 *"Announce errors"*; PART11 | ContactForm, ApplyForm |
| `contact-form.tsx` | `ContactForm` | `{ subjects: SelectOption[] }` | **Client** | PART2 client list; PART5 *"Fields: Name, Email, Company (optional), Subject, Message. Client-side validation"* | `/contact` |
| `apply-form.tsx` | `ApplyForm` | `{ jobSlug: string }` | **Client** | PART2 *"Apply form"*; PART5 *"Apply Form"*; **PART13** (settled: apply via `:slug` + `phone`, **no `jobId`**) | `/careers/[slug]` |

`ApplyForm` takes `jobSlug` only. PART6's payload lists `jobId`; PART13 is the contract document and wins
(settled) — the endpoint is `POST /api/v1/careers/:slug/apply` and the payload carries `phone`, not `jobId`. Fix
PART6 in the errata PR. Fields: name, email, phone, resume, coverLetter, portfolio.

Both forms consume the domain result type `{ ok: boolean; message: string; errors?: FieldError[] }` where
`FieldError = { field: string; message: string }`. PART6 types the **domain** value the UI consumes; PART13's
`{ success, message, data, errors }` is the **wire** format and the API Client layer maps between them — not a
conflict. `errors?` is what feeds `FormField`'s error slot (PART4) and PART7's *"Announce errors"*, and adopting
PART13's `{ field, message }` element verbatim **is** PART13's *"Mirror validation on frontend."* The residual seam
(a future 422 carrying field errors has nowhere to go in the two-field shape) goes in INTEGRATION.md, which PART6
already requires.

Shared validation lives in `src/lib/validation.ts` (PART2 *"Shared validation"*), never in components.

**Keep `Textarea` dumb.** PART4 offers *"Auto-resize optional. Character counter optional."* — implement neither in
the primitive. Both need state, and adding them turns every textarea on the site into a client component. If a
counter is wanted, the client `ContactForm` owns the count and passes it to `FormField`'s `hint`. This is the
difference between one client leaf and a client subtree.

### 12.3 `src/components/layout/`

| File | Export | Props | S/C | Mandated by | Reused by |
|---|---|---|---|---|---|
| `theme-provider.tsx` | `ThemeProvider` | `{ children: ReactNode }` | **Client** | next-themes (PART1/MASTER_PROMPT); Phase 2 | Root layout |
| `navbar.tsx` | `Navbar` | `{ nav: Navigation }` | Server shell | PART4 *"Sticky, Accessible, Keyboard navigation, Mobile drawer, Active link, Theme toggle, CTA button"* | Root layout |
| `sticky-header.tsx` | `StickyHeader` | `{ children: ReactNode }` | **Client** (scroll listener only) | PART3 *"Desktop: Sticky transparent → solid on scroll"*; PART10 | Root layout |
| `nav-links.tsx` | `NavLinks` | `{ items: NavLink[]; orientation?: 'horizontal'\|'vertical' }` | **Client** (`usePathname`) | PART4 *"Active link"* | Navbar, MobileDrawer |
| `mobile-drawer.tsx` | `MobileDrawer` | `{ items: NavLink[]; cta: CtaAction }` | **Client** | PART2 *"Mobile navigation"*; PART3 *"Accessible drawer"*; PART10 *"Focus trap / Escape closes drawer"* | Root layout |
| `footer.tsx` | `Footer` | `{ columns: FooterColumn[]; social: SocialLink[]; legalName: string; foundedYear: number }` | Server | PART3 *"Four-column layout"*; PART4 *"Contains"*; PART5; FIGMA — **OQ-2** | Root layout |
| `footer-column.tsx` | `FooterColumn` | `{ title: string; links: NavLink[] }` | Server | PART3; PART5 | Footer ×4 |
| `breadcrumb.tsx` **+P1** | `Breadcrumb` | `{ items: BreadcrumbItem[] }` — emits `BreadcrumbList` via `JsonLd` | Server | PART4 *"Only on nested routes. Use schema-friendly markup"*; PART6 | `/products/[slug]`, `/careers/[slug]`, `/blog/[slug]`, `/legal/*` |

`Breadcrumb`'s *"only on nested routes"* is enforced by **placement**, not by a prop. There is no `hidden` prop; if
a page shouldn't have one, don't render one.

**OQ-2 — footer columns. Confirm this; it is a 30-second yes, not an open question.**
Recommend **four**: Company · Products · Resources · Legal, with `/services` in Company, and Social + copyright in
the bottom row. This satisfies PART3 verbatim (*"Four-column layout"*), FIGMA verbatim, CONTENT_DATABASE_TEMPLATE
(the declared editorial source of truth) verbatim, and PART4's *"Contains"* verbatim. It leaves only PART5's word
*"Columns"* unmet, corrected in a docs PR. **PART4 does not support the five-column reading** — it says *"Contains"*,
not *"Columns"*, and its list includes **Social**, which PART5 and FIGMA both place in the bottom row; so PART4's
list is demonstrably a *membership* list and the five-column camp is PART5 alone. A Services column is also bad IA
on the site's own terms: PART5 says *"Services Page — One page only. Anchor navigation"*, so a Services column
would be six anchor links into a single route. Recorded as owner-facing only because PART3 and PART5 are both on the
authoritative list and each owns a different axis (layout vs. content IA), so no rule mechanically arbitrates. The
data-driven footer means a reversal is a content edit either way.

Footer social links and the legal entity name are **[OWNER INPUT REQUIRED]**.

### 12.4 `src/components/marketing/`

| File | Export | Props | S/C | Mandated by | Reused by |
|---|---|---|---|---|---|
| `hero.tsx` | `Hero` | `{ eyebrow?: string; title: string; description: string; badge?: ReactNode; primaryCta: CtaAction; secondaryCta?: CtaAction; visual?: ReactNode }` | Server | PART4 *"Eyebrow, Heading, Description, CTAs, Product ecosystem visual"*; PART11; FIGMA | **8 routes** — `/`, `/products`, `/products/[slug]`, `/services`, `/careers`, `/careers/[slug]`, `/about`, `/contact`, `/blog` |
| `ecosystem-visualization.tsx` | `EcosystemVisualization` | `{ root: EcosystemNodeData; nodes: EcosystemNodeData[]; caption: string }` | Server (CSS-only) | PART3 *"Signature Element"*; PART4 Hero; FIGMA; Milestone 4 | `/` hero, `/about` |
| `ecosystem-node.tsx` | `EcosystemNode` | `{ node: EcosystemNodeData; index: number; isRoot?: boolean }` | Server | Extracted to keep the parent under PART2's ~300-line rule | EcosystemVisualization |
| `feature-grid.tsx` | `FeatureGrid` | `{ items: FeatureItem[]; columns?: 2\|3; variant?: 'grid'\|'list' }` | Server | PART4 *"Alternating layouts. Avoid repetitive grids"* | `/`, `/products/[slug]`, `/services`, `/careers`, `/about` |
| `alternating-sections.tsx` | `AlternatingSections` | `{ items: AlternatingItem[] }` where `AlternatingItem = { id, eyebrow?, title, body, bullets?, media? }` | Server | PART3 *"Alternating content blocks"*; FIGMA *"6 service groups in alternating split layouts"* | `/` services, `/services`, `/products/[slug]`, `/about` |
| `editorial-two-column.tsx` | `EditorialTwoColumn` | `{ heading: ReactNode; children: ReactNode }` | Server | PART3 *"Editorial two-column"*; FIGMA *"Why IndieSoft"* | `/`, `/about`, `/careers`, product Problem/Solution (Option A) |
| `timeline.tsx` | `Timeline` | `{ steps: TimelineStep[]; orientation?: 'responsive'\|'vertical'; startIndex?: number }` | Server | PART4 *"Sequential process. Accessible ordered list"*; FIGMA; PART10 Lists | `/` process, `/careers` hiring, `/careers/[slug]` application |
| `cta-banner.tsx` | `CtaBanner` | `{ content: CtaBannerContent }` where `CtaBannerContent = { id, title, description?, actions: CtaAction[] }` | Server | PART4 *"Large, reusable. **No page-specific copy**"*; FIGMA | **7+ routes** |
| `faq-accordion.tsx` | `FaqAccordion` | `{ items: FAQ[]; groupByCategory?: boolean }` | **Server** (native `<details>/<summary>`) | PART4 *"Keyboard accessible. Uses aria-expanded. Animated with CSS"*; PART5; PDG | `/contact`, all 3 product pages |
| `anchor-nav.tsx` | `AnchorNav` | `{ items: AnchorItem[] }` | **Server** (plain `<a href="#id">`, zero JS) | PART5 *"Anchor navigation"*; FIGMA *"Sticky anchor navigation"* | `/services` |

**`FaqAccordion` is a Server Component using native `<details>`/`<summary>`** (settled). PART4's *"Uses
aria-expanded"* names a mechanism, but the native disclosure exposes expanded/collapsed to assistive tech, which
satisfies PART4's **intent**; PART9 says *"Prefer built-in browser APIs"*; PART2's client list doesn't sanction it;
and a `useState` accordion would make the FAQ client on `/contact` **and all three product pages** — four routes
paying for a widget the platform ships. Two riders:

1. **FAQPage JSON-LD requires the answers in the DOM.** `<details>` keeps them there even when collapsed, so the
   schema stays valid. A JS accordion that unmounts answers would silently invalidate it.
2. **Animate with `grid-template-rows: 0fr → 1fr`** on the `<details>` content wrapper. This is a **documented
   deviation** from PART7's *"Avoid animating: height"*, recorded in DESIGN.md rather than silently violated. The
   justification is precise: a layout shift within 500ms of a user interaction is excluded from CLS **by
   definition**, so the metric PART7's rule protects is not at risk here.

**`AnchorNav` is a Server Component** — see §11.5. This removes one entry from the client budget.

### 12.5 `src/components/products/`

| File | Export | Props | S/C | Mandated by | Reused by |
|---|---|---|---|---|---|
| `product-card.tsx` | `ProductCard` | `{ product: Product; variant?: 'featured'\|'compact'; showPreview?: boolean; showHighlights?: boolean }` | Server | PART3; PART4 *"Fields: Name, Status, Description, Stack, Preview, CTA"*; PART5; FIGMA | `/`, `/products` |
| `product-grid.tsx` | `ProductGrid` | `{ products: Product[]; variant?: 'featured'\|'compact' }` | Server | FIGMA *"Listing — Responsive card grid"* | `/`, `/products` |
| `dashboard-preview.tsx` | `DashboardPreview` | `{ spec: DashboardPreviewSpec; size?: 'card'\|'large' }` | Server | PART3 *"handcrafted using HTML/CSS. No screenshots"*; PART4 *"Reusable blocks"*; PART10; PDG | `/` cards ×3, `/products/[slug]` ×3 |
| `preview/preview-frame.tsx` | `PreviewFrame` | `{ variant: 'browser'\|'app'\|'device'; title: string; children: ReactNode }` | Server | §12.9 | All 6 preview sites |
| `preview/preview-sidebar.tsx` | `PreviewSidebar` | `{ items: PreviewNavItem[]; activeIndex?: number }` | Server | §12.9 | Dairy360, Nexora |
| `preview/preview-topbar.tsx` | `PreviewTopbar` | `{ title: string; badge?: PreviewBadge }` | Server | §12.9 | Print360 |
| `preview/preview-stat-row.tsx` | `PreviewStatRow` | `{ stats: PreviewStat[] }`, `PreviewStat = { label, value, delta?, trend?: 'up'\|'down'\|'flat' }` | Server | §12.9 | All 3 products |
| `preview/preview-table.tsx` | `PreviewTable` | `{ columns: PreviewColumn[]; rows: PreviewCell[][] }` | Server | §12.9; PART10 striped/hover | All 3 products |
| `preview/preview-chart.tsx` | `PreviewChart` | `{ type: 'bar'\|'line'; series: number[]; label: string }` — inline SVG, no chart library | Server | §12.9; PART6 *"No heavy libraries"*; PART10 *"Build using SVG, CSS, HTML"* | Dairy360, Nexora |
| `technology-list.tsx` | `TechnologyList` | `{ groups: TechGroup[]; variant?: 'full'\|'compact' }`, `TechGroup = { category, items: { name, note }[] }` | Server | PART4 *"Uses icons and badges"*; PDG *"Avoid logo walls without explanation"* → `note` is **required** | `/products/[slug]`, `/products`, `/services`, `/careers/[slug]` |
| `architecture-diagram.tsx` | `ArchitectureDiagram` | `{ layers: ArchitectureLayer[]; variant?: 'full'\|'inline' }` | Server | PDG *"Client ↓ API ↓ Business Layer ↓ Database"*; FIGMA | `/products/[slug]`, `CaseStudyPreview` |
| `product-roadmap.tsx` | `ProductRoadmap` | `{ now: string[]; next: string[]; future: string[] }` | Server | PDG *"Now / Next / Future. **Do not promise dates unless confirmed**"*; PART5; PART9 | `/products/[slug]` |
| `case-study-preview.tsx` | `CaseStudyPreview` | `{ caseStudy: CaseStudy }` | Server | PART4 *"Problem / Solution / Architecture / Stack / CTA"*; PART5 *"Exactly two"*; FIGMA | `/` |

`ProductStatus` is a single union sourced from one type: `'Available' | 'In Development' | 'Research' |
'Coming Soon'`. Display casing is deliberate: three documents give these exact strings and lowercasing them would be precisely the invention PART9 forbids in the sentence being quoted. PART9: *"Do not invent additional statuses."* **Which status each of Dairy360, Print360 and Nexora
actually holds is [OWNER INPUT REQUIRED]** — this is a factual claim about shipped software.

Roadmap contents and case-study outcomes are **[OWNER INPUT REQUIRED]**. PDG explicitly forbids promising dates
unless confirmed, and PART5 forbids fake metrics; a case study with an invented outcome violates both.

### 12.6 `src/components/careers/`

| File | Export | Props | S/C | Mandated by | Reused by |
|---|---|---|---|---|---|
| `job-card.tsx` | `JobCard` | `{ role: Career }` where `Career.type: 'job' \| 'internship'` | Server | PART4 *"Job Card"* **and** *"Internship Card"* — collapsed to one per PART4 *"Never create page-specific cards if composition works"* | `/careers` ×2 sections |
| `job-list.tsx` | `JobList` | `{ roles: Career[]; emptyState: EmptyStateContent }` | Server | PART5 *"Open positions"*; PART10/PART11 empty states | `/careers` ×2 sections |

PART4's *"Hiring Process Timeline"*, *"Benefits Grid"* and *"Application Form"* appear under Career Components but
justify **no new files**: they are `marketing/timeline.tsx`, `marketing/feature-grid.tsx` and
`forms/apply-form.tsx` respectively. Document the collapse (PART12: *"Document assumptions where appropriate"*).

### 12.7 `src/components/blog/`

| File | Export | Props | S/C | Mandated by | Reused by |
|---|---|---|---|---|---|
| `post-card.tsx` | `PostCard` | `{ post: BlogPost; variant?: 'default'\|'featured' }` | Server | PART4 *"Post Card"*; FIGMA *"Featured post / Grid of remaining"* | `/blog`, `RelatedPosts` |
| `post-meta.tsx` | `PostMeta` | `{ author: Author; publishedAt: string; readingMinutes: number; category: string }` | Server | PART4 *"Author metadata / Reading time / Category badge"* | `/blog/[slug]`, PostCard |
| `related-posts.tsx` | `RelatedPosts` | `{ posts: BlogPost[] }` | Server | PART4 *"Related Posts"*; Milestone 9 | `/blog/[slug]` |

`RelatedPosts` is fed by `BlogRepository.getRelated(slug, limit)` (settled method set: `getAll()` / `getBySlug()`,
plus `getRelated` on blog only). The post body is `ui/prose.tsx`; the category badge is `ui/badge.tsx`
`variant="category"`. **Defer the TOC heading-extraction logic** — ship the typed component and the placeholder
slot, or omit cleanly per MASTER_PROMPT.

### 12.8 Reuse map — where a naive build duplicates

This table is the review checklist. Every row is a place a competent engineer would plausibly create a second
component, and PART4's *"Never create page-specific cards if composition works"* plus PART8's *"No duplicated
utility chains"* say not to.

| Component | Shared by | The duplication that must not happen |
|---|---|---|
| **`ProductCard`** | `/` centerpiece · `/products` grid | **The named risk.** FIGMA gives the home card a dashboard preview; PART5's `/products` card fields (*Name, Description, Status, Technologies, CTA*) have **no** preview. Naive: `HomeProductCard` + `ProductsListCard`. Correct: one component, `variant='featured'\|'compact'` + `showPreview`. Most-specific resolves the field-set difference cleanly — PART5 governs `/products`, FIGMA governs the home card. This is a variant, not two components. |
| **`CtaBanner`** | `/` ×2 · `/products` · `/products/[slug]` · `/services` · `/careers` · `/about` — **7+ sites** | Naive: `CareersCta`, `ContactCta`, `ProductCta` with copy inline. PART4: *"**No page-specific copy**"*; MASTER_PROMPT: *"No hardcoded content outside src/content"*. Correct: `src/content/cta.ts` exports keyed `CtaBannerContent` records; the component takes `content` and renders. The home Careers CTA's dark band is the **`Section`**'s job, not a CtaBanner variant. |
| **`FaqAccordion`** | `/contact` (5 categories) · all 3 product pages — **4 routes** | Naive: `ContactFaq` + `ProductFaq`. The only difference is the `FAQ[]` and whether categories group → `groupByCategory`. Both emit FAQPage JSON-LD via the shared `JsonLd`. PDG's *"Avoid duplicate answers across products"* is a **content** constraint on `src/content/faq.ts`, not a reason for a second component. |
| **`Timeline`** | `/` process (7 steps) · `/careers` hiring · `/careers/[slug]` application — **3 sites** | Naive: `ProcessTimeline` + `HiringProcessTimeline` — and PART4 *literally lists* "Hiring Process Timeline" as a Career Component, which is the trap. Same shape: an ordered sequence of `{ title, description }`. FIGMA's *"Horizontal on desktop / Vertical on mobile"* is **one responsive component**, not two DOM trees (PART7: *"Never render different trees on mount"*). |
| **`Hero`** | 8 routes | Naive: `ProductHero`, `CareerHero`, `BlogHero`. PDG's product hero (name + status badge + one-sentence value prop + 2 CTAs + code-built preview) **is** `Hero` with its `badge` and `visual` slots filled. Slots over subclasses (PART8 *"Prefer composition over inheritance"*). The `visual` and `badge` slots exist precisely to prevent a second hero. |
| **`FeatureGrid`** | `/` why · `/products/[slug]` benefits + use cases · `/services` capabilities · `/careers` benefits + culture · `/about` principles | PART4's "Benefits Grid" is this. Watch PART3's *"No repeated layouts"* / DESIGN_QA's *"No repeated layouts more than twice"* — satisfied by alternating `variant`/`columns` and interleaving `AlternatingSections` and `EditorialTwoColumn`, **not** by cloning the component. Note the rule appears twice in two strengths and the stricter, unqualified phrasing is in the higher-authority document (PART3). |
| **`TechnologyList`** | `/products/[slug]` · `/products` compact card · `/services` per group · `/careers/[slug]` | Naive: a `TechStack` in `products/` and another in `careers/`. One component, `groups` prop. |
| **`ArchitectureDiagram`** | `/products/[slug]` (PDG mandatory) · `CaseStudyPreview` (PART4 "Architecture") | The case-study card needs a compact render → `variant='inline'`, not a second diagram. |
| **`JobCard`** | `/careers` open positions · `/careers` internships | PART4 lists "Job Card" **and** "Internship Card", but the same document forbids page-specific cards and PART2 types a single `Career`. One component, discriminated by `Career.type`. |
| **`Card`** | base of ProductCard, JobCard, PostCard, CaseStudyPreview, FeatureGrid items, EcosystemNode | Naive: each card re-implements the border/radius/padding utility chain. PART8: *"No duplicated utility chains. Create helper components instead of repeating layouts."* This is also the mechanism by which the elevation mapping (surface→none, raised→`shadow-sm`, overlay→`shadow-md`, modal→`shadow-lg`) is applied in exactly one place. |
| **`Badge`** | product status (cards, hero, ecosystem nodes) · blog category · tech tags | PART4 restricts Badge to exactly these three uses. Adding a fourth use is a spec violation, not a design choice. |
| **`Breadcrumb`** | `/products/[slug]` · `/careers/[slug]` · `/blog/[slug]` · `/legal/*` | Enforced by placement. |
| **`EmptyState`** | `/blog` empty category · `/careers` zero openings | Both are **real v1 states**, not hypotheticals. |
| **`DashboardPreview` primitives** | 3 product pages · 3 home cards | **The single largest duplication risk in the project.** See §12.9. |

### 12.9 The signature ecosystem visualization

PART3: *"Create a coded ecosystem visualization. Nodes: IndieSoft ↓ Dairy360 ↓ Print360 ↓ Nexora. Connect with
elegant SVG lines. Subtle animation only. **No mind-map appearance.**"* FIGMA places it in the hero's right column
with *"Animated SVG connections"*; it is reused on `/about`. **Server Component, CSS-only animation, zero JS.**

**Structure: HTML nodes + one SVG connector layer behind them.** Do **not** draw the labels in SVG — `<text>` scales
with the viewBox, which breaks PART3's *"No arbitrary font sizes"* and the PART10 type scale, and it will not wrap
at 320px.

```tsx
// src/components/marketing/ecosystem-visualization.tsx — Server Component
<figure className="relative mx-auto w-full max-w-sm" aria-describedby="eco-cap">
  {/* Connector layer: axis-aligned only, geometry-locked to the node grid */}
  <svg
    className="pointer-events-none absolute inset-0 h-full w-full"
    viewBox="0 0 100 100"
    preserveAspectRatio="none"        // exact % sync with the HTML grid
    aria-hidden="true"
    focusable="false"
  >
    <g className="eco-lines" stroke="var(--line)" strokeWidth="1" fill="none"
       vectorEffect="non-scaling-stroke">
      <path className="eco-line" style={{ '--i': 0 } as CSSProperties} d="M 12 14 L 12 38" />
      <path className="eco-line" style={{ '--i': 1 } as CSSProperties} d="M 12 38 L 26 38" />
      <path className="eco-line" style={{ '--i': 2 } as CSSProperties} d="M 12 38 L 12 64" />
      <path className="eco-line" style={{ '--i': 3 } as CSSProperties} d="M 12 64 L 26 64" />
      <path className="eco-line" style={{ '--i': 4 } as CSSProperties} d="M 12 64 L 12 90" />
      <path className="eco-line" style={{ '--i': 5 } as CSSProperties} d="M 12 90 L 26 90" />
    </g>
  </svg>

  {/* Real, focusable, screen-readable content */}
  <ol className="relative grid gap-8">
    <li><EcosystemNode node={root} index={0} isRoot /></li>
    {nodes.map((n, i) => <li key={n.slug}><EcosystemNode node={n} index={i + 1} /></li>)}
  </ol>

  <figcaption id="eco-cap" className="sr-only">{caption}</figcaption>
</figure>
```

`EcosystemNode` renders `<Link href={\`/products/${node.slug}\`}>` wrapping a `Card variant="outlined" interactive`
+ product name + `Badge variant="status"` (PART7: *"Never rely on color alone"* — the status is text). Link target
≥ 44×44 (PART3). The caption comes from `src/content/` — e.g. *"IndieSoft builds three products: Dairy360, Print360
and Nexora."*

**Why `preserveAspectRatio="none"` + `vector-effect="non-scaling-stroke"` is the load-bearing trick.** The connector
geometry is expressed in the same percentage space as the CSS grid, so the lines land on node edges at **every
breakpoint with no JS measurement** — no `useEffect`, no `ResizeObserver`, no `window` read. That is what keeps it a
Server Component and removes it from the hydration surface entirely (PART7: *"Never depend on window during SSR"*).
Non-uniform scaling would normally distort stroke widths; `non-scaling-stroke` fixes them. And because every segment
is **axis-aligned** — right angles only, no curves, no radii — skew is geometrically impossible. **The constraint
that makes it accessible is the same one that makes it look like an architecture diagram.**

**Animation** (PART3 *"Subtle animation only"*; PART7 *"Animate only opacity / transform"*):

```css
.eco-line {
  transform-box: fill-box;
  transform-origin: top left;
  animation: eco-draw 300ms ease-out both;
  animation-delay: calc(var(--i) * 80ms);
}
@keyframes eco-draw { from { transform: scale(0); } to { transform: scale(1); } }

@media (prefers-reduced-motion: reduce) {
  .eco-line, .eco-node { animation: none; }
}
```

`scale()` is a **transform**, so this yields a line-draw without touching `stroke-dashoffset` — which is neither
`opacity` nor `transform` and would violate PART7's *"Animate Only"* rule. Nodes fade and `translateY(8px) → 0` on
the same 80ms stagger. Each step ≤ 400ms (permitted; PART3's "150–300ms" is stale prose). One-shot entrance only
(ANIMATION_SYSTEM: *"A single entrance sequence on first load"*, *"Avoid autoplay loops"*, *"Never animate purely
for decoration"*) — no traveling pulse, no looping dot.

**How it avoids looking like a mind map** — six concrete rules, each falsifiable at review:

1. **One directional spine, not a radial hub.** A mind map is centre-out and radial. PART3's own notation is a
   single descending chain (IndieSoft ↓ Dairy360 ↓ Print360 ↓ Nexora) — honour it literally: one vertical rail at
   x=12 that products branch off in reading order. A hub-and-spoke of IndieSoft-with-three-arms **is** the mind-map
   silhouette and is exactly what is forbidden.
2. **Orthogonal right-angle connectors**, uniform 1px `--line`. Mind maps use organic, tapering, curved branches.
3. **Rectangular nodes from the `Card` token set** — same radius, border and padding as every other card on the
   site. Never ellipses or bubbles.
4. **Uniform node size.** Mind maps encode hierarchy through size; here the root is distinguished only by its label.
5. **No arrowheads, no per-branch colours, no varying stroke weights.** Monochrome `--line`; the accent appears at
   most once (PART3 *"Minimal color accents"*).
6. **It reads as a deployment rail** — the same visual family as `ArchitectureDiagram` (Client ↓ API ↓ Business
   Layer ↓ Database), which is what makes the site's diagrams feel like one system.

**Responsive:** the `<ol>` is a single-column grid at every breakpoint; only `gap` and `max-width` change. The
percentage-space SVG follows automatically. No breakpoint-specific geometry, no second DOM tree.

**Accessibility:** the SVG is `aria-hidden` decoration; the meaning is carried by the real `<ol>` of links plus the
`sr-only` `<figcaption>`. A screen-reader user gets an ordered list of four named products with statuses, which is
the actual information.

### 12.10 Dashboard preview primitives

Mandated five times over: PART3 *"handcrafted using HTML/CSS. No screenshots"* · PART4 *"Built using CSS. No
screenshots. **Reusable blocks**"* · PART7 *"Dashboard previews built from HTML/CSS"* · PART10 *"**Reusable
components.** Do not hardcode product screenshots"* · PDG *"HTML/CSS/SVG, Responsive, Matches IndieSoft design
system, **Reusable components**, No screenshots"*. All Server Components; inline SVG for charts; **no chart
library** (PART6 *"No heavy libraries"*).

**The composition rule that prevents duplication: `DashboardPreview` is data-driven, not three hand-built layouts.**

```ts
// src/types/preview.ts
export type PreviewBlock =
  | { kind: 'stats'; stats: PreviewStat[] }
  | { kind: 'chart'; type: 'bar' | 'line'; series: number[]; label: string }
  | { kind: 'table'; columns: PreviewColumn[]; rows: PreviewCell[][] };

export interface DashboardPreviewSpec {
  frame: 'browser' | 'app' | 'device';
  title: string;
  sidebar?: PreviewNavItem[];
  topbar?: { title: string; badge?: PreviewBadge };
  blocks: PreviewBlock[];
  caption: string;   // required — carries the meaning in text
}
```

`DashboardPreview` switches over `blocks` and renders the primitive. **The specs live in
`src/content/products.ts`** (MASTER_PROMPT: *"All content must come from typed files in src/content"*), so all
three previews are **content, not code**. Adding a fourth product (PDG: *"Dairy360, Print360, Nexora, **Future
products**"*) means adding one spec object and **zero new components** — that is the test this design is built to
pass.

| Product | frame | sidebar | blocks |
|---|---|---|---|
| **Dairy360** — multi-tenant dairy ERP | `browser` | Collection · Analytics · Accounting · Inventory · Payments | `stats` → `chart` (SNF/FAT trend, line) → `table` (collection entries) |
| **Print360** — offline-first, React Native, Bluetooth, QR, invoices | `device` | — (mobile app) | `topbar` with offline `badge` → `stats` → `table` (invoice queue) |
| **Nexora** — admissions, attendance, examination, communication | `browser` | Admissions · Attendance · Examination · Communication | `stats` → `chart` (attendance, bar) → `table` |

Six primitives, three content objects, six render sites. **`PreviewFrame.variant='device'` is specifically what
stops Print360 from becoming a bespoke `Print360Preview`** — it is the one product whose form factor differs, and
it is therefore the one place the abstraction would break if `variant` didn't exist.

**Accessibility.** The preview is illustrative, so `aria-hidden="true"` goes on the mock UI (PART7: *"Decorative
SVGs: aria-hidden"*), wrapped in a `<figure>` whose `<figcaption className="sr-only">` carries `spec.caption`
(PART3: *"Meaningful alt text"*). **Never expose fake table rows to a screen reader as data.** Entrance reveal only,
none under reduced motion (ANIMATION_SYSTEM permits *"small indicators, charts or highlights"* to animate but says
*"Avoid autoplay loops"*).

**Honesty — this is the strictest rule in the section.** Every number rendered by `PreviewStatRow`, `PreviewChart`
and `PreviewTable` is **invented UI sample data**. It must never be framed as a company or customer metric — PART5:
*"Why IndieSoft — **No fake metrics**"*. Three enforcement rules: use obviously illustrative sample values; keep the
caption explicitly descriptive (*"Illustrative preview of the Dairy360 collection dashboard"*); and **never surface
a preview number in marketing copy**. A reviewer who finds a preview figure quoted in a heading has found a bug.

### 12.11 PART2's ~300-line split rule — components at risk

PART2: *"Every component should have one responsibility. **Split components exceeding ~300 lines.**"* Flagging these
now is cheaper than a Phase 5 refactor.

| At risk | Why | Split |
|---|---|---|
| **`app/dev/kitchen-sink/page.tsx`** | **Certain breach, by far the worst.** PART4 mandates every primitive in *"Light mode, Dark mode, All variants, All states"* — ~20 primitives × 4 variants × 6 states. Easily 800+ lines. | One `KitchenSinkSection` per primitive in `app/dev/kitchen-sink/sections/*.tsx`; the page composes them. Plan for this in Phase 1, not when it breaches. |
| **`navbar.tsx`** | Desktop nav + drawer + toggle + CTA + scroll shell + active link in one file is the classic 400-line component. | **Already split four ways** by design: `sticky-header` (client, scroll), `nav-links` (client, pathname), `mobile-drawer` (client, focus trap), `navbar` (server shell). The split is a client-boundary decision first and a line-count decision second. |
| **`ecosystem-visualization.tsx`** | SVG paths + node grid + keyframes + content mapping. | Already split: `ecosystem-node.tsx` extracted; keyframes live in `src/styles/`. |
| **`dashboard-preview.tsx`** | Would be ~600 lines if the three products were hand-laid-out. | Prevented by §12.10's spec-driven design — the orchestrator stays ~60 lines. |
| **`contact-form.tsx`** | 5 fields + select + validation + submit + status + mock async. | Validation → `lib/validation.ts`; status UI → `form-status.tsx`; mock submit → `lib/repositories/contact-repository.ts`. |
| **`apply-form.tsx`** | 6 fields including file upload. | Same three extractions; shares `FormField` / `FormStatus`. |
| **`footer.tsx`** | 4 columns × links + social + copyright. | `footer-column.tsx`; columns from `src/content/navigation.ts`. |
| **`timeline.tsx`** | Horizontal-desktop + vertical-mobile invites two full branches. | One `<ol>`, responsive utilities only. If a genuine second DOM is unavoidable, split into `timeline-step.tsx` + orientation classes — **do not render two trees** (PART7: *"Never render different trees on mount"*). |
| **`app/products/[slug]/page.tsx`** | 11–13 sections under either OQ-1 option. | The page is composition only: each section is one `<Section>` + one component. If it passes ~300, extract `products/sections/*.tsx`. |
| **`app/services/page.tsx`** | 6 groups × (overview + capabilities + deliverables + technologies + CTA) + industries + anchor nav. | Driven by `AlternatingSections` + `src/content/services.ts` — content, not JSX. |
| **`feature-grid.tsx`** | Prop explosion if it absorbs benefits/principles/use-cases/capabilities variants. | PART4: *"Avoid prop explosion."* Cap at `columns` + `variant`; anything more editorial belongs in `AlternatingSections`. |

### 12.12 Components deliberately not built

| Not built | Why |
|---|---|
| `ui/table.tsx` | PART10 says *"Tables: Future-ready styling"*. No v1 route renders a data table. PART9: *"Avoid speculative abstractions."* The preview table is a different, non-semantic component. |
| `Modal`, `Tabs` | ANIMATION_SYSTEM lists them as animatable and PART10/DESIGN_TOKEN_REFERENCE reserve `modal` z-index and elevation tokens — but **no route needs either in v1**. Reserve the tokens; don't build the components. |
| Any motion wrapper | Framer Motion is dropped; there is nothing to wrap. See §13. |
| `ProductHero`, `HiringProcessTimeline`, `InternshipCard`, `ContactFaq`, `TechStack` | Each is a row in §12.8's reuse map. They exist here so a reviewer can name them when they appear in a PR. |

---

## 13. Server vs client component decisions

### 13.1 The governing rule

**PART7's decision tree governs, and PART2's five-item list is illustrative, not exhaustive.** PART2 says *"Client
Components only for: Theme toggle, Mobile navigation, Contact form, Apply form, Motion wrappers"*. PART7 gives the
actual test — *"Use a Client Component only if: state, event handlers, effects, browser APIs"* — plus the
constraint that matters most: **"Keep client components as leaf nodes."** PART7 is the more specific rule and it
resolves cleanly the cases PART2 does not enumerate (navbar scroll state, active link). Reword PART2 in the errata
PR so the two stop appearing to disagree.

Note that PART2's fifth item — *"Motion wrappers"* — **has no referent** once Framer Motion is dropped. There are no
motion wrappers in this codebase.

**Leaf-node discipline in practice.** `StickyHeader` is a client component that *wraps* the entire navbar, which
looks like a violation. It is not, because `Navbar` and its server subtree are passed **as `children`** — React
renders them on the server and the client parent receives them as already-rendered elements. This is the pattern
that keeps `Navbar`, `Logo`, `Button` and the footer off the client bundle even though a client component sits
above them in the tree. Any PR that imports a server component *into* a client component instead of passing it as
`children` has broken this and must be rejected.

### 13.2 The complete client-component table

**This is the whole list. Eight entries. Anything not in this table is a Server Component.**

| Component | Trigger (PART7 test) | Why it cannot be a Server Component | Leaf? |
|---|---|---|---|
| `layout/theme-provider.tsx` | Context + effects | next-themes' provider. The **one sanctioned non-leaf** — it wraps `children` but renders no UI of its own and adds no server component to the client bundle. | Provider (exempt) |
| `ui/theme-toggle.tsx` | State + event handler + `localStorage` | Reads and writes the persisted theme. PART7 grants exactly one hydration exemption here: *"Theme toggle alone may wait for mount"* — `use-mounted` is used **only** in this component, nowhere else. | Yes |
| `layout/sticky-header.tsx` | Scroll listener (browser API) | PART3 requires *"Sticky transparent → solid on scroll"*. Stickiness is CSS; the transparent→solid **transition** needs a scroll position read. Server-rendered `children` keep the navbar itself on the server. [ENGINEERING DECISION] Revisit when CSS scroll-driven animation (`animation-timeline: scroll()`) reaches baseline support across Safari — it would delete this component. Not today. | Wrapper (children pattern) |
| `layout/nav-links.tsx` | `usePathname()` | PART4's *"Active link"* requires the current pathname, which is a client hook. Scoped to the link list only — it does not wrap the navbar. | Yes |
| `layout/mobile-drawer.tsx` | State + event handlers + focus management | PART2 client list; PART10 *"Focus trap / Escape closes drawer"*. Open/close state, Escape key, focus trap. Keep it **permanently mounted** and animate `translateX` on `data-state` — that is what makes the focus trap tractable and removes the only thing Framer Motion was better at (exit animation). | Yes |
| `forms/contact-form.tsx` | State + submit handler + validation | PART2 client list; PART5 *"Client-side validation"*. | Yes |
| `forms/apply-form.tsx` | State + submit handler + file input | PART2 client list; PART5 *"Apply Form"*. | Yes |
| `ui/scroll-progress.tsx` | Scroll listener (browser API) | PART4 Utility *"Scroll Progress"*; PART8's hook list names `useScrollProgress`. Rendered on `/blog/[slug]` **only**. [ENGINEERING DECISION] Same CSS scroll-driven-animation note as `StickyHeader`; this one is the more likely of the two to convert first, since a progress bar is precisely what `animation-timeline: scroll()` was designed for. | Yes |

**`app/error.tsx`** carries `"use client"` because **Next.js requires error boundaries to be client components** —
this is a framework constraint, not a design decision, and it is not counted in the budget. It renders the Server
Component `ErrorState`'s markup; keep the boundary itself a ~15-line shell so nothing else leaks client-side.

### 13.3 What is a Server Component that a naive build would make client

These four are the section's actual content. Each one is a route-level saving, not a micro-optimisation.

| Component | Naive assumption | Why it stays Server | Saved |
|---|---|---|---|
| **`FaqAccordion`** | `useState` per item | Native `<details>`/`<summary>` + `grid-template-rows: 0fr→1fr`. PART9: *"Prefer built-in browser APIs."* Answers stay in the DOM, so FAQPage JSON-LD stays valid. | **4 routes**: `/contact` + all 3 product pages |
| **`AnchorNav`** | Scroll-spy for an active section | Plain `<a href="#id">` + `scroll-margin-top` + `scroll-behavior: smooth`. **Neither PART5 nor FIGMA asks for an active-section indicator** — PART4's "Active link" is the Navbar's, and it is pathname-based. Zero JS. | `/services` |
| **`EcosystemVisualization`** | `useEffect` + `ResizeObserver` to place SVG lines against measured node positions | Percentage-space SVG with `preserveAspectRatio="none"` — the geometry is locked to the CSS grid with no measurement at all (§12.9). CSS `@keyframes` for the draw. | `/` **hero** and `/about` — this is the LCP-critical route |
| **`Select`** | A custom listbox | PART4: *"Native first unless custom behavior required."* Native `<select>`. | `/contact` (inside an already-client form, but it keeps the form small) |

### 13.4 No Framer Motion — and therefore no motion wrappers

Framer Motion is **dropped** (pending a one-line owner sign-off, because MASTER_PROMPT's own restated stack already
omits it — a signal the owner may already intend this). The consequence for this section is total: **there are no
motion-wrapper client components, and the hero is a Server Component.**

The decisive argument is not preference, it is a defect:

- **The hero entrance would be an LCP bug.** The hero `<h1>` is the LCP element on `/` — there are **no raster hero
  images anywhere on this site**, so the LCP element is text on essentially every route. A Framer Motion hero
  renders `opacity: 0` in the SSR HTML and animates only after the bundle downloads, parses and hydrates. On
  Lighthouse's mobile profile (4× CPU throttle, Slow 4G) that is the difference between ~1.0s and ~2.5–3.5s against
  PART6's **LCP < 2.5s**. This one decision can fail the primary performance budget by itself. CSS `@keyframes` +
  `animation-delay` paint the H1 in the SSR HTML and animate on the compositor before any JS exists. **CSS is not a
  compromise here; it is strictly better.**
- **~34 kB gz against roughly 10 kB of headroom**, for exactly three effects.
- **All three PART7-sanctioned uses are CSS.** Hero entrance = `@keyframes`. Scroll reveal = a ~15-line
  `use-reveal` hook wrapping IntersectionObserver + an attribute toggle (PART7: *"Prefer native APIs"*). Drawer =
  `translateX` on `data-state`.
- **It is a permission, not a requirement.** PART7: *"Framer Motion **may** be used only for:"*. PART1's
  *"(limited)"* qualifier reads as authors already uneasy. Declining a permission violates nothing.

Delete Framer Motion from PART1's stack list in the errata PR so the docs stop implying a dependency that does not
exist.

`use-reveal` needs a `ref` on a DOM element and calls `IntersectionObserver`, so it cannot run from a Server
Component. It is consumed by `ui/reveal.tsx`, a **children-slot client wrapper** on the same pattern as
`StickyHeader`: the wrapper is the only client code, and **the revealed subtree stays server-rendered**. That makes
`Reveal` the ninth client component — recorded here rather than discovered in Phase 3.

### 13.5 The client-component budget

**Budget: 9 client components. Hard cap. Any addition requires an ADR.**

The budget is a **count and an allowlist**, not a kB figure — kB budgets belong to §21 (Performance strategy) and
are adopted from that section's per-route table. The count is enforceable in CI in a way kB is not:

```
# Fails the build if a "use client" appears outside the allowlist.
# [ENGINEERING DECISION] — no document specifies an enforcement mechanism;
# PART6 only says "Audit bundle size after each phase", which is retrospective.
```

Allowlist (the eight rows of §13.2), plus `app/error.tsx` as a framework-mandated exemption.

| Slot | Component | Status |
|---|---|---|
| 1 | `ThemeProvider` | Required (next-themes) |
| 2 | `ThemeToggle` | Required (PART2) |
| 3 | `StickyHeader` | Required (PART3 scroll state); deletable if CSS scroll-driven animation reaches baseline |
| 4 | `NavLinks` | Required (PART4 active link) |
| 5 | `MobileDrawer` | Required (PART2/PART3/PART10) |
| 6 | `ContactForm` | Required (PART2/PART5) |
| 7 | `ApplyForm` | Required (PART2/PART5) |
| 8 | `ScrollProgress` | Required (PART4 Utility, PART8 hook list); `/blog/[slug]` only |

Four slots the audit **recovered** and which must not silently return: `FaqAccordion`, `AnchorNav`,
`EcosystemVisualization`, and any motion wrapper. Together they would have put client JS on `/`, `/services`,
`/contact` and all three product pages — i.e. **every significant route on the site**. That is the section's
headline result: the client surface is confined to the header, two forms, and one blog-only progress bar.

Route-level distribution, which is what actually matters for the performance budget:

| Route | Client components beyond the layout's four |
|---|---|
| `/` | **none** |
| `/products`, `/products/[slug]` | **none** |
| `/services` | **none** |
| `/about` | **none** |
| `/careers` | **none** |
| `/blog` | **none** |
| `/legal/*` | **none** |
| `/contact` | `ContactForm` |
| `/careers/[slug]` | `ApplyForm` |
| `/blog/[slug]` | `ScrollProgress` |

Seven of ten route shapes ship **zero** route-specific client JavaScript. Record this table in DESIGN.md so review
can enforce it: a PR that adds a client component to a currently-clean route is visible at a glance.

---

---

## 14. Content architecture — `src/content`

### 14.1 The two-layer model, and why both "sources of truth" are true

Two documents appear to claim the same title. `CONTENT_DATABASE_TEMPLATE.md` line 191: *"This file is the editorial source of truth until a CMS replaces it."* PART9 §Content Governance: *"All content belongs in src/content."* MASTER_PROMPT line 92: *"No hardcoded content outside src/content."* These are not in conflict; they describe two artefacts at two layers.

- **`CONTENT_DATABASE_TEMPLATE.md` is the editorial source.** Humans decide copy here. It has no types, imports nothing, and ships nothing.
- **`src/content/*.ts` is the typed, compiled projection of it.** It is the only place a component may read copy from, and the only layer the UI imports.

Everything in §14.2 follows from that split: the markdown decides *what the words are*; the TypeScript decides *what shape they have* and is the thing that gets type-checked, tree-shaken and, later, replaced by a CMS repository.

PART2 §Recommended Folder Structure names only six files (`products.ts`, `services.ts`, `careers.ts`, `faq.ts`, `company.ts`, `posts.ts`). Six files cannot hold the copy for twelve routes while also honouring MASTER_PROMPT line 92 and PART2's own mandated `Navigation` and `Footer` types — which have no home among those six. The additional files below are **derived from the rules, not invented**: each exists because a rule in an authoritative document requires content to live somewhere and no listed file can hold it. PART2's heading says *"Recommended"*, which is the permission to extend it.

### 14.2 File-by-file inventory

Every file carries a provenance header comment naming its governing section, e.g.:

```ts
// Source: CONTENT_DATABASE_TEMPLATE.md § Product Inventory; INDIESOFT_MASTER_SPEC_PART5 § Products
```

| File | Exports | Type | Who supplies the copy |
|---|---|---|---|
| `company.ts` | `company` | `Company` | CONTENT_DATABASE §Global Site (name/tagline/mission/vision, verbatim); PART5 §Why IndieSoft (6 principle labels); PART1 §Branding. **`foundedYear`, `contact`, `social` — [OWNER INPUT REQUIRED]** |
| `navigation.ts` | `navigation`, `footer` | `Navigation`, `Footer` | CONTENT_DATABASE §Navigation (the 7-row table); PART5 §Navigation; PART3 §Navigation + §Footer; FIGMA_BLUEPRINT §Footer |
| `home.ts` | `home` | `HomeContent` | CONTENT_DATABASE §Homepage/Hero (verbatim — the only supplied hero copy); PART5 §Homepage Blueprint (section order) |
| `products.ts` | `products` | `readonly Product[]` | PART5 §Products (status + highlights, verbatim); CONTENT_DATABASE §Product Inventory (summary + CTA, verbatim); PART9 §Product Lifecycle (status union). Long-form body per-section — see §14.4 |
| `services.ts` | `serviceGroups`, `industries` | `readonly ServiceGroup[]`, `readonly Industry[]` | PART5 §Services (the six groups + their capability lists, verbatim); PART5 §Services Page (the five per-group fields). **`industries` has no source — [OWNER INPUT REQUIRED]**, see §14.3.6 |
| `case-studies.ts` | `caseStudies` | `readonly CaseStudy[]` | PART5 §Case Studies — **structure only, zero copy** |
| `process.ts` | `processSteps` | `readonly ProcessStep[]` | PART5 §Development Process (the seven labels, verbatim) |
| `careers.ts` | `careersPage`, `openRoles`, `hiringProcess`, `benefits` | `CareersPage`, `readonly Career[]`, `readonly ProcessStep[]`, `readonly Benefit[]` | CONTENT_DATABASE §Careers (headline + description, verbatim); PART5 §Careers (5 landing sections), §Career Detail (7 role fields). **All role data — [OWNER INPUT REQUIRED]** |
| `faq.ts` | `faqs` | `readonly FAQ[]` | PART5 §FAQ — **categories only, not one question or answer** |
| `posts.ts` | `posts` | `readonly BlogPost[]` | PART5 §Blog + CONTENT_DATABASE §Blog (3 titles, identical in both); PART9 §Blog Standards (categories). **Bodies writeable; authors + dates — [OWNER INPUT REQUIRED]** |
| `contact.ts` | `contact` | `ContactContent` | CONTENT_DATABASE §Contact (headline + description, verbatim); PART5 §Contact (4 subjects, 5 fields) |
| `about.ts` | `about` | `AboutContent` | PART5 §About (8 section names); CONTENT_DATABASE §Global Site (mission/vision). **Story, Open Source — [OWNER INPUT REQUIRED]** |
| `legal.ts` | `legalPages` | `readonly LegalPage[]` | **Nothing. [OWNER INPUT REQUIRED]** — no document contains a word of legal copy. Routes mandated by PART1 §Route Map |
| `cta.ts` | `LIVE_TARGETS`, `ctaBanners` | `ReadonlySet<string>`, `Record<string, CtaBannerContent>` | PART5 (Careers CTA buttons, Contact CTA); PART3 §Navigation. Exists to fix CRITIQUE §2.3 — see §14.2.1 |
| `microcopy.ts` | `microcopy` | `Record<string, string>` | PART11 §Microcopy (validation / empty / error / success / loading exemplars, verbatim). ~15 strings — see §14.4.1 |

**`content/metadata.ts` is deliberately absent.** An earlier draft of this section proposed `routeMetadata: Record<StaticRoute, PageMetadata>`. It has **no consumer**: every route file calls `buildMetadata({ ... })` inline (§16.2, §17), so a central record would be a second place to look with nothing reading it. Route titles and descriptions live at the call site; they remain **provisional pending owner review** (CRITIQUE §1.10, §14.4.1) wherever they land.

`src/lib/site.ts` is **not** content. PART2 line 249: *"Site config only in lib/site.ts"*; PART6 line 142: *"Generated from SITE.url only. Never hardcode domains."* It holds `SITE.url` fed from `NEXT_PUBLIC_SITE_URL` (PART13 §Environment Variables) and nothing a copywriter would edit.

### 14.2.1 Why `cta.ts` exists

PART5 §Careers CTA specifies two buttons: `View careers` and `Internships`. `View careers` → `/careers`. **`Internships` has no destination** — PART1's route map contains no `/careers/internships`, and MASTER_PROMPT forbids inventing pages (CRITIQUE §2.3). The only legal target is an anchor into the Internships section PART5 §Careers already mandates: `/careers#internships`.

The homepage ships in Phase 3; `/careers` ships in Phase 6. A hardcoded button to a target that does not exist yet is a live 404, which is precisely MASTER_PROMPT's *"Never leave broken placeholders"*. Same trap as the footer Legal column (Phase 7). **Same fix, applied uniformly — and with ONE mechanism, not two:** `cta.ts` exports `LIVE_TARGETS`, the set of hrefs that currently resolve. Any CTA whose `href` is outside the set is not rendered. Adding a string in Phase 6 is a content edit, not a component change.

`LIVE_TARGETS` is preferred over a per-CTA `enabled` boolean because it is keyed on the **target**, not on the button: one entry governs every CTA pointing at that href, and the same set governs the footer Legal column (Phase 7) and PDG's aspirational CTAs. An `enabled` flag would need to be flipped in as many places as the target is linked from.

```ts
// src/content/cta.ts
import type { CtaBannerContent } from '@/types/common';

/** Targets that resolve today. A CTA whose href is absent is not rendered. */
export const LIVE_TARGETS = new Set<string>([
  '/', '/products', '/services', '/blog', '/about', '/contact', '/careers',
  // Phase 6: '/careers#internships'   — needs id="internships" on the Internships section
  // Phase 7: '/legal/privacy', '/legal/terms'
]);

export const ctaBanners = {
  careers: {
    id: 'careers',
    title: 'Join us in building software that matters.',   // PART5 §Homepage Blueprint / Careers CTA
    actions: [
      { label: 'View careers',  href: '/careers' },
      { label: 'Internships',   href: '/careers#internships', variant: 'secondary' },
    ],
  },
  contact: { /* … */ },
  product: { /* … */ },
} as const satisfies Record<string, CtaBannerContent>;
```

**Only `/careers#internships` starts outside `LIVE_TARGETS`.** `View careers` is **not** disabled: `/careers` does not need to exist for `View careers` to be the CTA Phase 6 fills, and the homepage band ships in Phase 3 with one action rather than none. Only the *anchor* is unsafe, because PART1's route map contains no `/careers/internships` and the section it would target is not built until Phase 6.

The Phase 6 Careers landing page **must** carry `id="internships"` on its Internships section before `/careers#internships` enters `LIVE_TARGETS`. Add it to the Phase 6 exit criteria.

`CtaBannerContent = { id, title, description?, actions: CtaAction[] }` is defined once, in §12.4, and used verbatim here — the banner is a component contract, and the content file conforms to it rather than inventing a parallel shape.

### 14.2.2 `navigation.ts` carries the footer, and that is load-bearing

OQ-2 is now **RESOLVED — four columns** (Company / Products / Resources / Legal), `/services` inside Company, social + copyright + optional theme toggle in the bottom row (ADR-016). That does not weaken the data-driven requirement; it strengthens the reason for it. The Phase 7 Legal routes are still outstanding, so `components/layout/footer.tsx` iterates `footer.columns` and renders nothing it isn't given (CRITIQUE §3.1: *"so a reversal is a content edit, not a rework"*). The Legal column ships with `links: []` in Phases 1–6 and is populated in Phase 7 — an empty column renders as nothing, not as a dead link — and its links are gated by `LIVE_TARGETS` (§14.2.1), the same mechanism as every other cross-phase CTA.

### 14.3 The complete content inventory

Everything in this section is **supplied by a document**. Everything not in this section is in §14.4.

### 14.3.1 Global (CONTENT_DATABASE §Global Site — verbatim)

| Field | Value |
|---|---|
| `name` | IndieSoft |
| `tagline` | Crafting Digital Excellence |
| `mission` | Crafting Digital Excellence through innovative software and scalable engineering. |
| `vision` | Build trusted software products that solve real business problems. |

### 14.3.2 Hero (CONTENT_DATABASE §Homepage/Hero — verbatim; the only hero copy anywhere)

| Field | Value |
|---|---|
| `eyebrow` | Crafting Digital Excellence |
| `headline` | Building software that powers modern businesses. |
| `supporting` | IndieSoft designs and develops software products, enterprise platforms and custom engineering solutions with a focus on performance, maintainability and long-term reliability. |
| `primaryCta` | **Explore products** → `/products` |
| `secondaryCta` | **Start a project** → `/contact` |

Cross-checks: the H1 is repeated verbatim in PART11 §Headlines as a *good* example — highest possible corroboration. The supporting paragraph is ~28 words, inside PART11's *"below 60 words"*. The element list matches PART5 §Hero exactly (tagline / H1 / supporting paragraph / primary CTA / secondary CTA / product ecosystem visualization).

**Casing.** CONTENT_DATABASE writes `Explore Products` / `Start a Project`. Per the settled CTA-casing ruling these ship as **sentence case** — `Explore products`, `Start a project` — and CONTENT_DATABASE is corrected in the errata PR. Product names stay capitalised because they are proper nouns: `Explore Dairy360` is already sentence case.

**Hero CTA order is not a conflict.** PART5's `Primary CTA **Start a Project**` sits under `# Navigation` — it is the *navbar* button, corroborated by PART3 §Navigation. CONTENT_DATABASE scopes its pair under `# Homepage / ## Hero`. Navbar CTA = Start a project. Hero primary = Explore products, hero secondary = Start a project. Both satisfiable, and `cta.ts` above encodes exactly that.

### 14.3.3 Navigation (CONTENT_DATABASE §Navigation table; order matches PART5 §Navigation)

`Home /` · `Products /products` · `Services /services` · `Careers /careers` · `Blog /blog` · `About /about` · `Contact /contact`

PART3's *"Always include: Products Services Careers Blog About Contact"* omits Home — that is a **minimum**, not an exclusive list. No conflict. CONTENT_DATABASE's `CTA: Yes` marker on the Contact row means the navbar CTA *targets* `/contact`; the label comes from PART3/PART5 (`Start a project`), and Contact also remains a plain nav link.

### 14.3.4 The three products (all three docs agree on status)

| | **Dairy360** | **Print360** | **Nexora** |
|---|---|---|---|
| `slug` (derived) | `dairy360` | `print360` | `nexora` |
| `status` | `Available` | `Available` | `In Development` |
| `summary` (CONTENT_DATABASE, verbatim) | Multi-tenant Dairy ERP for milk collection, analytics, accounting, inventory and payments. | Offline-first thermal printing platform built for Android devices. | Modern K–12 school ERP ecosystem for administration and communication. |
| `cta.label` (CONTENT_DATABASE, verbatim; sentence case; product names are proper nouns) | Explore Dairy360 | Explore Print360 | View roadmap |
| `highlights` (PART5 §Products, verbatim) | Multi-tenant Dairy ERP · Milk Collection · SNF/FAT Analytics · Accounting · Inventory · Payments | Offline-first · React Native · Bluetooth Printing · QR · Invoices | Admissions · Attendance · Examination · Communication |

Section terminator on the homepage, PART5 verbatim: `View all products →`. Note `Research` and `Coming Soon` are unused in v1 but must still exist in the union (§15.2).

Print360's highlights are the **only** technology facts any document supplies about any product (React Native, Bluetooth, offline-first). Dairy360's and Nexora's stacks are unstated — see §14.4.2.

### 14.3.5 The six service groups (PART5 §Services — *"Group into six categories only"*)

| # | `id` (anchor) | `name` | `capabilities` (PART5, verbatim) |
|---|---|---|---|
| 1 | `product-engineering` | Product Engineering | SaaS · ERP · CRM · Internal Tools |
| 2 | `web` | Web | Business Websites · Web Applications · Portals · E-commerce |
| 3 | `mobile` | Mobile | Android · iOS · React Native · Flutter |
| 4 | `desktop` | Desktop | Windows · Electron · Cross-platform |
| 5 | `cloud-devops` | Cloud & DevOps | Docker · VPS · CI/CD · Deployment |
| 6 | `ai` | AI | Chatbots · Automation · Integrations · RAG |

Corroborated by FIGMA_BLUEPRINT §Services (*"6 service groups in alternating split layouts."*) and IMPLEMENTATION_ORDER Phase 5 / GITHUB_PROJECT_ROADMAP Milestone 6 (*"Service Groups"*).

The `id` values are the anchor targets for the zero-JS AnchorNav (`<a href="#cloud-devops">` + `scroll-margin-top`). Note `Cloud & DevOps` — that ampersand is the exact string that motivates the JSON-LD escaping ruling; it appears in this list **and** in the `/services` meta description.

**The 9-vs-8-vs-6 mapping — hierarchy, not conflict.** PART1 lists 9 flat service names; CONTENT_DATABASE lists 8. PART5 is most specific on structure and wins. Every flat name lands somewhere:

| PART1 (9) | CONTENT_DATABASE (8) | → PART5 group | Lands as |
|---|---|---|---|
| Product Engineering | Product Engineering | Product Engineering | the group itself |
| SaaS Development | SaaS Development | Product Engineering | capability `SaaS` |
| ERP Development | ERP Development | Product Engineering | capability `ERP` |
| Custom Websites | *(absent)* | Web | capability `Business Websites` |
| Web Applications | Web Applications | Web | capability `Web Applications` |
| Mobile Apps | Mobile Applications | Mobile | the group itself |
| Desktop Apps | Desktop Applications | Desktop | the group itself |
| Cloud & DevOps | Cloud & DevOps | Cloud & DevOps | the group itself |
| AI Solutions | AI Solutions | AI | the group itself |

**All 9 map. Zero residue.** In the other direction, PART5 introduces four capabilities present in no other document — `CRM`, `Internal Tools`, `Portals`, `E-commerce`. They are kept: PART5 is the more specific authority, and dropping them would be reading absence elsewhere as deletion, which CRITIQUE §0.2 forbids. CONTENT_DATABASE's omission of *Custom Websites* is a lower-specificity summary, not a deletion; it survives as PART5's `Business Websites`.

**Build six sections, not eight or nine.**

### 14.3.6 Industries

PART5 §Services Page: *"Industries section at bottom."* That is the entire specification. No document names a single industry. Dairy (Dairy360) and K–12 education (Nexora) are inferable from the product list, but "industries we serve" is a **claim about the company's client base** — the honesty rule forbids inventing it. **[OWNER INPUT REQUIRED].** If the answer is "only the two our own products address", say that honestly; the section then reads as two entries, which is a legitimate outcome.

### 14.3.7 Seven process steps (PART5 §Development Process — *"Render as an ordered sequence"*)

`1 Discovery` · `2 Planning` · `3 UI/UX Design` · `4 Development` · `5 Testing` · `6 Deployment` · `7 Support`

Labels only. Descriptions must be **written fresh** (§14.4.1) — they describe how IndieSoft works, which we can state honestly once the owner confirms the process is real; the seven labels being specified is that confirmation. Rendered per FIGMA_BLUEPRINT (horizontal timeline desktop / vertical mobile) and PART4 §Timeline (*"Accessible ordered list"* → a real `<ol>`).

### 14.3.8 Two case studies (PART5 — *"Exactly two"*)

**Dairy360** and **Print360**, each with `Problem / Solution / Architecture / Technology / Outcome`. FIGMA_BLUEPRINT §Case Studies: *"Two large feature cards"*. Nexora is deliberately excluded — it is In Development and has no outcome to report.

**All five fields are supplied as headings with no content.** Problem/Solution/Architecture are writeable-fresh *if* the owner confirms the facts of each project; `Outcome` is not writeable under any circumstance — PART5 §Why IndieSoft says *"No fake metrics."* and an outcome is exactly a metric. **[OWNER INPUT REQUIRED] ×2.**

### 14.3.9 Why IndieSoft — six principles (PART5, verbatim)

Product-first mindset · Maintainable architecture · Performance · Accessibility · Security · Long-term support.

Labels only; the six descriptions are **written fresh**. Constraint, PART5 verbatim: *"No fake metrics."* — no numbers, no counts, no percentages, no "99.9%", ever, unless the owner supplies them.

### 14.3.10 Blog

Categories (PART9 §Blog Standards): Engineering · AI · ERP · Mobile · Cloud · Architecture · Company. PART9 says *"Recommended categories:"* — **recommended, not closed**. Contrast its *"Do not invent additional statuses"* for product status. `BlogCategory` is therefore extensible; `ProductStatus` is frozen. This distinction is deliberate and must survive into the types (§15.2, §15.9).

The three launch titles are identical in PART5 §Blog and CONTENT_DATABASE §Blog:

| # | Title | Category | Backed by |
|---|---|---|---|
| 1 | Building a Multi-Tenant Dairy ERP | ERP | Dairy360's *"Multi-tenant Dairy ERP"* highlight |
| 2 | Offline-first Thermal Printing in React Native | Mobile | Print360's *"Offline-first / React Native / Bluetooth Printing"* highlights |
| 3 | Why We Chose PostgreSQL + Prisma | Architecture | **See warning below** |

Each: *"400–600 words. / Honest. / Technical. / No AI filler."* (PART5).

**Article 3's premise may be false — [OWNER INPUT REQUIRED] before it is written.** CRITIQUE §1.10 is right: the title asserts a real decision by real people. The only corroboration anywhere is PART13, which is a blueprint for a **future** backend that does not exist in v1. Dairy360, Print360 and Nexora presumably have real backends; no document says what they are. Writing this article without confirmation means publishing an architecture claim the company may never have made. Ask "is PostgreSQL + Prisma actually your stack?" before commissioning it. If not, the article is retitled or replaced — a content decision, not a writing task.

Articles 1 and 2 are safe: both describe systems the documents confirm exist, and both need owner-supplied technical detail rather than owner-supplied permission.

### 14.3.11 Careers & Contact (CONTENT_DATABASE, verbatim)

| Surface | Headline | Description |
|---|---|---|
| `/careers` hero | Join us in building software that lasts. | Grow with a product-first engineering team focused on quality and continuous learning. |
| `/contact` hero | Let's build something meaningful. | Tell us about your goals and we'll review your requirements. |
| Homepage Careers CTA band (PART5) | Join us in building software that matters. | *(none supplied)* |

**Not a conflict.** PART5 scopes *"…software that matters."* under `# Homepage Blueprint / ## Careers CTA`; CONTENT_DATABASE's `# Careers` section is peer to `# Contact` and `# Homepage`, i.e. the `/careers` page hero. Two surfaces, two headlines, both satisfiable. But they differ by **one word** — flag it in the editorial review as a drift risk; if the owner wants one line, the homepage band should defer to CONTENT_DATABASE.

Contact form (PART5 §Contact): subjects `Sales / Support / Careers / General`; fields `Name / Email / Company (optional) / Subject / Message`; *"Client-side validation."*

### 14.4 The ledger: written fresh vs obtained from the owner

**This is the most useful table in this section.** The test is single and mechanical:

> Does the sentence assert a **fact about IndieSoft, its clients, its people, its results or its systems** that only the owner knows? → **owner fact.** Does it explain **how good engineering is done**, in IndieSoft's voice, asserting nothing checkable? → **write it fresh.**

"Maintainable architecture means we optimise for the engineer reading this code in three years" is writeable — it is a stated value, not a claim. "We reduced reconciliation time by 40%" is not writeable at any price.

### 14.4.1 WRITE FRESH — prose about our own engineering approach (no owner needed)

| Needed for | Count | Required by | Why it is safe |
|---|---|---|---|
| "Why IndieSoft" principle descriptions | 6 | PART5 §Why IndieSoft | Stated values, no metrics (PART5: *"No fake metrics."*) |
| Process step descriptions | 7 | PART5 §Development Process | The seven labels are specified; describing what "Discovery" means asserts nothing new |
| Service group overviews | 6 | PART5 §Services Page | PART11: outcomes, not technologies. Describes capability, not client work |
| Service `deliverables` lists | 6 | PART5 §Services Page (*"Typical Deliverables"*) | *"Typical"* is the doc's own word — these are offerings, not history |
| Service `technologies` lists | 6 | PART5 §Services Page | Derivable from PART5's own capability lists (React Native, Docker, Electron…) |
| Product `description` (≤120 words each) | 3 | PART11 §Product Copy | Expands a summary the docs supply verbatim |
| Product `features` (what/why/who) | 3 sets | PRODUCT_DESIGN_GUIDELINES §Feature Presentation | Expands PART5's highlight lists. *"Do not list features without context."* |
| Case study Problem/Solution narrative | 2 | PART5 §Case Studies | **Conditionally** — writeable only once the owner confirms each project's facts |
| About: How We Build, Engineering Principles, Future Direction | 3 | PART5 §About | Approach, not history |
| Careers: Life at IndieSoft, engineering culture | 2 | PART5 §Careers; PART11 §Careers | **Conditionally** — culture prose is honest only if it describes a team that exists at the stated size |
| Blog bodies for articles 1 and 2 | 2 | PART5 §Blog | Needs owner technical detail as input, but the writing is ours |
| Route titles + meta descriptions | 12 | PART6 §Route Metadata | **Provisional pending owner review** (CRITIQUE §1.10) — a meta description is a public factual claim |
| Microcopy: validation / empty / error / success / loading | ~15 | PART11 | PART11 supplies exemplars: *"No blog posts found in this category."*, *"Loading products…"*, *"Saving your message…"*, *"We couldn't submit your message right now. Please try again in a moment."* |
| Product FAQ answers about approach/architecture | ~15 | PART5, PART9 | PRODUCT_DESIGN_GUIDELINES §FAQ: *"Avoid duplicate answers across products."* |

**Blanket constraint on all of the above:** no numbers, no counts, no percentages, no durations, no client names. PART5: *"No fake metrics."* PART5 §Copywriting Standards: *"Avoid exaggerated claims."*

### 14.4.2 OBTAIN FROM THE OWNER — the honesty rule forbids inventing these

| Fact | Blocks | Phase |
|---|---|---|
| Production domain (`NEXT_PUBLIC_SITE_URL`) | Every canonical, `sitemap.ts`, `robots.ts`, OG URLs, JSON-LD `@id` | **Phase 0 — hard blocker** |
| Legal entity name + jurisdiction | Footer copyright holder, legal pages | Phase 0 |
| `foundedYear` | Footer `© {foundedYear}–{buildYear}` | Phase 1 |
| LICENSE choice | REPOSITORY_BOOTSTRAP_CHECKLIST §Required Files (CRITIQUE §2.6) | Phase 0 |
| Contact email / phone / address | `/contact`, `Organization` JSON-LD, footer | Phase 7 |
| Social profile URLs | Footer bottom row, `Organization.sameAs` | Phase 1 |
| Logo asset (SVG, light + dark) | Navbar, footer, OG image, PWA icons | Phase 1 |
| Privacy policy + terms copy | `/legal/privacy`, `/legal/terms` | Phase 7 |
| Open positions: title, location, employment type, `datePosted`, responsibilities, requirements | `/careers`, `/careers/[slug]`, `JobPosting` JSON-LD | Phase 6 |
| Internship programme terms | `/careers#internships`, the `Internships` CTA | Phase 6 |
| Hiring process steps | PART5 §Careers *"Hiring process"* | Phase 6 |
| Employee benefits | PART4 §Career Components | Phase 6 |
| Case study **Outcomes** ×2 | `/` case study cards | Phase 3 |
| Dairy360 technology stack + architecture | Product page Technology + Architecture sections | Phase 4 |
| Nexora technology stack + architecture | Product page Technology + Architecture sections | Phase 4 |
| Print360 stack **beyond** React Native/Bluetooth/offline-first | Product page Technology section | Phase 4 |
| Roadmaps for all three products (Now/Next/Future) | Product page Roadmap — required by PART9's 6-section minimum | Phase 4 |
| Blog author identity (name + role) and publish dates | `BlogPosting` JSON-LD, PART4 §Blog author metadata | Phase 8 |
| "Is PostgreSQL + Prisma actually our stack?" | Blog article 3 (§14.3.10) | Phase 8 |
| Company story / founding narrative | `/about` §Story | Phase 7 |
| Open-source repositories (or "none yet") | `/about` §Open Source | Phase 7 |
| Industries served | `/services` bottom section | Phase 5 |

**Several of these may honestly resolve to "nothing yet"** — no open roles, no open-source repos, no industries beyond our own products. That is a legitimate answer that **changes the section list rather than the copy**: `openRoles: []` renders PART11's empty state, and `/about` §Open Source is omitted. Design each consuming component to render nothing gracefully from an empty array. Do not write filler to fill a section that has no content.

Issue this list as a single questionnaire at **Phase 0**, not per-phase. The Careers block alone has a three-month lead time if the answer is "we need to write job descriptions first".

### 14.5 Keeping CONTENT_DATABASE_TEMPLATE.md in sync with `src/content`

1. **1:1 section mapping.** CONTENT_DATABASE line 176: *"Each section should map 1:1 to future CMS collections without changing UI components."* Every `src/content` file carries the provenance header from §14.2. Provenance survives file moves and shows up in code review.
2. **Same-PR rule, mechanised.** CONTENT_DATABASE §Governance already mandates updating it when *"Copy changes / Metadata changes / Navigation changes / Products are added / Services are added / Careers are updated"* — but a mandate nobody can see is a mandate nobody follows. Add a checkbox to the PR template in `GITHUB_ISSUE_TEMPLATES.md`: `- [ ] CONTENT_DATABASE_TEMPLATE.md updated (copy / nav / metadata changes)`, sitting beside PART8's existing *"Content sourced from src/content"* review item. The doc and the constant change in one commit or neither does.
3. **Flow is one-way.** Copy enters via CONTENT_DATABASE, then `src/content`. Never edit a string in `src/content` first — that is exactly how the two drift, and the four-way footer restatement in the specs is what drift looks like at scale.
4. **CONTENT_DATABASE does not carry everything.** Blog bodies, legal pages and long-form service copy live in `src/content` only. CONTENT_DATABASE tracks headline-level copy, metadata and inventory. Do not inflate it into a CMS — PART9 §Future Roadmap puts the real CMS in Version 2.
5. **Audit cadence.** PART9 §Quarterly Audit and PART14 §Maintenance Schedule both list *"Content freshness"* / *"Content review"*. That review reconciles the two artefacts. It is also where the footer copyright year rollover gets caught (the year advances on redeploy, by design — see the `revalidate` ruling).
6. **No automated content linter in v1** [ENGINEERING DECISION]. A script diffing markdown prose against TypeScript string literals is exactly the speculative abstraction DEVELOPER_ONBOARDING rejects (*"Avoid speculative abstractions."*), and it would be brittle against every legitimate edit. The PR checkbox plus provenance comments is the right cost for a repo with fourteen content files. Revisit if the count passes ~40.

### 14.5.1 The CMS exit path (PART9, PART13)

PART13 §Future CMS: *"Possible repositories — ContentRepository / MediaRepository. Replace src/content without changing UI."*

This works **only because** of the §15.14 repository layer. Components never `import { products } from '@/content/products'`; they call `productRepository.getAll()`. The v1 mock implementation reads the module; the future CMS implementation calls an API. Because every CONTENT_DATABASE section already maps 1:1 to a `src/content` export with a stable type, the migration is: implement `ContentRepository` against the CMS, swap the binding, delete the markdown. **Types and components are untouched** — which is PART13 §Integration Checklist's *"UI unchanged"* as an actual mechanism rather than an aspiration.

**Do not build `ContentRepository` in v1.** PART13 scopes v1 repositories to `ProductRepository / CareerRepository / BlogRepository / ContactRepository`; the CMS pair is explicitly *"Possible"*, i.e. Version 2. Building it now is the speculative abstraction DEVELOPER_ONBOARDING forbids.

---

## 15. Type inventory — `src/types`

PART2 §Type Layer requires exactly nine interfaces: `Product, ServiceGroup, Career, FAQ, BlogPost, Company, Navigation, Footer, Metadata`. It also says *"Use strict typing. No `any`."* Everything below is either one of those nine or is required to express content another document mandates.

**House rules, applied without exception:**
- **`readonly` everywhere.** Content is immutable — it is compiled data, not state. `readonly` on every property and `readonly T[]` on every array.
- **No `any`.** PART2 line 95, verbatim. Where a type is genuinely unknown at a boundary (the future API client's parsed JSON), use `unknown` and narrow.
- **Closed unions only where a document closes them.** See §15.2 vs §15.9.

**Files (canonical):** `src/types/{product,service,career,blog,company,navigation,faq,forms,page-metadata,preview,site,common,json-ld,repositories}.ts`, re-exported from `src/types/index.ts`.

One concept per file, kebab-case. Three earlier proposals are **deleted** and must not reappear: `types/content.ts` (a grab-bag — its contents are redistributed to `faq.ts` and `common.ts` below), `types/api.ts` (the submission contract is a **form** contract, not an API one; it lives in `forms.ts` — see §15.13), and `types/seo.ts` (`BuildMetadataInput` and `ArticleMetadata` fold into `page-metadata.ts` beside the type they build).

| File | Holds |
|---|---|
| `page-metadata.ts` | `PageMetadata`, `BuildMetadataInput`, `ArticleMetadata` (§15.1) |
| `forms.ts` | `ContactInput`, `ApplicationInput`, `FieldError`, `SubmissionResult` (§15.13) |
| `faq.ts` | `FAQ`, `FAQCategory` (§15.9) |
| `common.ts` | `CallToAction`, `CtaAction`, `CtaBannerContent`, `ButtonVariant`, `ProcessStep`, `Principle`, `SocialLink`, `UseCase`, `LegalPage`, `Paginated<T>`, `AsyncState` (§15.11) |
| `site.ts` | `SiteConfig` |
| `preview.ts` | the `DashboardPreview` kit's types (§12.10) |
| `json-ld.ts` | six schema types plus three shared sub-objects, hand-rolled (`schema-dts` rejected) — covered in the JSON-LD section, not here |

*[ENGINEERING DECISION] on `common.ts`:* the canonical type list assigns `Paginated<T>` and `AsyncState` to `common.ts` but gives §15.11's shared content types no home once `content.ts` is deleted. They are cross-domain by definition — `CallToAction` is read by products, services, careers and navigation alike — so `common.ts` is the only file that can hold them without one domain importing another's. Flagged rather than silently assumed.

### 15.1 `PageMetadata` — not `Metadata`

```ts
// src/types/page-metadata.ts
export interface PageMetadata {
  readonly title: string;
  readonly description: string;
  readonly path: string;                   // canonical is derived from SITE.url — never store a full URL
  readonly keywords?: readonly string[];   // PART6: "Keywords (minimal)"
  readonly openGraph?: {
    readonly title?: string;
    readonly description?: string;
  };
  readonly twitter?: {
    readonly title?: string;
    readonly description?: string;
  };
  readonly robots?: { readonly index: boolean; readonly follow: boolean };
}
```

PART2 names this interface `Metadata`. That collides with `import type { Metadata } from 'next'`, which **every route file needs** — `export const metadata: Metadata` is the framework contract. Exporting our own `Metadata` forces an alias at every one of twelve route files, and aliasing *Next's* type instead would be the reverse mistake. `PageMetadata` it is, in `types/page-metadata.ts`. Document the deviation per PART8 (*"Document complex types"*) and correct PART2 in the errata PR. `BuildMetadataInput` (what `buildMetadata()` accepts) and `ArticleMetadata` (the `/blog/[slug]` extension: `publishedTime`, `author`, `section`) live in the same file — they are the input and the variant of the type above them, and a separate `types/seo.ts` would split one concept across two files for no gain.

`path`, not `canonical`: PART6 line 142 — *"Generated from SITE.url only. Never hardcode domains."* `buildMetadata()` in `lib/metadata.ts` composes `absoluteUrl(path)` from `lib/url.ts`.

### 15.2 `ProductStatus` — frozen union

```ts
// src/types/product.ts
export type ProductStatus =
  | 'Available'
  | 'In Development'
  | 'Research'
  | 'Coming Soon';
```

PART9 §Product Lifecycle, verbatim after the list: *"Do not invent additional statuses."* Corroborated identically by PART4 §Badge and PRODUCT_DESIGN_GUIDELINES §Product Status (*"Allowed values only"*). Three independent documents, zero drift — the most reliable enumeration in the entire spec set.

Only `Available` and `In Development` are used in v1 (§14.3.4). `Research` and `Coming Soon` **must still exist in the union**. Trimming them to the two in use would be an invention in the other direction and would break the moment a fourth product lands. `Badge` maps all four to a status colour; the mapping must be exhaustive (a `satisfies Record<ProductStatus, …>` makes the compiler enforce it).

### 15.3 `Product`

```ts
export interface Product {
  readonly slug: string;
  readonly name: string;
  readonly status: ProductStatus;
  readonly summary: string;                       // CONTENT_DATABASE one-line summary
  readonly description: string;                   // PART11: "Do not exceed 120 words before feature lists."
  readonly highlights: readonly string[];         // PART5 §Products — the homepage card
  readonly overview: string;
  readonly features: readonly ProductFeature[];
  readonly stack: readonly TechStack[];
  readonly roadmap: readonly RoadmapPhaseGroup[];
  readonly faqs: readonly FAQ[];                  // PART5/PART9: FAQ on every product page
  readonly cta: CallToAction;
  readonly icon: IconName;                        // lucide-react only (PART2 §Icons)
  readonly accent?: string;                       // PRODUCT_DESIGN_GUIDELINES §Product Identity ("may have")
}
```

Field order mirrors **PDG's 11-section page order** (ADR-015), so the interface reads top-to-bottom as the page renders:

| # | Section | Field |
|---|---|---|
| 1 | Hero | `name` · `status` · `summary` |
| 2 | Overview | `overview` |
| 3 | Key Benefits | `benefits` |
| 4 | Feature Showcase | `features` |
| 5 | Dashboard/UI Preview | `dashboard` |
| 6 | Technical Architecture | `architecture` |
| 7 | Technology Stack | `stack` |
| 8 | Use Cases | `useCases` |
| 9 | Roadmap | `roadmap` |
| 10 | FAQ | `faqs` |
| 11 | CTA | `cta` |

`highlights` and `features` are deliberately separate, not redundant. PART5 gives flat highlight strings for the homepage card; PRODUCT_DESIGN_GUIDELINES §Feature Presentation demands each feature answer *"What does it do? / Why does it matter? / Who benefits?"* and *"Do not list features without context."* One field cannot serve both.

**OQ-1 is RESOLVED (ADR-015): PDG's 11-section order wins.** `problem` and `solution` are **deleted from `Product`** — they are case-study furniture that leaked into PART5's list (§15.12), and they stay in `CaseStudy`, which is where PART4 puts them. PART5's list is corrected in the errata PR.

Consequently **every field above is required**. The earlier draft of this section carried `architecture` / `problem` / `solution` / `useCases` / `benefits` / `dashboard` as optional *solely because OQ-1 was open*, and said so. That compromise is now removed: an optional field on a content type means "some products render this section and some don't", which is not what PDG says — it specifies eleven sections for a product page, not eleven candidates.

**This raises the content bar, and that is the honest consequence, not a defect.** A product cannot ship a page until it has all eleven sections' worth of material, and §14.4.2 already books Dairy360's and Nexora's architecture, stacks and roadmaps as [OWNER INPUT REQUIRED] blocking Phase 4. `dashboard` joins that list. Per OQ-4 (ADR-017) Phase 4 is **deferred into PROGRESS.md** rather than stubbed — which is exactly why the type can afford to be strict.

```ts
export interface ProductFeature {
  readonly title: string;
  readonly what: string;
  readonly why: string;
  readonly who: string;
  readonly icon: IconName;
}
```

### 15.4 `TechStack`

```ts
export type TechCategory =
  | 'Frontend' | 'Backend' | 'Database' | 'Infrastructure' | 'Integrations';

export interface TechItem {
  readonly name: string;
  readonly reason: string;     // mandatory by design — see note
}

export interface TechStack {
  readonly category: TechCategory;
  readonly items: readonly TechItem[];
}
```

`reason` is **required, not optional**. PRODUCT_DESIGN_GUIDELINES §Technology Stack: *"Avoid logo walls without explanation."* Making `reason` optional makes the logo wall representable, and anything representable eventually ships. This is the type system enforcing an editorial rule — the cheapest place to enforce it.

### 15.5 `RoadmapPhase`

```ts
export type RoadmapPhase = 'Now' | 'Next' | 'Future';

export interface RoadmapItem {
  readonly title: string;
  readonly description: string;
  readonly targetDate?: string;   // OPTIONAL BY SPEC — omit unless the owner confirms
}

export interface RoadmapPhaseGroup {
  readonly phase: RoadmapPhase;
  readonly items: readonly RoadmapItem[];
}
```

`targetDate` is the one place in this inventory where `?` is a **feature**. PRODUCT_DESIGN_GUIDELINES §Roadmap: *"Do not promise dates unless confirmed."* Optionality is the honesty rule expressed in TypeScript.

### 15.6 `ArchitectureDiagram`

```ts
export interface ArchitectureNode {
  readonly id: string;
  readonly label: string;
  readonly description: string;
}

export interface ArchitectureDiagram {
  readonly caption: string;
  readonly nodes: readonly ArchitectureNode[];
}
```

PRODUCT_DESIGN_GUIDELINES §Technical Architecture specifies `Client ↓ API ↓ Business Layer ↓ Database`. Rendered as code-built SVG/CSS (PART2 §Images, PART10 §Illustrations — *"Never rely on external artwork."*). The same type serves the homepage signature ecosystem visual (PART3 §Signature Element: IndieSoft → Dairy360 → Print360 → Nexora), which is why it lives in shared types rather than under `Product`. That visual is CSS-only and stays a **Server Component**.

### 15.7 `ServiceGroup`

```ts
// src/types/service.ts
export interface ServiceGroup {
  readonly id: string;                        // anchor target — PART5: "Anchor navigation."
  readonly name: string;
  readonly overview: string;                  // PART11: outcomes, not technologies
  readonly capabilities: readonly string[];
  readonly deliverables: readonly string[];   // PART5: "Typical Deliverables"
  readonly technologies: readonly string[];   // PART11: "Technologies belong in a separate section."
  readonly cta: CallToAction;
  readonly icon: IconName;
}

export interface Industry {
  readonly name: string;
  readonly description: string;
}
```

The five content fields are PART5 §Services Page verbatim (*"Each category contains: Overview / Capabilities / Typical Deliverables / Technologies / CTA"*). `capabilities` is where PART1's 9 and CONTENT_DATABASE's 8 flat names land (§14.3.5). `id` is the AnchorNav target — zero JS, plain `<a href="#id">`.

### 15.8 `Career`

```ts
// src/types/career.ts
export type EmploymentType = 'Full-time' | 'Part-time' | 'Internship' | 'Contract';

export interface Career {
  readonly slug: string;
  readonly title: string;
  readonly type: EmploymentType;
  readonly location: string;
  readonly overview: string;
  readonly responsibilities: readonly string[];
  readonly requirements: readonly string[];
  readonly preferredSkills: readonly string[];
  readonly stack: readonly string[];
  readonly process: readonly ProcessStep[];
  readonly postedAt: string;                  // ISO 8601 — required by JobPosting schema
}

export interface CareersPage {
  readonly headline: string;
  readonly description: string;
  readonly culture: readonly Principle[];
  readonly internships: string;               // the #internships anchor section
}

export interface Benefit {
  readonly title: string;
  readonly description: string;
  readonly icon: IconName;
}
```

The seven `Career` content fields are PART5 §Career Detail verbatim. `EmploymentType` is **not** blessed by any document — unlike `ProductStatus` it carries no "do not invent" instruction, and its four members are the standard Schema.org `employmentType` values. It is closed as an [ENGINEERING DECISION] because `JobPosting` JSON-LD needs a bounded mapping; widen it if the owner names a fifth arrangement. `Internship` is present because PART5 §Careers mandates an Internships section.

Every value that would populate `openRoles` is **[OWNER INPUT REQUIRED]** (§14.4.2). `openRoles: []` is a valid, shippable v1 state and must render PART11's empty state, not a crash.

### 15.9 `FAQ` and `BlogPost` — one frozen union, one open one

```ts
// src/types/content.ts
export type FAQCategory = 'Company' | 'Products' | 'Services' | 'Careers' | 'Support';

export interface FAQ {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
  readonly category: FAQCategory;
}
```

One type, two consumers: the `/contact` accordion (PART5: *"Embed on Contact page"*, `FAQPage` schema) and `Product.faqs` (PART5, PART9). PRODUCT_DESIGN_GUIDELINES §FAQ: *"Avoid duplicate answers across products."* Rendered with native `<details>`/`<summary>` as a **Server Component** — which is also what keeps the answers in the DOM and the `FAQPage` JSON-LD valid.

```ts
// src/types/blog.ts
export type BlogCategory =
  | 'Engineering' | 'AI' | 'ERP' | 'Mobile' | 'Cloud' | 'Architecture' | 'Company';

export interface Author {
  readonly name: string;
  readonly role: string;
}

export interface BlogPost {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly category: BlogCategory;
  readonly author: Author;                    // PART4 §Blog Components: "Author metadata"
  readonly publishedAt: string;               // ISO 8601
  readonly updatedAt?: string;
  readonly readingMinutes: number;            // PART4: "Reading time"
  readonly featured: boolean;                 // PART5 §Blog: "Featured"; FIGMA: "Featured post"
  readonly relatedSlugs: readonly string[];
  readonly body: string;
}
```

**`BlogCategory` is open; `ProductStatus` is frozen.** PART9 §Blog Standards says *"Recommended categories:"*; PART9 §Product Lifecycle says *"Do not invent additional statuses."* Same document, two deliberately different strengths. Type both as unions today for exhaustive rendering, but treat adding a `BlogCategory` member as a routine PR and adding a `ProductStatus` member as a spec violation. Put that sentence in the file.

`relatedSlugs` is authored, not computed — `getRelated()` (§15.14) resolves it. PART4 §Related Posts specifies the component; no document specifies an algorithm, and inventing a similarity heuristic for three articles is the speculative abstraction DEVELOPER_ONBOARDING rejects.

### 15.10 `Company`, `Navigation`, `Footer`

```ts
// src/types/company.ts
export interface Company {
  readonly name: string;
  readonly tagline: string;
  readonly mission: string;
  readonly vision: string;
  readonly principles: readonly Principle[];   // PART5 §Why IndieSoft — the six
  readonly foundedYear: number;                // [OWNER INPUT REQUIRED]
  readonly contact: ContactDetails;            // [OWNER INPUT REQUIRED]
  readonly social: readonly SocialLink[];      // [OWNER INPUT REQUIRED]
}

export interface ContactDetails {
  readonly email: string;
  readonly phone?: string;
  readonly address?: string;
}
```

`foundedYear` is a `number`, and the footer renders `© {company.foundedYear}–{new Date().getFullYear()}` from a **Server Component**. It is deliberately not a formatted string: the second year is a build-time value, not content. Do **not** `export const revalidate` to keep it fresh — `revalidate` is a route-segment config, and exporting it from `app/layout.tsx` applies ISR to every route on the site and collides with the static-export targets PART6 requires. The year advances on redeploy; PART14's *"Monthly: Content review"* catches the rollover.

```ts
// src/types/navigation.ts
export interface NavLink {
  readonly label: string;
  readonly href: Route;
}

export interface Navigation {
  readonly primary: readonly NavLink[];
  readonly cta: CallToAction;                 // PART5 §Navigation: "Start a project"
  readonly secondaryCta?: CallToAction;       // PART5: "Secondary CTA (where appropriate)"
}

export interface FooterColumn {
  readonly title: string;
  readonly links: readonly NavLink[];
}

export interface Footer {
  readonly columns: readonly FooterColumn[];
  readonly social: readonly SocialLink[];
  readonly copyrightHolder: string;           // [OWNER INPUT REQUIRED] — legal entity, not "IndieSoft"
}
```

`Footer.columns` is a plain array, **not** a 4-tuple and not a `Record<'Company'|'Products'|'Resources'|'Legal', …>`. OQ-2 asks the owner to confirm four columns; typing the count into the interface would make a "yes, but add Services" answer a type change rippling through the component. An array makes it a one-line content edit — which is exactly the property CRITIQUE §3.1 asks for.

`NavLink.href` is typed `Route`, not `string`. That is what makes the Phase 7 Legal column and the `/careers#internships` anchor compile-time-checkable rather than a Phase 12 broken-link discovery.

### 15.11 Shared content types

```ts
// src/types/content.ts
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'link';   // PART4 §Button

export interface CallToAction {
  readonly label: string;
  readonly href: string;
  readonly variant?: ButtonVariant;
}

export interface ProcessStep {              // PART5 §Development Process; PART4 §Timeline
  readonly step: number;
  readonly title: string;
  readonly description: string;
  readonly icon: IconName;
}

export interface Principle {
  readonly title: string;
  readonly description: string;
  readonly icon: IconName;
}

export interface SocialLink {
  readonly label: string;
  readonly href: string;
  readonly icon: IconName;
}

export interface UseCase {
  readonly title: string;
  readonly description: string;
}

export interface LegalPage {
  readonly slug: 'privacy' | 'terms';       // closed — PART1 §Route Map lists exactly two
  readonly title: string;
  readonly updatedAt: string;               // ISO 8601 — "Last updated" is mandatory on legal pages
  readonly body: string;
}
```

`CallToAction.href` is `string`, not `Route`, because it must accept `/careers#internships`. If that bothers you, the alternative is a `${Route}#${string}` template member — [ENGINEERING DECISION] to keep it `string`; the `enabled` flag in `cta.ts` is the real safety mechanism and it is enforced at render, not at type level.

### 15.12 `CaseStudy` — compose, don't duplicate

```ts
export interface CaseStudy {
  readonly slug: string;
  readonly productSlug: Product['slug'];      // the join key
  readonly title: string;
  readonly problem: string;
  readonly solution: string;
  readonly architecture: ArchitectureDiagram;
  readonly technology: readonly string[];
  readonly outcome: string;                   // [OWNER INPUT REQUIRED] — PART5: "No fake metrics."
  readonly cta: CallToAction;
}
```

PART5 assigns `Problem / Solution / Architecture / Technology` to **both** the product detail page and the case study. PART2 line 98 (*"No duplicated logic"*) and PART9 §Review Standards (reject changes that *"Duplicate logic"*) mean `case-studies.ts` composes from `products.ts` via `productSlug` and adds only what is genuinely new — `title` and `outcome`. Two copies of Dairy360's architecture in two files is two things to keep in sync and one to forget.

CRITIQUE §3.2 notes this is probably also the **origin of OQ-1's Problem/Solution**: PART4's Case Study Preview is exactly *"Problem / Solution / Architecture / Stack / CTA"*, and those fields look like case-study furniture that leaked into PART5's product-page list. Relevant to the owner's decision; not ours to conclude.

### 15.13 The submission contract — `{ ok, message, errors? }`

```ts
// src/types/api.ts
export interface FieldError {
  readonly field: string;
  readonly message: string;
}

/** Domain result the UI consumes. PART6 §Contact Form: "{ ok: boolean, message: string }" — verbatim. */
export interface SubmissionResult {
  readonly ok: boolean;
  readonly message: string;
  readonly errors?: readonly FieldError[];
}

export interface ContactSubmission {          // PART5 §Contact — the five fields
  readonly name: string;
  readonly email: string;
  readonly company?: string;                  // PART5: "Company (optional)"
  readonly subject: ContactSubject;
  readonly message: string;
}

export type ContactSubject = 'Sales' | 'Support' | 'Careers' | 'General';   // PART5 §Contact

export interface ApplicationSubmission {      // PART13 §Careers: apply via :slug + phone
  readonly slug: Career['slug'];
  readonly name: string;
  readonly email: string;
  readonly phone: string;
  readonly message?: string;
}
```

**This is settled — do not reopen it.** PART6's shape is verbatim `{ ok: boolean, message: string }` and governs the v1 mock. PART13's `{ success, message, data, errors }` is the **wire** format of a future Express API. These are not in conflict: PART6 types the **domain** value the UI consumes; PART13's own architecture (`Repository Interface ↓ API Client ↓ Express REST API`) mandates the API Client layer whose job is exactly this mapping, and PART13 §Integration Checklist demands *"UI unchanged"*.

`errors?` is the one addition to PART6's literal two fields, and it earns its place: client-side validation must produce field errors **today** for PART4's Form Field → Error slot and PART7's *"Announce errors"*. Adopting PART13's element shape `{ field, message }` verbatim **is** PART13's *"Mirror validation on frontend."* A discriminated `ApiSuccess<T> | ApiFailure` union was considered and **rejected** — it is over-engineered for two forms that both return `null` data.

**Named `SubmissionResult`, one type for both forms** [ENGINEERING DECISION]. Contact and Apply have identical result semantics; a `ContactResponse` plus an `ApplicationResponse` would be the same three fields twice.

**Residual seam, recorded here so it is not rediscovered in Phase 10:** a future API returning HTTP 422 with per-field errors maps cleanly (`ok: false` + `errors`), but a 500 with no body has only `message` to say it with. That is acceptable and is the correct place to lose fidelity. Document it in `INTEGRATION.md`, which PART6 already requires.

The wire type lives in `lib/api/`, never in `src/types`, and is **never imported by a component**:

```ts
// src/lib/api/wire.ts — PART13 §Standard Response. Not exported from src/types.
interface WireEnvelope<T> {
  readonly success: boolean;
  readonly message: string;
  readonly data?: T;
  readonly errors?: readonly FieldError[];
}
```

Its parse boundary takes `unknown` and narrows. Never `any` (PART2 line 95).

### 15.14 Repository interfaces

PART2 §Repository Pattern: *"Although the project is frontend-only, create a future-ready repository abstraction."* PART13 §Repository Interfaces names exactly four and says *"UI imports interfaces only."* **These land in Phase 0** — retrofitting after Phases 3–8 means rewriting every data-access site in the codebase.

```ts
// src/types/repositories.ts
export interface ProductRepository {
  getAll(): Promise<readonly Product[]>;
  getBySlug(slug: string): Promise<Product | null>;
}

export interface CareerRepository {
  getAll(): Promise<readonly Career[]>;
  getBySlug(slug: string): Promise<Career | null>;
  apply(submission: ApplicationSubmission): Promise<SubmissionResult>;
}

export interface BlogRepository {
  getAll(): Promise<readonly BlogPost[]>;
  getBySlug(slug: string): Promise<BlogPost | null>;
  getRelated(slug: string, limit: number): Promise<readonly BlogPost[]>;
}

export interface ContactRepository {
  submit(submission: ContactSubmission): Promise<SubmissionResult>;
}
```

**`getAll()` / `getBySlug()`, not `list()` / `bySlug()`.** Settled. It matches PART2's own `MockProductRepository` framing and reads unambiguously at the call site. `getRelated(slug, limit)` is `BlogRepository`-only, per PART4 §Related Posts.

Notes an implementer needs:

- **`Promise` even for the v1 mock.** The mock returns `Promise.resolve(products)`. It costs nothing in a Server Component (`await` on a resolved promise) and it is the entire point of the abstraction: PART13's swap must be *"Replace repository implementations — not UI components."* A synchronous v1 signature makes every call site change in Version 2, which is the outcome PART13 exists to prevent.
- **`| null`, not `| undefined`**, on `getBySlug` — it feeds `notFound()` directly and reads as "looked, found nothing".
- **Mocks live in `src/lib/repositories/*.mock.ts`** and are the **only** modules permitted to import from `src/content`. Enforce it with an ESLint `no-restricted-imports` rule on `@/content/*` outside that directory. That rule is what makes MASTER_PROMPT's *"No hardcoded content outside src/content"* and PART13's *"UI imports interfaces only"* mechanical instead of aspirational.
- **No `ContentRepository` / `MediaRepository` in v1** (§14.5.1).

### 15.15 `Route`

```ts
// src/constants/routes.ts
export type StaticRoute =
  | '/' | '/products' | '/services' | '/careers'
  | '/about' | '/contact' | '/blog'
  | '/legal/privacy' | '/legal/terms';

export type DynamicRoute =
  | `/products/${string}`
  | `/careers/${string}`
  | `/blog/${string}`;

export type Route = StaticRoute | DynamicRoute;
```

Matches PART1 §Route Map exactly (PART8: *"Routes / Lowercase only"*). Lives in `constants/`, not `types/`, because `routes.ts` also exports the runtime values the nav and sitemap iterate. Note `/legal/privacy` and `/legal/terms` are in the union from Phase 0 even though the pages ship in Phase 7 — the union is the route map, not the build state; `cta.ts`'s `enabled` flag and the empty Legal column are what prevent dead links in between.

---

---

## 16. SEO strategy

PART6 is the authoritative document for this section and it is unusually complete: it names the helper (`buildMetadata()`), the title template, the fallback title, the canonical rule, five sitemap priorities, the robots policy, the OG image dimensions, and the manifest field list. Almost nothing here is invented. What *is* invented is marked.

Per §25 (implementation order), `buildMetadata()`, `lib/site.ts`, `lib/url.ts` and `types/page-metadata.ts` are **Phase 0 deliverables**, applied per-route as pages ship. Phase 9 is site-wide artifacts (sitemap, robots, manifest, OG, JSON-LD audit) plus the audit pass — it is not "where SEO starts". Retrofitting metadata after eight phases of routes means editing every route file twice.

### 16.1 Site config — `src/lib/site.ts`

PART2 pins this: *"Site config only in `lib/site.ts`."* PART6: *"Canonical URLs … Generated from SITE.url only. Never hardcode domains."* PART13 supplies the env var name `NEXT_PUBLIC_SITE_URL`.

Per the settled `lib/` vs `utils/` boundary, `site.ts` stays **config-only** — `absoluteUrl` lives in `lib/url.ts`.

```ts
// src/lib/site.ts
import type { SiteConfig } from '@/types/site';

function resolveSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL;
  // PART6: "Never hardcode domains." Fail the build rather than silently
  // shipping localhost canonicals to production. See §27 risk register.
  if (!raw) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error(
        'NEXT_PUBLIC_SITE_URL is required: canonical URLs, sitemap, robots and OG ' +
        'tags are all derived from it. Set it in the deployment environment.'
      );
    }
    return 'http://localhost:3000';
  }
  // Validate rather than regex-strip: a malformed value must fail loudly here,
  // not silently produce broken canonicals. `.origin` normalises away any
  // trailing slash for free (Next defaults trailingSlash:false).
  const parsed = new URL(raw);
  if (parsed.protocol !== 'https:' && parsed.hostname !== 'localhost') {
    throw new Error(`NEXT_PUBLIC_SITE_URL must be https outside localhost: ${raw}`);
  }
  return parsed.origin;
}

export const SITE: SiteConfig = {
  name: 'IndieSoft',
  tagline: 'Crafting Digital Excellence',                     // MASTER_PROMPT §Tagline
  defaultTitle: 'IndieSoft · Crafting Digital Excellence',    // PART6, verbatim
  titleTemplate: '%s · IndieSoft',                            // PART6, verbatim
  // Paraphrase of CONTENT_DATABASE_TEMPLATE's hero supporting paragraph
  // (quoted verbatim in §14.3.2). SOURCED — not an invention.
  description:
    'IndieSoft designs and develops software products and custom engineering ' +
    'solutions built for performance, maintainability and long-term reliability.',
  foundedYear: 0, // [OWNER INPUT REQUIRED] — footer copyright range; no doc states it
  url: resolveSiteUrl(),
  ogImage: '/opengraph-image',
  social: [],     // [OWNER INPUT REQUIRED] — no document contains a single profile URL
} as const;
```

**`SITE` carries no `locale`, no `themeColor` and no `backgroundColor`.** The hexes live in `src/constants/og-tokens.ts` (§16.6) — `lib/site.ts` is identity/configuration, and a colour is a render token. `locale` is omitted because no document states one (§16.3) and `og:locale` is deliberately not emitted, so the key would have no consumer. `en-US` survives only inside `formatDate` (§23.2), where it is an explicit **[ENGINEERING DECISION]**.

**A note on `.origin` for whoever mounts this on a subpath.** `resolveSiteUrl` returns `parsed.origin`, which discards any path component of `NEXT_PUBLIC_SITE_URL`. That is correct today (the site is root-mounted) and it is the reason `absoluteUrl` can be a template literal. If the site is ever served from `https://example.com/site`, **both** halves need revisiting together — `.origin` would silently drop `/site`, and no test would catch it. [ENGINEERING DECISION], recorded so it is a choice and not an accident.

```ts
// src/lib/url.ts
import { SITE } from '@/lib/site';

/** Route-relative path (leading slash, no trailing slash) → absolute URL. */
export const absoluteUrl = (path: string): string => `${SITE.url}${path}`;
```

**The domain itself is [OWNER INPUT REQUIRED].** It blocks canonicals, the sitemap, robots `host`, `metadataBase`, Organization `url` and every `@id`. PART14's pre-launch list has *"Domain configured / DNS"*; no document anywhere states the domain. This is a Phase 0 blocker and a ten-second answer — put it at the top of the owner questionnaire.

### 16.2 `buildMetadata()` — actual signature

PART6 assigns the helper seven responsibilities: *"Title template / Description / Canonical URL / Open Graph / Twitter Card / Keywords (minimal) / Robots directives"*, and adds *"Do not duplicate metadata manually."*

```ts
// src/types/page-metadata.ts   — PageMetadata, BuildMetadataInput, ArticleMetadata.
// There is no `types/seo.ts`: one concept per file, and the concept is page metadata.
export interface ArticleMetadata {
  readonly publishedTime: string;   // ISO 8601 — [OWNER INPUT REQUIRED]
  readonly modifiedTime?: string;
  readonly authors?: readonly string[];
  readonly section?: string;        // PART9 blog categories
  readonly tags?: readonly string[];
}

export interface BuildMetadataInput {
  /** Title WITHOUT the site suffix. Omit ONLY on the home page — see §16.3. */
  readonly title?: string;
  /** Meta description. Target 110–160 chars. Required on every indexable route. */
  readonly description: string;
  /** Route-relative path. Leading slash, no trailing slash, no domain. */
  readonly path: string;
  /** Route-relative OG image. Defaults to the route's own opengraph-image.tsx. */
  readonly image?: string;
  /** PART6: "Keywords (minimal)". Omit unless genuinely descriptive. */
  readonly keywords?: readonly string[];
  /** false for /dev/*. Default true. */
  readonly index?: boolean;
  readonly type?: 'website' | 'article';
  readonly article?: ArticleMetadata;
}
```

```ts
// src/lib/metadata.ts
import type { Metadata } from 'next';
import type { BuildMetadataInput } from '@/types/page-metadata';
import { SITE } from '@/lib/site';
import { absoluteUrl } from '@/lib/url';

export function buildMetadata(input: BuildMetadataInput): Metadata {
  const {
    title, description, path, image, keywords,
    index = true, type = 'website', article,
  } = input;

  const canonical = absoluteUrl(path);
  const socialTitle = title ? `${title} · ${SITE.name}` : SITE.defaultTitle;

  return {
    // Home passes no `title` and inherits the root layout's `default`.
    // Every other route passes one and inherits the `%s · IndieSoft` template.
    ...(title ? { title } : {}),
    description,
    ...(keywords?.length ? { keywords: [...keywords] } : {}),
    alternates: { canonical },
    openGraph: {
      type,
      siteName: SITE.name,
      title: socialTitle,   // OG has no template mechanism — suffix explicitly
      description,
      url: canonical,
      ...(image ? { images: [{ url: image, width: 1200, height: 630 }] } : {}),
      ...(type === 'article' && article
        ? {
            publishedTime: article.publishedTime,
            modifiedTime: article.modifiedTime,
            authors: article.authors ? [...article.authors] : undefined,
            section: article.section,
            tags: article.tags ? [...article.tags] : undefined,
          }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      ...(image ? { images: [image] } : {}),
      // `site` / `creator` intentionally omitted — no handles in any doc.
      // [OWNER INPUT REQUIRED] if social accounts exist.
    },
    robots: index
      ? {
          index: true, follow: true,
          googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
        }
      : { index: false, follow: false },
  };
}
```

Note the name: **`buildMetadata`, in `src/lib/metadata.ts`** (settled — `lib/seo.ts` and `lib/schema.ts` are the losing drafts). The return type is Next's own `Metadata`. The **domain type** that content files carry is `PageMetadata`, and it lives alongside `BuildMetadataInput` in `src/types/page-metadata.ts` (settled: PART2's bare `Metadata` collides with `import type { Metadata } from 'next'`, which every route file needs) — the two are different objects and must not be conflated: `PageMetadata` is what a content record declares, `Metadata` is what a route exports.

### 16.3 Title template mechanics — a real trap

`title.template` applies to **child** segments only; `title.default` applies to the segment that declares it. The root layout declares both. **The home page exports no `title` at all** — `title: 'IndieSoft'` on `/` would render `IndieSoft · IndieSoft`.

```ts
// src/app/layout.tsx   (flat app/ — no (marketing) route group, per ADR-001)
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),   // required for relative OG image URLs to resolve
  title: { default: SITE.defaultTitle, template: SITE.titleTemplate },
  description: SITE.description,
  alternates: { canonical: SITE.url },
  applicationName: SITE.name,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F8FAFC' },  // PART3 light bg
    { media: '(prefers-color-scheme: dark)',  color: '#020617' },  // PART3 dark bg
  ],
};
```

`<html lang="en">` — no document states a language or locale. English is observable from the documents themselves, so `lang="en"` is safe. **Omit `og:locale`**, which would force an invented region (`en_US` vs `en_IN` is a fact about the company, not an engineering choice). [OWNER INPUT REQUIRED] if a locale is ever needed.

### 16.4 Sitemap — `src/app/sitemap.ts`

PART6 gives five priorities and leaves three routes unassigned. The proposal below preserves PART6's own descending commercial ordering (Home → Products → Services → Blog → Legal) and slots the missing routes into the gaps it leaves. The three proposed values are **[ENGINEERING DECISION]** — priority is a relative hint to crawlers, entirely ours to set, and the owner has no better basis than we do.

| Route | Priority | Source |
|---|---|---|
| `/` | 1.0 | PART6 |
| `/products` | 0.9 | PART6 |
| `/products/{slug}` ×3 | 0.9 | PART6 — PART5 titles the section *"Products (Centerpiece)"*; detail pages carry the same weight as the hub |
| `/services` | 0.8 | PART6 |
| `/contact` | **0.7** | **[ENGINEERING DECISION]** — PART5's *"Definition of Success"* makes *"How to contact the company"* one of five things a visitor must grasp in 10 seconds; it is the conversion endpoint. Level with Blog. |
| `/blog` | 0.7 | PART6 |
| `/blog/{slug}` ×3 | 0.7 | PART6 |
| `/about` | **0.6** | **[ENGINEERING DECISION]** — a trust/supporting page in PART5's IA, below the commercial pages PART6 ranks explicitly. |
| `/careers` | **0.6** | **[ENGINEERING DECISION]** — PART5 gives Careers a landing page and a homepage CTA, but PART1/PART3 insist IndieSoft is *"product-first"*, so it sits below products/services/blog. |
| `/careers/{slug}` | **0.5** | **[ENGINEERING DECISION]** — time-bound content that churns; lowest non-legal tier. Emitted only if roles exist (§18.6). |
| `/legal/privacy`, `/legal/terms` | 0.2 | PART6 |
| `/dev/kitchen-sink` | — | **Excluded.** Disallowed in robots; must not appear in a sitemap. |

```ts
// src/app/sitemap.ts
import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/url';
import { productRepository, blogRepository, careerRepository } from '@/lib/repositories';

// Every repository method is async in v1 — deliberately, so the v2 `.api`
// implementations are a drop-in swap (§28.2). The call site must await.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, posts, roles] = await Promise.all([
    productRepository.getAll(),
    blogRepository.getAll(),
    careerRepository.getAll(),
  ]);

  return [
    { url: absoluteUrl('/'), priority: 1.0 },
    { url: absoluteUrl('/products'), priority: 0.9 },
    ...products.map((p) => ({
      url: absoluteUrl(`/products/${p.slug}`), priority: 0.9,
    })),
    { url: absoluteUrl('/services'), priority: 0.8 },
    { url: absoluteUrl('/contact'), priority: 0.7 },
    { url: absoluteUrl('/blog'), priority: 0.7 },
    ...posts.map((p) => ({
      url: absoluteUrl(`/blog/${p.slug}`),
      priority: 0.7,
      lastModified: p.updatedAt ?? p.publishedAt,  // real dates only — see below
    })),
    { url: absoluteUrl('/about'), priority: 0.6 },
    { url: absoluteUrl('/careers'), priority: 0.6 },
    ...roles.map((c) => ({
      url: absoluteUrl(`/careers/${c.slug}`), priority: 0.5,
    })),
    { url: absoluteUrl('/legal/privacy'), priority: 0.2 },
    { url: absoluteUrl('/legal/terms'), priority: 0.2 },
  ];
}
```

`sitemap.ts` **must be `async`** and the three `getAll()` calls **must be awaited**: `getAll()` returns `Promise<readonly Product[]>`, and `Promise` has no `.map`. An earlier draft of this block was synchronous and did not compile. `Promise.all` rather than three sequential awaits — the reads are independent and this is build-time work on the critical path of every deploy. Imports come from the **`@/lib/repositories` composition root** (`product.mock.ts` / `blog.mock.ts` / `career.mock.ts` are wired there and nowhere else) so that the v1→v2 swap touches one file.

Three rules that keep this honest:

- **Omit `lastModified` on static pages.** `new Date()` at build time claims every page changed on every deploy — a false freshness signal to a machine consumer. The honesty rule applies to machine-readable claims exactly as it does to prose. Blog posts get `lastModified` only once real dates exist.
- **Omit `changeFrequency`.** PART6 specifies priorities only. Don't invent signals it didn't ask for; Google ignores it anyway.
- **Derive from the repositories, not a hand-written list** (PART6: *"Generate automatically"*). The same `getAll()` that feeds `generateStaticParams` feeds the sitemap, so the two cannot drift. `careerRepository.getAll()` returning `[]` is the correct v1 state (§18.6) and the spread degrades to nothing.

### 16.5 robots — `src/app/robots.ts`

PART6: *"Allow indexing. Disallow only internal/dev routes. Example exclusions: /dev/\* /api/\* (future)."*

```ts
// src/app/robots.ts
import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
import { absoluteUrl } from '@/lib/url';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/dev/', '/api/'] },
    sitemap: absoluteUrl('/sitemap.xml'),
    host: SITE.url,
  };
}
```

`/api/` has no routes in v1 (the contact and apply actions are mocks per PART6); PART6 lists it anyway and a pre-emptive path-prefix disallow is harmless, standard, and covers PART13's `/api/v1/*` when the backend lands.

`/dev/kitchen-sink` is **mandatory** (PART4: *"Render every primitive"*) and **disallowed** (PART6). Not a conflict: the page ships and serves as the visual regression reference; robots only keeps it out of the index. Note the subtlety for the risk register — `Disallow` prevents *crawling*, not *indexing* of a URL discovered elsewhere. The route also exports `robots: { index: false }` via `buildMetadata({ index: false })`, which is the actual guarantee. Belt and braces, and they are not redundant: a disallowed URL's `noindex` is never read, so the real protection is simply never linking to it from an indexable page.

### 16.6 OG image via `ImageResponse`

PART6: *"One branded image (1200 × 630). Built with Next.js ImageResponse. Use: IndieSoft logo / Product name (when applicable) / Accent color / Clean background. No screenshots."*

Read *"one branded image"* as **one branded template**, not one file — *"Product name (when applicable)"* is only meaningful with per-route variants. The sentence resolves itself.

- `src/app/opengraph-image.tsx` — root default, inherited by every route without its own.
- `src/app/products/[slug]/opengraph-image.tsx` — fills the product-name slot.
- Blog and careers variants with the post/role title in the same slot are a **proposed extension** [ENGINEERING DECISION], not a PART6 requirement (it names only *"Product name"*). Contradicts nothing; costs one file each; ship them in Phase 9.

```tsx
// src/app/products/[slug]/opengraph-image.tsx
import { ImageResponse } from 'next/og';
import { productRepository } from '@/lib/repositories';
import { OG_TOKENS } from '@/constants/og-tokens';

export const size = { width: 1200, height: 630 };   // PART6, verbatim
export const contentType = 'image/png';
export const alt = 'IndieSoft';

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await productRepository.getBySlug(slug);   // Promise<Product | null> — await it

  // Satori needs raw font bytes. next/font exposes none. See the constraint below.
  const spaceGrotesk = await fetch(
    new URL('../../../assets/fonts/SpaceGrotesk-Bold.ttf', import.meta.url)
  ).then((r) => r.arrayBuffer());

  return new ImageResponse(
    (
      <div style={{ display: 'flex', /* OG_TOKENS.bg, OG_TOKENS.accent, OG_TOKENS.ink */ }}>
        {/* icon mark + "IndieSoft" + product?.name + accent rule */}
      </div>
    ),
    { ...size, fonts: [{ name: 'Space Grotesk', data: spaceGrotesk, weight: 700, style: 'normal' }] }
  );
}
```

**The font-loading constraint inside `ImageResponse` — the one that bites.** Document it in DESIGN.md so nobody "cleans it up":

- **`next/font` cannot be used inside `ImageResponse`.** PART6 mandates `next/font` for the site, but Satori (the renderer behind `ImageResponse`) needs an `ArrayBuffer` of raw font data passed via `fonts: [...]`, and `next/font` exposes only class names and CSS variables. The face is therefore loaded **twice, by two different mechanisms**. Unavoidable, not a spec violation.
- **Satori supports `ttf`, `otf` and `woff`. It does not support `woff2`** — the format `next/font` prefers. Commit a `.ttf`.
- Load via `fetch(new URL('…', import.meta.url)).arrayBuffer()`. Works under both Node and Edge runtimes and survives Next's file tracing; `fs.readFile` from `process.cwd()` is fragile in traced output.
- Keep the file in `src/assets/fonts/`, **not** `public/` — `public/` would serve a second public copy of a font `next/font` already self-hosts.
- **One weight only: Space Grotesk 700** [ENGINEERING DECISION]. PART3 permits 500/700 for the display face; every extra weight is another font bundled into the OG route.
- Satori implements a **CSS subset**: flexbox only (every container needs an explicit `display: 'flex'`), no CSS custom properties, no Tailwind classes. `var(--accent)` is unreachable. Import hex values from `src/constants/og-tokens.ts` so PART10's *"Never use raw hex values inside components"* is honoured by indirection rather than violated inline. That module is also where `manifest.ts` gets its hexes (§16.7) — the two are the only places in the codebase where a hex literal is legitimate.
- **Accent: `#2563EB` on `#F8FAFC`.** An OG image has no theme and cannot answer `prefers-color-scheme`; PART3 defines two accents (`#2563EB` light / `#3B82F6` dark) and PART1 says *"Light-first"*. This is a token selection the docs already rank, not an invention.
- *"No screenshots"* (PART6) also rules out embedding the CSS dashboard mockups here. Keep it to: clean slate-50 field, icon mark, `IndieSoft` in Space Grotesk 700, the product name, one accent rule.

### 16.7 `manifest.ts` and PWA scope

PART6 Manifest requires `name`, `short_name`, `description`, `theme_color`, `background_color`, `display`, `icons`, maskable icons, apple-touch icon. PART6 PWA: *"Installable only. Offline support intentionally deferred."* IMPLEMENTATION_ORDER Phase 9: *"No service worker."*

```ts
// src/app/manifest.ts  → served at /manifest.webmanifest, auto-linked by Next
import type { MetadataRoute } from 'next';
import { OG_TOKENS } from '@/constants/og-tokens';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'IndieSoft · Crafting Digital Excellence',
    short_name: 'IndieSoft',
    // CONTENT_DATABASE_TEMPLATE §Mission, verbatim — sourced, not invented.
    description: 'Crafting Digital Excellence through innovative software and scalable engineering.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: OG_TOKENS.bg,   // '#F8FAFC'
    theme_color: OG_TOKENS.bg,        // '#F8FAFC' — see below
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
```

**`theme_color` = `#F8FAFC`, not the accent.** `viewport.themeColor` (§16.3) and `manifest.theme_color` feed the *same* browser surface — Chrome on Android reads the meta tag when present and the manifest otherwise. Setting the manifest to the accent and the viewport to the backgrounds produces an address-bar tint that changes between first paint and installed-PWA launch. PART6 requires both fields and says nothing about which token; PART1's *"Light-first"* picks the light background. **Reserve the accent for the OG image and the UI.** One-line ADR.

`manifest.ts` is static and cannot vary by color scheme — that is exactly what the `viewport.themeColor` media array exists for. Hex literals are unavoidable in a JSON manifest; sourcing them from `og-tokens.ts` satisfies PART10 by indirection.

**PWA scope: installable only, no service worker in v1.** Installability requires only manifest + icons + HTTPS — no service worker, contrary to widespread belief and to Lighthouse's older PWA audit. Chromium **removed** the service-worker-with-a-fetch-handler install requirement in **Chrome 108 (Android) / 112 (desktop)**; installing from the browser menu works without one. The specs are right and the folklore is stale — this is **not** an erratum, and it must not be escalated to the owner as one.

**One nuance worth a line, because it is the grain of truth the folklore grew from.** Manual installation and *automatic* prompting are different bars. Chromium's `beforeinstallprompt` heuristic still weighs the presence of a fetch handler, so a site without a service worker is **installable but may never be auto-prompted**. That is precisely the trade PART6 makes when it says *"Installable only. Offline support intentionally deferred."* — nothing is broken, an acquisition nicety is simply left on the table until v2. Record the future `next-pwa` path in INTEGRATION.md per PART6's *"Document future next-pwa integration."*

### 16.8 The icon set

| File | Purpose |
|---|---|
| `src/app/icon.svg` | favicon, all modern browsers; Next auto-links it. **Provisional hand-authored monogram** — see §16.9 |
| `src/app/favicon.ico` | legacy fallback (16/32). In `app/`, not `public/` — App Router convention |
| `src/app/apple-icon.tsx` | 180×180 via `ImageResponse`, **opaque background** — iOS ignores transparency and composites black |
| `public/icons/icon-192.png` | PWA, `purpose: 'any'` |
| `public/icons/icon-512.png` | PWA, `purpose: 'any'` + splash |
| `public/icons/icon-maskable-512.png` | `purpose: 'maskable'` — mark scaled into the 80%-diameter safe circle on a solid field, or Android crops it. `manifest.ts` (§16.7) references this exact filename |

**PART3 assigns the icon-only mark to exactly these surfaces:** *"Use the icon-only mark for: Favicon / PWA icon / Mobile app icon / Loading screen / Social avatar."*

### 16.9 How do we produce icons and an OG image with no artwork, no stock imagery and no logo files?

This deserves a direct answer because it looks like a contradiction and is not.

**First, the correct action is to ask, not to draw.** PART3 does not instruct us to *create* a logo — it **documents one that already exists**: *"Official Logo: Full color (light) / Full color (dark) / Monochrome black / Monochrome white / Icon only"*, with a clear-space rule referencing *"Height of the \"I\" symbol"*. FIGMA_BLUEPRINT's handoff checklist likewise pre-supposes *"✓ Brand assets prepared / ✓ Logo variants available"*. Per the §0.2 reading of these specs as LLM-generated scaffolding, absence of the files is not deliberate deferral — nobody attached them. **[OWNER INPUT REQUIRED] — the official IndieSoft logo files (SVG preferred), all five variants.** Phase 0 questionnaire.

**Second, the interim path is legitimate and does not violate the artwork ban.** PART2/PART3/PART9 ban *stock photography*, *AI-generated illustrations* and *"random illustrations"*, and mandate *"Illustrations — Build using SVG, CSS, HTML. Never rely on external artwork"* (PART10). A hand-authored monogram is squarely inside the sanctioned category, not the banned one:

1. **Hand-author `src/app/icon.svg`** — an "I" monogram in Space Grotesk 700 (or a geometric equivalent), on the accent field, using only token colors. This is code-built vector work by an engineer: exactly what PART1/PART2/PART10 endorse. It is not stock imagery and not AI-generated artwork.
2. **Generate the PNG rasters from that SVG** with a committed one-off script, `sharp` as a **devDependency** — zero runtime bytes, documented per PART9's dependency policy. (`app/icon.tsx` via `ImageResponse` adds no dependency at all but re-renders every build and does not produce the fixed `public/icons/*` URLs the manifest references. Prefer the script.)
3. **The OG image uses a typographic wordmark** — `IndieSoft` set in Space Grotesk 700 plus an accent rule — until the mark lands. PART6's *"IndieSoft logo"* slot is filled by the monogram from step 1.

**Third, and non-negotiably: flag it as provisional.** A mark we drew is **not** "the official IndieSoft logo" until the owner says it is. Record it in PROGRESS.md and DESIGN.md as provisional, and put *"replace provisional mark with official brand assets"* on the pre-launch gate alongside PART14's existing *"✓ Manifest verified"*. This is the one place in the plan where an engineering decision could quietly become a brand fact, and it must not.

### 16.10 `next/image` — the unsatisfiable gate, stated here so Phase 11 doesn't stall

PART6 has an entire *"Image Strategy"* section (*"Use next/image everywhere"*) and DESIGN_QA gates release on **"✓ next/image used"**. Count the rasters the site actually has: PART2 *"No stock photography. No AI generated illustrations… handcrafted using CSS, SVG"*; PART3 *"Code-built product visuals… No screenshots"*; PART10 *"Never rely on external artwork"*. **The answer is zero.** The only rasters in the project are the PWA icons (referenced from `manifest.ts` by URL, never through `next/image`) and the OG image (generated by `ImageResponse`, not `next/image`). The logo is SVG and must render as two CSS-toggled elements for theme, which is `<img>`/inline-SVG territory.

Not a conflict — *"use X everywhere [there are images]"* is vacuously satisfied by having none. But **mark the DESIGN_QA gate N/A with a one-line justification in DESIGN.md.** Left unstated, Phase 11 stalls on a checkbox that cannot be ticked, or someone introduces a raster image to tick it.

---

## 17. Metadata inventory

> ## ⚠️ THIS ENTIRE TABLE IS **PROVISIONAL PENDING OWNER REVIEW**.
>
> Meta descriptions are **public factual claims about the company**, served to every search engine and every social preview. They are not UI copy. Every row below is drafted from CONTENT_DATABASE_TEMPLATE / PART5 / PART11 and follows PART11's *"Use descriptive page titles. Write meaningful meta descriptions. … Do not repeat keywords unnaturally."* — but drafted is not verified. Gate this table on PART14's *"✓ Descriptive titles and meta descriptions"* and get a human to read all eighteen rows before launch.

Titles below are the `%s` value; the rendered `<title>` appends ` · IndieSoft` via the root template. Canonical = `SITE.url` + path, always (PART6: *"Generated from SITE.url only"*).

| Route | Title (`%s`) | Description | Canonical | Robots |
|---|---|---|---|---|
| `/` | *(none — uses `default`)* | IndieSoft designs and develops software products and custom engineering solutions built for performance, maintainability and long-term reliability. | `/` | index, follow |
| `/products` | Products | Dairy360, Print360 and Nexora — the software products featured by IndieSoft, with current status for each. **[OWNER INPUT REQUIRED — authorship, see note 1]** | `/products` | index, follow |
| `/products/dairy360` | Dairy360 | Multi-tenant dairy ERP for milk collection, SNF/FAT analytics, accounting, inventory and payments. | `/products/dairy360` | index, follow |
| `/products/print360` | Print360 | Offline-first thermal printing platform built for Android devices. Bluetooth printing, QR codes and invoices, with no network connection required. | `/products/print360` | index, follow |
| `/products/nexora` | Nexora | Modern K–12 school ERP ecosystem for admissions, attendance, examinations and communication. Currently in development. | `/products/nexora` | index, follow |
| `/services` | Services | Product engineering, web, mobile, desktop, cloud & DevOps and AI services from IndieSoft — a product-first engineering team. | `/services` | index, follow |
| `/careers` | Careers | Grow with a product-first engineering team focused on quality and continuous learning. | `/careers` | index, follow |
| `/careers/[slug]` | `{role.title}` | `{role.summary}` — `{employmentType}` role at IndieSoft, `{location}`. **[OWNER INPUT REQUIRED]** — template only; **zero roles are defined in any of the 27 documents**. Route does not ship without data (§18.6). | `/careers/{slug}` | index, follow |
| `/about` | About | IndieSoft is a product-first software company building SaaS products and providing engineering services. Our mission, engineering principles and approach. | `/about` | index, follow |
| `/contact` | Contact | Tell us about your project. We'll review your requirements and get back to you. Contact IndieSoft about products, services, support or careers. | `/contact` | index, follow |
| `/blog` | Blog | Engineering notes from the IndieSoft team on ERP architecture, offline-first mobile apps, databases and building maintainable software. | `/blog` | index, follow |
| `/blog/building-a-multi-tenant-dairy-erp` | Building a Multi-Tenant Dairy ERP | **[OWNER INPUT REQUIRED]** — do not draft. Derive from the finished article. See note 3. | `/blog/building-a-multi-tenant-dairy-erp` | index, follow |
| `/blog/offline-first-thermal-printing-in-react-native` | Offline-first Thermal Printing in React Native | **[OWNER INPUT REQUIRED]** — do not draft. Derive from the finished article. See note 3. | `/blog/offline-first-thermal-printing-in-react-native` | index, follow |
| `/blog/why-we-chose-postgresql-and-prisma` | Why We Chose PostgreSQL + Prisma | **[OWNER INPUT REQUIRED]** — and the article's **premise** needs confirming before it is written at all. See note 4. | `/blog/why-we-chose-postgresql-and-prisma` | index, follow |
| `/legal/privacy` | Privacy Policy | How IndieSoft collects, uses and protects personal information submitted through this website. **[OWNER INPUT REQUIRED]** — no policy text exists; the description cannot outlive a page that doesn't. | `/legal/privacy` | index, follow |
| `/legal/terms` | Terms of Service | The terms that apply to your use of the IndieSoft website. **[OWNER INPUT REQUIRED]** — no terms text exists. | `/legal/terms` | index, follow |
| `/dev/kitchen-sink` | Kitchen Sink | Internal component reference for the IndieSoft design system. Not part of the public website. | `/dev/kitchen-sink` | **noindex, nofollow** |
| `404` (`not-found.tsx`) | *(inherits `default`)* | *(inherits root description)* | *(none)* | HTTP 404 status — see note 5 |

**Notes — read these before touching the table.**

1. **What was cut, and why.** Earlier drafts of this table appended *"Built and maintained by IndieSoft"* to the Dairy360 description and *"at IndieSoft"* to Nexora's. Both are plausible. **Neither is stated anywhere in 27 documents.** The documents establish that IndieSoft *features* these three products (PART5: *"Feature exactly"*); they never say IndieSoft built them, maintains them, or owns them. That is a materially different claim, it is exactly the kind of thing a competitor or a customer would read as a warranty, and we do not know it. The descriptions above are trimmed back to the verbatim CONTENT_DATABASE_TEMPLATE one-line summaries plus PART5's highlight nouns — **every remaining clause is traceable to a document**. If the owner confirms authorship, add it back in one edit. **[OWNER INPUT REQUIRED] — does IndieSoft build and maintain Dairy360, Print360 and Nexora?**
2. **Sourcing.** Dairy360 = CONTENT_DATABASE_TEMPLATE §Dairy360 one-line summary + PART5's `SNF/FAT Analytics` highlight. Print360 = CONTENT_DATABASE §Print360 verbatim + PART5's `Bluetooth Printing / QR / Invoices`. Nexora = CONTENT_DATABASE §Nexora verbatim + PART5's `Admissions / Attendance / Examination / Communication`, with `Status: In Development` (PART1 and PART5 and CONTENT_DATABASE all agree). `/services` enumerates PART5's six groups verbatim.
3. **Blog descriptions must not be drafted.** PART5 requires the articles be *"400–600 words. Honest. Technical. No AI filler."* A description written before the article is a summary of an article that does not exist — it asserts the piece's content, its conclusions and its trade-offs, sight unseen. **Re-derive each description from the finished article, never before.** The `description` field on those three content records stays absent until the prose lands, and `buildMetadata`'s required `description` will make that a **type error, not an oversight** — which is the point.
4. **Article #3's premise may itself be false.** *"Why We Chose PostgreSQL + Prisma"* asserts a real technical decision made by real people. The only corroboration anywhere in the corpus is PART13 — which is a blueprint for a **future** backend that does not exist in v1. Dairy360/Print360/Nexora presumably have real backends, but **no document says what they are.** The title may be describing an architecture the company has not adopted. This is an owner question, not a writing task, and it is upstream of both the article and its description. **[OWNER INPUT REQUIRED].**
5. **`404`.** `app/not-found.tsx` does not support a `metadata` export in the App Router — it renders under the root layout and inherits `title.default`. **Do not add `robots: { index: false }` there expecting it to work.** The HTTP 404 status is what keeps it out of the index, and that is sufficient. Documented here so nobody "fixes" it later.
6. **`/legal/*` are indexable.** PART6 assigns them sitemap priority 0.2, which is only meaningful for indexed pages. They ship in Phase 7 ("Company & Legal") — a phase the source documents omit entirely despite PART1's route map requiring the routes.
7. **`/services`' description contains a literal `&`** (*"cloud & DevOps"*, from PART5's *"Cloud & DevOps"* service group). This is the exact character that breaks naive JSON-LD serialization. See §18.3 — it is not a coincidence that our single live escaping bug and our single ampersand live in the same string.
8. **Blog slugs** derive from PART5's three titles under PART8's *"Routes: Lowercase only. Use meaningful slugs."* `+` → `and` in the PostgreSQL/Prisma slug.

---

## 18. JSON-LD inventory

PART6: *"Create reusable JsonLd component. … Use typed objects."* PART4 lists `JsonLd` under Utility Components. PART2/PART8: *"Export interfaces from `src/types`."*

### 18.1 Which schema on which route

| Route | Schemas |
|---|---|
| Root layout (all routes) | `Organization` |
| `/products/{slug}` ×3 | `SoftwareApplication`, `FAQPage`, `BreadcrumbList` |
| `/blog/{slug}` ×3 | `BlogPosting`, `BreadcrumbList` |
| `/careers/{slug}` | `JobPosting`, `BreadcrumbList` — **blocked, §18.6** |
| `/contact` | `FAQPage` |
| `/legal/privacy`, `/legal/terms` | `BreadcrumbList` |
| `/dev/kitchen-sink` | none |

PART6 lists exactly six schemas. **Do not add `WebSite` or `SearchAction`** — not listed, and there is no site search (PART9 defers Search to Version 2). MASTER_PROMPT's *"Do not invent extra pages"* applies with equal force to schema.

`FAQPage` **on product pages** is a judgement call worth one line of confirmation: PART5's Product Detail section says only *"JSON-LD: SoftwareApplication"*, but product pages carry an FAQ section (agreed by PART5, PART9 and PRODUCT_DESIGN_GUIDELINES — it is one of the six sections in the OQ-1 minimum), and PART6 maps content-type → schema (*"FAQ / FAQPage"*). Compatible, not conflicting. **Recommend emitting both; confirm before launch.**

**The FAQ accordion must keep answers in the DOM.** Google requires `FAQPage` Q&A text to be visible on the page. The settled native `<details>`/`<summary>` accordion (Server Component, `grid-template-rows: 0fr→1fr`) keeps answers in the DOM at all times, so this is satisfied. **A `useState`-mounted accordion would silently invalidate the FAQPage schema on four routes** — one more reason the ruling is right.

**One `<script>` per schema.** Google supports multiple blocks. Cross-reference via `@id` (`publisher: { '@id': orgId }`) rather than building `@graph` merge logic — less code, and PART8's *"Prefer clarity over cleverness"* outranks PART2's *"Never optimize for writing fewer files"* here (they point the same way anyway).

### 18.2 Typed object shapes — `src/types/json-ld.ts`

Hand-written, six interfaces. **Both the SEO and utilities analyses independently reject `schema-dts`**, and PART9's first dependency question is *"Can this be built easily?"* — for six narrow schemas, yes.

```ts
// src/types/json-ld.ts
type SchemaContext = 'https://schema.org';
interface SchemaRef { readonly '@id': string; }

export interface PostalAddressSchema {
  readonly '@type': 'PostalAddress';
  readonly addressLocality: string;
  readonly addressRegion?: string;
  readonly postalCode?: string;
  readonly addressCountry: string;   // ISO 3166-1 alpha-2
}

export interface PlaceSchema {
  readonly '@type': 'Place';
  readonly address: PostalAddressSchema;
}

export interface ContactPointSchema {
  readonly '@type': 'ContactPoint';
  readonly contactType: string;
  readonly email?: string;
  readonly telephone?: string;
  readonly areaServed?: string;
  readonly availableLanguage?: readonly string[];
}

export interface OrganizationSchema {
  readonly '@context': SchemaContext;
  readonly '@type': 'Organization';
  readonly '@id': string;                 // `${SITE.url}/#organization`
  readonly name: 'IndieSoft';
  readonly url: string;                   // BLOCKED — no domain
  readonly logo: string;                  // BLOCKED — no mark asset
  readonly description: string;
  readonly slogan: 'Crafting Digital Excellence';
  readonly sameAs?: readonly string[];              // BLOCKED — no social URLs
  readonly contactPoint?: readonly ContactPointSchema[];  // BLOCKED — no contact details
}

export interface SoftwareApplicationSchema {
  readonly '@context': SchemaContext;
  readonly '@type': 'SoftwareApplication';
  readonly '@id': string;                 // `${SITE.url}/products/${slug}#software`
  readonly name: string;
  readonly description: string;
  readonly url: string;
  readonly applicationCategory: 'BusinessApplication';
  readonly operatingSystem: string;       // CONFIRM per product — §18.5
  readonly publisher: SchemaRef;          // → Organization @id
  // offers / aggregateRating / review: DELIBERATELY ABSENT. No pricing exists,
  // and the honesty rule forbids inventing ratings. Do not add them to win a
  // rich result. See §18.5.
}

export interface BlogPostingSchema {
  readonly '@context': SchemaContext;
  readonly '@type': 'BlogPosting';
  readonly '@id': string;
  readonly headline: string;              // keep ≤110 chars — Google truncates
  readonly description: string;
  readonly datePublished: string;         // ISO 8601 — BLOCKED, no dates anywhere
  readonly dateModified?: string;
  readonly author: SchemaRef;             // → Organization; avoids inventing a person
  readonly publisher: SchemaRef;
  readonly image: string;                 // the post's own opengraph-image
  readonly mainEntityOfPage: { readonly '@type': 'WebPage'; readonly '@id': string };
  readonly articleSection?: string;       // PART9 blog categories
}

export interface JobPostingSchema {
  readonly '@context': SchemaContext;
  readonly '@type': 'JobPosting';
  readonly '@id': string;
  readonly title: string;                        // BLOCKED
  readonly description: string;                  // BLOCKED
  readonly identifier: {
    readonly '@type': 'PropertyValue';
    readonly name: 'IndieSoft';
    readonly value: string;
  };
  readonly datePosted: string;                   // REQUIRED — BLOCKED
  readonly validThrough?: string;                // BLOCKED
  readonly employmentType?: string;              // BLOCKED
  readonly hiringOrganization: SchemaRef;        // REQUIRED — needs legal name + logo
  readonly jobLocation?: PlaceSchema;            // REQUIRED unless TELECOMMUTE — BLOCKED
  readonly jobLocationType?: 'TELECOMMUTE';
  readonly directApply: boolean;                 // MUST be false in v1 — §18.6
}

export interface FAQPageSchema {
  readonly '@context': SchemaContext;
  readonly '@type': 'FAQPage';
  readonly '@id': string;
  readonly mainEntity: readonly {
    readonly '@type': 'Question';
    readonly name: string;
    readonly acceptedAnswer: { readonly '@type': 'Answer'; readonly text: string };
  }[];
}

export interface BreadcrumbListSchema {
  readonly '@context': SchemaContext;
  readonly '@type': 'BreadcrumbList';
  readonly '@id': string;
  readonly itemListElement: readonly {
    readonly '@type': 'ListItem';
    readonly position: number;
    readonly name: string;
    readonly item?: string;   // omitted on the final item only
  }[];
}

export type JsonLdSchema =
  | OrganizationSchema
  | SoftwareApplicationSchema
  | BlogPostingSchema
  | JobPostingSchema
  | FAQPageSchema
  | BreadcrumbListSchema;
```

Builders live in **`src/lib/json-ld.ts`** (settled — not `lib/schema.ts`); the types live in **`src/types/json-ld.ts`** (not `types/schema.ts`). `lib/`, not `utils/`, because the builders import `SITE` and content — they are project-aware by definition, and `utils/` is the pure layer.

### 18.3 Serialization — and the live bug it fixes

**This is the sharpest technical finding in the whole audit, and it is not hypothetical.**

React 19 can render `<script type="application/ld+json">` children directly, which sidesteps PART6's *"No dangerouslySetInnerHTML unless audited"* entirely. But **React escapes text children** — `&` becomes `&amp;`, `<` becomes `&lt;`. And `<script>` is an HTML **raw-text element**, meaning the parser does **not** decode entities back inside it. The two facts compose into a silent data corruption:

> Ship `"Cloud & DevOps"` naively and every crawler on earth reads **`Cloud &amp; DevOps`**.

That is not a contrived string. **`Cloud & DevOps` is one of PART5's six service groups, verbatim** — it is in our real service list, it is in the `/services` meta description (§17 note 7), and it will be in the `Organization` and `FAQPage` payloads. A `<`-only escape — the obvious defensive move, aimed at `</script>` breakout — does not fix it.

Escaping `<`, `>`, `&`, U+2028 and U+2029 to `\uXXXX` JSON escapes fixes both problems at once. It neutralizes `</script>` breakout, **and** it leaves zero characters for React to escape, so children-rendering and `dangerouslySetInnerHTML` produce byte-identical output. The escapes are valid JSON and parse back to the original characters, so the crawler reads exactly `Cloud & DevOps`. (U+2028/U+2029 are valid in JSON strings but are line terminators in older JS parsers — cheap to neutralize while we're here.)

```ts
// src/utils/serialize-json-ld.ts
// Pure: imports nothing from content/site/next. Belongs in utils/, not lib/.
// Written as escape sequences deliberately: U+2028/U+2029 are invisible in an
// editor, and a literal one here reads as a stray space and gets "tidied" away.
const SEP_LINE = '\u2028';
const SEP_PARA = '\u2029';
const HTML_UNSAFE = new RegExp(`[<>&${SEP_LINE}${SEP_PARA}]`, 'g');

const ESCAPES: Readonly<Record<string, string>> = {
  '<': '\\u003c',
  '>': '\\u003e',
  '&': '\\u0026',
  [SEP_LINE]: '\\u2028',
  [SEP_PARA]: '\\u2029',
};

/**
 * JSON.stringify with every HTML-significant character unicode-escaped.
 *
 * Why: React escapes text children (& -> &amp;), and <script> is an HTML
 * raw-text element, so the parser never decodes them back. Without this,
 * "Cloud & DevOps" reaches crawlers as "Cloud &amp; DevOps".
 * Escaping to \uXXXX leaves React nothing to escape and blocks </script>
 * breakout at the same time.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(HTML_UNSAFE, (c) => ESCAPES[c]);
}
```

```tsx
// src/components/ui/json-ld.tsx   — Server Component. No "use client". Ever.
import type { JsonLdSchema } from '@/types/json-ld';
import { serializeJsonLd } from '@/utils/serialize-json-ld';

interface JsonLdProps<T extends JsonLdSchema> {
  readonly data: T;
}

export function JsonLd<T extends JsonLdSchema>({ data }: JsonLdProps<T>) {
  return <script type="application/ld+json">{serializeJsonLd(data)}</script>;
}
```

- **No `dangerouslySetInnerHTML`.** PART6/PART7/PART8 all say *"Escape user content"* and PART6 gates the API on an audit. Avoiding the API entirely is cheaper than passing an audit.
- **Placement:** PART4 lists `JsonLd` under *"Utility Components"*, but neither PART2 nor PART4's folder tree has a `utility/` directory. `components/ui/json-ld.tsx` (kebab-case per PART8) rather than inventing a folder.
- All JSON-LD input currently comes from `src/content` (trusted, no user input), so the breakout half of this is defence-in-depth. **The entity-mangling half is a live bug today.**
- **Verify, don't trust.** Phase 1's kitchen sink renders a `JsonLd` block containing both `&` and `<`; view source and confirm the raw `&` reaches the wire; confirm with Google's Rich Results Test. If React's escaping behaviour ever surprises us, PART6's *"unless audited"* clause explicitly permits `dangerouslySetInnerHTML` **with the same escaped string** — document the audit in that case. The escaping is what matters; the rendering path is the cheap part.

### 18.4 BreadcrumbList — and the `/legal` trap

PART1's route map has **no `/legal` index page**. A naive `Home > Legal > Privacy Policy` trail links to a 404 — a Google violation and a hit on PART9's broken-links audit. Google requires `item` URLs on intermediate entries and permits omitting it on the last. So:

| Route | Trail |
|---|---|
| `/legal/privacy` | `Home` (`/`) → `Privacy Policy` (no `item`). **No "Legal" node.** |
| `/legal/terms` | `Home` (`/`) → `Terms of Service` (no `item`). |
| `/products/{slug}` | `Home` → `Products` (`/products`) → `{product.name}` (no `item`). |
| `/blog/{slug}` | `Home` → `Blog` (`/blog`) → `{post.title}` (no `item`). |
| `/careers/{slug}` | `Home` → `Careers` (`/careers`) → `{role.title}` (no `item`). |

The visible `Breadcrumb` component (PART4: *"Only on nested routes. Use schema-friendly markup."*) **must render the same trail.** Schema that disagrees with the visible page is a structured-data violation, not a cosmetic mismatch. Drive both from one array so they cannot diverge.

### 18.5 `Organization` and `SoftwareApplication` — what's blocked

**`Organization` is the schema on every page of the site, and three of its fields are blocked on facts nobody has stated:**

| Field | Status |
|---|---|
| `url` | **[OWNER INPUT REQUIRED]** — the production domain. Blocks `@id`, and every other schema's `@id` derives from `SITE.url` too. This single fact is upstream of the entire section. |
| `logo` | **[OWNER INPUT REQUIRED]** — an absolute URL to the mark. Provisional monogram (§16.9) fills it meanwhile, flagged. |
| `sameAs` | **[OWNER INPUT REQUIRED]** — social profile URLs. No document contains a single one, and CONTENT_DATABASE/PART5/FIGMA all place social links in the footer bottom row. **Omit the field entirely rather than emit an empty array**; an empty `sameAs` is a claim that the company has no presence anywhere. |
| `contactPoint` | **[OWNER INPUT REQUIRED]** — email and/or telephone, `contactType`, `areaServed`. **No document contains an email address, a phone number, a city or a country.** Omit the field; do not invent `hello@indiesoft.…`. |

`name`, `description` and `slogan` are sourced (MASTER_PROMPT §Tagline, CONTENT_DATABASE §Mission) and safe to emit today.

**`SoftwareApplication` — `operatingSystem` needs confirmation, and `offers` must stay absent.** `Print360 → 'Android'` is sourced (CONTENT_DATABASE: *"built for Android devices"*). `Dairy360 → 'Web'` and `Nexora → 'Web'` are **inferred** from *"Multi-tenant"* and PART1's *"builds SaaS products"* — inference, not fact. **[OWNER INPUT REQUIRED] — confirm the platform for Dairy360 and Nexora before emitting.** And `offers` / `aggregateRating` / `review` stay out permanently unless real data arrives: no pricing exists, no ratings exist, and PART5's *"No fake metrics"* (§Why IndieSoft, verbatim) is the same rule stated in the specs' own words. A fabricated `aggregateRating` is the single highest-consequence honesty failure available in this codebase — it is a public, machine-readable, Google-displayed lie about customer satisfaction.

### 18.6 `JobPosting` — flagged hard

`JobPosting` has required properties that are **pure real-world facts, none of which appear in any of the 27 documents**:

- **`datePosted`** — required by Google. No dates anywhere in the corpus.
- **`hiringOrganization`** — required. Needs the legal entity name and a logo. PART1/PART3 give the brand *"IndieSoft"*; no legal name exists.
- **`jobLocation`** — required unless `jobLocationType: 'TELECOMMUTE'`. Needs locality/region/country. **No document contains a single address, city or country.** And the escape hatch is not free: declaring `TELECOMMUTE` is *itself* a factual claim about how IndieSoft hires — also unstated.
- **`validThrough`, `employmentType`, `title`, `description`** — **zero roles are defined in any document.** PART5 says Careers has *"Open positions"* and PART4 specifies a *"Job Card"*; CONTENT_DATABASE_TEMPLATE's Careers section has a headline and a description and no roles.

**Two consequences, and the second is the important one.**

1. **`/careers/[slug]` cannot be built at all yet** — not just its schema. There is no data to generate params from. IMPLEMENTATION_ORDER Phase 6 and GITHUB_PROJECT_ROADMAP Milestone 7 both assume roles exist; they were generated, not observed. MASTER_PROMPT's escape hatch governs: *"If something must be deferred: Omit it cleanly. Document the reason in PROGRESS.md. Never leave broken placeholders."* **A `/careers` landing page with an honest empty state (PART11: *"Explain why. Suggest the next action."*) is the correct v1 if no roles are supplied.** The Job Card, ApplyForm and detail template still get built — they just render against an empty repository until data arrives. `careerRepository.getAll()` returning `[]` must be a *supported* state, not an edge case.
2. **Even with real roles, `directApply` MUST be `false`.** PART6/PART5 make the apply form a mock (*"Frontend only. … Mock async action."*). `JobPosting` schema advertises the role **into Google Jobs**. `directApply: true` on a form that posts nowhere sends real candidates — people looking for work — into a black hole, with Google's endorsement. That is a truthfulness failure of exactly the family the honesty rule guards, and it is worse than a fabricated meta description because it wastes a stranger's time and hope.

   **Strongest recommendation: do not emit `JobPosting` at all until real roles exist AND applications actually reach a human.** `directApply: false` is the floor, not the goal. The schema is a Phase 6 deliverable gated on a Phase 13 (backend) capability — say so in PROGRESS.md now rather than discovering it at launch.

---

---

## 19. Hydration risks

"Zero hydration warnings" is a release gate in eight documents (MASTER_PROMPT, PART6, PART7, PART8, PART12, PART14, IMPLEMENTATION_ORDER, GITHUB_ISSUE_TEMPLATES), and PART7 states the rule the whole section derives from: *"Server-rendered HTML must match client HTML. Never: render different trees on mount / depend on window during SSR / gate whole pages behind mounted state. Theme toggle alone may wait for mount."*

Three structural rules govern everything below. **(1)** The only sanctioned `suppressHydrationWarning` in the codebase is on `<html>` (H-1). **(2)** The only sanctioned pre-mount gate in the codebase is the ThemeToggle (H-2) — PART7 grants that exemption by name and grants no other. **(3)** Nothing conditionally renders children; state is expressed as a **data attribute on an always-rendered tree**. Rules 2 and 3 together are what let us drop Framer Motion without losing anything (§22).

Hydration warnings surface only in the dev console, so IMPLEMENTATION_ORDER's "No hydration warnings" gate — which currently names no method — gets a method: **open all 12 routes in `next dev`, in both themes, and confirm a clean console.** Add that line to the Global Quality Gate.

| # | Risk | Failure mode | Mitigation |
|---|---|---|---|
| **H-1** | `next-themes` mutates `<html>` before React hydrates | TAILWIND_THEME_BLUEPRINT mandates the class strategy. `next-themes` injects a blocking inline script that stamps `class="dark"` and `style="color-scheme:dark"` on `<html>` before first paint. Server HTML carries neither → React reports a mismatch on the root node of every page. | `<html lang="en" suppressHydrationWarning>` in `app/layout.tsx`. This is **required, not a workaround**: the attribute is one level deep only and does not suppress descendants, so it hides the intended mismatch and nothing else. Provider: `<ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>`. `defaultTheme="light"` follows PART1's "Light-first"; `disableTransitionOnChange` is an INP mitigation (§21.6). |
| **H-2** | ThemeToggle branches on `resolvedTheme` | `useTheme()` returns `resolvedTheme: undefined` on the server and on the first client render, so `resolvedTheme === 'dark' ? <Moon/> : <Sun/>` emits a Sun in the HTML and possibly a Moon after hydration → mismatch. The reflex fix, `if (!mounted) return null`, is **worse**: it renders a different tree *and* pops a 44×44 button into the navbar after hydration → CLS on every route. | PART7's one exemption. `use-mounted` (the only consumer of that hook — see §24). Before mount, render the **same button, at its final 44×44 box**, with a stable `aria-label` and `visibility: hidden` on the *icon only*. Same tree, same layout box, no shift, no mismatch. **Never `return null`. Never gate a parent.** |
| **H-3a** | Footer copyright year — build-time freeze | `new Date().getFullYear()` in a Server Component evaluates at **build time** for a statically generated route (PART6: "Static pages where possible"). On 1 January the deployed footer silently says last year, failing PART14's *"✓ Copyright year correct"*. No hydration warning, no test failure — a pure correctness bug. | See the ruling below the table. |
| **H-3b** | Footer copyright year — client-side New Year's Eve mismatch | If the footer is instead a Client Component, the HTML carries the *build machine's* year (usually UTC) and the browser computes the *visitor's* year. A visitor in Auckland (UTC+13) between 11:00 UTC 31 Dec and 00:00 UTC 1 Jan renders `2027` against `2026` in the HTML → a real production hydration mismatch, once a year, on the night nobody is on call. | See the ruling below the table. |
| **H-4** | Reading time computed on the client | PART4's Blog Components list "Reading time". Computed in `useEffect`, the server renders a placeholder and the client renders "6 min read" → PART7's first prohibition (different trees) plus a CLS shift in the post header. | Pure function in `src/utils/reading-time.ts` (pure ⇒ `utils/`, per the lib/utils boundary). Call it at **module scope** in `src/content/posts.ts` and store the result on the `BlogPost` type (PART2 Type Layer). Deterministic, computed once at build, zero client JS. Satisfies PART8's *"Keep components deterministic."* |
| **H-5** | Blog date formatting resolves locale/TZ from the environment | `new Date(post.date).toLocaleDateString()` reads locale and time zone from whatever runs it. Node (UTC) vs. a browser in `en-IN`/IST produce different strings — and near midnight, a different **day**. This is the most-missed mismatch in Next.js apps because it only fires for some visitors at some hours. | Pin both explicitly in **one shared util — `formatDate`, owned and defined by §23.2** (`en-US`, `timeZone: 'UTC'`); this row states the risk and the rule, not the implementation. Locale and time zone are both hard-coded, never resolved from the environment ⇒ byte-identical on both sides. Always wrap in `<time dateTime={isoString}>` for the BlogPosting schema (PART6) and for screen readers. |
| **H-6** | `window` / `matchMedia` read during render | PART7: *"Never … depend on window during SSR."* Any `window.matchMedia('(prefers-reduced-motion: reduce)')` evaluated during render throws `ReferenceError: window is not defined` on the server and hard-fails `next build`. Read in `useEffect` and branched on, it produces a post-hydration tree swap instead. | **Do not detect reduced motion in JS at all.** The CSS `@media (prefers-reduced-motion: reduce)` token override (§22.1) covers 100% of the animation inventory — this is why `useReducedMotion` is not in the hook inventory (§24). The only sanctioned `window` reads on the site are inside `useEffect`: the `use-reveal` observer, the `use-scroll-progress` rAF listener, and the navbar sentinel. If a future case genuinely needs a media-query value, seed state to the **non-reduced default** so first render matches, and never branch the tree on it — only an attribute. |
| **H-7** | IntersectionObserver reveals rendering different trees | `{visible && children}` in the reveal wrapper is verbatim PART7's *"render different trees on mount"*: the server emits nothing, the client emits everything. It also shifts every section below it (§21.5). | **Always render children.** `use-reveal` toggles `data-revealed` on an element whose subtree is identical server-side and client-side. Only an attribute changes post-hydration, which React tolerates by design. |
| **H-8** | Reveals hide content when JS never runs | The companion bug to H-7 and the more dangerous one. If `[data-reveal]{opacity:0}` ships unconditionally and JS is what clears it, then with JS disabled — or on any hydration failure, or for a crawler that doesn't execute JS — **everything below the hero is invisible**. That fails PART7's Launch Checklist (*"JS disabled sanity check"*, *"All routes render"*) and silently guts the SEO ≥95 budget. | Gate the hidden state on scripting being available, so the hidden state only exists where something can undo it:<br>`@media (scripting: enabled) and (prefers-reduced-motion: no-preference) { [data-reveal]{opacity:0; transform:translateY(12px); transition:opacity var(--dur-medium) var(--ease-out), transform var(--dur-medium) var(--ease-out);} [data-reveal][data-revealed]{opacity:1; transform:none;} }`<br>Content is visible by **default**; concealment is opt-in. Verify by disabling JS in DevTools (Phase 9 gate, §21.7). |
| **H-9** | `Math.random()` / module counters for element IDs | PART4's Form Field is *"Composed of: Label / Description / Control / Error / Hint"* — which needs stable IDs for `htmlFor`, `aria-describedby` and `aria-errormessage`. `Math.random()`, `Date.now()` or a module-level counter produce different values on server and client → an attribute mismatch on every field **and** an `aria-describedby` pointing at an ID that does not exist, which silently breaks A-7. | React 19's `useId()`. It is SSR-stable by design and exists for exactly this. **Never `Math.random()` for a key or an ID anywhere in the codebase** — add it to the review checklist, not to memory. |
| **H-10** | Theme-dependent logo swap | PART3's Logo Usage defines "Full color (light)" and "Full color (dark)" variants. Selecting the variant from `resolvedTheme` is H-2 again, but worse: the logo visibly swaps after hydration, in the navbar, which is the worst possible place for a shift. | Render **both** variants as two sibling elements and toggle with CSS only: `class="block dark:hidden"` / `class="hidden dark:block"`. Zero JS, zero mismatch, correct before hydration and correct with JS disabled. The decorative one gets `aria-hidden` and only one carries the accessible name (A-8). Same technique for any theme-dependent SVG fill — or better, `fill="currentColor"` and no second element at all. Note this is inline SVG, not `next/image` (§21.2). |
| **H-11** | Mobile drawer mounted conditionally / portalled | `{open && <MobileDrawer/>}` changes the tree the instant state changes, and `createPortal(node, document.body)` referenced during render throws on the server. | Render the drawer markup **always**; drive it with `data-state="open|closed"` plus `inert` when closed. This is not just a hydration fix — it is what makes the exit transition and the focus trap work at all (§20 A-1, §22 #4). `<dialog>` is settled (§20.1): `showModal()` is called from an event handler, never during render. |
| **H-12** | Navbar transparent → solid on a mid-page refresh | PART3: *"Sticky transparent → solid on scroll."* A visitor refreshes at scroll 800px; the server renders transparent, a client render that reads `scrollY` renders solid → mismatch. | Transparent in **both** the server HTML and the first client render. Flip via an IntersectionObserver on a zero-height sentinel at the top of `<main>`, applied post-mount — no scroll listener at all, and no `scrollY` read during render. |
| **H-13** | Active nav link from `window.location` | `window.location.pathname` → SSR crash or mismatch. | `usePathname()` from `next/navigation`. It is SSR-aware and matches. Mark the match with `aria-current="page"` (PART4 Navbar "Active link"). |
| **H-14** | Scroll progress seeded from scroll position | Reading `window.scrollY` during render → SSR crash. Seeding progress from the restored scroll position on a mid-page refresh → mismatch. | Client **leaf** component. Initial `transform: scaleX(0)` in both server and client HTML; update in `useEffect` with a `{ passive: true }` listener throttled by `requestAnimationFrame`. Non-passive scroll listeners are also a Lighthouse Best Practices deduction against the ≥95 budget. |
| **H-15** | JSON-LD timestamps generated at request time | `new Date().toISOString()` inside a BlogPosting or JobPosting payload produces a fresh value on every render — harmlessly wrong in a Server Component, a mismatch anywhere client-side. | Static ISO strings from `src/content` (PART6: *"Use typed objects."*). `components/ui/json-ld.tsx` is a **Server** Component rendering `<script>` children via `src/utils/serialize-json-ld.ts` — no `dangerouslySetInnerHTML`, no client path, therefore no hydration surface. |

### 19.1 The copyright year — binding resolution

**Render `© {foundedYear}–{buildYear}` from a Server Component. Do not export `revalidate`.**

`revalidate` is a **route-segment config**, not a component export. The footer lives in the root layout, so `export const revalidate = 86400` in `app/layout.tsx` would apply ISR to **every route on the site**. That collides with PART6's *"Static pages where possible"* and it is outright incompatible with `output: 'export'`, which we need for the self-hosted and Netlify targets PART6 requires (*"Support: Vercel / Netlify / Self-hosted Node / Docker / Nginx"*). Buying a correct year with site-wide ISR is not a trade a footer gets to make.

```ts
// src/content/company.ts
export const company = {
  /** [OWNER INPUT REQUIRED] No document states when IndieSoft was founded. */
  foundedYear: 0,
} as const;
```

```tsx
// src/components/layout/footer.tsx  — Server Component. No "use client" in this file or its children.
import { company } from '@/content/company';

const buildYear = new Date().getFullYear(); // module scope: evaluated once, at build.

export function Footer() {
  return (
    <footer>
      {/* … data-driven columns from src/content/navigation.ts … */}
      <p>© {company.foundedYear}–{buildYear} IndieSoft. All rights reserved.</p>
    </footer>
  );
}
```

This kills H-3b outright (no client render, so nothing can disagree) and reduces H-3a to a known, bounded staleness: **the year advances on the next deploy.** PART14 already runs *"Monthly: Content review"*, which catches the rollover inside 31 days; add "copyright year" to that checklist item explicitly so it is caught by a process rather than by a customer.

If the owner wants a *guaranteed*-correct year, that is an ISR decision with site-wide blast radius and it belongs in DESIGN.md as its own ADR — with `output: 'export'` support as the thing being traded away. Do not let it arrive as a footer detail.

---

## 20. Accessibility risks

Budget: Lighthouse mobile **A11y ≥95** (PART6, PART14) against **WCAG 2.1 AA** (PART1, PART3, DESIGN_QA, TAILWIND_THEME_BLUEPRINT). PART12 sets the disposition: *"Accessibility bugs are production bugs."*

| # | Risk | WCAG criterion | Mitigation |
|---|---|---|---|
| **A-1** | Mobile drawer: no focus trap, no Escape | 2.1.2 No Keyboard Trap; 2.4.3 Focus Order; 2.4.11 Focus Not Obscured (AA, 2.2) | `role="dialog"` + `aria-modal="true"` + `aria-labelledby`; focus moves into the drawer on open; Tab/Shift+Tab cycle within it; **focus returns to the trigger on close**; Escape closes; `inert` on the page wrapper while open; body scroll locked. Note PART7's *"No keyboard traps"* is 2.1.2, which prohibits a trap you **cannot escape** — an Escape-able modal is not one. **Every one of those behaviours is delivered by native `<dialog>` + `showModal()`, which is settled (§20.1); nothing here is hand-rolled.** |
| **A-2** | Skip link present but broken | 2.4.1 Bypass Blocks | Required by PART1, PART4, PART6, PART14, DESIGN_QA and IMPLEMENTATION_ORDER Phase 1. The classic failure is that it *works* and the sticky navbar then covers the target, or focus lands on a non-focusable `<main>`. Fix: first focusable node in `<body>`; visually hidden until `:focus-visible`; targets `<main id="main" tabIndex={-1}>` — the id is `main`, matching §10.1 and §11.1; `tabIndex={-1}` and `scroll-margin-top` equal to navbar height are the load-bearing half and are carried into §11.1's note. **Test by hand** — top-3 source of "implemented but broken". |
| **A-3** | Multiple H1s / skipped heading levels | 1.3.1 Info and Relationships; 2.4.6 Headings and Labels | PART4's `Heading` primitive takes a `level` prop, so nothing structural prevents two H1s or an H2→H4 skip. Highest risk: `/products/[slug]` (10–11 sections, OQ-1), `/services` (six groups + Industries), `/blog/[slug]` (Prose-rendered content headings). Rules: the **page** owns the H1, never a reusable component; ban `<h1>` inside anything in `components/`; the `eyebrow` prop renders `<p>`/`<span>` and **never** a heading; audit all 12 routes in Phase 10. |
| **A-4** | Touch targets below 44×44 | 2.5.8 Target Size (Minimum) — AA in WCAG 2.2 | PART3 and PART10 both mandate 44×44; DESIGN_QA gates on it. PART10 sets icon sizes at 16/20/24/32 — a 20px Lucide icon is a 20×20 target unless padded. Offenders: theme toggle, drawer close, footer social icons, breadcrumb separators, `size="sm"` buttons. Fix: `min-height:44px; min-width:44px` baked into the Button primitive's icon variant **including `sm`**; where the design needs a visually smaller control, keep the visual box small and extend the hit area with an `::after` overlay. Footer social links stacked at 320px need 44px rows — that is where it breaks. |
| **A-5** | Focus ring invisible in one theme, or on the accent fill, or on the dark band | 2.4.7 Focus Visible; 1.4.11 Non-text Contrast (3:1) | A ring built from `--accent` (`#2563EB` light / `#3B82F6` dark) is invisible **on a primary button in both themes** (blue on blue) and marginal on `--bg: #020617` in dark. Fix: a dedicated `--focus-ring` token per theme (DESIGN_TOKEN_REFERENCE already reserves a Focus border token); `outline: 2px solid var(--focus-ring); outline-offset: 2px` — the offset is what guarantees separation from the control's own fill; never `outline: none` without a replacement. Verify 3:1 against **every surface a control can sit on**: `--bg`, `--surface`, `--accent`, and PART3's mandated **full-width dark band**. The dark band needs `--focus-ring-inverse`; light-theme tokens on a dark band is the exact case that gets missed. **Depends on the Phase 0 inverse-token set** (`--bg-inverse`, `--ink-inverse`, `--ink-inverse-muted`, `--line-inverse`, `--focus-ring-inverse`) — no document defines them today and A-5 cannot be closed until they exist. |
| **A-6** | Accordion semantics | 4.1.2 Name, Role, Value; 2.1.1 Keyboard | Native `<details>`/`<summary>` (settled — **Server** Component). The native disclosure exposes expanded/collapsed state to AT and gives Enter/Space for free, satisfying PART4's intent (*"Keyboard accessible. Uses aria-expanded. Animated with CSS."*) without a `useState` accordion that would make the FAQ client on `/contact` **and** all three product pages. Put the `<h3>` **inside** `<summary>` — `<details><summary><h3>{question}</h3></summary>…</details>` — and give the content a stable `id`. The nesting direction is not cosmetic: `<summary>` must be the **first child of `<details>`**, so `<details><h3><summary>` breaks the disclosure entirely. The inverse is legal because `<summary>`'s content model is *"phrasing content, optionally intermixed with heading content"* — the heading outline is satisfied without touching the disclosure. Answers stay in the DOM whether open or closed — which is also what keeps the FAQPage JSON-LD honest. Do not add `role="button"` or a hand-rolled `aria-expanded`; you would be overriding correct native semantics with worse ones. |
| **A-7** | Form errors seen only by sighted users | 3.3.1 Error Identification; 3.3.2 Labels or Instructions; 1.3.1; 4.1.3 Status Messages | PART7: *"Associate labels correctly. Announce errors. Never rely on placeholder text as labels."* Per field: a real `<label htmlFor={id}>` (never placeholder-as-label); `aria-invalid={!!error}`; `aria-describedby` composed of the hint id **and** the error id when present; the error node has a stable id (from `useId()`, H-9) and sits inside `aria-live="polite"`. On submit failure, move focus to the first invalid field. A form-level `role="status"` region carries PART11's *"Your message has been sent."* and the `{ ok, message }` domain result. **Reserve the error slot's min-height** in Form Field or every error shifts the layout (§21.5). Submit button gets `aria-busy` while pending. Applies to `/contact` and `/careers/[slug]`. |
| **A-8** | Icon-only controls with no accessible name | 4.1.2 Name, Role, Value; 2.4.4 Link Purpose | PART7: *"Every icon-only control: aria-label."* Inventory: theme toggle (the label describes the **action** and changes with state), drawer open/close, footer social links, breadcrumb chevrons, any card CTA arrow. Fix: `aria-label` on the **control** (PART11: *"Buttons must describe actions. Links must describe destinations."*), `aria-hidden="true"` on the icon inside, or PART4's `VisuallyHidden` primitive. Enforce with `eslint-plugin-jsx-a11y` so this is a build failure and not a memory exercise. |
| **A-9** | Decorative SVGs announced as content | 1.1.1 Non-text Content | Lucide emits `<svg>` with no `aria-hidden`. Dozens of icons each announcing "graphic" is screen-reader noise and an automated Lighthouse deduction. Fix: a thin `Icon` wrapper applying `aria-hidden="true"` + `focusable="false"` by default with an explicit opt-out; it also enforces PART2's *"Lucide only. Consistent stroke width."* |
| **A-10** | The ecosystem SVG has no text alternative | 1.1.1 Non-text Content; 1.3.1 | The site's **signature element** (PART3: *"Create a coded ecosystem visualization. Nodes: IndieSoft ↓ Dairy360 ↓ Print360 ↓ Nexora"*) is inline SVG, so it has no `alt`, and it conveys real information. Rendered raw, the graphic is an unlabelled shape with no relationships exposed to AT. **Fix — per §12.9, which owns this component's markup:** `aria-hidden="true"` on the entire SVG, and beside it a **visible `<ol>` of the real product links** in ecosystem order plus an `sr-only` `<figcaption>` naming the relationship. This is strictly better than the visually-hidden list this row originally proposed: the semantics live in real HTML, the links are crawlable and the content is the actual content rather than a hidden duplicate. Note §12.9 **bans SVG `<text>` outright**, so there is no text-node announcement problem to solve — the list *is* the text layer. Acceptable alternative if a caption ever cannot be shown: `role="img"` + `aria-labelledby` pointing at `<title>`/`<desc>` inside the SVG. Writing that text is **not inventing**: it restates relationships PART3 and PART5 already document. |
| **A-11** | Product status badges distinguished by color alone | 1.4.1 Use of Color | PART7: *"Never rely on color alone. Use icons or text for status."* The four statuses (Available / In Development / Research / Coming Soon) map naturally onto success/warning/danger, and a green pill vs. an amber pill is indistinguishable to ~8% of male visitors. Fix: the Badge **always renders the status text** (largely satisfied by design — the four values are words) **plus a distinct Lucide icon per status**; never encode status in a card's border or background alone; verify text-on-fill at AA in both themes. Same rule for form error states — icon **and** text, never a red border alone — and for the `/careers` role cards. Note DESIGN_QA gates on *"✓ Status colors correct"* against **zero defined status values**; those are Phase 0 token work. |
| **A-12** | Anchor navigation on `/services` | 2.4.1 Bypass Blocks; 2.4.3 Focus Order; 2.4.11 Focus Not Obscured; 1.3.1 | Four separate failures: targets hidden under the sticky navbar; clicking an anchor moves the viewport but **not focus**, stranding keyboard users; the nav not identified as navigation. Fix: `<nav aria-label="Service categories">`; `scroll-margin-top` on every `<section id>` equal to navbar height plus sticky sub-nav height; `tabIndex={-1}` on section targets. There is **no scroll-spy and no active-section indicator** — neither PART5 (*"Anchor navigation."*) nor FIGMA (*"Sticky anchor navigation."*) asks for one, so the whole component is plain `<a href="#id">` with zero JS and this row loses its hardest sub-risk by construction. |
| **A-13** | Reduced motion not honored | 2.3.3 Animation from Interactions (AAA, but required by PART1/3/4/6/7/8/12/14, ANIMATION_SYSTEM, DESIGN_QA, IMPLEMENTATION_ORDER Phase 10) | Token-level override plus a global backstop (§22.1). Enforced in CSS only — never in JS (H-6). Test by toggling the **OS** setting (macOS Reduce Motion / Windows "Show animations"), not by trusting that the CSS is there. |
| **A-14** | Smooth scroll still smooth under reduced motion | 2.3.3; vestibular safety | The single most-forgotten item on this list, and a genuine vestibular trigger. `scroll-behavior: smooth` on `/services` anchors **must** become `scroll-behavior: auto` under `prefers-reduced-motion: reduce`. Both the `:root` rule and the `*` backstop set it (§22.1). |
| **A-15** | Sticky transparent navbar has undefined contrast | 1.4.3 Contrast (Minimum) | PART3: *"Sticky transparent → solid on scroll."* While transparent, nav link text sits over whatever hero content scrolls beneath it — contrast is literally undefined and will fail AA at some scroll positions. Fix: the hero's top ~80px must be a flat token background, never the ecosystem SVG's lines; on mobile, where the hero is tight, make the navbar solid from scroll 0. Verify at 320/375/768. |
| **A-16** | Automated auditing has a ceiling | — (process risk) | Lighthouse A11y ≥95 is achievable with **zero working keyboard support**: it cannot detect a broken focus trap, missing focus restoration, wrong focus order, or bad announcement quality. PART14 requires a *"Screen reader sanity check"*; PART7 requires *"Keyboard navigation complete"*. Phase 10 must include a **manual** pass: keyboard-only across all 12 routes, one NVDA/VoiceOver pass over `/`, `/contact`, `/products/dairy360`, and every focus trap. **≥95 is necessary, not sufficient** — say so in PROGRESS.md so nobody reports the score as the outcome. |

### 20.1 `<dialog>` vs. a hand-rolled focus trap — SETTLED: `<dialog>`

**Native `<dialog>` + `showModal()` is the mobile drawer. This is settled, not a recommendation. `use-focus-trap` is never authored, and the hook inventory is THREE — `use-mounted`, `use-scroll-progress`, `use-reveal` (§24). There is no fourth hook and no scenario below that produces one.**

`showModal()` gives us, from the platform: the focus trap, Escape-to-close (fires `cancel`, then `close`), background inertness via the top layer, focus restoration to the invoking element, and `::backdrop`. Every one of those is a thing PART7 tells us to prefer (*"Prefer native APIs"*) and PART9 tells us not to rebuild (*"Can this be built easily? … Does the browser already solve this?"*). A hand-rolled trap is ~60 lines of `Tab` interception, sentinel management and `activeElement` bookkeeping that has to be *right* — and A-16's point is precisely that nothing automated will tell us when it isn't.

What we still own, either way, and should not expect from the element:
- **Body scroll lock.** The top layer does not stop the page behind from scrolling. `overflow: hidden` on `<body>` while open.
- **Style reset.** `<dialog>` ships with UA `margin: auto`, `max-width`, `max-height` and a border; a full-height side drawer needs all of them cleared.
- **Exit animation.** Needs `transition-behavior: allow-discrete` on `display`/`overlay` plus `@starting-style` for the enter side. Both are Baseline-available across Chrome, Safari and Firefox as of 2026, and this is the only line item with a real compatibility question attached.
- **Always-rendered markup** (H-11): render the `<dialog>` in the tree at all times; `showModal()`/`close()` from event handlers only, never during render.

**Verification, not a decision gate:** a half-day pass in Phase 2 against three named criteria — (1) the exit transition runs in Safari and Firefox, (2) focus lands inside the drawer on open and returns to the trigger on close under NVDA + VoiceOver, (3) the backdrop does not swallow the Escape key. **None of these can restore `use-focus-trap`.** (2) and (3) are platform guarantees of `showModal()`; a failure there is a browser bug to be worked around in that browser, not a reason to hand-roll ~60 lines that A-16 says nothing automated will police. (1) is the only line item with a real compatibility question, and its failure mode is bounded: **drop the exit transition** and close instantly — which is exactly what #4's reduced-motion fallback already ships, so the drawer stays fully functional. Record the outcome as an ADR; do not leave it implicit in the diff.

---

## 21. Performance strategy

Targets, identical in PART6 ("Performance Budgets") and PART14 — no conflict: mobile **Performance ≥90, Accessibility ≥95, SEO ≥95, Best Practices ≥95, CLS <0.05, LCP <2.5s, INP <200ms**.

All Lighthouse numbers are measured against a **production build** (`next build && next start`), never `next dev`. Dev-mode numbers are meaningless and will mislead every gate in §21.7.

### 21.1 Why this is winnable, and where it can actually be lost

Frontend-only: no database, no auth, no external API calls, all content typed into `src/content` ⇒ **every route is statically generated at build time and served as HTML from a CDN**. That removes TTFB, server render time, waterfalls and data fetching from the equation entirely. The only three ways to lose are:

1. **Shipping unnecessary JavaScript** (§21.4 — and this is why Framer Motion is out).
2. **Fonts** (§21.3).
3. **CLS** (§21.5).

Note **CLS <0.05 is stricter than Google's own "good" threshold of 0.1**. It is the tightest budget in the documents and the one most likely to fail. Treat it as the primary constraint, not LCP.

### 21.2 The structural advantage: there are no raster hero images

PART2: *"No stock photography. No AI generated illustrations. Product previews should be handcrafted using CSS, SVG and reusable dashboard mockups."* PART3: *"Code-built product visuals."* PART10: *"Illustrations — Build using SVG, CSS, HTML."* PART9: *"Avoid: Stock photos, Random illustrations."*

Count the rasters the site actually has: the PWA/apple-touch icons (referenced from `manifest.ts` by URL) and the OG image (generated by `ImageResponse`). **Neither goes through `next/image`. The count of `next/image` subjects is zero.**

Two consequences:

- **The LCP element is text on essentially every route** (§21.3). Text LCP is font-bound, not network-bound — no image decode, no `fetchpriority` juggling, no responsive-srcset tuning, no aspect-ratio surprises. We start most of the way to LCP <2.5s and the job is mostly to not spoil it.
- **DESIGN_QA's "✓ next/image used" is an unsatisfiable release gate.** Mark it **N/A** in DESIGN.md with a one-line justification. Do **not** introduce a raster image to tick a checkbox — that inverts the entire performance argument to satisfy a checklist that was written against a site with photos. Revisit only if PNGs ever land inside a page.

### 21.3 Likely LCP element per route

| Route | Likely LCP element | Primary risk |
|---|---|---|
| `/` | Hero H1 (Space Grotesk) | **A client-side hero entrance animation delaying paint** (§22). Font swap. Ecosystem SVG competing for the main thread. |
| `/products` | First product card heading, or its CSS dashboard preview block | Card grid reflow if the preview block has no reserved aspect ratio. |
| `/products/[slug]` | Product hero H1 / status badge row | 10–11 sections (OQ-1) — everything below the fold must be cheap and must not reveal-mount. |
| `/services` | First service group heading | Sticky anchor nav layout; six groups of content below. |
| `/blog` | Featured post card title (FIGMA: "Featured post") | — |
| `/blog/[slug]` | Post title H1 | Prose typography; scroll progress JS (keep it a leaf, H-14). |
| `/about` | Page H1 | Timeline/values blocks. |
| `/careers`, `/careers/[slug]` | Page H1 | ApplyForm is the client island on `[slug]`. |
| `/contact` | Page H1 | ContactForm is the only genuinely heavy client island on the site. |
| `/legal/privacy`, `/legal/terms` | First Prose block | Trivial. |

**The single biggest LCP threat on this site is animating the `/` hero H1 with a client-side library.** An FM hero renders `opacity: 0` into the SSR HTML and paints only after the bundle downloads, parses and hydrates; on Lighthouse's mobile profile (4× CPU throttle, Slow 4G) that is the difference between ~1.0s and ~2.5–3.5s against a 2.5s budget. One decision, one failed budget. With CSS `@keyframes` the H1 is in the SSR HTML at full opacity-target and animates on the compositor before any JS exists (§22 #1).

### 21.4 Bundle budget per route — **[ENGINEERING DECISION]**

**No document contains a kB number.** PART6 says *"Audit bundle size after each phase"*; PART9 rejects changes that *"Increase bundle size without justification"*. Both are unquantified, so an unenforceable rule sits in two authoritative documents. The table below makes it enforceable. It is ours to choose — the owner has no basis to improve it and should not be asked. Record as an ADR in DESIGN.md; **re-baseline against the real Phase 0 measurement** and amend the ADR rather than quietly missing it.

**Every number below is derived from one anchor: `baseline + headroom`.** A stock Next 15 / React 19 App Router page is **~85–90 kB gz** — so an ≤85 kB *baseline* budget would sit at or under the framework floor and fail by construction before a line of our code shipped. The baseline is **≤ 95 kB**: framework floor plus ~5–10 kB for `next-themes`, ThemeToggle, MobileDrawer and the active-link read. Read every route row as **"baseline + ≤10 kB"**, which is the form the rest of the plan uses.

| Route | First Load JS budget (gz) | Client islands |
|---|---|---|
| **Shared baseline** (framework + `next-themes` + ThemeToggle + Navbar/drawer + active-link) | **≤ 95 kB** | ThemeToggle, MobileDrawer, active-link |
| `/`, `/products`, `/products/[slug]`, `/services`, `/about`, `/careers` | ≤ 97 kB | + `Reveal` (`ui/reveal.tsx` + `use-reveal`, ~1–2 kB) |
| `/blog`, `/legal/*` | ≤ 95 kB | none — baseline only |
| `/blog/[slug]` | ≤ 97 kB | + ScrollProgress |
| `/contact` | ≤ 115 kB | + ContactForm + validation |
| `/careers/[slug]` | ≤ 115 kB | + Reveal + ApplyForm |

Two rows carry **0 kB** islands and are worth naming because they look like they should cost something: the `/products/[slug]` FAQ accordion is native `<details>` (§22 #12), and `/services`' AnchorNav is plain `<a href="#id">` (A-12).

**Every route ships the baseline, and six of them ship `Reveal`** (`ui/reveal.tsx`, a children-slot client wrapper on the StickyHeader pattern — the revealed subtree stays server-rendered). Do not claim any route ships "zero route-specific client JavaScript" — `/blog` and `/legal/*` are the only route shapes that are baseline-only, and `Reveal` takes the client-component budget to **9**, not 8.

The framework is roughly **90% of the baseline budget**, and every library after that is fighting over the last ~5–10 kB. That is the quantitative form of every dependency argument in this plan:

- **Framer Motion ≈ 34 kB gz against ~10 kB of headroom** — ~340% of it, for three animations CSS does for free, and one of the three (the hero) is actively harmful (§21.3). This is not a stylistic preference; it is arithmetic.
- **`tailwind-merge` ≈ 7 kB gz** — 70% of the headroom to paper over a design-system API violation that a `size` prop fixes for 0 kB. Hence the hand-rolled `cn()`.
- **Zod ≈ 13 kB gz** — 130% of the headroom for five form fields. PART2's *"Shared validation"* is satisfied by a hand-written module; PART13 requires validation **mirrored** on the backend, not shared code.

Enforcement:
- Read `next build`'s per-route First Load JS table **at every phase gate** and record it in PROGRESS.md. This is the mechanism PART6's "audit after each phase" has been missing.
- `npm run analyze` via `@next/bundle-analyzer`, **devDependency only**.
- Lucide: per-icon imports (`import { Menu } from 'lucide-react'`) so it tree-shakes. Never `import * as icons`.
- `/dev/kitchen-sink` (PART4: *"This page is mandatory"*) is a real route in the production build. It is excluded from the sitemap and robots (PART6: *"Example exclusions: /dev/*"*) but it still ships — keep it a **Server** Component so it cannot drag client code into a shared chunk.
- PART6's *"Dynamic import only when beneficial"*: with islands this small there is probably **nothing** worth `next/dynamic`. A request waterfall costs more than a 2 kB component. Don't add the ceremony.

### 21.5 CLS <0.05 — the seven sources, and the answer to each

1. **Font swap** — the biggest single contributor if botched. Mitigated by `adjustFontFallback` (§21.6).
2. **Theme toggle popping in after mount** (H-2) — render at the final 44×44 box pre-mount; never `return null`.
3. **Theme flash / FOUC** — `next-themes`' inline script runs pre-paint, which is *why* H-1's `suppressHydrationWarning` is mandatory. A flash is not itself CLS, but it shifts if the theme changes element sizing, and it tanks perceived quality regardless.
4. **Scroll reveals that mount content** (H-7) — `opacity`/`transform` only, children **always rendered**. A reveal that mounts its children shifts everything beneath it. This is why `{visible && children}` is banned twice over — once for hydration, once here.
5. **Form error text appearing** (A-7) — reserve the error slot's `min-height` in the Form Field primitive.
6. **CSS dashboard previews / the ecosystem SVG with no reserved space** — every inline SVG gets an explicit `viewBox` **and** `aspect-ratio`; every preview block gets a fixed aspect ratio. PART10: *"Skeletons mirror final layout. No layout shift."* PART6 mandates *"Every image: width / height / alt"* — extend the same discipline to inline SVG, which PART6's rule does not literally cover and which is 100% of our visuals (§21.2).
7. **Accordion open** (§22 #12) — user-initiated, lands within 500ms of the interaction, therefore **excluded from CLS by definition**. Safe. This is the CLS justification for the documented deviation.

The sticky navbar does not cause CLS. Anchor scrolling does not cause CLS. Do not spend time on either.

### 21.6 Fonts — the highest-leverage single item

PART3, PART6 and TAILWIND_THEME_BLUEPRINT agree on exactly two families: **Space Grotesk** (display, weights 500/700) and **Inter** (body/UI, weights 400/500/600). PART3: *"No additional font families."* PART6: *"display: swap / Preload automatically."*

```ts
// src/app/layout.tsx
import { Space_Grotesk, Inter } from 'next/font/google';

const display = Space_Grotesk({
  subsets: ['latin'], weight: ['500', '700'], display: 'swap',
  variable: '--font-display', preload: true, adjustFontFallback: true,
});
const body = Inter({
  subsets: ['latin'], weight: ['400', '500', '600'], display: 'swap',
  variable: '--font-body', preload: true, adjustFontFallback: true,
});
```

- **`next/font` self-hosts at build time** → zero requests to `fonts.gstatic.com`, no preconnect chain, no third-party origin. Typically worth 200–400ms of LCP on Slow 4G, and it keeps the CSP clean (PART6: *"Prepare CSP-friendly architecture"*).
- **`display: 'swap'` is a CLS liability and `adjustFontFallback` is the answer.** Swap means fallback text paints first, then reflows into the webfont. Next generates a size-adjusted `@font-face` fallback (`ascent-override`, `size-adjust`) so the metrics match and the swap is near-invisible. **Do not disable it.** On a text-heavy hero this is the difference between CLS ≈0.00 and CLS ≈0.08 — i.e. between passing and failing the tightest budget on the site.
- **Declare only the listed weights.** Every extra weight is another file preloaded on every route. Five (2 + 3) is the ceiling PART3 set; if the type scale appears to need a sixth, that is a token conversation, not a font-config change.
- **`subsets`** is specified in **no** document. `['latin']` is the right default — `latin-ext` roughly doubles the payload for coverage this site's copy does not use. **[ENGINEERING DECISION]**; revisit only if the copy acquires non-Latin-1 characters.
- Next only preloads fonts used by the rendered route. Inter is on `<body>` everywhere so it preloads everywhere; attach Space Grotesk via CSS variable on `<html>` so it preloads **consistently** rather than flip-flopping per route.
- Theme switching gets **no transition, deliberately** — no document asks for one, and transitioning `background-color`/`color` on `:root` repaints every element on the page and reliably blows INP. `disableTransitionOnChange` on the provider (H-1) is the fix. This is the most common way this particular budget gets lost.

### 21.7 INP <200ms

Nearly free here: no data fetching, no global state (PART2: *"No Redux. No Zustand."*), and the interaction surface is a drawer, a toggle, an accordion and two forms. The only three ways to lose it:

- **Un-throttled scroll handlers** → rAF + `{ passive: true }` (H-14), or CSS `animation-timeline: scroll()` where supported.
- **Theme switch repainting the document with transitions on** → `disableTransitionOnChange` (§21.6).
- **A large re-render on drawer open** → keep drawer state **in** the drawer, not in the layout (PART7: *"Keep client components as leaf nodes"*). Hoisting `open` into `app/layout.tsx` would make the entire shell a client component and re-render the page on every toggle.

### 21.8 SEO ≥95 and Best Practices ≥95

Mostly structural, mostly free — provided the structure is right:

- **Static HTML with real content in it.** This is exactly why H-8 matters: a reveal that hides content from a non-JS crawler is an SEO bug wearing an animation costume.
- One H1 per route (A-3); metadata on every route via `buildMetadata()` from `lib/metadata.ts`; canonicals built from `SITE.url` through `lib/url.ts`'s `absoluteUrl` (PART6: *"Never hardcode domains"* — **blocked on the production domain, [OWNER INPUT REQUIRED]**); sitemap, robots, manifest.
- **JSON-LD correctness is an SEO gate, not a nicety.** `src/utils/serialize-json-ld.ts` escapes `<`, `>`, `&`, U+2028 and U+2029 to `\uXXXX` and renders through a Server `components/ui/json-ld.tsx` as `<script>` **children**. Verify with the Rich Results Test in Phase 9, and verify by eye that `"Cloud & DevOps"` appears with a literal `&` in view-source — that string is in the service list and in the `/services` meta description, and it is the exact string that breaks under the naive implementation.
- **Best Practices:** no console errors (PART12, PART14), passive listeners (H-14), correct aspect ratios on inline SVG (§21.5 #6), HTTPS (PART14), and CSP (PART14 "Security Hardening"). Note `next-themes`' inline script needs a **nonce or hash** if a strict CSP lands — PART6's *"Prepare CSP-friendly architecture"* is doing quiet work there, and it is the one thing on this list that can surprise us late.

### 21.9 What to audit after each phase

IMPLEMENTATION_ORDER's Global Quality Gate is `build` / `lint` / `tsc` plus responsive/dark/keyboard/hydration/console. **It has no performance step** — despite Phase 11 being titled "Performance", by which point regressions are expensive to unwind. PART6 and PART7 both say audit *after every phase*; this table is what that sentence means operationally. Record every result in PROGRESS.md.

| After | Audit |
|---|---|
| **Phase 0** | **Baseline First Load JS** (this number re-baselines §21.4's ADR). Fonts load with zero third-party requests. No FOUC. `suppressHydrationWarning` present on `<html>`. |
| **Phase 1** (Design System) | Kitchen sink at Lighthouse A11y ≥95. Focus ring contrast in **both** themes on **all** surfaces including the dark band (A-5). 44×44 on every control (A-4). Reduced-motion pass. |
| **Phase 2** (Shell) | Drawer focus trap + Escape + focus restoration verified **by hand** (A-1; §20.1's three-criteria `<dialog>` verification lands here). Skip link by hand (A-2). CLS from the theme toggle = 0 (H-2). Baseline JS still ≤95 kB (§21.4). |
| **Phase 3** (Homepage) | **First real LCP measurement.** Mobile Lighthouse on `/`. This is the go/no-go on the hero animation decision. Measure CLS with the font cache disabled. |
| **Phases 4–8** | Per-route First Load JS against §21.4. One H1 per route. CLS on the heaviest route (`/products/[slug]`). |
| **Phase 9** (SEO/PWA) | Rich Results Test on every schema. Sitemap / robots / canonicals. **View source with JS disabled — all content present** (H-8). |
| **Phase 10** (A11y) | Manual keyboard pass on all 12 routes. NVDA/VoiceOver on `/`, `/contact`, `/products/dairy360`. axe DevTools. OS-level reduced-motion toggle (A-13). |
| **Phase 11** (Perf) | Full mobile Lighthouse × 12 routes. Confirm all seven budgets. Bundle analyzer. |
| **Phase 12** | Browser matrix (PART14) + responsive matrix at 320/375/390/768/1024/1280/1536. |

---

## 22. Animation inventory

**No Framer Motion.** All twenty entries below are CSS, plus one ~15-line IntersectionObserver hook (`use-reveal`) and one rAF listener (`use-scroll-progress`). PART7's three sanctioned FM uses — hero entrance, scroll reveal, mobile drawer — are #1, #3 and #4, and each is better without it: the hero because FM's version is an LCP bug (§21.3), the reveal because IntersectionObserver *is* the native API PART7 says to prefer, and the drawer because FM's only real edge is exit animation and we keep the drawer permanently mounted anyway for the focus trap (H-11).

### 22.1 Token basis

The duration set is **150 / 200 / 300 / 400**, per PART7 "Timing", PART10 "Motion Tokens", ANIMATION_SYSTEM and TAILWIND_THEME_BLUEPRINT — four documents, including the three that are specifically about motion. PART3's "150–300ms" is stale general prose, not a token definition; **400ms is permitted** and this is settled, not a conflict. Easings (PART7 and ANIMATION_SYSTEM, identical): `ease-out` for entrances, `ease-in-out` for UI, `linear` for progress.

Implement as CSS custom properties so DESIGN_QA's *"✓ Uses approved durations"* is **greppable** — a checklist item nobody can verify is a checklist item nobody verifies:

```css
:root{
  --dur-fast:150ms; --dur-normal:200ms; --dur-medium:300ms; --dur-slow:400ms;
  --ease-out:cubic-bezier(0,0,0.2,1);
  --ease-in-out:cubic-bezier(0.4,0,0.2,1);
  --ease-linear:linear;
}
@media (prefers-reduced-motion: reduce){
  :root{ --dur-fast:1ms; --dur-normal:1ms; --dur-medium:1ms; --dur-slow:1ms; }
  html{ scroll-behavior:auto; }
}
```

Overriding the **tokens** at the media-query level is the highest-leverage reduced-motion move on the site: every consumer inherits the fallback for free, so PART7's *"Replace with instant appearance"* and ANIMATION_SYSTEM's *"Keep state changes instant"* are satisfied globally rather than component-by-component — i.e. they cannot be forgotten in a future component. Add this backstop for anything that does not read the tokens:

```css
@media (prefers-reduced-motion: reduce){
  *,*::before,*::after{
    animation-duration:.01ms!important; animation-iteration-count:1!important;
    transition-duration:.01ms!important; scroll-behavior:auto!important;
  }
}
```

`.01ms` rather than `none` so `transitionend`/`animationend` listeners still fire and no state machine hangs.

**Scope note on "transform/opacity only":** DESIGN_QA's *"✓ Transform/opacity only"* and PART7's "Avoid animating" list govern **entrance, reveal and layout** motion, where the concern is compositor cost and layout shift. They do not ban the discrete state feedback that ANIMATION_SYSTEM separately **mandates** — *"Buttons: Color transition"*, *"Links: Underline or color transition"*, *"Input: Focus transition"*, *"Cards: Slight elevation, Border emphasis"*. Reading the rule to forbid a button hover color change would make ANIMATION_SYSTEM's own Button section unimplementable. The audit examined this and refuted it as a conflict; the harmonising reading is recorded here so nobody re-opens it during review.

### 22.2 The inventory

| # | Animation | Route(s) | Trigger | Property | Duration | Easing | Impl | Reduced-motion fallback |
|---|---|---|---|---|---|---|---|---|
| 1 | **Hero entrance** (eyebrow → H1 → copy → CTA row, staggered) | `/` | First paint | `opacity` 0→1, `transform: translateY(8px)`→0 | 300 each, 100ms stagger (400 total) | ease-out | **CSS `@keyframes` + `animation-delay`** (§22.3) | `animation: none`. Content painted at final state. |
| 2 | Ecosystem SVG connection reveal | `/` hero | First paint, after #1 | per-line `opacity` + `transform: scaleX(0)→1` with `transform-origin` | 400 | ease-out | CSS | Lines rendered solid, no draw. |
| 3 | **Scroll reveal** (section-level) | all marketing sections | IntersectionObserver `isIntersecting` | `opacity` 0→1, `transform: translateY(12px)`→0 | 300 | ease-out | CSS class + `use-reveal` (~15 lines) | Hidden state never applies — it lives inside `(prefers-reduced-motion: no-preference)` (H-8). |
| 4 | **Mobile drawer panel** | all (Navbar) | open/close | `transform: translateX(100%)`→0 | 300 | ease-out | CSS transition on `data-state` | Instant show/hide. Drawer stays fully functional. |
| 5 | Drawer backdrop | all | drawer open | `opacity` 0→1 | 200 | ease-out | CSS on `<dialog>`'s native `::backdrop` (§20.1) | Instant. |
| 6 | Navbar transparent → solid | all | scroll past ~64px | `background-color`, `border-color`, `box-shadow` | 200 | ease-in-out | CSS class toggled by an IntersectionObserver **sentinel** (H-12) | State change **kept**, applied instantly. It is a state, not decoration. |
| 7 | Button hover | all | `:hover` | `background-color`, `color`, optional `transform: scale(1.02)` | 150 | ease-in-out | CSS | Instant color change; **drop the scale entirely** (ANIMATION_SYSTEM caps it at 1.02 and calls it optional). |
| 8 | Button active | all | `:active` | `transform: scale(0.98)` | 150 | ease-in-out | CSS | Instant / omit. |
| 9 | **Focus ring** | all | `:focus-visible` | — | **0 — never transition** | — | CSS | Unchanged. A transitioned focus ring is an a11y regression: the ring must exist the instant focus lands (A-5). |
| 10 | Card hover | `/`, `/products`, `/blog`, `/careers` | `:hover` | `transform: translateY(-2px)`, `border-color`, shadow via an opacity-animated `::after` layer | 200 | ease-in-out | CSS | Instant border emphasis only; no lift. |
| 11 | Link hover | all | `:hover` | `color` / `text-decoration-color` | 150 | ease-in-out | CSS | Instant. |
| 12 | **FAQ accordion** | `/contact`, `/products/[slug]` | click / Enter / Space (native `<summary>`) | `grid-template-rows: 0fr→1fr` + child `opacity` | 200 | ease-in-out | CSS on native `<details>` — **Server Component, 0 kB** (§22.4) | `transition: none` → instant open/close. |
| 13 | Input focus / error / success | `/contact`, `/careers/[slug]` | `:focus-visible`, validation state | `border-color`, `box-shadow` ring (input-sized) | 150 | ease-in-out | CSS | Instant. **Never shake an input** — ANIMATION_SYSTEM names this explicitly. |
| 14 | Skeleton shimmer | kitchen sink + mock form pending states only | mount while pending | `transform: translateX(-100%)→(100%)` on a gradient overlay | 400, `infinite` | linear | CSS | **Shimmer removed entirely** — PART7 names this by name. Static skeleton block. |
| 15 | Loading button | `/contact`, `/careers/[slug]` | submit pending | label swap to PART11's *"Saving your message…"* + `aria-busy="true"` | — | — | none | Unchanged — no motion to disable. |
| 16 | Scroll progress bar | `/blog/[slug]` only | scroll | `transform: scaleX(0→1)` | none (tracks scroll 1:1) | linear | CSS `animation-timeline: scroll()`, rAF-throttled passive listener fallback (`use-scroll-progress`, H-14) | **Not disabled.** It is an indicator, not an animation; it still renders and still tracks position. |
| 17 | Page enter | all | route mount | `opacity` 0→1, `transform: translateY(4px)`→0 | 200 | ease-out | CSS keyframe on the page root element | None. |
| 18 | Anchor smooth scroll | `/services` | anchor click | scroll position | native | — | CSS `scroll-behavior: smooth`. **Zero JS** — AnchorNav is plain `<a href="#id">` + `scroll-margin-top`. | **`scroll-behavior: auto` — mandatory.** A documented vestibular trigger (A-14). |
| 19 | Theme switch | all | toggle click | — | **0 — deliberately none** | — | `disableTransitionOnChange` on the provider | n/a. See §21.6 — a `:root` color transition repaints the document and blows INP. |
| 20 | Dashboard preview indicators | `/`, `/products/[slug]` | — | — | — | — | **none in v1** | n/a. ANIMATION_SYSTEM *permits* (*"may animate small indicators… Avoid autoplay loops"*); PART9 says *"Avoid: Decorative animations"* and PART7 says *"Never animate purely for decoration."* A permission and a prohibition are both satisfied by declining. Not a conflict — just decline. |

### 22.3 Hero entrance — the whole implementation

This is the keystone of the no-Framer-Motion argument, so here it is in full. It is ten lines, it ships zero JavaScript, and it is **strictly better** than the library version rather than a compromise: the H1 is present in the SSR HTML at its final geometry, the browser paints it as soon as the font resolves, and the animation runs on the compositor before any JS has been parsed. LCP is unaffected because LCP is measured on paint, not on animation-complete.

```css
.hero-item{ animation: hero-enter var(--dur-medium) var(--ease-out) both; }
.hero-item:nth-child(2){ animation-delay:100ms }
.hero-item:nth-child(3){ animation-delay:200ms }
.hero-item:nth-child(4){ animation-delay:300ms }
@keyframes hero-enter{ from{opacity:0; transform:translateY(8px)} to{opacity:1; transform:none} }
@media (prefers-reduced-motion: reduce){ .hero-item{ animation:none } }
```

`both` fill mode is what holds the pre-delay hidden state without a separate initial rule. The reduced-motion branch removes the animation entirely, so `both` stops applying and the element renders at its natural state — no `opacity:0` can survive. Contrast this with the FM version, which emits `style="opacity:0"` into the HTML and *needs* JavaScript to ever become visible: on a hydration failure, with JS disabled, or for a non-JS crawler, the FM hero is a **blank page** — the same class of bug as H-8, on the most important element on the site.

**Two other entries need explicit sign-off in review:**

- **#2 must not use `stroke-dashoffset`.** The obvious "draw the line" technique animates `stroke-dashoffset`, which is neither `transform` nor `opacity`, fails DESIGN_QA's *"✓ Transform/opacity only"*, and animates off the compositor. Use `transform: scaleX()` per `<line>`/`<path>` with an explicit `transform-origin`, or a plain opacity fade. Same visual, inside the rule.
- **#16's placement is an inference, not a citation.** PART4 lists "Scroll Progress" under Utility Components and PART8 lists `useScrollProgress` under Hooks, but **no document says which route it appears on**. `/blog/[slug]` only is the recommendation: in the root layout it forces a scroll listener onto all 12 routes for a component that only means anything on long-form content. Flag for owner confirmation — this is a cheap "yes".

### 22.4 Documented deviation: the accordion animates layout

PART7 lists `height` under *"Avoid animating"*. The `grid-template-rows: 0fr→1fr` technique is, strictly, still a layout animation. **We are doing it anyway, deliberately, and recording it here rather than silently violating the rule.**

The justification is two-part and both parts are load-bearing:

1. **PART7's own stated rationale for that list is "Prevent layout shifts"** — the rule exists to serve the CLS budget, not for its own sake. **A layout shift within 500ms of a user interaction is excluded from CLS by definition** (that is the Core Web Vitals `hadRecentInput` window). An accordion opens on click. Therefore this animation contributes **exactly zero** to CLS <0.05, and the rule's purpose is fully served while its letter is not. Following the letter here would cost us something and buy us nothing.
2. **PART4 mandates the accordion be "Animated with CSS."** The only alternative that satisfies both the letter of PART7 and PART4's mandate is an opacity-only accordion — an instant height jump with text fading in afterwards — which looks broken and reads as a bug.

The deviation is bounded: it applies to entry #12 and to nothing else. No other animation in the inventory touches a layout property. Record it in DESIGN.md as an ADR so that a future reviewer reading PART7 finds the reasoning instead of a violation, and so the exception cannot quietly expand.

---

---

## 23. Utility inventory

### 23.1 The governing boundary: `utils/` vs `lib/` (ADR-010)

PART2 lists `hooks/`, `lib/`, `styles/`, `types/`, `utils/` and `constants/` as sibling folders but pins exactly one file: *"Site config only in lib/site.ts"*. It never says what else `lib/` may hold. That sentence sits inside a list of anti-duplication rules (*"No duplicated logic"*, *"Utilities in utils/"*, *"Constants in constants/"*), so it is a **single-source rule — site config lives in `lib/site.ts` and nowhere else** — not a cap on the folder's size. The literal alternative (a `lib/` containing one file, listed as a peer of `utils/`) makes PART2's own folder list incoherent.

The boundary is therefore a **purity test**, and it is mechanically checkable:

| Folder | Rule | The test |
|---|---|---|
| `src/utils` | Pure, dependency-free, domain-agnostic. Knows nothing about IndieSoft. Could be copied into any project unchanged. | Does the module import from `src/content`, `src/lib/site`, or `next`? **If yes it is not a util.** |
| `src/lib` | Project- and framework-aware: site config, metadata, JSON-LD builders, validation, repositories. | Does it encode IndieSoft's domain or a Next.js contract? → `lib/`. |

Enforce with an ESLint `no-restricted-imports` rule scoped to `src/utils/**` forbidding `next`, `next/*`, `@/content/*`, `@/lib/*`. This makes the boundary a build failure rather than a code-review opinion, which is what PART8's *"Architecture decisions should be recorded"* is worth in practice.

The test decides every case below without argument. `formatDate` takes an ISO string and returns a string — pure, so `utils/`. `absoluteUrl` imports `SITE` — so `lib/`. `serialize-json-ld` takes an object and returns a string — pure, so `utils/`, even though its only consumer is a JSON-LD `<script>`; purity is about what a module *imports*, not who calls it.

### 23.2 `src/utils` — pure, domain-agnostic

#### `src/utils/cn.ts` — hand-rolled (ADR-003)

```ts
type ClassValue = string | number | null | undefined | false;

/** Join conditional class names. No Tailwind conflict resolution — see ADR-003. */
export function cn(...inputs: ClassValue[]): string {
  let out = '';
  for (const input of inputs) {
    if (!input && input !== 0) continue;
    out = out ? `${out} ${String(input)}` : String(input);
  }
  return out;
}
```

**No `clsx`, no `tailwind-merge`** (ADR-003). PART4's Component API Rules mandate *"Accept className"* on every component, so a joiner is genuinely required — but PART9's dependency gate asks *"Can this be built easily?"* and for `clsx` the honest answer is yes, in ten lines. `tailwind-merge` is a harder call: it cannot be hand-rolled honestly (it needs a maintained conflict-group table), but it costs ~7 kB gz **in the client bundle** against roughly 10 kB of headroom in the performance budget, on a site where PART6 says *"No heavy libraries"*, PART7 *"Ship less JavaScript"* and PART9 rejects changes that *"Add unnecessary dependencies"*.

The argument *for* `tailwind-merge` is a correctness one and it deserves to be recorded rather than waved away: a caller passing `className="px-8"` to a Button whose variant already sets `px-4` gets source-order roulette, not the override they intended. The design-system answer is that **the call should not exist** — PART4's Component API Rules and PART10's *"Never introduce one-off styles"* mean the fix is a `size` prop, not a merge library papering over an API violation.

**Escape hatch, pre-authorised:** if real conflict pain surfaces in Phase 1's kitchen sink (PART4: *"Render every primitive"*), add `tailwind-merge` **alone** — never `clsx` — with an ADR. See the Dissent at the end of this file on why the kitchen sink is a weak detector.

Note the signature difference this ruling forces: `cn()` accepts a flat variadic list of scalars, **not** `clsx`'s arrays and objects. `cn('a', cond && 'b')` works; `cn(['a', 'b'])` and `cn({ a: true })` do not. That is a deliberate narrowing — it keeps the implementation at ten lines — and it must be stated in the component authoring guide, because engineers with `clsx` muscle memory will reach for the object form.

#### `src/utils/format-date.ts` — hydration-safe by construction

```ts
const DATE_LOCALE = 'en-US';  // fixed — see below
const DATE_TIMEZONE = 'UTC';  // fixed — see below

/** Format an ISO-8601 date (YYYY-MM-DD) for display. Deterministic across server and client. */
export function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat(DATE_LOCALE, {
    year: 'numeric', month: 'long', day: 'numeric', timeZone: DATE_TIMEZONE,
  }).format(new Date(`${isoDate}T00:00:00Z`));
}
```

Required by PART4's Blog Components (*"Author metadata"*), PART5's blog (*"Latest"*), and the careers `JobPosting` schema's `datePosted`.

**Both arguments must be hard-pinned, and the reason is a hydration bug, not style.** `Intl.DateTimeFormat` with an omitted locale resolves to the *runtime's* locale; with an omitted `timeZone` it resolves to the *runtime's* zone. The server renders in the deploy region's zone, the visitor's browser in theirs, the two strings disagree, and React logs a hydration mismatch — against MASTER_PROMPT's *"Zero hydration warnings"*, PART7's *"Server-rendered HTML must match client HTML"* and PART8's *"Keep components deterministic"*.

The `T00:00:00Z` suffix is the same trap by a second route: `new Date('2026-07-15')` parses as UTC midnight but formats in the local zone, so it renders as **the previous day** for every visitor west of Greenwich. Pinning `timeZone: 'UTC'` and constructing at UTC midnight closes both.

`en-US` and `UTC` are [ENGINEERING DECISION] — no document states a locale or a display timezone. No document states a locale — `en-US` is our default, not a citation. `lang="en"` is safe because English is
observable from the documents themselves, but a **region** is not: §16 therefore omits `og:locale` rather than
invent one. `UTC` is chosen over a company-local zone because it is the only zone that is correct regardless of where the site is deployed or read. Revisit only if the site becomes multi-locale, at which point this function needs a locale parameter and the pinning moves up to the route.

Always pair with semantic markup, per PART6's *"Semantic HTML"*:

```tsx
<time dateTime={post.date}>{formatDate(post.date)}</time>
```

#### `src/utils/reading-time.ts`

```ts
import { WORDS_PER_MINUTE } from '@/constants/content';

/** Estimated reading time in whole minutes (minimum 1). */
export function readingTime(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}
```

Required by PART4's Blog Components (*"Reading time"*). It stays in `utils/` because `@/constants/*` is not on the forbidden-import list — constants are pure data with no domain coupling, and the purity test bans `content`/`site`/`next`, not `constants`.

Honesty-rule safe: the number is **computed from the actual post body**, never asserted. Deterministic, so no hydration risk.

`WORDS_PER_MINUTE = 200` is [ENGINEERING DECISION] — no document supplies a value. 200 wpm is the conventional midpoint for adult silent reading of technical prose; the figure is displayed as an estimate and rounds to whole minutes, so precision beyond this is false confidence.

#### `src/utils/serialize-json-ld.ts` — the escaping choke point

```ts
// U+2028 / U+2029 are written as escape sequences, never as literals. Two reasons, both load-bearing:
//   1. A literal U+2028 inside a regex literal is a SyntaxError — it is a LineTerminator in the JS grammar,
//      so it closes the literal. `/[<>&\u2028\u2029]/` written with real separators does not compile.
//   2. They are invisible in an editor and get silently normalised to spaces by formatters and tooling.
const SEP_LINE = '\u2028';
const SEP_PARA = '\u2029';
const HTML_UNSAFE = new RegExp(`[<>&${SEP_LINE}${SEP_PARA}]`, 'g');

const ESCAPES: Readonly<Record<string, string>> = {
  '<': '\\u003c',
  '>': '\\u003e',
  '&': '\\u0026',
  [SEP_LINE]: '\\u2028',
  [SEP_PARA]: '\\u2029',
};

/** Serialize a JSON-LD object for safe embedding as <script> children. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(HTML_UNSAFE, (c) => ESCAPES[c]);
}
```

This is the sharpest technical item in this section and it fixes a **live bug, not a hypothetical**. React escapes text children (`&` → `&amp;`), and `<script>` is an HTML **raw-text** element, so the parser does *not* decode those entities back. Rendering `"Cloud & DevOps"` naively means every crawler reads `Cloud &amp; DevOps`. That exact string is in our service list **and** in the `/services` meta description.

Escaping all five characters to `\uXXXX` does three things at once: it neutralises a `</script>` breakout, it leaves nothing for React to escape (so the raw-text and React rendering paths become byte-identical), and it satisfies PART6's *"Escape user content"* / *"No dangerouslySetInnerHTML unless audited"* **by avoiding the API entirely**. U+2028/U+2029 are included because they are valid in JSON strings but are line terminators in JavaScript source — a legacy hazard, cheap to close.

Pure (imports nothing), therefore `utils/`. Consumed by the Server Component `src/components/ui/json-ld.tsx`, which renders the string as `<script>` **children**:

```tsx
import type { JsonLdSchema } from '@/types/json-ld';

export function JsonLd({ schema }: { readonly schema: JsonLdSchema }) {
  return <script type="application/ld+json">{serializeJsonLd(schema)}</script>;
}
```

**Verification step, mandatory in Phase 1:** render a JSON-LD block containing a literal `&` and a literal `<` in the kitchen sink, view source, and confirm the raw bytes are `&` / `<`. Then run the Rich Results Test. A unit test on `serializeJsonLd` alone does not prove the React rendering path is clean.

### 23.3 `src/lib` — project- and framework-aware

#### `src/lib/url.ts`

```ts
import { SITE } from '@/lib/site';

/** Resolve an app-relative path to an absolute URL rooted at SITE.url. */
export function absoluteUrl(path: string): string {
  return new URL(path, SITE.url).toString();
}
```

PART6: *"Canonical URLs / Generated from SITE.url only. / Never hardcode domains."* This is the single choke point for canonicals, sitemap entries, OG image URLs and JSON-LD `url`/`@id`. It lives in `lib/`, not `utils/`, because it imports `SITE` — a textbook failure of the purity test — and it lives in `url.ts` rather than `site.ts` to keep `site.ts` config-only per PART2.

#### `src/lib/metadata.ts`

```ts
import type { Metadata } from 'next';

export interface BuildMetadataInput {
  title?: string;          // omit on the homepage to fall through to the root default
  description: string;
  path: string;            // app-relative, e.g. '/products/dairy360'
  type?: 'website' | 'article';
  ogImage?: string;
  noIndex?: boolean;
  publishedTime?: string;  // ISO — articles only
}

export function buildMetadata(input: BuildMetadataInput): Metadata;
```

PART6 names this helper explicitly — *"Create a shared helper: buildMetadata()"* — with responsibilities *"Title template / Description / Canonical URL / Open Graph / Twitter Card / Keywords (minimal) / Robots directives"*. It is `lib/` on two counts: it imports `next`'s `Metadata` type and it imports `SITE` through `absoluteUrl`.

Two implementation rules follow directly from PART6's *"Do not duplicate metadata manually"*:

1. **Do not re-apply the title template inside `buildMetadata`.** Declare it once in the root layout as `title: { template: '%s · IndieSoft', default: 'IndieSoft · Crafting Digital Excellence' }` (both strings verbatim from PART6) and have `buildMetadata` return a plain `title` string for Next to compose. Formatting the template by hand duplicates it and breaks the homepage fallback.
2. `alternates.canonical` is **always** `absoluteUrl(input.path)`. Never accept a caller-supplied absolute URL — that is the hole through which a hardcoded domain re-enters.

Note the type name: the *domain* metadata type in `src/types` is **`PageMetadata`**, not `Metadata`, because PART2's name collides with `import type { Metadata } from 'next'` — an import every route needs. `buildMetadata`'s **return** type is Next's `Metadata`; `PageMetadata` is the shape content files carry.

`buildMetadata` is a **Phase 0 deliverable**, applied per-route as pages ship. Phase 9 is site-wide artifacts and audit, not where SEO starts.

#### `src/lib/json-ld.ts` — six typed builders

PART6 requires exactly six schemas, named verbatim: `Organization`, `SoftwareApplication`, `BlogPosting`, `JobPosting`, `FAQPage`, `BreadcrumbList`.

```ts
export function organizationJsonLd(): OrganizationSchema;
export function softwareApplicationJsonLd(product: Product): SoftwareApplicationSchema;
export function blogPostingJsonLd(post: BlogPost): BlogPostingSchema;
export function jobPostingJsonLd(career: Career): JobPostingSchema;
export function faqPageJsonLd(items: readonly FAQ[]): FAQPageSchema;
export function breadcrumbListJsonLd(trail: readonly Crumb[]): BreadcrumbListSchema;
```

Every builder resolves URLs through `absoluteUrl()` — never a template literal. `lib/`, because each builder consumes domain types from `src/content`'s type layer.

**Reject `schema-dts`.** PART9 Q1 and Q4: we need six schemas, and `schema-dts` is an enormous conditional-type surface that measurably slows `tsc` for a ten-year bet on a marketing site. Hand-roll six interfaces in `src/types/json-ld.ts`, which is also what PART8's *"Export interfaces from src/types"* requires.

`organizationJsonLd()` is currently blocked on facts: `sameAs` (social profiles), `logo`, `address` and `contactPoint` appear in **no document**. Emit only the fields we can honestly assert (`name`, `url`, `description`) and add the rest when the owner supplies them — a `sameAs` pointing at a guessed handle is a public factual claim about the company. **[OWNER INPUT REQUIRED]**

#### `src/lib/validation.ts` — shared, hand-rolled

PART2's Forms section requires *"Shared validation"*; PART13 requires *"Mirror validation on frontend."*

```ts
export interface FieldError { field: string; message: string }

export type ValidationResult<T> =
  | { ok: true; value: T }
  | { ok: false; errors: FieldError[] };

export function validateContact(input: unknown): ValidationResult<ContactInput>;
export function validateApplication(input: unknown): ValidationResult<ApplicationInput>;
```

"Shared" means **one module, two validators, one `FieldError` shape** — shared between the contact form and the apply form, not shared across the wire. `FieldError` is deliberately identical to PART13's error element, quoted verbatim: `{ "field": "email", "message": "Please enter a valid email." }`. Adopting that exact shape client-side *is* what *"Mirror validation on frontend"* asks for, and it means a future Express 422 needs no translation for field errors.

`validateApplication` mirrors **PART13's** payload (`name / email / phone / portfolio / resume / coverLetter`), with the job identified by `:slug` in the path — no `jobId` in the body. Consequence to carry into the component plan: **the apply form renders a phone field.** No other document enumerates these fields, so PART13 is unopposed here.

**Reject Zod.** PART9 Q1: two forms, ~11 fields, rules limited to required / email / length — roughly 60 lines of pure functions (PART2: *"Prefer pure functions"*). Q5 is decisive: forms are the *one* place PART2 mandates client components, so Zod's ~13 kB gz lands squarely in the client bundle. Revisit only if a real backend later shares one schema across the wire.

Validation **copy** comes from `src/content`, never string literals in this module (MASTER_PROMPT: *"No hardcoded content outside src/content"*). PART11 supplies exact strings and explicitly rejects the terse forms: *"Please enter a valid email address."* — not *"Invalid email."*

Field length bounds live in `src/constants/validation.ts`. No document states a single bound; the set below is [ENGINEERING DECISION], chosen to reject obvious abuse without truncating a legitimate submission:

| Field | Min | Max | Rationale |
|---|---|---|---|
| `name` | 2 | 100 | Below 2 is not a name; 100 clears any real name. |
| `email` | — | 254 | RFC 5321 maximum path length. |
| `phone` | 7 | 20 | Shortest national numbers to E.164 + separators. |
| `message` | 20 | 2000 | 20 filters "hi"; 2000 is ~400 words, ample for an enquiry. |
| `coverLetter` | — | 5000 | ~1000 words. |
| `portfolio` / `resume` | — | 2048 | Conventional practical URL ceiling. |

#### `src/lib/repositories/` — where three "utilities" actually live

Method names are settled: `getAll()` / `getBySlug()`; `BlogRepository` additionally `getRelated(slug, limit)`.

```ts
// src/types/repositories.ts — interfaces only; UI imports from here (PART13)
export interface FieldError { field: string; message: string }
// src/types/forms.ts — one result type for BOTH forms (PART2: "Shared validation", "No duplicated logic")
export interface SubmissionResult {
  readonly ok: boolean;
  readonly message: string;
  readonly errors?: readonly FieldError[];
}

export interface ProductRepository {
  getAll(): Promise<Product[]>;
  getBySlug(slug: string): Promise<Product | null>;
}
export interface CareerRepository {
  getAll(): Promise<Career[]>;
  getBySlug(slug: string): Promise<Career | null>;
}
export interface BlogRepository {
  getAll(): Promise<BlogPost[]>;                       // absorbs sortByDate
  getBySlug(slug: string): Promise<BlogPost | null>;
  getRelated(slug: string, limit?: number): Promise<BlogPost[]>;
}
export interface ContactRepository {
  submit(input: ContactInput): Promise<SubmissionResult>;
}
```

`SubmissionResult` is `{ ok, message, errors? }`. PART6's *"{ ok: boolean, message: string }"* types the **domain** value the UI consumes; PART13's `{success, message, data, errors}` is the **wire** format, and PART13's own architecture mandates the `API Client` layer that maps between them. **Not a conflict** — the two describe different layers, and the boundary that renames `success` → `ok` is the abstraction's stated purpose.

Repository interfaces are a **Phase 0 deliverable**. Retrofitting them after Phases 3–8 means rewriting every data-access site in the app.

`MockContactRepository` returns PART11's approved copy — *"Your message has been sent."* / *"We couldn't submit your message right now. Please try again in a moment."* — **imported from `src/content`**, not string-literalled in the repository (PART12: *"Never hardcode copy"*).

### 23.4 Utilities the brief named that we are NOT building

Each of these was proposed; each is answered against DEVELOPER_ONBOARDING's *"Avoid speculative abstractions"* and PART12's *"Search the project first."*

| Proposed | Verdict | Reasoning |
|---|---|---|
| `slugify()` | **Omit** | Slugs are **authored, not derived**. PART8: *"Use meaningful slugs"*, and content lives in typed `src/content` files where the slug is a field. The `/services` anchor ids are authored on the `ServiceGroup` type. The only genuine future consumer is heading-id generation for PART4's *"Table of Contents (future-ready)"* — and FIGMA_BLUEPRINT calls that a *"TOC placeholder"*. Building it now is speculative abstraction plus PART9's *"Prefer deletion over dead code."* Add it in the same commit as the first real TOC. |
| `sortByDate()` | **Omit as a standalone util** | One meaningful consumer (blog), and sorting is `BlogRepository.getAll()`'s job — that is what the repository is *for* (PART13: *"UI imports interfaces only"*). A free-floating sorter invites callers to re-sort and duplicate the ordering rule, against PART2's *"No duplicated logic."* The behaviour survives; only its address changes. |
| `getRelatedPosts()` | **Keep the behaviour, move it** | Required (PART4: *"Related Posts"*; Phase 8: *"Implement related posts"*). It is domain logic over the post set, so it fails the `utils/` purity test outright → `BlogRepository.getRelated(slug, limit)`. Algorithm: same category → exclude self → date desc → take `RELATED_POSTS_COUNT`. |
| `groupBy()` | **Omit** | Both candidate consumers are authored pre-grouped: PART5's FAQ categories live in `src/content/faq.ts` as `FAQCategory[]`, and blog categories likewise. A generic `groupBy<T, K>` is a lodash-ism with zero real callers. |

`RELATED_POSTS_COUNT = 3` is [ENGINEERING DECISION] — PART4 requires *"Related Posts"* and states no count. Three fills one row of the blog card grid at every breakpoint, so it is a layout-derived number rather than an arbitrary one.

### 23.5 `src/lib/site.ts` — exact shape

PART2: *"Site config only in lib/site.ts."* PART6: *"Generated from SITE.url only. / Never hardcode domains."* PART8: *"Keep environment variables centralized."* PART13 names the variable: `NEXT_PUBLIC_SITE_URL`.

**The hard rule this file establishes: `src/lib/site.ts` is the only module in the codebase permitted to read `process.env`.** That is the concrete, enforceable meaning of *"Keep environment variables centralized"* — enforce it with an ESLint `no-restricted-properties` rule scoped to everything else.

```ts
// src/lib/site.ts
import type { SiteConfig } from '@/types/site';

function resolveSiteUrl(): string {
  // Full static member expression — required for Next.js build-time inlining of NEXT_PUBLIC_*.
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (!raw) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error(
        'NEXT_PUBLIC_SITE_URL is required in production. ' +
        'Canonical URLs, the sitemap, Open Graph tags and JSON-LD are all derived from it. ' +
        'See .env.example.',
      );
    }
    return 'http://localhost:3000'; // development only — never a production domain
  }

  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    throw new Error(`NEXT_PUBLIC_SITE_URL is not a valid absolute URL: "${raw}"`);
  }

  if (parsed.protocol !== 'https:' && parsed.hostname !== 'localhost') {
    throw new Error(`NEXT_PUBLIC_SITE_URL must use https:// outside local development (got "${raw}").`);
  }

  // .origin strips any trailing slash, path, query and hash → canonical-safe by construction.
  return parsed.origin;
}

export const SITE = {
  name: 'IndieSoft',
  tagline: 'Crafting Digital Excellence',
  titleTemplate: '%s · IndieSoft',                          // PART6, verbatim
  defaultTitle: 'IndieSoft · Crafting Digital Excellence',  // PART6 fallback, verbatim
  // Paraphrase of CONTENT_DATABASE_TEMPLATE's hero supporting paragraph (see §14). Sourced, not invented.
  description:
    'IndieSoft designs and develops software products and custom engineering solutions built for performance, maintainability and long-term reliability.',
  url: resolveSiteUrl(),
  locale: 'en',
  foundedYear: 0,                     // [OWNER INPUT REQUIRED] — footer copyright range
  ogImage: '/opengraph-image',        // Next.js ImageResponse route (PART6)
  themeColor: '#F8FAFC',              // light background — must equal viewport.themeColor light
  backgroundColor: '#F8FAFC',         // manifest background_color
  social: {},                         // [OWNER INPUT REQUIRED] — no handles in any document
} as const satisfies SiteConfig;
```

**`satisfies`, not `as SiteConfig`.** PART8 says *"Avoid type assertions."* `satisfies` is a **check**, not an assertion: it validates the literal against `SiteConfig` while preserving the narrow literal types `as const` provides, so `SITE.name` is `'IndieSoft'` rather than `string`. The `as const` is a const assertion — sound, no unsoundness risk — flagged here only for transparency against PART8's wording.

**`themeColor` is `#F8FAFC`, not the accent.** `viewport.themeColor` and `manifest.theme_color` feed the same browser surface (Chrome on Android reads the meta tag when present and the manifest otherwise). Setting one to the accent and the other to the background produces an address-bar tint that changes between first paint and installed-PWA launch. `#F8FAFC` matches the light background and PART1's *"Light-first"*. Reserve the accent for the OG image and the UI.

**Why this file throws at module scope in production instead of falling back to a default domain.** A silent fallback means a misconfigured deploy ships `http://localhost:3000` canonicals, OG URLs and sitemap entries to Google. **This is an SEO incident that no test catches** — every unit test passes, every page renders, Lighthouse is green, and the damage is discovered weeks later in Search Console. The same is true of a *guessed* domain, and worse: a guessed domain is silently wrong rather than obviously wrong, so nothing ever surfaces it. Failing `next build` is loud, immediate, one-line to fix, and consistent with PART14's *"Canonical domain selected."* The localhost fallback is scoped strictly to `NODE_ENV !== 'production'` so `npm run dev` works on a clean clone.

**The production domain is [OWNER INPUT REQUIRED] and is on the Phase 0 critical path.** No document in the set names a domain. Do not infer one from the company name.

`SITE.description` is [OWNER INPUT REQUIRED] — it is the site's default meta description, a public factual claim about the company, and no document supplies approved copy. `SITE.foundedYear` is [OWNER INPUT REQUIRED] — the footer renders `© {foundedYear}–{buildYear}` from a **Server Component**; do not export `revalidate` from a component, as that is a route-segment config and exporting it from `app/layout.tsx` applies ISR site-wide.

`SITE.tagline` is the **single source** for the tagline: CONTENT_DATABASE_TEMPLATE lists it in its Global Site table *and* PART6 embeds it in the metadata fallback. `src/content` imports it from `SITE` rather than restating it (PART2: *"No duplicated logic"*).

Add `NEXT_PUBLIC_SITE_URL` to `.env.example` with a comment — REPOSITORY_BOOTSTRAP_CHECKLIST: *"Create: .env.example / Document every variable."*

### 23.6 The `constants` / `content` / `site.ts` boundary

The specs never resolve this three-way overlap, so this is **our call**, recorded as an ADR. Expressed as an ordered decision test:

> **1.** Could a non-engineer reasonably want to change it without a code review? → **`src/content`**
> **2.** Is it an identity or URL fact needed to compute metadata, canonicals or the manifest? → **`src/lib/site.ts`**
> **3.** Would changing it change *behaviour* or break a spec invariant? → **`src/constants`**

The justification is PART9's *"All content belongs in src/content. Future CMS integration must replace the content source only. UI should remain unchanged"*, PART13's *"Replace src/content without changing UI"*, and CONTENT_DATABASE_TEMPLATE's *"Each section should map 1:1 to future CMS collections"*. **The sharpest form of test 1: if a future CMS would own the field, it is content.** A CMS would never own a z-index scale or a sitemap priority. That single question decides almost every case, and it makes the boundary defensible rather than aesthetic — it is derived from the one architectural commitment all three documents share.

#### Contents of `src/constants`

| File | Exports | Anchor |
|---|---|---|
| `routes.ts` | `ROUTES`, `SITEMAP_PRIORITY` | PART6: *"Priorities: Home 1.0 / Products 0.9 / Services 0.8 / Blog 0.7 / Legal 0.2"* |
| `motion.ts` | `DURATION = { fast: 150, normal: 200, medium: 300, slow: 400 }`, `EASING` | PART10 Motion Tokens; ANIMATION_SYSTEM; TAILWIND_THEME_BLUEPRINT — all three agree exactly. 400ms is permitted; PART3's "150–300ms" is stale prose. |
| `product-status.ts` | `PRODUCT_STATUSES = ['Available','In Development','Research','Coming Soon'] as const` | PART4 Badge; PART9: *"Do not invent additional statuses."* |
| `z-index.ts` | `Z_INDEX = { base, dropdown, sticky, overlay, modal, toast }` | DESIGN_TOKEN_REFERENCE; PART10: *"Standard scale only."* |
| `icons.ts` | `ICON_SIZES = [16, 20, 24, 32] as const` | PART10 `# Icons` |
| `validation.ts` | Field length bounds (§23.3) | PART2 *"Shared validation"* — values are [ENGINEERING DECISION] |
| `content.ts` | `WORDS_PER_MINUTE = 200`, `RELATED_POSTS_COUNT = 3` | Derived from PART4 — values are [ENGINEERING DECISION] |

`PRODUCT_STATUSES` is the const array; the derived union lives in `src/types/product.ts` as `export type ProductStatus = (typeof PRODUCT_STATUSES)[number]`. This satisfies PART8's *"Export interfaces from src/types"* while keeping the runtime-iterable list in `constants/` — and it turns PART9's *"Do not invent additional statuses"* into a **compile-time** guarantee rather than a review-time hope.

#### The navigation trap — the boundary's hardest case

CONTENT_DATABASE_TEMPLATE holds a Navigation table (`| Label | Route | CTA |`) while PART2's type layer lists `Navigation` and `Footer` as types. It is simultaneously a content concern and a code concern, and the tests split it cleanly:

- **Labels** (`Home`, `Products`, `Start a project`) are user-facing copy → `src/content/navigation.ts`. Test 1: a CMS would own these.
- **Route paths** are consumed by code — active-link matching, `sitemap.ts`, `absoluteUrl()` — and a typo silently 404s → `src/constants/routes.ts`. Test 3: changing one changes behaviour.
- `src/content/navigation.ts` **imports `ROUTES`** rather than restating path strings.

This keeps one source per fact and holds a future CMS's blast radius to labels only. It also matters immediately: the footer must be **data-driven from `src/content/navigation.ts`** so the Legal column can be populated in Phase 7 without touching the component, and so the four-vs-five column question is a content edit rather than a rework.

#### Deliberately NOT in `src/constants`

| Item | Goes to | Why |
|---|---|---|
| Blog categories | `src/content` | PART9 calls them *"Recommended categories:"* — advisory, owner-editable, CMS-owned. |
| FAQ categories | `src/content/faq.ts` | User-facing labels, authored pre-grouped as `FAQCategory[]` — which is what removes the need for `groupBy`. |
| Contact subject options | `src/content/contact.ts` | User-facing `Select` labels (PART5). The validation union is *derived* from the content array; content stays the source. |
| Tagline, site name, OG image path, founded year | `src/lib/site.ts` | Test 2. *"Site config only in lib/site.ts."* |
| Breakpoints | **nowhere** | Tailwind owns them. With `useMediaQuery` rejected (§24), **no JS reads a breakpoint** — a `BREAKPOINTS` const would have zero consumers. |
| Colors, radii, spacing, shadows | Tailwind theme / CSS variables | PART10: *"Never use raw hex values inside components."* Mirroring them into `constants/` creates the "second design system" TAILWIND_THEME_BLUEPRINT explicitly warns against. |

**Motion tokens are the one justified duplication risk.** They are needed as CSS (Tailwind `transitionDuration`) and potentially as JS numbers. Single-source them in `constants/motion.ts` and import into the Tailwind config. With Framer Motion dropped, the JS-number consumer set is currently **empty** — `constants/motion.ts` exists to feed the Tailwind config and to keep the durations named in one place, not because any runtime reads them.

### 23.7 Consolidated file plan

```
src/utils/                      # pure — imports nothing from content/site/next
├── cn.ts                       # cn(...inputs: ClassValue[]): string        — hand-rolled, ADR-003
├── format-date.ts              # formatDate(isoDate: string): string        — locale + TZ pinned
├── reading-time.ts             # readingTime(text: string): number
└── serialize-json-ld.ts        # serializeJsonLd(data: unknown): string

src/lib/                        # project- and framework-aware
├── site.ts                     # SITE — the ONLY module that reads process.env
├── url.ts                      # absoluteUrl(path: string): string
├── metadata.ts                 # buildMetadata(input: BuildMetadataInput): Metadata
├── json-ld.ts                  # six typed builders
├── validation.ts               # validateContact / validateApplication → ValidationResult<T>
└── repositories/
    ├── mock-product-repository.ts
    ├── mock-career-repository.ts
    ├── mock-blog-repository.ts    # getAll() sorts; getRelated() replaces getRelatedPosts
    └── mock-contact-repository.ts

src/constants/
├── routes.ts                   # ROUTES, SITEMAP_PRIORITY
├── motion.ts                   # DURATION, EASING
├── product-status.ts           # PRODUCT_STATUSES
├── z-index.ts                  # Z_INDEX
├── icons.ts                    # ICON_SIZES
├── validation.ts               # field bounds
└── content.ts                  # WORDS_PER_MINUTE, RELATED_POSTS_COUNT

src/types/
├── site.ts                     # SiteConfig
├── json-ld.ts                  # six hand-rolled interfaces (no schema-dts)
├── metadata.ts                 # PageMetadata  (NOT "Metadata" — collides with next's)
└── repositories.ts             # ContactResult, FieldError, *Repository interfaces
```

**Net dependency additions beyond the named stack: none.** Rejected: `clsx`, `tailwind-merge`, `zod`, `schema-dts`, `date-fns`, `lodash`, any `use-media-query` package. Every rejection is recorded here per PART9's *"Document why each dependency exists"* — which cuts both ways: the absence of a dependency is also a decision worth a sentence.

---

## 24. Hooks inventory

### 24.1 This inventory is downstream of the Framer Motion ruling

State this plainly, because it is the clearest illustration of that decision's blast radius: **with Framer Motion present, `use-reveal` is unnecessary** — FM ships `whileInView` + `viewport={{ once: true }}` natively, and hand-rolling an IntersectionObserver would re-implement a feature of a sanctioned dependency (PART12: *"Prefer extending existing abstractions"*). **With Framer Motion dropped, `use-reveal` is required**, because PART7 sanctions a scroll-reveal utility and something must observe the viewport.

The same cascade nearly took `useReducedMotion` in the opposite direction: one analyst rejected it *because FM exports it*, a justification that evaporates the moment FM leaves. It survives rejection anyway, on an independent and stronger argument (§24.3).

So a single dependency ruling flips one hook on and re-grounds another's rejection. That is worth recording, because it means **this section cannot be re-litigated independently of ADR on Framer Motion** — if FM ever comes back, this inventory changes with it.

### 24.2 The three hooks

```
src/hooks/
├── use-mounted.ts          // ThemeToggle only — PART7's single sanctioned exemption
├── use-scroll-progress.ts  // ScrollProgress component — PART4
└── use-reveal.ts           // Scroll reveal — PART7, restored by the FM ruling
```

**`use-focus-trap` is not built.** §20 adopts native `<dialog>` + `showModal()` for the mobile drawer, which traps
Tab focus and handles Escape natively. Shipping a hand-rolled focus trap alongside an element that does it for free
is exactly the kind of code that survives ten years by accident. PART9: *"Prefer built-in browser APIs."*

File names are kebab-case per PART8's *"Use kebab-case"*; the exported hook is camelCase per PART8's `## Hooks`.

#### `use-mounted.ts`

```ts
/** True after the first client render. ThemeToggle only — see PART7. */
export function useMounted(): boolean;
```

PART7 grants exactly one exemption: *"Theme toggle alone may wait for mount."* The ThemeToggle cannot know the resolved theme during SSR, so its icon must render a stable placeholder until mount. This hook **is** that exemption, and confining the pattern to a single named hook is what stops it spreading into the page-level anti-pattern PART7 bans in the same breath: *"gate whole pages behind mounted state."* Roughly five lines, one consumer, mandated by name.

Guard it: an ESLint `no-restricted-imports` rule permitting `@/hooks/use-mounted` **only** from `theme-toggle.tsx`. The hook's danger is not its implementation, it is its availability.

#### `use-scroll-progress.ts`

```ts
/** Document scroll position as a 0–1 ratio, rAF-coalesced. */
export function useScrollProgress(): number;
```

PART4's Utility Components list `Scroll Progress` as a required component, and a scroll-position read is a browser API — PART7's decision tree sends it to the client. Implement with a **passive** listener (`{ passive: true }`) coalesced through `requestAnimationFrame`, and drive a CSS `transform: scaleX()` — PART7: *"Animate Only — opacity, transform"* and *"Avoid animating: width."*

#### `use-focus-trap.ts` — conditional

```ts
/** Trap Tab focus within `ref` while `active`; restore focus to the opener on deactivate. */
export function useFocusTrap(ref: RefObject<HTMLElement>, active: boolean): void;
```

The behaviour is mandated twice — PART10: *"Mobile / Accessible drawer / Focus trap / Escape closes drawer"*; ANIMATION_SYSTEM: *"Focus trapped." / "Escape closes drawer."* — and constrained by PART7's *"No keyboard traps"* (i.e. escapable). One consumer only, but this is ~30 lines of intricate a11y logic (tabbable query, Tab/Shift+Tab wrap, Escape, focus restore) where PART8's *"Every feature should be testable and replaceable"* justifies extraction.

**Attempt native `<dialog>` + `showModal()` first.** It provides focus trapping, Escape-to-close, backdrop and scroll locking **from the browser** — PART9's *"Prefer built-in browser APIs"* at its most literal — and eliminates this hook outright. The tradeoff is that animating `<dialog>` open/close requires `@starting-style` + `transition-behavior: allow-discrete`, which is workable across PART14's browser matrix (*"latest: Chrome / Edge / Firefox / Safari"*) but fiddlier than a `div`. **Fall back to `div` + `useFocusTrap` if the ANIMATION_SYSTEM slide proves impractical. Record the outcome as an ADR.** If `<dialog>` wins, this hook is never written and the inventory is three.

#### `use-reveal.ts`

```ts
/**
 * Observe `ref` and set `data-revealed="true"` once it enters the viewport.
 * CSS owns the animation; this hook only toggles the attribute.
 */
export function useReveal(ref: RefObject<HTMLElement>, options?: { rootMargin?: string }): void;
```

Restored by the Framer Motion ruling. PART7 sanctions a scroll-reveal utility, and with FM gone the implementation is an IntersectionObserver — roughly fifteen lines, PART7's *"Prefer native APIs"*.

The design rule that keeps it honest: **the hook toggles an attribute; CSS owns the animation.** The revealed element's opacity/transform transition lives in a stylesheet keyed on `[data-revealed]`, which means reduced motion is handled by the existing `@media (prefers-reduced-motion: reduce)` override with **no JS involvement at all** — and it is why `useReducedMotion` has no subject (§24.3). Disconnect the observer after the first intersection (`once` semantics) so no per-scroll work survives the reveal.

Note the hero does **not** use this. The hero entrance is CSS `@keyframes` + `animation-delay`, painted from the SSR HTML before any JS exists — an FM hero renders `opacity: 0` in the server HTML and animates only post-hydration, pushing LCP past PART6's 2.5s budget. `use-reveal` is for below-the-fold sections only, where the element is not the LCP candidate.

### 24.3 The two rejections — stated and justified

#### Do NOT author `useTheme`

`next-themes` **already exports `useTheme`**. It is a stack dependency named in PART1 and MASTER_PROMPT. Wrapping or re-exporting it adds an indirection layer with zero behaviour — against PART8's *"Avoid unnecessary context providers"*, PART9's Q4 (*"Does Next.js already solve this?"*), PART12's *"Search the project first"*, and DEVELOPER_ONBOARDING's *"Avoid speculative abstractions."* Import it directly at the one call site (ThemeToggle).

**The counter-argument, and why it fails.** PART8 lists `useTheme` alongside `useMounted` and `useScrollProgress`, which reads at a glance like a mandate. It is not. **That list appears under the heading `# Naming Conventions`**, sandwiched between `## Components — PascalCase` and `## Constants — UPPER_SNAKE_CASE`. It is a **naming-convention example list** demonstrating the `useX` camelCase pattern — not an implementation roster. The mandate reading forces us to author a hook that a mandated dependency already ships, which contradicts PART9 and PART12 in the same document set. The convention reading is the only coherent one, and it is the one adopted.

#### Do NOT author `useReducedMotion`

Two independent grounds, and the second is decisive on its own:

1. **It has no subject.** PART7: *"Everything else should use CSS transitions."* With Framer Motion dropped, that is **everything, without exception** — hero keyframes, reveal transitions, drawer slide, accordion `grid-template-rows`, scroll progress. Reduced motion for all of it is a single `@media (prefers-reduced-motion: reduce)` token override in the stylesheet: zero JS, zero hydration risk, and it covers **100% of the animation inventory**. A JS hook would have nothing left to gate.
2. **JS media-query reads are a hydration hazard.** A media query cannot be evaluated on the server. Any tree that branches on one renders differently on mount — precisely PART7's *"Never: render different trees on mount"* and *"depend on window during SSR"*, against MASTER_PROMPT's *"Zero hydration warnings."*

Note the honest history: one analyst rejected this hook *because Framer Motion exports it*. That justification died with the FM ruling. The rejection stands on grounds (1) and (2), which never depended on FM at all.

### 24.4 Hooks rejected as unspecified or harmful

| Proposed | Verdict | Reasoning |
|---|---|---|
| `useMediaQuery` | **Reject — speculative and actively harmful** | Tailwind breakpoints already express every responsive rule; PART3's *"Recompose layouts where needed"* is a CSS instruction. And it is the hydration hazard above. With this rejected, **no JS reads a breakpoint anywhere in the codebase** — which is why `constants/` has no `BREAKPOINTS`. |
| `useLockBodyScroll` | **Reject as a shared hook** | Not mandated by any document; ~3 lines with one consumer (the drawer) → inline it there. If `<dialog>` wins, the browser provides it free. *"Avoid speculative abstractions"* (DEVELOPER_ONBOARDING). |
| `useActiveSection` | **Reject — not specified** | PART5 says *"Anchor navigation."* FIGMA says *"Sticky anchor navigation."* **Neither asks for an active-section indicator.** PART4's *"Active link"* belongs to the Navbar and is pathname-based (`usePathname`), not scroll-based. Plain `<a href="#id">` + `scroll-margin-top` + `scroll-behavior: smooth` delivers the specified behaviour with **zero JS and no client component** — PART7's *"Ship less JavaScript."* Scroll-spy is unspecified scope. Flag to the owner as an optional enhancement; do not build it in v1. |
| `useNavbarScrolled` | **Reject — inline it** | PART3 requires *"Sticky transparent → solid on scroll."* Do **not** reuse `useScrollProgress` (different semantics: a boolean threshold, not a 0–1 ratio) and do not add a fifth hook for one consumer. Use a zero-height sentinel at the top of the page observed by an `IntersectionObserver` **inline in `StickyHeader` (the Navbar itself is a Server shell)**: no scroll listener, no per-frame work. |

### 24.5 What consumes what

| Hook | Consumers | If it has none, delete it |
|---|---|---|
| `useMounted` | `theme-toggle.tsx` | 1 — lint-enforced |
| `useScrollProgress` | `scroll-progress.tsx` | 1 |
| `useFocusTrap` | `mobile-drawer.tsx` | 1, or **0** if `<dialog>` wins |
| `useReveal` | reveal wrapper used by below-fold sections | ≥1 |

Every hook in this inventory has exactly one architectural consumer, and three of the four are named in a spec document. That is the bar: **a hook with no named consumer is a speculative abstraction** (DEVELOPER_ONBOARDING), and PART12 requires *"Search the project first"* before creating one. If Phase 1 finishes and `useFocusTrap` has zero consumers because `<dialog>` worked, delete it — PART9: *"Prefer deletion over dead code."*

---

---

## 25. Implementation order — the definitive phase plan

### 25.1 A correction to the premise: the two planning documents do not differ in count

The brief for this section assumed `IMPLEMENTATION_ORDER.md` and `GITHUB_PROJECT_ROADMAP.md` "differ in count and grouping." They do not. `IMPLEMENTATION_ORDER.md` defines **Phases 0–12 = 13 phases**. `GITHUB_PROJECT_ROADMAP.md` defines **Milestones 1–13 = 13 milestones**. The mapping is **1:1 with an offset of one**: `Phase N ↔ Milestone N+1`. There is no regrouping to reconcile. What differs is granularity (the roadmap breaks phases into tasks), a handful of items present in one document and absent from the other, and — far more importantly — a set of items required by PART1–PART8 that appear in **neither**. Those omissions, not the mapping, are the real work of this section.

A **third, undeclared ordering list** exists that nobody should build a board from: `GITHUB_ISSUE_TEMPLATES.md` → "# Milestone Mapping" lists only **10** milestones (Foundation, Design System, Homepage, Products, Services, Careers, Blog, SEO & PWA, Performance, Production). It silently omits **Marketing Shell**, **About & Contact** and **Accessibility**. This is not a conflict — `GITHUB_PROJECT_ROADMAP.md` is the dedicated roadmap document and wins on specificity — but if the board is created from the issue templates, three milestones will have no label to attach issues to. **Correct `GITHUB_ISSUE_TEMPLATES.md` to 13 entries in the errata PR before the board is created.**

**Normative rule for this plan:** `IMPLEMENTATION_ORDER.md` is the **sequence and the gate** (it alone defines the Global Quality Gate and per-phase exit criteria). `GITHUB_PROJECT_ROADMAP.md` is the **task breakdown inside each phase** (it alone enumerates board-ready tasks). Where they disagree on content, the table in §25.2 names the winner.

### 25.2 The explicit mapping table

| Phase (IMPLEMENTATION_ORDER) | Milestone (GITHUB_PROJECT_ROADMAP) | Where they disagree | Winner |
|---|---|---|---|
| **0 — Project Bootstrap** | **1 — Foundation** | Phase 0 adds Prettier (optional), empty content files, README/DESIGN.md/PROGRESS.md/INTEGRATION.md. M1 adds "Configure theme system". Exit criteria differ: Phase 0 = clean build / theme loads / no placeholder routes; M1 = clean build / clean lint / clean type check. | **Union.** Neither excludes the other, and M1's lint + typecheck are mandatory anyway via the Global Quality Gate. |
| **1 — Design System** | **2 — Design System** | Identical 12 primitives. Phase 1 names the route `/dev/kitchen-sink`; M2 names the task "Kitchen Sink page". | **Union** (Phase 1 is more specific about the route). Both are **incomplete** — see §25.3. |
| **2 — Application Shell** | **3 — Marketing Shell** | Phase 2 adds "Theme provider"; otherwise identical. | **Phase 2** (superset). |
| **3 — Homepage** | **4 — Homepage** | M4 lists **Product Ecosystem Graphic** as a discrete task; Phase 3 folds it into Hero. M4 says "Process Timeline", Phase 3 says "Development Process". | **M4.** The ecosystem visualization is PART3's "Signature Element" and is 3–4 days of work. It must be its own tracked item, not a Hero sub-bullet. |
| **4 — Products** | **5 — Products** | M5 enumerates the three product pages individually; Phase 4 adds "Static generation" to exit criteria. | **Union.** |
| **5 — Services** | **6 — Services** | Equivalent. | Either. |
| **6 — Careers** | **7 — Careers** | Equivalent. | Either. |
| **7 — Company → *Company & Legal*** | **8 — About & Contact → *About, Contact & Legal*** | Both omit `/legal/privacy` and `/legal/terms` entirely. | **Neither.** Both are corrected — see §25.4. |
| **8 — Blog** | **9 — Blog** | M9 specifies "Three Launch Articles"; Phase 8 says "Publish launch articles". | **M9** (specific; matches PART5's three named titles). |
| **9 — SEO & PWA** | **10 — SEO & PWA** | Phase 9 adds Canonicals and the constraint "No service worker." | **Phase 9** (superset; PART6 confirms "No service worker in v1"). |
| **10 — Accessibility** | **11 — Accessibility** | Equivalent. | Either. |
| **11 — Performance** | **12 — Performance** | M12 adds "Font optimization"; Phase 11 adds "Dynamic imports" and "Core Web Vitals". | **Union.** |
| **12 — Production Readiness** | **13 — Production** | Phase 12 says "Prepare deployment" and its Final Release Checklist ends at "Ready for deployment". M13's task is "Production deployment". | **M13 + PART14.** Not a conflict — prepare-then-deploy is sequential. PART14 "# Release Process" is the most specific document and runs to `4. Deploy 5. Smoke test 6. Monitor 7. Announce`. Deployment is in scope for v1. |

**Verdict: neither ordering document is wrong.** The only material content disagreement is Milestone 4's Product Ecosystem Graphic, and the roadmap wins. Everything else is a union or a tie.

### 25.3 Bound corrections to the published phase list

These amendments are **binding** and are folded into the per-phase plan in §25.5. Each is required by PART1–PART8 and absent from both planning documents.

1. **Phase 7 becomes "Company & Legal"** (= Milestone 8, "About, Contact & Legal") and absorbs `/legal/privacy` and `/legal/terms`. See §25.4 — this is a genuine hole, not a re-scoping.
2. **Repository interfaces move to Phase 0.** `ProductRepository`, `CareerRepository`, `BlogRepository`, `ContactRepository` — mandated by PART2 "# Repository Pattern", PART13 "# Repository Interfaces", and PART8's Definition of Done ("✓ Ready for future Express integration"). No phase or milestone mentions them. Retrofitting them after Phases 3–8 means rewriting **every** data-access site in the project. Interface + mock implementation reading `src/content` ships in Phase 0.
3. **`buildMetadata()` moves to Phase 0**, applied per-route as each page ships. PART6 requires the helper; Phase 9 is where the word "Metadata" first appears — but Phase 3's own exit criteria already demand "SEO metadata", Phase 4's demand JSON-LD, and PART12 states every new page requires Metadata / Canonical URL / Open Graph / Structured data. **Phase 9 is site-wide artifacts (sitemap, robots, manifest, OG image) plus an audit sweep. It is not "the phase where SEO starts."** Treating it as the latter means retrofitting metadata onto 14 routes.
4. **Phase 1 gains the primitives PART4 mandates and the phase list omits:** `Divider`, `Checkbox`, `Form Field`, `Breadcrumb`, `JsonLd`, `Visually Hidden`, `Scroll Progress`. Phase 1 and M2 list the same 12; PART4 requires ~19. This is not padding: `Breadcrumb` is a Phase 4 exit-criteria dependency, `JsonLd` a Phase 9 one, `Form Field` a Phase 6/7 one, and PART4's kitchen sink ("Render every primitive") already requires all of them.
5. **Phase 0 gains:** the precedence-ladder ADR (ADR-000); **design token VALUES** (the critical path — §27 R1); the `LICENSE` [OWNER INPUT REQUIRED]; and **`git init`**. The working directory `c:/Projects/IndieSoft/indiesot-Fronted next` is **not currently a git repository** (verified: `fatal: not a git repository`), yet IMPLEMENTATION_ORDER's Global Quality Gate, PART8 and REPOSITORY_BOOTSTRAP_CHECKLIST all mandate Conventional Commits. Also folded in from REPOSITORY_BOOTSTRAP_CHECKLIST "# Required Files": `.editorconfig`, `.gitattributes`, `.npmrc`, `.env.example`, `.prettierignore`.
6. **Phase 3's Careers CTA must not ship a dead link.** See §25.6.

Two further Phase 0 content files, required by PART2's own Type Layer but missing from its content list: **`src/content/navigation.ts`** (PART2's type layer demands `Navigation` and `Footer` interfaces; its content list names no file for them) and **`src/content/legal.ts`**.

### 25.4 Phase 7 — Company & Legal: closing a genuine hole

**The facts.** PART1 "# Route Map" lists `/legal/privacy` and `/legal/terms` as required routes. PART2's folder structure includes `app/legal/`. PART3 "# Footer" mandates a **Legal** column, and PART4, PART5, FIGMA_BLUEPRINT and CONTENT_DATABASE_TEMPLATE all repeat it. PART6 "# Sitemap" prices them ("Legal 0.2"), so they must exist and be indexable before Phase 9 closes. PART9's Quarterly Audit reviews "Legal pages"; PART14's pre-launch content checklist requires "✓ Legal pages updated". PART4 "# Prose" names its consumers as "Blog, **Legal pages**, Long-form copy" — so the only primitive they need already exists at Phase 1.

**And neither `IMPLEMENTATION_ORDER.md` nor `GITHUB_PROJECT_ROADMAP.md` mentions them anywhere.** Phase 7 / Milestone 8 covers `/about` and `/contact` only. They fall through the plan entirely.

> **Phase 7 — Company & Legal** (= **Milestone 8 — About, Contact & Legal**)
> Routes: `/about`, `/contact`, `/legal/privacy`, `/legal/terms`

Rationale: (a) they depend on `Prose` (Phase 1) and the shell (Phase 2) and on nothing else — they are technically buildable from Phase 2 onward; (b) their *content* is blocked on exactly the same real-world facts already being gathered for `/contact` — legal entity name, registered address, contact email, jurisdiction — so gathering those facts once, at Phase 7, is the efficient sequencing; (c) they must precede Phase 9 because the sitemap enumerates them, and Phase 12/PART14 gate the release on "✓ Legal pages updated".

**The footer problem and its resolution.** PART3 mandates a Legal column from Phase 2, but the routes do not exist until Phase 7. Rendering the links in Phase 2 produces 404s, violating MASTER_PROMPT's "Never leave broken placeholders". The fix is not a reorder — it is to **make the footer data-driven from `src/content/navigation.ts`, where a column renders only when it has links**. The Legal column's entries are added to that content file in Phase 7. This satisfies PART3 (the column exists in the shipped site), satisfies "no broken placeholders" (no dead link is ever rendered), costs zero rework, and is exactly the pattern PART2 already mandates ("Components only receive typed data"). It also makes the OQ-2 footer-column decision (§26 open questions) a content edit rather than a component rewrite.

**If legal copy cannot be supplied** — and it cannot be invented — then per MASTER_PROMPT ("Omit it cleanly. Document the reason in PROGRESS.md") the two routes and the Legal column are omitted and PROGRESS.md records that they are blocked on owner-supplied legal text. **Do not ship a lorem-ipsum or AI-drafted privacy policy.** A fabricated privacy policy is both an honesty-rule violation and a legal liability. **[OWNER INPUT REQUIRED]** — privacy policy and terms-of-service text, legal entity name, registered address, jurisdiction.

### 25.5 The per-phase plan

**The quality gate is identical for every phase** (IMPLEMENTATION_ORDER "# Global Quality Gate") and is **not repeated in the table below — it applies to all 13 rows**:

```bash
npm run build      # must exit 0, no warnings
npm run lint       # must exit 0
npx tsc --noEmit   # must exit 0
```

Then verify: responsive layouts · dark mode · keyboard navigation · **no hydration warnings** · no console errors. Then update `PROGRESS.md` and any affected documentation. Then commit using Conventional Commits.

Three **additions to the Global Quality Gate**, each required by a PART1–PART8 document but missing from the gate as published:

- **"Kitchen sink renders every primitive, variant and state."** PART4 says *"Maintain `/dev/kitchen-sink`"* and calls it *"the visual regression reference for the project"*. It is a standing obligation, not a Phase 1 deliverable. PART8 defers all automated testing ("Testing Strategy — Future"), which makes the kitchen sink the project's **only** visual regression mechanism and therefore load-bearing for the Phase 10 and 11 audits. It must carry PART4's states (`default, hover, active, focus-visible, disabled, loading`) plus PART10's `Loading / Empty / Error`, or those audits have nothing to audit against.
- **"Per-route First Load JS recorded in PROGRESS.md."** PART6: *"Audit bundle size after each phase."* PART7: *"Audit after every phase."* The published gate has no performance step at all, and defers everything to Phase 11 — by which point LCP and CLS regressions are structural and expensive to unwind.
- **"`npm run typecheck` is an alias for `tsc --noEmit`."** REPOSITORY_BOOTSTRAP_CHECKLIST requires the script; aliasing it keeps the gate one command per line.

Estimates assume **one senior engineer**, the spec's own bar (*"Optimize for craftsmanship, maintainability and engineering quality over implementation speed. Do not take shortcuts."*), every visual built from scratch, and **no Figma file existing**. They are deliberately not optimistic. See §26 for how to read them.

| Phase | Key deliverables | Exit criteria (beyond the global gate) | Closing commit | Days |
|---|---|---|---|---|
| **0 — Bootstrap** | `git init` + first commit; Next 15.5.20 / React 19.2.7 / TS 5.9.3 strict / Tailwind 4.3.2 (exact pins — REPOSITORY_BOOTSTRAP: *"Do not use 'latest'"*); ESLint; path aliases; `next/font` (Space Grotesk 500/700 + Inter 400/500/600 — only the weights PART3 names); **semantic CSS-variable token layer with real values**; `src/lib/site.ts`; folder skeleton (flat `app/`, ADR-001); empty typed content files incl. `navigation.ts` + `legal.ts`; **repository interfaces + mock impls**; **`buildMetadata()`**; `src/utils/cn.ts`; README / DESIGN.md / PROGRESS.md / INTEGRATION.md; ADR-000 precedence ladder; LICENSE; REPOSITORY_BOOTSTRAP Required Files | Clean build; theme loads with **no flash and no hydration warning**; no placeholder routes; token reconciliation + all Phase 0 ADRs recorded in DESIGN.md; baseline First Load JS measured and recorded | `build(setup): scaffold Next.js 15 app with strict TypeScript, design tokens and repository interfaces` | **2–3** |
| **1 — Design System** | The 12 named primitives **+ Divider, Checkbox, Form Field, Breadcrumb, Scroll Progress, JsonLd, Visually Hidden**; `DashboardPreview` kit (see §27 R2 — a first-class design-system component, not page decoration); `/dev/kitchen-sink` composed from `app/dev/kitchen-sink/sections/*.tsx` (PART2's ~300-line rule makes one file impossible) | Every primitive rendered in light **and** dark, all variants, all states; keyboard accessible; 44×44 touch targets verified with the DevTools overlay at 320px; focus ring clears 3:1 on every surface it can sit on (`--bg`, `--surface`, `--accent`, the dark band) | `feat(ui): add design system primitives and kitchen sink reference page` | **7–9** |
| **2 — Application Shell** | Root layout (`suppressHydrationWarning` on `<html>`); sticky scroll-aware Navbar split into server `Navbar` + client `StickyHeader` / `NavLinks` / `MobileDrawer` leaves; **data-driven Footer** from `navigation.ts`; theme provider; `error.tsx`; `not-found.tsx` | Navigation works 320px → ultrawide; **zero hydration warnings on theme**; drawer focus trap + Escape + focus restoration verified by hand; navbar contrast verified at several scroll offsets at 320/375/768 | `feat(layout): add application shell with navbar, mobile drawer and footer` | **4–6** |
| **3 — Homepage** | Hero (CSS `@keyframes` entrance — **not** Framer Motion); **ecosystem visualization as its own tracked item**; Products; Services; Why IndieSoft; Process timeline (horizontal desktop / vertical mobile); 2 case studies; Careers CTA (§25.6); Contact CTA | Product-first messaging; responsive at all 7 breakpoints; `buildMetadata()` applied + Organization JSON-LD; reduced motion honoured; **first real mobile LCP measurement against a production build (`next build && next start`, never `next dev`) — this is the go/no-go on the CSS-hero decision** | `feat(home): build homepage with product ecosystem visualization` | **12–16** |
| **4 — Products** | `/products`, `/products/[slug]` ×3; 3 dashboard previews composed from the Phase 1 kit; 3 architecture diagrams; SoftwareApplication JSON-LD; breadcrumbs wired; `generateStaticParams` | JSON-LD validates in the Rich Results Test; statically generated; breadcrumbs on nested routes; **all sections present per the OQ-1 resolution** | `feat(products): add products index and product detail pages` | **11–15** |
| **5 — Services** | Single `/services`; six `ServiceGroup`s in alternating splits; Industries; sticky anchor nav = plain `<a href="#id">` + `scroll-margin-top` + `scroll-behavior: smooth`, **zero JS, no scroll-spy** | Anchor nav keyboard operable; smooth scroll disabled under reduced motion; no layout repeated beyond the FIGMA-sanctioned alternation | `feat(services): add services page with grouped categories and anchor navigation` | **6–8** |
| **6 — Careers** | `/careers`; `/careers/[slug]`; **internship section carrying `id="internships"`** (§25.6); hiring timeline; benefits grid; mock apply form mirroring PART13's payload; JobPosting schema | Mock apply flow verified; `/careers/[slug]` **builds cleanly against an empty dataset**; JobPosting emitted only if real roles exist; **blocked on real openings** | `feat(careers): add careers landing, role detail and mock application flow` | **5–7** |
| **7 — Company & Legal** | `/about`; `/contact` (split + form); FAQ via native `<details>`/`<summary>` (**server**) + FAQPage JSON-LD; mock submission; **`/legal/privacy` + `/legal/terms` via `Prose`**; footer Legal column populated in `navigation.ts` | Contact flow verified (mock); FAQPage validates with answers in the DOM; both legal routes render and are Prose-styled in light and dark; legal routes present in the sitemap at priority 0.2; **blocked on real contact details and owner-supplied legal text** | `feat(company): add about, contact, FAQ and legal pages` | **7–10** |
| **8 — Blog** | `/blog`; `/blog/[slug]`; 3 launch articles (400–600 words); related posts via `getRelated(slug, limit)`; BlogPosting schema; category badges (render only categories with ≥1 post); reading time computed at module scope | Prose reading experience; heading hierarchy; BlogPosting validates; **dates formatted through a util with a pinned locale and `timeZone: 'UTC'`, wrapped in `<time dateTime={iso}>`**; articles technically accurate | `feat(blog): add blog index, post detail and launch articles` | **5–7** |
| **9 — SEO & PWA** | Metadata **audit** across all routes (not authoring — that happened per-phase); OG image via `ImageResponse`; `sitemap.ts`; `robots.ts` (disallow `/dev/*`); `manifest.ts` (`theme_color`/`background_color` = `#F8FAFC`) + maskable + apple-touch icons; canonicals from `SITE.url`; JSON-LD sweep | Every Final Technical Checklist item passes; no service worker; `/dev/*` excluded from **both** sitemap and robots, and additionally carries `robots: { index: false, follow: false }`; `resolveSiteUrl()` throws in production when `NEXT_PUBLIC_SITE_URL` is unset; **blocked on domain + logo** | `feat(seo): add sitemap, robots, manifest, OG image and structured data` | **4–6** |
| **10 — Accessibility** | Keyboard, screen-reader, focus, contrast and reduced-motion audit and fixes | WCAG AA; Lighthouse a11y ≥95 treated as **necessary, not sufficient**; a manual pass is mandatory — keyboard-only across all routes, one NVDA/VoiceOver pass over `/`, `/contact` and `/products/dairy360`, drawer focus trap + Escape + restoration, skip-link target with `scroll-margin-top` clearing the sticky navbar; JS-disabled sanity check | `fix(a11y): resolve accessibility audit findings across all routes` | **4–6** |
| **11 — Performance** | Bundle audit; font optimization; dynamic imports; CWV | Perf ≥90 mobile; CLS <0.05; LCP <2.5s; INP <200ms; CLS tested with cache disabled so the font swap actually occurs | `perf(site): meet Core Web Vitals budgets and reduce client bundle` | **3–5** |
| **12 — Production** | Link / form / metadata / manifest validation; browser matrix (Chrome, Edge, Firefox, Safari + Android Chrome, iOS Safari); responsive matrix; DNS/SSL/headers incl. the nonce-based CSP; rollback plan; tag `v1.0.0`; deploy + smoke test per PART14 | PART14 Final Definition of Done; smoke test passes (including `curl /sitemap.xml | grep <production-host>`); structured data verified **after** the CSP header lands; rollback ready | `docs(release): complete production readiness checklist and tag v1.0.0` | **3–5** |

**Total: 73–103 engineering days.** See §26 before quoting that number.

### 25.6 Phase 3's Careers CTA targets an anchor that does not exist until Phase 6

PART5's Careers CTA specifies two buttons, verbatim: `View careers` and `Internships`. `View careers` → `/careers`. **`Internships` → nothing.** PART1's route map has no `/careers/internships`, and MASTER_PROMPT forbids inventing pages. PART5's Careers landing *does* list "Internships" as a section, so the only legal target is an anchor: **`/careers#internships`**.

That anchor only exists once Phase 6 ships. The CTA lands in Phase 3. Shipped naively, Phase 3 ships a button that scrolls nowhere — MASTER_PROMPT: *"Never leave broken placeholders."* This is the identical cross-phase dead-link trap as the footer Legal column, and it takes the identical fix: **drive CTAs from `src/content/cta.ts` and render a button only when its target exists.**

```ts
// src/content/cta.ts
import type { CtaBannerContent } from '@/types/content';

/** Routes and anchors that exist in the shipped build. Phase 6 adds '/careers#internships'. */
export const LIVE_TARGETS = new Set<string>([
  '/products',
  '/contact',
  '/careers',
  // '/careers#internships',  // ← uncomment in Phase 6, with the anchor id
]);

export const careersCta: CtaBannerContent = {
  heading: 'Join us in building software that matters', // PART5
  body: '[OWNER INPUT REQUIRED — no supporting sentence exists in any document]',
  actions: [
    { label: 'View careers', href: '/careers', variant: 'primary' },
    { label: 'Internships', href: '/careers#internships', variant: 'secondary' },
  ],
};
```

The `CtaBanner` primitive filters `actions` through `LIVE_TARGETS` and renders nothing for a target that is not live. Phase 6's exit criteria then include: *the Internships section carries `id="internships"`, `/careers#internships` is added to `LIVE_TARGETS`, and the homepage Careers CTA renders both buttons.* [ENGINEERING DECISION] — a `Set` of live targets is a ten-line mechanism that converts a class of cross-phase dead links into a compile-adjacent, reviewable fact. The alternative (remembering to add the button in Phase 6) is how dead links ship. The same set governs the footer Legal column and PRODUCT_DESIGN_GUIDELINES' aspirational "Request a demo" / "Join the waitlist" / "Explore documentation" CTAs, none of which have a v1 destination.

### 25.7 The phase-dependency graph

```
Phase 0 ──> Phase 1 ──> Phase 2 ──┬──> Phase 3 (Homepage) ──> [shared marketing components]
                                  │            │
                                  │            ├──> Phase 4 (Products)
                                  │            ├──> Phase 5 (Services)
                                  │            ├──> Phase 6 (Careers)
                                  │            ├──> Phase 7 (Company & Legal)
                                  │            └──> Phase 8 (Blog)
                                  │                      │
   [legal pages only need Prose + │shell] ───────────────┤
                                  └──────────────────────┴──> Phase 9 (SEO & PWA)
                                                         ├──> Phase 10 (A11y)
                                                         └──> Phase 11 (Performance)
                                                                     │
                                                                     └──> Phase 12 (Production)
```

**Hard blocks (non-negotiable):**

| Edge | Why it is real |
|---|---|
| **0 → everything** | Tokens, fonts, aliases, repository interfaces, `buildMetadata()`. Nothing composes without them. |
| **1 → 2..8** | Every page composes primitives. Building a page before its primitives exist guarantees the one-off styles PART10 forbids (*"Never introduce one-off styles"*). |
| **2 → 3..8** | Every page renders inside the root layout. |
| **3 → 4,5,6,7,8** | *Soft but real.* Phase 3 is where PART4's shared marketing components — `CtaBanner`, `FeatureGrid`, `Timeline` — are first built, and PART4 says CtaBanner has *"No page-specific copy"*, i.e. it is shared. Building Phase 5 before Phase 3 means building them twice, which PART9's review standards reject (*"Reject changes that: Duplicate logic"*). |
| **3..8 → 9** | The sitemap enumerates static routes, product pages, blog posts, careers and legal. You cannot generate a complete sitemap over routes that do not exist. |
| **3..8 → 10, 11** | Nothing to audit until pages exist. |
| **9, 10, 11 → 12** | PART14's release process gates on all three. |

**Genuinely parallelisable, if headcount > 1:**

- **Phases 4, 5, 6, 7, 8 are mutually independent** once Phase 3 has landed the shared marketing components. This is the only meaningful fan-out in the project — up to 5 engineers for roughly four weeks. Note it does not shorten the critical path below Phase 0→1→2→3 (≈25–34 days) + Phase 9→12 (≈14–22 days) plus whichever fan-out branch is longest (Phase 4, ≈11–15 days).
- **The legal routes ∥ everything from Phase 2 onward.** They have the shallowest dependency graph in the project — `Prose` + the shell. If the legal text arrives early, ship them early; they are 2–3 days that de-risk Phase 9 and Phase 12. They live in Phase 7 for *content-gathering* efficiency, not for any technical reason.
- **Phase 10 ∥ Phase 11.** Accessibility and performance audits touch different concerns. They conflict only where a fix in one regresses the other — e.g. dynamic-importing a focus-trapped drawer.
- **Content authoring ∥ engineering throughout.** The three blog articles (Phase 8) and the fact-gathering for Phases 6, 7 and 9 are not engineering work and should start at **Phase 0**, not at their phase. **This is the highest-value scheduling change available in the whole plan** — it converts §27 R7 from a schedule risk into a lead-time problem.

**Anti-pattern to avoid:** parallelising Phases 4–8 *before* Phase 3 completes. Five engineers each inventing their own CTA banner is precisely the failure mode PART9 and PART12 (*"Search the project first. Prefer extending existing abstractions."*) exist to prevent.

---

## 26. Estimated milestones

### 26.1 Read this before you read the number

**This estimate is one analyst's bottom-up estimate, unreviewed by the others.** It is the only figure in the audit anchored in enumerated work, and it is defensible on that basis — but no second engineer cross-checked it, and it should carry that label wherever it is quoted. It is not a consensus and it is not a commitment.

**73–103 engineering days ≈ 15–21 working weeks ≈ 3.5–5 months for one senior engineer.**

Of which **22–32 days (~30% of the project) is bespoke code-built visuals** — see §27 R2 for the enumeration. That single line item is larger than Phases 0, 1, 2, 9, 10, 11 and 12 combined.

**Anyone quoting this project at 4–6 weeks has not read PART4, PART10 or PRODUCT_DESIGN_GUIDELINES.** PART4 mandates ~19 primitives each rendered in light/dark × all variants × all states in a maintained kitchen sink. PART10 forbids one-off styles and arbitrary values. PRODUCT_DESIGN_GUIDELINES requires an architecture diagram and a dashboard visual on every product page, hand-built, with no stock imagery and no AI artwork permitted anywhere. That is not a 4–6 week brief; that is a design-system project with a marketing site attached.

### 26.2 The range, and the factors that swing it

The total above is **not** a number to plan against on its own, because three named factors move it by more than the width of the range itself.

| Swing factor | Direction | Magnitude | Decision needed |
|---|---|---|---|
| **The design spike (OQ-7)** | **+5–8 days**, or a rework contingency on Phases 3–5 instead | 5–8 days spent, vs. two rounds of rework across the three most expensive phases (Phases 3+4+5 = 29–39 days) if skipped | Owner: fund the spike, or explicitly accept the rework risk. See §27 R4. |
| **"No repeated layouts" scope (OQ-6)** | **+~20 days** under the site-wide reading | The page-scoped reading (correct, and already priced into the table) forces ≥4 distinct layouts on the homepage, ≥4 on `/about`, ≥6 on product detail. A site-wide reading demands ≥40 distinct layouts across ~85 section instances. | Owner: a one-line clarification worth ~20 engineering days. See §27 R8. |
| **Owner-blocked facts** | **+~15%** (≈ 11–15 days of stall) | Phases 6, 7 and 9 each stall on facts that exist in no document. The 15% assumes the questionnaire is issued at Phase 0 with a 3-month lead time. Issued at Phase 6, it is worse. | Owner: answer the Phase 0 questionnaire. See §27 R7. |

**[ENGINEERING DECISION]** The ~15% stall contingency is our number, not a document's. It is derived from three blocked phases (6, 7, 9 — 16–23 days of the total) and assumes roughly half of that work idles waiting on a reply, twice. It is deliberately modest because the mitigation (issue the questionnaire at Phase 0) is cheap and within our control; if the questionnaire is not issued at Phase 0, revise it upward.

**How to present this to a stakeholder:** *"73–103 days of engineering, plus a 5–8 day design spike we recommend, plus a ~15% contingency on owner-blocked facts, plus a ~20 day exposure that a single one-line clarification eliminates. Call it 4–6 months for one senior engineer, or roughly 3 months with two engineers exploiting the Phase 4–8 fan-out."* Do not present a single number. The number is not the point; the swing factors are, and two of the three are resolved by decisions that cost the owner minutes.

### 26.3 Two open questions the owner must resolve (do not pre-empt these)

- **OQ-1 — Product detail page section list AND order.** PART5 (on MASTER_PROMPT's authoritative list) says Hero / Overview / Problem / Solution / Architecture / Features / Technology / Roadmap / FAQ / CTA. PRODUCT_DESIGN_GUIDELINES (the most-specific document, but **not** on the authoritative list) says Hero / Overview / Key Benefits / Feature Showcase / Dashboard / Architecture / Tech Stack / Use Cases / Roadmap / FAQ / CTA. **The two tie-break rules point in opposite directions — which is exactly why this is the owner's and not ours.** Any answer must be a superset of the 6-section minimum PART9 and DESIGN_QA_CHECKLIST independently agree on: Overview, Features, Technology, Roadmap, FAQ, CTA. Blocks Phase 4 (11–15 days). One note for the owner: Problem/Solution look like case-study furniture that leaked — PART4's Case Study Preview is exactly *"Problem / Solution / Architecture / Stack / CTA"*.
- **OQ-2 — Footer columns: confirm four.** **Four** (Company / Products / Resources / Legal) per PART3 (*"Four-column layout."*) + FIGMA_BLUEPRINT + CONTENT_DATABASE_TEMPLATE, vs. **five** (adds Services) per PART5. **Recommend four, with `/services` in the Company column.** PART4 says *"Contains"*, not *"Columns"*, and its list includes Social — which PART5 and FIGMA both place in the bottom row, not as a column. PART4's list is therefore demonstrably a **membership** list, and the five-column camp is **PART5 alone**. A Services column would also be six anchor links into a single route (PART5: *"Services Page — One page only."*). This is *"confirm this, here's the answer"* — a 30-second yes — not an open question. The footer is data-driven from `navigation.ts` regardless, so a reversal is a content edit.

---

## 27. Potential risks

| # | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| **R1** | **Design token VALUES do not exist.** Across PART3, PART10, DESIGN_TOKEN_REFERENCE and TAILWIND_THEME_BLUEPRINT: typography scale — 10 names in three docs, **zero values** (PART10 says *"Each size must define: font-size / line-height / letter-spacing / weight"* and supplies not one number); radius — 6 names, zero values; shadows — 3, zero; z-index — 6, zero; status colors — 3, zero (yet DESIGN_QA gates on *"✓ Status colors correct"*); container narrow/wide — zero. Only 6 light + 6 dark colors have values. **And no document defines an inverse token set**, though PART3 mandates a *"Full-width dark band"* as a required pattern and FIGMA puts the Careers CTA in one. | **Certain** (verified) | **Critical.** Tokens are a Phase 0 deliverable and Phase 1 builds every primitive on them. This is the project's critical path. | **This is a design task, not a fact-finding task: it needs a DESIGNER for ~1 day, not an owner for an email.** Do not send it to the owner as a question — send it to a designer as a brief. Publish one canonical token list *with values* before Phase 0 closes; make DESIGN_TOKEN_REFERENCE conform to PART10 (the titled *"Design Tokens & UI Specification"*). Add `--bg-inverse`, `--ink-inverse`, `--ink-inverse-muted`, `--line-inverse`, `--focus-ring-inverse` — the dark band is inverted in **both** themes and no token expresses that. Also add `--accent-ink` (dark-mode white-on-`#3B82F6` is 3.68:1, an AA failure) and `--line-interactive` (`--line` is 1.18:1 light / 1.72:1 dark, failing WCAG 1.4.11's 3:1 for control boundaries). Pin resolved hex literally in `:root`/`.dark` with a `/* slate-200 */` provenance comment — Tailwind v4 ships its palette in OKLCH and bare `slate-*` references would drift from every ratio verified in this audit. |
| **R2** | **"No stock imagery / no AI artwork / code-built visuals only" makes every visual bespoke engineering.** PART2, PART3, PART7, PART9, PART10 and PRODUCT_DESIGN_GUIDELINES all state it. **This is the single largest effort sink in the project.** | **Certain** (it is the spec) | **22–32 days ≈ 30% of the total.** Ecosystem visualization 3–4d · 3× dashboard previews 6–9d · 3× architecture diagrams 3–4.5d · 2× case-study visuals 2–3d · 6× service-group visuals 4–6d · process timeline 1.5–2d · OG image 0.5–1d · empty-state SVGs 1–2d · icon set 0.5d | **Build two kits in Phase 1, as first-class design-system components, not as page decoration in Phases 3–5.** (a) A `DashboardPreview` kit — chrome, sidebar, table, stat tile, chart — and compose all three product previews from it (PART4 already mandates *"Reusable blocks"*; PART10 *"Reusable components. Do not hardcode product screenshots."*). (b) Share the **node/connector CSS** between `ArchitectureDiagram` and `EcosystemVisualization` rather than forcing a common `Diagram` primitive — §12.9's ecosystem geometry (percentage-space, axis-aligned, `preserveAspectRatio="none"`) is not obviously factorable with the three product architecture diagrams, and a premature abstraction across them would cost more than it saves. Composing the previews from one kit and sharing the diagram CSS is roughly **half** the cost of authoring the visuals as one-offs. **If the kit is not built, this line item doubles** — i.e. the honest upper bound moves from ~103 days toward ~125, and the range in §26 no longer holds. Two further constraints on the ecosystem graphic: animate connectors with `transform: scale()` + `transform-box: fill-box`, **never `stroke-dashoffset`** (PART7: *"Animate Only: opacity, transform"*); and lock connector geometry to percentage coordinates + `preserveAspectRatio="none"` + `vector-effect="non-scaling-stroke"` so no JS measurement is needed and it stays a Server Component. |
| **R3** | **The honesty constraint collides with marketing pages that conventionally lean on social proof.** The spec is internally consistent and admirable here — PART5 *"No fake metrics. Use engineering principles"*; PART11 bans *"Cutting-edge / Revolutionary / World-class / Best-in-class"* — but it collides with itself in one place: **PART5 requires each case study to have an "Outcome" section**, and outcomes are conventionally quantified. No document supplies a single verifiable number, client, logo or testimonial. Dashboard previews compound it: they render stat values and chart series that are necessarily invented, on a site that says *"No fake metrics."* | **High** — the pressure to fill a visibly empty `## Outcome` heading is exactly how invented figures get written | **Severe and asymmetric.** A fabricated metric on a marketing site is a credibility event that no Lighthouse score offsets. | Write Outcome **qualitatively and verifiably**, drawn only from PART5's own highlight lists (*"deployed to multi-tenant production; handles milk collection, SNF/FAT analytics, accounting, inventory and payments"*) — **or** obtain real figures from the owner. **The site's differentiator is the ecosystem visualization and the three real, named products. That *is* the proof.** Do not backfill with a "trusted by" strip. For dashboard previews: keep sample data obviously illustrative, `aria-hidden` the mock UI with an `sr-only` `<figcaption>` describing it as a preview, and **never let a preview number appear in marketing copy**; get owner sign-off on the sample values at PART14's *"Product information reviewed"* step. Ban `aggregateRating` and `review` from `src/types/json-ld.ts` entirely, so a plausible-looking rating cannot be typed into existence when the Rich Results Test warns that `SoftwareApplication` is missing `offers` — record that warning in PROGRESS.md as a **permanent accepted state**. Never emit a placeholder `JobPosting`. Anything unverifiable is omitted cleanly per MASTER_PROMPT and recorded in PROGRESS.md. |
| **R4** | **Design quality is a design problem, not a code problem — and no Figma file exists.** The bar implied by *"Premium SaaS aesthetic"*, *"Never introduce one-off styles"* and PART9's *"The IndieSoft website should reflect the same engineering standards expected from the products it represents"* is Stripe/Vercel/Linear polish. `FIGMA_BLUEPRINT.md` says outright that it is a **pre-design** artifact: *"It serves as the bridge between the engineering specification and a **future** Figma file"*, and its own Handoff Checklist gates on *"✓ Copy approved / ✓ Brand assets prepared / ✓ Logo variants available"* — **none of which are satisfied.** | **High.** Designing in code at that bar without a visual pass reliably produces rework. | **Two rounds of rework across Phases 3–5** — the three most expensive phases in the project (29–39 days). | **Insert a 5–8 day design spike before Phase 3**: the hero, one product detail page and one service group at final fidelity, reviewed against DESIGN_QA_CHECKLIST. That is cheaper than re-cutting 8 homepage sections plus 3 product pages. **Do not pretend the blueprint is a design** — it says it isn't. If the spike is not funded, that is a legitimate call, but budget an explicit rework contingency on Phases 3–5 and **record the decision in DESIGN.md** so it is a choice rather than a surprise. [OWNER INPUT REQUIRED] — brand assets and logo variants; the handoff checklist cannot be satisfied without them, and Phase 9's OG image, favicon and PWA icons all block on the logo. |
| **R5** | **Tailwind v4-vs-v3 churn.** **No document names a Tailwind version.** v4 is CSS-first (`@theme`); v3 uses `tailwind.config.ts`. TAILWIND_THEME_BLUEPRINT says *"# Dark Mode — Use **class** strategy"* — a v3 idiom that v4 handles via a custom variant. PART10 says *"Map Tailwind utilities to these tokens"* without saying how. | **Medium.** The default reflex is to take whatever `create-next-app` gives you and discover the mismatch at Phase 1. | **High.** The token layer is a Phase 0 artifact every downstream phase depends on. Choosing wrong means re-authoring the foundation. | **Decide in Phase 0, pin exactly (`tailwindcss@4.3.2` — REPOSITORY_BOOTSTRAP: *"Pin package versions. Do not use 'latest'"*), record as an ADR** (PART8: *"Architecture decisions should be recorded"*). **Build the CSS variables first, map utilities second** — both token documents describe a semantic CSS-variable layer with Tailwind mapped on top, and that indirection is precisely what makes the choice survivable either way. Three v4-specific actions: (a) **do not set `--spacing`** — enumerate `--spacing-0`…`--spacing-32` explicitly in `@theme`, which disables dynamic generation and turns PART10's *"No arbitrary spacing values"* into a **build-time guarantee** rather than a review convention (this is the strongest argument for v4); (b) v4 has no `--z-*` or `--duration-*` namespace, so define those as plain CSS variables + `@utility` wrappers (~10 lines) or developers will reach for the `z-[1200]` that PART10 bans; (c) satisfy TAILWIND_THEME_BLUEPRINT's *"Prefer reusable component classes"* with React primitives, not `@apply` — v4 requires an `@reference` directive for `@apply` outside the entry file and teams hit it as a confusing build error. **This is an engineering call. Do not send it to the owner.** |
| **R6** | **Next 15 + React 19 maturity.** `next-themes` + React 19 + RSC is the classic hydration-mismatch surface, and the spec has zero tolerance: MASTER_PROMPT *"Zero hydration warnings"*; PART7 *"Server-rendered HTML must match client HTML"*. Compounding: `next@16.2.10` is npm's current default while the spec mandates 15, and `typescript@7.0.2` exists but is a brand-new native port. | **Medium.** The failure is silent in dev and loud in production. | **Medium–high.** A production hydration error is a release blocker under MASTER_PROMPT's absolute wording. | Pin **`next@15.5.20`** (spec mandates 15; do not take npm's 16 default) / **`react@19.2.7`** / **`typescript@5.9.3`** (not 7.0.2 — too new for a ten-year bet) / **`next-themes@0.4.6`** / **`lucide-react@1.24.0`**, all exact. **Prove the theme provider in Phase 0** — *"Theme loads"* is already an exit criterion; make "no flash, no mismatch" explicit. `suppressHydrationWarning` on `<html>`; confine `useMounted` to the theme toggle, which is the **only** exemption PART7 grants (*"Theme toggle alone may wait for mount"*, and it explicitly bans *"gate whole pages behind mounted state"*). **Never `if (!mounted) return null`** — that violates PART7's "render different trees on mount" *and* pops a 44×44 button into the navbar after hydration, i.e. CLS on every route in the most visible position; render the button at final dimensions with a stable `aria-label` and the icon `aria-hidden` + `visibility: hidden`. **Framer Motion is dropped** (settled), which removes the largest client-only surface from this risk outright. |
| **R7** | **Owner-blocked facts stall Phases 6, 7 and 9.** Phase 6 needs real job openings; Phase 7 needs contact details, legal entity and jurisdiction; **Phase 9 needs the canonical domain and the logo — and its blocker reaches back to day one**, because PART6 says canonicals are *"Generated from SITE.url only. Never hardcode domains"* and `src/lib/site.ts` is a **Phase 0** deliverable. The honesty rule forbids inventing any of them. | **High.** 76 of the 98 identified gaps cannot be honestly invented. | **~15% of the schedule** (§26.2), and a hard block on Phase 9 and Phase 12 regardless of how much engineering is done. | **Issue a one-page fact-gathering questionnaire at Phase 0** — it has a 3-month lead time before the phases that consume it, and that lead time is the entire mitigation. Unblock Phase 0 itself with `NEXT_PUBLIC_SITE_URL` (PART13) plus a documented placeholder in `.env.example`, but **recognise this does not unblock Phase 9 or 12** — and make `resolveSiteUrl()` **throw** when `NODE_ENV === 'production'` and the var is missing, because Next otherwise silently defaults `metadataBase` to `http://localhost:3000` and ships localhost canonicals, OG URLs and sitemap entries to production with only a warning. Where facts never arrive: `/careers` ships with an honest empty state (PART10's Empty State + PART11's *"Explain why. Suggest the next action."* — e.g. *"No open positions right now. Tell us what you'd want to build."* → `/contact`) and `/careers/[slug]` is deferred, generating zero pages, which is valid — **verify the route builds cleanly against an empty dataset**; sitemap careers entries are driven from `careerRepository.getAll()` so an empty repo yields no URLs. Legal routes and the Legal column are omitted cleanly. **Every deferral recorded in PROGRESS.md with a named reason** — MASTER_PROMPT: *"Omit it cleanly. Document the reason."* **Crucially: because the specs are LLM-generated scaffolding (PART1 line 145), absence is not deliberate deferral. Ask; do not infer.** |
| **R8** | **The layout-variety rule constrains Phase 3–5 design.** DESIGN_QA_CHECKLIST: *"✓ No repeated layouts more than twice"* — a bare bullet with unstated scope. **And PART3's own Design Review Checklist says *"✓ No repeated layouts"* with no qualifier at all** — the *stricter* phrasing sits in the *higher-authority* document (PART3 is on MASTER_PROMPT's authoritative list; DESIGN_QA is not). | **Certain** — the rule is a release gate | **~20 days**, and it is the difference between two readings of one bullet. | Adopt the **page-scoped** reading — the rule lives under *"# Page Review — For every page verify"* — and read DESIGN_QA's *"more than twice"* as a quantified refinement of PART3, i.e. hierarchy, not conflict. **Record it in DESIGN.md as an ADR.** The site-wide reading is self-defeating: three product pages share one detail template (three uses), which PRODUCT_DESIGN_GUIDELINES explicitly *requires* (*"must retain: Typography, Layout, Components"*), and ~85 section instances at ≤2 uses would demand ≥40 distinct layouts — contradicting PART10's *"Every new UI element should look like it has always belonged to the IndieSoft design system."* Even page-scoped it bites: the homepage's 8 sections need ≥4 distinct layouts, `/about`'s 8 need ≥4, product detail's need ≥6, and PART3 supplies only **7** named patterns (Hero split, Editorial two-column, Product showcase, Full-width dark band, Alternating content blocks, Timeline, CTA banner) — so more must be invented. **This is already priced into the Phase 3/4 estimates.** Where it collides with FIGMA's *"6 service groups in alternating split layouts"* (3 uses per mirrored variant), **FIGMA wins as the most specific document for that screen** — which itself demonstrates the rule cannot be applied literally. Treat it as a variety constraint, not a reuse ban: interleave `AlternatingSection`, `EditorialTwoColumn` and `Timeline` between `FeatureGrid` sections rather than forking the component. **Raise the scope question with the owner (OQ-6): one line, ~20 days.** |
| **R9** | **Spec surface area.** 27 documents, ~4,900 lines, no normative index, no stated precedence between the numbered PARTs and the auxiliary docs. The footer is specified in five places, product-page sections in three, spacing tokens in two that disagree on units. PART12 supplies the only tie-break (*"If requirements conflict, follow the master specification"*), which resolves auxiliary-vs-PART but **not** PART-vs-PART — exactly the footer conflict. | **Certain** | **Medium, continuous.** Every ambiguity gets re-litigated at every touch, and reviewers eventually stop reading the checklists. | **Adopt the written precedence ladder (ADR-000) as a Phase 0 deliverable** (PART8: *"Architecture decisions should be recorded"*), exactly as stated at the head of this plan: (1) PART1–PART8 (authoritative by MASTER_PROMPT's numbered list); (2) MASTER_PROMPT (defers to 1); (3) PART9–PART14 (undeclared authority; authoritative-by-subject where they don't contradict 1); (4) auxiliary docs (most-specific-by-subject; never override 1); (5) PART-vs-PART at equal specificity → **owner**. Then land the **errata PR**: endpoints → `/api/v1/*`; 400ms permitted; spacing units; elevation mapping (`surface`→none, `raised`→sm, `overlay`→md, `modal`→lg, which satisfies PART3's *"Three presets only"* exactly and makes DESIGN_TOKEN_REFERENCE's four names **roles**, not a fourth shadow); container = **1152px** (FIGMA's *"Max width: 1200px (max-w-6xl)"* is an arithmetic error, 3–1 against); CTA sentence case; PART2's client list; PART5's footer word *"Columns"*; GITHUB_ISSUE_TEMPLATES' 10→13 milestone mapping; PART1's stack list (remove Framer Motion). **Land the contact-response and legal-routes errata before Phases 7 and 9 or they cost rework.** |
| **R10** | **Client-component creep.** PART2 names five client components; PART3/PART4 requirements silently add four more (navbar active link, scroll-aware header, FAQ accordion, scroll progress) plus `error.tsx`. Left unmanaged, Navbar and every FAQ section become client subtrees and drag `src/content` into the browser bundle. | **High** — it is the path of least resistance | **High.** Breaks PART6's *"Avoid unnecessary JavaScript"* and the Performance ≥90 budget, and the regression is invisible until Phase 11. | Split `Navbar` into a **server** parent with client leaves (`StickyHeader` — scroll only, server `children`; `NavLinks` — `usePathname`; `MobileDrawer`). FAQ is native `<details>` and stays **server**. AnchorNav is plain anchors and is **not a component at all**. Add `import 'server-only'` to `product.mock.ts`, `blog.mock.ts` and the career read paths, and keep `contact.mock.ts` + `CareerRepository.apply` free of content imports so forms can call them. Add an ESLint `no-restricted-imports` rule barring `components/**` from importing `lib/repositories/*` (only `app/**` may consume reads) and barring `src/utils` from importing `src/lib`, `src/content` or `next`. Ban `"use client"` in `app/**/page.tsx` and `app/**/layout.tsx` per PART2's *"Avoid client page wrappers"*. **Record per-route First Load JS in PROGRESS.md at every gate**, so a regression is attributable to a single phase. |
| **R12** | **`next/image` has zero subjects, and a release gate depends on it.** MASTER_PROMPT and PART1 list it in the stack; PART6 has an "Image Strategy" section (*"Use next/image everywhere"*); **DESIGN_QA gates release on "✓ next/image used"**. But PART2/PART3/PART9/PART10 mandate that every visual is code-built SVG/CSS. The only rasters in the project are the PWA icons (referenced from `manifest.ts` **by URL**, not through `next/image`) and the OG image (generated by `ImageResponse`, not `next/image`). The logo is SVG. **The count is zero.** | **Certain** (verified against the visual inventory) | **Low, but nasty.** Phase 11/12 stalls on a checkbox that cannot be ticked — **or, far worse, someone introduces a raster image to tick it.** | Not a conflict — *"use X everywhere [there are images]"* is vacuously satisfied by having none. **Mark the gate N/A in DESIGN.md with a one-line justification.** Keep `next/image` unused (it ships with Next anyway; there is nothing to uninstall). Revisit only if a PNG ever lands inside a page. **Do not introduce a raster to satisfy a checkbox** — that inverts the entire visual strategy of the spec to tick a box. One genuine upside worth recording: with no hero raster anywhere, **the LCP element is text on essentially every route**, which is a real structural advantage for the LCP <2.5s budget. |
| **R13** | **A strict CSP silently strips all JSON-LD.** PART14 recommends a CSP; PART6 requires inline JSON-LD (*"Create reusable JsonLd component"*) and *"Prepare CSP-friendly architecture"*. A strict `script-src` blocks inline `<script>` — including `type="application/ld+json"` — and `next-themes`' pre-hydration inline script needs a nonce or `unsafe-inline`. **The failure appears only after the header lands, never in dev.** | **Medium** | **High.** Silently breaks PART14's *"✓ JSON-LD validated"* in production, after sign-off. | **Plan a nonce-based `script-src` via middleware from the start rather than retrofitting** — PART6 already asks for a CSP-friendly architecture. Budget the work in **Phase 12**, not at discovery. **Verify structured data after the header lands** (PART14: *"Review headers after deployment"*), not before. |
| **R14** | **The `(marketing)` route group is a one-way door.** If someone later reads PART2's tree as *"nest everything in `(marketing)`"*, every route folder moves and every import path churns. | **Low, once documented** | **High if it happens mid-project** | **Record the omission as ADR-001 in DESIGN.md before Phase 0 closes**, quoting PART2's sibling listing and REPOSITORY_BOOTSTRAP_CHECKLIST's group-free skeleton. The group is dead as drawn (an empty sibling of real segments), and the obvious repair — adding `app/(marketing)/page.tsx` while `app/page.tsx` exists — is a **hard build failure** (two files resolving to `/`). No document ever describes a marketing-specific layout. **State the single revisit trigger:** `/dev/kitchen-sink` needing chrome-free rendering, which is then solved with `app/(site)/` + `app/(dev)/`, **not** a retrofit of `(marketing)`. |
| **R15** | **Lighthouse a11y ≥95 is achievable with essentially zero real keyboard support.** Automated tooling cannot detect a broken focus trap, missing focus restoration, illogical focus order, or a skip link hidden behind the sticky navbar — all of which PART10 and PART14 explicitly require to work. | **High** — hitting the documented budget *feels* like passing | **High.** The team ships a drawer that strands keyboard users while reporting a green score. | **Treat ≥95 as necessary, not sufficient, and write that into the Phase 10 exit criteria.** Phase 10 must include a manual pass: keyboard-only across every route; one NVDA/VoiceOver pass over `/`, `/contact` and `/products/dairy360`; explicit verification of drawer focus trap + Escape + focus restoration; skip-link target verified with `scroll-margin-top` accounting for the sticky navbar. Related and automated-tool-invisible: the navbar is *"transparent → solid on scroll"* (PART3), so while transparent its link text sits over whatever scrolls beneath it and its contrast ratio is **undefined** — keep the hero's top ~80px a flat token background, never the ecosystem SVG's lines, and verify contrast at 320/375/768 at several scroll offsets at the Phase 2 gate. |
| **R16** | **The blog has no rendering strategy and every obvious answer violates a rule.** Rendering 400–600 word articles with diagrams needs either a markdown/MDX library — against PART6 *"No heavy libraries"*, PART7 *"Avoid heavy dependencies"* and PART9's five-question dependency gate — or `dangerouslySetInnerHTML`, against PART6's *"No dangerouslySetInnerHTML unless audited"*. **MDX is the natural answer and appears in none of the 27 documents.** | **Certain** at Phase 8 | **Medium.** Discovered at Phase 8, it is a dependency argument at the worst possible moment. | **Decide before Phase 8 and record as an ADR.** [ENGINEERING DECISION] With only three launch articles, author posts as **typed structured content in `posts.ts`** — arrays of typed blocks rendered by React components. Zero dependencies, no parser, no sanitisation, no `dangerouslySetInnerHTML`; it satisfies PART2's content layer; it keeps diagrams as real SVG components per PART9's media standards; and it makes PART4's *"Table of Contents (future-ready)"* trivial because headings are already structured data. Revisit only if the article count grows past ~10, at which point MDX is a defensible ADR rather than a reflex. |

---

## 28. Future Express integration points

PART13 is the contract document — *"This document defines the contracts between the frontend and the future backend"* — and it governs this section entirely. **PART13 wins on endpoints over PART6's and PART8's unversioned paths** (`/api/contact`, `/api/blog`): PART13 is unambiguously the most specific document and explicitly mandates *"Versioned (`/api/v1`)"*. There is **no v1 runtime impact**, because PART6 mandates a mock async action and no real endpoint ships in v1 — but `INTEGRATION.md` will contradict itself if written from PART6, so it must be written from PART13 and must **explicitly mark PART6's and PART8's paths as superseded**. The errata PR corrects PART6 and PART8 so the documents agree.

### 28.1 The exact contracts

| Method | Path | Request | Response `data` | Notes |
|---|---|---|---|---|
| `POST` | `/api/v1/contact` | `name`, `email`, `company`, `subject`, `message` | — (`success` + `message` only) | PART13 "## Contact". `subject` maps to PART5's contact-form `Select` (Sales / Support / Careers / General). |
| `GET` | `/api/v1/careers` | `page`, `limit`, `sort`, `search`, `category`, `status` | `Career[]` | |
| `GET` | `/api/v1/careers/:slug` | — | `Career` | 404 when absent. |
| `POST` | `/api/v1/careers/:slug/apply` | `name`, `email`, `phone`, `portfolio`, `resume`, `coverLetter` | — | **Multipart upload.** The job is identified by `:slug` **in the path** — there is no `jobId` field. |
| `GET` | `/api/v1/products` | — | `Product[]` | |
| `GET` | `/api/v1/products/:slug` | — | `Product` | Future: `GET /api/v1/products/:slug/changelog` — reserve nothing in v1. |
| `GET` | `/api/v1/posts` | `page`, `limit`, `sort`, `search`, `category` | `BlogPost[]` | **`/posts`, not `/blog`** — PART8's `GET /api/blog` is superseded. |
| `GET` | `/api/v1/posts/:slug` | — | `BlogPost` | |

**The apply payload has a user-visible consequence that must be surfaced, not absorbed.** PART13 says *"Mirror validation on frontend"*, and its payload adds `phone` and drops `jobId`. PART6's payload (`jobId / name / email / resume / coverLetter / portfolio`) has neither. So the **rendered apply form gains a phone field** — a visible UI change driven by a backend document, not by any content or UI spec. This is **settled, not escalated**: PART13 is the contract document and it wins on endpoints and payloads. The point worth recording is architectural, and it belongs in INTEGRATION.md — a backend document reached through the repository seam and changed a UI surface, which is the one direction the seam does not insulate.

**Error codes** (PART13 "# Error Codes"): 400 Validation · 401 Unauthorized · 403 Forbidden · 404 Not Found · 409 Conflict · 422 Unprocessable Entity · 500 Internal Server Error.

### 28.2 The repository-interface seam: what swaps, what must not change

PART13's architecture, verbatim:

```
Frontend → Repository Interface → API Client → Express REST API → Service Layer → Prisma ORM → PostgreSQL
```

PART13's rule, verbatim: *"Replace repository implementations—not UI components."* / *"UI imports interfaces only."* / *"The backend should be replaceable without redesigning the frontend."*

**What swaps** — exactly one file per repository:

| Interface | v1 implementation | Future implementation |
|---|---|---|
| `ProductRepository` | `src/lib/repositories/product.mock.ts` (reads `src/content/products.ts`) | `product.api.ts` → `GET /api/v1/products`, `GET /api/v1/products/:slug` |
| `CareerRepository` | `career.mock.ts` | `career.api.ts` → `GET /api/v1/careers`, `/:slug`, `POST /:slug/apply` |
| `BlogRepository` | `blog.mock.ts` | `blog.api.ts` → `GET /api/v1/posts`, `/:slug` |
| `ContactRepository` | `contact.mock.ts` (mock async action per PART6) | `contact.api.ts` → `POST /api/v1/contact` |

**What must NOT change** — the interfaces, and therefore every call site:

```ts
// src/types/repositories.ts — the seam. This file does not change when Express lands.
export interface ProductRepository {
  getAll(): Promise<Product[]>;
  getBySlug(slug: string): Promise<Product | null>;
}

export interface BlogRepository {
  getAll(): Promise<BlogPost[]>;
  getBySlug(slug: string): Promise<BlogPost | null>;
  getRelated(slug: string, limit: number): Promise<BlogPost[]>;   // PART4 "Related Posts"
}

export interface CareerRepository {
  getAll(): Promise<Career[]>;
  getBySlug(slug: string): Promise<Career | null>;
  apply(slug: string, input: ApplicationInput): Promise<SubmissionResult>;
}

export interface ContactRepository {
  submit(input: ContactInput): Promise<SubmissionResult>;
}
```

Method names are settled as **`getAll()` / `getBySlug()`** (matching PART2's own `MockProductRepository` framing), plus `getRelated(slug, limit)` on `BlogRepository` only.

Every method is **already `async` in v1**, reading from a synchronous content module. That is deliberate: it is what makes PART13's *"✓ UI unchanged"* achievable, because the call sites already `await`. A synchronous v1 interface would force every consumer to change when the API lands — which is exactly the redesign PART13's Final Principle forbids.

Three enforcement points, because the seam is only as good as the discipline around it:

1. `import 'server-only'` at the top of `product.mock.ts`, `blog.mock.ts` and the career **read** paths. Read repositories import `src/content`; if a client component ever imports one, the entire content layer is bundled to the browser and the abstraction silently becomes a client dependency.
2. `contact.mock.ts` and `CareerRepository.apply` stay **free of content imports**, so forms can call them.
3. ESLint `no-restricted-imports`: `components/**` may not import `lib/repositories/*`. Only `app/**` consumes reads.

PART13's own Integration Checklist is the acceptance criteria for the swap, and item 2 is the one people skip: *"✓ Mock implementations removed only after API parity."*

### 28.3 Wire vs. domain, and where the mapping lives

**This is not a conflict, and INTEGRATION.md must say so in as many words**, because it looks like one and has already been mistaken for one.

- **PART6 types the DOMAIN value the UI consumes**, verbatim: `{ ok: boolean, message: string }`.
- **PART13 defines the WIRE envelope**: `{ success, message, data }` on success, `{ success, message, errors[] }` on error, with `errors[]` elements shaped `{ field, message }`.
- **PART13's own architecture diagram already places the `API Client` layer between the Repository Interface and Express.** That is where the mapping lives. It is not a new layer invented by this plan; it is the layer PART13 drew.

```ts
// src/types/api.ts — the domain contract. Components import this.
export interface FieldError { field: string; message: string }
export interface SubmissionResult {
  ok: boolean;
  message: string;
  errors?: FieldError[];
}

// src/lib/api/envelope.ts — the wire shape. NEVER imported outside src/lib/api.
interface WireEnvelope<T> {
  success: boolean;
  message: string;
  data?: T;
  errors?: FieldError[];
}

export function toSubmissionResult(wire: WireEnvelope<unknown>): SubmissionResult {
  return {
    ok: wire.success,
    message: wire.message,
    ...(wire.errors?.length ? { errors: wire.errors } : {}),
  };
}
```

The optional `errors?: FieldError[]` is the single addition to PART6's literal two-field shape, and it is required **today, in v1, with no backend at all**: client-side validation must produce field errors for PART4's Form Field → Error slot and PART7's *"Announce errors"*. Adopting PART13's `{ field, message }` element verbatim **is** PART13's *"Mirror validation on frontend"* — and it means the eventual wire-to-domain mapping is a **rename, not a redesign**.

### 28.4 The residual seam — document it in INTEGRATION.md, do not solve it now

PART6's `{ ok, message }` has no slot for a server-originated per-field error. In v1 this is **inert**: every field error comes from client-side validation and lives in local component state; nothing crosses a network boundary. But a **future 422 carrying field errors the client did not catch** — a uniqueness violation, a server-side rule the client cannot know — has nowhere to go in a two-field shape. The choices at that point are (a) deviate from PART6's literal shape, or (b) collapse field errors into the flat `message`, losing the field binding and therefore the ability to focus the offending input.

Adding `errors?: FieldError[]` now (§28.3) is what pre-empts that: the slot exists, it is typed, and it is already populated by client validation, so the v2 change is a mapping function rather than a UI change. **But the tension is real and must be written down**, under PART6's required *"Possible errors"* heading in `INTEGRATION.md`, so that the v2 decision is deliberate rather than discovered. PART6 already requires `INTEGRATION.md`; this is what it is for.

### 28.5 Pagination, filtering, uploads and auth

**Pagination** (PART13 "# Pagination") — the envelope, verbatim:

```json
{ "page": 1, "limit": 10, "total": 120, "pages": 12 }
```

**Filtering** (PART13 "# Filtering") — supported params: `page`, `limit`, `sort`, `search`, `category`, `status`.

**Neither is implemented in v1**, and neither should be. PART13's filtering applies to `GET /api/v1/posts` (*"Filtering / Category / Search / Pagination"*) and `GET /api/v1/careers`. With three launch articles and a careers list that may legitimately be empty at launch, building pagination in v1 is precisely the speculative abstraction PART9 rejects (*"Avoid speculative abstractions"*), and FIGMA_BLUEPRINT already says *"Filters reserved for future"* on the products listing. **Read "future-ready" as structural, not visual: ship the types and the data shape, render no dead UI.** Concretely: `BlogRepository.getAll()` returns the full list in v1; a future `getPage(query: PostQuery): Promise<Paged<BlogPost>>` is an **additive** interface change when the backend lands, and additive changes leave existing call sites untouched. Do **not** build a `Pagination` component, a filter bar, or a TOC placeholder in v1 — MASTER_PROMPT forbids placeholders and PART14 gates on *"✓ No dead code"*.

**File uploads.** `POST /api/v1/careers/:slug/apply` is **multipart**. PART13's future work — object storage, signed URLs, virus scanning, file-size validation — is **entirely backend**. The v1 frontend renders the file input and mirrors validation; it uploads nothing, because PART6 makes the apply flow a mock async action. **[OWNER INPUT REQUIRED]** — accepted resume file types and maximum size, if the form is to validate them honestly rather than accept anything.

**Authentication is explicitly out of scope for v1.** PART13 "# Authentication": *"Not required in v1. Reserve middleware layer for future admin dashboard."* **"Reserve" is a backend instruction, not a frontend one.** Build no auth surface: no login route, no session handling, no token storage, no auth-shaped abstraction in the repositories. `JWT_SECRET` and `SMTP_*` are marked `(future)` in PART13's own environment-variable list and do not belong in `.env.example`. The only environment variable the v1 frontend needs is **`NEXT_PUBLIC_SITE_URL`**, and it is a Phase 0 deliverable with a Phase 9 blocker on it (§27 R7).

**Future CMS.** PART13 reserves `ContentRepository` and `MediaRepository` to *"Replace `src/content` without changing UI."* The repository seam built in Phase 0 is the same seam that makes that possible — which is the strongest argument, beyond the backend, for why the interfaces cannot wait until they are needed.

---

---

## 29. ADR index

Every architecture decision this plan records. These live in **DESIGN.md** per PART8: *"Architecture decisions should be recorded"*. The **Authority** column names what makes the decision ours to make under ADR-000 (§2).

| ADR | Decision | Status | Rationale | Authority under ADR-000 |
|---|---|---|---|---|
| **ADR-000** | **Document precedence ladder.** PART1–PART8 > MASTER_PROMPT > PART9–PART14 > auxiliary docs > owner. | **Accepted** | The corpus ranks nothing below PART8. MASTER_PROMPT lines 12–23 name PART1–PART8 as authoritative and no other document; "those documents" has one antecedent. Without a written ladder every arbitration is re-argued. Flips OQ-1; confirms OQ-3's textual premise. | Derived from MASTER_PROMPT lines 12–23. Phase 0 deliverable. |
| **ADR-001** | **No `app/(marketing)/` route group.** Flat `app/`. | **Accepted** | PART2 draws the group as an empty sibling of real segments: dead as drawn. The obvious repair — `app/(marketing)/page.tsx` alongside `app/page.tsx` — is a **hard build failure** (two files resolve to `/`). No document describes a marketing-specific layout; PART2, IMPLEMENTATION_ORDER Phase 2 and Milestone 3 all name exactly one "Root layout". REPOSITORY_BOOTSTRAP_CHECKLIST shows a flat `app/`. Route groups don't affect URLs, so PART1's route map is satisfied either way. | Engineering. PART2's tree is a *"Recommended Folder Structure"*, not normative, and cannot be implemented as drawn. |
| **ADR-002** | **No Framer Motion.** CSS `@keyframes` + a ~15-line IntersectionObserver `use-reveal` hook. | **Proposed** — pending OQ-3 | LCP: an FM hero ships `opacity: 0` in the SSR HTML and animates post-hydration → ~2.5–3.5s on Lighthouse mobile vs PART6's **< 2.5s** budget. ~34 kB gz vs ~10 kB headroom (ADR-008). All three PART7-sanctioned uses are trivially CSS. Zero components require it. PART7 says *"may"* — declining a permission violates nothing. | PART1/PART7 (rank 1) **permit** it; they do not require it. Declining is an engineering call. Owner sign-off sought only because MASTER_PROMPT's stack omits it. |
| **ADR-003** | **Hand-rolled `cn()`** in `src/utils/cn.ts` (~10 lines). Reject `clsx` **and** `tailwind-merge`. | **Accepted** | Both fail PART9's five-question dependency gate; `clsx` is ~10 lines of our own code, and `tailwind-merge` costs ~7 kB gz **in the client bundle** against ~10 kB of headroom. The real argument for merge is a correctness one — `className="px-8"` on a `px-4` Button is source-order roulette — but PART4's Component API Rules and PART10's *"Never introduce one-off styles"* mean that call **shouldn't exist**. The design-system answer is a `size` prop, not a library papering over an API violation. **Escape hatch:** if real conflict pain appears in Phase 1's kitchen sink, add `tailwind-merge` **alone** (never `clsx`) with its own ADR. | Engineering. No document mentions either package. PART6 *"No heavy libraries"*, PART7 *"Ship less JavaScript"*, PART12 *"Avoid: Heavy dependencies"*. |
| **ADR-004** | **FAQ accordion = native `<details>`/`<summary>`. Server Component.** | **Accepted** | The native disclosure exposes expanded/collapsed to assistive tech, satisfying PART4's *"Keyboard accessible. Uses aria-expanded. Animated with CSS."* by **intent**. PART9: *"Prefer built-in browser APIs"*. A `useState` accordion would make the FAQ a client component on `/contact` **and all three product pages**. Answers stay in the DOM, so FAQPage JSON-LD stays valid. | PART4 (rank 1) states the requirement; PART9 (rank 3) states the preference. Implementation choice is ours. |
| **ADR-005** | **Form controls in `components/forms/`**, not `ui/`. | **Accepted** | PART4 lists Input/Textarea/Select/Checkbox under *"# Form Components"* and **PART4's directory listing is the subject matter**. PART2's list is prose enumerating "reusable primitives" to make a different point (that primitives carry no business logic). Co-locates the controls with `FormField`, `FormStatus`, `ContactForm`, `ApplyForm`. **Contradicts nothing in PART2** — a `forms/` primitive is still a reusable primitive. | PART2 and PART4 both rank 1; PART4 is more specific on directory layout. |
| **ADR-006** | **JSON-LD via `src/utils/serialize-json-ld.ts`**, escaping `<`, `>`, `&`, U+2028, U+2029 to `\uXXXX`; rendered as `<script>` **children** by a Server `components/ui/json-ld.tsx`. **No `dangerouslySetInnerHTML`.** Hand-roll 6 interfaces in `src/types/json-ld.ts`; reject `schema-dts`. | **Accepted** | **This fixes a live bug, not a hypothetical.** React escapes text children (`&` → `&amp;`), and `<script>` is an HTML **raw-text** element, so the parser does **not** decode it back. Ship `"Cloud & DevOps"` naively and crawlers read `Cloud &amp; DevOps`. **That exact string is in our service list *and* in the `/services` meta description.** Escaping all five characters to `\uXXXX` neutralizes `</script>` breakout **and** leaves nothing for React to escape, making both render paths byte-identical. Verify in the kitchen sink: render `&` and `<`, view source, Rich Results Test. | Engineering. Satisfies PART6's *"Escape user content"* and *"No dangerouslySetInnerHTML unless audited"* by avoiding the API entirely. |
| **ADR-007** | **Tailwind CSS v4** (`tailwindcss@4.3.2`), pinned exact. | **Accepted** | Both token documents describe a **semantic CSS-variable layer with Tailwind mapped on top** — that indirection survives either major version, so the choice is low-risk and not the owner's. v4's CSS-first config is a better fit for a variable-led token layer. Build variables first, map utilities second. **Not an owner decision.** | Engineering. MASTER_PROMPT/PART1 say "Tailwind CSS" with no version. |
| **ADR-008** | **Per-route bundle budgets** (kB gz), enforced after each phase. | **Accepted** | **[ENGINEERING DECISION]** — no document contains a kB number, and PART6's *"Audit bundle size after each phase"* is otherwise unenforceable. The number matters because a stock Next 15 / React 19 baseline is ~85–90 kB gz: **the framework is ~90% of the budget**, leaving ~10 kB of headroom. That figure is the quantitative form of ADR-002 and ADR-003. **Do not send to the owner — they have no basis to improve it.** Revisit after the Phase 0 baseline measurement replaces the estimate with a real number. | Engineering. Invented value, justified above, recorded rather than assumed. |
| **ADR-009** | **`next/image` is N/A.** DESIGN_QA's *"✓ next/image used"* gate is marked N/A with a justification. | **Accepted** | **The site has zero raster images, by mandate.** PART2: *"No stock photography. No AI generated illustrations."*; PART3: *"Code-built product visuals"*, *"No screenshots."*; PART10: *"Build using SVG, CSS, HTML."*; PART9: *"Avoid: Stock photos."* The only rasters are PWA icons (referenced from `manifest.ts` by **URL**) and the OG image (generated by `ImageResponse`) — **neither passes through `next/image`.** The logo is SVG and must render as two CSS-toggled elements. **Not a conflict** — *"use next/image everywhere [there are images]"* is vacuously satisfied by having none. **Stated explicitly so nobody introduces a raster to tick a checkbox.** Revisit only if PNGs ever land in a page. *(Silver lining: no raster hero means the LCP element is text on every route — a real structural advantage, and the reason ADR-002 is winnable.)* | Engineering. PART6 mandates the tool; PART2/PART3/PART9/PART10 (three of them rank 1) remove every subject. |
| **ADR-010** | **`lib/` vs `utils/` boundary.** `utils/` = pure, imports nothing from `content`/`site`/`next`. `lib/` = project- and framework-aware. | **Accepted** | PART2's *"Site config only in lib/site.ts"* is a **single-source rule** (config lives in exactly one file), not a directory cap — the alternative reading makes PART2's own folder list incoherent. Enforceable as an ESLint `no-restricted-imports` rule, which is the point. | Engineering, resolving an ambiguity in PART2 (rank 1). |
| **ADR-011** | **Elevation mapping:** `surface`→none, `raised`→`shadow-sm`, `overlay`→`shadow-md`, `modal`→`shadow-lg`. | **Accepted** | PART3: *"Three presets only: Small / Medium / Large"* (exhaustive language). DESIGN_TOKEN_REFERENCE's four names are **roles, not a fourth shadow** — `surface` is elevation-zero. The mapping satisfies "three presets" **exactly**. Nowhere stated, so an implementer cannot currently know whether to emit `shadow-sm` or `--elevation-raised`. | PART3 (rank 1) wins on the count; DTR (rank 4) contributes vocabulary. Document the mapping → §7. |
| **ADR-012** | **Accordion animates `grid-template-rows: 0fr → 1fr`** — a documented deviation from PART7's *"Avoid animating: height"*. | **Accepted** | The rule exists to prevent layout thrash and CLS. **A shift within 500ms of a user interaction is excluded from CLS by definition**, so the accordion cannot harm the metric it is meant to protect. `grid-template-rows` is the only technique that animates to `auto` height without JS measurement. **Recorded as a deviation rather than silently violated** — that distinction is the whole point of ADR-012 existing. | PART7 is rank 1; we are deviating knowingly, with the metric definition as justification, and recording it per PART8. |
| **ADR-013** | **Copyright year:** render `© {foundedYear}–{buildYear}` from a **Server Component**. **Do not export `revalidate`.** | **Accepted** | Two real bugs exist here: a build-time-frozen year, and a client-side `new Date()` that produces a **hydration mismatch on New Year's Eve**. The tempting fix — `export const revalidate = 86400` — is **wrong**: `revalidate` is a **route-segment config**, not a component export. The footer lives in the root layout, so exporting it from `app/layout.tsx` applies ISR to **every route on the site**, colliding with PART6's *"Static pages where possible"* and with `output: 'export'` for the self-hosted/Netlify/Docker targets PART6 requires. Accept that the year advances on redeploy; PART14's *"Monthly: Content review"* catches the rollover. If a guaranteed year is wanted, that is an ISR decision with site-wide blast radius and needs its own ADR. **Depends on F12.** | Engineering. PART14 (rank 3) audits *"✓ Copyright year correct"* without specifying a mechanism. |
| **ADR-014** | **`manifest.theme_color` = `#F8FAFC`; `background_color` = `#F8FAFC`.** Not the accent. | **Accepted** | `viewport.themeColor` and `manifest.theme_color` **feed the same browser surface** — Chrome on Android reads the meta tag when present and the manifest otherwise. Setting the manifest to the accent (`#2563EB`) while the viewport declares the backgrounds produces an **address-bar tint that changes between first paint and installed-PWA launch**. PART1 is *"Light-first"*, so `#F8FAFC` (light bg) is the correct agreement point. Reserve the accent for the OG image and the UI. Cheap now, invisible-until-embarrassing later. | Engineering. PART6 (rank 1) requires both keys and names no token. |

**Also recorded in DESIGN.md but not ADR-numbered** (settled by the documents, not decided by us — listed so nobody re-opens them): repository methods `getAll()` / `getBySlug()` (+ `getRelated(slug, limit)` on `BlogRepository`); contact result `{ ok, message, errors?: FieldError[] }` with `FieldError = { field, message }`; `PageMetadata` (PART2's `Metadata` collides with `import type { Metadata } from 'next'`); `lib/metadata.ts` exporting `buildMetadata`, `lib/json-ld.ts`, `types/json-ld.ts`, `lib/url.ts` exporting `absoluteUrl`, `mobile-drawer.tsx`, `nav-links.tsx`, `ecosystem-visualization.tsx`, `products/preview/`; container `max-w-6xl` = 1152px; motion 400ms permitted; sentence-case CTAs; six ServiceGroups; four hooks (`use-mounted`, `use-scroll-progress`, `use-focus-trap`, `use-reveal`) and **no** `useTheme` (next-themes exports it) and **no** `useReducedMotion` (the CSS media query covers 100% of the inventory and a JS media-query read is a hydration hazard); AnchorNav as plain `<a href="#id">` + `scroll-margin-top` + `scroll-behavior: smooth`, zero JS, **no scroll-spy** — neither PART5 nor FIGMA asks for an active-section indicator; toolchain pinned exact per REPOSITORY_BOOTSTRAP_CHECKLIST's *"Do not use 'latest'"*: `next@15.5.20`, `react@19.2.7`, `react-dom@19.2.7`, `typescript@5.9.3`, `tailwindcss@4.3.2`, `next-themes@0.4.6`, `lucide-react@1.24.0`.

---

---

## Appendix A — Dissent register

Each section of this plan was drafted independently and then reconciled against a single set of rulings. Where a
drafter implemented a ruling but disagreed with it, or wanted a consequence on the record, the objection is kept
here rather than discarded. **None of these block Phase 0.** They are the arguments most likely to be re-opened in
six months, preserved so that they are re-opened with the reasoning intact rather than from scratch.

### §7 — errata

None. Every binding ruling is implemented as handed down.

Two notes offered as observations rather than objections, for the record:

1. **OQ-2's recommendation is right, and its rank-5 classification is what makes it the owner's.** The argument that PART4's *"Contains"* is a membership list is conclusive — it includes Social, which every document places in the bottom row. On the merits the five-column camp is PART5's single word "Columns". I record it as an owner confirmation only because PART3 and PART5 are both rank 1 and no rule mechanically arbitrates between them, which is exactly what ADR-000 rank 5 says to do. Presenting it as "confirm this" rather than "decide this" is the correct handling and I have done so.

2. **ADR-009 (`next/image` N/A) is the ruling most likely to be misread later**, because it reads as us declining a mandate from a rank-1 document. It is not: PART6 mandates the tool, and PART2/PART3/PART9/PART10 remove every subject the tool could act on. The gate is unsatisfiable because the site has no rasters *by mandate*, not because we chose not to use it. I have stated the reasoning at length in the ADR precisely so that a future reader who finds "✓ next/image used" unticked does not resolve it by adding a photograph.

### §8–§10 — repository structure, dependency graph, route tree

None on substance. Two implementation notes where I have followed a ruling whose edges I want on the record:

1. **`app/icon.svg` rather than `app/icon.tsx`.** The assignment names `icon.tsx`; I have shipped a static SVG and marked it an engineering decision. Generating a raster favicon through `ImageResponse` from a vector mark we already own is strictly worse output for strictly more build cost. If the intent was specifically the `ImageResponse` convention, this is a one-file change.
2. **`use-focus-trap` is written to be deleted.** The hooks ruling already flags "drop if `<dialog>` wins". I have kept it in the tree with an explicit delete condition rather than pre-empting the Phase 2 drawer spike, because native `showModal()` traps focus and handles Escape for free, and shipping a hand-rolled focus trap alongside an element that does it natively is the kind of thing that survives ten years by accident.

### §11–§13 — component tree, inventory, server/client

None. Two notes recorded for the record rather than as disagreements:

1. **`StickyHeader` and `ScrollProgress` are both scroll-position readers**, and the ruling lists `ScrollProgress`
   as a client leaf while not naming `StickyHeader` among the "genuine client leaves". I have kept `StickyHeader` in
   the client budget because PART3's *"transparent → solid on scroll"* cannot be satisfied without a scroll read on
   today's baseline, and I have flagged both as convertible when CSS scroll-driven animation lands. If the intent
   was that `StickyHeader` should not exist, the resolution is to drop PART3's transparent→solid transition, which
   is a design decision, not an engineering one.

2. **OQ-1 has zero component impact.** Both candidate section lists compose the same nine components; only order
   and two labels differ. This is worth telling the owner, because it means the decision does not block Phase 4 — the
   components can all be built before the answer arrives. I mention it only to size the question honestly, not to
   pre-empt it.

### §14–§15 — content architecture, type inventory

None on substance. Two notes recorded rather than acted on:

1. **`Product`'s optional block (§15.3) is a compromise I dislike.** It exists solely because OQ-1 is open, and optional fields on a content type are a smell — they say "some products render this section", which no document says. It is the right way to keep Phase 0's type layer shippable while an owner decision is outstanding, but the ADR must require deleting the losers once OQ-1 lands. If OQ-1 is still open when Phase 4 starts, that is a schedule risk, not a type-design question.
2. **The `CaseStudy` composition rule (§15.12) is mine, not a document's.** No spec says "derive the case study from the product". It follows from PART2's *"No duplicated logic"* applied to data rather than code, which is a slightly generous reading. If the owner's Dairy360 case study turns out to describe a different architecture than the Dairy360 product page does, the rule is wrong and the two should be independent. Cheap to reverse; worth stating that I chose it.

### §16–§18 — SEO, metadata, JSON-LD

None on the rulings themselves. Two notes for the record, neither a deviation:

1. **`FAQPage` on product pages** is emitted on my recommendation, not on a document's instruction (PART5's Product Detail names only `SoftwareApplication`). I believe it is right and PART6's content-type mapping supports it, but it is the one schema decision in §18 that is mine rather than the corpus's. If the owner declines, delete three `<FAQPage>` emissions and nothing else changes.
2. **The sitemap's three proposed priorities are near-worthless.** Google has stated publicly for years that it largely ignores `<priority>`. I am proposing them because PART6 explicitly specifies five of them and a sitemap with priorities on 5 routes and none on the other 8 is incoherent — completing the set costs nothing and is more defensible than either omitting or half-filling it. Nobody should spend a second arguing about 0.6 vs 0.5.

### §19–§22 — hydration, accessibility, performance, animation

None on substance. Two notes for the record, neither a deviation:

1. **The copyright ruling is right and I want the process consequence stated in the open.** Rendering `© {foundedYear}–{buildYear}` from a Server Component means that if the site is not redeployed between 1 January and the monthly content review, the footer is wrong — publicly, on the company's own marketing site — for up to 31 days. That is the correct trade against site-wide ISR and `output: 'export'`, and I have implemented it as ruled. But it is a real cost, not a free win, and PART14's monthly review is now a **load-bearing control** rather than hygiene. §19.1 names it as such.
2. **§20.1 recommends `<dialog>`, which takes the hook inventory from 4 to 3.** The ruling anticipates this (*"use-focus-trap (drop if `<dialog>` wins)"*), so this is compliance, not deviation — flagged only so the assembler reconciles the count with §24 rather than shipping both numbers.

### §23–§24 — utilities, hooks

I implement every binding ruling above without deviation. Two notes for the record.

**1. The `cn()` escape hatch is gated on the wrong detector.** ADR-003 permits adding `tailwind-merge` alone "if real conflict pain appears in Phase 1's kitchen sink." But the kitchen sink renders every primitive in its *default* configuration — it is precisely the place where no caller passes a conflicting `className`. Class conflicts appear at real call sites in Phases 3–8, by which point the hand-rolled `cn` is threaded through every component and the switch costs more than it did in Phase 1. I implement the hand-rolled `cn` as ruled, and I do not think the ruling is wrong — the design-system argument (a `size` prop, not a merge library) is correct. But I recommend a cheaper detector than "pain": an ESLint rule flagging any `className` prop passed to a design-system primitive whose value contains a spacing, sizing or color utility. That converts an invisible correctness bug into a lint error, which is the outcome `tailwind-merge` was being bought for, at zero bundle cost. This is additive to the ruling, not a deviation from it.

**2. `constants/motion.ts` currently has exactly one consumer.** With Framer Motion dropped, nothing at runtime reads a duration as a JS number — the file exists solely to feed the Tailwind config. By the strict reading of *"Avoid speculative abstractions"* it could collapse into the Tailwind theme. I keep it because four documents agree on the durations by name and a single named source is worth one file, but I note that it is the weakest entry in `src/constants` and the first thing I would delete if the folder needed defending.

### §25–§28 — implementation order, milestones, risks, integration

Two, both minor, both implemented as ruled above:

1. **Phase 7 carrying the legal routes is the right call for content-gathering efficiency, but it obscures a scheduling opportunity.** The legal pages have the shallowest dependency graph in the project — `Prose` + the shell, buildable from Phase 2 onward, 2–3 days. Folding them into Phase 7 as a sub-item risks them being treated as blocked on `/about` and `/contact`, which they are not. I have implemented the merge as ruled and preserved the parallelism explicitly in §25.7, but I would have tracked them as a distinct board item under Milestone 8 so their independent readiness stays visible. If the legal text arrives during Phase 3, ship them in Phase 3.

2. **The 22–32 day visuals estimate assumes the two reusable kits get built.** The ruling to present 73–103 days as the range is correct and I have implemented it, but the estimate is *conditional* in a way the number does not convey: the source analysis states plainly that "if the kit is not built, this line item doubles" — i.e. the honest upper bound, absent a Phase 1 kit mandate, is closer to 125 days than 103. §25.5 mandates the kits in Phase 1 and §27 R2 states the doubling, so the plan is internally sound. But a reader who takes 103 as a ceiling and then descopes Phase 1's kits to "save time" will land outside the range, and that is the most likely way this estimate gets falsified.

