import { ROUTES } from '@/constants/routes';
import type { CtaBannerContent } from '@/types/marketing';

/**
 * Targets that resolve in the v1 build.
 *
 * WHAT THIS SET IS FOR, restated in Phase 3 because the original phrasing ("exist in
 * the SHIPPED build" + "uncommented as each route ships") reads two ways and one of
 * them is untenable.
 *
 * Read literally — only routes built *so far* are live — Phase 3 would filter every
 * action off both homepage CTA bands, because `/careers` and `/contact` land in
 * Phases 6 and 7. That deletes two sections PART5 mandates and leaves a "CTA banner"
 * with no CTA. It is also incoherent with what the codebase already does: Phase 2's
 * navbar links to all six scheduled routes, and the hero's own "Explore products"
 * button links to `/products`. A rule that the navbar and the hero ignore but the
 * CTA band obeys is not a rule.
 *
 * The mechanism's own two named cases say what it is really for, and neither is a
 * scheduled route:
 *
 * 1. **`/careers#internships`** — the motivating example. An anchor lands on a real
 *    page and **silently does not scroll** if the id is missing. That is invisible
 *    in review and invisible to the user, who just thinks the button is broken.
 * 2. **PDG's aspirational CTAs** — "Request a demo", "Join the waitlist", "Explore
 *    documentation" — *"none of which have a v1 destination"*. They never resolve.
 *
 * So the rule is: **a target is live when it resolves in v1.** A scheduled route
 * fails LOUDLY today (Phase 2's `not-found.tsx`, which exists and offers a way
 * back) and resolves before launch. A missing anchor fails silently. A CTA to
 * nowhere never resolves at all. Only the last two are this set's business.
 *
 * `/legal/*` stays out on the second ground, not the first: PART9's escape hatch is
 * explicit that if the owner supplies no policy text, **the legal routes are omitted
 * cleanly** — so they may genuinely never exist in v1. That is also why the footer
 * uses the empty-column mechanism rather than this one.
 *
 * Phase 6 adds '/careers#internships' once `<section id="internships">` exists.
 * Phase 7 adds the legal routes if the text arrives.
 */
export const LIVE_TARGETS: ReadonlySet<string> = new Set<string>([
  ROUTES.home,
  ROUTES.products,
  ROUTES.services,
  ROUTES.about,
  ROUTES.contact,
  ROUTES.blog,
  // LIVE SINCE THE CERTIFICATE PORTAL SHIPPED. Both are real pages that render at 200
  // with an empty registry — the hub shows its empty state, the lookup form works and
  // finds nothing. Neither is gated on a record existing, which is why they are live
  // now rather than "when certificates are issued".
  ROUTES.certificates,
  ROUTES.certificatesVerify,
  // LIVE SINCE PHASE 6, and only because the anchor shipped in the same commit:
  // `app/careers/page.tsx` renders `<Section id="internships">`. Verified against the
  // emitted HTML, not assumed — this entry is the motivating example (§14.2.1), and
  // the failure it catches is silent: the link lands on a real page and simply does
  // not scroll. **If that section's id is ever renamed, this line is the other half
  // of the change.**
  // ROUTES.privacy,           <- Phase 7, if the policy text arrives at all.
  // ROUTES.terms,             <- Phase 7, same.
]);

/** True when a CTA's target resolves in v1. */
export const isLiveTarget = (href: string): boolean => LIVE_TARGETS.has(href);

/**
 * PART4 (CTA Banner): "Large, reusable. **No page-specific copy**."
 *
 * That rule is why these records exist here rather than inline in `app/page.tsx`.
 * The naive build writes `CareersCta`, `ContactCta` and `ProductCta` components with
 * the copy baked in; §12.8 names that as one of the duplications the reuse map
 * exists to prevent — `CtaBanner` is reused across 7+ sites.
 */

/**
 * PART5 §Homepage/Contact CTA, in full: "Simple. No sales jargon."
 *
 * Both words are constraints. No urgency, no "let's transform your business", none
 * of PART3's banned vocabulary. It says what happens next and stops.
 */
export const contactCta: CtaBannerContent = {
  id: 'contact-cta',
  title: 'Book a free call',
  description:
    'Tell us what you are building and what it has to do. We will tell you honestly whether we are the right team for it.',
  actions: [{ label: 'Book a free call', href: ROUTES.contact, variant: 'primary' }],
};

/**
 * The product pages' closing CTA — PDG page section 11.
 *
 * PDG offers "Request a demo", "Contact us", "Explore documentation", "Join the
 * waitlist" as EXAMPLES. Three of the four have **no v1 destination** — there is no
 * demo booking, no docs site, no waitlist — and §14.2.1 names them as the class this
 * whole live-target mechanism exists to catch. "Contact us" is the one that resolves,
 * so it is the one that ships.
 *
 * Reused by all three product pages, which is the point: PART4 says "No
 * page-specific copy", so this does not say "Start a Dairy360 project". A per-product
 * variant would be three near-identical records to drift apart.
 */
export const productCta: CtaBannerContent = {
  id: 'product-cta',
  title: 'Interested in something like this?',
  description:
    'We design and build websites, apps and business software for clients. Tell us what you need and we will tell you honestly whether we are the right team for it.',
  actions: [
    { label: 'Book a free call', href: ROUTES.contact, variant: 'primary' },
    { label: 'View all products', href: ROUTES.products, variant: 'secondary' },
  ],
};
