'use client';

import { useEffect, useState } from 'react';

/**
 * Document scroll position as a 0–1 ratio, rAF-coalesced.
 *
 * PART4's Utility Components list `Scroll Progress` as required, and a scroll
 * read is a browser API — PART7's decision tree sends it to the client. One
 * consumer: `ui/scroll-progress.tsx`.
 *
 * Three deliberate implementation choices:
 *
 * 1. **Passive listener.** `{ passive: true }` tells the browser the handler will
 *    never call `preventDefault`, so it need not block the scroll on our JS. A
 *    non-passive scroll listener is a classic INP regression.
 * 2. **rAF coalescing.** Scroll fires far more often than the compositor paints.
 *    The `ticking` latch collapses every burst into at most one read per frame.
 * 3. **Reads, never writes, in the handler.** The hook returns a number; CSS owns
 *    the visual. See the component for why that matters.
 *
 * Returns 0 during SSR and on the first client render, which is also the correct
 * value at the top of a document — so this is not a hydration hazard: the server
 * and the first client render agree.
 */
export function useScrollProgress(): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    let ticking = false;

    const read = () => {
      ticking = false;
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      const scrollable = scrollHeight - clientHeight;
      // A document shorter than the viewport is 0/0. Report 0, not NaN.
      setProgress(scrollable > 0 ? Math.min(1, Math.max(0, scrollTop / scrollable)) : 0);
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      frame = requestAnimationFrame(read);
    };

    // Seed the value: the page may load already scrolled (a restored position, or
    // a #hash target). Without this the bar reads 0 until the first scroll event.
    read();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return progress;
}
