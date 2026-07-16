import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';

/**
 * §10.3. Mirrors the article opening: title, byline, standfirst, body. `narrow`,
 * because the measure is the whole point of a reading column and a skeleton at the
 * wrong width shifts the text when it resolves.
 *
 * Heights are on the closed spacing scale; see `careers/loading.tsx`.
 */
export default function BlogPostLoading() {
  return (
    <Section>
      <Container size="narrow">
        <div data-skeleton className="animate-pulse">
          <div className="h-12 w-full rounded-md bg-surface-hover" />
          <div className="mt-6 h-5 w-full max-w-narrow rounded-sm bg-surface-hover" />
          <div className="mt-6 h-16 w-full rounded-md bg-surface-hover" />
          <div className="mt-12 flex flex-col gap-3">
            {[0, 1, 2, 3, 4, 5].map((line) => (
              <div key={line} className="h-4 w-full rounded-sm bg-surface-hover" />
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
