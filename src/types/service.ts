import type { CallToAction, Icon } from '@/types/common';

/**
 * The five content fields are PART5 (Services Page) verbatim: Overview /
 * Capabilities / Typical Deliverables / Technologies / CTA.
 *
 * PART1's nine service names and CONTENT_DATABASE's eight land inside
 * `capabilities` — a hierarchy, not a conflict.
 */
/**
 * WHAT THE HOMEPAGE'S SERVICES SECTION NEEDS — the same listing/detail split as
 * `ProductSummary`, and for the same reason.
 *
 * §11.2 renders `AlternatingSections items={serviceGroups}` on the homepage, which
 * needs a title, a body and bullets. All three are available: §14.3.5 gives the six
 * `id`/`name`/`capabilities` sets verbatim, and `overview` is write-fresh prose
 * about how we work (§14.4.1's test — it explains the service, it asserts nothing
 * checkable).
 *
 * `technologies` is what forced the split, and it is worth naming: a per-group
 * technology list is a **checkable claim about IndieSoft's stack**, and §14.3.10
 * establishes that the stack is unconfirmed — that is the same fact that makes the
 * "Why We Chose PostgreSQL + Prisma" blog post unwriteable. `deliverables` is
 * likewise unstated by any document.
 */
export interface ServiceGroupSummary {
  /** Anchor target. PART5: "Anchor navigation." Plain <a href="#id">, zero JS. */
  readonly id: string;
  readonly name: string;
  /** PART11: outcomes, not technologies. */
  readonly overview: string;
  readonly capabilities: readonly string[];
  readonly icon: Icon;
}

/**
 * The `/services` page record (Phase 5). The five content fields are PART5
 * verbatim: Overview / Capabilities / Typical Deliverables / Technologies / CTA.
 *
 * `deliverables` and `technologies` are [OWNER INPUT REQUIRED], which is why
 * `src/content/services.ts` exports `serviceSummaries` (populated, six) and
 * `serviceGroups` (empty).
 */
export interface ServiceGroup extends ServiceGroupSummary {
  /** PART5: "Typical Deliverables". */
  readonly deliverables: readonly string[];
  /** PART11: "Technologies belong in a separate section." */
  readonly technologies: readonly string[];
  readonly cta: CallToAction;
}

/** PART5 (Services): "Industries section at bottom." */
export interface Industry {
  readonly name: string;
  readonly description: string;
}
