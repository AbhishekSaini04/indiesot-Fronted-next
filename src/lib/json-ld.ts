import { SCHEMA_CONTEXT } from '@/constants/schema';
import { SITE } from '@/lib/site';
import { absoluteUrl } from '@/lib/url';
import type { OrganizationSchema, SoftwareApplicationSchema } from '@/types/json-ld';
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
 * THREE FIELDS ARE OMITTED RATHER THAN GUESSED:
 * - `logo` — TODO(owner), OQ-9. No mark asset exists in any form.
 * - `sameAs` — TODO(owner), OQ-9. **Omitted entirely, never emitted empty:** an
 *   empty `sameAs` is a machine-readable claim that the company has no presence
 *   anywhere, which is a different and worse statement than saying nothing.
 * - `contactPoint` — TODO(owner), OQ-5. No document contains an email, a phone
 *   number, a city or a country. Do not invent `hello@indiesoft.…`.
 */
export function buildOrganizationSchema(): OrganizationSchema {
  return {
    '@context': SCHEMA_CONTEXT,
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    slogan: SITE.tagline,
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
