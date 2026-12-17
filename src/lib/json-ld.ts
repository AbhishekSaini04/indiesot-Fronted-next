import { BRAND } from '@/constants/brand';
import { ROUTES } from '@/constants/routes';
import { SCHEMA_CONTEXT } from '@/constants/schema';
import { founder } from '@/content/freelance';
import { SITE } from '@/lib/site';
import { absoluteUrl } from '@/lib/url';
import type { BlogPost } from '@/types/blog';
import type { Certificate } from '@/types/certificate';
import type { FAQ } from '@/types/faq';
import type {
  LocalBusinessSchema,
  ServiceSchema,
  BlogPostingSchema,
  EducationalOccupationalCredentialSchema,
  FAQPageSchema,
  OrganizationSchema,
  PersonSchema,
  SoftwareApplicationSchema,
  WebPageSchema,
  WebSiteSchema,
} from '@/types/json-ld';
import type { Product } from '@/types/product';

/**
 * The JSON-LD builders. `lib/`, not `utils/` (§18.2, settled): they import `SITE` and
 * content types, so they are project-aware by definition, and `utils/` is the pure
 * layer.
 *
 * Every `@id` derives from `SITE.url`. That is not a style choice — it is the single
 * mechanism that makes PART6's "Canonical URLs generated from SITE.url only" true for
 * structured data too, and it is why an unset production domain fails the build
 * rather than shipping `http://localhost:3000/#organization` to Google.
 */

/** The site-wide entity every other schema's `publisher` points at. */
export const ORGANIZATION_ID = `${SITE.url}/#organization`;

/**
 * PART6: Organization on the root layout, every route.
 *
 * PULLED FORWARD FROM PHASE 9, because Phase 4 needs it to be coherent rather than
 * because Phase 4 wanted it. `SoftwareApplication.publisher` is a `{ '@id' }`
 * reference; with no Organization emitted anywhere, that reference points at an
 * entity that does not exist — broken structured data on all three product pages.
 * The choice was "emit Organization" or "emit product schema with a dangling
 * publisher", and there is no third option that ships product JSON-LD.
 *
 * `name`, `description` and `slogan` are sourced (MASTER_PROMPT §Tagline,
 * CONTENT_DATABASE §Mission) and safe today. `SITE.name` and `SITE.tagline` satisfy
 * the schema's literal types because `SITE` is `as const satisfies SiteConfig` — the
 * literals survive, so no cast is needed and none is used.
 *
 * `contactPoint` IS NOW EMITTED — OQ-5 answered (2026-07-16). It carries only the
 * two truthful fields the owner supplied, `email` and `telephone`, both read from
 * `SITE` so the schema cannot drift from the visible contact page and footer.
 * `telephone` is E.164 (spaces stripped) as schema.org expects. `areaServed`,
 * `availableLanguage` and a street address are omitted rather than guessed.
 *
 * `logo` IS NOW EMITTED — OQ-9 answered (2026-07-17). It is the full lockup, not the
 * monogram: Google renders this in the knowledge panel at a size where the wordmark
 * reads, and it comfortably clears the 112×112 minimum at 443×191. `absoluteUrl()`,
 * never a literal — F8 forbids the domain here, and the `@id` rule below is the same
 * rule: one origin, from `SITE.url`, or the build fails.
 *
 * ONE FIELD IS STILL OMITTED RATHER THAN GUESSED:
 * - `sameAs` — TODO(owner), OQ-9's other half. **Omitted entirely, never emitted
 *   empty:** an empty `sameAs` is a machine-readable claim that the company has no
 *   presence anywhere, which is a different and worse statement than saying nothing.
 */
/** Parses a display price like '₹1,000 / month' to '1000'. null if none. */
function priceValue(display: string | null): string | null {
  const digits = display?.replace(/[^0-9]/g, '') ?? '';
  return digits ? digits : null;
}

export function buildLocalBusinessSchema(): LocalBusinessSchema {
  const phone: string = SITE.phone;
  return {
    '@context': SCHEMA_CONTEXT,
    '@type': 'ProfessionalService',
    '@id': `${SITE.url}/#business`,
    name: SITE.name,
    url: SITE.url,
    image: absoluteUrl(SITE.ogImage),
    logo: absoluteUrl(BRAND.logo.src),
    description: SITE.description,
    email: SITE.email,
    ...(phone ? { telephone: phone.replace(/\s+/g, '') } : {}),
    priceRange: '₹₹',
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE.postal.locality,
      addressRegion: SITE.postal.region,
      postalCode: SITE.postal.postalCode,
      addressCountry: SITE.postal.country,
    },
    areaServed: SITE.areaServed,
    parentOrganization: { '@id': ORGANIZATION_ID },
  };
}

export function buildServiceSchema(input: {
  readonly name: string;
  readonly serviceType: string;
  readonly description: string;
  readonly path: string;
  readonly areaServed?: readonly string[];
  readonly price?: string | null;
}): ServiceSchema {
  const url = absoluteUrl(input.path);
  const price = priceValue(input.price ?? null);
  return {
    '@context': SCHEMA_CONTEXT,
    '@type': 'Service',
    '@id': `${url}#service`,
    name: input.name,
    serviceType: input.serviceType,
    description: input.description,
    url,
    provider: { '@id': `${SITE.url}/#business` },
    areaServed: input.areaServed ?? SITE.areaServed,
    ...(price
      ? {
          offers: {
            '@type': 'Offer',
            price,
            priceCurrency: 'INR',
            description: `Starting price: ${input.price}`,
          },
        }
      : {}),
  };
}

export function buildWebSiteSchema(): WebSiteSchema {
  return {
    '@context': SCHEMA_CONTEXT,
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    name: SITE.name,
    alternateName: ['indiesoft.in', 'IndieSoft India'],
    url: SITE.url,
    publisher: { '@id': ORGANIZATION_ID },
  };
}

function buildFounderCore(withContext: boolean): PersonSchema {
  const founderSameAs = [SITE.social.linkedin, SITE.social.github].filter(
    (url) => url.trim().length > 0,
  );
  return {
    ...(withContext ? { '@context': SCHEMA_CONTEXT } : {}),
    '@type': 'Person',
    '@id': `${SITE.url}/#founder`,
    name: founder.name,
    jobTitle: founder.role,
    url: absoluteUrl(`${ROUTES.about}#founder`),
    description: founder.intro[0],
    worksFor: { '@id': ORGANIZATION_ID },
    ...(founderSameAs.length > 0 ? { sameAs: founderSameAs } : {}),
  };
}

export function buildFounderSchema(): PersonSchema {
  return buildFounderCore(true);
}

export function buildOrganizationSchema(): OrganizationSchema {
  const phone: string = SITE.phone;
  return {
    '@context': SCHEMA_CONTEXT,
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: SITE.name,
    url: SITE.url,
    foundingDate: String(SITE.foundedYear),
    founder: buildFounderCore(false),
    logo: absoluteUrl(BRAND.logo.src),
    description: SITE.description,
    slogan: SITE.tagline,
    ...(SITE.social && Object.values(SITE.social).some((url) => url.trim().length > 0)
      ? { sameAs: Object.values(SITE.social).filter((url) => url.trim().length > 0) }
      : {}),
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: SITE.email,
        ...(phone ? { telephone: phone.replace(/\s+/g, '') } : {}),
      },
      {
        '@type': 'ContactPoint',
        contactType: 'human resources',
        email: SITE.hrEmail,
      },
    ],
  };
}

/**
 * §18.5: Print360 → 'Android' is SOURCED (CONTENT_DATABASE: "built for Android
 * devices"). Dairy360 and Nexora are **inferred** as 'Web' from "Multi-tenant" and
 * "builds SaaS products" — and §18.5 asks the owner to confirm before emitting.
 *
 * A `Record` keyed by slug rather than a guess with a fallback: a fallback would
 * silently give every future product a platform nobody confirmed. An absent key
 * means absent from the schema, which is the honest output.
 *
 * TODO(owner): confirm the platform for Dairy360 and Nexora, then add them here.
 */
const SOURCED_OPERATING_SYSTEM: Readonly<Record<string, string>> = {
  print360: 'Android',
  split360: 'Android, Web',
};

/**
 * PART5 (Product Detail): "JSON-LD: SoftwareApplication."
 *
 * `offers` / `aggregateRating` / `review` ARE PERMANENTLY ABSENT and this is the one
 * place in the codebase where that must never be relaxed. No pricing exists and no
 * ratings exist. §18.5: a fabricated `aggregateRating` is the single
 * highest-consequence honesty failure available here — a public, machine-readable,
 * Google-displayed lie about customer satisfaction. Do not add them to win a rich
 * result.
 *
 * `description` uses `summary`, which is CONTENT_DATABASE verbatim, rather than the
 * `description` field — which is TODO(owner) and absent on all three products. The
 * one-line summary is a true description of the product; the longer one would be
 * better and does not exist yet.
 */
export function buildSoftwareApplicationSchema(product: Product): SoftwareApplicationSchema {
  const operatingSystem = SOURCED_OPERATING_SYSTEM[product.slug];

  return {
    '@context': SCHEMA_CONTEXT,
    '@type': 'SoftwareApplication',
    '@id': `${absoluteUrl(`/products/${product.slug}`)}#software`,
    name: product.name,
    description: product.description ?? product.summary,
    url: absoluteUrl(`/products/${product.slug}`),
    applicationCategory: 'BusinessApplication',
    ...(operatingSystem !== undefined ? { operatingSystem } : {}),
    publisher: { '@id': ORGANIZATION_ID },
  };
}

/**
 * PART5 §FAQ: "Use FAQPage schema." PART6. Built from the SAME array the accordion
 * renders — one source, two renderers, no drift. That is the same property
 * `Breadcrumb` buys by emitting `BreadcrumbList` from its own `items`.
 *
 * THE RULE THAT MAKES THIS VALID, and it is easy to break from the other side:
 * **every answer must be in the DOM.** `FaqAccordion` uses native `<details>`, which
 * keeps collapsed answers in the document; a JS accordion that unmounted them would
 * leave this schema advertising questions whose answers Google cannot find. The page
 * would look identical. See faq-accordion.tsx.
 *
 * Returns `null` for an empty list rather than an empty `mainEntity`: an FAQPage with
 * no questions is not a degraded rich result, it is a malformed one, and Search
 * Console reports it as an error. The caller renders no `<script>` at all — the same
 * shape as `Organization.sameAs`, which is omitted rather than emitted empty.
 *
 * `text` carries the answer as authored. No HTML: schema.org permits limited markup
 * here, `content/faq.ts` contains none, and `serializeJsonLd` escapes what it must.
 */
export function buildFaqPageSchema(faqs: readonly FAQ[], id: string): FAQPageSchema | null {
  if (faqs.length === 0) return null;

  return {
    '@context': SCHEMA_CONTEXT,
    '@type': 'FAQPage',
    '@id': id,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
}

/**
 * PART5 §Blog; PART6. Emitted per article on `/blog/[slug]`.
 *
 * ═══ `author` POINTS AT THE ORGANIZATION, NOT A PERSON ═════════════════════════
 *
 * `types/json-ld.ts` types it as a `SchemaRef` with the reason on the field:
 * "→ Organization. **Avoids inventing a person.**" Schema.org permits an
 * organisation as an author, and §14.4.2 lists "Blog author identity (name + role)"
 * as an owner fact — so a `Person` here would be a machine-readable claim that a
 * named human wrote something.
 *
 * NOTE THE ASYMMETRY, because it looks like a bug and is not: the VISIBLE byline
 * (`PostMeta`) renders `post.author.name` and `.role`, which are required fields on
 * `BlogPost` and therefore owner-supplied before a post can exist at all. The schema
 * still refs the Organization. Both are honest: the page attributes the article to
 * the person who wrote it, and the structured data attributes it to the company that
 * published it. The schema is the conservative half.
 *
 * `image` IS REQUIRED BY THE TYPE and resolves to `SITE.ogImage` — `/opengraph-image`,
 * **which does not ship until Phase 9**. A post landing before then would emit an
 * image URL that 404s. That is not a reason to invent an image field on `BlogPost`;
 * it is a reason Phase 9 and the first article must not be separated. Recorded in
 * PROGRESS.md.
 *
 * `dateModified` is omitted rather than defaulted to `datePublished`. They mean
 * different things, and claiming an article was modified the day it was published —
 * when nobody has touched it — is a small, machine-readable, pointless untruth.
 */
/**
 * ═══ THE GUARD IS THE FEATURE. READ THIS BEFORE CHANGING THE SIGNATURE. ═══════
 *
 * Returns `null` for anything other than a `Verified` certificate, and the caller
 * renders no `<script>` at all — the `buildFaqPageSchema` shape, for a sharper
 * reason.
 *
 * `EducationalOccupationalCredential` is a MACHINE-READABLE ASSERTION THAT A
 * CREDENTIAL STANDS. Emitting it for a `Revoked` record would put Google's weight
 * behind a certificate the company has withdrawn — the exact failure `aggregateRating`
 * is banned for ("a public, machine-readable, Google-displayed lie"), aimed at the one
 * claim a forger most wants repeated. The visible page still renders, still says
 * `Revoked`, and still tells the truth; it simply does not hand a crawler a structured
 * claim to the contrary.
 *
 * `Expired` is included in the refusal deliberately. It is a weaker negative than
 * `Revoked` — nothing was withdrawn — but the schema has no vocabulary for "was valid,
 * now lapsed" that this codebase is willing to guess at (`validFor`/`expires` would
 * assert a lifetime the owner has not defined; see `types/json-ld.ts`). Between
 * asserting a lapsed credential is current and asserting nothing, silence is the only
 * honest option.
 *
 * So: the ONLY status that emits is the one that is true right now. Do not "simplify"
 * this to always return a schema and set some status field — schema.org has no such
 * field, which is why this is a guard and not a property.
 */
export function buildCertificateCredentialSchema(
  certificate: Certificate,
  verificationUrl: string,
): EducationalOccupationalCredentialSchema | null {
  if (certificate.status !== 'Verified') return null;

  return {
    '@context': SCHEMA_CONTEXT,
    '@type': 'EducationalOccupationalCredential',
    '@id': `${verificationUrl}#credential`,
    // The credential's name, not the recipient's. "Internship Certificate — React" is
    // what was earned; who earned it is on the page, deliberately not in the schema.
    name: `${certificate.certificateType} Certificate — ${certificate.program}`,
    /**
     * The record's own prose when it has some; otherwise a sentence COMPOSED FROM THE
     * RECORD'S OWN FIELDS.
     *
     * `description` became optional when the first production certificate showed the
     * artwork carries no such prose (see `types/certificate.ts`). Schema.org wants a
     * description, and the two dishonest ways to supply one were both available: write
     * a generic flattering sentence, or copy the artwork's fixed line ("the intern
     * demonstrated dedication…") — which is printed on every certificate and therefore
     * describes none of them.
     *
     * The fallback instead restates facts that are already in this same schema block:
     * the type, the technology and the programme. It adds no claim. That is the
     * distinction between generating text and inventing information.
     */
    description:
      certificate.description ??
      `${certificate.certificateType} certificate in ${certificate.technology}, awarded on completion of the ${certificate.program}.`,
    credentialCategory: 'Certificate',
    identifier: {
      '@type': 'PropertyValue',
      name: 'IndieSoft Certificate Number',
      value: certificate.certificateNumber,
    },
    dateCreated: certificate.issueDate,
    // `recognizedBy`, not `issuedBy`: schema.org does not define the latter on this
    // type, and inventing a property name emits a field no consumer reads.
    recognizedBy: { '@id': ORGANIZATION_ID },
    about: { '@type': 'DefinedTerm', name: certificate.technology },
    url: verificationUrl,
  };
}

/**
 * The verification page as an entity, bound to the credential it verifies.
 *
 * Returns `null` when the credential does not — they travel together or not at all.
 * A `WebPage` whose `mainEntity` points at an `@id` nothing emits is a dangling
 * reference, which is the precise defect that forced `buildOrganizationSchema` to ship
 * early in Phase 4 ("with no Organization emitted anywhere, that reference points at
 * an entity that does not exist"). One guard, both schemas, no dangling `@id`.
 */
export function buildCertificateWebPageSchema(
  certificate: Certificate,
  verificationUrl: string,
): WebPageSchema | null {
  if (certificate.status !== 'Verified') return null;

  return {
    '@context': SCHEMA_CONTEXT,
    '@type': 'WebPage',
    '@id': `${verificationUrl}#webpage`,
    name: `${certificate.studentName} — ${certificate.certificateType} Certificate`,
    description: `Verification record for IndieSoft certificate ${certificate.certificateNumber}.`,
    url: verificationUrl,
    mainEntity: { '@id': `${verificationUrl}#credential` },
    publisher: { '@id': ORGANIZATION_ID },
  };
}

export function buildBlogPostingSchema(post: BlogPost): BlogPostingSchema {
  const url = absoluteUrl(`/blog/${post.slug}`);

  return {
    '@context': SCHEMA_CONTEXT,
    '@type': 'BlogPosting',
    '@id': `${url}#post`,
    // The type caps this at ≤110 chars because Google truncates. The three launch
    // titles are all well inside it; a future one that is not should be shortened
    // here rather than silently cut by the SERP.
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    ...(post.updatedAt !== undefined ? { dateModified: post.updatedAt } : {}),
    author: { '@id': ORGANIZATION_ID },
    publisher: { '@id': ORGANIZATION_ID },
    image: absoluteUrl(SITE.ogImage),
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    articleSection: post.category,
  };
}
