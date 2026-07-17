import { certificateVerifyPath } from '@/constants/routes';
import { certificateRepository } from '@/lib/repositories';
import { absoluteUrl } from '@/lib/url';
import type { Certificate, CertificateStatistics } from '@/types/certificate';
import { isCertificateNumber, normalizeCertificateNumber } from '@/utils/certificate-number';

/**
 * THE CERTIFICATE DOMAIN LAYER — the only module any page, component or route reads
 * certificates through.
 *
 * The owner's requirement, verbatim: *"No component should know where data comes
 * from… Only helper functions should change. No UI changes should be necessary."*
 * That is this file. It sits on `certificateRepository`, so the v1→v2 swap is
 * `certificate.api.ts` plus one binding line in `lib/repositories/index.ts`, and
 * nothing below or above moves.
 *
 * ═══ WHY THE READS ARE ASYNC WHEN THE DATA IS A LOCAL ARRAY ════════════════════
 *
 * Because `types/repositories.ts` says so, and it is right: *"A synchronous v1
 * signature would force every call site to change in v2 — the outcome PART13 exists
 * to prevent."* A sync `getCertificateByNumber()` would satisfy the brief's letter
 * today and defeat its stated purpose the day the API lands. Every consumer already
 * `await`s.
 *
 * ═══ THIS MODULE IS SERVER-ONLY, TRANSITIVELY, AND THAT IS DELIBERATE ══════════
 *
 * It imports `@/lib/repositories`, which imports `certificate.mock.ts`, which is
 * `import 'server-only'`. So importing this file from a client component is a BUILD
 * ERROR — which is the point. See the security note in `certificate.mock.ts`: the
 * registry is named people, and the natural client-side search implementation would
 * publish all of them. The lookup form reaches this through a Server Action.
 *
 * ═══ EVERYTHING HERE IS CORRECT AT ZERO ═══════════════════════════════════════
 *
 * `certificates` is `[]` (owner ruling). No function below special-cases that — an
 * empty registry falls out of `.filter`, `.find` and `Set.size` naturally, which is
 * the test that the code is right rather than merely currently-passing.
 */

/**
 * ═══ THE NUMBER GRAMMAR LIVES IN `utils/certificate-number.ts`, NOT HERE ══════
 *
 * `normalizeCertificateNumber` and `isWellFormedCertificateNumber` were defined in
 * this file and are gone. They were pure string logic sitting inside a module that
 * imports the repository — so anything wanting to validate a number inherited
 * `server-only`, and the only escape was a second copy of the regex.
 *
 * The split is now: `utils/` knows what a number LOOKS like; this file knows which
 * numbers EXIST. Only the second question needs a database, and only the second
 * question is server-bound.
 *
 * Re-exported rather than merely moved, because this module is documented as the
 * certificate API and call sites should not have to know which half of it they need.
 * `isWellFormedCertificateNumber` is now `isCertificateNumber` — the brief's name.
 */
export {
  extractCertificateType,
  extractSerial,
  extractYear,
  formatCertificateNumber,
  getCertificatePrefix,
  isCertificateNumber,
  normalizeCertificateNumber,
  parseCertificateNumber,
  validateCertificateNumber,
} from '@/utils/certificate-number';

/**
 * The certificate's canonical public URL — DERIVED, never stored.
 *
 * The four consumers that must agree: the `<Link>`, the page's canonical, the JSON-LD
 * `@id`, and the QR code printed on the physical certificate. `types/certificate.ts`
 * has the full reasoning for why this is not a field; the short version is that F8
 * makes the stored form a lint error and a baked origin is wrong on every preview
 * deploy.
 */
export function verificationUrl(certificate: Certificate): string {
  return absoluteUrl(certificateVerifyPath(certificate.certificateNumber));
}

export async function getAllCertificates(): Promise<readonly Certificate[]> {
  return certificateRepository.getAll();
}

/**
 * The lookup. `null` means "looked, found nothing" — it feeds `notFound()` directly.
 *
 * Malformed input returns `null` WITHOUT touching the repository. That is not an
 * optimisation: an unanchored or unvalidated number reaching a data layer is the
 * shape of an enumeration or traversal probe, and this is a public, unauthenticated
 * read. Rejecting at the door means the registry is only ever queried with something
 * that could genuinely be one of ours.
 */
export async function getCertificateByNumber(
  certificateNumber: string,
): Promise<Certificate | null> {
  const normalized = normalizeCertificateNumber(certificateNumber);
  if (!isCertificateNumber(normalized)) return null;

  return certificateRepository.getByNumber(normalized);
}

/**
 * The result of a verification attempt. A discriminated union rather than
 * `Certificate | null`, because **the three ways to fail are not the same answer**
 * and a recruiter is entitled to the difference:
 *
 * - `malformed` — that is not an IndieSoft certificate number at all. Likely a typo.
 * - `not-found`  — well-formed, and IndieSoft has issued no such certificate. This is
 *   the answer that matters: it is the portal declining to confirm, which is the only
 *   thing standing between a forged certificate and a job offer.
 * - found + `status: 'Revoked'` — this certificate EXISTS and IndieSoft has withdrawn
 *   it. Collapsing this into "not found" would be a lie of omission in the forger's
 *   favour, and it is why revocation is a status and never a deletion.
 */
export type VerificationResult =
  | { readonly found: true; readonly certificate: Certificate }
  | { readonly found: false; readonly reason: 'malformed' | 'not-found' };

/**
 * PART13's future API boundary in miniature: one call, one honest answer.
 *
 * The Server Action calls this and branches on the result — found → redirect to the
 * certificate's permanent page; not found → the lookup page's not-found state. It
 * never says "verified": `status` does that, and `status` comes from the record.
 */
export async function verifyCertificate(certificateNumber: string): Promise<VerificationResult> {
  const normalized = normalizeCertificateNumber(certificateNumber);
  if (!isCertificateNumber(normalized)) {
    return { found: false, reason: 'malformed' };
  }

  const certificate = await certificateRepository.getByNumber(normalized);
  return certificate ? { found: true, certificate } : { found: false, reason: 'not-found' };
}

/**
 * ═══ CERTIFICATE NUMBER ONLY. NAME LOOKUP IS GONE AND MUST NOT COME BACK. ═════
 *
 * Owner ruling 2026-07-17: *"The verification portal should only accept the unique
 * Certificate Number… Do not publish searchable student directories."*
 *
 * An earlier version of this function also matched `studentName` by case-insensitive
 * substring, behind a 3-character minimum. **That was an unauthenticated PII
 * enumeration oracle and the minimum did not fix it** — three characters is `"SHA"`,
 * and a few hundred queries over common name fragments reconstructs the recipient
 * list. The portal's job is to answer ONE question — "is this certificate real?" — and
 * that question is only ever asked with the number in hand.
 *
 * This is also what every real credential authority does. AWS, Cisco and Credly all
 * verify by credential ID; none lets you type a surname. A directory of who interned
 * where is not a feature of a verification portal, it is a leak with a search box.
 *
 * ═══ WHY THIS RETURNS AN ARRAY FOR SOMETHING THAT YIELDS 0 OR 1 ═══════════════
 *
 * The signature is unchanged (`Promise<readonly Certificate[]>`) on purpose: it is
 * `Repository.getAll`-shaped, so the v2 API can implement it without a new contract,
 * and callers that already `.map` do not change. It simply cannot return more than one
 * element, because a certificate number is unique by construction.
 *
 * `getCertificateByNumber` is the better call for a single lookup and is what the
 * pages use. This exists because the brief names it.
 */
export async function searchCertificates(query: string): Promise<readonly Certificate[]> {
  const normalized = normalizeCertificateNumber(query);

  // Structural rejection BEFORE the repository is touched. Anything that is not a
  // complete, well-formed IndieSoft number is not a query — it is a probe.
  if (!isCertificateNumber(normalized)) return [];

  const certificate = await certificateRepository.getByNumber(normalized);
  return certificate ? [certificate] : [];
}

/**
 * The hub's counts. DERIVED on every call — no total is ever stored, so no total can
 * drift from the registry it describes.
 *
 * Every field is `0` today and the hub renders its empty state instead of a grid of
 * noughts (PART5: "No fake metrics"). The moment a record is appended these are true
 * without anyone editing a number — which is the whole reason the brief said
 * *"Calculate automatically. Never hardcode values."*
 *
 * `verified` counts `status === 'Verified'`, NOT `certificates.length`. A revoked
 * certificate is in the registry and must not be counted as verified — that is the
 * single number on this page a forger would most like us to get wrong.
 *
 * `Set` for the distinct counts: one recipient with two certificates is one student,
 * and two certificates in the same technology are one technology. Counting rows there
 * would inflate every figure on the page in the company's favour, which is the
 * direction that looks like marketing.
 */
export async function getStatistics(): Promise<CertificateStatistics> {
  const all = await certificateRepository.getAll();

  return {
    verified: all.filter((certificate) => certificate.status === 'Verified').length,
    students: new Set(all.map((certificate) => certificate.studentName)).size,
    internships: all.filter((certificate) => certificate.certificateType === 'Internship').length,
    industrialTrainings: all.filter(
      (certificate) => certificate.certificateType === 'Industrial Training',
    ).length,
    technologies: new Set(all.map((certificate) => certificate.technology)).size,
    colleges: new Set(all.map((certificate) => certificate.college)).size,
  };
}

/**
 * ═══ `groupCertificates` WAS HERE AND IS DELETED ══════════════════════════════
 *
 * It grouped a list of certificates by type/technology/college/university, and it was
 * in the original brief's helper list. It is gone for two reasons that compound:
 *
 * 1. **Nothing could call it.** Every surface that rendered a LIST of certificates is
 *    gone — the search results grid and `certificate-card.tsx` went with the ruling
 *    that lookup is by certificate number only. There is no list left to group.
 * 2. **Its purpose is now forbidden.** Grouping recipients by college or technology is
 *    the shape of a directory, and the privacy model is explicit: "Do not publish
 *    searchable student directories." A helper that assembles exactly that, sitting
 *    unused in the domain layer, is not dead code — it is dead code that reads as an
 *    invitation.
 *
 * If a private, authenticated admin view ever needs a breakdown, it should count per
 * status/type from `getStatistics()` rather than resurrect a grouper over PII.
 */

/** One day in milliseconds. Exact: `Date` arithmetic is on UTC instants, which have no DST. */
const MS_PER_DAY = 86_400_000;

/**
 * `startDate`→`endDate` as human duration. DERIVED, never stored — a stored "6 months"
 * beside dates two months apart is the discrepancy a recruiter reads as forgery, on
 * the one page that cannot afford to look sloppy.
 *
 * Calendar months, not `days / 30`: a three-month internship is three months to
 * everyone who was there, and 90/30 only accidentally agrees.
 *
 * ═══ TWO BUGS LIVED HERE. BOTH SHIPPED. BOTH ARE WORTH THE PARAGRAPHS. ════════
 *
 * **1. THE END DATE IS INCLUSIVE, BECAUSE IT IS PRINTED ON THE CERTIFICATE.**
 *
 * The first version treated the range as half-open and was wrong on exactly the dates
 * a real certificate carries. `endDate` is not an exclusive boundary this code chose —
 * it is the last day of the programme, printed on the artwork as
 * `[DD Month YYYY] to [DD Month YYYY]` and rendered verbatim by `certificate-info.tsx`
 * two rows above the duration. So:
 *
 *     1 Feb -> 28 Feb   (a full February)      gave "3 weeks"
 *     1 Jan -> 31 Mar   (a 3-month internship) gave "2 months"
 *     1 Jan -> 30 Jun   (a 6-month internship) gave "5 months"
 *
 * A verification page reading "Start 1 January · End 30 June · Duration 5 months" is
 * the precise failure the first line of this comment claims to prevent. `+ MS_PER_DAY`
 * converts the inclusive range the owner authors into the half-open one the
 * arithmetic needs, once, at the top — the alternative is every branch below being
 * off by a day in a way that only shows up on month boundaries.
 *
 * **2. UTC GETTERS, BECAUSE `new Date('2026-01-01')` IS UTC MIDNIGHT.**
 *
 * ECMAScript parses a date-only ISO string as UTC. Reading it back with the LOCAL
 * getters (`getMonth`, `getDate`) shifts the components a day backwards on every
 * runtime west of Greenwich — so `1 Jan -> 1 Jul` rendered "6 months" on the owner's
 * machine and "5 months" on a US contributor's build, frozen into a static file by
 * `dynamicParams = false`. Nothing would have caught it: the build is green, the page
 * renders, and the number is merely wrong.
 *
 * It is not a hypothetical class of bug either — it is the SAME hazard
 * `certificate-info.tsx` pins `timeZone: 'UTC'` on its formatter to avoid, and
 * `post-meta.tsx` and `verification-banner.tsx` do the same. This function was the one
 * date routine in the codebase not honouring that convention, which is exactly how it
 * ended up contradicting the dates rendered beside it.
 *
 * Returns `null` — not "0 days", not "Invalid Date" — when the dates are unusable or
 * inverted. The caller omits the row. A duration is a derived convenience; an
 * unparseable one means the record is wrong, and printing "NaN months" on a
 * verification page is worse than printing nothing.
 */
export function formatDuration(startDate: string, endDate: string): string | null {
  const start = new Date(startDate);
  const end = new Date(endDate);

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return null;
  if (end.getTime() < start.getTime()) return null;

  // Inclusive -> half-open. See note 1: `endDate` is the last day, not the boundary.
  const boundary = new Date(end.getTime() + MS_PER_DAY);

  const months =
    (boundary.getUTCFullYear() - start.getUTCFullYear()) * 12 +
    (boundary.getUTCMonth() - start.getUTCMonth()) -
    (boundary.getUTCDate() < start.getUTCDate() ? 1 : 0);

  /**
   * ═══ MONTHS ONLY FROM TWO. BELOW THAT, WEEKS. ════════════════════════════════
   *
   * This said `months >= 1` and the first production certificate caught it.
   * IS-INT-2026-6516 ran 20 June → 1 August 2026 — 43 days — and the artwork prints
   * **"6 Weeks"** in the programme's own name. `months >= 1` rendered **"1 month"**,
   * so the page would have shown `Duration: 1 month` directly above a certificate
   * image reading `6 Weeks Virtual Training program`. Beside each other. On the first
   * real credential.
   *
   * That is the exact failure the top of this comment claims the function prevents,
   * arriving through the derivation rather than through a stored field. Deriving
   * removes the risk of two values disagreeing; it does not remove the obligation to
   * derive the RIGHT one.
   *
   * The threshold is `>= 2` because that is how programmes are actually described:
   * short ones in weeks ("6 Weeks Internship"), long ones in months ("3 Months",
   * "6 Months"). Nobody advertises a 12-week internship and nobody says "1 month" for
   * six weeks. Checked against the shapes that exist:
   *
   *   20 Jun -> 1 Aug   (43d)  months=1  -> "6 weeks"    matches the paper
   *    1 Jan -> 31 Mar  (90d)  months=3  -> "3 months"
   *    1 Jan -> 30 Jun (181d)  months=6  -> "6 months"
   *    1 Jun -> 31 Jul  (61d)  months=2  -> "2 months"
   *
   * The residual: a programme billed as "1 Month" (say 1–30 June) renders "4 weeks".
   * True, and one word off its label. It is the better failure — "4 weeks" understates
   * nothing, while "1 month" understated six weeks by a third.
   */
  if (months >= 2) return `${months} months`;

  const days = Math.round((boundary.getTime() - start.getTime()) / MS_PER_DAY);
  if (days >= 7) {
    const weeks = Math.floor(days / 7);
    return `${weeks} ${weeks === 1 ? 'week' : 'weeks'}`;
  }

  return `${days} ${days === 1 ? 'day' : 'days'}`;
}
