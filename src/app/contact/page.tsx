import type { Metadata } from 'next';

import { ContactForm } from '@/components/forms/contact-form';
import { FaqAccordion } from '@/components/marketing/faq-accordion';
import { RegisterRow } from '@/components/register/register-row';
import { JsonLd } from '@/components/ui/json-ld';
import { ROUTES } from '@/constants/routes';
import { contact, contactBudgets } from '@/content/contact';
import { freelanceFaqs } from '@/content/freelance';
import { emailHref, whatsappHref } from '@/lib/contact-links';
import { buildFaqPageSchema, buildLocalBusinessSchema } from '@/lib/json-ld';
import { buildMetadata } from '@/lib/metadata';
import { productRepository } from '@/lib/repositories';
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

interface ContactPageProps {
  readonly searchParams: Promise<{ readonly product?: string | readonly string[] }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { product: productSlug } = await searchParams;
  const selectedProduct =
    typeof productSlug === 'string' ? await productRepository.getBySlug(productSlug) : null;
  const inquiryProductName =
    selectedProduct?.group === 'product' ? selectedProduct.name : undefined;

  const faqSchema = buildFaqPageSchema(freelanceFaqs, `${absoluteUrl(ROUTES.contact)}#questions`);
  const whatsapp = whatsappHref();
  const phone: string = SITE.phone;

  return (
    <>
      <JsonLd schema={buildLocalBusinessSchema()} />
      {faqSchema ? <JsonLd schema={faqSchema} /> : null}

      <RegisterRow index={<p className="text-h4 text-ink">Contact</p>}>
        <h1 className="max-w-3xl text-display-l text-ink">{contact.headline}</h1>
        <p className="mt-5 max-w-2xl text-body-lg text-ink-muted">{contact.description}</p>
        <dl className="mt-8 flex border-y border-line py-6 flex-col gap-4 sm:flex-row sm:flex-wrap sm:gap-x-12">
          <div>
            <dt className="text-small text-ink-muted">Email</dt>
            <dd>
              <a href={emailHref()} className={linkClass}>
                {SITE.email}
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
        <div className="mt-12 max-w-2xl">
          <ContactForm
            subjects={contact.subjects}
            budgets={contactBudgets}
            productName={inquiryProductName}
          />
        </div>
      </RegisterRow>

      <RegisterRow id="questions" label="Questions" meta="Before you hire us">
        <FaqAccordion
          items={freelanceFaqs}
          className="max-w-none md:grid md:grid-cols-2 md:gap-x-12"
        />
      </RegisterRow>
    </>
  );
}
