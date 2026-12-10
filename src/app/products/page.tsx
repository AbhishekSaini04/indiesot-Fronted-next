import type { Metadata } from 'next';
import Link from 'next/link';

import { ContactBand } from '@/components/register/contact-band';
import { RegisterRow } from '@/components/register/register-row';
import { ProjectGrid, WorkList } from '@/components/register/work-list';
import { ROUTES } from '@/constants/routes';
import { ownProducts, projects } from '@/content/products';
import { buildMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildMetadata({
  title: 'Our work: products, websites and apps',
  description:
    'Dairy360, Split360, Print360 and GSM360, plus festival websites, hackathon apps and web platforms built by IndieSoft, with live links and screenshots.',
  path: ROUTES.products,
});

export default function ProductsPage() {
  return (
    <>
      <RegisterRow
        index={
          <>
            <p className="text-h4 text-ink">Our work</p>
            <p className="mt-1 text-small text-ink-muted">
              {ownProducts.length + projects.length} projects
            </p>
          </>
        }
      >
        <h1 className="max-w-3xl text-display-l text-ink">
          Business software and digital projects, built by IndieSoft.
        </h1>
        <p className="mt-5 max-w-2xl text-body-lg text-ink-muted">
          Explore our business software products first, then see selected websites and apps we have
          built. If you need software shaped around your own process, browse our{' '}
          <Link
            href={ROUTES.services}
            className="text-ink underline decoration-margin-rule underline-offset-4 hover:text-accent"
          >
            development services
          </Link>
          .
        </p>
        <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-small">
          <Link
            href="#products"
            className="font-medium text-ink underline decoration-margin-rule underline-offset-4 hover:text-accent"
          >
            Business software ({ownProducts.length})
          </Link>
          <Link
            href="#projects"
            className="font-medium text-ink underline decoration-margin-rule underline-offset-4 hover:text-accent"
          >
            Websites and apps ({projects.length})
          </Link>
        </nav>
      </RegisterRow>
      <RegisterRow id="products" label="Software products" meta={`${ownProducts.length} products`}>
        <WorkList products={ownProducts} headingLevel={2} />
      </RegisterRow>
      <RegisterRow id="projects" label="Selected projects" meta={`${projects.length} projects`}>
        <ProjectGrid projects={projects} />
      </RegisterRow>
      <ContactBand />
    </>
  );
}
