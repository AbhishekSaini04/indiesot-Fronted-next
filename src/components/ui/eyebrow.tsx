import type { ElementType, ReactNode } from 'react';

import { cn } from '@/utils/cn';

export interface EyebrowProps {
  readonly as?: ElementType;
  readonly className?: string;
  readonly children: ReactNode;
}

/**
 * The small accent label that sits above a heading. PART4 names it as a `Heading`
 * prop and as a `Hero` field; it is extracted here so both consume one definition
 * rather than two copies of the same utility chain (PART8: "No duplicated utility
 * chains").
 *
 * `text-caption` is the smallest sanctioned step and already carries weight 500 —
 * the uppercase treatment needs the extra tracking to stay legible at 12px, which
 * is why `tracking-wide` is applied here and not baked into the type utility.
 *
 * `--accent` is 4.94:1 on `--bg` (light) and 5.48:1 (dark). Both pass AA. Inside a
 * `.dark [data-elevated]` region the token re-points itself to `--accent-hover`
 * (globals.css §6), so this stays correct on elevated surfaces without a variant.
 *
 * Server Component.
 */
export function Eyebrow({ as: Component = 'p', className, children }: EyebrowProps) {
  return (
    <Component className={cn('text-caption uppercase tracking-wide text-accent', className)}>
      {children}
    </Component>
  );
}
