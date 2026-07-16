import { JobCard } from '@/components/careers/job-card';
import { EmptyState } from '@/components/ui/empty-state';
import type { Career } from '@/types/career';
import type { EmptyStateContent } from '@/types/marketing';
import { cn } from '@/utils/cn';

export interface JobListProps {
  readonly roles: readonly Career[];
  /**
   * REQUIRED, never optional, and this prop is the reason this component exists
   * rather than a bare `.map()` at the call site.
   *
   * §11.6: whether any openings exist is [OWNER INPUT REQUIRED] and "none" is a
   * legitimate answer — so zero roles is not an edge case here, it is **the shipped
   * v1 state on both of this component's call sites**. A `roles.length &&` at the
   * call site renders nothing at all, which tells a candidate the page is broken
   * rather than that we are not hiring. Requiring the prop makes "what does this say
   * when it is empty?" unskippable.
   */
  readonly emptyState: EmptyStateContent;
  readonly className?: string;
}

/**
 * PART5 §Careers "Open positions"; PART10/PART11 empty states. Server Component.
 * Both `/careers` sections use it — open roles and internships.
 *
 * `level` is not forwarded to `EmptyState` and defaults to its own 2. That is
 * deliberate: A-3 says the page owns the H1, and both call sites already have one in
 * their section heading. `not-found.tsx` is the caller that wants `level={1}`, and it
 * uses `EmptyState` directly rather than coming through here.
 *
 * A `<ul>` rather than a `<div>` grid: the roles ARE a list, and a screen reader
 * announcing "list, 3 items" is the affordance that lets someone skip them. The empty
 * branch is not a list — an empty `<ul>` announcing "list, 0 items" beside a heading
 * that already says there are none is noise.
 */
export function JobList({ roles, emptyState, className }: JobListProps) {
  if (roles.length === 0) {
    return <EmptyState {...emptyState} className={className} />;
  }

  return (
    <ul className={cn('grid gap-6 md:grid-cols-2', className)}>
      {roles.map((role) => (
        <li key={role.slug}>
          <JobCard role={role} />
        </li>
      ))}
    </ul>
  );
}
