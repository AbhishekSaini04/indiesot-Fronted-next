import type { Metadata } from 'next';
import Link from 'next/link';

import { ContactBand } from '@/components/register/contact-band';
import { PricingTable } from '@/components/register/pricing-table';
import { ProcessList } from '@/components/register/process-list';
import { RegisterRow } from '@/components/register/register-row';
import { ROUTES } from '@/constants/routes';
import { paymentTerms, processSteps, serviceRates } from '@/content/freelance';
import { landingPagesOf, landingPath } from '@/content/landing';
import { buildMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildMetadata({
  title: 'Services and pricing',
  description:
    'UI/UX design, web development, enterprise applications, mobile apps, AI videos and support, with starting prices and a written quote before any work begins.',
  path: ROUTES.services,
});

export default function ServicesPage() {
  const services = landingPagesOf('service');
  return (
    <>
      <RegisterRow index={<p className="text-h4 text-ink">Services</p>}>
        <h1 className="max-w-3xl text-display-l text-ink">What we build, and what it costs.</h1>
        <p className="mt-5 max-w-2xl text-body-lg text-ink-muted">
          Design, websites, apps, business software and AI videos, priced up front. Every project
          starts with a free call and a written quote.
        </p>
      </RegisterRow>

      <RegisterRow id="pricing" label="Starting prices">
        <PricingTable rates={serviceRates} paymentTerms={paymentTerms} />
      </RegisterRow>

      <RegisterRow id="areas" label="Our services" meta={`${services.length} services`}>
        <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {services.map((page) => (
            <section key={page.slug} aria-labelledby={`${page.slug}-title`}>
              <h2 id={`${page.slug}-title`} className="text-h3 text-ink">
                <Link
                  href={landingPath(page)}
                  className="decoration-margin-rule decoration-2 underline-offset-8 hover:underline"
                >
                  {page.name}
                </Link>
              </h2>
              <p className="mt-2 text-body text-ink-muted">{page.metaDescription}</p>
            </section>
          ))}
        </div>
      </RegisterRow>

      <RegisterRow id="process" label="How a project runs" meta={`${processSteps.length} steps`}>
        <ProcessList steps={processSteps} />
      </RegisterRow>

      <ContactBand />
    </>
  );
}
