import { BadgeCheck, CircleSlash, Clock } from 'lucide-react';

import type { CertificateStatus } from '@/types/certificate';
import type { Icon } from '@/types/common';
import { cn } from '@/utils/cn';

export interface VerificationStatusProps {
  readonly status: CertificateStatus;
  /** `lg` for the page's verification banner; `sm` inline in a card or a table row. */
  readonly size?: 'sm' | 'lg';
  readonly className?: string;
}

interface StatusPresentation {
  readonly icon: Icon;
  readonly label: string;
  /** Semantic tokens only. F9 forbids a raw hex here and the tokens already exist. */
  readonly tone: string;
  /** The plain-language answer, for the banner. Never decoration — it IS the result. */
  readonly meaning: string;
}

/**
 * ═══ THIS IS NOT A `Badge` VARIANT, AND THAT IS THE BADGE'S OWN RULING ═════════
 *
 * `Badge`'s variant union is closed to status/category/tech, and its `status` prop is
 * `ProductStatus`, guarded by `satisfies Record<ProductStatus, string>` so that
 * widening it fails the build BY DESIGN — PART9: "Do not invent additional statuses".
 * `/careers/[slug]` hit this same wall for employment type and did the same thing:
 * built its own, rather than smuggling a second domain's vocabulary into a shared
 * primitive. A certificate is not a product and 'Revoked' is not a `ProductStatus`.
 *
 * The `satisfies Record<CertificateStatus, StatusPresentation>` below buys the same
 * guarantee on this side: add a fourth member to `CERTIFICATE_STATUSES` and this file
 * fails to compile until it is handled. A verification portal that silently renders
 * an unstyled unknown status is one that cannot be trusted about the known ones.
 *
 * ═══ THREE CHANNELS, NOT ONE ══════════════════════════════════════════════════
 *
 * PART7: "Never rely on color alone." Colour, icon AND text label — every status is
 * legible in greyscale, to a screen reader, and to a red-green colourblind reader.
 * This matters more here than anywhere else on the site: the entire semantic payload
 * of the page is "is this real?", and green-vs-red is exactly the pair 8% of men
 * cannot distinguish. `Revoked` is also the answer someone is motivated to hope is
 * misread.
 *
 * ═══ THE ICONS ARE NOT INTERCHANGEABLE ════════════════════════════════════════
 *
 * `CircleSlash` for Revoked, `Clock` for Expired — a withdrawal and a lapse are
 * different events (see `CERTIFICATE_STATUSES`), and giving both a red X would tell a
 * recruiter that a certificate which simply ran its course was taken away from
 * someone. `BadgeCheck` rather than a bare tick: it reads as a seal, which is what a
 * verified credential is.
 */
const STATUS_PRESENTATION = {
  Verified: {
    icon: BadgeCheck,
    label: 'Verified',
    tone: 'bg-success-subtle text-success',
    meaning: 'This certificate was issued by IndieSoft and is valid.',
  },
  Revoked: {
    icon: CircleSlash,
    label: 'Revoked',
    tone: 'bg-danger-subtle text-danger',
    meaning: 'IndieSoft issued this certificate and has since withdrawn it. It is not valid.',
  },
  Expired: {
    icon: Clock,
    label: 'Expired',
    tone: 'bg-warning-subtle text-warning',
    meaning: 'IndieSoft issued this certificate and its validity period has ended.',
  },
} as const satisfies Record<CertificateStatus, StatusPresentation>;

/** The plain-language sentence for a status. Exported so the banner can render it. */
export function statusMeaning(status: CertificateStatus): string {
  return STATUS_PRESENTATION[status].meaning;
}

/**
 * Server Component.
 *
 * The `<span>` carries no `role="status"` and no `aria-live`. Both would be wrong:
 * this is static content on a server-rendered page, not an update announced after the
 * fact. A live region here would re-announce the result on every navigation.
 */
export function VerificationStatus({ status, size = 'sm', className }: VerificationStatusProps) {
  const { icon: StatusIcon, label, tone } = STATUS_PRESENTATION[status];

  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full font-medium',
        tone,
        size === 'lg' ? 'px-4 py-2 text-body' : 'px-3 py-1 text-caption',
        className,
      )}
    >
      {/*
        `aria-hidden` — the icon duplicates the text beside it. Announcing both reads
        "badge check Verified", which is noise. The text is the accessible name.
      */}
      <StatusIcon className={size === 'lg' ? 'size-5' : 'size-4'} aria-hidden="true" />
      {label}
    </span>
  );
}
