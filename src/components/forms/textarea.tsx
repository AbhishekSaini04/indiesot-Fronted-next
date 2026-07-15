import type { Ref, TextareaHTMLAttributes } from 'react';

import {
  FIELD_BASE_STYLES,
  FIELD_DISABLED_STYLES,
  FIELD_STATE_STYLES,
  type FieldState,
} from '@/components/forms/field-styles';
import { cn } from '@/utils/cn';

export interface TextareaProps extends Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  'className'
> {
  readonly state?: FieldState;
  readonly ref?: Ref<HTMLTextAreaElement>;
  readonly className?: string;
}

/**
 * Server-safe. Deliberately DUMB.
 *
 * PART4 offers "Auto-resize optional. Character counter optional." Both are
 * declined, and the reason is architectural rather than aesthetic: each needs
 * state, and adding state here turns every textarea on the site into a Client
 * Component — the control, not just the form that holds it. That is the difference
 * between one client leaf and a client subtree.
 *
 * If a counter is wanted, the client `ContactForm` already holds the value; it owns
 * the count and passes it to `FormField`'s `hint`. The state stays where it already
 * exists instead of being pushed down into a primitive.
 *
 * `py-2` rather than a fixed height: a textarea's height is `rows`, which is the
 * caller's to set. `min-h` is unnecessary — the default `rows={4}` already clears
 * 44px several times over.
 */
export function Textarea({ state = 'default', rows = 4, ref, className, ...rest }: TextareaProps) {
  return (
    <textarea
      ref={ref}
      rows={rows}
      aria-invalid={state === 'error' || undefined}
      className={cn(
        FIELD_BASE_STYLES,
        'resize-y py-2',
        FIELD_STATE_STYLES[state],
        FIELD_DISABLED_STYLES,
        className,
      )}
      {...rest}
    />
  );
}
