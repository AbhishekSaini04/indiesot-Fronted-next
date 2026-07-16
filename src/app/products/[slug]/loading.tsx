import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';

/** §10.3 — see `products/loading.tsx`. Mirrors the product hero's split layout. */
export default function ProductLoading() {
  return (
    <Section>
      <Container>
        <div data-skeleton className="grid animate-pulse gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="h-6 w-24 rounded-sm bg-surface-hover" />
            <div className="mt-4 h-12 w-full rounded-md bg-surface-hover" />
            <div className="mt-5 h-16 w-full rounded-md bg-surface-hover" />
            <div className="mt-8 h-(--touch-target-min) w-32 rounded-md bg-surface-hover" />
          </div>
          <div className="h-32 rounded-2xl border border-line bg-surface" />
        </div>
      </Container>
    </Section>
  );
}
