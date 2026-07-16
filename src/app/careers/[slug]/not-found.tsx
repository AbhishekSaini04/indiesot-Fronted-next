import { Container } from '@/components/ui/container';
import { EmptyState } from '@/components/ui/empty-state';
import { Section } from '@/components/ui/section';
import { ROUTES } from '@/constants/routes';

/**
 * What `dynamicParams = false` renders for a slug outside the closed set, and what
 * `notFound()` renders if the repository ever returns null.
 *
 * **This is currently the ONLY thing the `[slug]` segment renders**, because
 * `openRoles` is `[]` and the closed set is empty — every `/careers/*` request lands
 * here. That makes this copy load-bearing rather than a fallback, and it is why it
 * does not say "this role has been filled": we do not know that. A role may have
 * closed, or the link may be old, or there may never have been one.
 *
 * Segment-scoped rather than falling through to the root `not-found.tsx`: someone who
 * asked for a role wants the careers page, not the homepage. PART11: "Explain why.
 * Suggest the next action."
 *
 * `level={1}` — the page owns the H1 (A-3); EmptyState defaults to 2.
 */
export default function CareerNotFound() {
  return (
    <Section>
      <Container>
        <EmptyState
          level={1}
          title="Role not found"
          description="We are not advertising this role. It may have closed, or the link that brought you here may be out of date — the careers page has everything that is open right now."
          action={{ label: 'View careers', href: ROUTES.careers }}
          secondaryAction={{ label: 'Go to the homepage', href: ROUTES.home }}
        />
      </Container>
    </Section>
  );
}
