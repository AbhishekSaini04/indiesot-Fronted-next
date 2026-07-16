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
  | '/careers'
  | '/about'
  | '/contact'
  | '/blog'
  | '/legal/privacy'
  | '/legal/terms';

export type DynamicRoute = `/products/${string}` | `/careers/${string}` | `/blog/${string}`;

export type Route = StaticRoute | DynamicRoute;

export const ROUTES = {
  home: '/',
  products: '/products',
  services: '/services',
  careers: '/careers',
  about: '/about',
  contact: '/contact',
  blog: '/blog',
  privacy: '/legal/privacy',
  terms: '/legal/terms',
} as const satisfies Record<string, StaticRoute>;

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
  careers: 0.6,
  /** §16.4 — time-bound content that churns; lowest non-legal tier. */
  careerDetail: 0.5,
  /** PART6. Unused while OQ-8 blocks the routes — see `app/sitemap.ts`. */
  legal: 0.2,
} as const;
