import type { ApplicationSubmission, ContactSubmission, FieldError } from '@/types/forms';

/**
 * PART13: "Mirror validation on frontend." PART5: "Client-side validation."
 *
 * `lib/`, not `utils/` — `contact.mock.ts` already names this file as the home for
 * validation, and these rules know about domain types. `utils/` is the pure layer.
 *
 * PURE FUNCTIONS RETURNING `FieldError[]`, never throwing and never touching the DOM.
 * That is what lets the SAME rule run in the client form (for the instant error) and
 * inside the Server Action (because a client check is a courtesy, not a control — the
 * action is reachable without the form). One rule, two call sites, no drift.
 *
 * The messages are write-fresh microcopy under §14.4.1, which lists PART11's
 * exemplars. PART11's register: say what is wrong and what to do, never scold.
 */

/**
 * DELIBERATELY LOOSE, and the looseness is the point.
 *
 * "Something, an @, something, a dot, something" is the most a client can honestly
 * assert about an address. The RFC 5322 grammar permits quoted locals, IP literals
 * and comments; every "strict" regex on the internet rejects addresses that work, and
 * rejecting a real candidate's real address to feel rigorous is the worse failure by
 * a wide margin. Deliverability is only ever proven by sending mail.
 */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Trim-aware presence check — "   " is not a name. */
const isBlank = (value: string): boolean => value.trim().length === 0;

/**
 * PART5 §Career Detail (Apply Form); PART13's payload: `slug` + name + email + phone,
 * with an optional message. There is no `jobId` — see `types/forms.ts`.
 *
 * `message` is optional and therefore unvalidated when absent. A blank-but-present
 * message is also fine: "I have nothing to add" is a legitimate application.
 */
export function validateApplication(submission: ApplicationSubmission): readonly FieldError[] {
  const errors: FieldError[] = [];

  if (isBlank(submission.name)) {
    errors.push({ field: 'name', message: 'Tell us your name.' });
  }

  if (isBlank(submission.email)) {
    errors.push({ field: 'email', message: 'We need an email address to reply to.' });
  } else if (!EMAIL_PATTERN.test(submission.email)) {
    errors.push({ field: 'email', message: 'That does not look like an email address.' });
  }

  if (isBlank(submission.phone)) {
    errors.push({ field: 'phone', message: 'Add a phone number we can reach you on.' });
  }

  return errors;
}

/**
 * PART5 §Contact: "Client-side validation." The five fields are PART5's — Name,
 * Email, Company (optional), Subject, Message.
 *
 * SHARES `EMAIL_PATTERN` AND `isBlank` WITH `validateApplication` RATHER THAN
 * RESTATING THEM. Two email regexes in one codebase is how `/contact` starts
 * accepting an address `/careers` rejects, and nobody notices until someone reports
 * that one form works and the other does not.
 *
 * `company` IS DELIBERATELY UNVALIDATED. PART5 marks it optional, and "optional"
 * means absent is fine AND blank is fine — a rule that rejected `"  "` would be
 * inventing a requirement PART5 did not state.
 *
 * `subject` is checked for presence, not membership. The control is a native
 * `<select>` over a closed union, so a value outside it cannot come from the form;
 * a value outside it means the request did not come from the form, and that is the
 * repository's problem to reject, not this function's to enumerate.
 */
export function validateContact(submission: ContactSubmission): readonly FieldError[] {
  const errors: FieldError[] = [];

  if (isBlank(submission.name)) {
    errors.push({ field: 'name', message: 'Tell us your name.' });
  }

  if (isBlank(submission.email)) {
    errors.push({ field: 'email', message: 'We need an email address to reply to.' });
  } else if (!EMAIL_PATTERN.test(submission.email)) {
    errors.push({ field: 'email', message: 'That does not look like an email address.' });
  }

  if (isBlank(submission.subject)) {
    errors.push({ field: 'subject', message: 'Choose what this is about.' });
  }

  if (isBlank(submission.message)) {
    errors.push({ field: 'message', message: 'Tell us what you are building.' });
  }

  return errors;
}

/** The first error for a field, or `undefined`. What `FormField`'s `error` slot wants. */
export function errorFor(errors: readonly FieldError[], field: string): string | undefined {
  return errors.find((error) => error.field === field)?.message;
}
