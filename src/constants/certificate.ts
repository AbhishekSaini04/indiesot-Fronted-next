import type { CertificateType } from '@/types/certificate';

/**
 * ═══ THE PORTAL MUST BE ABLE TO SAY NO ═════════════════════════════════════════
 *
 * The original spec typed status as `'Verified'` — a single-member union. That is not
 * a narrow type, it is a **structural inability to ever revoke a credential**: every
 * certificate would be verified by construction, and a verification portal that can
 * only answer "yes" is not verifying anything, it is displaying.
 *
 * Owner ruling 2026-07-17: widen it. All three members ship even though only
 * 'Verified' has any records (there are none — see `data/certificates.ts`), because
 * the alternative is discovering on the day a certificate must be revoked that the
 * type, the badge, the JSON-LD and every consumer change together. Revocation then
 * ships as DATA, not as a refactor.
 *
 * Order is severity, not alphabet: the affirmative first, the two negatives after.
 *
 * 'Expired' is distinct from 'Revoked' and the difference is not cosmetic. Revoked
 * means the credential was WITHDRAWN — misconduct, error, fraud. Expired means it
 * lapsed on its own terms. Collapsing them would tell a recruiter that a lapsed
 * certificate was taken away from someone. A component already had to be deleted for
 * making exactly that collapse in a single subtraction; see `certificate-stats.tsx`.
 */
export const CERTIFICATE_STATUSES = ['Verified', 'Revoked', 'Expired'] as const;

/**
 * ═══ THE CERTIFICATE NUMBER — THE ONE IMMUTABLE IDENTIFIER ═══════════════════
 *
 * `IS-[PREFIX]-[YEAR]-[SERIAL]`, e.g. `IS-INT-2026-0001`.
 *
 * This file is the SINGLE SOURCE OF TRUTH for the grammar. The prefix map below is
 * the only place a prefix string is written; the pattern, the parser, the validator
 * and the reverse lookup are all DERIVED from it. Adding a ninth certificate type is
 * one line in `CERTIFICATE_PREFIX` and nothing else — that is the property that keeps
 * this from needing a redesign at 10,000 certificates.
 *
 * The number is printed on paper, encoded in a QR code, and is the URL of the
 * verification page. Once a certificate is in someone's hands, every part of this
 * grammar is frozen: changing it does not break a link, it invalidates an artifact
 * that has already left the building.
 *
 * ═══ TRN CHANGED MEANING ON 2026-07-17. IT WAS FREE. IT NEVER WILL BE AGAIN. ══
 *
 * The first version of this file mapped `TRN -> Industrial Training`. This one maps
 * `TRN -> Training` and gives Industrial Training the new prefix `IT`.
 *
 * That is a SILENT SEMANTIC REVERSAL of an immutable identifier. Any `IS-TRN-2026-*`
 * issued under the old map would, after this change, verify as a different KIND of
 * credential than the paper in the holder's hand says — with no error, no mismatch,
 * and nothing to detect it. It is safe only because the registry was empty and
 * IndieSoft had issued nothing (`data/certificates.ts`).
 *
 * The rule this establishes, and it is the most important one here: **a prefix, once
 * issued against, is permanent.** To retire a type, stop issuing it — leave its entry
 * in the map forever so its historical numbers keep resolving. Never reassign a
 * prefix to a different meaning. Never reuse a retired one.
 */

/**
 * Type -> prefix. **The only place a prefix literal is written.**
 *
 * `satisfies Record<CertificateType, string>` is the guard: add a member to
 * `CertificateType` without giving it a prefix and this fails to compile. That is what
 * makes the map exhaustive by construction rather than by review — the same mechanism
 * `PRODUCT_STATUSES` uses, and the reason no component may hardcode `'INT'`.
 *
 * Prefixes are 2-3 characters and that asymmetry is fine: every segment is delimited
 * by `-`, so `IS-IT-2026-0001` and `IS-INT-2026-0001` are unambiguous. It also means
 * the alternation order in the derived pattern is irrelevant — a prefix cannot
 * partially match another and then swallow the delimiter.
 */
export const CERTIFICATE_PREFIX = {
  Training: 'TRN',
  Internship: 'INT',
  'Industrial Training': 'IT',
  'Project Completion': 'PC',
  'Letter of Recommendation': 'LOR',
  Appreciation: 'APP',
  Achievement: 'ACH',
  Participation: 'PAR',
} as const satisfies Record<CertificateType, string>;

/** `'TRN' | 'INT' | 'IT' | …` — derived, never restated. */
export type CertificatePrefix = (typeof CERTIFICATE_PREFIX)[CertificateType];

/**
 * The eight types, in issuance order rather than alphabetical. Derived from the map's
 * keys so the two can never disagree about which types exist.
 *
 * `Object.keys` widens to `string[]`, so the cast to the key tuple is unavoidable —
 * it is the one assertion in this file and it is safe because the object is `as const`
 * and the type is derived from the same literal. `satisfies` cannot express it.
 */
export const CERTIFICATE_TYPES = Object.keys(CERTIFICATE_PREFIX) as readonly CertificateType[];

/**
 * Prefix -> type. DERIVED from the forward map, never hand-written.
 *
 * Two hand-maintained maps for one fact is the `SITEMAP_PRIORITY` regression: "two
 * sources of truth for one fact, and the one that drifts is always the one nobody is
 * looking at." Here the drifting one would silently resolve a real certificate number
 * to the wrong kind of credential.
 */
export const CERTIFICATE_TYPE_BY_PREFIX = Object.fromEntries(
  Object.entries(CERTIFICATE_PREFIX).map(([type, prefix]) => [prefix, type]),
) as Readonly<Record<CertificatePrefix, CertificateType>>;

/**
 * ═══ THE SERIAL: FOUR DIGITS, AND A DOCUMENTED WAY OUT ═══════════════════════
 *
 * The brief says "four-digit serial with leading zeros" AND "scalable to millions of
 * certificates". Those are in tension, and it is worth being precise about how much:
 * four digits is **9,999 certificates per type, per year**. Eight types over five
 * years is ~400k, not millions — and one popular programme issuing 10,000 internship
 * certificates in a single year exhausts `INT` for that year on its own.
 *
 * So the canonical form is exactly four digits (`0001`), and the grammar ALSO accepts
 * five-or-more **with no leading zero** (`10000`). Every number the brief calls valid
 * stays valid; the ceiling simply stops being a cliff. The stated goal — "five years
 * from now… requires no redesign" — is the reason this is not left at a hard 9,999.
 *
 * THE LEADING-ZERO RULE IS WHAT MAKES IT SAFE. Without it, `0001` and `00001` are two
 * strings for one serial, and a "globally unique" identifier with two spellings is not
 * unique — it is two rows, two QR codes and two verification URLs for one certificate.
 * `(\d{4}|[1-9]\d{4,})` gives every serial exactly ONE canonical string, forever.
 */
const SERIAL_PATTERN_SOURCE = '(?:\\d{4}|[1-9]\\d{4,})';

/** The last serial expressible in the canonical four-digit form, per type per year. */
export const CERTIFICATE_SERIAL_CANONICAL_MAX = 9999;

/** Serials are 1-based. There is no `IS-INT-2026-0000`. */
export const CERTIFICATE_SERIAL_MIN = 1;

/**
 * THE ONE REGULAR EXPRESSION. Everything that validates, parses or extracts a
 * certificate number goes through `utils/certificate-number.ts`, which uses this.
 *
 * DERIVED from `CERTIFICATE_PREFIX` — adding a type extends the pattern automatically.
 * A hand-written alternation here would be a second list of prefixes, and the day it
 * fell behind the map, a freshly-issued number would fail validation and the holder
 * would be told their real certificate is not one of ours.
 *
 * Anchored (`^…$`). An unanchored pattern only asks whether a match exists ANYWHERE,
 * so `../../etc/IS-INT-2026-0001?x=1` would pass — and this value reaches a route
 * segment and a repository lookup.
 *
 * **No `g` flag, ever.** `g` makes `.test()` stateful via `lastIndex`, so alternating
 * calls return false on every second identical input. Invisible in a unit test that
 * checks one value; fatal in a lookup that checks many.
 */
export const CERTIFICATE_NUMBER_PATTERN = new RegExp(
  `^IS-(${Object.values(CERTIFICATE_PREFIX).join('|')})-(\\d{4})-(${SERIAL_PATTERN_SOURCE})$`,
);

/**
 * The blank certificate artwork — the owner's official design, supplied 2026-07-17.
 *
 * ═══ THIS IS A TEMPLATE. IT IS NOT A CERTIFICATE. ══════════════════════════════
 *
 * The artwork contains, as literal printed text: "Recipient Name",
 * "Certificate ID: IS/________/20", "[PROGRAM / TECHNOLOGY NAME]",
 * "[DD Month YYYY] to [DD Month YYYY]", "QR CODE HERE", "Date: ___________".
 *
 * So it MUST NOT be rendered on a verification page. A page saying "VERIFIED
 * CERTIFICATE — <a real person>" beside an image reading "Recipient Name" is a blank
 * form presented as that person's credential, on the one page whose entire product is
 * trust. `Certificate.certificateImage` — a PER-RECORD path — is what a verification
 * page renders. This constant has exactly one honest use: a labelled SPECIMEN on the
 * hub, answering "what does an IndieSoft certificate look like?".
 *
 * Dimensions are the real file's, restated for `next/image` so the box is reserved
 * before the bytes land (PART7: no CLS). 1492×1054 is A4 landscape to within 0.1%.
 *
 * The master is 96 DPI — ~128 DPI at A4, BELOW the 300 DPI a print house expects.
 * That is a fidelity limit of the artwork, not something resizing can fix.
 */
export const CERTIFICATE_TEMPLATE = {
  src: '/certificates/template.png',
  width: 1492,
  height: 1054,
} as const;
