import { Container } from '@/components/ui/container';
import { EmptyState } from '@/components/ui/empty-state';
import { Section } from '@/components/ui/section';
import { certificateNotFoundState } from '@/content/certificates';

/**
 * `/certificates/verify/[certificateNumber]` — the 404.
 *
 * ═══ THE MOST IMPORTANT NEGATIVE ON THE SITE ══════════════════════════════════
 *
 * Everything else here is a marketing page whose 404 is an inconvenience. This one is
 * a product decision: it is the portal DECLINING TO CONFIRM, which is the only thing
 * standing between a forged certificate and a job offer. It must be unambiguous, it
 * must not apologise, and it must never imply the number might be real elsewhere.
 *
 * It is reached two ways, both correct:
 * 1. A scanned QR or typed URL for a number that is not in the registry. With
 *    `dynamicParams = false` the segment 404s without a lookup.
 * 2. `notFound()` on the page, once the repository is an API and a number vanishes
 *    upstream.
 *
 * ═══ 404, NOT A 200 SAYING "NOT FOUND" ═══════════════════════════════════════
 *
 * Next serves this file with a real 404 status, and that is the whole point. A 200
 * here would be a machine-readable claim that a page exists for this certificate
 * number — a soft-404 that Google flags and, worse, an authenticity surface indexed
 * for a credential that does not exist. The honesty rule "governs machine-readable
 * claims exactly as it governs prose" (the reasoning that stripped `lastModified` from
 * the sitemap and banned `aggregateRating`), and a status code is the most
 * machine-readable claim a page makes.
 *
 * The `?q=` path on `/certificates/verify` is deliberately the OPPOSITE — 200, because
 * there the lookup page exists and is reporting a result. Two surfaces, two codes, one
 * distinction: does the URL claim a certificate, or does it claim a form?
 *
 * ═══ `EmptyState`, NOT `ErrorState` ═══════════════════════════════════════════
 *
 * A lookup returning nothing is a VALID RESULT, not a failed request. `ErrorState`
 * means "we could not ask" and offers a retry; retrying will not make a certificate
 * exist. It is also mechanically unavailable: its `onRetry` is a function prop and a
 * Server Component cannot pass one — the trap the kitchen-sink specimen caught once
 * already.
 *
 * `level={1}` — the empty state IS the page, so it owns the H1. This is the exact
 * consumer that prop was built for; every other caller leaves it at 2.
 *
 * Copy lives in `content/certificates.ts`, verbatim from the brief.
 */
export default function CertificateNotFound() {
  return (
    <Section>
      <Container>
        <EmptyState
          level={1}
          title={certificateNotFoundState.title}
          description={certificateNotFoundState.description}
          action={certificateNotFoundState.action}
          secondaryAction={certificateNotFoundState.secondaryAction}
        />
      </Container>
    </Section>
  );
}
