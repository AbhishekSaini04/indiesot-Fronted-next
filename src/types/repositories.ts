import type { BlogPost } from '@/types/blog';
import type { Career } from '@/types/career';
import type { ApplicationSubmission, ContactSubmission, SubmissionResult } from '@/types/forms';
import type { Product } from '@/types/product';

/**
 * The seam. This file does not change when Express lands — only the
 * implementations in `src/lib/repositories/` are replaced.
 *
 * PART2 (Repository Pattern): "Although the project is frontend-only, create a
 * future-ready repository abstraction. UI should never know where data comes from."
 * PART13: "Replace repository implementations — not UI components."
 *
 * Two notes an implementer needs:
 *
 * 1. Every method returns a Promise even though the v1 mock reads a synchronous
 *    content module. That is the entire point: the call sites already `await`, so
 *    swapping in a real API changes no consumer. A synchronous v1 signature would
 *    force every call site to change in v2 — the outcome PART13 exists to prevent.
 *
 * 2. `| null`, not `| undefined`, on getBySlug — it feeds `notFound()` directly
 *    and reads as "looked, found nothing".
 */
export interface ProductRepository {
  getAll(): Promise<readonly Product[]>;
  getBySlug(slug: string): Promise<Product | null>;
}

export interface CareerRepository {
  getAll(): Promise<readonly Career[]>;
  getBySlug(slug: string): Promise<Career | null>;
  apply(submission: ApplicationSubmission): Promise<SubmissionResult>;
}

export interface BlogRepository {
  getAll(): Promise<readonly BlogPost[]>;
  getBySlug(slug: string): Promise<BlogPost | null>;
  /** PART4 (Related Posts). `limit` is required — no implicit default. */
  getRelated(slug: string, limit: number): Promise<readonly BlogPost[]>;
}

export interface ContactRepository {
  submit(submission: ContactSubmission): Promise<SubmissionResult>;
}
