import { ROUTES } from '@/constants/routes';

/**
 * Routes and anchors that exist in the SHIPPED build.
 *
 * This is a ten-line mechanism that converts a whole class of cross-phase dead
 * links into a reviewable fact. The homepage Careers CTA (Phase 3) specifies an
 * "Internships" button whose only legal target is `/careers#internships` — an
 * anchor that does not exist until Phase 6. Shipped naively, Phase 3 ships a button
 * that scrolls nowhere.
 *
 * `CtaBanner` filters its actions through this set and renders nothing for a target
 * that is not live. The alternative — remembering to add the button in Phase 6 — is
 * how dead links ship.
 *
 * The same set governs the footer Legal column and PRODUCT_DESIGN_GUIDELINES'
 * aspirational "Request a demo" / "Join the waitlist" / "Explore documentation"
 * CTAs, none of which have a v1 destination.
 *
 * Phase 6 adds '/careers#internships'. Phase 7 adds the legal routes.
 */
export const LIVE_TARGETS: ReadonlySet<string> = new Set<string>([
  ROUTES.home,
  // Phase 3 onward — uncommented as each route ships:
  // ROUTES.products,
  // ROUTES.services,
  // ROUTES.careers,
  // ROUTES.about,
  // ROUTES.contact,
  // ROUTES.blog,
  // '/careers#internships',   <- Phase 6, with the anchor id in place
  // ROUTES.privacy,           <- Phase 7
  // ROUTES.terms,             <- Phase 7
]);

/** True when a CTA's target exists in the shipped build. */
export const isLiveTarget = (href: string): boolean => LIVE_TARGETS.has(href);
