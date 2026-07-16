import { Container } from '@/components/ui/container';
import { EmptyState } from '@/components/ui/empty-state';
import { Section } from '@/components/ui/section';
import { ROUTES } from '@/constants/routes';

/**
 * What `dynamicParams = false` renders for a slug outside the closed set, and what
 * `notFound()` renders if the repository ever returns null.
 *
 * Segment-scoped rather than falling through to the root `not-found.tsx`: a visitor
 * who asked for a product that does not exist wants the product list, not the
 * homepage. PART11: "Explain why. Suggest the next action."
 *
 * `level={1}` — the page owns the H1 (A-3); EmptyState defaults to 2.
 */
export default function ProductNotFound() {
  return (
    <Section>
      <Container>
        <EmptyState
          level={1}
          title="Product not found"
          description="We build three products — Dairy360, Print360 and Nexora. The one you asked for is not among them, or the link that brought you here is out of date."
          action={{ label: 'View all products', href: ROUTES.products }}
          secondaryAction={{ label: 'Go to the homepage', href: ROUTES.home }}
        />
      </Container>
    </Section>
  );
}
