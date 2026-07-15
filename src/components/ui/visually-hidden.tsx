import type { ElementType, ReactNode } from 'react';

import { cn } from '@/utils/cn';

export interface VisuallyHiddenProps {
  readonly as?: ElementType;
  readonly className?: string;
  readonly children: ReactNode;
}

/**
 * PART4 (Utility Components). Server Component.
 *
 * Text that is available to assistive technology and never to sighted users: a
 * heading that structures the outline where the design shows none, the word
 * "Current page" beside a breadcrumb, a unit a chart conveys visually.
 *
 * Uses the `visually-hidden` utility from globals.css §8, NOT Tailwind's `sr-only`.
 * The two are equivalent at rest; the difference is intent. `sr-only` has a
 * documented inverse (`not-sr-only`) and is the right tool for text that becomes
 * visible on focus — which is why `skip-link.tsx` uses it and this does not. This
 * component is for text that is NEVER revealed, and `visually-hidden` has no
 * inverse, which makes that contract structural rather than a convention.
 *
 * `clip-path: inset(50%)` rather than `display: none` or `visibility: hidden`: both
 * of those remove the element from the accessibility tree, which would defeat the
 * entire purpose.
 */
export function VisuallyHidden({
  as: Component = 'span',
  className,
  children,
}: VisuallyHiddenProps) {
  return <Component className={cn('visually-hidden', className)}>{children}</Component>;
}
