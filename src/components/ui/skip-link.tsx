import type { ReactNode } from 'react';

import { cn } from '@/utils/cn';

export interface SkipLinkProps {
  /** Defaults to the root layout's `<main id="main">` (route tree §10.1). */
  readonly href?: string;
  readonly className?: string;
  readonly children?: ReactNode;
}

/**
 * PART4 (Utility Components) + the PART6/PART14 a11y checklists. Server Component.
 *
 * Hidden until focused, then a real, visible, first-in-tab-order control.
 *
 * `sr-only` / `focus:not-sr-only` rather than the `visually-hidden` utility from
 * globals.css §8: `not-sr-only` is the documented inverse of `sr-only` and unsets
 * every property `sr-only` sets, whereas `visually-hidden` has no inverse — undoing
 * its `clip-path`, `margin: -1px` and `position: absolute` through `focus:`
 * variants would be six overrides racing on source order. `visually-hidden` is for
 * text that is never revealed; this is text that is.
 *
 * `focus:` and not `focus-visible:`: a skip link reached by Tab must appear. Keyboard
 * focus is the entire use case, and focus-visible's heuristics are not worth
 * gambling the site's first control on.
 *
 * The visible state is styled like a `primary` Button but is not one — Button's
 * `href` path renders through next/link, and a client-side navigation would move
 * the URL without moving focus, which is precisely the thing this control exists to
 * do. A plain `<a>` performs the in-page jump the browser already implements
 * correctly.
 */
export function SkipLink({
  href = '#main',
  className,
  children = 'Skip to content',
}: SkipLinkProps) {
  return (
    <a
      href={href}
      className={cn(
        'sr-only',
        'focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50',
        'focus:inline-flex focus:h-(--touch-target-min) focus:items-center focus:rounded-md focus:px-5',
        'focus:bg-accent focus:text-body focus:font-medium focus:text-accent-ink',
        className,
      )}
    >
      {children}
    </a>
  );
}
