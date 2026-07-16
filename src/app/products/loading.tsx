import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';

/**
 * §10.3 — this looks like dead code and is not.
 *
 * The repositories are Promise-returning by contract, so any segment awaiting one
 * gets this boundary if it exists. With `generateStaticParams` + static rendering it
 * rarely paints in v1. It exists because PART6 requires an "ISR-ready architecture":
 * the day `repositories/index.ts` swaps a mock for an API implementation, every one
 * of these segments needs a skeleton, and adding them then is a change across seven
 * directories. Adding it now is free.
 *
 * PART7: "Prefer skeletons over spinners. Skeletons mirror final layout. No layout
 * shift." The blocks below mirror the grid this route renders — a spinner would
 * mirror nothing and guarantee a shift.
 *
 * `data-skeleton` is what the reduced-motion block in globals.css §9 keys off to
 * kill the shimmer.
 */
export default function ProductsLoading() {
  return (
    <Section>
      <Container>
        <div data-skeleton className="animate-pulse">
          <div className="h-8 w-full max-w-narrow rounded-md bg-surface-hover" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((card) => (
              <div key={card} className="h-64 rounded-lg border border-line bg-surface" />
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
