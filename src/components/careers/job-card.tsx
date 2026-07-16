import { ArrowRight, Briefcase, MapPin } from 'lucide-react';
import Link from 'next/link';

import { Card } from '@/components/ui/card';
import type { Career } from '@/types/career';

export interface JobCardProps {
  readonly role: Career;
}

/**
 * PART4 lists "Job Card" AND "Internship Card" under Career Components. This is both
 * of them — §12.6, per PART4's own "Never create page-specific cards if composition
 * works". The discriminator is `Career.type`, which is already on the record, and an
 * internship differs from a job by the value of that field and nothing else.
 * `InternshipCard` is the file that must not appear.
 *
 * Server Component.
 *
 * NO BADGE, AND THAT IS A SPEC RULE RATHER THAN A PREFERENCE. PART4 (Badge): "Use
 * only for: Product status, Blog category, Technology tags. " — the variant union is
 * closed to those three and `badge.tsx` says a fourth use "is a spec violation, not a
 * design choice". An employment type is none of the three, so it renders as text with
 * an icon. That is also why `Badge`'s `status` prop is typed `ProductStatus` and
 * would not accept `EmploymentType` even if the rule were ignored.
 *
 * THE WHOLE CARD IS ONE LINK TARGET via the heading's stretched pseudo-element, not a
 * nested `<a>` per element. Two links to the same destination in one card is two tab
 * stops for one action, and the second one announces the same name — the pattern
 * every "card is clickable" implementation gets wrong. The arrow is `aria-hidden`
 * decoration; the heading text is the accessible name.
 *
 * `after:absolute after:inset-0` needs `relative` on the Card, which is why it is
 * passed rather than assumed.
 */
export function JobCard({ role }: JobCardProps) {
  return (
    <Card interactive as="article" className="relative flex flex-col gap-3">
      <h3 className="text-h4 text-ink">
        <Link
          href={`/careers/${role.slug}`}
          className="after:absolute after:inset-0 after:content-['']"
        >
          {role.title}
        </Link>
      </h3>

      <p className="text-small text-ink-muted">{role.overview}</p>

      {/* The two facts a candidate scans for before reading anything else. Both are
          [OWNER INPUT REQUIRED] per role (§14.4.2), which is why they are required on
          `Career` — a role cannot ship half-described. */}
      <ul className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-2">
        <li className="flex items-center gap-2 text-caption text-ink-muted">
          <Briefcase aria-hidden="true" className="size-4 shrink-0 text-ink-subtle" />
          {role.type}
        </li>
        <li className="flex items-center gap-2 text-caption text-ink-muted">
          <MapPin aria-hidden="true" className="size-4 shrink-0 text-ink-subtle" />
          {role.location}
        </li>
      </ul>

      <p className="mt-2 flex items-center gap-1 text-small font-medium text-accent">
        View role
        <ArrowRight aria-hidden="true" className="size-4" />
      </p>
    </Card>
  );
}
