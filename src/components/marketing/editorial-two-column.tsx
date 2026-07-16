import type { ReactNode } from 'react';

import { cn } from '@/utils/cn';

export interface EditorialTwoColumnProps {
  /** The sticky left rail. A `Heading`, usually. */
  readonly heading: ReactNode;
  readonly children: ReactNode;
  readonly className?: string;
}

/**
 * PART3 (Layout Principles): "Editorial two-column." FIGMA uses it for "Why
 * IndieSoft". Server Component.
 *
 * A heading rail on the left, content on the right — the layout that makes a long
 * list of principles read as an argument rather than a grid of tiles. It is one of
 * the three layouts the homepage interleaves to satisfy PART3's "No repeated
 * layouts"; the others are `AlternatingSections` and `FeatureGrid`.
 *
 * `lg:sticky` on the rail is the whole idea: the heading holds while its content
 * scrolls past, which is what ties six items to one claim. `self-start` is required
 * for it to work at all — a grid item stretches to the row height by default, and a
 * sticky element that is already as tall as its container has nothing to stick
 * within. That is the single most common way this layout silently does nothing.
 *
 * `top-20` matches the sticky header's height, so the heading parks below it rather
 * than under it.
 *
 * Below `lg` it stacks and the rail is not sticky — a heading pinned to the top of a
 * 375px viewport eats the screen it was meant to frame.
 */
export function EditorialTwoColumn({ heading, children, className }: EditorialTwoColumnProps) {
  return (
    <div className={cn('grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16', className)}>
      <div className="lg:sticky lg:top-20 lg:self-start">{heading}</div>
      <div>{children}</div>
    </div>
  );
}
