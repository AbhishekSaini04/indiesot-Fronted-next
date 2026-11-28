import { ROUTES } from '@/constants/routes';
import type { EmptyStateContent, TimelineStep } from '@/types/marketing';

/**
 * THE CERTIFICATE PORTAL'S COPY. Records live in `src/data/certificates.ts`; this is
 * only the prose around them.
 *
 * The split is F3's whole point — *"content is data. It may import types and
 * constants only, so a CMS swap replaces the source alone."* This module imports
 * `ROUTES` and types and nothing else, so no component here restates a string
 * (MASTER_PROMPT: no hardcoded strings in components).
 *
 * ═══ WHAT THIS COPY MAY NOT DO ════════════════════════════════════════════════
 *
 * Every sentence below is about the PORTAL — how verification works, what a
 * certificate carries, what to do when a number is not found. Not one makes a claim
 * about a person, a cohort, a partner college or a number of certificates issued.
 * With `certificates = []` any such claim would be false today; with records it would
 * be a fact the registry already states and prose would only drift from.
 */

/**
 * PART4 (Hero). `title` and `description` are the brief verbatim.
 *
 * `secondaryCta` targets `/careers#internships` — an anchor that already ships
 * (`app/careers/page.tsx` renders `<Section id="internships">`) and is already in
 * `content/cta.ts`'s live-target set. It is NOT a new page; "Apply for Internship"
 * must land somewhere real or it is the dead link `isLiveTarget` exists to catch.
 */
export const certificatesHero = {
  eyebrow: 'Verification',
  title: 'Certificate Verification Portal',
  description:
    'Verify the authenticity of Internship and Industrial Training Certificates issued by IndieSoft.',
  primaryCta: { label: 'Verify Certificate', href: ROUTES.certificatesVerify },
  secondaryCta: {
    label: 'Contact IndieSoft',
    href: ROUTES.contact,
    variant: 'secondary',
  },
} as const;

/** PART4 (Hero) — the `/certificates/verify` page's own header. */
export const verifyHero = {
  eyebrow: 'Verification',
  title: 'Verify a Certificate',
  description:
    'Enter the certificate number exactly as printed on the certificate, including the IS- prefix.',
} as const;

/**
 * THE HUB'S EMPTY STATE — the real v1 state, not a hypothetical. `certificates` is
 * `[]`.
 *
 * PART11: "Explain why. Suggest the next action." The hard part is what it does NOT
 * say. It does not apologise, does not promise a date, and does not imply a programme
 * is running — whether one is, and when, are facts about the company that no document
 * supplies. It states the registry is empty, says what will appear here, and offers
 * the internships anchor. That is the whole honest surface.
 *
 * The `rolesEmptyState` precedent, including its authoring rule: state the fact,
 * offer the next action, stop.
 */
export const certificatesEmptyState: EmptyStateContent = {
  title: 'No certificates have been published yet',
  description:
    'Verified Internship and Industrial Training certificates will appear here once IndieSoft has issued them. Every issued certificate gets a permanent verification page at its own certificate number.',
  action: { label: 'Contact IndieSoft', href: ROUTES.contact },
};

/**
 * THE NOT-FOUND STATE — `description` is the brief verbatim.
 *
 * `EmptyState`, not `ErrorState`, and the distinction is load-bearing rather than
 * pedantic: a lookup that returns nothing is a VALID RESULT, not a failed request.
 * `ErrorState` means "we could not ask"; this means "we asked, and there is no such
 * certificate". A recruiter holding a forged number must be told the second thing.
 *
 * `ErrorState` is also mechanically unavailable on this route: its `onRetry` is a
 * function prop and a Server Component cannot pass one — the trap the kitchen-sink
 * specimen already caught once (PROGRESS.md:449).
 *
 * Both actions are hrefs because `CallToAction` is href-only by design. "Verify
 * Another Certificate" is a link back to the lookup, which is exactly what a reset is
 * on a server-rendered page — no client state to clear.
 */
export const certificateNotFoundState: EmptyStateContent = {
  title: 'Certificate Not Found',
  description:
    'The certificate number you entered could not be verified. Please verify the Certificate Number or contact IndieSoft if you believe this is an error.',
  action: { label: 'Verify Another Certificate', href: ROUTES.certificatesVerify },
  secondaryAction: { label: 'Contact Us', href: ROUTES.contact, variant: 'secondary' },
};

/**
 * A MALFORMED number is a different answer from an UNKNOWN one, and the portal says
 * so. `IS-INT-2026-0001` that was never issued is "we checked, no such certificate";
 * `hello` is "that is not one of our numbers at all" — the second is almost always a
 * typo or a paste error, and telling that reader "could not be verified" sends them
 * looking for a conspiracy instead of a missing hyphen.
 *
 * The distinction is also a security property: the malformed branch NEVER touches the
 * registry (`lib/certificate.ts` rejects at the door), so this message is the portal
 * confirming nothing at all. It is deliberately a FIXED string keyed off a flag in the
 * URL rather than an echo of what was typed — see the reflection note in
 * `app/certificates/verify/page.tsx`.
 */
/** Shown when one visitor makes too many lookups in a short time. */
export const certificateRateLimitState: EmptyStateContent = {
  title: 'Too many lookups',
  description:
    'You have checked many certificates in a short time. Wait ten minutes and try again, or scan the QR code on the certificate to open its verification page directly.',
  action: { label: 'Contact Us', href: ROUTES.contact },
};

export const certificateFormatErrorState: EmptyStateContent = {
  title: 'That is not an IndieSoft certificate number',
  description:
    'IndieSoft certificate numbers look like IS-INT-2026-0001 or IS-TRN-2026-0001. Check the number printed on the certificate, or scan its QR code to open its verification page directly.',
  action: { label: 'Verify Another Certificate', href: ROUTES.certificatesVerify },
  secondaryAction: { label: 'Contact Us', href: ROUTES.contact, variant: 'secondary' },
};

/**
 * "How verification works" — reuses `marketing/timeline.tsx` rather than a second
 * timeline. `TimelineStep` is `{ title, description }` and that is the entire type:
 * `date`, `icon` and `step` are documented deliberate deletions, and the component
 * renders `{index + 1}` inside a real `<ol>`.
 *
 * That shape fits THIS content exactly — a three-step process, numbered, in order —
 * and it is why the timeline belongs on the hub and NOWHERE NEAR the detail page. A
 * certificate's issue→expiry chronology is dates, not a numbered procedure; rendering
 * it here would announce "step 1 of 3" for a date to a screen reader.
 */
export const verificationSteps: readonly TimelineStep[] = [
  {
    title: 'Find the certificate number',
    /**
     * The prefixes are NOT listed. There are eight (`CERTIFICATE_PREFIX`), and listing
     * them here would be a second copy of the map — the one that still says
     * "IS-TRN = Industrial Training" a year after TRN was reassigned to Training. The
     * reader does not need the table: the number is printed in front of them.
     */
    description:
      'Every IndieSoft certificate prints a unique number in the format IS-XXX-YYYY-NNNN, for example IS-INT-2026-0001. It appears on the certificate itself and is encoded in its QR code.',
  },
  {
    title: 'Enter it, or scan the QR code',
    description:
      'Scanning the QR code opens this portal at that certificate directly. Entering the number by hand reaches the same page.',
  },
  {
    title: 'Read the result',
    description:
      'A match shows the certificate exactly as issued, with its status. A number that does not match any issued certificate returns a not-found page — the portal never confirms a certificate it cannot find.',
  },
];

/**
 * The "Verification Information" explainer. Prose only — it describes what a
 * certificate carries; it renders no QR and no number of its own.
 *
 * The QR bullet is worth its comment: by the time this text is on screen the reader
 * has already used the QR, because scanning it is what opened this page. It is here
 * for the recruiter who typed the number instead and is asking "is this how it is
 * supposed to work?".
 */
export const verificationInfo = {
  title: 'How an IndieSoft certificate proves itself',
  description:
    'Every certificate IndieSoft issues carries three independent references back to this portal.',
  points: [
    {
      title: 'A unique certificate number',
      description:
        'Printed on the certificate. It is permanent, never reissued, and it is the address of this page.',
    },
    {
      title: 'A QR code',
      description:
        'Printed on the certificate. Scanning it opens this verification page for that certificate — it encodes this URL and nothing else.',
    },
    {
      title: 'An online verification URL',
      description:
        'The same address as the QR code, in a form you can type. It resolves only for certificates IndieSoft has actually issued.',
    },
  ],
} as const;

/** The "Issued By" card. The legal entity comes from `SITE.legalName`, never a literal here. */
export const issuerCard = {
  title: 'Issued by',
  /**
   * The issuer claim, and the only one this card makes. It says IndieSoft issued the
   * certificate — which the registry's existence is evidence for — and does not
   * assert accreditation, recognition or affiliation with any university, none of
   * which any document supports.
   */
  status: 'Verified Issuer',
  websiteLabel: 'Official website',
  verificationUrlLabel: 'Verification URL',
} as const;
