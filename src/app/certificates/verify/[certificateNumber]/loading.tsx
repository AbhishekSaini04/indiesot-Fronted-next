import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';

/**
 * §10.3 — this looks like dead code and is not.
 *
 * The repository is Promise-returning by contract, so this segment gets the boundary.
 * With `generateStaticParams` + `dynamicParams = false` it never paints in v1 — the
 * page is a static file. It exists because the day `certificate.mock.ts` becomes
 * `certificate.api.ts`, verification is a network round trip and this is what the
 * reader sees during it. Adding it then means finding this directory again; adding it
 * now is free. The same argument `products/loading.tsx` makes, and it is stronger
 * here: certificates are the one route on this site with a live-lookup future.
 *
 * PART7: "Prefer skeletons over spinners. Skeletons mirror final layout. No layout
 * shift." The blocks below mirror `page.tsx` — banner, title, certificate, metadata
 * grid — so the page does not jump when the record lands. A spinner would mirror
 * nothing and guarantee a shift.
 *
 * ═══ THE ASPECT RATIO IS THE POINT ═══════════════════════════════════════════
 *
 * The certificate placeholder is `aspect-[1492/1054]` — the master's true ratio, from
 * `CERTIFICATE_TEMPLATE`. A generic tall box here would reserve the wrong space and
 * the artwork would shove everything below it on arrival, which is the exact CLS this
 * file exists to prevent.
 *
 * `data-skeleton` is what globals.css §9's reduced-motion block keys off to stop the
 * pulse — the animation is the one thing about a skeleton that can be a problem.
 */
export default function CertificateVerificationLoading() {
  return (
    <Section padding="compact">
      <Container>
        <div data-skeleton className="animate-pulse">
          <div className="grid gap-10 lg:grid-cols-[1fr_20rem] lg:items-start">
            <div className="flex flex-col gap-12">
              <div>
                <div className="h-4 w-32 rounded-md bg-surface-hover" />
                <div className="mt-4 h-10 w-full max-w-narrow rounded-md bg-surface-hover" />
                <div className="mt-4 h-4 w-full max-w-narrow rounded-md bg-surface-hover" />
              </div>

              {/* The certificate's true 1492×1054 ratio — see the note above. */}
              <div className="aspect-[1492/1054] w-full rounded-xl border border-line bg-surface" />

              <div>
                <div className="h-6 w-32 rounded-md bg-surface-hover" />
                <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
                  {[0, 1, 2, 3, 4, 5].map((row) => (
                    <div key={row}>
                      <div className="h-3 w-24 rounded-md bg-surface-hover" />
                      <div className="mt-2 h-4 w-32 rounded-md bg-surface-hover" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="h-32 rounded-xl border border-line bg-surface" />
          </div>
        </div>
      </Container>
    </Section>
  );
}
