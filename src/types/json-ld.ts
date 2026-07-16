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

export interface OrganizationSchema {
  readonly '@context': SchemaContext;
  readonly '@type': 'Organization';
  /** `${SITE.url}/#organization` */
  readonly '@id': string;
  readonly name: 'IndieSoft';
  /** Derived from `SITE.url`, which throws in production without a real domain. */
  readonly url: string;
  /**
   * OPTIONAL, reversing §18.2 — TODO(owner), OQ-9.
   *
   * schema.org does not require `logo` on Organization; Google's rich result wants
   * one. Omitting it costs a rich-result enhancement. Typing it as required cost
   * the ENTIRE schema, on every page of the site, because one asset does not exist
   * — and it made `publisher: { '@id': … }` on SoftwareApplication a dangling
   * reference to an entity nothing defined. An incomplete Organization is a
   * degraded rich result; a missing one is no entity at all. Omit, do not invent a
   * URL to an asset that isn't there.
   */
  readonly logo?: string;
  readonly description: string;
  readonly slogan: 'Crafting Digital Excellence';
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
 * The six PART6 names, and only those. Do NOT add `WebSite` or `SearchAction`:
 * neither is listed, there is no site search, and MASTER_PROMPT's "Do not invent
 * extra pages" applies to schema with equal force.
 */
export type JsonLdSchema =
  | OrganizationSchema
  | SoftwareApplicationSchema
  | BlogPostingSchema
  | JobPostingSchema
  | FAQPageSchema
  | BreadcrumbListSchema;
