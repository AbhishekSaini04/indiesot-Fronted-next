/** PART5 — the five FAQ categories. */
export type FAQCategory = 'Company' | 'Products' | 'Services' | 'Careers' | 'Support';

/**
 * One type, two consumers: the `/contact` accordion (FAQPage schema) and
 * `Product.faqs`. Rendered with native <details>/<summary> as a Server Component,
 * which is what keeps the answers in the DOM and the FAQPage JSON-LD valid.
 *
 * PRODUCT_DESIGN_GUIDELINES (FAQ): "Avoid duplicate answers across products."
 */
export interface FAQ {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
  readonly category: FAQCategory;
}
