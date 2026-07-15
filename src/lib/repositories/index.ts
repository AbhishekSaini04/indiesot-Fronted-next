import { mockBlogRepository } from '@/lib/repositories/blog.mock';
import { mockCareerRepository } from '@/lib/repositories/career.mock';
import { mockContactRepository } from '@/lib/repositories/contact.mock';
import { mockProductRepository } from '@/lib/repositories/product.mock';
import type {
  BlogRepository,
  CareerRepository,
  ContactRepository,
  ProductRepository,
} from '@/types/repositories';

/**
 * The composition root — the four bindings, and the ONLY place that names an
 * implementation.
 *
 * This is what PART13's swap costs when Express lands: four lines here, plus one new
 * file per repository. No UI component changes, because every consumer imports the
 * binding rather than the implementation, and every method is already async.
 *
 *   import { mockProductRepository } from './product.mock';
 *   import { apiProductRepository } from './product.api';   // v2
 *   export const productRepository: ProductRepository = apiProductRepository;
 *
 * PART13's Integration Checklist governs the swap, and its second item is the one
 * people skip: "Mock implementations removed only after API parity."
 *
 * NOTE: this module transitively imports `server-only` code. That is intentional —
 * importing it from a client component is a build error. Client components that need
 * the contact mock import `@/lib/repositories/contact.mock` directly, which imports
 * no content and carries no guard.
 */
export const productRepository: ProductRepository = mockProductRepository;
export const careerRepository: CareerRepository = mockCareerRepository;
export const blogRepository: BlogRepository = mockBlogRepository;
export const contactRepository: ContactRepository = mockContactRepository;
