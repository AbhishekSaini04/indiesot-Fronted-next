import type { Metadata } from 'next';

import { AlternatingSections } from '@/components/marketing/alternating-sections';
import { CtaBanner } from '@/components/marketing/cta-banner';
import { EcosystemVisualization } from '@/components/marketing/ecosystem-visualization';
import { EditorialTwoColumn } from '@/components/marketing/editorial-two-column';
import { FeatureGrid } from '@/components/marketing/feature-grid';
import { Hero } from '@/components/marketing/hero';
import { Container } from '@/components/ui/container';
import { Heading } from '@/components/ui/heading';
import { Prose } from '@/components/ui/prose';
import { Section } from '@/components/ui/section';
import { ROUTES } from '@/constants/routes';
import { about } from '@/content/about';
import { principles } from '@/content/company';
import { contactCta } from '@/content/cta';
import { ecosystemCaption, ecosystemNodes, ecosystemRoot } from '@/content/hero';
import { buildMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildMetadata({
  title: 'About',
  description:
    'IndieSoft builds its own software products and takes on engineering work in the same areas. How we build, what we believe, and where we are going.',
  path: ROUTES.about,
});

/**
 * `/about` — §11.7. PART5: "About → Who are we?" Server Component, zero client JS.
 *
 * NO BREADCRUMB — PART4: "Only on nested routes." `/about` is top-level.
 *
 * ═══ SIX OF PART5's EIGHT SECTIONS ═════════════════════════════════════════════
 *
 * PART5 §About names: Mission · Vision · Story · How We Build · Engineering
 * Principles · Products · Open Source · Future Direction.
 *
 * **Story is absent.** §14.4.2: "Company story / founding narrative" — owner. It is
 * the sharpest line on this page and §14.4.1 draws it in three words: the three
 * writeable About sections are safe because they are **"Approach, not history"**.
 * A story is history. "Two engineers who kept meeting the same problem…" is warm,
 * plausible, and an invented fact about real people.
 *
 * **Open Source is absent** — §14.4.2, "Open-source repositories (or 'none yet')".
 * §11.7 is explicit that FIGMA omitting the section is NOT evidence there is no
 * open-source work (CRITIQUE §0.2), so the section is included in the design and the
 * CONTENT is the question. **"Nothing yet" is a legitimate answer that removes the
 * section** rather than filling it — which is why `about.openSource` is optional and
 * why this renders conditionally instead of shipping "We believe in open source"
 * over an empty list.
 *
 * Both appear the moment `content/about.ts` grows the field. Neither is stubbed.
 *
 * ═══ TWO REUSES THAT ARE THE POINT ═════════════════════════════════════════════
 *
 * 1. **`principles` comes from `content/company.ts`, not from `about.ts`.** PART5
 *    §About's "Engineering Principles" and PART5 §Why IndieSoft's six are the same
 *    six. A second copy is how the homepage and this page start disagreeing about
 *    what we believe — the drift §12.8 exists to prevent, applied to content.
 * 2. **`EcosystemVisualization`'s SECOND use** (FIGMA: "About — Product Ecosystem").
 *    PART3 calls it the Signature Element; §12.4 lists `/` and `/about` as its two
 *    sites. Same nodes, same caption, no variant.
 *
 * PART3's "No repeated layouts" holds down the page: hero → editorial rail →
 * alternating blocks → grid → the ecosystem → prose → band. No layout twice in a row.
 */
export default function AboutPage() {
  return (
    <>
      <Section padding="none">
        <Hero
          eyebrow="About"
          title="We build software products, and then we keep them running"
          description="IndieSoft is a small engineering team with its own products. Everything we say about how software should be built is something we have already had to live with."
          primaryCta={{ label: 'Start a project', href: ROUTES.contact }}
          secondaryCta={{ label: 'Explore products', href: ROUTES.products }}
        />
      </Section>

      {/* PART5 §About: Mission · Vision · (Story). Both lines are CONTENT_DATABASE
          verbatim (§14.3.1) and are the only supplied copy on this page. */}
      <Section background="subtle">
        <Container>
          <EditorialTwoColumn
            heading={
              <Heading level={2} eyebrow="Mission and vision">
                What we are for
              </Heading>
            }
          >
            <Prose size="lg">
              <p>{about.mission}</p>
              <p>{about.vision}</p>

              {/* PART5 §About "Story" — TODO(owner), §14.4.2. Renders when supplied. */}
              {about.story?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Prose>
          </EditorialTwoColumn>
        </Container>
      </Section>

      {/* PART5 §About "How We Build". §14.4.1: write fresh — "Approach, not history". */}
      <Section>
        <Container>
          <Heading
            level={2}
            eyebrow="How we build"
            subtitle="Three commitments that decide most of the smaller arguments before they start."
          >
            The way we work
          </Heading>

          <AlternatingSections items={about.howWeBuild} className="mt-16" />
        </Container>
      </Section>

      {/* PART5 §About "Engineering Principles" — the SAME six as the homepage's Why
          IndieSoft. One array, two pages. */}
      <Section background="subtle">
        <Container>
          <EditorialTwoColumn
            heading={
              <Heading
                level={2}
                eyebrow="Engineering principles"
                subtitle="No metrics, no logos, no claims about scale. Six principles and what each one costs us."
              >
                What we hold to
              </Heading>
            }
          >
            <FeatureGrid items={principles} columns={2} />
          </EditorialTwoColumn>
        </Container>
      </Section>

      {/* PART5 §About "Products" → the Signature Element's second site. */}
      <Section>
        <Container>
          <Heading
            level={2}
            eyebrow="Products"
            subtitle="Three products, one set of engineering standards. They are why the services exist rather than the other way round."
          >
            What we have built
          </Heading>

          <div className="mt-16">
            <EcosystemVisualization
              root={ecosystemRoot}
              nodes={ecosystemNodes}
              caption={ecosystemCaption}
            />
          </div>
        </Container>
      </Section>

      {/* PART5 §About "Open Source" — TODO(owner), §14.4.2. The section is included in
          the design and omitted from the page until there is something true to put in
          it. "Nothing yet" removes it permanently; see content/about.ts. */}
      {about.openSource ? (
        <Section background="subtle">
          <Container>
            <Heading level={2} eyebrow="Open source">
              What we have published
            </Heading>
            <Prose className="mt-8">
              {about.openSource.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Prose>
          </Container>
        </Section>
      ) : null}

      {/* PART5 §About "Future Direction". Direction, never a roadmap or a date. */}
      <Section background="subtle">
        <Container>
          <Heading level={2} eyebrow="Future direction">
            Where this goes
          </Heading>
          <Prose className="mt-8">
            {about.futureDirection.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Prose>
        </Container>
      </Section>

      <Section>
        <Container>
          <CtaBanner content={contactCta} />
        </Container>
      </Section>
    </>
  );
}
