import type { BlogPost } from '@/types/blog';

/**
 * PART5 §Blog: three launch articles, "400–600 words. / Honest. / Technical. /
 * **No AI filler.**"
 *
 * STILL EMPTY AFTER PHASE 8, AND THAT IS THE HONEST OUTPUT. `/blog` renders its empty
 * state and `/blog/[slug]` generates zero pages. Articles are engineering claims
 * published under the company's name; three separate blockers stand, and any one is
 * sufficient.
 *
 * ═══ 1. AUTHOR IDENTITY AND DATES — [OWNER INPUT REQUIRED], §14.4.2 ════════════
 *
 * `BlogPost` requires `author` (name + role) and `publishedAt`. A post cannot be
 * constructed without them, and neither is writeable: **an invented byline is a claim
 * that a named human wrote something**, and an invented `publishedAt` is a
 * machine-readable date that lands in `BlogPosting.datePublished`.
 *
 * This is why `BlogPostingSchema.author` refs the Organization rather than a Person —
 * `types/json-ld.ts` says so on the field: "Avoids inventing a person."
 *
 * ═══ 2. ARTICLES 1 AND 2 NEED OWNER TECHNICAL DETAIL — OQ-6 ════════════════════
 *
 * | # | Title | Category | Backed by |
 * |---|---|---|---|
 * | 1 | Building a Multi-Tenant Dairy ERP | ERP | Dairy360's "Multi-tenant Dairy ERP" highlight |
 * | 2 | Offline-first Thermal Printing in React Native | Mobile | Print360's highlights |
 *
 * The titles are FIXED — identical in PART5 §Blog and CONTENT_DATABASE §Blog. §14.3.10
 * calls both articles "safe": they describe systems the documents confirm exist, and
 * §14.4.1 scopes them as "**Needs owner technical detail as input, but the writing is
 * ours**".
 *
 * That input is OQ-6 — the same access blocker as the product pages. PART9: "This
 * repository is NOT the codebase for Dairy360, Print360 or Nexora." **A 500-word
 * technical article about a system nobody here can read IS AI filler** — that is the
 * definition of the thing PART5 bans by name, not a near miss. Multi-tenancy has a
 * dozen plausible implementations; picking one and describing it convincingly is
 * fabrication with citations.
 *
 * ═══ 3. ARTICLE 3'S PREMISE MAY BE FALSE — the sharpest one ════════════════════
 *
 * | 3 | Why We Chose PostgreSQL + Prisma | Architecture | **nothing** |
 *
 * §14.3.10, verbatim: "**Article 3's premise may be false.** The title asserts a real
 * decision by real people. The only corroboration anywhere is PART13, which is a
 * blueprint for a **future** backend that does not exist in v1. Writing this article
 * without confirmation means publishing an architecture claim the company may never
 * have made."
 *
 * The other two need MATERIAL. This one needs PERMISSION — it is a different kind of
 * blocked, and no amount of owner-supplied detail fixes it if the answer is "we do not
 * use Prisma". §14.4.2 files it as a question: "Is PostgreSQL + Prisma actually our
 * stack?" **If the answer is no, the article is retitled or replaced — a content
 * decision, not a writing task.**
 *
 * THE FALSE LEAD, so nobody chases it a third time: `PostgreSQL`/`Prisma` appear in
 * PART13 and INTEGRATION.md. **Both describe a future backend for THIS WEBSITE.**
 * Neither is a claim about any product's stack, and neither confirms this title.
 *
 * ═══ WHEN THE CONTENT ARRIVES ══════════════════════════════════════════════════
 *
 * - Slugs are fixed by §10.2: `building-a-multi-tenant-dairy-erp`,
 *   `offline-first-thermal-printing-in-react-native`,
 *   `why-we-chose-postgresql-and-prisma`.
 * - `readingMinutes` is **computed from the body, never asserted** (`types/blog.ts`).
 * - `relatedSlugs` is **authored**, not computed — `getRelated` resolves it, and no
 *   document specifies a similarity algorithm (`blog.mock.ts`).
 * - **Resolve `body`'s representation then, not now.** §11.8 says `readonly
 *   PostBlock[]`; §15 and this type say `string`; `PostBlock` is defined nowhere. The
 *   article decides it — see `app/blog/[slug]/page.tsx`.
 * - **`/opengraph-image` must exist by then** (Phase 9). `BlogPosting.image` is
 *   required and resolves to it.
 */
export const posts: readonly BlogPost[] = [];
