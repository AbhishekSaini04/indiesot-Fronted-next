import { ROUTES } from '@/constants/routes';
import type { Footer, FooterColumn, Navigation } from '@/types/navigation';

/**
 * Labels are copy and live here. Route paths are behaviour and live in
 * `@/constants/routes` — this file imports them rather than restating path strings,
 * so one typo cannot silently 404.
 */
export const navigation: Navigation = {
  primary: [
    { label: 'Products', href: ROUTES.products },
    { label: 'Services', href: ROUTES.services },
    { label: 'About', href: ROUTES.about },
    { label: 'Blog', href: ROUTES.blog },
    { label: 'Careers', href: ROUTES.careers },
  ],
  // PART5 (Navigation).
  cta: { label: 'Start a project', href: ROUTES.contact, variant: 'primary' },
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
      { label: 'Careers', href: ROUTES.careers },
      { label: 'Contact', href: ROUTES.contact },
    ],
  },
  {
    title: 'Products',
    links: [
      // Slugs are fixed by PART1, PART5 and CONTENT_DATABASE; the PAGES are Phase 4
      // and blocked on OQ-6. The slugs are not the blocked part.
      { label: 'Dairy360', href: '/products/dairy360' },
      { label: 'Print360', href: '/products/print360' },
      { label: 'Nexora', href: '/products/nexora' },
      { label: 'All products', href: ROUTES.products },
    ],
  },
  {
    title: 'Resources',
    links: [{ label: 'Blog', href: ROUTES.blog }],
  },
  {
    // Empty by design until Phase 7 — renders as nothing, not as a dead link.
    title: 'Legal',
    links: [],
  },
];

/**
 * `copyrightHolder` is [OWNER INPUT REQUIRED] — it is the LEGAL ENTITY, which is
 * not necessarily the brand string "IndieSoft". See PROGRESS.md (OQ-5).
 *
 * The brand name is used as the interim value, and the honesty of that rests
 * entirely on `SITE.foundedYear` being `0`: the footer renders "© 0–2026 IndieSoft",
 * which is visibly, unmissably wrong and therefore cannot ship unnoticed. The
 * sentinel is what makes a plausible-looking placeholder safe here — remove it and
 * this line becomes a quiet false claim about who owns the copyright.
 *
 * `social` is empty: no document contains a single handle (OQ-9). The footer
 * renders no social row rather than an invented one.
 */
export const footer: Footer = {
  columns: footerColumns,
  social: [],
  copyrightHolder: 'IndieSoft',
};
