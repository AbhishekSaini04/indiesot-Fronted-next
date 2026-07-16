import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';

/**
 * §10.3 — this looks like dead code and is not.
 *
 * `/careers` awaits `careerRepository.getAll()`, and the repositories are
 * Promise-returning by contract, so this boundary exists the moment that call does.
 * With static rendering it rarely paints in v1; PART6 requires an "ISR-ready
 * architecture", and the day `repositories/index.ts` swaps a mock for an API, every
 * awaiting segment needs a skeleton. Adding it now is free.
 *
 * PART7: "Prefer skeletons over spinners. Skeletons mirror final layout. No layout
 * shift." The blocks below mirror the heading + role grid this route renders.
 *
 * `data-skeleton` is what globals.css §9's reduced-motion block keys off to kill the
 * shimmer.
 *
 * EVERY HEIGHT HERE IS ON THE CLOSED SPACING SCALE, and that is not incidental:
 * `h-32` is 128px and `h-64` **emits no CSS at all** — there is no `--spacing-64`, so
 * the utility is dropped silently and the block collapses to zero height. Phase 4's
 * two `products` skeletons have exactly that bug, recorded in CONTINUE.md. Check any
 * new value against the scale in DESIGN.md before using it here.
 */
export default function CareersLoading() {
  return (
    <Section>
      <Container>
        <div data-skeleton className="animate-pulse">
          <div className="h-8 w-full max-w-narrow rounded-md bg-surface-hover" />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[0, 1].map((card) => (
              <div key={card} className="h-32 rounded-lg border border-line bg-surface" />
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
