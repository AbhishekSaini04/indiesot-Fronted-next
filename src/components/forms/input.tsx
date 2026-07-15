import type { InputHTMLAttributes, Ref } from 'react';

import {
  FIELD_BASE_STYLES,
  FIELD_DISABLED_STYLES,
  FIELD_HEIGHT_STYLES,
  FIELD_STATE_STYLES,
  type FieldState,
} from '@/components/forms/field-styles';
import { cn } from '@/utils/cn';

/**
 * PART4 (Input): "Supports: text, email, tel, url." The union is closed to exactly
 * those four — `type="checkbox"` has its own component, and `type="number"` is
 * absent because no v1 form has a numeric field.
 */
export type InputType = 'text' | 'email' | 'tel' | 'url';

export interface InputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'className' | 'size'
> {
  readonly type?: InputType;
  readonly state?: FieldState;
  readonly ref?: Ref<HTMLInputElement>;
  readonly className?: string;
}

/**
 * Server-safe: no "use client". A client `ContactForm` may pass `onChange` and
 * `value` freely — the control does not become a Client Component by being used
 * from inside one.
 *
 * `aria-invalid` is derived from `state` rather than left to the caller. The visual
 * error state and the announced error state are the same fact, and letting them be
 * set independently makes "red border, but nothing announced" representable.
 *
 * There is no `label` prop, and that is deliberate. PART7: "Never rely on
 * placeholder text as labels." The label belongs to `FormField`, which owns the
 * `id`/`htmlFor` pairing and the error slot.
 */
export function Input({ type = 'text', state = 'default', ref, className, ...rest }: InputProps) {
  return (
    <input
      ref={ref}
      type={type}
      aria-invalid={state === 'error' || undefined}
      className={cn(
        FIELD_BASE_STYLES,
        FIELD_HEIGHT_STYLES,
        FIELD_STATE_STYLES[state],
        FIELD_DISABLED_STYLES,
        className,
      )}
      {...rest}
    />
  );
}
