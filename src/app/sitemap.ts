import type { MetadataRoute } from 'next';

import { certificateVerifyPath, ROUTES, SITEMAP_PRIORITY } from '@/constants/routes';
import {
  blogRepository,
  careerRepository,
  certificateRepository,
  productRepository,
} from '@/lib/repositories';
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
 * **Every priority comes from `SITEMAP_PRIORITY`, none is written here.** The first
 * draft of this file inlined the numbers while that constant sat in
 * `constants/routes.ts` citing the same PART6 line — two sources of truth for one
 * fact, and the constant was the dead one. Caught by the Phase 10 audit. The
 * rationale per value lives with the constant.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, posts, roles, certificates] = await Promise.all([
    productRepository.getAll(),
    blogRepository.getAll(),
    careerRepository.getAll(),
    certificateRepository.getAll(),
  ]);

  return [
    { url: absoluteUrl(ROUTES.home), priority: SITEMAP_PRIORITY.home },

    { url: absoluteUrl(ROUTES.products), priority: SITEMAP_PRIORITY.products },
    ...products.map((product) => ({
      url: absoluteUrl(`/products/${product.slug}`),
      priority: SITEMAP_PRIORITY.productDetail,
    })),

    { url: absoluteUrl(ROUTES.services), priority: SITEMAP_PRIORITY.services },
    { url: absoluteUrl(ROUTES.contact), priority: SITEMAP_PRIORITY.contact },

    { url: absoluteUrl(ROUTES.blog), priority: SITEMAP_PRIORITY.blog },
    ...posts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      priority: SITEMAP_PRIORITY.blogPost,
      // A REAL date or none. This is the one place `lastModified` is honest, because
      // the value came from the owner rather than from `Date.now()`.
      lastModified: post.updatedAt ?? post.publishedAt,
    })),

    { url: absoluteUrl(ROUTES.about), priority: SITEMAP_PRIORITY.about },
    { url: absoluteUrl(ROUTES.careers), priority: SITEMAP_PRIORITY.careers },
    ...roles.map((role) => ({
      url: absoluteUrl(`/careers/${role.slug}`),
      priority: SITEMAP_PRIORITY.careerDetail,
    })),

    /**
     * THE CERTIFICATE PORTAL.
     *
     * The hub and the lookup form are always here — both are real pages that render at
     * 200 with an empty registry.
     *
     * The per-certificate spread degrades to nothing today (`certificates` is `[]`),
     * which is the same property that keeps `careers` and `blog` out of the index
     * while they are empty: **the sitemap never advertises a URL that 404s.** That
     * matters more here than anywhere else on the site, because with
     * `dynamicParams = false` every certificate URL that is not in this array IS a
     * 404 — the sitemap and the route set are derived from one `getAll()`, so they
     * cannot disagree.
     *
     * ONLY `Verified` CERTIFICATES ARE SUBMITTED. A revoked one still has a working,
     * truthful page — a recruiter scanning its QR must land on it — but submitting it
     * to Google would ask for a search result titled "<name> | Internship Certificate |
     * IndieSoft" for a credential the company has withdrawn. The SERP shows the title,
     * not the status badge that contradicts it. `generateMetadata` sets `index: false`
     * on the same condition; this is the other half, and neither alone is enough:
     * `noindex` asks a crawler not to list a page, the sitemap asks it to.
     */
    { url: absoluteUrl(ROUTES.certificates), priority: SITEMAP_PRIORITY.certificates },
    { url: absoluteUrl(ROUTES.certificatesVerify), priority: SITEMAP_PRIORITY.certificatesVerify },
    ...certificates
      .filter((certificate) => certificate.status === 'Verified')
      .map((certificate) => ({
        url: absoluteUrl(certificateVerifyPath(certificate.certificateNumber)),
        priority: SITEMAP_PRIORITY.certificateDetail,
        // A REAL date, from the owner, like the blog's. The issue date is when this
        // record came into existence and it never changes afterwards — which is what
        // makes it honest here, where `new Date()` at build would not be.
        lastModified: certificate.issueDate,
      })),
  ];
}
