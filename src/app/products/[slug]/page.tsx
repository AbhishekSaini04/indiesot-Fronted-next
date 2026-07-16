import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { Breadcrumb } from '@/components/layout/breadcrumb';
import { CtaBanner } from '@/components/marketing/cta-banner';
import { Hero } from '@/components/marketing/hero';
import { DashboardPreview } from '@/components/products/dashboard-preview';
import { Badge } from '@/components/ui/badge';
import { Container } from '@/components/ui/container';
import { Heading } from '@/components/ui/heading';
import { JsonLd } from '@/components/ui/json-ld';
import { Prose } from '@/components/ui/prose';
import { Section } from '@/components/ui/section';
import { ROUTES } from '@/constants/routes';
import { productCta } from '@/content/cta';
import { buildSoftwareApplicationSchema } from '@/lib/json-ld';
import { buildMetadata } from '@/lib/metadata';
import { productRepository } from '@/lib/repositories';
import type { BreadcrumbItem } from '@/types/navigation';

/**
 * `dynamicParams = false` — the slug set is closed. A request for
 * `/products/anything-else` renders `not-found.tsx` rather than attempting a build.
 * §10.2 specifies this; it also means a typo'd link 404s loudly instead of
 * rendering an empty product page.
 */
export const dynamicParams = false;

/**
 * Enumerated through the repository, never from a literal list. A product added to
 * the content module gets a page without anyone remembering to add it here — which
 * is the same property that keeps the sitemap honest (§10.4).
 */
export async function generateStaticParams() {
  const products = await productRepository.getAll();
  return products.map((product) => ({ slug: product.slug }));
}

interface PageProps {
  readonly params: Promise<{ readonly slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await productRepository.getBySlug(slug);

  if (!product)
    return buildMetadata({
      title: 'Product not found',
      description: '',
      path: ROUTES.products,
      index: false,
    });

  return buildMetadata({
    title: product.name,
    // `summary` is CONTENT_DATABASE verbatim. `description` is TODO(owner) and
    // absent on all three, so the one-liner is the honest meta description — it is
    // true and sourced, just shorter than PART6 would like.
    description: product.summary,
    path: `/products/${product.slug}`,
  });
}

/**
 * `/products/[slug]` — §11.4, PDG's eleven-section order (OQ-1 resolved, ADR-015).
 *
 * ═══ THIS PAGE RENDERS 3 OF PDG's 11 SECTIONS, AND THAT IS THE HONEST OUTPUT ═════
 *
 * Hero · Dashboard preview (inside the hero) · CTA. Plus Breadcrumb and JSON-LD.
 *
 * The other eight need content that exists in no file in this repository — PART9:
 * "This repository… is NOT the codebase for Dairy360, Print360 or Nexora. Each
 * product lives in its own repository." Under the owner ruling, unknown information
 * is marked TODO(owner) and the phase proceeds; `content/products.ts` carries the
 * full ledger, field by field.
 *
 * The rule that makes a thin page acceptable rather than broken: **a section renders
 * only when its content exists.** No heading over an empty div, no lorem, no "coming
 * soon". MASTER_PROMPT: "Omit it cleanly… Never leave broken placeholders." A
 * three-section page that is true beats an eleven-section page that is invented.
 *
 * `overview → Prose` is wired conditionally even though no product has one yet. That
 * is not dead code on a technicality: `Prose` exists, the mapping is exact, and the
 * section appears the moment the field is filled. The five sections whose components
 * do NOT exist — Feature Showcase, Technical Architecture, Technology Stack,
 * Roadmap, FAQ — are not wired, because building a component with no content to
 * render is the speculative abstraction PART9 forbids, and I could not exercise a
 * single one of them.
 *
 * ═══ ONE DELIBERATE DEPARTURE FROM §11.4 ═══════════════════════════════════════
 *
 * §11.4 lists BOTH `Hero visual={<DashboardPreview/>}` and a standalone
 * `Section Dashboard / UI Preview → DashboardPreview size="large"`. There is one
 * spec per product, so rendering both puts the identical preview on the page twice.
 * PDG's Hero mandates a "Code-built product preview" by name, so the hero keeps it
 * and the standalone section is omitted. If the owner wants a second, larger
 * presentation, that needs a second spec — not a second render of the first.
 */
export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await productRepository.getBySlug(slug);

  // `dynamicParams = false` makes this unreachable for a static build, and it stays
  // because the repository is a seam: the day it points at an API, a slug that
  // vanished upstream must 404 rather than throw.
  if (!product) notFound();

  const trail: readonly BreadcrumbItem[] = [
    { label: 'Home', href: ROUTES.home },
    { label: 'Products', href: ROUTES.products },
    { label: product.name },
  ];

  return (
    <>
      <JsonLd schema={buildSoftwareApplicationSchema(product)} />

      <Section padding="none">
        <Container className="pt-8">
          <Breadcrumb items={trail} />
        </Container>

        {/* PDG Hero: product name · status badge · one-sentence value proposition ·
            primary CTA · secondary CTA · code-built product preview. All six. */}
        <Hero
          title={product.name}
          description={product.summary}
          badge={
            <Badge variant="status" status={product.status}>
              {product.status}
            </Badge>
          }
          primaryCta={{ label: 'Start a project', href: ROUTES.contact }}
          secondaryCta={{ label: 'View all products', href: ROUTES.products }}
          visual={<DashboardPreview spec={product.dashboard} size="large" />}
        />
      </Section>

      {/* PDG page section 2. Renders only when the owner supplies it. */}
      {product.overview ? (
        <Section background="subtle">
          <Container>
            <Heading level={2} eyebrow="Overview">
              What {product.name} does
            </Heading>
            <Prose className="mt-8">
              <p>{product.overview}</p>
            </Prose>
          </Container>
        </Section>
      ) : null}

      {/* PDG page section 11. */}
      <Section>
        <Container>
          <CtaBanner content={productCta} />
        </Container>
      </Section>
    </>
  );
}
