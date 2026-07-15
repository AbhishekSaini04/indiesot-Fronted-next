/**
 * The JSON-LD vocabulary IRI.
 *
 * THE ONE PLACE THIS STRING IS ALLOWED TO EXIST, and the reason is lint rule F8:
 * "never hardcode a domain. Use absoluteUrl() from @/lib/url."
 *
 * F8 is right in general and wrong here. It exists to stop the PRODUCTION DOMAIN
 * being baked into the source — canonicals, OG URLs and schema `@id`s must all
 * derive from `SITE.url`, so that one unanswered question (OQ-4) has exactly one
 * answer site. `https://schema.org` is not that: it is a fixed vocabulary
 * identifier defined by the JSON-LD specification, it is not ours, it never
 * resolves against our host, and `absoluteUrl()` applied to it would produce
 * nonsense.
 *
 * So the exemption is granted once, here, with the reason attached — rather than as
 * three scattered disable comments that each look like someone silencing a rule they
 * found inconvenient. Everything that needs the IRI imports it from this module.
 *
 * `constants/`, not `lib/`: this is pure data with no domain coupling, and
 * `src/types` is permitted to import `@/constants` (F1 forbids content, lib,
 * components, hooks and utils — not constants).
 */
// eslint-disable-next-line no-restricted-syntax -- see above: the JSON-LD vocabulary IRI, not our domain.
export const SCHEMA_CONTEXT = 'https://schema.org';

export type SchemaContext = typeof SCHEMA_CONTEXT;
