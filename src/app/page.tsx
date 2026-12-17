import type { Metadata } from 'next';
import Image from 'next/image';

import { FaqAccordion } from '@/components/marketing/faq-accordion';
import { ProductCard } from '@/components/products/product-card';
import { ContactBand } from '@/components/register/contact-band';
import { FounderRow } from '@/components/register/founder-card';
import { HeroVisual } from '@/components/register/hero-visual';
import { PricingTable } from '@/components/register/pricing-table';
import { ProcessList } from '@/components/register/process-list';
import { RegisterRow } from '@/components/register/register-row';
import { ProjectGrid } from '@/components/register/work-list';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { JsonLd } from '@/components/ui/json-ld';
import Link from 'next/link';
import { ROUTES } from '@/constants/routes';
import {
  founder,
  freelanceFaqs,
  homeHero,
  paymentTerms,
  processSteps,
  serviceRates,
  testimonials,
} from '@/content/freelance';
import { landingPagesOf, landingPath } from '@/content/landing';
import { ownProducts, projects } from '@/content/products';
import { whatsappHref } from '@/lib/contact-links';
import { buildFaqPageSchema, buildLocalBusinessSchema, buildWebSiteSchema } from '@/lib/json-ld';
import { buildMetadata } from '@/lib/metadata';
import { SITE } from '@/lib/site';
import { absoluteUrl } from '@/lib/url';

export const metadata: Metadata = buildMetadata({
  description: SITE.description,
  path: ROUTES.home,
  keywords: [
    'IndieSoft',
    'indiesoft.in',
    'IndieSoft software company',
    'Abhishek Saini IndieSoft',
    'founder of IndieSoft',
    'owner of indiesoft.in',
    'software development company Sonipat',
    'Dairy360',
    'Split360',
    'Print360',
    'GSM360',
  ],
});

/**
 * `/` — a register. Each section is a ruled row: its name in the margin, the entry
 * beside it. Order follows what a client checks before messaging: who you are, what
 * you have built, what it costs, how it runs, who they will deal with, the fine print.
 */
export default function HomePage() {
  const whatsapp = whatsappHref();
  const allWork = [...ownProducts, ...projects];
  const featuredWork = allWork.filter((item) => !item.isCollegeProject);
  const recentWork = featuredWork
    .filter((item) => item.screenshots?.desktop || item.screenshots?.mobile)
    .slice(0, 6);
  const designs = featuredWork.filter((item) => item.screenshots?.mobile).slice(0, 5);
  const faqSchema = buildFaqPageSchema(freelanceFaqs, `${absoluteUrl(ROUTES.home)}#questions`);

  return (
    <>
      <JsonLd schema={buildWebSiteSchema()} />
      <JsonLd schema={buildLocalBusinessSchema()} />
      {faqSchema ? <JsonLd schema={faqSchema} /> : null}

      <section aria-label="Introduction">
        <Container size="wide">
          <div className="grid items-center gap-12 py-10 sm:py-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:py-20">
            <div>
              <h1 className="ink-in max-w-3xl text-display-l text-ink sm:text-display-xl">
                {homeHero.title}
              </h1>
              <p
                className="ink-in mt-5 max-w-2xl text-body-lg text-ink-muted sm:mt-8"
                style={{ '--i': 1 } as React.CSSProperties}
              >
                {homeHero.description}
              </p>
              <div
                className="ink-in mt-8 flex flex-wrap items-center justify-center gap-3 sm:mt-10 sm:justify-start"
                style={{ '--i': 2 } as React.CSSProperties}
              >
                <Button href={ROUTES.contact} size="lg">
                  Book a free call
                </Button>
                {whatsapp ? (
                  <Button href={whatsapp} size="lg" variant="secondary">
                    Chat on WhatsApp
                  </Button>
                ) : (
                  <Button href="#work" size="lg" variant="secondary">
                    See our work
                  </Button>
                )}
              </div>
              <ul
                className="ink-in mt-8 hidden flex-wrap gap-x-8 gap-y-2 sm:flex"
                style={{ '--i': 3 } as React.CSSProperties}
              >
                {homeHero.promises.map((promise) => (
                  <li key={promise} className="flex items-center gap-3 text-small text-ink-muted">
                    <span aria-hidden="true" className="h-px w-4 shrink-0 bg-margin-rule" />
                    {promise}
                  </li>
                ))}
              </ul>
            </div>
            <div className="ink-in" style={{ '--i': 2 } as React.CSSProperties}>
              <HeroVisual />
            </div>
          </div>
        </Container>
      </section>

      <RegisterRow id="services" label="Services" meta={`${serviceRates.length} services`}>
        <p className="mb-10 max-w-2xl text-h3 font-medium text-ink">What we do for clients.</p>
        <PricingTable rates={serviceRates} paymentTerms={paymentTerms} />
      </RegisterRow>

      <RegisterRow id="products" label="Products" meta={`${ownProducts.length} products`}>
        <p className="mb-10 max-w-2xl text-h3 font-medium text-ink">
          Software we build and run ourselves.
        </p>
        <ul className="grid gap-6 md:grid-cols-2">
          {ownProducts.map((product) => (
            <li key={product.slug}>
              <ProductCard product={product} variant="compact" headingLevel={3} />
            </li>
          ))}
        </ul>
      </RegisterRow>

      <RegisterRow id="work" label="Recent work" meta={`${allWork.length} projects delivered`}>
        <p className="mb-10 max-w-2xl text-h3 font-medium text-ink">
          Websites, apps and ERP systems we have designed and built. Most are live: open them and
          try.
        </p>
        <ProjectGrid projects={recentWork} mobileLimit={4} />
        <div className="mt-12">
          <Button href={ROUTES.products} variant="secondary" size="lg">
            {`See all ${allWork.length} projects`}
          </Button>
        </div>
      </RegisterRow>

      <RegisterRow id="designs" label="Designs" meta="On phones, where most visitors are">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {designs.map((design) => (
            <li key={design.slug}>
              <Link href={`${ROUTES.designs}#${design.slug}`} className="group block">
                <span className="block overflow-hidden rounded-xl border-4 border-ink bg-ink">
                  <Image
                    src={design.screenshots!.mobile!}
                    alt={`${design.name}, mobile design`}
                    width={585}
                    height={1266}
                    loading="lazy"
                    sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
                    className="h-auto w-full transition-opacity group-hover:opacity-90"
                  />
                </span>
                <span className="mt-2 block text-small font-medium text-ink">{design.name}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <Button href={ROUTES.designs} variant="link">
            See all designs on desktop and mobile
          </Button>
        </div>
      </RegisterRow>

      <RegisterRow id="industries" label="Industries we know">
        <ul className="grid gap-x-10 gap-y-6 md:grid-cols-2">
          {landingPagesOf('industry').map((page) => (
            <li key={page.slug}>
              <Link
                href={landingPath(page)}
                className="text-h3 text-ink decoration-margin-rule decoration-2 underline-offset-8 hover:underline"
              >
                {page.name}
              </Link>
              <p className="mt-1 text-body text-ink-muted">{page.h1}</p>
            </li>
          ))}
        </ul>
      </RegisterRow>

      <RegisterRow id="process" label="How a project runs" meta={`${processSteps.length} steps`}>
        <ProcessList steps={processSteps} />
      </RegisterRow>

      <FounderRow
        founder={founder}
        city={SITE.city}
        links={[
          { label: 'LinkedIn', href: SITE.social.linkedin },
          { label: 'GitHub', href: SITE.social.github },
        ]}
      />

      {testimonials.length > 0 ? (
        <RegisterRow id="clients" label="What clients say">
          <ul className="grid gap-10 md:grid-cols-2">
            {testimonials.map((item) => (
              <li key={item.name}>
                <figure>
                  <blockquote className="text-h4 font-medium text-ink">“{item.quote}”</blockquote>
                  <figcaption className="mt-3 text-small text-ink-muted">
                    {item.name}, {item.business}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </RegisterRow>
      ) : null}

      <RegisterRow id="questions" label="Questions" meta="Before you hire us">
        <FaqAccordion
          items={freelanceFaqs}
          className="max-w-none md:grid md:grid-cols-2 md:gap-x-12"
        />
      </RegisterRow>

      <ContactBand />
    </>
  );
}
