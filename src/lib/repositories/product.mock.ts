import 'server-only';

import { products } from '@/content/products';
import type { ProductRepository } from '@/types/repositories';

/**
 * `import 'server-only'` is load-bearing, not decoration. This module imports the
 * content layer; if a client component ever imported it, every product description
 * on the site would be serialized into the client bundle. The package turns that
 * mistake into a build error rather than a silent regression nobody notices.
 *
 * Reads are consumed by `src/app/**` Server Components only.
 */
export const mockProductRepository: ProductRepository = {
  getAll: async () => products,

  getBySlug: async (slug) => products.find((product) => product.slug === slug) ?? null,
};
