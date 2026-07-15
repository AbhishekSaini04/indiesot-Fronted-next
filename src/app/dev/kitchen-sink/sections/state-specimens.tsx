import { FileQuestion } from 'lucide-react';

import { Specimen, SpecimenRow, SpecimenStack } from '@/app/dev/kitchen-sink/specimen';
import { EmptyState } from '@/components/ui/empty-state';
import { ROUTES } from '@/constants/routes';

/**
 * Landed in Phase 2, not Phase 1: `EmptyState` is a §12.1 `ui/` primitive that PART4
 * does not name, and Phase 1 scoped to PART4's list. `not-found.tsx` is a Phase 2
 * deliverable that §11.8 maps straight onto it.
 *
 * The `level` prop is the thing to check. A-3 bans `<h1>` inside anything in
 * `components/` — the page owns it. This defaults to `level={2}`, so the two real
 * consumers that sit under an existing hero (`/blog`'s empty category, `/careers`'
 * zero openings) cannot emit a second H1 by accident; `not-found.tsx` opts into
 * `level={1}` explicitly, because there the empty state IS the page. The specimens
 * below use the default — inspect the DOM and you should find `h2`s.
 *
 * Server Component. `ErrorState`'s specimens are a separate, client file — see
 * `error-state-specimens.tsx` for why that is not an inconsistency.
 */
export function EmptyStateSpecimens() {
  return (
    <SpecimenStack>
      <SpecimenRow title="title + description + action — PART11: explain why, suggest the next action">
        <Specimen label="the /blog empty category — a real v1 state, not a hypothetical">
          <EmptyState
            title="No posts in this category"
            description="We haven't published anything here yet. The engineering notes are in the main feed."
            action={{ label: 'View all posts', href: ROUTES.blog }}
          />
        </Specimen>
      </SpecimenRow>

      <SpecimenRow title="two actions">
        <Specimen label="the /careers zero-openings state — careers.ts is [] and that is honest">
          <EmptyState
            title="No open roles right now"
            description="We're not hiring at the moment, but we read every speculative application and internships open periodically."
            action={{ label: 'Get in touch', href: ROUTES.contact }}
            secondaryAction={{ label: 'About IndieSoft', href: ROUTES.about }}
          />
        </Specimen>
      </SpecimenRow>

      <SpecimenRow title="illustration — SVG only; PART3 bans stock photos and generic illustrations">
        <Specimen label="decorative, so aria-hidden is applied at the CALL SITE">
          <EmptyState
            title="Nothing to show"
            description="The illustration slot takes a node. It is the caller's job to mark it decorative — this component cannot know."
            illustration={<FileQuestion className="size-12 text-ink-subtle" aria-hidden="true" />}
          />
        </Specimen>
      </SpecimenRow>
    </SpecimenStack>
  );
}
