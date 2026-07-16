'use server';

import { careerRepository } from '@/lib/repositories';
import { validateApplication } from '@/lib/validation';
import type { ApplicationSubmission, SubmissionResult } from '@/types/forms';

/**
 * THE SEAM BETWEEN A CLIENT FORM AND A SERVER-ONLY REPOSITORY. This file is the
 * resolution INTEGRATION.md §3 records, and it exists for one concrete reason:
 *
 * `career.mock.ts` carries `import 'server-only'` — including on `apply()` — because
 * the module imports `content/careers.ts` for its reads, and `server-only` is a
 * module-level guard. A client component importing `careerRepository` is therefore a
 * BUILD ERROR rather than a subtle regression. Correct, and it leaves the apply form
 * with no way to reach the repository. A Server Action is that way: `ApplyForm`
 * imports this function, Next replaces it with a fetch, and neither the repository
 * nor the content layer crosses into the browser bundle.
 *
 * `contact.mock.ts` needs none of this — it imports no content, so Phase 7's contact
 * form calls it directly. The difference is the content import, not the domain.
 *
 * WHY `lib/actions/` AND NOT `app/careers/[slug]/actions.ts`, which is the usual Next
 * convention: `ApplyForm` lives in `components/forms/`, and **nothing in
 * `components/` imports from `app/`** anywhere in this codebase. The layering runs
 * components → lib → repositories → content, one direction. Co-locating the action
 * with its route would make the first component to point back up the stack, to buy
 * proximity. §12.9 fixes `ApplyForm`'s props at `{ jobSlug }`, so the action cannot
 * arrive by prop either.
 *
 * WHAT THE v2 SWAP COSTS: nothing here. `careerRepository` is the binding; the day
 * `career.api.ts` replaces `career.mock.ts`, this file is unchanged and so is the
 * form. That is the property PART13's seam exists to buy.
 *
 * ═══ THE VALIDATION IS RE-RUN, AND THAT IS NOT BELT-AND-BRACES ═════════════════
 *
 * `ApplyForm` validates before it calls. This validates again, with the same
 * function, because **a Server Action is a public HTTP endpoint**. Next generates an
 * ID for it and anything can POST to it — the client check is a courtesy that saves a
 * round trip, never a control. Trusting it because "our form already checked" is
 * exactly how the endpoint becomes the unvalidated one.
 *
 * This is the ONLY export and it is `async`. Both are constraints rather than style:
 * a `'use server'` module may export only async functions, and **every export becomes
 * a callable endpoint** — so a stray helper exported from here is a new endpoint.
 */
export async function submitApplication(
  submission: ApplicationSubmission,
): Promise<SubmissionResult> {
  const errors = validateApplication(submission);

  if (errors.length > 0) {
    return {
      ok: false,
      message: 'Check the fields marked below and try again.',
      errors,
    };
  }

  // The repository decides whether the role is still open — not this function. It
  // owns the data and, after the v2 swap, it is the only party that can know.
  return careerRepository.apply(submission);
}
