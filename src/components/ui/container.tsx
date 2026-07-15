import type { ElementType, ReactNode } from 'react';

import { cn } from '@/utils/cn';

/** PART4 (Container): "size: default | narrow | wide". */
export type ContainerSize = 'narrow' | 'default' | 'wide';

/**
 * Widths come from the `--container-*` theme keys, not from Tailwind's stock
 * `max-w-6xl`. The token layer already encodes the mapping (`--container-default:
 * 72rem` = 1152px = max-w-6xl), and naming the token rather than the stock utility
 * is what keeps the width editable in one place.
 *
 * FIGMA_BLUEPRINT's 1200px is an arithmetic error and is deliberately not honoured.
 */
const SIZE_STYLES: Record<ContainerSize, string> = {
  narrow: 'max-w-narrow',
  default: 'max-w-default',
  wide: 'max-w-wide',
};

export interface ContainerProps {
  readonly size?: ContainerSize;
  /** PART4: "as: semantic element". */
  readonly as?: ElementType;
  readonly className?: string;
  readonly children: ReactNode;
}

/**
 * Standard page width + the responsive gutter. TAILWIND_THEME_BLUEPRINT fixes the
 * padding ramp at px-4 / sm:px-6 / lg:px-8; all three steps are in the closed
 * spacing scale.
 *
 * Server Component. Holds no state and reads nothing from the browser.
 */
export function Container({
  size = 'default',
  as: Component = 'div',
  className,
  children,
}: ContainerProps) {
  return (
    <Component className={cn('mx-auto w-full px-4 sm:px-6 lg:px-8', SIZE_STYLES[size], className)}>
      {children}
    </Component>
  );
}
