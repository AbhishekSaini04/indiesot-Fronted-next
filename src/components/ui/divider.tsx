import { cn } from '@/utils/cn';

export type DividerOrientation = 'horizontal' | 'vertical';

export interface DividerProps {
  readonly orientation?: DividerOrientation;
  /**
   * A divider with a label is a labelled group boundary, not decoration, so it
   * stops being `aria-hidden` and announces itself. Horizontal only.
   */
  readonly label?: string;
  readonly className?: string;
}

/**
 * PART4 (Divider): "Horizontal and vertical variants. Use semantic spacing."
 * Server Component.
 *
 * `<div role="separator">` rather than `<hr>`. `<hr>` cannot carry a vertical
 * orientation in any meaningful way, and it comes with UA margins that fight the
 * spacing scale — the "semantic spacing" PART4 asks for is the caller's `className`
 * from the closed scale, not the browser's defaults. `role="separator"` is the same
 * semantics `<hr>` maps to anyway, so nothing is lost.
 *
 * `--line` is correct here and is NOT the WCAG 1.4.11 mistake it looks like: that
 * rule governs the boundary of a control a user must locate. A divider is
 * decorative furniture, which is exactly what `--line` is labelled for in the token
 * layer. Form borders are the case that needs `--line-interactive`.
 *
 * The vertical variant is `self-stretch` rather than `h-full`: it is meant for flex
 * rows, where `h-full` resolves against a parent that has no height and collapses
 * to nothing.
 */
export function Divider({ orientation = 'horizontal', label, className }: DividerProps) {
  if (orientation === 'vertical') {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        className={cn('w-px self-stretch bg-line', className)}
      />
    );
  }

  if (label !== undefined) {
    return (
      <div role="separator" className={cn('flex items-center gap-3', className)}>
        <span className="h-px flex-1 bg-line" />
        <span className="text-caption uppercase tracking-wide text-ink-muted">{label}</span>
        <span className="h-px flex-1 bg-line" />
      </div>
    );
  }

  return (
    <div role="separator" aria-orientation="horizontal" className={cn('h-px bg-line', className)} />
  );
}
