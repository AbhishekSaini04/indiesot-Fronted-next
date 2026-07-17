import type { BlogPost } from '@/types/blog';
import type { Career } from '@/types/career';
import type { Certificate } from '@/types/certificate';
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

/**
 * The certificate registry. Same seam, same async rule (note 1 above), same `| null`
 * (note 2) — a certificate portal is a read model and nothing about it earns a new
 * pattern.
 *
 * ═══ `getByNumber`, NOT `getBySlug` ════════════════════════════════════════════
 *
 * [ENGINEERING DECISION] — the name only; the `Promise` + `| null` contract is
 * identical to the other three. A certificate number is an IDENTIFIER PRINTED ON A
 * PHYSICAL DOCUMENT, not a URL slug someone chose for readability. Calling it a slug
 * would invite the things slugs invite: regeneration from a title, normalisation for
 * prettiness, a `slugify()` on the way in. `IS-INT-2026-0001` is immutable because it
 * is on paper in someone's hands.
 *
 * ═══ THE ASYNC RULE IS NOT CEREMONY HERE ═══════════════════════════════════════
 *
 * For products it is foresight. For certificates it is the near-term plan: PART13's
 * backend is what will own issuance, and the owner's requirement is verbatim that
 * *"replacing the local data source with an API later requires changing only the data
 * layer"*. Every call site already `await`s, so that swap is `certificate.api.ts` plus
 * one binding line.
 *
 * ═══ WHY THERE IS NO `search()` METHOD ═════════════════════════════════════════
 *
 * Searching is domain logic over a list, not data access — it lives in
 * `lib/certificate.ts` on top of `getAll()`. Putting it here would mean every future
 * implementation reimplements matching, and the v2 API and the v1 mock would then
 * disagree about what "matches" means. The repository answers "what records exist";
 * the domain layer answers "which of them did the user mean".
 */
export interface CertificateRepository {
  getAll(): Promise<readonly Certificate[]>;
  /** `| null`, not `| undefined` — it feeds `notFound()` directly. */
  getByNumber(certificateNumber: string): Promise<Certificate | null>;
}
