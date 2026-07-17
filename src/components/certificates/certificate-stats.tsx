import type { CertificateStatistics } from '@/types/certificate';
import { cn } from '@/utils/cn';

export interface CertificateStatsProps {
  readonly statistics: CertificateStatistics;
  readonly className?: string;
}

interface Stat {
  readonly label: string;
  readonly value: number;
}

/**
 * Server Component. The registry's aggregate counts.
 *
 * ═══ IT RENDERS NOTHING WHEN THE REGISTRY IS EMPTY, AND THAT IS THE FEATURE ═══
 *
 * Today `certificates` is `[]`, so every count is `0` and this returns `null`. The hub
 * shows its empty state instead — a grid reading "0 Verified Certificates · 0 Students
 * Certified" is not a neutral display of a true fact, it is a page announcing that
 * nothing has ever happened here, in the visual language of an achievement summary.
 *
 * The rule it follows is the codebase's own, stated in `content/careers.ts` and
 * enforced by `FooterColumn` and `buildFaqPageSchema` alike: **a section renders only
 * when its content exists.** "A three-section page that is true beats an eleven-section
 * page that is invented." PART5 adds "No fake metrics" — and a zero is not a fake
 * metric, which is exactly why this is a rendering decision and not a data one. The
 * numbers stay true; the section stays quiet.
 *
 * The guard is `verified === 0 && students === 0` rather than a `.length` check,
 * because this component never sees the registry — it sees the derived counts, which
 * is what keeps it a presentation component (the owner's rule: "Never import local
 * data directly into UI components").
 *
 * ═══ EVERY NUMBER IS DERIVED. NONE IS AUTHORED. ═══════════════════════════════
 *
 * The brief: "Calculate automatically. Never hardcode values." `getStatistics()` does
 * the counting from the registry on every call, so the moment a record is appended
 * these are correct with nobody editing a number — and they cannot drift, because
 * there is no second copy to drift from.
 */
export function CertificateStats({ statistics, className }: CertificateStatsProps) {
  if (statistics.verified === 0 && statistics.students === 0) return null;

  const stats: readonly Stat[] = [
    { label: 'Verified certificates', value: statistics.verified },
    { label: 'Students certified', value: statistics.students },
    { label: 'Internships', value: statistics.internships },
    { label: 'Industrial trainings', value: statistics.industrialTrainings },
    { label: 'Technologies', value: statistics.technologies },
    { label: 'Colleges', value: statistics.colleges },
  ];

  return (
    <dl
      className={cn('grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-6', className)}
      data-reveal
    >
      {stats.map((stat) => (
        <div key={stat.label}>
          {/*
            `<dd>` before `<dt>` in the DOM would put the number first for a screen
            reader, announcing "412, verified certificates" — which is how it reads
            visually but not how it parses. Source order is label-then-value; CSS
            `flex-col-reverse` is what puts the number on top visually without
            reordering the semantics.
          */}
          <div className="flex flex-col-reverse gap-1">
            <dt className="text-caption text-ink-muted">{stat.label}</dt>
            <dd className="text-h2 text-ink tabular-nums">{stat.value}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}

/**
 * ═══ `CertificateStatusSummary` WAS HERE AND IS DELETED. TWO REASONS. ═════════
 *
 * It rendered "N of M certificates in this registry are no longer valid" beside a
 * single `Revoked` pill, derived as `total - verified`.
 *
 * 1. **It made the exact collapse this codebase forbids.** `total - verified` lumps
 *    Revoked and Expired together and then labelled the sum "Revoked" — telling a
 *    reader that a certificate which simply ran its term had been WITHDRAWN from
 *    someone. `CERTIFICATE_STATUSES` is explicit that the two are different events and
 *    that collapsing them is the thing not to do. The component did it in a single
 *    subtraction, which is how that class of bug always arrives.
 * 2. **It had no consumer.** Nothing imported it. PART14 gates on "No dead code", and
 *    an unused component that quietly misreports status is worse than dead — it is
 *    dead and wrong, waiting for someone to find it and use it.
 *
 * If the hub ever needs a status breakdown, take the counts PER STATUS from
 * `getStatistics()` (it already has the registry) rather than subtracting, and render
 * one row per status. Do not reconstruct this from two numbers.
 */
