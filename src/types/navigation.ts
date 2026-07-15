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
  /** [OWNER INPUT REQUIRED] — the legal entity, not necessarily "IndieSoft". */
  readonly copyrightHolder: string;
}
