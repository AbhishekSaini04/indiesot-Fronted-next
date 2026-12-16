/**
 * The route map. Matches PART1 (Route Map) exactly. PART8: "Routes / Lowercase only."
 *
 * This lives in `constants/` rather than `types/` because it also exports the
 * runtime values the navigation and sitemap iterate — and because a typo in a path
 * silently 404s, which makes it a behaviour concern, not a copy concern.
 *
 * Labels are NOT here. They are user-facing copy and live in
 * `src/content/navigation.ts`, which imports these paths rather than restating them.
 *
 * `/legal/privacy` and `/legal/terms` are in the union from Phase 0 even though the
 * pages ship in Phase 7: the union is the route map, not the build state. The live
 * target set in `src/content/cta.ts` and the empty-until-populated footer Legal
 * column are what prevent dead links in the meantime.
 */
export type StaticRoute =
  | '/'
  | '/products'
  | '/services'
  | '/about'
  | '/contact'
  | '/blog'
  | '/certificates'
  | '/certificates/verify'
  | '/legal/privacy'
  | '/legal/terms'
  | '/legal/refunds'
  | '/industries'
  | '/designs'
  | '/sitemap.xml';

/**
 * `/certificates/verify/${string}` — NOT `/certificates/${string}`.
 *
 * ═══ THIS SHAPE IS PRINTED ON PAPER AND CANNOT BE REVISED ══════════════════════
 *
 * The verification URL is encoded into the QR code on every physical certificate
 * IndieSoft issues. Once a certificate is in someone's hands, this path is immutable:
 * changing it does not break a link, it invalidates an artifact that has already left
 * the building and cannot be redeployed.
 *
 * That makes it the only route on this site whose shape is a commitment to the
 * outside world rather than an internal choice, and it is why the `/verify` segment
 * stays even though `/certificates/{number}` would be shorter. `/verify` names the
 * ACTION for the human reading the printed URL, and it keeps the number's namespace
 * clear of the hub's own children — `/certificates/verify` is a page, so a bare
 * `/certificates/{number}` would put certificate numbers and page names in one
 * namespace, where a certificate numbered "verify" is a collision. That cannot happen
 * today (`CERTIFICATE_NUMBER_PATTERN` forbids it), which is exactly the kind of
 * guarantee that quietly stops being true.
 */
export type DynamicRoute =
  | `/products/${string}`
  | `/blog/${string}`
  | `/certificates/verify/${string}`
  | `/services/${string}`
  | `/industries/${string}`
  | `/locations/${string}`;

export type Route = StaticRoute | DynamicRoute;

export const ROUTES = {
  home: '/',
  products: '/products',
  services: '/services',
  about: '/about',
  contact: '/contact',
  blog: '/blog',
  certificates: '/certificates',
  certificatesVerify: '/certificates/verify',
  privacy: '/legal/privacy',
  terms: '/legal/terms',
  refunds: '/legal/refunds',
  industries: '/industries',
  designs: '/designs',
  sitemap: '/sitemap.xml',
} as const satisfies Record<string, StaticRoute>;

/**
 * The one place a certificate's public path is constructed.
 *
 * A function rather than a template literal at each call site, because this path has
 * FOUR consumers that must never disagree — the `<Link>`, the canonical URL, the
 * JSON-LD `@id`, and the QR payload printed on the certificate. Three of those are
 * machine-readable and one of them is physical.
 *
 * Returns a route-relative path. It is NOT the verification URL: that is
 * `absoluteUrl(certificateVerifyPath(n))`, resolved from `SITE.url` at build. The
 * absolute form is never stored — F8 forbids the literal, and a baked origin is wrong
 * on every preview deploy. See `types/certificate.ts`.
 *
 * `encodeURIComponent` is defensive rather than necessary: `CERTIFICATE_NUMBER_PATTERN`
 * already restricts the number to `[A-Z0-9-]`, so nothing it could encode can reach
 * here today. It stays because the guarantee lives in a different file from this one,
 * and a URL builder that trusts its input is one validation change away from being a
 * path-traversal.
 */
export function certificateVerifyPath(certificateNumber: string): DynamicRoute {
  return `/certificates/verify/${encodeURIComponent(certificateNumber)}`;
}

/**
 * Sitemap priorities. **`app/sitemap.ts` reads this and nothing else** — the numbers
 * live here once, not inline at the call site.
 *
 * That was not true until the Phase 10 audit: this constant shipped in Phase 0 citing
 * PART6, Phase 9's `sitemap.ts` then hardcoded the same five values inline, and the
 * constant became dead code. Two sources of truth for one fact, and the one that
 * drifts is always the one nobody is looking at.
 *
 * **PART6 SPECIFIES FIVE**: Home 1.0 / Products 0.9 / Services 0.8 / Blog 0.7 /
 * Legal 0.2. The rest are [ENGINEERING DECISION] per §16.4, interpolated into the
 * gaps PART6's own descending commercial ordering leaves — priority is a relative
 * hint, entirely ours to set, and the owner has no better basis than we do.
 *
 * `productDetail` matches the hub at 0.9: PART5 titles the section "Products
 * (Centerpiece)". `legal` is retained though the routes do not exist (OQ-8) — it is
 * PART6's own value, and the sitemap omits the URLs rather than the constant
 * forgetting the number.
 */
export const SITEMAP_PRIORITY = {
  /** PART6. */
  home: 1.0,
  /** PART6. */
  products: 0.9,
  /** §16.4 — level with the hub; PART5's "Centerpiece". */
  productDetail: 0.9,
  /** PART6. */
  services: 0.8,
  /** §16.4 — PART5's "Definition of Success" makes contact one of five 10-second facts. */
  contact: 0.7,
  /** PART6. */
  blog: 0.7,
  /** §16.4 — level with the blog hub. */
  blogPost: 0.7,
  /** §16.4 — trust/supporting page, below the commercial ones PART6 ranks. */
  about: 0.6,
  /** §16.4 — PART1/PART3 insist IndieSoft is "product-first". */
  /** §16.4 — time-bound content that churns; lowest non-legal tier. */
  /**
   * §16.4 [ENGINEERING DECISION] — the verification hub. Level with `about`/`careers`:
   * a trust/supporting surface, below the commercial pages PART6 ranks, above
   * time-bound detail. PART6 predates this route and assigns it no value.
   */
  certificates: 0.6,
  /**
   * §16.4 [ENGINEERING DECISION] — `/certificates/verify`, the lookup form. Below the
   * hub: it is a utility with no content of its own, and the hub is the page worth
   * ranking for "IndieSoft certificate".
   */
  certificatesVerify: 0.5,
  /**
   * §16.4 [ENGINEERING DECISION] — an individual certificate.
   *
   * **HIGH, and deliberately higher than the hub**, which inverts the hub-vs-detail
   * ordering every other section uses. It is not a marketing page competing for a
   * keyword: it is the canonical, permanent answer to "is IS-INT-2026-0001 real?",
   * and the QR code on a physical certificate points a recruiter straight at it. The
   * hub is a door; this is the room, and it is the only page on the site whose URL is
   * printed on paper.
   *
   * Unused while the registry is empty — `sitemap.ts` emits nothing for zero records,
   * exactly as it does for `careers`/`blog`. The constant is here rather than inline
   * because `SITEMAP_PRIORITY` is the one home for these numbers (the Phase 10 audit
   * caught the drift that made that rule explicit).
   */
  certificateDetail: 0.8,
  /** PART6. Unused while OQ-8 blocks the routes — see `app/sitemap.ts`. */
  legal: 0.2,
} as const;
