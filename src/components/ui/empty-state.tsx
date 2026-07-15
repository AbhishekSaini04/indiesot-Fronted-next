import type { ReactNode } from 'react';

import { Button } from '@/components/ui/button';
import { Heading, type HeadingLevel } from '@/components/ui/heading';
import type { CallToAction } from '@/types/common';
import { cn } from '@/utils/cn';

export interface EmptyStateProps {
  readonly title: string;
  /**
   * PART11: "Explain why. Suggest the next action." Not decoration — an empty state
   * that says only "Nothing here" is the failure this prop exists to prevent.
   */
  readonly description: string;
  /**
   * REQUIRED BY A-3, and the reason this prop exists at all: "the page owns the H1,
   * never a reusable component". This component has two kinds of consumer —
   * `not-found.tsx`, where the empty state IS the page and wants `level={1}`, and
   * `/blog`'s empty category, where the page's hero already owns the H1 and a second
   * one here would be a 1.3.1 violation. Defaulting to 2 makes the safe case the
   * silent one and the H1 an explicit request.
   */
  readonly level?: HeadingLevel;
  readonly action?: CallToAction;
  readonly secondaryAction?: CallToAction;
  /** SVG only. PART3 bans stock photos and generic illustrations outright. */
  readonly illustration?: ReactNode;
  readonly className?: string;
}

/**
 * PART10 ("Empty States"): illustration, title, description, primary action,
 * optional secondary. Server Component.
 *
 * Built in Phase 2 rather than Phase 1: it is a §12.1 `ui/` primitive that PART4
 * does not name, and Phase 1 scoped to PART4's list. `app/not-found.tsx` is a Phase
 * 2 deliverable and §11.8 maps it straight onto this component, so it lands here.
 * Its other two consumers — `/blog`'s empty category and `/careers`' zero openings —
 * are real v1 states, not hypotheticals, which is why this is a component and not
 * markup inside `not-found.tsx`.
 *
 * Composes `Heading` rather than restating the type steps: `title` is the heading
 * and `description` is its `subtitle`, which is exactly what those slots are.
 *
 * The illustration is `aria-hidden` at the call site, not here: this component
 * cannot know whether a caller's node is decorative.
 */
export function EmptyState({
  title,
  description,
  level = 2,
  action,
  secondaryAction,
  illustration,
  className,
}: EmptyStateProps) {
  return (
    <div className={cn('mx-auto flex max-w-narrow flex-col items-center text-center', className)}>
      {illustration ? <div className="mb-6">{illustration}</div> : null}

      <Heading level={level} align="center" subtitle={description}>
        {title}
      </Heading>

      {action || secondaryAction ? (
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {action ? (
            <Button href={action.href} variant={action.variant ?? 'primary'}>
              {action.label}
            </Button>
          ) : null}
          {secondaryAction ? (
            <Button href={secondaryAction.href} variant={secondaryAction.variant ?? 'secondary'}>
              {secondaryAction.label}
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
