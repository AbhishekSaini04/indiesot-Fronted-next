import type { PRODUCT_STATUSES } from '@/constants/product-status';
import type { CallToAction, Icon } from '@/types/common';
import type { FAQ } from '@/types/faq';

/**
 * FROZEN UNION. PART9 (Product Lifecycle), verbatim: "Do not invent additional
 * statuses." Corroborated identically by PART4 (Badge) and
 * PRODUCT_DESIGN_GUIDELINES (Product Status: "Allowed values only").
 *
 * Adding a member here is a specification violation, not a routine PR.
 * Contrast with `BlogCategory`, which PART9 leaves deliberately open.
 *
 * Derived from the constant array so the runtime-iterable list and the type can
 * never drift. Only 'Available' and 'In Development' are used in v1; the other two
 * must still exist — trimming them would be an invention in the opposite direction.
 */
export type ProductStatus = (typeof PRODUCT_STATUSES)[number];

/**
 * PRODUCT_DESIGN_GUIDELINES (Feature Presentation) requires every feature to
 * answer all three questions. "Do not list features without context."
 */
export interface ProductFeature {
  readonly title: string;
  readonly what: string;
  readonly why: string;
  readonly who: string;
  readonly icon: Icon;
}

export type TechCategory = 'Frontend' | 'Backend' | 'Database' | 'Infrastructure' | 'Integrations';

export interface TechItem {
  readonly name: string;
  /**
   * Required, not optional. PRODUCT_DESIGN_GUIDELINES (Technology Stack):
   * "Avoid logo walls without explanation." Making this optional makes the logo
   * wall representable, and anything representable eventually ships.
   */
  readonly reason: string;
}

export interface TechStack {
  readonly category: TechCategory;
  readonly items: readonly TechItem[];
}

export type RoadmapPhase = 'Now' | 'Next' | 'Future';

export interface RoadmapItem {
  readonly title: string;
  readonly description: string;
  /**
   * OPTIONAL BY SPEC. PRODUCT_DESIGN_GUIDELINES (Roadmap): "Do not promise dates
   * unless confirmed." Optionality is the honesty rule expressed in TypeScript.
   */
  readonly targetDate?: string;
}

export interface RoadmapPhaseGroup {
  readonly phase: RoadmapPhase;
  readonly items: readonly RoadmapItem[];
}

/**
 * Field order mirrors PRODUCT_DESIGN_GUIDELINES' page section order, so the
 * interface reads top-to-bottom as the page renders.
 *
 * `highlights` and `features` are deliberately separate, not redundant: PART5
 * gives flat highlight strings for the homepage card, while PDG demands each
 * feature answer what/why/who. One field cannot serve both.
 *
 * `problem` and `solution` are NOT here — they are case-study furniture and live
 * on `CaseStudy`, which is where PART4 puts them.
 */
export interface Product {
  readonly slug: string;
  readonly name: string;
  readonly status: ProductStatus;
  /** CONTENT_DATABASE one-line summary. */
  readonly summary: string;
  /** PART11: "Do not exceed 120 words before feature lists." */
  readonly description: string;
  /** PART5 (Products) — the homepage card. */
  readonly highlights: readonly string[];
  readonly overview: string;
  readonly features: readonly ProductFeature[];
  readonly stack: readonly TechStack[];
  readonly roadmap: readonly RoadmapPhaseGroup[];
  /** PART5/PART9: an FAQ on every product page. */
  readonly faqs: readonly FAQ[];
  readonly cta: CallToAction;
  readonly icon: Icon;
  /** PRODUCT_DESIGN_GUIDELINES (Product Identity) — "may have". */
  readonly accent?: string;
}

/**
 * Composes from `products.ts` via `productSlug` rather than restating a product's
 * architecture and stack. PART2: "No duplicated logic." Two copies of Dairy360's
 * architecture in two files is two things to keep in sync and one to forget.
 */
export interface CaseStudy {
  readonly slug: string;
  /** The join key. */
  readonly productSlug: Product['slug'];
  readonly title: string;
  readonly problem: string;
  readonly solution: string;
  readonly technology: readonly string[];
  /** [OWNER INPUT REQUIRED] — PART5: "No fake metrics." */
  readonly outcome: string;
  readonly cta: CallToAction;
}
