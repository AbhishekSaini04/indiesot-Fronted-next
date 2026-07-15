import type { ReactNode } from 'react';

import { cn } from '@/utils/cn';

export type ProseSize = 'default' | 'lg';

/**
 * PART4 (Prose): "Typography controlled centrally."
 *
 * Hand-rolled rather than `@tailwindcss/typography`. The plugin ships its own type
 * scale, its own colour ramp and its own spacing rhythm — i.e. exactly the "second
 * design system" TAILWIND_THEME_BLUEPRINT's final principle forbids — and undoing
 * it token by token costs more than the ~20 declarations below.
 *
 * Everything here names a `text-*` step from globals.css §7 and a semantic colour
 * token. There are no font sizes and no colours in this file, which is the property
 * that makes it a design-system component rather than a stylesheet.
 *
 * Descendant selectors (`[&_p]`) rather than child (`[&>p]`): blog bodies render
 * through a block renderer that wraps content in `<figure>`, `<section>` and
 * similar, so a child combinator would silently stop applying one nesting level in.
 */
const STRUCTURE_STYLES = [
  '[&_p:not(:first-child)]:mt-4',
  '[&_p]:text-ink-muted',

  '[&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:text-h2 [&_h2]:text-ink',
  '[&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:text-h3 [&_h3]:text-ink',
  '[&_h4]:mt-6 [&_h4]:mb-2 [&_h4]:text-h4 [&_h4]:text-ink',
  '[&_h2:first-child]:mt-0 [&_h3:first-child]:mt-0 [&_h4:first-child]:mt-0',

  '[&_a]:text-accent [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-accent-hover',
  '[&_strong]:font-semibold [&_strong]:text-ink',
  '[&_em]:italic',

  '[&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-5',
  '[&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:pl-5',
  '[&_li]:mt-2 [&_li]:text-ink-muted [&_li]:marker:text-ink-subtle',

  '[&_blockquote]:mt-6 [&_blockquote]:border-l-2 [&_blockquote]:border-accent [&_blockquote]:pl-4 [&_blockquote]:text-ink',
  '[&_code]:rounded-sm [&_code]:bg-surface-hover [&_code]:px-1 [&_code]:text-small [&_code]:text-ink',
  '[&_pre]:mt-6 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:border [&_pre]:border-line [&_pre]:bg-surface [&_pre]:p-4',
  '[&_pre_code]:bg-transparent [&_pre_code]:px-0',

  '[&_hr]:my-12 [&_hr]:border-line',
  '[&_figure]:mt-6',
  '[&_figcaption]:mt-2 [&_figcaption]:text-caption [&_figcaption]:text-ink-muted',
].join(' ');

/**
 * Body size is set per-size rather than as a base + override. `cn()` has no
 * Tailwind conflict resolution (ADR-003), so emitting both `[&_p]:text-body` and
 * `[&_p]:text-body-lg` would leave the winner to CSS source order — a coin flip.
 * Emitting exactly one is the fix.
 */
const BODY_STYLES: Record<ProseSize, string> = {
  default: '[&_p]:text-body [&_li]:text-body',
  lg: '[&_p]:text-body-lg [&_li]:text-body-lg',
};

export interface ProseProps {
  readonly size?: ProseSize;
  readonly className?: string;
  readonly children: ReactNode;
}

/**
 * Long-form copy: blog bodies, legal pages, product overviews. Server Component.
 *
 * `max-w-narrow` (42rem ≈ 70ch) is the measure, and it is not optional decoration —
 * it is the difference between readable long-form and a 1152px line.
 */
export function Prose({ size = 'default', className, children }: ProseProps) {
  return (
    <div className={cn('max-w-narrow', STRUCTURE_STYLES, BODY_STYLES[size], className)}>
      {children}
    </div>
  );
}
