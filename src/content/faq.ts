import type { FAQ } from '@/types/faq';

/**
 * Authored pre-grouped by category, which is what removes any need for a generic
 * `groupBy` utility. Consumed by the `/contact` accordion (FAQPage schema) and by
 * `Product.faqs`.
 *
 * Empty in Phase 0; authored in Phase 7.
 */
export const faqs: readonly FAQ[] = [];
