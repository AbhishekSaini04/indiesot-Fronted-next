import type { Metadata } from 'next';

import { Breadcrumb } from '@/components/layout/breadcrumb';
import { CtaBanner } from '@/components/marketing/cta-banner';
import { Hero } from '@/components/marketing/hero';
import { ProductGrid } from '@/components/products/product-grid';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { ROUTES } from '@/constants/routes';
import { contactCta } from '@/content/cta';
import { buildMetadata } from '@/lib/metadata';
import { productRepository } from '@/lib/repositories';
import type { BreadcrumbItem } from '@/types/navigation';

export const metadata: Metadata = buildMetadata({
  title: 'Products',
  description:
    'Dairy360, Print360 and Nexora — the software products IndieSoft designs, builds and maintains.',
  path: ROUTES.products,
});

const TRAIL: readonly BreadcrumbItem[] = [
  { label: 'Home', href: ROUTES.home },
  { label: 'Products' },
];

/**
 * `/products` — §11.3. Server Component, zero client JS.
 *
 * Reads through `productRepository` rather than importing `content/products`
 * directly. The content module is right there and importing it would work — the
 * repository is the seam PART13 exists to preserve, and every method is already
 * `async` precisely so this call site does not change the day it points at an API.
 * A page that reaches past the seam is the thing that makes the swap expensive.
 *
 * `variant="compact"` + no preview: PART5's `/products` card fields are Name,
 * Description, Status, Technologies, CTA — **no preview**. FIGMA gives the *home*
 * card one. Same component, different variant; §12.8 calls a
 * `HomeProductCard`/`ProductsListCard` split "the named risk".
 *
 * §11.3 also puts `TechnologyList variant="compact"` on these cards. It is not here:
 * `stack` is TODO(owner) on all three products, so there is nothing to list. The
 * cards show `highlights` instead, which are PART5 verbatim. `TechnologyList` is not
 * built at all — a component with no content to render is a speculative abstraction
 * (PART9), and it lands with the stack data.
 *
 * The hero carries no `visual` — §11.3 says so explicitly, and a listing page's job
 * is the grid.
 */
export default async function ProductsPage() {
  const products = await productRepository.getAll();

  return (
    <>
      <Section padding="none">
        <Container className="pt-8">
          <Breadcrumb items={TRAIL} />
        </Container>

        <Hero
          eyebrow="Products"
          title="Software we own end to end"
          description="Three products we designed, built and maintain. The engineering standards on this site are the ones they are held to."
          primaryCta={{ label: 'Start a project', href: ROUTES.contact }}
        />
      </Section>

      <Section background="subtle">
        <Container>
          {/* `headingLevel={2}` — the cards ARE this page's top-level content, under
              the hero's <h1>. The homepage's default 3 is correct there because its
              cards sit under a section <h2>; here it skipped h1 -> h3. Found in the
              Phase 10 audit by parsing the emitted outline, live since Phase 4.
              There is deliberately no section <h2> to fix it with instead: the hero
              already says "Software we own end to end", and a second heading
              restating it would be furniture. */}
          <ProductGrid products={products} variant="compact" headingLevel={2} />
        </Container>
      </Section>

      <Section>
        <Container>
          <CtaBanner content={contactCta} />
        </Container>
      </Section>
    </>
  );
}
