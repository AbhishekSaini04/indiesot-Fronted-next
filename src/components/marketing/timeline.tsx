import type { TimelineStep } from '@/types/marketing';
import { cn } from '@/utils/cn';

export interface TimelineProps {
  readonly steps: readonly TimelineStep[];
  readonly className?: string;
}

/**
 * PART4 (Timeline): "Sequential process. **Accessible ordered list**." Server
 * Component. THREE sites: the homepage process, `/careers` hiring, `/careers/[slug]`
 * application (§12.8) — `ProcessTimeline` + `HiringProcessTimeline` is the
 * duplication that must not happen, and PART4 *literally lists* "Hiring Process
 * Timeline" as a Career Component, which is the trap.
 *
 * A REAL `<ol>`. That is the deliverable, not a detail: the numbers are the list's
 * own, so a screen reader announces "list, 7 items, item 3" without any of it being
 * authored. This is also why `TimelineStep` has no `step: number` field — the
 * position IS the number, and storing it beside the item is a second source of truth
 * for one fact.
 *
 * FIGMA asks for "horizontal on desktop / vertical on mobile". **That is ONE
 * responsive component, not two DOM trees** (§12.8; PART7: "Never render different
 * trees on mount"). The same `<ol>` and the same `<li>`s render at every breakpoint;
 * only the flow direction and the connector's axis change.
 *
 * The connector is a `::before`-free plain element rather than a border on the item,
 * because a border would draw past the last step. It is `aria-hidden` decoration —
 * the ordered list already carries the sequence.
 *
 * The step markers are `--surface` circles on a `--line` rail; the rail sits behind
 * them via a lower z-index rather than being clipped, so no step needs to know how
 * wide its neighbours are.
 */
export function Timeline({ steps, className }: TimelineProps) {
  return (
    <ol
      className={cn(
        'grid gap-8',
        // Horizontal on desktop: 7 steps at 4 columns wraps to two rows, which is
        // deliberate — seven across at 1280px gives each step ~160px, and PART3's
        // "Never simply shrink desktop layouts" cuts both ways.
        'md:grid-cols-2 lg:grid-cols-4',
        className,
      )}
    >
      {steps.map((step, index) => (
        <li key={step.title} className="relative flex gap-4 md:flex-col">
          <div className="flex shrink-0 flex-col items-center md:flex-row md:items-center md:gap-3">
            <span
              aria-hidden="true"
              className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-caption text-ink-muted"
            >
              {index + 1}
            </span>
            {/* The rail. Vertical on mobile (beside the numbers), horizontal on
                desktop (between them). Never drawn after the last step. */}
            {index < steps.length - 1 ? (
              <span
                aria-hidden="true"
                className="w-px flex-1 bg-line md:h-px md:w-full md:flex-1"
              />
            ) : null}
          </div>

          <div className="pb-8 md:pb-0 md:pt-4">
            <p className="text-h4 text-ink">{step.title}</p>
            <p className="mt-2 text-small text-ink-muted">{step.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
