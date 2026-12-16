import { ROUTES } from '@/constants/routes';
import { landingPagesOf, landingPath } from '@/content/landing';
import { ownProducts } from '@/content/products';
import type { Footer, FooterColumn, NavLink, Navigation } from '@/types/navigation';

/**
 * Labels are copy and live here. Route paths are behaviour and live in
 * `@/constants/routes` — this file imports them rather than restating path strings,
 * so one typo cannot silently 404.
 */
export const navigation: Navigation = {
  primary: [
    { label: 'Work', href: ROUTES.products },
    { label: 'Services', href: ROUTES.services },
    { label: 'Designs', href: ROUTES.designs },
    { label: 'Industries', href: ROUTES.industries },
    { label: 'Blog', href: ROUTES.blog },
    { label: 'About', href: ROUTES.about },
  ],
  // PART5 (Navigation).
  cta: { label: 'Book a free call', href: ROUTES.contact, variant: 'primary' },
};

/**
 * FOUR columns — Company · Products · Resources · Legal, with `/services` inside
 * Company. Settled as ADR-016; PART5's word "Columns" over a five-item list is
 * corrected in the errata PR.
 *
 * PART3 mandates a Legal column, but `/legal/privacy` and `/legal/terms` do not
 * exist until Phase 7. Rendering those links now would ship two 404s on every page
 * of the site.
 *
 * The resolution is structural rather than a reorder: the footer renders a column
 * ONLY when it has links, so Legal ships with `links: []`, disappears, and Phase 7
 * populates it here — no component change, no dead link ever rendered, zero rework.
 *
 * NOTE ON THE OTHER COLUMNS: every link below points at a route that does not exist
 * yet either — `/products` lands in Phase 4, `/services` in Phase 5, and so on.
 * That is NOT the same situation as Legal. These routes are named in PART1's route
 * map and are scheduled; they resolve as each phase lands, and until then they hit
 * `not-found.tsx`, which Phase 2 also ships and which offers a way back. Legal is
 * different because its column is the one PART3 mandates by name while its content
 * is [OWNER INPUT REQUIRED] and its phase is last. Phase 12 validates every link.
 */
export const footerColumns: readonly FooterColumn[] = [
  {
    title: 'Company',
    links: [
      { label: 'About', href: ROUTES.about },
      // `/services` lives here rather than in a column of its own: PART5 says
      // "Services Page — One page only. Anchor navigation", so a Services column
      // would be six anchor links into a single route. ADR-016.
      { label: 'Services', href: ROUTES.services },
      { label: 'Contact', href: ROUTES.contact },
    ],
  },
  {
    title: 'Products',
    /**
     * ═══ DERIVED FROM THE REGISTRY. NEVER HAND-LISTED. ══════════════════════════
     *
     * These four links were written out by hand, and the third was `Nexora ->
     * /products/nexora`. **That link 404'd on every page of the site.**
     *
     * Nexora is a real product and it is deliberately not public yet
     * (`content/faq.ts`: "Nexora is in development"). It was removed from
     * `content/products.ts` and commented out of `content/hero.ts` in commit c845106.
     * This list was the copy nobody remembered — so the footer went on advertising a
     * page that no longer existed, Next prefetched it on every hover, and it logged a
     * 404 into the console of every visitor.
     *
     * Deleting one line would have fixed today. Deriving from `products` fixes the
     * CLASS: the footer cannot advertise a product the registry does not have, and it
     * gains one the day the registry does. `generateStaticParams`, the sitemap and the
     * `/products` grid already derive from the same array — this was the last
     * hand-maintained copy of the product list, and hand-maintained copies are how
     * `SITEMAP_PRIORITY` drifted too: "two sources of truth for one fact, and the one
     * that drifts is always the one nobody is looking at."
     *
     * F3 permits this import: content may read content. It may not read `lib/`, which
     * is why this maps the CONTENT module rather than calling the repository — the
     * repository is `server-only` and this array is imported by the layout.
     *
     * `label` is `product.name`, not the slug: the registry owns the display name too,
     * so a rename lands here without an edit.
     */
    links: [
      /*
        `: NavLink` on the callback is load-bearing, not decoration. Without it the
        object literal widens `href` to `string`, which does not satisfy `NavLink`'s
        `Route`. Annotating the RETURN makes TypeScript check the template literal
        against the `/products/${string}` arm of `DynamicRoute` — so the route map
        still proves these links are well-formed, exactly as it does for the
        hand-written ones. A cast would have silenced the error and thrown that away.
      */
      ...ownProducts.map((product): NavLink => ({
        label: product.name,
        href: `/products/${product.slug}`,
      })),
      { label: 'All products', href: ROUTES.products },
    ],
  },
  {
    title: 'Resources',
    /**
     * `Verify a certificate` sits HERE and not in `primary`, and the placement is a
     * decision rather than a leftover.
     *
     * `primary` is five items; a sixth changes where the mobile drawer has to take
     * over, which is a layout consequence for a link that is not a marketing
     * destination. Nobody browses to a verification portal — they arrive at a specific
     * certificate by scanning a QR code, or they come looking for the lookup form
     * because a candidate handed them a number. That is a resource, next to the blog.
     *
     * It must be linked from SOMEWHERE, though, and that is why this entry exists at
     * all: `/certificates` is in the sitemap, so an unlinked hub would be a page
     * Google is told about and no human can reach — the inverse of the kitchen-sink
     * rule ("nothing indexable links to it"), and just as deliberate.
     *
     * The four-column set is settled (ADR-016); this adds a link, not a column.
     */
    links: [
      { label: 'Blog', href: ROUTES.blog },
      { label: 'Industries', href: ROUTES.industries },
      ...landingPagesOf('location').map((page): NavLink => ({
        label: page.name,
        href: landingPath(page),
      })),
      { label: 'Sitemap', href: ROUTES.sitemap },
    ],
  },
  {
    // Empty by design until Phase 7 — renders as nothing, not as a dead link.
    title: 'Legal',
    links: [
      { label: 'Privacy policy', href: ROUTES.privacy },
      { label: 'Terms of service', href: ROUTES.terms },
      { label: 'Refunds and cancellation', href: ROUTES.refunds },
    ],
  },
];

/**
 * ═══ `copyrightHolder` IS GONE — OQ-5 CLOSED, 2026-07-17 ═══════════════════════
 *
 * It held `'IndieSoft'` with a TODO asking the owner to confirm the registered
 * entity, and this comment argued at length that the trade name was *"LESS PRECISE
 * than the registered entity, not false"*, while warning that the unsafe move would
 * be a guessed suffix: *"'IndieSoft Ltd', 'IndieSoft Technologies Pvt Ltd'. Those
 * assert a legal form and a jurisdiction, and inventing either is exactly what the
 * honesty rule forbids."*
 *
 * The owner supplied it: **IndieSoft Private Limited**. That is precisely the suffix
 * that could not be guessed — and it is now sourced, so it ships. The distinction the
 * old comment drew was the right one; it just stopped being load-bearing.
 *
 * The value moved to `SITE.legalName` rather than being updated here, because the
 * certificate portal made the entity a second consumer: the issuer card signs
 * certificates in the same name the footer claims copyright in. Content cannot import
 * `SITE` (F3), so `app/layout.tsx` passes it to `Footer` — which is how it already
 * arrived, so no component changed. One string, one home.
 *
 * `social` holds IndieSoft's official profiles. X stays hidden until it has a real URL.
 */
export const footer: Footer = {
  columns: footerColumns,
  // IndieSoft's official profiles (22 Nov 2026).
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/indiesoft-in' },
    { label: 'Instagram', href: 'https://www.instagram.com/indiesoft.in/' },
    { label: 'YouTube', href: 'https://www.youtube.com/@IndieSoft' },
    // X is hidden for now. Uncomment with the real profile URL to show it again.
    // { label: 'X', href: '#' },
    { label: 'Threads', href: 'https://www.threads.com/@indiesoft.in' },
  ],
};
