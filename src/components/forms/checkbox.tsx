import { Check } from 'lucide-react';
import type { InputHTMLAttributes, Ref } from 'react';

import { cn } from '@/utils/cn';

export interface CheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'className'
> {
  readonly id: string;
  /**
   * REQUIRED. PART4 (Checkbox): "Accessible label." A checkbox with no label is a
   * box whose meaning exists only in the sighted layout — making this optional
   * would make that representable, and anything representable ships.
   */
  readonly label: string;
  readonly description?: string;
  readonly ref?: Ref<HTMLInputElement>;
  readonly className?: string;
}

/**
 * PART4 (Checkbox): "Accessible label. Focus ring." Server-safe.
 *
 * THE NATIVE INPUT IS STILL THERE. It is `appearance-none` and styled directly —
 * not hidden behind a decorative `<span>`, which is the usual approach and the one
 * that quietly breaks things. The input keeps its own focus ring, its own
 * `:checked` state, its own tab stop and its own announcement; nothing is
 * reconstructed, so nothing can be reconstructed wrong.
 *
 * The tick is a `peer-checked` sibling rather than a `background-image`, because a
 * background-image cannot inherit `currentColor` and would need a hardcoded hex —
 * which lint rule F9 rejects, correctly.
 *
 * `pointer-events-none` on the tick keeps every click landing on the real input.
 *
 * Touch target: the LABEL is the target, not the 16px box. Clicking a label
 * activates its control natively, and the label's `py-2` + text line-height clears
 * 44px on the whole row — which is a better target than the box could ever be.
 * `hit-area` is not used here because it would expand the box's ::after over the
 * label text and swallow the label's own clicks.
 *
 * The unlabelled/described wiring: `aria-describedby` points at the description only
 * when one exists, because an `aria-describedby` naming a missing id is worse than
 * no description at all.
 */
export function Checkbox({ id, label, description, ref, className, ...rest }: CheckboxProps) {
  const descriptionId = description !== undefined ? `${id}-description` : undefined;

  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <div className="flex items-start gap-3">
        <span className="relative flex items-center py-2">
          <input
            ref={ref}
            id={id}
            type="checkbox"
            aria-describedby={descriptionId}
            className={cn(
              'peer size-5 shrink-0 appearance-none rounded-sm border bg-surface transition-colors',
              'border-line-interactive hover:border-ink-muted',
              'checked:border-accent checked:bg-accent',
              'disabled:pointer-events-none disabled:opacity-50',
            )}
            {...rest}
          />
          <Check
            aria-hidden="true"
            className="pointer-events-none absolute left-0 size-5 p-1 text-accent-ink opacity-0 peer-checked:opacity-100"
          />
        </span>

        <label htmlFor={id} className="cursor-pointer py-2 text-body text-ink">
          {label}
        </label>
      </div>

      {description !== undefined ? (
        <p id={descriptionId} className="pl-8 text-small text-ink-muted">
          {description}
        </p>
      ) : null}
    </div>
  );
}
