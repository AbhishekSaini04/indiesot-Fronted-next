import type { FeatureItem } from '@/types/marketing';
import { cn } from '@/utils/cn';

export interface FeatureGridProps {
  readonly items: readonly FeatureItem[];
  readonly columns?: 2 | 3;
  readonly variant?: 'grid' | 'list';
  readonly className?: string;
}

/**
 * PART4 (Feature Grid): "Alternating layouts. Avoid repetitive grids."
 * Server Component. Reused by `/`, `/products/[slug]`, `/services`, `/careers`,
 * `/about`.
 *
 * PART4's "Benefits Grid" under Career Components IS this component (§12.8). There
 * is no second one.
 *
 * PROP EXPLOSION IS THE NAMED RISK HERE (§12.11): "Cap at `columns` + `variant`;
 * anything more editorial belongs in `AlternatingSections`." So there is no `align`,
 * no `size`, no `tone`. If a caller wants those, the answer is a different
 * composition, not a sixth prop.
 *
 * PART3's "No repeated layouts" is satisfied by INTERLEAVING this with
 * `AlternatingSections` and `EditorialTwoColumn` down the page — not by cloning the
 * component. The homepage does exactly that: services alternate, principles grid,
 * process is a timeline.
 *
 * No headings. The items render `<h3>`-less bold text because the SECTION owns the
 * outline: a grid of six h3s under an h2 is correct here, but this component is also
 * used inside cards and editorial columns where it would not be. The caller wraps.
 */
const COLUMN_STYLES = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 lg:grid-cols-3',
} as const satisfies Record<2 | 3, string>;

export function FeatureGrid({ items, columns = 3, variant = 'grid', className }: FeatureGridProps) {
  return (
    <ul
      className={cn(
        'grid gap-8',
        variant === 'grid' ? COLUMN_STYLES[columns] : 'max-w-narrow',
        className,
      )}
    >
      {items.map((item) => (
        <li key={item.title}>
          <item.icon aria-hidden="true" className="size-5 text-accent" />
          <p className="mt-3 text-h4 text-ink">{item.title}</p>
          <p className="mt-2 text-small text-ink-muted">{item.description}</p>
        </li>
      ))}
    </ul>
  );
}
