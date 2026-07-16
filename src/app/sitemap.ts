import type { MetadataRoute } from 'next';

import { ROUTES } from '@/constants/routes';
import { blogRepository, careerRepository, productRepository } from '@/lib/repositories';
import { absoluteUrl } from '@/lib/url';

/**
 * PART6: "Generate automatically. Generated from SITE.url only. Never hardcode
 * domains." §10.4, §16.4. Served at `/sitemap.xml`.
 *
 * **`async`, and the three reads MUST be awaited.** `getAll()` returns
 * `Promise<readonly T[]>` and `Promise` has no `.map` — §16.4 notes that an earlier
 * draft of this file was synchronous and did not compile. `Promise.all` rather than
 * three sequential awaits: the reads are independent and this is build-time work on
 * the critical path of every deploy.
 *
 * Imports come from the `@/lib/repositories` composition root, never the concrete
 * mocks, so the v1→v2 swap touches one file.
 *
 * ═══ DERIVED, NEVER HAND-LISTED — THIS IS THE WHOLE POINT ══════════════════════
 *
 * The same `getAll()` that feeds `generateStaticParams` feeds this, so a page and
 * its sitemap entry cannot drift. A product added to the content module appears here
 * without anyone remembering. **And the converse, which is what matters today:
 * `careerRepository.getAll()` and `blogRepository.getAll()` return `[]`, so those
 * spreads degrade to nothing and the sitemap does not advertise URLs that 404.**
 * A sitemap listing a 404 is a Search Console error, not a cosmetic issue.
 *
 * ═══ THREE OMISSIONS, EACH DELIBERATE ══════════════════════════════════════════
 *
 * 1. **`/legal/privacy` and `/legal/terms` are NOT here, and §16.4's own code block
 *    lists them.** That code was written when the legal routes were expected; they
 *    do not exist — OQ-8 is unanswered and PART9's escape hatch omitted them cleanly
 *    in Phase 7. **Emitting them would submit two 404s to Google on every deploy.**
 *    `ROUTES.privacy`/`.terms` are still in the route map because the map is the
 *    route map, not the build state (`constants/routes.ts` says so). Add them here in
 *    the same commit that adds the pages — not before.
 * 2. **`/dev/kitchen-sink` is excluded** (PART6, §16.4). It is mandatory as a
 *    reference and has no business in an index. `robots.ts` disallows it and the
 *    route itself exports `index: false`; the three are belt, braces and a rule that
 *    nothing indexable links to it.
 * 3. **No `lastModified` on static pages.** `new Date()` at build time claims every
 *    page changed on every deploy — a false freshness signal to a machine consumer,
 *    and the honesty rule governs machine-readable claims exactly as it governs
 *    prose. Blog posts carry one only once real dates exist (`p.updatedAt ??
 *    p.publishedAt`), which today is never.
 *
 * **No `changeFrequency`.** §16.4: PART6 specifies priorities only; do not invent
 * signals it did not ask for. §10.4's table proposes values and §16.4 overrules it —
 * the more specific section wins, and Google has said for years it ignores the hint.
 *
 * Priorities: PART6 supplies `/` 1.0, `/products` 0.9, `/services` 0.8, `/blog` 0.7,
 * `/legal` 0.2. The rest are [ENGINEERING DECISION] per §16.4, interpolated into the
 * gaps PART6's own descending commercial ordering leaves.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, posts, roles] = await Promise.all([
    productRepository.getAll(),
    blogRepository.getAll(),
    careerRepository.getAll(),
  ]);

  return [
    { url: absoluteUrl(ROUTES.home), priority: 1.0 },

    { url: absoluteUrl(ROUTES.products), priority: 0.9 },
    // 0.9, level with the hub: PART5 titles the section "Products (Centerpiece)".
    ...products.map((product) => ({
      url: absoluteUrl(`/products/${product.slug}`),
      priority: 0.9,
    })),

    { url: absoluteUrl(ROUTES.services), priority: 0.8 },

    // 0.7 [ENGINEERING DECISION] — PART5's "Definition of Success" makes "How to
    // contact the company" one of five things a visitor must grasp in 10 seconds.
    { url: absoluteUrl(ROUTES.contact), priority: 0.7 },

    { url: absoluteUrl(ROUTES.blog), priority: 0.7 },
    ...posts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      priority: 0.7,
      // A REAL date or none. This is the one place `lastModified` is honest, because
      // the value came from the owner rather than from `Date.now()`.
      lastModified: post.updatedAt ?? post.publishedAt,
    })),

    // 0.6 [ENGINEERING DECISION] — trust/supporting pages, below the commercial ones
    // PART6 ranks explicitly. PART1/PART3 insist IndieSoft is "product-first".
    { url: absoluteUrl(ROUTES.about), priority: 0.6 },
    { url: absoluteUrl(ROUTES.careers), priority: 0.6 },

    // 0.5 [ENGINEERING DECISION] — time-bound content that churns; the lowest
    // non-legal tier. Emitted only if roles exist, which today they do not.
    ...roles.map((role) => ({
      url: absoluteUrl(`/careers/${role.slug}`),
      priority: 0.5,
    })),
  ];
}
