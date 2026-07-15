import { ChevronDown } from 'lucide-react';
import type { Ref, SelectHTMLAttributes } from 'react';

import {
  FIELD_BASE_STYLES,
  FIELD_DISABLED_STYLES,
  FIELD_HEIGHT_STYLES,
  FIELD_STATE_STYLES,
  type FieldState,
} from '@/components/forms/field-styles';
import { cn } from '@/utils/cn';

export interface SelectOption {
  readonly value: string;
  readonly label: string;
  readonly disabled?: boolean;
}

export interface SelectProps extends Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  'className' | 'children'
> {
  readonly options: readonly SelectOption[];
  /** Renders a disabled, empty-valued first option. Pair with `required`. */
  readonly placeholder?: string;
  readonly state?: FieldState;
  readonly ref?: Ref<HTMLSelectElement>;
  /** Applied to the positioning wrapper — the control itself is always `w-full`. */
  readonly className?: string;
}

/**
 * PART4 (Select): "Keyboard accessible. Native first unless custom behavior
 * required." No custom behaviour is required, so this is a native `<select>` and
 * ships ZERO JavaScript.
 *
 * That is not laziness — it is the better component. The native control gets
 * platform keyboard handling, type-ahead, the OS picker on mobile, and correct
 * screen-reader semantics for free. A custom listbox would be ~200 lines of client
 * code reimplementing all of it, worse, on the one route (`/contact`) whose budget
 * is already spent on the form itself.
 *
 * Server-safe.
 *
 * `appearance-none` + an absolutely-positioned chevron is the one concession: the
 * native arrow cannot be styled and renders as a platform-grey wedge that ignores
 * the theme entirely — it stays light-on-light in dark mode. The chevron is
 * `pointer-events-none`, so every click still lands on the real control and the
 * native picker opens as it should.
 */
export function Select({
  options,
  placeholder,
  state = 'default',
  ref,
  className,
  value,
  defaultValue,
  ...rest
}: SelectProps) {
  // `value` and `defaultValue` are mutually exclusive — passing both makes React
  // warn and the control ambiguous. A controlled caller wins; otherwise a
  // placeholder forces the empty option to be the initial selection, since the
  // browser would otherwise auto-select option 0 and render a placeholder on a form
  // that already reads as answered.
  const valueProps =
    value !== undefined
      ? { value }
      : { defaultValue: defaultValue ?? (placeholder !== undefined ? '' : undefined) };

  return (
    <div className={cn('relative', className)}>
      <select
        ref={ref}
        aria-invalid={state === 'error' || undefined}
        className={cn(
          FIELD_BASE_STYLES,
          FIELD_HEIGHT_STYLES,
          FIELD_STATE_STYLES[state],
          FIELD_DISABLED_STYLES,
          'appearance-none pr-10',
        )}
        {...valueProps}
        {...rest}
      >
        {placeholder !== undefined ? (
          <option value="" disabled>
            {placeholder}
          </option>
        ) : null}
        {options.map((option) => (
          <option key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted"
      />
    </div>
  );
}
