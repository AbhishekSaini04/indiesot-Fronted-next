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
 * ═══ THE CONTACT INFO COLUMN IS ABSENT, AND IT IS THIS ROUTE'S DEFINING FACT ════
 *
 * §11.7 draws a two-column split: contact info (email · location · response time)
 * beside the form. It also says, in the same section:
 *
 *   > "`/contact` is the only route where a contact address is unavoidable, and
 *   > **no document contains one**."
 *
 * All four values are OQ-5 and all four are unanswered, so the split renders as one
 * column. Every alternative is an invented, checkable, publishable fact — a guessed
 * address bounces and the bounce is ours; a country read off the products' domain is
 * inference; a reply-time promise is a commitment. `content/contact.ts` argues each
 * one, and deliberately spells none of them out.
 *
 * The reply-time promise **shipped by accident** — it was `contact.mock.ts`'s success
 * message from Phase 0, invisible for six phases until this page gave it a surface.
 * Corrected there, and it is why `ContactDetails.responseTime` now exists as an owner
 * field rather than a string sitting in a repository.
 *
 * **A FORM IS NOT A CONTACT METHOD.** `contactRepository.submit()` is a mock that
 * persists nothing — PART6 mandates a mock for v1 and IMPLEMENTATION_ORDER Phase 7
 * asks for a "Mock submission flow", so the mock is correct and sanctioned. But it
 * means this page currently offers no way to actually reach anyone, and the honest
 * summary is that **the route works and has no destination.**
 *
 * That is a launch decision, not an engineering one, and it is recorded as one in
 * PROGRESS.md. Answer OQ-5, populate `contact.details`, and the info column appears
 * with no code change here.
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

          {/* Contact details column: TODO(owner), OQ-5. See the header. */}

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
