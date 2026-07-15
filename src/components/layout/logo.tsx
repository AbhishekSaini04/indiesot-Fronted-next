import Link from 'next/link';

import { ROUTES } from '@/constants/routes';
import { SITE } from '@/lib/site';
import { cn } from '@/utils/cn';

export interface LogoProps {
  /** The footer's mark is not a second link to a page you are already able to reach. */
  readonly as?: 'link' | 'text';
  readonly className?: string;
}

/**
 * Server Component.
 *
 * A STYLED TEXT WORDMARK, NOT THE MARK — and that is deliberate, not a stub.
 * §11.1's tree calls for "two CSS-toggled SVGs", but the logo assets are
 * [OWNER INPUT REQUIRED] (OQ-9): no document ships one, in any of the five variants
 * PART3 requires. The options were an honest wordmark or an invented mark, and
 * PART3 says "Never distort, stretch, rotate, add shadows, or change colors" — a
 * design I made up is not a logo to be protected, it is a fake.
 *
 * When the assets arrive this file is the ONE place that changes, and the swap is
 * two `<svg>`s toggled by `dark:` — no consumer moves. That is why it is a
 * component and not `{SITE.name}` inline in the navbar.
 *
 * The name comes from `SITE`, not a literal: MASTER_PROMPT forbids hardcoded
 * strings in components.
 *
 * No hydration risk H-10 here: there is no CSS-toggled SVG pair yet, so there is
 * nothing to mismatch. That risk returns with the real assets.
 */
export function Logo({ as = 'link', className }: LogoProps) {
  // `text-h4` alone, deliberately. It already carries the display face, the size
  // step and weight 500. Stacking `font-bold`/`tracking-tight` on top would emit a
  // second font-weight and letter-spacing for the same element, and with no
  // tailwind-merge (ADR-003) the winner is CSS source order — a coin flip that
  // looks like a decision. If the wordmark should be heavier, that is a change to
  // the type step, not an override at one call site.
  const wordmark = <span className={cn('text-h4 text-ink', className)}>{SITE.name}</span>;

  if (as === 'text') return wordmark;

  return (
    <Link href={ROUTES.home} className="inline-flex items-center rounded-md">
      {wordmark}
      <span className="visually-hidden">— home</span>
    </Link>
  );
}
