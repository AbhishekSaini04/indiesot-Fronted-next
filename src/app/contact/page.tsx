import { Suspense } from 'react';
import type { Metadata } from 'next';

import { ContactForm } from '@/components/forms/contact-form';
import { ProductContactForm } from '@/components/forms/product-contact-form';
import { FaqAccordion } from '@/components/marketing/faq-accordion';
import { RegisterRow } from '@/components/register/register-row';
import { JsonLd } from '@/components/ui/json-ld';
import { ROUTES } from '@/constants/routes';
import { contact, contactBudgets } from '@/content/contact';
import { freelanceFaqs } from '@/content/freelance';
import { ownProducts } from '@/content/products';
import { emailHref, whatsappHref } from '@/lib/contact-links';
import { buildFaqPageSchema, buildLocalBusinessSchema } from '@/lib/json-ld';
import { buildMetadata } from '@/lib/metadata';
import { SITE } from '@/lib/site';
import { absoluteUrl } from '@/lib/url';

export const metadata: Metadata = buildMetadata({
  title: 'Contact',
  description:
    'Book a free call with IndieSoft. Tell us about your website, app or business software project and get a written quote before any work starts.',
  path: ROUTES.contact,
});

const linkClass =
  'text-body font-medium text-accent underline underline-offset-4 hover:text-accent-hover';

export default function ContactPage() {
  const faqSchema = buildFaqPageSchema(freelanceFaqs, `${absoluteUrl(ROUTES.contact)}#questions`);
  const whatsapp = whatsappHref();
  const phone: string = SITE.phone;
  const products = ownProducts.map(({ slug, name }) => ({ slug, name }));

  return (
    <>
      <JsonLd schema={buildLocalBusinessSchema()} />
      {faqSchema ? <JsonLd schema={faqSchema} /> : null}

      <RegisterRow index={<p className="text-h4 text-ink">Contact</p>}>
        <div className="mx-auto w-full max-w-4xl">
          <h1 className="mx-auto max-w-3xl text-center text-display-l text-ink">
            {contact.headline}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-center text-body-lg text-ink-muted">
            {contact.description}
          </p>
          <dl className="mt-8 flex flex-col justify-center gap-4 border-y border-line py-6 text-center sm:flex-row sm:flex-wrap sm:gap-x-12">
            <div>
              <dt className="text-small text-ink-muted">Email</dt>
              <dd className="flex flex-col items-center gap-1">
                <a href={emailHref()} className={linkClass}>
                  {SITE.email}
                </a>
                <a href={`mailto:${SITE.hrEmail}`} className={linkClass}>
                  {SITE.hrEmail}
                </a>
              </dd>
            </div>
            {whatsapp ? (
              <div>
                <dt className="text-small text-ink-muted">WhatsApp</dt>
                <dd>
                  <a href={whatsapp} className={linkClass}>
                    Start a chat
                  </a>
                </dd>
              </div>
            ) : null}
            <div>
              <dt className="text-small text-ink-muted">Office</dt>
              <dd className="text-body text-ink">{SITE.address}</dd>
            </div>
            {phone ? (
              <div>
                <dt className="text-small text-ink-muted">Phone</dt>
                <dd>
                  <a href={`tel:${phone.replace(/\s+/g, '')}`} className={linkClass}>
                    {phone}
                  </a>
                </dd>
              </div>
            ) : null}
          </dl>
          <div className="mx-auto mt-12 w-full max-w-2xl">
            <Suspense
              fallback={<ContactForm subjects={contact.subjects} budgets={contactBudgets} />}
            >
              <ProductContactForm
                subjects={contact.subjects}
                budgets={contactBudgets}
                products={products}
              />
            </Suspense>
          </div>
        </div>
      </RegisterRow>

      <RegisterRow id="questions" label="Questions" meta="Before you hire us">
        <FaqAccordion
          items={freelanceFaqs}
          className="mx-auto max-w-4xl md:grid md:grid-cols-2 md:gap-x-12"
        />
      </RegisterRow>
    </>
  );
}
