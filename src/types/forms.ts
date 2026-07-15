import type { Career } from '@/types/career';

/**
 * Element shape adopted verbatim from PART13's error array. Reusing it here IS
 * PART13's "Mirror validation on frontend."
 */
export interface FieldError {
  readonly field: string;
  readonly message: string;
}

/**
 * The DOMAIN result the UI consumes. PART6 (Contact Form) types it verbatim as
 * `{ ok: boolean, message: string }`.
 *
 * This is NOT PART13's `{ success, message, data, errors }` — that is the WIRE
 * envelope of a future Express API, and the two are not in conflict. PART13's own
 * architecture (Repository Interface -> API Client -> Express) mandates an API
 * Client layer whose job is exactly that mapping. The wire type lives in
 * `src/lib/api/` when it exists, never in `src/types`, and is never imported by a
 * component.
 *
 * One type for both forms [ENGINEERING DECISION]: contact and apply have
 * identical result semantics, so a ContactResponse plus an ApplicationResponse
 * would be the same three fields twice.
 *
 * Residual seam (recorded so it is not rediscovered later): a future API
 * returning 422 with per-field errors maps cleanly to `ok: false` + `errors`, but
 * a 500 with no body has only `message` to say it with. That is the correct place
 * to lose fidelity. See INTEGRATION.md.
 */
export interface SubmissionResult {
  readonly ok: boolean;
  readonly message: string;
  /**
   * The one addition to PART6's literal two fields, and it earns its place:
   * client-side validation must produce field errors today for PART4's
   * Form Field error slot and PART7's "Announce errors".
   */
  readonly errors?: readonly FieldError[];
}

/** PART5 (Contact). */
export type ContactSubject = 'Sales' | 'Support' | 'Careers' | 'General';

/** PART5 (Contact) — the five fields. */
export interface ContactSubmission {
  readonly name: string;
  readonly email: string;
  /** PART5: "Company (optional)". */
  readonly company?: string;
  readonly subject: ContactSubject;
  readonly message: string;
}

/**
 * PART13 (Careers) is the contract: apply via `:slug` in the path, plus a phone
 * field. There is no `jobId`.
 *
 * Note the architectural consequence, recorded in INTEGRATION.md: a backend
 * document reached through the repository seam and added a visible field to a UI
 * form. That is the one direction the seam does not insulate.
 */
export interface ApplicationSubmission {
  readonly slug: Career['slug'];
  readonly name: string;
  readonly email: string;
  readonly phone: string;
  readonly message?: string;
}
