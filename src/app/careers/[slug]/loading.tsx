import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';

/**
 * §10.3. The `[slug]` counterpart to `careers/loading.tsx` — see that file for why a
 * boundary that rarely paints in v1 ships anyway.
 *
 * Mirrors the role hero: eyebrow, title, overview, CTA. No second column — unlike a
 * product page, a role hero carries no visual.
 *
 * Heights are on the closed spacing scale — an off-scale one emits nothing at all and
 * collapses the block to zero height. See the sibling for why that trap is not spelled
 * out by name here.
 */
export default function CareerLoading() {
  return (
    <Section>
      <Container>
        <div data-skeleton className="animate-pulse">
          <div className="h-6 w-24 rounded-sm bg-surface-hover" />
          <div className="mt-4 h-12 w-full max-w-narrow rounded-md bg-surface-hover" />
          <div className="mt-5 h-16 w-full max-w-narrow rounded-md bg-surface-hover" />
          <div className="mt-8 h-(--touch-target-min) w-32 rounded-md bg-surface-hover" />
        </div>
      </Container>
    </Section>
  );
}
