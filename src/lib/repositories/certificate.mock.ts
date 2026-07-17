import 'server-only';

import { certificates } from '@/data/certificates';
import type { CertificateRepository } from '@/types/repositories';

/**
 * ═══ `import 'server-only'` IS A SECURITY CONTROL HERE, NOT A BUNDLE OPTIMISATION ══
 *
 * `product.mock.ts` says this line stops product descriptions leaking into the client
 * bundle — a size regression. **The same line on this file stops something else.**
 *
 * This module reads the certificate registry: recipients' full names, their colleges,
 * their universities, their mentors, their project titles. If a client component ever
 * imported it — directly, or through the `@/lib/repositories` barrel, or through a
 * helper that forgot — Next would serialize **every certificate IndieSoft has ever
 * issued into the JavaScript of every page**, readable with View Source by anyone.
 * That is not a slow page. That is publishing a roster of named people who did not
 * agree to be listed.
 *
 * It is also the exact shape of the mistake that is easiest to make: a "live
 * suggestions while typing" search box is the natural way to want to build this, and
 * the natural way to build THAT is to hand the array to the client and filter it
 * there. This line makes that a build error instead of a data breach.
 *
 * The consequence for design, stated once so it is not rediscovered: the lookup form
 * cannot read certificates. It reaches them through a **Server Action**, which is why
 * `lib/actions/certificates.ts` exists — the `career.mock.ts` precedent (*"Splitting
 * `apply` into a second file to dodge the guard would put half a repository in each of
 * two places for no gain"*).
 *
 * The `contact.mock.ts` exemption does not apply. That file carries no guard because
 * it imports no content and has nothing to leak; *"the difference is the content
 * import, not the domain."* This file imports the registry.
 *
 * ═══ ZERO RECORDS IS A CORRECT, SHIPPED STATE ══════════════════════════════════
 *
 * `certificates` is `[]` (owner ruling — see `data/certificates.ts`). Both methods are
 * already correct at zero: `getAll` returns the empty array and every consumer's
 * `.map`/`.filter`/`.length` degrades to nothing, and `getByNumber` finds nothing and
 * returns `null`, which is precisely what it would do for an unknown number against a
 * full registry. Nothing here is a placeholder waiting to be replaced — the same
 * shape `blogRepository` and `careerRepository` have shipped with since Phase 0.
 */
export const mockCertificateRepository: CertificateRepository = {
  getAll: async () => certificates,

  /**
   * Exact match, deliberately — no `toUpperCase()`, no `trim()`, no fuzzy fallback.
   *
   * Normalisation belongs at the EDGE (`lib/certificate.ts` / the Server Action),
   * before the lookup, so there is exactly one definition of "the same number". A
   * repository that quietly normalises is a repository whose v2 API implementation
   * will normalise differently — and then `/certificates/verify/is-int-2026-0001`
   * resolves on the mock and 404s in production, or worse, the reverse.
   */
  getByNumber: async (certificateNumber) =>
    certificates.find((certificate) => certificate.certificateNumber === certificateNumber) ?? null,
};
