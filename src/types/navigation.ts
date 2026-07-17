import type { Route } from '@/constants/routes';
import type { CallToAction, SocialLink } from '@/types/common';

export interface NavLink {
  readonly label: string;
  /**
   * `Route`, not `string`. This is what makes the Phase 7 Legal column and the
   * `/careers#internships` anchor compile-time checkable rather than a Phase 12
   * broken-link discovery.
   */
  readonly href: Route;
}

/**
 * PART4 (Breadcrumb): "Only on nested routes. Use schema-friendly markup."
 *
 * `href` is optional on the FINAL item only, and that optionality is the whole
 * schema contract in a type: Google requires an `item` URL on intermediate entries
 * and permits omitting it on the last one. The visible trail and the
 * `BreadcrumbList` JSON-LD are driven from one array of these, so they cannot
 * disagree — schema that contradicts the visible page is a structured-data
 * violation, not a cosmetic mismatch.
 *
 * Note the `/legal` trap this shape has to survive: there is no `/legal` index
 * route, so `Home > Legal > Privacy Policy` would link to a 404. The trail for a
 * legal page is `Home → Privacy Policy` with no intermediate node.
 */
export interface BreadcrumbItem {
  readonly label: string;
  /** Omitted on the current-page item only. */
  readonly href?: Route;
}

export interface Navigation {
  readonly primary: readonly NavLink[];
  /** PART5 (Navigation): "Start a project". */
  readonly cta: CallToAction;
  /** PART5: "Secondary CTA (where appropriate)". */
  readonly secondaryCta?: CallToAction;
}

export interface FooterColumn {
  readonly title: string;
  readonly links: readonly NavLink[];
}

/**
 * `columns` is a plain array, NOT a 4-tuple and not a keyed Record. The open
 * question of whether there are four columns or five is a content edit, not a
 * type change rippling through the component.
 *
 * A column renders only when it has links — which is what lets the Legal column
 * be populated in Phase 7 without ever shipping a dead link before then.
 */
export interface Footer {
  readonly columns: readonly FooterColumn[];
  readonly social: readonly SocialLink[];
  /**
   * `copyrightHolder` WAS HERE and is deliberately gone (2026-07-17).
   *
   * It carried "[OWNER INPUT REQUIRED] — the legal entity, not necessarily
   * 'IndieSoft'", and the owner answered: **IndieSoft Private Limited**. The answer
   * moved to `SITE.legalName` rather than landing here, because the legal entity
   * stopped being footer copy the moment a second surface needed it — the certificate
   * portal's issuer card signs certificates in the same company's name.
   *
   * Content cannot reach `SITE` (F3), so the value arrives at `Footer` as a prop from
   * `app/layout.tsx`, which is exactly how it already arrived. One string, one home,
   * two consumers that cannot drift.
   */
}
