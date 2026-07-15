'use client';

import { Specimen, SpecimenRow, SpecimenStack } from '@/app/dev/kitchen-sink/specimen';
import { ErrorState } from '@/components/ui/error-state';
import { ROUTES } from '@/constants/routes';

/**
 * THIS FILE IS `"use client"` AND THAT IS THE SPECIMEN'S WHOLE POINT.
 *
 * `ErrorState` takes `onRetry`, a function. It is Server-SAFE, not Server: a Server
 * Component parent passing a function fails the build — `<button onClick>` cannot
 * be server-rendered, because there is no JavaScript to attach it to. The first
 * draft of this section was a Server Component and `npm run build` rejected it,
 * exactly as Phase 1's deviation #6 predicted it would.
 *
 * So the specimen mirrors the real call site rather than working around it.
 * `app/error.tsx` is a client boundary by framework mandate, and it is the one
 * thing in the codebase that passes `onRetry`. Demonstrating an interactive retry
 * from anywhere else would be demonstrating a usage that cannot exist.
 *
 * The client boundary here costs nothing that matters: `/dev/kitchen-sink` is a
 * noindex internal reference, not a shipped route, so it is outside the §13.5
 * client budget — which counts client components on the public site.
 *
 * The retries below are no-ops. The real one is `reset()` from the error boundary,
 * which re-renders the failed segment.
 */
export function ErrorStateSpecimens() {
  return (
    <SpecimenStack>
      <SpecimenRow title="PART11's register — never “Something went wrong”">
        <Specimen label="what app/error.tsx renders (with level={1}; here it defaults to 2)">
          <ErrorState
            title="This page didn't load"
            description="Something on our side failed while rendering this page. Trying again usually works — if it doesn't, the problem is ours and we'd like to hear about it."
            onRetry={() => undefined}
          />
        </Specimen>
      </SpecimenRow>

      <SpecimenRow title="retry + support link">
        <Specimen label="PART10: friendly message / retry button / support link">
          <ErrorState
            title="We couldn't submit your message"
            description="The request didn't reach us. Your text is still in the form — try again in a moment."
            onRetry={() => undefined}
            supportHref={ROUTES.contact}
          />
        </Specimen>
      </SpecimenRow>

      <SpecimenRow title="message only">
        <Specimen label="no actions — both slots are optional, so this one is Server-renderable">
          <ErrorState
            title="This section is unavailable"
            description="It'll be back shortly. Nothing you did caused this."
          />
        </Specimen>
      </SpecimenRow>
    </SpecimenStack>
  );
}
