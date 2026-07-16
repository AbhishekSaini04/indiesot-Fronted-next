import { Check } from 'lucide-react';

import type { Icon } from '@/types/common';
import { cn } from '@/utils/cn';

export type FeatureListVariant = 'feature' | 'checklist';

export interface FeatureListProps {
  readonly items: readonly string[];
  /** Defaults to a check for `checklist`, a bullet dot for `feature`. */
  readonly icon?: Icon;
  readonly variant?: FeatureListVariant;
  readonly className?: string;
}

/**
 * PART10 (Lists). Server Component.
 *
 * A real `<ul>`, not a styled `<div>` grid. The list semantics are the deliverable:
 * a screen reader announces "list, 6 items" and lets the user skip it, which is
 * exactly what a product card's highlights need. `list-none` removes the marker
 * without removing the role — `list-style: none` on a `<ul>` does strip the list
 * role in Safari + VoiceOver, which is why every item carries its own icon rather
 * than relying on the marker.
 *
 * The icons are `aria-hidden`: they are the marker, and a screen reader announcing
 * "check" before each of six items is noise, not information.
 *
 * PART10's ordered/unordered/definition lists in long-form copy fall to `Prose`,
 * and the timeline lives in `marketing/`. This is for flat, short, scannable
 * strings — highlights and capability lists.
 */
export function FeatureList({ items, icon, variant = 'feature', className }: FeatureListProps) {
  const IconComponent = icon ?? (variant === 'checklist' ? Check : undefined);

  return (
    <ul className={cn('flex flex-col gap-2', className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-small text-ink-muted">
          {IconComponent ? (
            <IconComponent aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" />
          ) : (
            <span
              aria-hidden="true"
              className="mt-2 size-1 shrink-0 rounded-full bg-line-interactive"
            />
          )}
          {item}
        </li>
      ))}
    </ul>
  );
}
