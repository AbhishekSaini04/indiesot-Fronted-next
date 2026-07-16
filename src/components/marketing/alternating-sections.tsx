import { Eyebrow } from '@/components/ui/eyebrow';
import { FeatureList } from '@/components/ui/feature-list';
import type { AlternatingItem } from '@/types/marketing';
import { cn } from '@/utils/cn';

export interface AlternatingSectionsProps {
  readonly items: readonly AlternatingItem[];
  readonly className?: string;
}

/**
 * PART3 (Layout Principles): "Alternating content blocks." FIGMA: "6 service groups
 * in alternating split layouts." Server Component.
 *
 * THIS COMPONENT IS HOW PART3's "Avoid repeating identical card grids" AND "No
 * repeated layouts" ARE SATISFIED. Six service groups rendered as six identical
 * cards is the exact failure those rules name; alternating the media side turns the
 * same data into a rhythm.
 *
 * THE ALTERNATION IS `lg:` ONLY, AND THAT IS NOT LAZINESS. Below `lg` every block
 * stacks in DOM order — text then media — because a "split" at 375px is two cramped
 * columns, and PART3 says "Never simply shrink desktop layouts. Recompose layouts
 * where needed." Stacking IS the recomposition.
 *
 * The flip uses `lg:[&:nth-child(even)>*:first-child]:order-2`-style ordering rather
 * than two DOM trees. PART7: "Never render different trees on mount." One `<article>`
 * per item, one order, CSS moves the columns.
 *
 * READING ORDER SURVIVES THE FLIP. `order` is visual only — the DOM order is always
 * text-then-media, so a screen reader and the tab sequence get the heading before
 * its illustration on every block, including the ones that look media-first. That is
 * the property that makes `order` safe here and dangerous when it reorders
 * interactive content.
 *
 * `id` on each `<article>` is the anchor target the Phase 5 `/services` AnchorNav
 * jumps to; `scroll-mt-20` clears the sticky header (globals.css §5 does this for
 * `:target`, and this makes it work for a same-page anchor too).
 */
export function AlternatingSections({ items, className }: AlternatingSectionsProps) {
  return (
    <div className={cn('flex flex-col gap-16 md:gap-24', className)}>
      {items.map((item, index) => {
        const mediaFirst = index % 2 === 1;

        return (
          <article key={item.id} id={item.id} className="scroll-mt-20">
            {/* Two columns ONLY when there is a second thing to put in one. Applying
                `lg:grid-cols-2` unconditionally would leave a half-width empty
                column beside every text-only block — a hole, not a split. */}
            {/* `Boolean(...)`, not `item.media && ...`: ReactNode includes bigint,
                so the bare `&&` can yield `0n`, which `cn`'s deliberately narrow
                ClassValue rejects. The narrow signature doing its job. */}
            <div
              className={cn(
                'grid items-center gap-8',
                Boolean(item.media) && 'lg:grid-cols-2 lg:gap-16',
              )}
            >
              <div className={cn(mediaFirst && 'lg:order-2')}>
                {item.eyebrow ? <Eyebrow className="mb-3">{item.eyebrow}</Eyebrow> : null}
                <h3 className="text-h2 text-ink">{item.title}</h3>
                <p className="mt-4 text-body text-ink-muted">{item.body}</p>
                {item.bullets && item.bullets.length > 0 ? (
                  <FeatureList items={item.bullets} variant="checklist" className="mt-6" />
                ) : null}
              </div>

              {item.media ? (
                <div className={cn(mediaFirst && 'lg:order-1')}>{item.media}</div>
              ) : null}
            </div>
          </article>
        );
      })}
    </div>
  );
}
