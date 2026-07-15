'use client';

import { useEffect } from 'react';

import { Container } from '@/components/ui/container';
import { ErrorState } from '@/components/ui/error-state';
import { Section } from '@/components/ui/section';

/**
 * `"use client"` is a REACT FRAMEWORK REQUIREMENT, not a design decision: Next
 * mandates that error boundaries be client components. It is therefore NOT counted
 * against the client budget (§13.5), and this is the one client component PART2's
 * list omits.
 *
 * Kept to a thin shell on purpose. Everything visible is `ErrorState`, a
 * Server-safe component — so the markup, the type steps and the tokens do not leak
 * into the client bundle just because the boundary has to live there. A boundary
 * that renders its own layout is how "one required client component" becomes a
 * client subtree.
 *
 * COPY — PART11's register, and §10.1 is explicit about it: "We couldn't submit your
 * message right now. Please try again in a moment."-style, NEVER "Something went
 * wrong." Say what failed and what to do about it.
 *
 * `reset()` is the retry. It re-renders the segment, which is a real retry — this is
 * why `ErrorState` takes `onRetry` rather than §12.1's `retryHref`: a retry that
 * navigates elsewhere is a link wearing a retry's label.
 *
 * There is no `global-error.tsx` yet. It catches errors in the ROOT LAYOUT itself,
 * must render its own `<html>`/`<body>`, and cannot use the theme provider — a
 * different component with different constraints. It is a §10.1 root-segment file
 * and is recorded in PROGRESS.md as outstanding rather than half-built here.
 */
export default function Error({
  error,
  reset,
}: {
  readonly error: Error & { digest?: string };
  readonly reset: () => void;
}) {
  useEffect(() => {
    // The digest is the only handle on a production error — the message is stripped
    // by React before it reaches the client. Without logging it, a support report
    // has nothing to correlate against. This is a console log rather than a service
    // because no error-reporting dependency is sanctioned in v1.
    console.error('Route error:', error.digest ?? error.message);
  }, [error]);

  return (
    <Section>
      <Container>
        <ErrorState
          level={1}
          title="This page didn't load"
          description="Something on our side failed while rendering this page. Trying again usually works — if it doesn't, the problem is ours and we'd like to hear about it."
          onRetry={reset}
        />
      </Container>
    </Section>
  );
}
