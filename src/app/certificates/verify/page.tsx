import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

import { CertificateLookupForm } from '@/components/certificates/certificate-lookup-form';
import { Breadcrumb } from '@/components/layout/breadcrumb';
import { Container } from '@/components/ui/container';
import { EmptyState } from '@/components/ui/empty-state';
import { Heading } from '@/components/ui/heading';
import { Section } from '@/components/ui/section';
import { certificateVerifyPath, ROUTES } from '@/constants/routes';
import {
  certificateFormatErrorState,
  certificateRateLimitState,
  certificateNotFoundState,
  verifyHero,
} from '@/content/certificates';
import { getCertificateByNumber } from '@/lib/certificate';
import { buildMetadata } from '@/lib/metadata';
import type { BreadcrumbItem } from '@/types/navigation';
import { normalizeCertificateNumber, validateCertificateNumber } from '@/utils/certificate-number';

export const metadata: Metadata = buildMetadata({
  index: false,
  title: 'Verify a Certificate',
  description: verifyHero.description,
  path: ROUTES.certificatesVerify,
});

/**
 * `searchParams` is a Promise in Next 15, exactly like `params`. A value can be
 * `string | string[]` — a URL may repeat a key (`?q=a&q=b`), which is trivially easy
 * to send and would otherwise reach `String()` as "a,b".
 */
interface PageProps {
  readonly searchParams: Promise<{
    readonly q?: string | string[];
    readonly e?: string | string[];
  }>;
}

/** `?q=a&q=b` -> `''`. A repeated key is not a query, it is a probe. */
function single(value: string | string[] | undefined): string {
  return typeof value === 'string' ? value : '';
}

/**
 * `/certificates/verify` — the lookup form, and where a failed lookup lands.
 *
 * ═══ 200 HERE, 404 ON THE CERTIFICATE URL. THE SPINE OF THE ROUTE TREE. ═══════
 *
 *   a URL that NAMES a certificate claims one exists  -> 404 if it does not
 *   a URL that names a FORM claims a form exists      -> 200, reporting a result
 *
 * A lookup returning nothing is a valid result, not a missing page. It is also the
 * better experience for the overwhelmingly common cause — a typo — because the number
 * stays in the field and the reader fixes one character instead of reversing out of a
 * dead end.
 *
 * ═══ THE `?q=` GATE IS A PRIVACY CONTROL, AND IT WAS WRONG ════════════════════
 *
 * An earlier version gated the echo on `/^[A-Z0-9-]{0,32}$/`, which admits `ABHISHEK`.
 * At the time `searchCertificates` also matched recipient NAMES by substring, so that
 * one loose character class was the whole of an **unauthenticated PII enumeration
 * oracle**: `?q=SHA`, `?q=KUM`, `?q=PAT` and a few hundred more reconstructs the
 * recipient list from a static site with no login. It was a GET. It was crawlable.
 *
 * Two independent fixes, either of which closes it, both applied because a control
 * with one layer is a control with none:
 *
 * 1. `searchCertificates` matches the certificate number ONLY — name lookup is gone
 *    from the domain layer (owner ruling; see `lib/certificate.ts`).
 * 2. This gate is now `CERTIFICATE_NUMBER_PATTERN` — the real pattern, anchored. The
 *    only strings that survive are `IS-(INT|TRN)-dddd-dddd`. That is what the
 *    comment on the old gate already CLAIMED, which is the lesson: the prose was
 *    right and the regex was not, and only the regex ships.
 *
 * ═══ A REJECTED QUERY MUST STILL RENDER AN ANSWER ════════════════════════════
 *
 * The old code derived "did we search?" from the SANITISED value, so anything the
 * gate rejected produced a completely silent page: no message, no empty state, and
 * the submitted text wiped from the field. The reader saw a blank form and no idea
 * why. `attempted` (what may be echoed) and `searched` (whether to report) are now
 * separate — a rejected query still gets an answer, it just gets a fixed one.
 */
export default async function VerifyCertificatePage({ searchParams }: PageProps) {
  const params = await searchParams;

  const rawQuery = single(params.q).slice(0, 64);
  const rateLimited = single(params.e) === 'rate';
  const normalized = normalizeCertificateNumber(rawQuery);

  /**
   * Only a complete, well-formed IndieSoft number may be echoed back into the DOM.
   * Everything else is reported with a fixed message that quotes nothing.
   *
   * `validateCertificateNumber` rather than a regex call: the grammar has exactly one
   * implementation (`utils/certificate-number.ts`), and a page that tests the pattern
   * itself is a second one — the copy that will still accept `IS-TRN-…` the day a
   * prefix changes meaning.
   */
  const validation = validateCertificateNumber(normalized);
  const isWellFormed = validation.valid;
  const attempted = isWellFormed ? normalized : '';

  const formatError =
    single(params.e) === 'format' || (rawQuery.trim().length > 0 && !isWellFormed);

  /**
   * ═══ A WELL-FORMED `?q=` IS RE-LOOKED-UP. NEVER ASSUMED TO BE A MISS. ════════
   *
   * The obvious shortcut — "the action only redirects here when it found nothing, so a
   * well-formed `?q=` must be a miss" — is FALSE, and it fails in the one direction a
   * verification portal must never fail in. This URL is craftable, bookmarkable and
   * shareable: `/certificates/verify?q=IS-INT-2026-0001` typed by hand, or kept from a
   * session before that certificate was issued, would have rendered
   * **"Certificate Not Found" for a certificate that is in the registry** — the portal
   * denying a real credential to the person holding it. Caught by testing the URL
   * rather than the flow that normally produces it.
   *
   * So the number is looked up, and a hit REDIRECTS to its permanent page rather than
   * rendering a result here. That keeps one verification surface: the page the QR code
   * points at, the page the action redirects to, and the page a hand-typed `?q=` lands
   * on are all the same URL. Two surfaces that can answer the same question are two
   * surfaces that can disagree.
   *
   * The cost is one repository read on a path that is almost never taken. The
   * enumeration worry it trades against is nil: `?q=` has already been narrowed to a
   * complete, exact `IS-(INT|TRN)-dddd-dddd`, so this can only confirm a number the
   * caller already had in full — which is the portal's entire purpose.
   */
  const found = isWellFormed ? await getCertificateByNumber(normalized) : null;
  if (found) redirect(certificateVerifyPath(found.certificateNumber));

  const notFound = isWellFormed;

  const state = rateLimited
    ? certificateRateLimitState
    : formatError
      ? certificateFormatErrorState
      : notFound
        ? certificateNotFoundState
        : null;

  const trail: readonly BreadcrumbItem[] = [
    { label: 'Home', href: ROUTES.home },
    { label: 'Certificates', href: ROUTES.certificates },
    { label: 'Verify' },
  ];

  return (
    <>
      <Section padding="compact">
        <Container>
          <Breadcrumb items={trail} />
        </Container>
      </Section>

      <Section padding="compact">
        <Container size="narrow">
          <div className="hero-item">
            <Heading level={1} eyebrow={verifyHero.eyebrow} subtitle={verifyHero.description}>
              {verifyHero.title}
            </Heading>
          </div>

          <CertificateLookupForm
            className="mt-10"
            defaultValue={attempted}
            /*
              The FIELD's error, distinct from the page's empty state below. It is
              `undefined` until something was actually submitted — an error state on a
              field nobody has touched is the form shouting at a reader who has not
              done anything yet.
            */
            /*
              The format message comes from `validateCertificateNumber`, not from a
              literal here — one validator, one wording. It is a FIXED string: this
              field's value is `?q=`, which is attacker-controllable, and a message
              that quoted its input would make the page a reflector.
            */
            error={
              formatError
                ? !validation.valid && rawQuery.trim().length > 0
                  ? validation.message
                  : 'Please enter a valid IndieSoft Certificate Number, for example IS-INT-2026-0001.'
                : notFound
                  ? 'No certificate with this number has been issued by IndieSoft.'
                  : undefined
            }
          />
        </Container>
      </Section>

      {state ? (
        <Section padding="compact">
          <Container>
            {/*
              `EmptyState`, level 2 — the page's H1 is the form's title above. Not
              `ErrorState`: nothing failed. The lookup ran (or was refused at the door)
              and the honest answer is that there is no such certificate.
            */}
            <EmptyState
              title={state.title}
              description={state.description}
              action={state.action}
              secondaryAction={state.secondaryAction}
            />
          </Container>
        </Section>
      ) : null}
    </>
  );
}
