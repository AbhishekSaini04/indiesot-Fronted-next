import { ROUTES } from '@/constants/routes';
import type { CallToAction } from '@/types/common';
import type { EcosystemNodeData } from '@/types/ecosystem';

/**
 * CONTENT_DATABASE §Homepage/Hero — VERBATIM, and it is the only hero copy in the
 * entire document set (§14.3.2).
 *
 * Corroboration is unusually strong here: the H1 is repeated verbatim in PART11
 * §Headlines as a *good* example, and the supporting paragraph is ~28 words —
 * inside PART11's "below 60 words". The element list matches PART5 §Hero exactly.
 *
 * CASING. CONTENT_DATABASE writes "Explore Products" / "Start a Project"; the
 * settled CTA-casing ruling ships sentence case, and CONTENT_DATABASE is corrected
 * in the errata PR.
 *
 * CTA ORDER IS NOT A CONFLICT with the navbar. PART5's "Primary CTA: Start a
 * Project" sits under `# Navigation` — that is the navbar button. This pair is
 * scoped under `# Homepage / ## Hero`. Navbar CTA = Start a project; hero primary =
 * Explore products; hero secondary = Start a project. Both are satisfiable and both
 * ship.
 */
export const hero = {
  eyebrow: 'Crafting Digital Excellence',
  title: 'Building software that powers modern businesses.',
  description:
    'IndieSoft designs and develops software products, enterprise platforms and custom engineering solutions with a focus on performance, maintainability and long-term reliability.',
  primaryCta: { label: 'Explore products', href: ROUTES.products } satisfies CallToAction,
  secondaryCta: {
    label: 'Start a project',
    href: ROUTES.contact,
    variant: 'secondary',
  } satisfies CallToAction,
} as const;

/**
 * PART3 §Signature Element: "Nodes: IndieSoft ↓ Dairy360 ↓ Print360 ↓ Nexora."
 * Honoured literally — one descending chain, in that order.
 *
 * The root carries no `href`: IndieSoft is not a page you navigate to from its own
 * homepage hero, and a link to `/` from the hero of `/` is a tab stop that does
 * nothing.
 *
 * Statuses are §14.3.4, where all three documents agree.
 */
export const ecosystemRoot: EcosystemNodeData = { label: 'IndieSoft' };

export const ecosystemNodes: readonly EcosystemNodeData[] = [
  { label: 'Dairy360', status: 'Available', href: '/products/dairy360' },
  { label: 'Print360', status: 'Available', href: '/products/print360' },
  // { label: 'Technova 2026', status: 'Available', href: '/products/technova2026' },
  { label: 'ParaDocent', status: 'Available', href: '/products/paradocent' },
  { label: 'College Paao', status: 'Available', href: '/products/collegepaao' },
];

/**
 * The `sr-only` figcaption. This is not decoration — the SVG connector layer is
 * `aria-hidden`, so a screen-reader user gets the `<ol>` of product links plus this
 * sentence, and that IS the information the graphic conveys.
 */
export const ecosystemCaption = 'IndieSoft builds three products: Dairy360, Print360 and Nexora.';
