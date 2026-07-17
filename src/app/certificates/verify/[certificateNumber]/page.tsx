import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { CertificateActions } from '@/components/certificates/certificate-actions';
import { CertificateInfo } from '@/components/certificates/certificate-info';
import { CertificateViewer } from '@/components/certificates/certificate-viewer';
import { IssuerCard } from '@/components/certificates/issuer-card';
import { VerificationDetailsCard } from '@/components/certificates/verification-details-card';
import { Breadcrumb } from '@/components/layout/breadcrumb';
import { Container } from '@/components/ui/container';
import { Heading } from '@/components/ui/heading';
import { JsonLd } from '@/components/ui/json-ld';
import { Section } from '@/components/ui/section';
import { CERTIFICATE_TEMPLATE } from '@/constants/certificate';
import { certificateVerifyPath, ROUTES } from '@/constants/routes';
import { verificationInfo } from '@/content/certificates';
import { getAllCertificates, getCertificateByNumber, verificationUrl } from '@/lib/certificate';
import { buildCertificateCredentialSchema, buildCertificateWebPageSchema } from '@/lib/json-ld';
import { buildMetadata } from '@/lib/metadata';
import type { BreadcrumbItem } from '@/types/navigation';

/**
 * `dynamicParams = false` — the certificate number set is CLOSED. Any number not in
 * the registry renders `not-found.tsx` at the segment level, without the repository
 * ever being consulted.
 *
 * ═══ THIS IS THE SINGLE MOST IMPORTANT LINE ON THIS ROUTE ═════════════════════
 *
 * It is what makes the registry NON-ENUMERABLE and the portal HONEST BY DEFAULT. Every
 * URL that is not a real certificate is a 404 — not a 200 that says "not found", and
 * not a page that ever existed. There is no probe that distinguishes "no such
 * certificate" from "not a certificate", because both are the same 404 from a static
 * file that was never generated.
 *
 * With `certificates = []` (owner ruling) this means **every** certificate URL 404s
 * today, and that is exactly right: IndieSoft has issued none, so there is nothing to
 * verify and the portal says so. The day a record is appended, its page exists and no
 * other page does.
 *
 * ═══ WHAT IT COSTS, RECORDED SO THE FLIP IS A DECISION ════════════════════════
 *
 * It requires the certificate set to be enumerable AT BUILD. That holds while the
 * registry is a file the owner edits — appending a record and deploying is already the
 * workflow. When PART13's API lands, verification against a LIVE registry needs
 * `dynamicParams = true`, which makes `notFound()` below reachable and gives up the
 * closed-set guarantee. **That flip is an ADR, not a flag change**, and the reason is
 * this paragraph: revoking a certificate would then take effect on the next request
 * rather than the next deploy — which is better — at the cost of a request-time lookup
 * on every probe. Both are defensible; the choice must be recorded.
 */
export const dynamicParams = false;

/**
 * WHEN THIS REGISTRY SNAPSHOT WAS PUBLISHED. Module scope in a Server Component, so it
 * evaluates ONCE, at build, and bakes into the HTML — `footer.tsx`'s `buildYear`
 * pattern: "Nothing hydrates, so nothing can disagree."
 *
 * It is NOT the verification timestamp and must never be labelled as one. That value
 * is the reader's own clock (`verified-on.tsx`), because this one is frozen the moment
 * the build finishes — `sitemap.ts` refuses `new Date()` at build for exactly this
 * reason ("a false freshness signal to a machine consumer"), and the same rule applies
 * to a human one.
 *
 * What it honestly reports is the STALENESS BOUND on the answer: this page is a static
 * artifact, so a certificate revoked after this instant still reads as valid until the
 * next deploy. The footnote below is where that gets said out loud.
 *
 * `toISOString()` for `dateTime` (machine-readable, unambiguous); the human form is
 * pinned to `en-GB`/UTC like every other date on this page.
 */
const REGISTRY_PUBLISHED_AT = new Date().toISOString();

function formatRegistryPublishedAt(iso: string): string {
  return `${new Date(iso).toLocaleString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC',
  })} UTC`;
}

/**
 * Enumerated through the helper, never a literal list. Returns `[]` today, so this
 * route prerenders zero pages and still builds — the `careers`/`blog` shape, which has
 * shipped since Phase 0.
 */
export async function generateStaticParams() {
  const certificates = await getAllCertificates();
  return certificates.map((certificate) => ({
    certificateNumber: certificate.certificateNumber,
  }));
}

interface PageProps {
  readonly params: Promise<{ readonly certificateNumber: string }>;
}

/**
 * The brief's title, exactly: `Abhishek Sharma | Internship Certificate | IndieSoft`.
 *
 * `buildMetadata` applies the `· IndieSoft` suffix via the root layout's template, so
 * the title passed here is `{name} | {type} Certificate` — restating "IndieSoft" would
 * render it twice. Same rule the home page follows by passing no title at all.
 *
 * The not-found branch returns `index: false` and cannot actually be reached while
 * `dynamicParams = false`. It stays for the same reason `notFound()` below stays: the
 * repository is a seam, and the day it points at an API a number that vanished
 * upstream must produce a noindex page rather than throw inside `generateMetadata`.
 */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { certificateNumber } = await params;
  const certificate = await getCertificateByNumber(certificateNumber);

  if (!certificate) {
    return buildMetadata({
      title: 'Certificate not found',
      description: 'This certificate could not be verified.',
      path: ROUTES.certificatesVerify,
      index: false,
    });
  }

  return buildMetadata({
    title: `${certificate.studentName} | ${certificate.certificateType} Certificate`,
    description: `Verify IndieSoft certificate ${certificate.certificateNumber}, issued to ${certificate.studentName} for ${certificate.program}. Status: ${certificate.status}.`,
    path: certificateVerifyPath(certificate.certificateNumber),
    /**
     * A revoked or expired certificate is NOINDEXED, and this is the metadata half of
     * the ruling `lib/json-ld.ts` makes about the credential schema.
     *
     * The page must stay reachable and truthful — a recruiter scanning the QR on a
     * withdrawn certificate has to land somewhere that says so, and 404ing it would
     * tell them the certificate never existed, which is a different and more flattering
     * lie. But it must not be a search result: an indexed page whose title reads
     * "<name> | Internship Certificate | IndieSoft" is a positive claim in a SERP,
     * where the status badge that contradicts it does not appear.
     */
    index: certificate.status === 'Verified',
  });
}

/**
 * `/certificates/verify/[certificateNumber]` — THE PAGE THE QR CODE POINTS AT.
 *
 * Every other page on this site is a marketing surface. This one is a record, and its
 * reader is a recruiter deciding whether to believe a document someone handed them.
 * That single fact drives every decision below: server-rendered so it works before JS,
 * 404 for anything unverifiable, no claim that is not sourced from the registry.
 *
 * ═══ SECTION ORDER IS THE BRIEF'S, AND IT IS ALSO THE RIGHT ONE ═══════════════
 *
 * Verdict → certificate → metadata → issuer → how-it-works → actions. It answers the
 * question in the first viewport and evidences it afterwards. The banner is sticky on
 * desktop so the verdict survives the scroll.
 */
export default async function CertificateVerificationPage({ params }: PageProps) {
  const { certificateNumber } = await params;
  const certificate = await getCertificateByNumber(certificateNumber);

  /**
   * Statically unreachable while `dynamicParams = false`, and it stays anyway — the
   * `/products/[slug]` precedent verbatim: "the repository is a seam: the day it
   * points at an API, [a number] that vanished upstream must 404 rather than throw."
   */
  if (!certificate) notFound();

  const url = verificationUrl(certificate);
  const credentialSchema = buildCertificateCredentialSchema(certificate, url);
  const webPageSchema = buildCertificateWebPageSchema(certificate, url);

  /**
   * `Home → Certificates → <number>`. The middle node is `/certificates`, the hub,
   * which is a real page — NOT `/certificates/verify`, which is a form and not this
   * page's parent. Breadcrumb "will faithfully render whatever it is given, including
   * a link to nothing", so the trail is checked rather than assumed.
   *
   * The final item carries no `item` — Google permits omitting it on the last node
   * only, and Breadcrumb emits its own BreadcrumbList JSON-LD from this same array.
   * One array, two renderers, no drift.
   */
  const trail: readonly BreadcrumbItem[] = [
    { label: 'Home', href: ROUTES.home },
    { label: 'Certificates', href: ROUTES.certificates },
    { label: certificate.certificateNumber },
  ];

  return (
    <>
      {/* Both are `null` unless the status is `Verified` — see lib/json-ld.ts. The
          page renders identically either way; only the crawler's view changes. */}
      {credentialSchema ? <JsonLd schema={credentialSchema} /> : null}
      {webPageSchema ? <JsonLd schema={webPageSchema} /> : null}

      <Section padding="compact">
        <Container>
          <Breadcrumb items={trail} />
        </Container>
      </Section>

      <Section padding="compact">
        <Container size="default">
          {/*
            ═══ ONE COLUMN, AND THE ORDER IS THE ARGUMENT ══════════════════════

            who → verdict → the document → the details → who vouches → how it works.

            An earlier version put the verdict in a sticky right-hand column. It read
            well on a desktop and was wrong in two ways that only show up off one: as
            the grid's second child it was LAST in DOM order, so a screen reader
            reached the verdict after the entire record; and a sticky full-height
            sidebar has nowhere to go on a phone. Single column means source order and
            reading order are the same thing on every viewport — which on a page whose
            whole product is one answer is not a refinement, it is the requirement.
          */}
          <div className="flex flex-col gap-12">
            {/*
              The page's H1 — the recipient's name. A-3: the page owns the H1, never a
              component. It names what the page is ABOUT; the card below carries the
              verdict, and a verdict is not a document title.
              `hero-item` is the existing entrance (globals.css §11), zero JS.
            */}
            <div className="hero-item">
              <Heading level={1} eyebrow="Certificate verification">
                {certificate.studentName}
              </Heading>
              {/*
                Rendered only when the record HAS prose. `description` is optional —
                the official artwork carries no per-recipient description, so most
                records will not have one (see types/certificate.ts).

                `{certificate.description}` unguarded would still "work": React renders
                `undefined` as nothing. But the `<p>` would remain, with its `mt-4`, as
                an empty band of space between the name and the verdict card — a gap
                nobody could explain and nothing would flag.
              */}
              {certificate.description ? (
                <p className="mt-4 max-w-narrow text-body text-ink-muted">
                  {certificate.description}
                </p>
              ) : null}
            </div>

            {/* No `data-reveal`: the verdict is the reason the reader is here and it
                must be on screen at first paint, not on scroll. */}
            <VerificationDetailsCard certificate={certificate} />

            {/*
              `data-reveal` goes on THIS wrapper, never on the component. `Card` and
              `CertificateViewer` do not declare a `data-reveal` prop, and an
              undeclared hyphenated attribute is SILENTLY DROPPED — it type-checks,
              lints and builds, and the reveal simply never runs. `icon-button.tsx`
              documents the same trap costing the drawer its disclosure state. A
              wrapper element the component actually renders is the reliable spelling.
            */}
            <div data-reveal>
              <CertificateViewer
                src={certificate.certificateImage}
                width={CERTIFICATE_TEMPLATE.width}
                height={CERTIFICATE_TEMPLATE.height}
                alt={`${certificate.certificateType} certificate issued to ${certificate.studentName}, number ${certificate.certificateNumber}`}
              />
            </div>

            <section aria-labelledby="certificate-information" data-reveal>
              <h2 id="certificate-information" className="text-h3 text-ink">
                Certificate information
              </h2>
              <CertificateInfo certificate={certificate} className="mt-8" />
            </section>

            <section aria-labelledby="issued-by" data-reveal>
              <h2 id="issued-by" className="text-h3 text-ink">
                Issued by
              </h2>
              <IssuerCard verificationUrl={url} className="mt-8" />
            </section>

            <section aria-labelledby="verification-information" data-reveal>
              <h2 id="verification-information" className="text-h3 text-ink">
                {verificationInfo.title}
              </h2>
              <p className="mt-4 max-w-narrow text-body text-ink-muted">
                {verificationInfo.description}
              </p>

              <dl className="mt-8 grid gap-8 sm:grid-cols-3">
                {verificationInfo.points.map((point) => (
                  <div key={point.title}>
                    <dt className="text-body font-medium text-ink">{point.title}</dt>
                    <dd className="mt-2 text-small text-ink-muted">{point.description}</dd>
                  </div>
                ))}
              </dl>

              {/*
                THE DISCLOSURE. "Verified on" in the card above is the reader's own
                clock — it says when THEY looked, which is what a filed printout needs.
                It does not say the registry was queried at that instant, because this
                page is a static artifact of the registry as it stood at build. That is
                a real limitation — a certificate revoked after this deploy still reads
                as valid until the next one — and a verification portal that hides it
                is a verification portal that lies by omission. It is a footnote rather
                than a headline because it is context, not the answer.
              */}
              <p className="mt-8 text-caption text-ink-muted">
                This page reflects the IndieSoft certificate registry as published on{' '}
                <time dateTime={REGISTRY_PUBLISHED_AT}>
                  {formatRegistryPublishedAt(REGISTRY_PUBLISHED_AT)}
                </time>
                .
              </p>
            </section>

            <section aria-labelledby="actions" data-print-hide>
              <h2 id="actions" className="visually-hidden">
                Actions
              </h2>
              <CertificateActions
                url={url}
                title={`${certificate.studentName} — ${certificate.certificateType} Certificate`}
              />
            </section>
          </div>
        </Container>
      </Section>
    </>
  );
}
