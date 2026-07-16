import type { ElementType } from 'react';

import { Eyebrow } from '@/components/ui/eyebrow';
import { FeatureList } from '@/components/ui/feature-list';
import type { AlternatingItem } from '@/types/marketing';
import { cn } from '@/utils/cn';

/**
 * WHICH STICKY THINGS AN ANCHOR JUMP HAS TO CLEAR. Not a spacing knob — the two
 * values are the two sticky stacks that exist on this site, and both are arithmetic:
 *
 * - `header` — the 80px `Navbar` (`h-20`) alone. Every route but `/services`.
 * - `header-and-nav` — `/services`, where a 48px `AnchorNav` sticks under the header
 *   at `md:` and up. 80 + 48 = 128px = `scroll-mt-32`. Below `md` that nav is static
 *   (see anchor-nav.tsx), so there is nothing extra to clear and the offset drops
 *   back to the header's 80px.
 *
 * `scroll-mt-32` is the LAST step on the closed spacing scale. If a third sticky bar
 * ever appears, this map cannot express it and that is the correct outcome — it
 * forces the conversation rather than an arbitrary scroll-margin value.
 *
 * DO NOT WRITE AN ARBITRARY UTILITY INTO THIS COMMENT to illustrate the point. The
 * first draft of this block named one as the thing not to reach for, and Tailwind
 * v4 scans raw source text — comments included — so the prose COMPILED it into the
 * production stylesheet. An arbitrary value emits regardless of the closed scale,
 * so the escape hatch this paragraph argues against became real, unused, shipped,
 * and invisible to the sweep in CONTINUE.md, whose regex only matches bare numbers.
 */
export type AnchorOffset = 'header' | 'header-and-nav';

const ANCHOR_OFFSET_STYLES: Record<AnchorOffset, string> = {
  header: 'scroll-mt-20',
  'header-and-nav': 'scroll-mt-20 md:scroll-mt-32',
};

export interface AlternatingSectionsProps {
  readonly items: readonly AlternatingItem[];
  /**
   * The item title's SEMANTIC level. Visually every title is the h2 step either way —
   * this changes the tag, not the size, so it cannot be used to make a heading bigger.
   *
   * Defaults to 3, which is what the homepage needs: its blocks sit under a section
   * `<h2>`. `/services` passes 2, because there the six groups ARE the page's
   * top-level sections under the hero's `<h1>` and 3 would skip a level (PART4:
   * "Maintain heading hierarchy"). §11.5 specifies `Heading level={2}` per group.
   */
  readonly headingLevel?: 2 | 3;
  readonly anchorOffset?: AnchorOffset;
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
 * `id` on each `<article>` is the anchor target the `/services` AnchorNav jumps to;
 * `anchorOffset` clears whatever is sticky above it (globals.css §5 does this for
 * `:target`, and this makes it work for a same-page anchor too).
 */
export function AlternatingSections({
  items,
  headingLevel = 3,
  anchorOffset = 'header',
  className,
}: AlternatingSectionsProps) {
  // `h2` | `h3`. Assigned to a Capitalized binding because JSX reads a lowercase tag
  // as a literal DOM element, not as a variable.
  const HeadingTag: ElementType = `h${headingLevel}`;

  return (
    <div className={cn('flex flex-col gap-16 md:gap-24', className)}>
      {items.map((item, index) => {
        const mediaFirst = index % 2 === 1;
        const hasBullets = Boolean(item.bullets && item.bullets.length > 0);

        // THE RIGHT COLUMN. A media visual when there is one; otherwise the
        // capability checklist, which fills the space a text-only block would
        // otherwise leave empty on the right at `lg`. The original objection this
        // component carried — "lg:grid-cols-2 unconditionally leaves a half-width
        // empty column, a hole not a split" — was about an EMPTY column; the
        // checklist is content, so it is a split, not a hole. A block with neither
        // media nor bullets stays a single column. (Phase 10 UI polish: the
        // text-only path previously stacked all six service blocks left with the
        // right half empty on `/`, `/services` and `/about`.)
        const aside = item.media ?? (hasBullets ? item.bullets : null);
        const split = Boolean(aside);

        // The media case keeps its documented left/right ALTERNATION (the rhythm the
        // component is named for). The checklist-aside case does NOT alternate: the
        // headings stay left-aligned so a six-group list scans cleanly, and the
        // checklist always sits on the right. Reading order is unaffected either way
        // — the DOM is always heading → body → aside.
        const flip = Boolean(item.media) && mediaFirst;

        return (
          <article key={item.id} id={item.id} className={ANCHOR_OFFSET_STYLES[anchorOffset]}>
            {/* `Boolean(...)`, not `aside && ...`: ReactNode includes bigint, so the
                bare `&&` can yield `0n`, which `cn`'s deliberately narrow ClassValue
                rejects. The narrow signature doing its job. */}
            <div className={cn('grid items-center gap-8', split && 'lg:grid-cols-2 lg:gap-16')}>
              <div className={cn(flip && 'lg:order-2')}>
                {item.eyebrow ? <Eyebrow className="mb-3">{item.eyebrow}</Eyebrow> : null}
                {/* `text-h2` regardless of the tag: PART3's ten-step scale is the
                    only sanctioned source of a font size, and Heading's `as` prop
                    exists for exactly this decoupling. The level moves the outline;
                    it must not move the design. */}
                <HeadingTag className="text-h2 text-ink">{item.title}</HeadingTag>
                <p className="mt-4 max-w-narrow text-body text-ink-muted">{item.body}</p>
                {/* When media IS the aside, the checklist stays under the body in the
                    text column (its original place). When the checklist is itself the
                    aside, it is not repeated here. */}
                {item.media && hasBullets ? (
                  <FeatureList items={item.bullets ?? []} variant="checklist" className="mt-6" />
                ) : null}
              </div>

              {aside ? (
                <div className={cn(flip && 'lg:order-1')}>
                  {item.media ?? <FeatureList items={item.bullets ?? []} variant="checklist" />}
                </div>
              ) : null}
            </div>
          </article>
        );
      })}
    </div>
  );
}
