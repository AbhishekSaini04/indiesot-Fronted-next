import type { TimelineStep } from '@/types/marketing';

/**
 * PART5 §Development Process: "Render as an ordered sequence." The seven LABELS are
 * verbatim; the descriptions are written fresh.
 *
 * The labels being specified is itself the confirmation that this process is real —
 * which is what makes describing it honest rather than inventing it. Each
 * description says what the step *is*, never how long it takes or what it has
 * achieved: a duration or an outcome would be a metric, and PART5 forbids those.
 *
 * There is no `step: number` field. The position IS the number and the `<ol>`
 * supplies it — storing "3" beside the third item is two sources of truth for one
 * fact, and the stored one is the one that drifts.
 */
export const processSteps: readonly TimelineStep[] = [
  {
    title: 'Discovery',
    description:
      'We learn the business before the software — who does the work today, what breaks, and what the current process actually is rather than what the diagram says.',
  },
  {
    title: 'Planning',
    description:
      'Scope, sequence and the decisions worth making early. We name the constraints that will shape the architecture while changing them is still cheap.',
  },
  {
    title: 'UI/UX Design',
    description:
      'Interfaces designed against real content and real screen sizes, from the same design system the code is built on — so the handover is not a translation.',
  },
  {
    title: 'Development',
    description:
      'Built in reviewable increments against the plan. You see working software early and often, not a status report describing one.',
  },
  {
    title: 'Testing',
    description:
      'Correctness, accessibility and performance, checked on the devices the software will actually run on rather than the machine it was written on.',
  },
  {
    title: 'Deployment',
    description:
      'A reproducible pipeline and a rollback path that has been tried in daylight. Shipping should be the least interesting part of the week.',
  },
  {
    title: 'Support',
    description:
      'The part most engagements treat as an afterthought. Upgrades, monitoring and a handover that assumes someone else will maintain this one day.',
  },
];
