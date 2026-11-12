import Link from 'next/link';
import type { CSSProperties, MouseEventHandler, ReactNode, Ref } from 'react';

import type { ButtonVariant, Icon } from '@/types/common';
import { cn } from '@/utils/cn';

export type ButtonSize = 'sm' | 'md' | 'lg';

const BASE_STYLES =
  'inline-flex select-none items-center justify-center gap-2 rounded-md font-medium transition-colors';

/**
 * The focus ring is deliberately absent from every entry below. globals.css §5
 * applies `outline: 2px solid var(--focus-ring)` + `outline-offset: 2px` to
 * `:focus-visible` globally, and the offset is what lifts the ring off the control
 * onto `--bg`, where it measures 4.94:1 (light) / 7.93:1 (dark).
 *
 * NEVER add an inset `ring-*` or `box-shadow` focus treatment here: a #2563EB ring
 * on a #2563EB primary button is 1.00:1 — invisible.
 *
 * `active:translate-y-px` is the only motion. PART7: "Animate only opacity /
 * transform"; PART3 Motion Language forbids bounce and spin, not tactile feedback.
 */
const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary: 'bg-gold text-gold-ink font-semibold hover:bg-gold-hover active:translate-y-px',
  secondary:
    'border border-line-interactive bg-transparent text-ink hover:bg-surface-hover active:translate-y-px',
  ghost: 'bg-transparent text-ink hover:bg-surface-hover active:translate-y-px',
  link: 'bg-transparent text-accent underline underline-offset-4 hover:text-accent-hover',
};

/**
 * Component-level sizing — left out of scope by the token work, decided here.
 *
 * `md` is the default and resolves to `--touch-target-min` (44px), so the site's
 * standard button meets PART3's "Minimum touch target 44x44px" natively rather than
 * by compensation. `lg` is h-12 (48px) and clears it. `sm` is h-8 (32px) and does
 * NOT clear it on its own — it carries `hit-area`, which expands the pointer target
 * to 44x44 via an ::after overlay without disturbing layout.
 *
 * The heights name tokens rather than spacing steps because 44px is not on the
 * closed scale — and it should not be. It is an accessibility constant, not a
 * rhythm step.
 */
const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: 'hit-area h-8 px-3 text-small',
  md: 'h-(--touch-target-min) px-5 text-body',
  lg: 'h-12 px-6 text-body-lg',
};

const ICON_SIZE_STYLES: Record<ButtonSize, string> = {
  sm: 'size-4',
  md: 'size-4',
  lg: 'size-5',
};

/**
 * PART3 Motion Language: "No spin." The loading indicator is therefore a staggered
 * opacity pulse, not a rotating spinner — which also satisfies PART7's "Animate
 * only opacity / transform".
 *
 * The stagger reads from `--duration-fast`, so the reduced-motion block in
 * globals.css §9 (which rewrites every duration token to 1ms and forces
 * `animation-delay: 0ms`) flattens this to a static row of dots. The state is still
 * conveyed — `aria-busy` and the disabled attribute carry it, not the animation.
 */
function LoadingDots() {
  return (
    <span className="inline-flex items-center gap-1">
      {[0, 1, 2].map((index) => (
        <span
          key={index}
          className="size-1 animate-pulse rounded-full bg-current"
          style={{ animationDelay: `calc(var(--duration-fast) * ${index})` } as CSSProperties}
        />
      ))}
    </span>
  );
}

export interface ButtonProps {
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  /** PART4: "aria-busy during loading". Implies `disabled`. */
  readonly loading?: boolean;
  readonly disabled?: boolean;
  readonly iconLeft?: Icon;
  readonly iconRight?: Icon;
  /** Present → renders an anchor. Absent → renders a `<button>`. */
  readonly href?: string;
  readonly type?: 'button' | 'submit';
  /**
   * Optional, and it does not make Button a Client Component. A Server Component
   * parent passing a function here fails the build, which is the correct outcome;
   * a client parent (ContactForm, MobileDrawer) may pass one freely. The prop
   * exists so client callers are not forced to hand-roll the utility chain — PART8:
   * "No duplicated utility chains."
   */
  readonly onClick?: MouseEventHandler<HTMLButtonElement>;
  readonly ref?: Ref<HTMLButtonElement>;
  readonly id?: string;
  readonly className?: string;
  readonly 'aria-label'?: string;
  readonly 'aria-describedby'?: string;
  readonly children: ReactNode;
}

/**
 * PART4: primary | secondary | ghost | link × sm | md | lg, with default, hover,
 * active, focus-visible, disabled and loading states.
 *
 * Server-safe: no "use client", no state, no effects. A caller that needs `onClick`
 * is itself the Client Component — Button does not become one by being used from
 * inside one.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  iconLeft: IconLeft,
  iconRight: IconRight,
  href,
  type = 'button',
  onClick,
  ref,
  id,
  className,
  children,
  ...aria
}: ButtonProps) {
  const inactive = disabled || loading;

  // `link` opts out of the size box entirely: it is inline text (PART3: "Link —
  // Inline"), so a 44px height would tear a hole in the paragraph it sits in.
  const classes = cn(
    BASE_STYLES,
    VARIANT_STYLES[variant],
    variant === 'link' ? 'text-body' : SIZE_STYLES[size],
    inactive && 'pointer-events-none opacity-50',
    className,
  );

  const iconClasses = ICON_SIZE_STYLES[size];
  const body = (
    <>
      {loading ? <LoadingDots /> : null}
      {!loading && IconLeft ? <IconLeft className={iconClasses} aria-hidden="true" /> : null}
      {children}
      {IconRight ? <IconRight className={iconClasses} aria-hidden="true" /> : null}
    </>
  );

  if (href !== undefined) {
    // A disabled link is not a link. Drop the href so it leaves the tab order and
    // exposes the state, rather than shipping a focusable control that silently
    // does nothing.
    if (inactive) {
      return (
        <span id={id} role="link" aria-disabled="true" className={classes} {...aria}>
          {body}
        </span>
      );
    }

    const isInternal = href.startsWith('/') || href.startsWith('#');
    if (isInternal) {
      return (
        <Link id={id} href={href} className={classes} {...aria}>
          {body}
        </Link>
      );
    }

    return (
      <a id={id} href={href} className={classes} {...aria}>
        {body}
      </a>
    );
  }

  return (
    <button
      id={id}
      ref={ref}
      type={type}
      onClick={onClick}
      disabled={inactive}
      aria-busy={loading || undefined}
      className={classes}
      {...aria}
    >
      {body}
    </button>
  );
}
