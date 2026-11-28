'use server';

import { redirect } from 'next/navigation';

import { certificateVerifyPath, ROUTES } from '@/constants/routes';
import { normalizeCertificateNumber, verifyCertificate } from '@/lib/certificate';
import { allow, clientIp } from '@/lib/rate-limit';

/** A real number is 16 characters; anything far longer is not worth normalising. */
const MAX_INPUT_LENGTH = 64;
/** Lookups per IP per window. A person checks a few; a scraper checks thousands. */
const LOOKUPS_PER_WINDOW = 20;
const WINDOW_MS = 10 * 60 * 1000;

/**
 * THE LOOKUP. A native `<form action={…}>` posts here; this function decides where the
 * browser lands.
 *
 * ═══ WHY A SERVER ACTION RATHER THAN A CLIENT SEARCH ═══════════════════════════
 *
 * The same reason `careers.ts` exists — `certificate.mock.ts` is `import 'server-only'`,
 * so nothing in the browser can reach the registry — but the stakes are different and
 * worth stating plainly. For careers the guard prevents a bundle regression. Here it
 * prevents publishing the registry: every recipient's name, college and university,
 * readable in View Source, on every page that shipped the search index.
 *
 * So the lookup crosses the wire as a QUERY, not as a dataset. That is also exactly
 * what it will do when PART13's API lands — which is why the brief's "live suggestions
 * while typing" is the one requested feature not shipped here: implementing it against
 * local data means handing the browser the array, and implementing it properly means
 * an endpoint that does not exist yet. See PROGRESS.md.
 *
 * ═══ THIS IS A PUBLIC, UNAUTHENTICATED ENDPOINT ═══════════════════════════════
 *
 * Next assigns this an ID and anything can POST to it. There is no form validation to
 * trust because there is no client component — but the rule that matters is the same
 * one `careers.ts` states: the check happens HERE, on the input as received, or it
 * does not happen. `verifyCertificate` re-normalises and re-tests the pattern
 * regardless of what arrived.
 *
 * The endpoint is a certificate ORACLE by design — that is the product; a verification
 * portal that will not answer strangers is not a verification portal. What it must not
 * be is an ENUMERATION oracle, and it is not: it answers only about a complete,
 * exactly-matching certificate number. It never lists, never prefix-matches, and never
 * confirms a partial. `MIN_NAME_QUERY_LENGTH` in `lib/certificate.ts` is the other
 * half of that.
 *
 * Only one export, and it is async — both are hard constraints of `'use server'`, not
 * style: **every export from this module becomes a callable public endpoint.** A
 * "helper" exported from here is a new endpoint nobody reviewed.
 */
export async function lookupCertificate(formData: FormData): Promise<void> {
  const raw = formData.get('certificateNumber');

  /**
   * `FormData.get` returns `string | File | null`. The `File` arm is not paranoia: a
   * multipart POST with a file part under this name is trivial to send, and
   * `String(file)` would stringify to `[object File]` and then fail the pattern —
   * working by accident. `typeof` makes the rejection deliberate.
   */
  const submitted = typeof raw === 'string' ? raw.slice(0, MAX_INPUT_LENGTH) : '';

  if (!allow(`cert:${await clientIp()}`, LOOKUPS_PER_WINDOW, WINDOW_MS)) {
    redirect(`${ROUTES.certificatesVerify}?e=rate`);
  }

  const result = await verifyCertificate(submitted);

  if (result.found) {
    /**
     * Redirect to the certificate's PERMANENT URL rather than rendering the result
     * here. That path is the one printed on the certificate and encoded in its QR
     * code, so the form and the QR must land on the same page or there are two
     * verification surfaces that can disagree.
     *
     * It is also what makes a verification shareable: a recruiter can send the URL to
     * a colleague. A result rendered at `/certificates/verify` after a POST is a page
     * that only exists for the person who submitted the form.
     *
     * Built from the RECORD's number, not the submitted string — the submission may
     * be `is-int-2026-0001` and the canonical URL must be the printed casing.
     */
    redirect(certificateVerifyPath(result.certificate.certificateNumber));
  }

  /**
   * ═══ THE TWO FAILURES ARE DIFFERENT ANSWERS AND GET DIFFERENT URLS ══════════
   *
   * Both land on `/certificates/verify` at **200**, never a 404 — the lookup page
   * exists and is reporting a result, and a lookup that returns nothing is a valid
   * result rather than a missing page. (`/certificates/verify/{unknown}` IS a 404,
   * because that URL claims a certificate exists. Two surfaces, two codes.)
   *
   * But they are not the same answer, and an earlier version sent both to
   * `?q=<whatever was typed>`. That was wrong twice, and the second was a real hole:
   *
   * - **`malformed`** — not an IndieSoft number at all; the registry was never
   *   consulted. Echoing it back reports nothing useful and is unsafe: `?q=` is
   *   attacker-controllable, so echoing arbitrary text turns this page into a
   *   reflector for crafted links. It gets a FIXED FLAG — `?e=format` — which the page
   *   maps to a fixed message. Nothing the submitter typed reaches the DOM.
   * - **`not-found`** — a well-formed IndieSoft number that was never issued. Here the
   *   echo IS the value: "IS-INT-2026-9999 could not be verified" is an answer; "not
   *   found" is a shrug. And it is safe, because it has already passed
   *   `CERTIFICATE_NUMBER_PATTERN` — the only strings that can reach `?q=` are
   *   `IS-(INT|TRN)-dddd-dddd`. The page re-validates regardless; a URL is not a
   *   promise, whoever wrote it.
   *
   * `redirect()` throws — control never reaches the end of this function. It must be
   * OUTSIDE any try/catch that would swallow the thrown signal, which is why this file
   * has none.
   */
  if (result.reason === 'malformed') {
    redirect(`${ROUTES.certificatesVerify}?e=format`);
  }

  redirect(
    `${ROUTES.certificatesVerify}?q=${encodeURIComponent(normalizeCertificateNumber(submitted))}`,
  );
}
