import type { Career } from '@/types/career';

/**
 * [OWNER INPUT REQUIRED] — no document names a single open role.
 *
 * An empty array is a valid, shippable v1 state: `/careers` renders the empty
 * state, and JobPosting JSON-LD is emitted only if real roles exist. Do not invent
 * openings — a fabricated job posting is both an honesty violation and, as
 * structured data, a search-engine one.
 *
 * See PROGRESS.md (OQ-7).
 */
export const openRoles: readonly Career[] = [];
