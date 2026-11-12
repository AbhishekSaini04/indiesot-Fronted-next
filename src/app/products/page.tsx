import type { Metadata } from 'next';

import { ContactBand } from '@/components/register/contact-band';
import { RegisterRow } from '@/components/register/register-row';
import { ProjectGrid, WorkList } from '@/components/register/work-list';
import { ROUTES } from '@/constants/routes';
import { ownProducts, projects } from '@/content/products';
import { buildMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildMetadata({
  title: 'Our work: products, websites and apps',
  description:
    'Dairy360, GSM360 and Print360, plus festival websites, hackathon apps and web platforms built by IndieSoft, with live links and screenshots.',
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
        <h1 className="max-w-3xl text-display-l text-ink">Everything we have built.</h1>
        <p className="mt-5 max-w-2xl text-body-lg text-ink-muted">
          Websites, apps and business software we have designed and built, from festival portals
          with thousands of visitors to dairy ERP. Most of them are live: open them and try.
        </p>
      </RegisterRow>
      <RegisterRow id="projects" label="Websites and apps" meta={`${projects.length} projects`}>
        <ProjectGrid projects={projects} />
      </RegisterRow>
      <RegisterRow
        id="products"
        label="Business software we built"
        meta={`${ownProducts.length} systems`}
      >
        <WorkList products={ownProducts} headingLevel={2} />
      </RegisterRow>
      <ContactBand />
    </>
  );
}
