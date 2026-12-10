import { BadgeCheck } from 'lucide-react';
import Image from 'next/image';

import { Card } from '@/components/ui/card';
import { BRAND } from '@/constants/brand';
import { issuerCard } from '@/content/certificates';
import { SITE } from '@/lib/site';
import { cn } from '@/utils/cn';

export interface IssuerCardProps {
  /** The certificate's own verification URL — derived by the page, never stored. */
  readonly verificationUrl: string;
  readonly className?: string;
}

/**
 * Server Component. "Issued by" — who is making the claim on this page.
 *
 * ═══ WHY THIS CARD EXISTS AT ALL ══════════════════════════════════════════════
 *
 * A verification page has two halves: the credential, and the authority vouching for
 * it. Every established portal (AWS, Cisco, Credly) names the issuer explicitly,
 * because "verified" is meaningless without "by whom". This card is the second half.
 *
 * ═══ THE LEGAL ENTITY, NOT THE BRAND ══════════════════════════════════════════
 *
 * `SITE.legalName` — "IndieSoft Private Limited" — not `SITE.name`. A certificate is
 * issued by a company, not by a wordmark, and this is the one surface where the
 * distinction is legally load-bearing. It is the same string the footer claims
 * copyright in, from one source, because a site that signs certificates as one entity
 * and asserts copyright as another invites exactly the question a verification page
 * exists to close. OQ-5 answered 2026-07-17.
 *
 * ═══ WHAT THIS CARD DOES NOT CLAIM ════════════════════════════════════════════
 *
 * "Verified issuer" says IndieSoft issued this certificate — which the registry
 * behind the page is the evidence for. It does NOT claim accreditation, government
 * recognition, university affiliation or industry endorsement, none of which any
 * document supports and all of which a badge in this position would imply if it were
 * worded any more strongly. The brief's "Verified Issuer" is exactly the right
 * strength and it is left alone.
 *
 * ═══ NO SEAL AND NO SIGNATURE, AND THAT IS DELIBERATE ═════════════════════════
 *
 * The brief lists both. They are already printed ON the certificate rendered directly
 * above this card — reproducing them here is the same mark twice, and a detached
 * signature beside a document is a weaker claim than one on it, not a stronger one.
 * They are also company assets, not per-record facts; `types/certificate.ts` says why
 * they are absent from the model.
 */
export function IssuerCard({ verificationUrl, className }: IssuerCardProps) {
  return (
    <Card variant="outlined" className={cn('p-6', className)}>
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div className="flex items-center gap-4">
          {/*
            The mark on its plate — the same treatment `logo.tsx` uses, for the same
            reason: the official logo is a light-mode asset whose navy scores 1.50:1 on
            the dark theme. `p-1 dark:bg-brand-plate` in both themes keeps the geometry
            identical. `alt=""` because the entity's name is right beside it in text —
            announcing both would read the company name twice.
          */}
          <span className="inline-flex shrink-0 rounded-md p-1 dark:bg-brand-plate">
            <Image
              src={BRAND.logo.src}
              width={BRAND.logo.width}
              height={BRAND.logo.height}
              alt=""
              loading="lazy"
              sizes="120px"
              className="h-8 w-auto"
            />
          </span>

          <div>
            <p className="text-caption text-ink-muted">{issuerCard.title}</p>
            <p className="text-h4 text-ink">{SITE.legalName}</p>
          </div>
        </div>

        <span className="inline-flex items-center gap-2 rounded-full bg-success-subtle px-3 py-1 text-caption font-medium text-success">
          <BadgeCheck className="size-4" aria-hidden="true" />
          {issuerCard.status}
        </span>
      </div>

      <dl className="mt-6 grid gap-x-8 gap-y-4 border-t border-line pt-6 sm:grid-cols-2">
        <div>
          <dt className="text-caption text-ink-muted">{issuerCard.websiteLabel}</dt>
          <dd className="mt-1">
            {/*
              `SITE.url`, never a literal — F8 bans a hardcoded domain outside
              site.ts, and the origin is resolved from the environment at build so a
              preview deploy links to itself rather than to production.
            */}
            <a
              href={SITE.url}
              className="text-body text-accent underline underline-offset-4 transition-colors hover:text-accent-hover"
            >
              {SITE.url}
            </a>
          </dd>
        </div>

        <div>
          <dt className="text-caption text-ink-muted">{issuerCard.verificationUrlLabel}</dt>
          {/*
            `break-all` — a certificate URL has no spaces and would otherwise push the
            card wider than its column on a phone. Overflow here is not cosmetic: it
            is the one string on the page a reader may need to type from a screenshot.
          */}
          <dd className="mt-1 font-mono text-caption break-all text-ink-muted">
            {verificationUrl}
          </dd>
        </div>
      </dl>
    </Card>
  );
}
