import type { Metadata } from 'next';

import { CertificateLookupForm } from '@/components/certificates/certificate-lookup-form';
import { CertificateStats } from '@/components/certificates/certificate-stats';
import { CertificateViewer } from '@/components/certificates/certificate-viewer';
import { Hero } from '@/components/marketing/hero';
import { Timeline } from '@/components/marketing/timeline';
import { Card } from '@/components/ui/card';
import { Container } from '@/components/ui/container';
import { EmptyState } from '@/components/ui/empty-state';
import { Heading } from '@/components/ui/heading';
import { Section } from '@/components/ui/section';
import { CERTIFICATE_TEMPLATE } from '@/constants/certificate';
import { ROUTES } from '@/constants/routes';
import {
  certificatesEmptyState,
  certificatesHero,
  verificationSteps,
} from '@/content/certificates';
import { getAllCertificates, getStatistics } from '@/lib/certificate';
import { buildMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildMetadata({
  index: false,
  title: 'Certificate Verification',
  description: certificatesHero.description,
  path: ROUTES.certificates,
  keywords: ['IndieSoft certificate verification', 'internship certificate', 'verify certificate'],
});

/**
 * `/certificates` — the hub. The door a human walks through; the QR code on a physical
 * certificate skips it entirely and lands on the record.
 *
 * ═══ WHAT THIS PAGE DOES WHEN THE REGISTRY IS EMPTY ═══════════════════════════
 *
 * It renders. `certificates = []` (owner ruling), so:
 * - `CertificateStats` returns `null` — a row reading "0 verified · 0 students" is
 *   not a neutral fact, it is an achievements banner announcing that nothing has
 *   happened. See that component.
 * - The empty state renders instead, saying so plainly.
 * - **The lookup form still renders**, and that is deliberate rather than an
 *   oversight: it is honest that it will find nothing, and the alternative — hiding
 *   the portal's only control until there is data — would make the page a
 *   coming-soon notice. It works; there is simply nothing in the registry yet.
 *
 * This is a 200. The hub exists; it has no records. The distinction between "this page
 * is empty" (200) and "this certificate does not exist" (404) is the one the whole
 * route tree is built around.
 *
 * ═══ THE SPECIMEN IS THE ONE HONEST USE OF THE BLANK TEMPLATE ═════════════════
 *
 * `CERTIFICATE_TEMPLATE` is the owner's official artwork and it is BLANK — it prints
 * "Recipient Name" and "QR CODE HERE". It must never appear on a verification page
 * (see the constant). But "what does an IndieSoft certificate look like?" is exactly
 * the question a blank template answers, and answering it here builds the recognition
 * a recruiter needs when a real one is in front of them. Labelled as a specimen, which
 * is what it is.
 */
export default async function CertificatesPage() {
  const [certificates, statistics] = await Promise.all([getAllCertificates(), getStatistics()]);

  return (
    <>
      <Hero
        eyebrow={certificatesHero.eyebrow}
        title={certificatesHero.title}
        description={certificatesHero.description}
        primaryCta={certificatesHero.primaryCta}
        secondaryCta={certificatesHero.secondaryCta}
      />

      {/* Renders nothing at zero. When records exist it appears without an edit here. */}
      {statistics.verified > 0 ? (
        <Section padding="compact">
          <Container>
            <CertificateStats statistics={statistics} />
          </Container>
        </Section>
      ) : null}

      <Section id="verify">
        <Container size="narrow">
          {/* `data-reveal` on a WRAPPER, never on Card: Card does not declare the
              attribute, and an undeclared hyphenated prop is silently dropped — it
              type-checks, lints, builds, and the reveal never runs. See icon-button.tsx. */}
          <div data-reveal>
            <Card variant="outlined" className="p-6">
              <Heading level={2} subtitle="Enter the number printed on the certificate.">
                Verify a certificate
              </Heading>
              <CertificateLookupForm className="mt-8" />
            </Card>
          </div>
        </Container>
      </Section>

      {certificates.length === 0 ? (
        <Section padding="compact">
          <Container>
            <EmptyState
              title={certificatesEmptyState.title}
              description={certificatesEmptyState.description}
              action={certificatesEmptyState.action}
              secondaryAction={certificatesEmptyState.secondaryAction}
            />
          </Container>
        </Section>
      ) : null}

      <Section background="subtle">
        <Container>
          <Heading level={2} subtitle="Three steps, and the first two are on the certificate.">
            How verification works
          </Heading>
          {/*
            `marketing/timeline.tsx`, reused. `TimelineStep` is `{title, description}`
            and it renders `{index + 1}` in a real `<ol>` — which is exactly right for a
            numbered procedure and exactly wrong for a certificate's date chronology.
            That is why the timeline is here and nowhere near the detail page.
          */}
          <Timeline steps={verificationSteps} className="mt-12" />
        </Container>
      </Section>

      <Section>
        <Container size="narrow">
          <Heading
            level={2}
            align="center"
            subtitle="Every certificate IndieSoft issues follows this design. The copy below is a blank specimen — it carries no recipient, no number and no QR code."
          >
            What an IndieSoft certificate looks like
          </Heading>

          <div data-reveal>
            <CertificateViewer
              src={CERTIFICATE_TEMPLATE.src}
              width={CERTIFICATE_TEMPLATE.width}
              height={CERTIFICATE_TEMPLATE.height}
              // The alt says SPECIMEN first. A screen-reader user must not be left to
              // infer from the image that this is somebody's credential.
              alt="Blank specimen of the IndieSoft certificate design, showing where the recipient name, certificate number, dates and QR code are printed."
              className="mt-12"
            />
          </div>
        </Container>
      </Section>
    </>
  );
}
