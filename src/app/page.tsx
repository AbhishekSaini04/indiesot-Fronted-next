import type { Metadata } from 'next';

import { AlternatingSections } from '@/components/marketing/alternating-sections';
import { CtaBanner } from '@/components/marketing/cta-banner';
import { EcosystemVisualization } from '@/components/marketing/ecosystem-visualization';
import { EditorialTwoColumn } from '@/components/marketing/editorial-two-column';
import { FeatureGrid } from '@/components/marketing/feature-grid';
import { Hero } from '@/components/marketing/hero';
import { Timeline } from '@/components/marketing/timeline';
import { ProductGrid } from '@/components/products/product-grid';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Heading } from '@/components/ui/heading';
import { Section } from '@/components/ui/section';
import { principles } from '@/content/company';
import { careersCta, contactCta } from '@/content/cta';
import { ecosystemCaption, ecosystemNodes, ecosystemRoot, hero } from '@/content/hero';
import { processSteps } from '@/content/process';
import { allProductsCta, productSummaries } from '@/content/products';
import { serviceSummaries } from '@/content/services';
import { ROUTES } from '@/constants/routes';
import { buildMetadata } from '@/lib/metadata';
import { SITE } from '@/lib/site';
import type { AlternatingItem } from '@/types/marketing';

/**
 * NO `title`. The root layout declares `title.default`, and `template` applies to
 * CHILD segments only — passing `title: 'IndieSoft'` here would render
 * "IndieSoft · IndieSoft". This exports a canonical and a description and nothing
 * else, which is exactly what §16.2 specifies for `/`.
 */
export const metadata: Metadata = buildMetadata({
  description: SITE.description,
  path: ROUTES.home,
});

/**
 * The six service groups as alternating blocks. PART3: "Alternating content
 * blocks"; FIGMA: "6 service groups in alternating split layouts."
 *
 * `capabilities` become the bullets — PART5 supplies them verbatim. No `media`: the
 * homepage's services section is editorial, and a code-built visual per service group
 * is `/services`' job in Phase 5. An empty media column would be a hole, not a split
 * (see alternating-sections.tsx).
 */
const serviceBlocks: readonly AlternatingItem[] = serviceSummaries.map((group) => ({
  id: group.id,
  title: group.name,
  body: group.overview,
  bullets: group.capabilities,
}));

/**
 * `/` — PART5's Homepage Blueprint, in its order.
 *
 * SERVER COMPONENT WITH ZERO ROUTE-SPECIFIC CLIENT JAVASCRIPT (§13.5). Seven of ten
 * route shapes ship none and this is the one that matters most: it is the LCP-
 * critical route. Every section below is a Server Component; the only client code on
 * this page is the layout's navbar. A homepage section that wants state is an ADR,
 * not a detail.
 *
 * NO `<main>` HERE. The root layout owns `<main id="main" tabIndex={-1}>` and every
 * route renders inside it. (The Phase 0 placeholder this file replaced carried its
 * own `<main id="main">`, which meant `/` shipped two main landmarks and two
 * elements with the same id from Phase 2 until now — a 1.3.1 violation and invalid
 * HTML. Recorded in PROGRESS.md rather than quietly fixed.)
 *
 * THE PAGE OWNS THE H1 (A-3) — it is `Hero`'s title, and `Hero` renders exactly once.
 * Every section heading below is `level={2}`, and the components beneath them use
 * `h3`. No component in `components/` may introduce an `<h1>`.
 *
 * PART3: "Alternate layouts throughout the site. Avoid repeating identical card
 * grids." The backgrounds alternate default → subtle → default, and so do the
 * layouts: a split hero, a card grid, alternating editorial blocks, a sticky
 * two-column, a timeline, a dark band. No layout repeats twice in a row, which is
 * what that rule is actually asking for.
 *
 * CASE STUDIES ARE ABSENT, and that is the honest outcome rather than an oversight.
 * PART5 mandates "Exactly two" — Dairy360 and Print360 — each with Problem /
 * Solution / Architecture / Technology / **Outcome**. §14.3.8 rules that `outcome`
 * "is not writeable under any circumstance": an outcome is a metric and PART5's own
 * Why IndieSoft section says "No fake metrics." `caseStudies` is `[]`, `CaseStudy`
 * requires `outcome`, and MASTER_PROMPT's escape hatch governs — omit it cleanly,
 * document the reason, never leave a broken placeholder. The section returns when
 * the owner supplies two real outcomes. See PROGRESS.md.
 */
export default function HomePage() {
  return (
    <>
      {/* 1 & 2 — Hero + the product ecosystem visualization, PART3's Signature
          Element, in the hero's second column exactly as FIGMA places it. */}
      <Section padding="none">
        <Hero
          eyebrow={hero.eyebrow}
          title={hero.title}
          description={hero.description}
          primaryCta={hero.primaryCta}
          secondaryCta={hero.secondaryCta}
          visual={
            <EcosystemVisualization
              root={ecosystemRoot}
              nodes={ecosystemNodes}
              caption={ecosystemCaption}
            />
          }
        />
      </Section>

      {/* 3 — Products. PART5 calls this the CENTREPIECE, which is why it is the
          first thing under the hero and why the cards carry previews. */}
      <Section id="products" background="subtle">
        <Container>
          <Heading
            level={2}
            eyebrow="Products"
            subtitle="Three products we designed, built and maintain. The engineering standards on this site are the ones they are held to."
          >
            Software we own end to end
          </Heading>

          <ProductGrid products={productSummaries} variant="featured" className="mt-12" />

          {/* PART5 §Products, verbatim: "View all products →". */}
          <div className="mt-10">
            <Button href={allProductsCta.href} variant="link">
              {allProductsCta.label} →
            </Button>
          </div>
        </Container>
      </Section>

      {/* 4 — Services. Six groups, PART5: "Group into six categories only." */}
      <Section id="services">
        <Container>
          <Heading
            level={2}
            eyebrow="Services"
            subtitle="Engineering work in six areas. Each one is something we do on our own products first."
          >
            What we can build for you
          </Heading>

          <AlternatingSections items={serviceBlocks} className="mt-16" />
        </Container>
      </Section>

      {/* 5 — Why IndieSoft. PART5 attaches "No fake metrics" to this section by
          name; not one of the six descriptions contains a digit. */}
      <Section id="why" background="subtle">
        <Container>
          <EditorialTwoColumn
            heading={
              <Heading
                level={2}
                eyebrow="Why IndieSoft"
                subtitle="No metrics, no logos, no claims about scale. Six engineering principles and what each one costs us."
              >
                How we decide
              </Heading>
            }
          >
            <FeatureGrid items={principles} columns={2} />
          </EditorialTwoColumn>
        </Container>
      </Section>

      {/* 6 — Development Process. PART5: "Render as an ordered sequence" → a real
          <ol>, seven steps, numbered by the list itself. */}
      <Section id="process">
        <Container>
          <Heading
            level={2}
            eyebrow="Development process"
            subtitle="Seven steps, and the last one is the one most engagements treat as optional."
          >
            How we work
          </Heading>

          <Timeline steps={processSteps} className="mt-16" />
        </Container>
      </Section>

      {/* 7 — Case Studies: deliberately absent, blocked on owner-supplied outcomes.
          See the component header above. */}

      {/* 8 — Careers CTA. PART3 mandates a "Full-width dark band" and this is it.
          The band is the SECTION's job — `.surface-inverse` re-points every token in
          the subtree, so the buttons and focus rings inside are band-correct with no
          changes to CtaBanner. The "Internships" action is in the data and renders
          as nothing until Phase 6 adds the anchor. */}
      <Section background="dark">
        <Container>
          <CtaBanner content={careersCta} />
        </Container>
      </Section>

      {/* 9 — Contact CTA. PART5, in full: "Simple. No sales jargon." */}
      <Section background="subtle">
        <Container>
          <CtaBanner content={contactCta} />
        </Container>
      </Section>
    </>
  );
}
