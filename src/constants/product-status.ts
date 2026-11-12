/**
 * The runtime-iterable status list. The derived union lives in
 * `src/types/product.ts` as `(typeof PRODUCT_STATUSES)[number]`.
 *
 * Keeping the array here and the type there satisfies PART8's "Export interfaces
 * from src/types" while turning PART9's "Do not invent additional statuses" into a
 * compile-time guarantee rather than a review-time hope: the Badge's status ->
 * colour map is written as `satisfies Record<ProductStatus, …>`, so adding a member
 * without handling it fails the build.
 */
export const PRODUCT_STATUSES = [
  'Available',
  'Live',
  'In Development',
  'Research',
  'Coming Soon',
  'Archived',
] as const;
