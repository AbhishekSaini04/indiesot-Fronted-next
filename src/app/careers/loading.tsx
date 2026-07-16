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
 * EVERY HEIGHT HERE IS ON THE CLOSED SPACING SCALE, and that is not incidental: a
 * height OFF the scale **emits no CSS at all** — there is no token behind it, so the
 * utility is dropped silently and the block collapses to zero. Phase 4's two
 * `products` skeletons shipped with exactly that bug for three phases; Phase 7 fixed
 * them. Check any new value against the scale in DESIGN.md before using it here.
 *
 * The offending utility is not named in this comment on purpose. The sweep in
 * CONTINUE.md greps source text and cannot tell code from prose, so a comment that
 * spells it out keeps the sweep permanently dirty — and a check that can never go
 * green is a check nobody reads. Same lesson as Phase 5's, where a comment arguing
 * against an arbitrary utility compiled that utility into production CSS.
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
