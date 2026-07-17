import { statusMeaning, VerificationStatus } from '@/components/certificates/verification-status';
import { VerifiedOn } from '@/components/certificates/verified-on';
import { Card } from '@/components/ui/card';
import { formatDuration } from '@/lib/certificate';
import { SITE } from '@/lib/site';
import type { Certificate } from '@/types/certificate';
import { cn } from '@/utils/cn';

export interface VerificationDetailsCardProps {
  readonly certificate: Certificate;
  readonly className?: string;
}

/** ISO date -> "15 June 2026". Pinned locale + UTC — see `certificate-info.tsx`. */
function formatIssueDate(iso: string): string | null {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;

  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/**
 * Server Component (with one client leaf). THE VERDICT — the first thing on the page
 * and, per the owner's layout, immediately above the certificate preview.
 *
 * ═══ IT IS NOT STICKY, AND THAT SUPERSEDES AN EARLIER REQUIREMENT ═════════════
 *
 * An earlier brief asked for the status to "remain visible while scrolling on
 * desktop", which shipped as a sticky sidebar. The current brief places this card
 * ABOVE the preview instead, and the two cannot both be honoured: a full-width card
 * pinned to the top of the viewport would cover the certificate it is vouching for on
 * every scroll. Placement won, and it is the better call — the verdict is the first
 * thing read, and everything below it is the evidence for it.
 *
 * That also fixes the accessibility defect the sidebar had: as a second grid column it
 * was LAST in DOM order on every viewport, so the verdict reached a screen reader
 * after the entire record. Above the preview, source order and reading order agree.
 *
 * ═══ TWO TIMESTAMPS, AND THEY MEAN DIFFERENT THINGS ═══════════════════════════
 *
 * "Issued on" is a fact about the certificate, from the record: pinned to UTC and
 * `en-GB` so it reads identically for everyone and matches the paper.
 *
 * "Verified on" is a fact about the READER: their clock, their locale, read after
 * mount. It exists for the printout — see `verified-on.tsx`. It does not claim a live
 * registry query, and the page discloses the registry's publish time separately.
 *
 * Conflating them would be the tempting simplification and it would be a lie in one
 * direction or the other.
 */
export function VerificationDetailsCard({ certificate, className }: VerificationDetailsCardProps) {
  const verified = certificate.status === 'Verified';
  const issuedOn = formatIssueDate(certificate.issueDate);
  const duration = formatDuration(certificate.startDate, certificate.endDate);

  /**
   * "20 June 2026 – 1 August 2026" — the range as one row, matching the sentence the
   * certificate itself prints ("from 20 June 2026 to 1 August 2026").
   *
   * Both endpoints go through the same UTC-pinned formatter as every other date here,
   * so the card cannot drift from the paper by a day. An en dash, not a hyphen: this
   * is a range, and the hyphen already appears inside the certificate number two rows
   * above it.
   */
  const start = formatIssueDate(certificate.startDate);
  const end = formatIssueDate(certificate.endDate);
  const trainingPeriod = start && end ? `${start} – ${end}` : null;

  return (
    <Card
      variant="outlined"
      className={cn(
        'p-6',
        // The border is the only channel that changes with status; the pill inside
        // carries the icon and the word. PART7: never colour alone.
        verified ? 'border-success/40 bg-success-subtle' : 'border-line',
        className,
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          {/*
            NOT an <h1>. A-3: the page owns its H1 and it names the recipient — what
            the page is ABOUT. This is the verdict, and a verdict is not a title.
          */}
          <p className="text-h4 text-ink">
            {verified ? 'Verified certificate' : `Certificate ${certificate.status.toLowerCase()}`}
          </p>
          <p className="mt-1 max-w-narrow text-small text-ink-muted">
            {statusMeaning(certificate.status)}
          </p>
        </div>

        <VerificationStatus status={certificate.status} size="lg" />
      </div>

      {/*
        The brief's field list, in its order: number · name · type · mode · technology
        · duration · training period · issued on · issued by · verified on. Status is
        the pill above — it is the verdict, not a row.

        Every value is either copied from the record or DERIVED from it. `Duration` and
        `Training period` are both computed from `startDate`/`endDate`, so they cannot
        contradict each other or the dates printed on the certificate below.
      */}
      <dl className="mt-6 grid gap-x-8 gap-y-6 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <dt className="text-caption text-ink-muted">Certificate number</dt>
          <dd className="mt-1 font-mono text-body tracking-tight text-ink">
            {certificate.certificateNumber}
          </dd>
        </div>

        <div>
          <dt className="text-caption text-ink-muted">Student name</dt>
          <dd className="mt-1 text-body text-ink">{certificate.studentName}</dd>
        </div>

        <div>
          <dt className="text-caption text-ink-muted">Certificate type</dt>
          <dd className="mt-1 text-body text-ink">{certificate.certificateType}</dd>
        </div>

        {/* Narrowed by the discriminated union: only a delivered programme has a mode,
            so this is unrepresentable rather than empty on an LOR. */}
        {'trainingMode' in certificate && certificate.trainingMode ? (
          <div>
            <dt className="text-caption text-ink-muted">Training mode</dt>
            <dd className="mt-1 text-body text-ink">{certificate.trainingMode}</dd>
          </div>
        ) : null}

        <div>
          <dt className="text-caption text-ink-muted">Technology</dt>
          <dd className="mt-1 text-body text-ink">{certificate.technology}</dd>
        </div>

        {duration ? (
          <div>
            <dt className="text-caption text-ink-muted">Duration</dt>
            <dd className="mt-1 text-body text-ink">{duration}</dd>
          </div>
        ) : null}

        {trainingPeriod ? (
          <div>
            <dt className="text-caption text-ink-muted">Training period</dt>
            <dd className="mt-1 text-body text-ink">{trainingPeriod}</dd>
          </div>
        ) : null}

        {issuedOn ? (
          <div>
            <dt className="text-caption text-ink-muted">Issued on</dt>
            <dd className="mt-1 text-body text-ink">
              <time dateTime={certificate.issueDate}>{issuedOn}</time>
            </dd>
          </div>
        ) : null}

        <div>
          <dt className="text-caption text-ink-muted">Issued by</dt>
          {/* The legal entity, not the brand — the same string the footer claims
              copyright in, from `SITE.legalName`. OQ-5. */}
          <dd className="mt-1 text-body text-ink">{SITE.legalName}</dd>
        </div>

        <div>
          <dt className="text-caption text-ink-muted">Verified on</dt>
          {/* The only client-rendered value on this page. See `verified-on.tsx`. */}
          <dd className="mt-1">
            <VerifiedOn />
          </dd>
        </div>
      </dl>
    </Card>
  );
}
