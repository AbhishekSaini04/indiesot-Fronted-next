import type { ElementType, ReactNode } from 'react';

import { cn } from '@/utils/cn';

/** PART3 (Layout Principles) mandates a "Full-width dark band" — that is `dark`. */
export type SectionBackground = 'default' | 'subtle' | 'dark';
export type SectionPadding = 'default' | 'compact' | 'none';

/**
 * `dark` resolves to `.surface-inverse`, the theme-INVARIANT scoped region defined
 * in globals.css §6. It re-points the semantic tokens for the whole subtree, so
 * buttons, links, inputs and focus rings inside the band become band-correct with
 * zero component changes and no `dark:` variants.
 *
 * It is deliberately not `bg-bg-inverse`: painting the background alone would leave
 * every descendant reading the page's tokens and rendering slate-900 ink on a
 * slate-900 band.
 */
const BACKGROUND_STYLES: Record<SectionBackground, string> = {
  default: '',
  subtle: 'bg-bg-subtle',
  dark: 'surface-inverse',
};

/**
 * PART3 (Spacing), verbatim: "Sections: py-20 md:py-28". Both steps are in the
 * closed spacing scale, as are `compact`'s py-12 / md:py-16.
 *
 * PART4: "Never hardcode spacing." This map is the reason the prop exists — a
 * caller reaching for `className="py-16"` has bypassed the rhythm.
 */
const PADDING_STYLES: Record<SectionPadding, string> = {
  default: 'py-20 md:py-28',
  compact: 'py-12 md:py-16',
  none: '',
};

export interface SectionProps {
  readonly background?: SectionBackground;
  readonly padding?: SectionPadding;
  /** Anchor target. `[id]:target` in globals.css §5 supplies the scroll-margin. */
  readonly id?: string;
  readonly as?: ElementType;
  readonly className?: string;
  readonly children: ReactNode;
}

/**
 * Consistent vertical rhythm. Server Component.
 *
 * Section owns the band and the rhythm; `Container` owns the width. They compose
 * rather than nest by default, because a full-bleed background with a constrained
 * inner column is the shape every route needs.
 */
export function Section({
  background = 'default',
  padding = 'default',
  id,
  as: Component = 'section',
  className,
  children,
}: SectionProps) {
  return (
    <Component
      id={id}
      className={cn(BACKGROUND_STYLES[background], PADDING_STYLES[padding], className)}
    >
      {children}
    </Component>
  );
}
