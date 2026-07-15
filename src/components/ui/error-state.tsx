import { Button } from '@/components/ui/button';
import { Heading, type HeadingLevel } from '@/components/ui/heading';
import { cn } from '@/utils/cn';

export interface ErrorStateProps {
  readonly title: string;
  /**
   * PART11's register: "We couldn't submit your message right now. Please try again
   * in a moment." — never "Something went wrong." Say what failed and what to do.
   */
  readonly description: string;
  readonly level?: HeadingLevel;
  /**
   * PART10: "Retry button." §12.1 types this as `retryHref`, which is wrong for the
   * only consumer that exists: Next's error boundary hands down a `reset()`
   * function, and a "retry" that navigates somewhere else is not a retry — it is a
   * link wearing a retry's label. Deviation recorded in PROGRESS.md.
   *
   * Accepting a function does not make this a Client Component, on exactly the
   * precedent `Button` already set: it is Server-SAFE, not Server. `app/error.tsx`
   * is a client boundary by framework mandate and is the one thing passing this.
   */
  readonly onRetry?: () => void;
  readonly retryLabel?: string;
  /** PART10: "Support link." */
  readonly supportHref?: string;
  readonly supportLabel?: string;
  readonly className?: string;
}

/**
 * PART10 ("Error States"): friendly message, retry button, support link.
 * Server-safe — no "use client".
 *
 * Built in Phase 2 alongside `app/error.tsx`, which §11.8 maps onto it. Keeping the
 * markup here rather than in the boundary is what keeps `app/error.tsx` a ~15-line
 * client shell instead of a client subtree.
 *
 * `level` defaults to 2 for the same A-3 reason as `EmptyState`: a reusable
 * component must not assume it owns the page's H1. `app/error.tsx` passes 1.
 */
export function ErrorState({
  title,
  description,
  level = 2,
  onRetry,
  retryLabel = 'Try again',
  supportHref,
  supportLabel = 'Contact support',
  className,
}: ErrorStateProps) {
  return (
    <div className={cn('mx-auto flex max-w-narrow flex-col items-center text-center', className)}>
      <Heading level={level} align="center" subtitle={description}>
        {title}
      </Heading>

      {onRetry || supportHref ? (
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {onRetry ? (
            <Button type="button" onClick={onRetry}>
              {retryLabel}
            </Button>
          ) : null}
          {supportHref ? (
            <Button href={supportHref} variant="secondary">
              {supportLabel}
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
