import type { Metadata } from 'next';

import { Container } from '@/components/ui/container';
import { EmptyState } from '@/components/ui/empty-state';
import { Section } from '@/components/ui/section';
import { ROUTES } from '@/constants/routes';
import { buildMetadata } from '@/lib/metadata';

/**
 * `index: false`. A 404 must never be indexed. Next already sends the 404 status,
 * which is what crawlers actually obey, but the directive costs one line and covers
 * the case where this renders at a 200 (a soft 404 through a bad link).
 */
export const metadata: Metadata = buildMetadata({
  title: 'Page not found',
  description: 'The page you were looking for does not exist or has moved.',
  path: '/404',
  index: false,
});

/**
 * IMPLEMENTATION_ORDER Phase 2: "Not Found page". §11.8 maps it onto `EmptyState`.
 * Server Component.
 *
 * PART11 governs the copy: "Explain why. Suggest the next action." So this offers
 * navigation back rather than being a dead end — which is not decoration in this
 * build. The navbar links to `/products`, `/services`, `/careers`, `/blog` and
 * `/about` today, and those routes do not land until Phases 4–8. Until then this
 * page IS the destination for half the primary nav, and the way back matters.
 *
 * `level={1}` — the page owns the H1 (A-3). `EmptyState` defaults to 2 precisely so
 * that its other consumers, which sit under a hero that already has one, cannot
 * produce a second by accident.
 *
 * The route renders inside the root layout, so it keeps the header, footer and skip
 * link. A 404 stripped of navigation is the dead end PART11 forbids.
 */
export default function NotFound() {
  return (
    <Section>
      <Container>
        <EmptyState
          level={1}
          title="Page not found"
          description="The page you were looking for does not exist, or it has moved. The link that brought you here may be out of date."
          action={{ label: 'Go to the homepage', href: ROUTES.home }}
        />
      </Container>
    </Section>
  );
}
