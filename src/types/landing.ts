import type { FAQ } from '@/types/faq';

export type LandingKind = 'service' | 'industry' | 'location';

export interface LandingSection {
  readonly heading: string;
  readonly body?: readonly string[];
  readonly bullets?: readonly string[];
}

/** One keyword-targeted page: a service, an industry, or a city we serve. */
export interface LandingPage {
  readonly slug: string;
  readonly kind: LandingKind;
  /** Short name used in nav, footer and cross-links. */
  readonly name: string;
  /** <title>, written for search: what + where. */
  readonly metaTitle: string;
  readonly metaDescription: string;
  readonly h1: string;
  readonly intro: readonly string[];
  readonly sections: readonly LandingSection[];
  /** Links the page to a row of the pricing table (`ServiceRate.id`). */
  readonly rateId?: string;
  /** Links the page to one of our own products (`Product.slug`). */
  readonly productSlug?: string;
  readonly faqs: readonly FAQ[];
}
