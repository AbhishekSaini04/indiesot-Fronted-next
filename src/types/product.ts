import type { PRODUCT_STATUSES } from '@/constants/product-status';
import type { CallToAction, Icon } from '@/types/common';
import type { FAQ } from '@/types/faq';
import type { DashboardPreviewSpec } from '@/types/preview';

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
 * WHAT A LISTING NEEDS. Split out in Phase 3, and the split is the point.
 *
 * `Product` is deliberately strict — §15.3: "every field above is required… A
 * product cannot ship a page until it has all eleven sections' worth of material."
 * That is correct and stays correct. But §15.3 justifies the strictness on the
 * grounds that "Phase 4 is deferred rather than stubbed", and it does not notice
 * that §11.2 puts **ProductCard ×3 on the homepage in Phase 3** — a surface whose
 * every field IS supplied today (§14.3.4: slug, status, summary, highlights and
 * cta.label are all verbatim; the dashboard spec is §12.10's sanctioned
 * illustrative sample data).
 *
 * So the homepage was blocked not by missing content but by a type that could not
 * express "enough for a card, not yet enough for a page". This interface is that
 * distinction. Nothing is weakened: `Product extends ProductSummary` and still
 * demands all eleven sections, so a half-populated product page remains
 * unrepresentable — which was the whole purpose.
 *
 * Consumers: `ProductCard`, `ProductGrid`, `EcosystemVisualization`. Every one is a
 * listing. The product PAGE consumes `Product`.
 */
export interface ProductSummary {
  readonly slug: string;
  readonly name: string;
  readonly status: ProductStatus;
  /** CONTENT_DATABASE one-line summary. */
  readonly summary: string;
  /** PART5 (Products) — the homepage card, verbatim. */
  readonly highlights: readonly string[];
  /**
   * PART3: "Dashboard previews are handcrafted using HTML/CSS. No screenshots."
   * §11.2 renders one on every home card. Every figure inside is invented
   * illustrative sample data (§12.10) and must never be framed as a metric.
   *
   * §15.3's table lists `dashboard` as page section 5 and its prose says the field
   * was made required — but the interface in that section never grew it. Added here.
   */
  readonly dashboard: DashboardPreviewSpec;
  readonly cta: CallToAction;
  readonly icon: Icon;
  /** PRODUCT_DESIGN_GUIDELINES (Product Identity) — "may have". */
  readonly accent?: string;
}

/**
 * THE FULL PRODUCT-PAGE RECORD. Field order mirrors PRODUCT_DESIGN_GUIDELINES' page
 * section order, so the interface reads top-to-bottom as the page renders.
 *
 * Every field below is [OWNER INPUT REQUIRED] (OQ-6) and every one is required.
 * That is why `src/content/products.ts` exports `productSummaries` (populated) and
 * `products` (empty): the homepage ships, the product pages do not, and the type
 * system says exactly that rather than a comment hoping someone reads it.
 *
 * `highlights` and `features` are deliberately separate, not redundant: PART5
 * gives flat highlight strings for the homepage card, while PDG demands each
 * feature answer what/why/who. One field cannot serve both.
 *
 * `problem` and `solution` are NOT here — they are case-study furniture and live
 * on `CaseStudy`, which is where PART4 puts them.
 *
 * KNOWN GAP FOR PHASE 4: §15.3's own section table names `benefits`,
 * `architecture` and `useCases` as page sections 3, 6 and 8, and its prose says the
 * OQ-1 compromise that made them optional "is now removed" — but the interface it
 * prints never grew them. They are not added here because Phase 3 does not consume
 * them and inventing a shape for content nobody has is the speculative abstraction
 * PART9 forbids. Phase 4 must reconcile the table against the interface.
 */
export interface Product extends ProductSummary {
  /** PART11: "Do not exceed 120 words before feature lists." */
  readonly description: string;
  readonly overview: string;
  readonly features: readonly ProductFeature[];
  readonly stack: readonly TechStack[];
  readonly roadmap: readonly RoadmapPhaseGroup[];
  /** PART5/PART9: an FAQ on every product page. */
  readonly faqs: readonly FAQ[];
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
