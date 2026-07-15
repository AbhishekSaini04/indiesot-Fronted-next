import 'server-only';

import { openRoles } from '@/content/careers';
import type { CareerRepository } from '@/types/repositories';

/**
 * Server-only, including `apply`.
 *
 * The plan's note scopes `server-only` here to "the reads", implying `apply` stays
 * client-callable. That cannot hold in one module: `server-only` is a module-level
 * guard, and this module must import the content layer for its reads. Splitting
 * `apply` into a second file to dodge the guard would put half a repository in each
 * of two places for no gain.
 *
 * The resolution — recorded in INTEGRATION.md — is that Phase 6's client apply form
 * reaches this method through a Server Action rather than importing it. That keeps
 * the content layer off the client bundle, keeps one repository per domain, and
 * leaves the v2 swap untouched: only this file is replaced by `career.api.ts`.
 *
 * `contact.mock.ts` is the deliberate exception: it imports no content, so it needs
 * no guard and forms can call it directly.
 */
export const mockCareerRepository: CareerRepository = {
  getAll: async () => openRoles,

  getBySlug: async (slug) => openRoles.find((role) => role.slug === slug) ?? null,

  /**
   * PART6 mandates a mock async action; no endpoint ships in v1. Phase 6 implements
   * the submission flow against this method. It deliberately does not pretend to
   * persist anything.
   */
  apply: async (submission) => {
    const role = openRoles.find((candidate) => candidate.slug === submission.slug);

    if (!role) {
      return { ok: false, message: 'That role is no longer open.' };
    }

    return {
      ok: true,
      message: 'Thank you for applying. We will be in touch.',
    };
  },
};
