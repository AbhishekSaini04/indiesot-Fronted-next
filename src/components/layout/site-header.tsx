import type { ReactNode } from 'react';

export interface SiteHeaderProps {
  readonly children: ReactNode;
}

/**
 * PART3: "Desktop: Sticky transparent → solid on scroll."
 *
 * SERVER COMPONENT. ZERO JAVASCRIPT. This is the component that replaces §13.2's
 * client `StickyHeader`, and it is ADR-019.
 *
 * Stickiness was always CSS (`position: sticky`). The only thing that needed a
 * scroll listener was the transparent→solid transition, and CSS scroll-driven
 * animation does that now: `.site-header::before` (globals.css §10) fades a solid
 * background in over the first 80px, bound to `animation-timeline: scroll()`. No
 * listener, no rAF, no state, no hydration — and it runs on the compositor rather
 * than in a scroll handler on every route on the site.
 *
 * The fade is OPACITY on a pseudo-element, never `background-color` on the header.
 * PART7: "Animate Only — opacity, transform."
 *
 * FALLBACK, which is why this is safe to ship without browser verification: a
 * browser that does not support `animation-timeline` ignores it, the animation runs
 * on the document timeline for its default zero duration, and lands on its `to`
 * state immediately — a header that is SOLID ALWAYS. That is precisely what
 * accessibility risk A-15 prescribes for mobile, so the degraded state is a
 * sanctioned design rather than a bug. There is no code path that ships a
 * transparent header over scrolling content, which is the failure A-15 names
 * ("contrast is literally undefined").
 *
 * `isolation: isolate` is load-bearing and easy to delete by accident. The
 * `::before` sits at `z-index: -1` so the nav content paints above it; without a
 * stacking context here, that `-1` escapes and the background slides behind the
 * page instead of behind the nav.
 *
 * A `children` slot rather than importing `Navbar` directly: nothing forces it now
 * that this is a Server Component, but it keeps the header a layout concern and the
 * navbar a content one, and it is the shape §13.2 would need if this ever regains a
 * client parent.
 */
export function SiteHeader({ children }: SiteHeaderProps) {
  return <header className="site-header sticky top-0 z-30 isolate">{children}</header>;
}
