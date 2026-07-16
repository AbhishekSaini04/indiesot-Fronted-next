import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';

/**
 * §10.3 — this looks like dead code and is not. `/blog` awaits
 * `blogRepository.getAll()`, and the repositories are Promise-returning by contract.
 * See `careers/loading.tsx` for the full reasoning and for why every height here is
 * on the closed spacing scale.
 *
 * PART7: "Skeletons mirror final layout. No layout shift." This mirrors the featured
 * post above the grid of the remainder.
 */
export default function BlogLoading() {
  return (
    <Section>
      <Container>
        <div data-skeleton className="animate-pulse">
          <div className="h-8 w-full max-w-narrow rounded-md bg-surface-hover" />
          <div className="mt-8 h-32 w-full rounded-lg border border-line bg-surface" />
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((card) => (
              <div key={card} className="h-32 rounded-lg border border-line bg-surface" />
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
