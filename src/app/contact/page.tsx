import type { Metadata } from 'next';

import { ContactForm } from '@/components/forms/contact-form';
import { FaqAccordion } from '@/components/marketing/faq-accordion';
import { Hero } from '@/components/marketing/hero';
import { Container } from '@/components/ui/container';
import { Heading } from '@/components/ui/heading';
import { JsonLd } from '@/components/ui/json-ld';
import { Section } from '@/components/ui/section';
import { ROUTES } from '@/constants/routes';
import { contact } from '@/content/contact';
import { faqs } from '@/content/faq';
import { buildFaqPageSchema } from '@/lib/json-ld';
import { buildMetadata } from '@/lib/metadata';
import { SITE } from '@/lib/site';
import { absoluteUrl } from '@/lib/url';

export const metadata: Metadata = buildMetadata({
  title: 'Contact',
  description:
    'Tell us what you are building and what it has to do. IndieSoft takes on product engineering, web, mobile, desktop, cloud and AI work.',
  path: ROUTES.contact,
});

/**
 * `/contact` — §11.7. PART5: "Single page. One form." Server Component; the only
 * client code is `ContactForm` itself.
 *
 * NO BREADCRUMB — PART4: "Only on nested routes." `/contact` is top-level.
 *
 * ═══ THE CONTACT INFO COLUMN — NOW POPULATED (OQ-5 answered 2026-07-16) ═════════
 *
 * §11.7 draws contact info beside the form, and for seven phases it rendered as one
 * column because no email, phone or address existed in any document. The owner has
 * now supplied an **email and phone** (not an address — that half of OQ-5 is still
 * open), so the info block above the form is real: `mailto:` and `tel:` links a
 * visitor can actually use.
 *
 * The values come from `SITE`, the single source of truth — not from
 * `content/contact.ts`, because `content/*` cannot import `lib/` (lint rule F3), so
 * the config layer owns the fact and the page composes it with the labels. One value
 * feeds the visible number and the `tel:` href (spaces stripped).
 *
 * **The form is no longer the only channel.** `contactRepository.submit()` is still a
 * mock that persists nothing (PART6 mandates a mock for v1), so the email and phone
 * are the real destinations and the form is the convenience — its success message now
 * points a visitor at the email as the channel that actually reaches someone.
 *
 * Still open (OQ-5): a street address and a legal entity name. No response time is
 * shown — that is a commitment, not copy, and none was supplied.
 *
 * ═══ THE FAQ ═══════════════════════════════════════════════════════════════════
 *
 * PART5: "Embed on Contact page. Categories: Company, Products, Services, Careers,
 * Support. Use FAQPage schema." All three, via the same `FaqAccordion` all three
 * product pages will use (§12.8) — `groupByCategory` is the only difference.
 *
 * **The schema is built from the same array the accordion renders**, so the two
 * cannot disagree, and it is emitted only when there are questions —
 * `buildFaqPageSchema` returns `null` for an empty list rather than a malformed
 * FAQPage with no `mainEntity`.
 *
 * The list is SHORT ON PURPOSE. `content/faq.ts` records the seven questions a
 * visitor genuinely has that are not asked here, each because its answer is a price,
 * a turnaround, an SLA, a headcount or an address. A question with a hedged
 * non-answer reads as evasion; absence at least reads as absence.
 */
export default function ContactPage() {
  const faqSchema = buildFaqPageSchema(faqs, `${absoluteUrl(ROUTES.contact)}#faq`);

  return (
    <>
      {faqSchema ? <JsonLd schema={faqSchema} /> : null}

      {/* PART5 §Contact hero copy is CONTENT_DATABASE verbatim (§14.3.11). FIGMA
          calls this hero "compact" — no visual, and the form is immediately below
          rather than a screen away. */}
      <Section padding="none">
        <Hero
          eyebrow="Contact"
          title={contact.headline}
          description={contact.description}
          primaryCta={{ label: 'Read the FAQ', href: '#faq' }}
          secondaryCta={{ label: 'Explore products', href: ROUTES.products }}
        />
      </Section>

      <Section background="subtle">
        {/* `narrow` rather than the two-column split §11.7 draws: with no contact
            details to put beside it, a second column would be a hole, and a
            full-width form at 1152px is a worse form. Same reasoning as
            `AlternatingSections` splitting only when there IS a second thing. */}
        <Container size="narrow">
          <Heading
            level={2}
            eyebrow="Start a conversation"
            subtitle="Tell us what you are building and what it has to do. We will tell you honestly whether we are the right team for it."
          >
            Send us a message
          </Heading>

          {/* The real contact channels (OQ-5). `mailto:`/`tel:` from `SITE`, above
              the form because they are the destinations that actually reach someone;
              the form is the convenience. `tel:` strips the display spaces. */}
          <dl className="mt-8 flex flex-col gap-6 border-y border-line py-6 sm:flex-row sm:gap-12">
            <div>
              <dt className="text-caption uppercase tracking-wide text-ink-subtle">Email us</dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-body text-accent underline underline-offset-4 hover:text-accent-hover"
                >
                  {SITE.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-caption uppercase tracking-wide text-ink-subtle">Call us</dt>
              <dd className="mt-1">
                <a
                  href={`tel:${SITE.phone.replace(/\s+/g, '')}`}
                  className="text-body text-accent underline underline-offset-4 hover:text-accent-hover"
                >
                  {SITE.phone}
                </a>
              </dd>
            </div>
          </dl>

          <div className="mt-10">
            <ContactForm subjects={contact.subjects} />
          </div>
        </Container>
      </Section>

      <Section id="faq">
        <Container size="narrow">
          <Heading
            level={2}
            eyebrow="FAQ"
            subtitle="The questions we are actually asked. If yours is not here, the form above is the place for it."
          >
            Frequently asked questions
          </Heading>

          <FaqAccordion items={faqs} groupByCategory className="mt-12" />
        </Container>
      </Section>
    </>
  );
}
