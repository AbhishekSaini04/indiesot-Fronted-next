import {
  CERTIFICATE_NUMBER_PATTERN,
  CERTIFICATE_PREFIX,
  CERTIFICATE_SERIAL_CANONICAL_MAX,
  CERTIFICATE_SERIAL_MIN,
  CERTIFICATE_TYPE_BY_PREFIX,
  type CertificatePrefix,
} from '@/constants/certificate';
import type { CertificateType } from '@/types/certificate';

/**
 * ═══ THE CERTIFICATE NUMBER API — THE ONLY WAY TO TOUCH A NUMBER ═════════════
 *
 * `IS-[PREFIX]-[YEAR]-[SERIAL]`. Format, parse, validate, extract. Nothing else in
 * the codebase may split, slice, upper-case or regex a certificate number; every one
 * of those is a second implementation of this grammar, and the second implementation
 * is always the one that disagrees.
 *
 * ═══ WHY `utils/` AND NOT `lib/` — THIS IS THE ARCHITECTURAL DECISION ════════
 *
 * F2: "src/utils must stay pure. Anything framework- or project-aware belongs in
 * src/lib." Everything here is string in, string out. It imports constants and types
 * and nothing else — no `next`, no repository, no content.
 *
 * That purity is not tidiness, it buys two concrete things:
 *
 * 1. **It is not server-only.** `lib/certificate.ts` imports the repository, which is
 *    `import 'server-only'` — so anything importing IT is server-bound. A future
 *    client component that wants to validate a number as the user types must not have
 *    to choose between duplicating the regex and dragging the whole certificate
 *    registry into the browser bundle. This module is the third option.
 * 2. **It is testable and portable.** The same file can validate a number in a Node
 *    script, in an API route, or in the backend's TypeScript when PART13 lands. The
 *    grammar outlives the frontend.
 *
 * The split is: `utils/certificate-number.ts` knows what a number LOOKS like;
 * `lib/certificate.ts` knows which numbers EXIST. Those are different questions and
 * only the second one needs a database.
 *
 * ═══ THIS MODULE NEVER GENERATES A SERIAL ════════════════════════════════════
 *
 * Deliberate, and the brief is explicit: "The frontend must NEVER generate serial
 * numbers." There is no `nextSerial()` and there must not be. A serial is an
 * allocation against a registry — it needs a transaction and a uniqueness guarantee
 * that a browser (or a static build) cannot provide. Two tabs would allocate the same
 * number, and the duplicate would not surface until two people held certificates with
 * one identity.
 *
 * `formatCertificateNumber` FORMATS a serial someone else allocated. That is not the
 * same thing, and the distinction is the entire reason this comment exists.
 */

/**
 * The canonical form of user input. Run it FIRST, everywhere, always.
 *
 * `IS-int-2026-0001` typed by a recruiter and `IS-INT-2026-0001` printed on the
 * certificate are the same credential, and a portal that 404s the first is broken in a
 * way the user cannot diagnose.
 *
 * NFKC before upper-casing: a number pasted out of a PDF can carry full-width
 * characters (`ＩＳ－ＩＮＴ`) which LOOK identical and compare unequal. Unicode
 * normalisation is what makes "looks the same" and "is the same" agree — without it
 * the reader sees the number they expect and is told it does not exist.
 */
export function normalizeCertificateNumber(input: string): string {
  return input.normalize('NFKC').trim().toUpperCase();
}

/** The parts of a valid certificate number. */
export interface ParsedCertificateNumber {
  /** The canonical, normalised number — use THIS, not the caller's input. */
  readonly certificateNumber: string;
  readonly certificateType: CertificateType;
  readonly prefix: CertificatePrefix;
  /** Four-digit year, as a number. */
  readonly year: number;
  /** 1-based serial, as a number. `0001` -> 1. */
  readonly serial: number;
}

/**
 * Parse, or `null`. The single entry point — `isCertificateNumber`,
 * `extractCertificateType`, `extractYear` and `extractSerial` are all thin readers of
 * this, so there is exactly one place that knows how a number decomposes.
 *
 * Normalises first, so callers never have to remember to. Returns `null` rather than
 * throwing: an invalid number is an ordinary user input, not an exceptional condition,
 * and every call site here is a lookup that must answer "no" rather than crash.
 *
 * The capture groups are positional and match `CERTIFICATE_NUMBER_PATTERN`'s three:
 * prefix, year, serial. If that pattern ever grows a group, this breaks loudly at the
 * type level rather than silently returning the wrong field.
 */
export function parseCertificateNumber(input: string): ParsedCertificateNumber | null {
  const certificateNumber = normalizeCertificateNumber(input);
  const match = CERTIFICATE_NUMBER_PATTERN.exec(certificateNumber);
  if (!match) return null;

  const [, prefix, year, serial] = match;

  // `noUncheckedIndexedAccess` — a matched group is `string | undefined` to the
  // compiler even though the pattern guarantees all three. Narrow, never `!`.
  if (prefix === undefined || year === undefined || serial === undefined) return null;

  const certificateType = CERTIFICATE_TYPE_BY_PREFIX[prefix as CertificatePrefix];
  // Unreachable while the pattern is derived from the same map, and checked anyway:
  // the two could only disagree if someone hand-wrote the regex, which is exactly the
  // change this guard is here to fail on.
  if (!certificateType) return null;

  const serialNumber = Number.parseInt(serial, 10);
  if (serialNumber < CERTIFICATE_SERIAL_MIN) return null; // `IS-INT-2026-0000`

  return {
    certificateNumber,
    certificateType,
    prefix: prefix as CertificatePrefix,
    year: Number.parseInt(year, 10),
    serial: serialNumber,
  };
}

/** Structural validity only — whether it COULD be one of ours, not whether it exists. */
export function isCertificateNumber(input: string): boolean {
  return parseCertificateNumber(input) !== null;
}

/** The type -> prefix lookup. No component may hardcode `'INT'`. */
export function getCertificatePrefix(type: CertificateType): CertificatePrefix {
  return CERTIFICATE_PREFIX[type];
}

/**
 * Build a certificate number from its parts.
 *
 * **This formats; it does not allocate.** `serial` must come from whoever owns
 * uniqueness — today a human appending to `data/certificates.ts`, tomorrow the
 * backend. See the module note.
 *
 * Throws on an out-of-range serial or a non-four-digit year, and throwing is right
 * here where `parseCertificateNumber` returns null: parsing handles UNTRUSTED input
 * (a URL, a form) where "no" is an answer. This handles OUR OWN data, where a serial
 * of 0 or -1 is a programming error, and returning a quietly-wrong string would mint
 * an invalid identity onto a printed certificate.
 *
 * Serials at or below the canonical maximum are zero-padded to four digits; larger
 * ones render bare. That is the grammar in `constants/certificate.ts` and it is what
 * keeps one serial to exactly one string.
 */
export function formatCertificateNumber(
  type: CertificateType,
  year: number,
  serial: number,
): string {
  if (!Number.isInteger(year) || year < 1000 || year > 9999) {
    throw new Error(`Certificate year must be a four-digit integer (received ${year}).`);
  }
  if (!Number.isInteger(serial) || serial < CERTIFICATE_SERIAL_MIN) {
    throw new Error(
      `Certificate serial must be an integer >= ${CERTIFICATE_SERIAL_MIN} (received ${serial}).`,
    );
  }

  const padded =
    serial <= CERTIFICATE_SERIAL_CANONICAL_MAX ? String(serial).padStart(4, '0') : String(serial);

  return `IS-${CERTIFICATE_PREFIX[type]}-${year}-${padded}`;
}

export function extractCertificateType(input: string): CertificateType | null {
  return parseCertificateNumber(input)?.certificateType ?? null;
}

export function extractYear(input: string): number | null {
  return parseCertificateNumber(input)?.year ?? null;
}

export function extractSerial(input: string): number | null {
  return parseCertificateNumber(input)?.serial ?? null;
}

/** A validation outcome a UI can render directly. */
export type CertificateNumberValidation =
  | { readonly valid: true; readonly parsed: ParsedCertificateNumber }
  | { readonly valid: false; readonly message: string };

/**
 * Validate with a message a human can act on.
 *
 * ═══ THE MESSAGES NEVER QUOTE THE INPUT ══════════════════════════════════════
 *
 * Every string below is FIXED. That is a security property, not a style choice: this
 * runs on `/certificates/verify`, whose `?q=` is attacker-controllable, and a message
 * that echoed its input would make the page a reflector — a crafted link that appears
 * to make indiesoft.cloud say whatever the sender wants. The page decides separately
 * whether an input is safe to echo (it is, only once it matches the pattern).
 *
 * The messages also say nothing about the REGISTRY. "Not a valid number" and "no such
 * certificate" are different answers from different layers, and only this one is
 * reachable without a lookup — so it must never hint at whether a number exists.
 *
 * `isCertificateNumber` is the boolean; this is the one that talks. Both parse once.
 */
export function validateCertificateNumber(input: string): CertificateNumberValidation {
  const normalized = normalizeCertificateNumber(input);

  if (normalized.length === 0) {
    return { valid: false, message: 'Please enter a valid IndieSoft Certificate Number.' };
  }

  const parsed = parseCertificateNumber(normalized);
  if (parsed) return { valid: true, parsed };

  /**
   * One generic message, deliberately — NOT a per-part diagnosis ("the year is wrong",
   * "that prefix does not exist").
   *
   * A validator that names which SEGMENT is wrong is an oracle for the grammar: it
   * tells a probe which prefixes IndieSoft recognises, one guess at a time. The
   * example in the message teaches the format to an honest user in one line and
   * teaches a prober nothing they could not read off a certificate.
   */
  return {
    valid: false,
    message: 'Please enter a valid IndieSoft Certificate Number, for example IS-INT-2026-0001.',
  };
}
