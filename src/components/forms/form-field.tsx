import { cloneElement, isValidElement, type ReactNode } from 'react';

import { cn } from '@/utils/cn';

export interface FormFieldProps {
  /**
   * REQUIRED, and it must match the control's own `id`. This is the join that makes
   * `htmlFor` work; there is no way to derive it, so it is the caller's to supply.
   */
  readonly id: string;
  readonly label: string;
  /** Standing help, rendered above the control. */
  readonly description?: string;
  /** Format guidance, rendered below. E.g. a character count, or "Optional". */
  readonly hint?: string;
  /** Present → the field is in an error state. Announced, not just coloured. */
  readonly error?: string;
  readonly required?: boolean;
  readonly className?: string;
  readonly children: ReactNode;
}

/** What FormField injects into its control child. */
interface ControlAriaProps {
  readonly 'aria-describedby'?: string;
}

/**
 * PART4 (Form Field): "Composed of: Label, Description, Control, Error, Hint."
 * Server Component. All five slots, in that order.
 *
 * THIS COMPONENT IS WHY `Input` HAS NO `label` PROP. PART7: "Never rely on
 * placeholder text as labels." The label/description/error wiring is one concern
 * and it lives here, once, rather than being re-derived by every control.
 *
 * The accessibility contract, which is the whole point:
 *
 * - **`<label htmlFor>`** — a real label element, so clicking it focuses the
 *   control and screen readers announce the two together.
 * - **`aria-describedby` is CLONED ONTO THE CONTROL**, not set on a wrapper. This
 *   is the one piece of magic in the component and it is load-bearing: ARIA
 *   describedby only announces when it sits on the focusable element itself. On a
 *   wrapping `<div>` it is inert — it looks correct in the markup, passes review,
 *   and silently announces nothing. Cloning is action at a distance, which this
 *   codebase generally avoids; here the alternative is a contract the caller can
 *   forget, and a component whose entire job is "the wiring cannot be forgotten"
 *   must not have a forgettable step.
 * - It never names a missing id: `undefined` when no description/hint/error exists,
 *   because an `aria-describedby` pointing at nothing drops the announcement.
 * - **`role="alert"` on the error** — PART7: "Announce errors." Announced the moment
 *   it appears, without moving focus. That is why the error slot is a live region
 *   and the hint slot is not.
 * - **The required marker is `aria-hidden`**, paired with visually-hidden text: a
 *   screen reader gets "required", not "asterisk". The control's own `required`
 *   attribute conveys the actual state; the marker is the sighted echo.
 *
 * The caller still passes `id` and `state="error"` to the control explicitly — this
 * component owns the LABELLING, not the control's own appearance or validity.
 */
export function FormField({
  id,
  label,
  description,
  hint,
  error,
  required = false,
  className,
  children,
}: FormFieldProps) {
  const descriptionId = description !== undefined ? `${id}-description` : undefined;
  const hintId = hint !== undefined ? `${id}-hint` : undefined;
  const errorId = error !== undefined ? `${id}-error` : undefined;

  const describedBy = [descriptionId, hintId, errorId].filter(Boolean).join(' ') || undefined;

  // A single element child gets the wiring. Anything else (a fragment, an array, a
  // string) is passed through untouched rather than guessed at — there is no
  // correct place to put the attribute, and inventing one would be the inert-div
  // bug in a different costume.
  const control =
    describedBy !== undefined && isValidElement<ControlAriaProps>(children)
      ? cloneElement(children, { 'aria-describedby': describedBy })
      : children;

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="text-small font-medium text-ink">
        {label}
        {required ? (
          <>
            <span aria-hidden="true" className="ml-1 text-danger">
              *
            </span>
            <span className="visually-hidden">(required)</span>
          </>
        ) : null}
      </label>

      {description !== undefined ? (
        <p id={descriptionId} className="text-small text-ink-muted">
          {description}
        </p>
      ) : null}

      {control}

      {hint !== undefined ? (
        <p id={hintId} className="text-caption text-ink-muted">
          {hint}
        </p>
      ) : null}

      {error !== undefined ? (
        <p id={errorId} role="alert" className="text-caption text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
