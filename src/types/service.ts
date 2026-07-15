import type { CallToAction, Icon } from '@/types/common';

/**
 * The five content fields are PART5 (Services Page) verbatim: Overview /
 * Capabilities / Typical Deliverables / Technologies / CTA.
 *
 * PART1's nine service names and CONTENT_DATABASE's eight land inside
 * `capabilities` — a hierarchy, not a conflict.
 */
export interface ServiceGroup {
  /** Anchor target. PART5: "Anchor navigation." Plain <a href="#id">, zero JS. */
  readonly id: string;
  readonly name: string;
  /** PART11: outcomes, not technologies. */
  readonly overview: string;
  readonly capabilities: readonly string[];
  /** PART5: "Typical Deliverables". */
  readonly deliverables: readonly string[];
  /** PART11: "Technologies belong in a separate section." */
  readonly technologies: readonly string[];
  readonly cta: CallToAction;
  readonly icon: Icon;
}

/** PART5 (Services): "Industries section at bottom." */
export interface Industry {
  readonly name: string;
  readonly description: string;
}
