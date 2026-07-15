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

/** PART6 (Sitemap): "Home 1.0 / Products 0.9 / Services 0.8 / Blog 0.7 / Legal 0.2". */
export const SITEMAP_PRIORITY = {
  home: 1.0,
  products: 0.9,
  services: 0.8,
  blog: 0.7,
  legal: 0.2,
} as const;
