import { VerificationStatus } from '@/components/certificates/verification-status';
import { formatDuration } from '@/lib/certificate';
import type { Certificate } from '@/types/certificate';
import { cn } from '@/utils/cn';

export interface CertificateInfoProps {
  readonly certificate: Certificate;
  readonly className?: string;
}

/**
 * ISO 8601 → a date a human reads, in a fixed locale.
 *
 * `'en-GB'` and a UTC timeZone are both PINNED, and neither is a style choice:
 *
 * - **Locale.** `toLocaleDateString()` with no locale uses the runtime's, so the
 *   server renders one string at build and a browser in another region would render
 *   another — a hydration mismatch on a static page, and a certificate whose issue
 *   date appears to change depending on who is looking at it. On a verification page
 *   that is not a formatting bug, it is a discrepancy.
 * - **Time zone.** `new Date('2026-04-10')` parses as UTC MIDNIGHT. Formatted in any
 *   timezone west of Greenwich it renders as the 9th. A certificate issued on the
 *   10th displaying as the 9th is the kind of one-day drift nobody spots until a
 *   recruiter compares the page with the paper.
 *
 * `'en-GB'` gives "10 April 2026" — unambiguous worldwide, unlike the 04/10/2026 that
 * half the planet reads as October.
 */
function formatDate(iso: string): string | null {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;

  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

interface Row {
  readonly label: string;
  readonly value: string;
  /** Certificate numbers are read character-by-character against paper. */
  readonly mono?: boolean;
}

/**
 * Server Component. The certificate's metadata, as a description list.
 *
 * ═══ `<dl>`, NOT A GRID OF DIVS, AND NOT `FeatureList` ════════════════════════
 *
 * `FeatureList` takes `items: readonly string[]` — it cannot express a label/value
 * pair, and bending it into one would mean rendering "Student Name: Ada Lovelace" as
 * a single string, which is a table pretending to be prose.
 *
 * `<dl>`/`<dt>`/`<dd>` is the semantic that exists for exactly this. A screen reader
 * announces "Certificate Number, definition, IS-INT-2026-0001" — the pairing is
 * carried by the markup rather than by visual adjacency, which is the whole point on
 * a page whose content IS its metadata. A div grid would announce fourteen orphaned
 * strings.
 *
 * The `<div>` wrapper around each `<dt>`/`<dd>` pair is required, not decorative: it
 * is what lets the grid place pairs as units. It is valid — HTML explicitly permits
 * wrapping a name-value group in a `<div>` inside a `<dl>`.
 *
 * ═══ ROWS ARE BUILT, THEN FILTERED — NEVER RENDERED EMPTY ═════════════════════
 *
 * `duration` is derived and returns `null` for unusable dates; `formatDate` does the
 * same. A row with an empty `<dd>`, or one reading "Invalid Date", is worse than an
 * absent row on this page: it looks like the record is damaged. Absent rows are
 * silent. This mirrors the codebase's standing rule that a section renders only when
 * its content exists.
 */
export function CertificateInfo({ certificate, className }: CertificateInfoProps) {
  const duration = formatDuration(certificate.startDate, certificate.endDate);
  const startDate = formatDate(certificate.startDate);
  const endDate = formatDate(certificate.endDate);
  const issueDate = formatDate(certificate.issueDate);

  /**
   * ═══ A ROW EXISTS ONLY IF ITS FACT DOES ═════════════════════════════════════
   *
   * `optional()` drops any row whose value is absent. Five fields became optional when
   * the first production certificate arrived and proved the artwork carries no mentor,
   * project, college or university (see `types/certificate.ts`) — so this list is now
   * mostly conditional, and that is the correct shape rather than a concession.
   *
   * The alternative is a row reading "Mentor: —", which is worse than no row on this
   * page: it tells a recruiter the record is incomplete, when in truth the certificate
   * never had the field. Absent rows say nothing, which is exactly right.
   *
   * `trainingMode` needs no guard: TypeScript narrows it through the discriminated
   * union, so `certificate.trainingMode` is only reachable — and only defined — on a
   * programme certificate. The compiler does the filtering that a runtime check would.
   */
  const optional = (label: string, value: string | undefined): readonly Row[] =>
    value ? [{ label, value }] : [];

  const rows: readonly Row[] = [
    { label: 'Student name', value: certificate.studentName },
    { label: 'Certificate number', value: certificate.certificateNumber, mono: true },
    { label: 'Certificate type', value: certificate.certificateType },
    // Only a delivered programme has a mode; the union makes the other kinds
    // unrepresentable here rather than merely empty.
    ...('trainingMode' in certificate && certificate.trainingMode
      ? [{ label: 'Training mode', value: certificate.trainingMode }]
      : []),
    { label: 'Program', value: certificate.program },
    { label: 'Technology', value: certificate.technology },
    ...optional('Project', certificate.projectTitle),
    ...optional('Mentor', certificate.mentor),
    ...(startDate ? [{ label: 'Start date', value: startDate }] : []),
    ...(endDate ? [{ label: 'End date', value: endDate }] : []),
    ...(duration ? [{ label: 'Duration', value: duration }] : []),
    ...(issueDate ? [{ label: 'Issue date', value: issueDate }] : []),
    ...optional('College', certificate.college),
    ...optional('University', certificate.university),
  ];

  return (
    <dl className={cn('grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3', className)}>
      {rows.map((row) => (
        <div key={row.label}>
          <dt className="text-caption text-ink-muted">{row.label}</dt>
          <dd className={cn('mt-1 text-body text-ink', row.mono && 'font-mono tracking-tight')}>
            {row.value}
          </dd>
        </div>
      ))}

      {/*
        Status is a row like any other to a screen reader — it is in the same <dl>, in
        the reading order a recruiter expects — but its value is a component rather
        than a string, which is why it is not in `rows`. Typing `Row.value` as
        ReactNode to fold it in would let any row smuggle markup into a data table.
      */}
      <div>
        <dt className="text-caption text-ink-muted">Current status</dt>
        <dd className="mt-1">
          <VerificationStatus status={certificate.status} />
        </dd>
      </div>
    </dl>
  );
}
