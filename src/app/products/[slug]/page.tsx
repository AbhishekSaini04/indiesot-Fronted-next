import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';

import { Breadcrumb } from '@/components/layout/breadcrumb';
import { ContactBand } from '@/components/register/contact-band';
import { ProjectLinks } from '@/components/register/project-links';
import { ProjectVisual } from '@/components/register/project-visual';
import { RegisterRow } from '@/components/register/register-row';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { JsonLd } from '@/components/ui/json-ld';
import { ROUTES } from '@/constants/routes';
import { buildSoftwareApplicationSchema } from '@/lib/json-ld';
import { buildMetadata } from '@/lib/metadata';
import { productRepository } from '@/lib/repositories';
import type { BreadcrumbItem } from '@/types/navigation';

export const dynamicParams = false;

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
      title: 'Not found',
      description: '',
      path: ROUTES.products,
      index: false,
    });
  return buildMetadata({
    title:
      product.seoTitle ??
      `${product.name}: ${product.group === 'product' ? 'software by IndieSoft' : 'project by IndieSoft'}`,
    description: product.summary,
    path: `/products/${product.slug}`,
  });
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await productRepository.getBySlug(slug);
  if (!product) notFound();

  const trail: readonly BreadcrumbItem[] = [
    { label: 'Home', href: ROUTES.home },
    { label: 'Work', href: ROUTES.products },
    { label: product.name },
  ];

  return (
    <>
      {product.group === 'product' ? (
        <JsonLd schema={buildSoftwareApplicationSchema(product)} />
      ) : null}

      <RegisterRow index={<Breadcrumb items={trail} />}>
        <Badge variant="status" status={product.status}>
          {product.status}
        </Badge>
        <h1 className="mt-4 max-w-4xl text-display-l text-ink">{product.name}</h1>
        <p className="mt-5 max-w-2xl text-body-lg text-ink-muted">{product.summary}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
          {product.group === 'product' ? (
            <Button href={`${ROUTES.contact}?product=${encodeURIComponent(product.slug)}`}>
              Ask about {product.name}
            </Button>
          ) : null}
          <ProjectLinks product={product} />
        </div>
        <div className="mt-12 max-w-5xl">
          <ProjectVisual product={product} priority />
        </div>
      </RegisterRow>

      {product.problem ? (
        <RegisterRow id="brief" label="The brief">
          <p className="max-w-3xl text-h3 font-medium text-ink">{product.problem}</p>
        </RegisterRow>
      ) : null}

      {product.built?.length ? (
        <RegisterRow id="built" label="What we built">
          <ul className="flex max-w-3xl flex-col gap-4">
            {product.built.map((line) => (
              <li key={line} className="flex gap-4 text-body-lg text-ink">
                <span aria-hidden="true" className="mt-4 h-px w-4 shrink-0 bg-margin-rule" />
                {line}
              </li>
            ))}
          </ul>
        </RegisterRow>
      ) : null}

      {product.gallery?.length ? (
        <RegisterRow id="screens" label="Screens">
          <ul className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
            {product.gallery.map((shot) => (
              <li key={shot.src} className="w-44 shrink-0 snap-start sm:w-52">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={720}
                  height={1280}
                  loading="lazy"
                  sizes="(min-width: 640px) 208px, 176px"
                  className="h-auto w-full rounded-xl border border-line"
                />
              </li>
            ))}
          </ul>
        </RegisterRow>
      ) : null}

      <RegisterRow id="facts" label="Project details">
        <dl className="grid max-w-4xl gap-x-12 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <dt className="text-small text-ink-muted">Built with</dt>
            <dd className="mt-1 text-body text-ink">{product.tech.join(', ')}</dd>
          </div>
          <div>
            <dt className="text-small text-ink-muted">Features</dt>
            <dd className="mt-1 text-body text-ink">{product.highlights.join(', ')}</dd>
          </div>
          {product.role ? (
            <div>
              <dt className="text-small text-ink-muted">Our part</dt>
              <dd className="mt-1 text-body text-ink">{product.role}</dd>
            </div>
          ) : null}
          {product.period ? (
            <div>
              <dt className="text-small text-ink-muted">When</dt>
              <dd className="mt-1 text-body text-ink">{product.period}</dd>
            </div>
          ) : null}
        </dl>
      </RegisterRow>

      <ContactBand />
    </>
  );
}
