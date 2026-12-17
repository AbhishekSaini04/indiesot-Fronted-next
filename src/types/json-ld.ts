/**
 * PART6: "Create reusable JsonLd component. … Use typed objects."
 *
 * Hand-written. `schema-dts` is rejected: PART9's first dependency question is
 * "Can this be built easily?" and for six narrow schemas the honest answer is yes.
 * schema-dts models the whole of schema.org in conditional types, which costs
 * compile time and error legibility to buy vocabulary we will never use.
 *
 * Every field below that is absent is absent ON PURPOSE. Read the comments before
 * adding one — several of these omissions are honesty-rule decisions, not gaps.
 */

import type { SchemaContext } from '@/constants/schema';

/** A cross-reference to another block's `@id`. One `<script>` per schema; no `@graph`. */
interface SchemaRef {
  readonly '@id': string;
}

export interface PostalAddressSchema {
  readonly '@type': 'PostalAddress';
  readonly addressLocality: string;
  readonly addressRegion?: string;
  readonly postalCode?: string;
  /** ISO 3166-1 alpha-2. */
  readonly addressCountry: string;
}

export interface PlaceSchema {
  readonly '@type': 'Place';
  readonly address: PostalAddressSchema;
}

export interface ContactPointSchema {
  readonly '@type': 'ContactPoint';
  readonly contactType: string;
  readonly email?: string;
  readonly telephone?: string;
  readonly areaServed?: string;
  readonly availableLanguage?: readonly string[];
}

export interface PersonSchema {
  readonly '@context'?: SchemaContext;
  readonly '@type': 'Person';
  /** `${SITE.url}/#founder` */
  readonly '@id': string;
  readonly name: string;
  readonly jobTitle: string;
  readonly url: string;
  readonly description?: string;
  readonly worksFor?: SchemaRef;
  readonly sameAs?: readonly string[];
}

export interface OrganizationSchema {
  readonly '@context': SchemaContext;
  readonly '@type': 'Organization';
  /** `${SITE.url}/#organization` */
  readonly '@id': string;
  readonly name: 'IndieSoft';
  /** Derived from `SITE.url`, which throws in production without a real domain. */
  readonly url: string;
  readonly foundingDate?: string;
  readonly founder?: PersonSchema | SchemaRef;
  /**
   * REQUIRED AGAIN — §18.2 restored, OQ-9 closed (owner-supplied 2026-07-17).
   *
   * This was optional for exactly one reason, recorded here at the time: no mark
   * existed, and typing it as required would have cost the ENTIRE schema on every
   * page rather than one rich-result enhancement — taking `publisher: { '@id': … }`
   * on SoftwareApplication down with it as a dangling reference. That was a decision
   * about an ABSENT ASSET, not about the schema, and the asset arrived.
   *
   * So it goes back to required, and the `?` does not come back "for flexibility":
   * required is what makes the compiler, rather than a reviewer, the thing that
   * notices if the logo is ever dropped from `buildOrganizationSchema()`.
   *
   * An absolute URL — `absoluteUrl(BRAND.logo.src)`, never a literal. Google fetches
   * it, and `/brand/` is crawlable (robots.ts disallows only `/dev/` and `/api/`).
   */
  readonly logo: string;
  readonly description: string;
  readonly slogan: string;
  /**
   * BLOCKED — OQ-9. Optional so it can be OMITTED, never emitted empty: an empty
   * `sameAs` is a machine-readable claim that the company has no presence anywhere.
   */
  readonly sameAs?: readonly string[];
  /** BLOCKED — OQ-5. Omit rather than invent `hello@indiesoft.…`. */
  readonly contactPoint?: readonly ContactPointSchema[];
}

export interface SoftwareApplicationSchema {
  readonly '@context': SchemaContext;
  readonly '@type': 'SoftwareApplication';
  /** `${SITE.url}/products/${slug}#software` */
  readonly '@id': string;
  readonly name: string;
  readonly description: string;
  readonly url: string;
  readonly applicationCategory: 'BusinessApplication';
  /**
   * OPTIONAL, reversing §18.2 — TODO(owner) for Dairy360 and Nexora.
   *
   * §18.5 is explicit: Print360 → 'Android' is SOURCED (CONTENT_DATABASE: "built for
   * Android devices"). Dairy360 → 'Web' and Nexora → 'Web' are **inferred** from
   * "Multi-tenant" and "builds SaaS products" — inference, not fact, and §18.5 asks
   * the owner to confirm the platform before emitting.
   *
   * So it is emitted for Print360 and omitted for the other two. Omitting a
   * recommended property is a weaker rich result; emitting a guessed one is a
   * machine-readable claim about what platform a product runs on.
   */
  readonly operatingSystem?: string;
  /** → Organization `@id`. */
  readonly publisher: SchemaRef;
  // offers / aggregateRating / review: DELIBERATELY ABSENT AND PERMANENTLY SO.
  // No pricing exists and no ratings exist. A fabricated aggregateRating is the
  // single highest-consequence honesty failure available in this codebase — a
  // public, machine-readable, Google-displayed lie about customer satisfaction.
  // Do not add them to win a rich result.
}

export interface BlogPostingSchema {
  readonly '@context': SchemaContext;
  readonly '@type': 'BlogPosting';
  readonly '@id': string;
  /** Keep ≤110 chars — Google truncates. */
  readonly headline: string;
  readonly description: string;
  /** ISO 8601. */
  readonly datePublished: string;
  readonly dateModified?: string;
  /** → Organization. Avoids inventing a person. */
  readonly author: SchemaRef;
  readonly publisher: SchemaRef;
  readonly image: string;
  readonly mainEntityOfPage: { readonly '@type': 'WebPage'; readonly '@id': string };
  readonly articleSection?: string;
}

/**
 * BLOCKED IN FULL — every required property is a real-world fact that appears in no
 * document: `datePosted`, `hiringOrganization` (needs a legal name), `jobLocation`
 * (needs an address), `title`, `description`.
 *
 * `directApply` MUST be false while the apply form is a mock. The schema advertises
 * a role into Google Jobs; `directApply: true` on a form that posts nowhere sends
 * real candidates into a black hole with Google's endorsement. The floor is false;
 * the goal is not emitting this schema at all until applications reach a human.
 */
export interface JobPostingSchema {
  readonly '@context': SchemaContext;
  readonly '@type': 'JobPosting';
  readonly '@id': string;
  readonly title: string;
  readonly description: string;
  readonly identifier: {
    readonly '@type': 'PropertyValue';
    readonly name: 'IndieSoft';
    readonly value: string;
  };
  readonly datePosted: string;
  readonly validThrough?: string;
  readonly employmentType?: string;
  readonly hiringOrganization: SchemaRef;
  readonly jobLocation?: PlaceSchema;
  readonly jobLocationType?: 'TELECOMMUTE';
  readonly directApply: boolean;
}

export interface FAQPageSchema {
  readonly '@context': SchemaContext;
  readonly '@type': 'FAQPage';
  readonly '@id': string;
  readonly mainEntity: readonly {
    readonly '@type': 'Question';
    readonly name: string;
    readonly acceptedAnswer: { readonly '@type': 'Answer'; readonly text: string };
  }[];
}

export interface BreadcrumbListSchema {
  readonly '@context': SchemaContext;
  readonly '@type': 'BreadcrumbList';
  readonly '@id': string;
  readonly itemListElement: readonly {
    readonly '@type': 'ListItem';
    readonly position: number;
    readonly name: string;
    /** Omitted on the final item only — Google permits exactly that and no more. */
    readonly item?: string;
  }[];
}

/**
 * PART5 (Certificate portal) — the credential a verification page is ABOUT.
 *
 * ═══ THIS IS THE SEVENTH NAME, AND PART6 DOES NOT LIST IT ═════════════════════
 *
 * The union below used to close with "The six PART6 names, and only those", and the
 * rule it stated is still right — it is the rule that keeps `WebSite` and
 * `SearchAction` out. This is not an exception to it; it is the case the rule does not
 * reach. PART6 enumerated the schemas for a MARKETING SITE and predates the
 * certificate portal entirely. `WebSite`/`SearchAction` were rejected because there is
 * no site search — the entity did not exist. Here the entity is the entire product of
 * the page.
 *
 * The test the rule actually encodes is "does this schema describe something that
 * exists?", and MASTER_PROMPT's "Do not invent extra pages" is what it enforces. A
 * credential page emitting credential schema invents nothing.
 *
 * ═══ THREE THINGS THIS TYPE DELIBERATELY CANNOT SAY ═══════════════════════════
 *
 * 1. **No recipient.** There is no `Person` here and none may be added. schema.org
 *    models this as `Person.hasCredential`, which would publish a named individual as
 *    machine-harvestable structured data — a step beyond displaying their name on the
 *    page they asked to be verifiable. `BlogPostingSchema.author` already set this
 *    precedent: it points at the Organization because the type "avoids inventing a
 *    person". Here the person is real, which makes the restraint about privacy rather
 *    than honesty, but the answer is the same.
 * 2. **No `educationalLevel`, no `competencyRequired`.** Both are real schema.org
 *    properties and both are facts about a curriculum that no document states.
 * 3. **No validity window.** `validFor`/`expires` would assert a lifetime the owner
 *    has not defined. `Expired` is a status a human sets, not a date this schema
 *    computes.
 *
 * ═══ IT IS ONLY EVER EMITTED FOR A `Verified` RECORD ══════════════════════════
 *
 * Enforced in `lib/json-ld.ts`, not here — a type cannot express "only when the status
 * is X". Emitting this for a revoked certificate would be a machine-readable assertion
 * that a withdrawn credential still stands: the `aggregateRating` failure, aimed at
 * the one claim a forger most wants Google to repeat.
 */
export interface EducationalOccupationalCredentialSchema {
  readonly '@context': SchemaContext;
  readonly '@type': 'EducationalOccupationalCredential';
  /** `${verificationUrl}#credential` */
  readonly '@id': string;
  readonly name: string;
  readonly description: string;
  /** schema.org's own vocabulary for the kind of credential. */
  readonly credentialCategory: 'Certificate';
  /** The printed certificate number — the credential's public identifier. */
  readonly identifier: {
    readonly '@type': 'PropertyValue';
    readonly name: 'IndieSoft Certificate Number';
    readonly value: string;
  };
  /** ISO 8601 — the issue date, from the record. */
  readonly dateCreated: string;
  /** → Organization `@id`. The company that issued and stands behind it. */
  readonly recognizedBy: SchemaRef;
  /** The subject area, as printed. `DefinedTerm` rather than a bare string. */
  readonly about: { readonly '@type': 'DefinedTerm'; readonly name: string };
  /** The canonical verification URL — `absoluteUrl()`, never a literal (F8). */
  readonly url: string;
}

/**
 * PART5 (Certificate portal) — the verification page itself.
 *
 * The eighth name, on the same reasoning as the seventh. It exists to bind the page to
 * the credential via `mainEntity`, which is what tells a crawler that this URL is the
 * authoritative statement about that certificate rather than a page mentioning one.
 * Without it the credential floats: correct, and unattached to the address the QR code
 * on the physical certificate points at.
 *
 * `WebPage` appears elsewhere in this file only as an inline literal inside
 * `BlogPostingSchema.mainEntityOfPage` — the inverse relation. This is the standalone
 * form and it is emitted on certificate pages only. Do NOT start decorating other
 * routes with it: every other page on this site is adequately described by the schema
 * it already emits, and a `WebPage` per route is exactly the "schema for schema's
 * sake" the union's closure exists to prevent.
 */
export interface WebPageSchema {
  readonly '@context': SchemaContext;
  readonly '@type': 'WebPage';
  readonly '@id': string;
  readonly name: string;
  readonly description: string;
  readonly url: string;
  /** → the credential this page verifies. */
  readonly mainEntity: SchemaRef;
  /** → Organization `@id`. */
  readonly publisher: SchemaRef;
}

/**
 * PART6's six names, plus the two the certificate portal's own subject required.
 *
 * The closure rule stands and is worth restating, because it has now been widened
 * once and that is exactly when a rule gets forgotten: **do NOT add `WebSite` or
 * `SearchAction`.** Neither is listed, there is still no site search, and
 * MASTER_PROMPT's "Do not invent extra pages" applies to schema with equal force. The
 * two additions above are not precedent for decorating the site with vocabulary — they
 * are the schema for an entity that exists and that nothing else could describe. If
 * the next addition cannot say that sentence about itself, it does not belong here.
 */

/** The local-search entity: what Google Maps and "near me" results read. */
export interface LocalBusinessSchema {
  readonly '@context': SchemaContext;
  readonly '@type': 'ProfessionalService';
  readonly '@id': string;
  readonly name: string;
  readonly url: string;
  readonly image: string;
  readonly logo: string;
  readonly description: string;
  readonly email: string;
  readonly telephone?: string;
  readonly priceRange: string;
  readonly address: PostalAddressSchema;
  readonly areaServed: readonly string[];
  readonly parentOrganization: { readonly '@id': string };
}

export interface ServiceSchema {
  readonly '@context': SchemaContext;
  readonly '@type': 'Service';
  readonly '@id': string;
  readonly name: string;
  readonly serviceType: string;
  readonly description: string;
  readonly url: string;
  readonly provider: { readonly '@id': string };
  readonly areaServed: readonly string[];
  readonly offers?: {
    readonly '@type': 'Offer';
    readonly price: string;
    readonly priceCurrency: 'INR';
    readonly description: string;
  };
}

export interface WebSiteSchema {
  readonly '@context': SchemaContext;
  readonly '@type': 'WebSite';
  readonly '@id': string;
  readonly name: string;
  readonly alternateName?: readonly string[];
  readonly url: string;
  readonly publisher: SchemaRef;
}

export type JsonLdSchema =
  | LocalBusinessSchema
  | ServiceSchema
  | OrganizationSchema
  | PersonSchema
  | SoftwareApplicationSchema
  | BlogPostingSchema
  | JobPostingSchema
  | FAQPageSchema
  | BreadcrumbListSchema
  | EducationalOccupationalCredentialSchema
  | WebPageSchema
  | WebSiteSchema;
