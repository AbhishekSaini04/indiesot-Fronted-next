import type { ElementType, ReactNode } from 'react';

import { cn } from '@/utils/cn';

/** PART4 (Card): "Options: outlined | elevated | subtle". */
export type CardVariant = 'outlined' | 'elevated' | 'subtle';

/**
 * THIS MAP IS THE ELEVATION MAPPING (ADR-008). It exists in exactly one place, and
 * this is that place.
 *
 * The token layer defines four elevation roles and PART3 allows three shadow
 * presets; globals.css §3 already encodes that mapping (`--shadow-sm:
 * var(--shadow-raised)`). What this map adds is which card variant occupies which
 * role — a decision the token work explicitly left to Phase 1.
 *
 * - `outlined` → the `surface` role. No shadow, in either theme. The border is the
 *   whole boundary.
 * - `elevated` → the `raised` role, and it is the one variant that behaves
 *   differently per theme BY DESIGN. In light, `--surface-elevated` is white — the
 *   same as `--surface` — and the lift comes entirely from `shadow-sm`. In dark,
 *   `--shadow-raised` is `0 0 #0000` (you cannot cast a shadow on #020617) and the
 *   lift comes from the slate ramp instead: slate-900 → slate-800. Same class, two
 *   mechanisms, because the token resolves differently. That is the payoff of
 *   semantic tokens, not an inconsistency.
 * - `subtle` → recedes. `--line-muted` rather than `--line`.
 *
 * `data-elevated` is not decoration: globals.css §6 keys off it to re-point
 * `--accent` to `--accent-hover` inside dark elevated surfaces, because `--accent`
 * is only 3.98:1 on slate-800 and FAILS AA. Every accent descendant of an elevated
 * card inherits the passing value structurally, rather than by a reviewer
 * remembering the rule.
 */
const VARIANT_STYLES: Record<CardVariant, string> = {
  outlined: 'border-line bg-surface',
  elevated: 'border-line bg-surface-elevated shadow-sm',
  subtle: 'border-line-muted bg-bg-subtle',
};

/**
 * Interactive hover, and the trap it avoids.
 *
 * NEVER write `hover:shadow-md` here. `shadow-md` is the `overlay` role, which
 * keeps a real shadow in dark precisely because overlays float above content — so a
 * card hover would pop a drop shadow onto a surface whose `raised` elevation is
 * deliberately `none`, in the one theme where it reads as a bug. Hover is a colour
 * change: `--surface` → `--surface-hover`, `--line` → `--line-interactive`.
 *
 * On `elevated` in dark this is border-only, since `--surface-hover` and
 * `--surface-elevated` are intentionally the same slate-800. The border shift is
 * the signal, and it is sufficient.
 */
const INTERACTIVE_STYLES = 'transition-colors hover:border-line-interactive hover:bg-surface-hover';

export interface CardProps {
  readonly variant?: CardVariant;
  /** PART10: "Hover only when interactive." Styling only — Card binds no handlers. */
  readonly interactive?: boolean;
  readonly as?: ElementType;
  readonly className?: string;
  readonly children: ReactNode;
}

/**
 * The reusable base beneath ProductCard, JobCard, PostCard, CaseStudyPreview,
 * FeatureGrid items and EcosystemNode. Server Component.
 *
 * Padding is fixed at p-6 rather than exposed as a prop. `cn()` carries no Tailwind
 * conflict resolution (ADR-003), so a caller passing `className="p-8"` would get
 * source-order roulette instead of an override — and the design-system answer to
 * "this card needs different padding" is a variant decided here, not a merge
 * library papering over an API violation.
 */
export function Card({
  variant = 'outlined',
  interactive = false,
  as: Component = 'div',
  className,
  children,
}: CardProps) {
  return (
    <Component
      data-elevated={variant === 'elevated' ? '' : undefined}
      className={cn(
        'rounded-lg border p-6',
        VARIANT_STYLES[variant],
        interactive && INTERACTIVE_STYLES,
        className,
      )}
    >
      {children}
    </Component>
  );
}
