import Link from 'next/link';

import { inline } from '@/components/blog/post-body';
import { Breadcrumb } from '@/components/layout/breadcrumb';
import { FaqAccordion } from '@/components/marketing/faq-accordion';
import { ContactBand } from '@/components/register/contact-band';
import { RegisterRow } from '@/components/register/register-row';
import { WorkList } from '@/components/register/work-list';
import { Button } from '@/components/ui/button';
import { JsonLd } from '@/components/ui/json-ld';
import { ROUTES } from '@/constants/routes';
import { serviceRates } from '@/content/freelance';
import { landingPath, landingPages } from '@/content/landing';
import { products } from '@/content/products';
import { whatsappHref } from '@/lib/contact-links';
import { buildFaqPageSchema, buildServiceSchema } from '@/lib/json-ld';
import { absoluteUrl } from '@/lib/url';
import type { LandingKind, LandingPage } from '@/types/landing';
import type { BreadcrumbItem } from '@/types/navigation';
import type { Route } from '@/constants/routes';

const KIND_LABEL: Record<LandingKind, string> = {
  service: 'Service',
  industry: 'Industry',
  location: 'Location',
};

const KIND_INDEX: Record<LandingKind, { label: string; href: Route }> = {
  service: { label: 'All services', href: ROUTES.services },
  industry: { label: 'All industries', href: ROUTES.industries },
  location: { label: 'Contact', href: ROUTES.contact },
};

function relatedPages(page: LandingPage): readonly LandingPage[] {
  const sameProduct = landingPages.filter(
    (candidate) => candidate.slug !== page.slug && candidate.productSlug === page.productSlug,
  );
  const sameService = landingPages.filter(
    (candidate) =>
      candidate.slug !== page.slug &&
      candidate.rateId === page.rateId &&
      !sameProduct.includes(candidate),
  );
  const sameKind = landingPages.filter(
    (candidate) =>
      candidate.slug !== page.slug &&
      candidate.kind === page.kind &&
      !sameProduct.includes(candidate) &&
      !sameService.includes(candidate),
  );

  return [...sameProduct, ...sameService, ...sameKind].slice(0, 6);
}

/** Renders any service / industry / location page from its content record. */
export function LandingPageView({ page }: { readonly page: LandingPage }) {
  const path = landingPath(page);
  const rate = serviceRates.find((item) => item.id === page.rateId);
  const product = products.find((item) => item.slug === page.productSlug);
  const whatsapp = whatsappHref(`Hi IndieSoft, I found you through your ${page.name} page.`);
  const faqSchema = buildFaqPageSchema(page.faqs, `${absoluteUrl(path)}#questions`);
  const related = relatedPages(page);
  const trail: readonly BreadcrumbItem[] = [
    { label: 'Home', href: ROUTES.home },
    { label: KIND_INDEX[page.kind].label, href: KIND_INDEX[page.kind].href },
    { label: page.name },
  ];

  return (
    <>
      {page.kind !== 'location' ? (
        <JsonLd
          schema={buildServiceSchema({
            name: page.name,
            serviceType: page.name,
            description: page.metaDescription,
            path,
            price: rate?.from ?? null,
          })}
        />
      ) : null}
      {faqSchema ? <JsonLd schema={faqSchema} /> : null}

      <RegisterRow
        index={
          <>
            <p className="text-h4 text-ink">{KIND_LABEL[page.kind]}</p>
            <Breadcrumb items={trail} className="mt-2" />
          </>
        }
      >
        <h1 className="max-w-4xl text-display-l text-ink">{page.h1}</h1>
        <div className="mt-6 flex max-w-2xl flex-col gap-4">
          {page.intro.map((paragraph) => (
            <p key={paragraph} className="text-body-lg text-ink-muted">
              {inline(paragraph)}
            </p>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Button href={ROUTES.contact} size="lg">
            Book a free call
          </Button>
          {whatsapp ? (
            <Button href={whatsapp} size="lg" variant="secondary">
              Chat on WhatsApp
            </Button>
          ) : null}
        </div>
      </RegisterRow>

      <RegisterRow id="details" label="Details">
        <div className="flex max-w-3xl flex-col gap-12">
          {page.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-h3 text-ink">{section.heading}</h2>
              {section.body?.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-body text-ink-muted">
                  {inline(paragraph)}
                </p>
              ))}
              {section.bullets ? (
                <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 text-body text-ink">
                      <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-margin-rule" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
      </RegisterRow>

      {product ? (
        <RegisterRow id="work" label="Built by us" meta="See it live">
          <WorkList products={[product]} headingLevel={2} />
        </RegisterRow>
      ) : null}

      {page.faqs.length > 0 ? (
        <RegisterRow id="questions" label="Questions">
          <FaqAccordion items={page.faqs} className="max-w-3xl" />
        </RegisterRow>
      ) : null}

      <RegisterRow id="more" label="Also see">
        <ul className="flex flex-wrap gap-x-6 gap-y-3">
          {related.map((item) => (
            <li key={item.slug}>
              <Link
                href={landingPath(item)}
                className="text-body text-accent underline underline-offset-4 hover:text-accent-hover"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </RegisterRow>

      <ContactBand />
    </>
  );
}
