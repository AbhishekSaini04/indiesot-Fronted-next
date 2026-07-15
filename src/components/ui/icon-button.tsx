import type { MouseEventHandler, Ref } from 'react';

import type { ButtonSize } from '@/components/ui/button';
import type { ButtonVariant, Icon } from '@/types/common';
import { cn } from '@/utils/cn';

const BASE_STYLES =
  'inline-flex select-none items-center justify-center rounded-full transition-colors';

/** Mirrors `button.tsx` exactly, minus the label box. Same tokens, same reasoning. */
const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-accent-ink hover:bg-accent-hover active:translate-y-px',
  secondary:
    'border border-line-interactive bg-transparent text-ink hover:bg-surface-hover active:translate-y-px',
  ghost:
    'bg-transparent text-ink-muted hover:bg-surface-hover hover:text-ink active:translate-y-px',
  link: 'bg-transparent text-accent hover:text-accent-hover',
};

/**
 * Square, so the same reasoning as Button's heights applies to both axes: `md`
 * lands on `--touch-target-min` natively, `lg` clears it, `sm` needs `hit-area`.
 */
const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: 'hit-area size-8',
  md: 'size-(--touch-target-min)',
  lg: 'size-12',
};

const ICON_SIZE_STYLES: Record<ButtonSize, string> = {
  sm: 'size-4',
  md: 'size-5',
  lg: 'size-5',
};

export interface IconButtonProps {
  readonly icon: Icon;
  /**
   * REQUIRED, and required for a reason. PART7: "Every icon-only control:
   * aria-label." An icon carries no accessible name, so making this optional would
   * make an unlabelled control representable — and anything representable ships.
   */
  readonly label: string;
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly disabled?: boolean;
  readonly type?: 'button' | 'submit';
  readonly onClick?: MouseEventHandler<HTMLButtonElement>;
  readonly ref?: Ref<HTMLButtonElement>;
  readonly id?: string;
  readonly className?: string;
  /**
   * DISCLOSURE STATE — added in Phase 2, and it is a bug fix rather than a feature.
   *
   * These must be DECLARED here to reach the DOM, and the reason they were missed is
   * worth writing down: **TypeScript does not type-check hyphenated JSX attributes.**
   * `<IconButton aria-expanded={open} />` against a props interface that never
   * mentioned `aria-expanded` compiled cleanly, linted cleanly, built cleanly — and
   * silently dropped the attribute. The drawer trigger shipped with no disclosure
   * state at all, and only an audit of the rendered HTML found it.
   *
   * `aria-label` is not among them: `label` is a required prop precisely so an
   * icon-only control cannot be nameless, and a second way to set the name would
   * defeat that.
   */
  readonly 'aria-expanded'?: boolean;
  readonly 'aria-haspopup'?: 'dialog' | 'menu' | 'listbox' | 'true';
  readonly 'aria-controls'?: string;
}

/**
 * PART10 "Icon Button". Server-safe — same contract as `Button`.
 *
 * `label` becomes `aria-label`; the icon itself is `aria-hidden`, so assistive tech
 * reads the label once rather than announcing a decorative glyph beside it.
 */
export function IconButton({
  icon: IconComponent,
  label,
  variant = 'ghost',
  size = 'md',
  disabled = false,
  type = 'button',
  onClick,
  ref,
  id,
  className,
  ...aria
}: IconButtonProps) {
  return (
    <button
      id={id}
      ref={ref}
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      {...aria}
      className={cn(
        BASE_STYLES,
        VARIANT_STYLES[variant],
        SIZE_STYLES[size],
        disabled && 'pointer-events-none opacity-50',
        className,
      )}
    >
      <IconComponent className={ICON_SIZE_STYLES[size]} aria-hidden="true" />
    </button>
  );
}
