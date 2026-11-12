import { Archive, CircleCheck, Clock, FlaskConical, Globe, Hammer } from 'lucide-react';
import type { ReactNode } from 'react';

import type { Icon } from '@/types/common';
import type { ProductStatus } from '@/types/product';
import { cn } from '@/utils/cn';

/**
 * PART4 (Badge): "Use only for: Product status, Blog category, Technology tags."
 * The union is closed to exactly those three. A fourth use is a spec violation, not
 * a design choice.
 */
export type BadgeVariant = 'status' | 'category' | 'tech';

const BASE_STYLES =
  'inline-flex items-center gap-1 rounded-sm border px-2 py-1 text-caption whitespace-nowrap';

const VARIANT_STYLES: Record<BadgeVariant, string> = {
  status: '',
  category: 'border-line bg-surface-hover text-ink',
  tech: 'border-line bg-transparent text-ink-muted',
};

/**
 * `satisfies Record<ProductStatus, …>` is load-bearing. PART9: "Do not invent
 * additional statuses" — adding a member to PRODUCT_STATUSES without handling it
 * here fails the build rather than rendering an unstyled badge.
 *
 * Colour choices and their contrast basis:
 * - Available / In Development use the status tokens, which were corrected in the
 *   token layer specifically to pass on their own subtle backgrounds.
 * - Research / Coming Soon are deliberately NEUTRAL. `--accent` on
 *   `--surface-hover` is 3.98:1 in dark and FAILS AA (globals.css §6 names this
 *   exact pair), and there is no `--accent-subtle` token to reach for. Inventing
 *   one to decorate two statuses would be the "second design system" the blueprint
 *   forbids.
 *
 * That the two neutral statuses share a palette is fine and intentional: PART7 says
 * "Never rely on color alone", so the distinguishing signal was never the colour.
 * The label is text and the icon differs — two non-colour channels carry the
 * meaning, which is what the rule actually asks for.
 */
const STATUS_STYLES = {
  Available: 'border-success bg-success-subtle text-success',
  Live: 'border-success bg-success-subtle text-success',
  'In Development': 'border-warning bg-warning-subtle text-warning',
  Research: 'border-line-interactive bg-surface-hover text-ink-muted',
  'Coming Soon': 'border-line bg-surface-hover text-ink-muted',
  Archived: 'border-line bg-surface-hover text-ink-muted',
} satisfies Record<ProductStatus, string>;

const STATUS_ICONS = {
  Available: CircleCheck,
  Live: Globe,
  'In Development': Hammer,
  Research: FlaskConical,
  'Coming Soon': Clock,
  Archived: Archive,
} satisfies Record<ProductStatus, Icon>;

export interface BadgeProps {
  readonly variant: BadgeVariant;
  /** Required when `variant="status"`; ignored otherwise. */
  readonly status?: ProductStatus;
  /**
   * Overrides the status icon, or adds one to a category/tech badge. PART7: "Never
   * rely on color alone" — the icon is the second channel.
   */
  readonly icon?: Icon;
  readonly className?: string;
  readonly children: ReactNode;
}

/**
 * Server Component.
 *
 * Note there is no `size` prop and no colour prop. PART4 caps this component's job
 * at three uses; a caller that wants a differently-coloured badge wants a different
 * component, and should say so in review rather than here.
 */
export function Badge({ variant, status, icon, className, children }: BadgeProps) {
  const statusIcon = status ? STATUS_ICONS[status] : undefined;
  const IconComponent = icon ?? (variant === 'status' ? statusIcon : undefined);

  return (
    <span
      className={cn(
        BASE_STYLES,
        variant === 'status' && status ? STATUS_STYLES[status] : VARIANT_STYLES[variant],
        className,
      )}
    >
      {IconComponent ? <IconComponent className="size-3" aria-hidden="true" /> : null}
      {children}
    </span>
  );
}
