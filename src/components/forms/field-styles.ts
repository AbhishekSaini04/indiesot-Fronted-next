/**
 * The shared visual contract for Input, Select and Textarea.
 *
 * PART4 gives all three the same states (error / success / disabled) and the same
 * job. Three copies of this chain is precisely the duplication PART8 forbids ("No
 * duplicated utility chains"), and it is the kind that rots quietly: the day the
 * error border changes, two of the three get updated.
 *
 * A `.ts` file, not `.tsx` — it exports strings, not components. It is the controls'
 * private implementation detail and is not re-exported to consumers.
 */

/** PART4: "States: error, success, disabled". */
export type FieldState = 'default' | 'error' | 'success';

export const FIELD_BASE_STYLES =
  'w-full rounded-md border bg-surface px-3 text-body text-ink transition-colors placeholder:text-ink-subtle';

/**
 * `--line-interactive` (slate-500), NOT `--line` (slate-200).
 *
 * This is the single most easily-missed rule in the form layer. `--line` is
 * DECORATIVE — globals.css §1 labels it so — and measures 1.48:1 against the
 * surface. WCAG 1.4.11 (Non-text Contrast) requires 3:1 for the boundary of a
 * control a user must locate, and an input's border IS its boundary. The token
 * layer corrected this exact failure; consuming `border-line` here would reintroduce
 * it.
 */
export const FIELD_STATE_STYLES: Record<FieldState, string> = {
  default: 'border-line-interactive hover:border-ink-muted',
  error: 'border-danger',
  success: 'border-success',
};

/**
 * `opacity-50` dims a disabled control below AA, and that is correct: WCAG 1.4.3
 * exempts inactive components from contrast requirements, and the exemption exists
 * because "unavailable" must be perceivable at a glance. The state is not carried by
 * the dimming alone — the native `disabled` attribute conveys it to assistive tech
 * and removes the control from the tab order.
 */
export const FIELD_DISABLED_STYLES = 'disabled:pointer-events-none disabled:opacity-50';

/** Height names `--touch-target-min` for the same reason Button's `md` does. */
export const FIELD_HEIGHT_STYLES = 'h-(--touch-target-min)';
