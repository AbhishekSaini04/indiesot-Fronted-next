import { SITE } from '@/lib/site';

/**
 * The home page.
 *
 * Phase 3 builds this out in full — hero, product ecosystem visualization,
 * products, services, why, process, case studies, careers CTA, contact CTA — on top
 * of the Phase 1 primitives and the Phase 2 shell, none of which exist yet.
 *
 * What ships here in Phase 0 is the minimum a framework needs to produce a route,
 * rendered from real configuration rather than invented copy: the site name,
 * tagline and description all come from `lib/site.ts`. It states what the site is
 * and claims nothing further.
 *
 * It exports no `metadata`: the root layout's `title.default` is the correct title
 * for `/`, and passing a title here would render "IndieSoft · IndieSoft".
 */
export default function HomePage() {
  return (
    <main id="main" className="flex min-h-screen items-center">
      <div className="mx-auto w-full max-w-default px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <p className="text-caption uppercase text-ink-muted">{SITE.tagline}</p>
        <h1 className="mt-4 text-display-l text-ink">{SITE.name}</h1>
        <p className="mt-6 max-w-narrow text-body-lg text-ink-muted">{SITE.description}</p>
      </div>
    </main>
  );
}
