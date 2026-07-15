import type { ReactNode } from 'react';

import { cn } from '@/utils/cn';

/**
 * Layout furniture for the kitchen sink. Not design-system components — nothing
 * here is importable from a route, and nothing here should grow a variant.
 */

export interface SpecimenProps {
  /** What this specimen proves. Terse — it sits under the sample, not beside it. */
  readonly label: string;
  readonly children: ReactNode;
  readonly className?: string;
}

/**
 * One labelled sample.
 *
 * The sample well is `w-full`. Without it the outer `items-start` would shrink it
 * to content width, and every `className="w-full"` a specimen passes to a Card or
 * an Input — the normal way to fill a grid cell — would resolve against a
 * content-sized box and do nothing. In a flex row the well still shrinks to fit,
 * since its own parent is content-sized; the rule only bites inside a grid.
 */
export function Specimen({ label, children, className }: SpecimenProps) {
  return (
    <div className={cn('flex flex-col items-start gap-2', className)}>
      <div className="flex min-h-12 w-full flex-wrap items-center gap-3">{children}</div>
      <p className="text-caption text-ink-muted">{label}</p>
    </div>
  );
}

/** A titled group of specimens — one variant, one state axis, one row. */
export function SpecimenRow({
  title,
  children,
}: {
  readonly title: string;
  readonly children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-caption uppercase tracking-wide text-ink-subtle">{title}</p>
      <div className="flex flex-wrap items-end gap-6">{children}</div>
    </div>
  );
}

/** Vertical stack for a section's rows. */
export function SpecimenStack({ children }: { readonly children: ReactNode }) {
  return <div className="flex flex-col gap-8">{children}</div>;
}
