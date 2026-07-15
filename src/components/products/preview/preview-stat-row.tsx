import { ArrowDownRight, ArrowRight, ArrowUpRight } from 'lucide-react';

import type { PreviewStat } from '@/types/preview';
import { cn } from '@/utils/cn';

export interface PreviewStatRowProps {
  readonly stats: readonly PreviewStat[];
}

/**
 * A ROW of stats — hence the file name (`preview-stat-row`, not `preview-stat`).
 * Server Component. All three products.
 *
 * Every value rendered here is INVENTED UI SAMPLE DATA. It is illustrative of what
 * the product's dashboard looks like, never a claim about the company or its
 * customers (PART5: "No fake metrics"). The `<figcaption>` upstream says so in
 * words, and no number from this component may ever appear in marketing copy.
 *
 * `trend` is conveyed by an arrow AND a colour, never colour alone (PART7). `flat`
 * is deliberately ink-muted rather than a third hue: a neutral trend is the absence
 * of a signal, and colouring it would imply one.
 */
const TREND_STYLES = {
  up: 'text-success',
  down: 'text-danger',
  flat: 'text-ink-muted',
} as const satisfies Record<NonNullable<PreviewStat['trend']>, string>;

const TREND_ICONS = {
  up: ArrowUpRight,
  down: ArrowDownRight,
  flat: ArrowRight,
} as const satisfies Record<NonNullable<PreviewStat['trend']>, typeof ArrowUpRight>;

export function PreviewStatRow({ stats }: PreviewStatRowProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {stats.map((stat) => {
        const trend = stat.trend ?? 'flat';
        const TrendIcon = TREND_ICONS[trend];

        return (
          <div key={stat.label} className="rounded-md border border-line bg-bg-subtle p-3">
            <p className="truncate text-caption text-ink-muted">{stat.label}</p>
            <p className="mt-1 text-h4 text-ink">{stat.value}</p>
            {stat.delta !== undefined ? (
              <p className={cn('mt-1 flex items-center gap-1 text-caption', TREND_STYLES[trend])}>
                <TrendIcon className="size-3" />
                {stat.delta}
              </p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
