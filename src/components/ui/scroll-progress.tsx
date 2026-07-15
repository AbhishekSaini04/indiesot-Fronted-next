'use client';

import type { CSSProperties } from 'react';

import { useScrollProgress } from '@/hooks/use-scroll-progress';
import { cn } from '@/utils/cn';

export interface ScrollProgressProps {
  readonly className?: string;
}

/**
 * PART4 (Utility Components): "Scroll Progress". Client slot 8 of 9 (§13.5).
 * Rendered on `/blog/[slug]` ONLY — it is not layout chrome.
 *
 * `transform: scaleX()`, NOT `width`. PART7: "Animate Only — opacity, transform"
 * and "Avoid animating: width." A width animation relayouts the bar on every frame
 * of every scroll; a transform runs on the compositor and never touches layout.
 * This is the single reason the component is shaped this way.
 *
 * No `transition` on the transform either — the value already updates once per
 * frame from rAF, so a transition would smear the bar behind the actual scroll
 * position rather than track it.
 *
 * Accessibility: `aria-hidden`. This is a decorative echo of a position the user
 * already occupies and can already perceive; announcing a live-updating percentage
 * to a screen reader would be noise, not information. It is deliberately NOT a
 * `role="progressbar"` — nothing here is a task with a completion state.
 *
 * [ENGINEERING DECISION] Revisit when CSS `animation-timeline: scroll()` reaches
 * baseline across Safari — a progress bar is precisely what it was designed for,
 * and it would delete this component and its hook outright.
 */
export function ScrollProgress({ className }: ScrollProgressProps) {
  const progress = useScrollProgress();

  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none fixed inset-x-0 top-0 z-50 h-1 bg-transparent', className)}
    >
      <div
        className="h-full origin-left bg-accent"
        style={{ transform: `scaleX(${progress})` } as CSSProperties}
      />
    </div>
  );
}
