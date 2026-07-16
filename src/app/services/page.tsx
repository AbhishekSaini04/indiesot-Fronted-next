import type { Metadata } from 'next';

import { AlternatingSections } from '@/components/marketing/alternating-sections';
import { AnchorNav } from '@/components/marketing/anchor-nav';
import { CtaBanner } from '@/components/marketing/cta-banner';
import { Hero } from '@/components/marketing/hero';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { ROUTES } from '@/constants/routes';
import { contactCta } from '@/content/cta';
import { serviceAnchors, serviceBlocks } from '@/content/services';
import { buildMetadata } from '@/lib/metadata';

/**
 * THE DESCRIPTION CONTAINS "Cloud & DevOps" ON PURPOSE — §11.5 calls `/services` "the
 * route where the serialization bug bites", and it is worth being precise about why
 * it does NOT bite here. That ruling (§10.5) is about `JSON.stringify` output inside
 * a `<script type="application/ld+json">`, where an unescaped `&` or `<` can close the
 * tag. This string goes through Next's metadata renderer into a `<meta content="">`
 * attribute, which React escapes. This route emits no JSON-LD at all (below), so the
 * one place the ampersand would be dangerous does not exist on this page.
 *
 * The name is PART5 verbatim (§14.3.5) either way. "Cloud and DevOps" would be a
 * quieter bug: a search result that does not match the site's own nav.
 */
export const metadata: Metadata = buildMetadata({
  title: 'Services',
  description:
    'Product Engineering, Web, Mobile, Desktop, Cloud & DevOps and AI — the six areas of engineering work IndieSoft takes on, and how we approach each one.',
  path: ROUTES.services,
});

/**
 * `/services` — §11.5. PART5: "One page only. Anchor navigation. Editorial layout."
 *
 * SERVER COMPONENT, ZERO ROUTE-SPECIFIC CLIENT JAVASCRIPT. The anchor nav is plain
 * `<a href="#id">`, the stickiness is `position: sticky`, the smooth scroll is
 * `scroll-behavior` from globals.css §5, and reduced-motion turns that off in §9.
 * The only client code on this route is the layout's navbar. §21.1 lists scroll-spy
 * as the thing that would change that, and it is settled: there is none.
 *
 * NO BREADCRUMB. PART4: "Only on nested routes." `/services` is top-level and has no
 * children — §11.5's tree gives it none, unlike §11.3's `/products`.
 *
 * NO JSON-LD. §11.5's tree emits none, and nothing here is a schema.org entity we can
 * honestly claim: `Service` needs a `provider` and an `areaServed`, and the second is
 * [OWNER INPUT REQUIRED] for the same reason `industries` is empty. Organization ships
 * from the root layout on every route including this one. Phase 9 audits the set.
 *
 * ═══ THIS PAGE RENDERS 2 OF PART5's 5 PER-CATEGORY FIELDS ═══════════════════════
 *
 * PART5: "Each category contains: Overview / Capabilities / Typical Deliverables /
 * Technologies / CTA." Overview and Capabilities ship, verbatim where PART5 supplies
 * them (§14.3.5). Deliverables, Technologies and the per-category CTA do not exist in
 * any document — `content/services.ts` carries the ledger, field by field.
 *
 * The anchor nav is NOT one of the five. PART5 asks for it separately ("Anchor
 * navigation"), and it ships — counting it toward the five would be this page's own
 * ledger flattering itself.
 *
 * Same rule as the product pages, and the same reason it is honest rather than thin:
 * **a section renders only when its content exists.** No heading over an empty div,
 * no "coming soon". MASTER_PROMPT: "Omit it cleanly… Never leave broken
 * placeholders." §11.5's `FeatureList` (deliverables), `TechnologyList` and
 * `Button variant="link"` per group are not wired, because there is nothing for them
 * to render and a component with no content is the speculative abstraction PART9
 * forbids. `TechnologyList` is not built at all — same call as Phase 4.
 *
 * ═══ INDUSTRIES IS ABSENT, AND THAT IS THE HONEST OUTCOME ═══════════════════════
 *
 * PART5: "Industries section at bottom." §14.3.6: "That is the entire specification.
 * No document names a single industry." Dairy (Dairy360) and K–12 (Nexora) are
 * inferable from the product list, but "industries we serve" is a claim about the
 * company's CLIENT BASE — a different claim from "we built a dairy product", and not
 * ours to make. `industries` is `[]`.
 *
 * It is not wired conditionally, and that is a deliberate departure from how
 * `product.overview` was handled in Phase 4. That field was wired-but-empty because
 * the mapping was exact and `Prose` existed. Here it is not: §11.5 sends Industries to
 * `FeatureGrid`, `FeatureGrid` requires a `FeatureItem` per entry, and `FeatureItem`
 * requires an `icon` that `Industry` does not have. Wiring it would mean choosing an
 * icon per industry — inventing the presentation of content that does not exist yet,
 * to exercise a code path nobody can test. The section returns with the content.
 */
export default function ServicesPage() {
  return (
    <>
      <Section padding="none">
        {/* No `visual`. PART5 calls this layout "editorial", and the six groups below
            are the page — the same call §11.3 makes for `/products`, where a listing
            page's job is the list. */}
        <Hero
          eyebrow="Services"
          title="What we can build for you"
          description="Six areas of engineering work, and six is the whole list. Each one is something we do on our own products first."
          primaryCta={{ label: 'Start a project', href: ROUTES.contact }}
          secondaryCta={{ label: 'Explore products', href: ROUTES.products }}
        />
      </Section>

      {/* PART5: "Anchor navigation." Six jump links, zero JS. Deliberately OUTSIDE a
          Section: it is chrome that sticks under the header at `md:`, not content in
          the page's vertical rhythm, and `Section`'s padding would break the 48px
          height `anchorOffset="header-and-nav"` is counted against. */}
      <AnchorNav items={serviceAnchors} />

      {/* The six groups. `headingLevel={2}` because these ARE the page's top-level
          sections under the hero's `<h1>` — §11.5 specifies `Heading level={2}` per
          group, and the homepage's default 3 would skip a level here.

          Same `serviceBlocks` the homepage renders, and the same component. §12.8's
          rule, applied to a page rather than a card: this is a variant, not a second
          thing. */}
      <Section background="subtle">
        <Container>
          <AlternatingSections
            items={serviceBlocks}
            headingLevel={2}
            anchorOffset="header-and-nav"
          />
        </Container>
      </Section>

      {/* Industries: deliberately absent, blocked on owner input. See the header. */}

      {/* PART5 gives each category a CTA and names no destination for one. The page
          closes with the shared contact band instead — `contactCta`, not a
          services-specific record, because PART4 says "No page-specific copy". */}
      <Section>
        <Container>
          <CtaBanner content={contactCta} />
        </Container>
      </Section>
    </>
  );
}
