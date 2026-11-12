import type { LucideIcon } from 'lucide-react';

/**
 * A Lucide icon component.
 *
 * The type inventory calls this `IconName` and implies a string union of icon
 * names. That is not derivable: lucide-react 1.24.0 exports neither a name union
 * nor an `icons` map, and hand-maintaining a name -> component record would import
 * every icon in the pack, defeating the per-icon tree-shaking the dependency
 * ledger depends on ("only imported icons ship"). Content therefore imports the
 * icon component it wants directly from lucide-react and stores the reference.
 *
 * PART2 (Icons): "Lucide only. Consistent stroke width. Do not mix icon packs."
 */
export type Icon = LucideIcon;

/** PART4 (Button). */
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'link';

export interface CallToAction {
  readonly label: string;
  /**
   * Deliberately `string` rather than `Route`: it must accept anchor targets such
   * as `/careers#internships`. Dead links are prevented at render time by the
   * live-target set in `src/content/cta.ts`, not by this type.
   */
  readonly href: string;
  readonly variant?: ButtonVariant;
}

/** PART5 (Development Process); PART4 (Timeline). */
export interface ProcessStep {
  readonly step: number;
  readonly title: string;
  readonly description: string;
  readonly icon: Icon;
}

export interface Principle {
  readonly title: string;
  readonly description: string;
  readonly icon: Icon;
}

export interface SocialLink {
  readonly label: string;
  readonly href: string;
  /** Optional: without one, the link renders as its label. */
  readonly icon?: Icon;
}

export interface UseCase {
  readonly title: string;
  readonly description: string;
}

export interface LegalPage {
  /** Closed — PART1 (Route Map) lists exactly two legal routes. */
  readonly slug: 'privacy' | 'terms';
  readonly title: string;
  /** ISO 8601. "Last updated" is mandatory on legal pages. */
  readonly updatedAt: string;
  readonly body: string;
}

export interface ArchitectureNode {
  readonly id: string;
  readonly label: string;
  readonly description: string;
}

/**
 * PRODUCT_DESIGN_GUIDELINES (Technical Architecture): Client -> API -> Business
 * Layer -> Database. Rendered as code-built SVG/CSS, never external artwork.
 *
 * Shared rather than nested under `Product` because the homepage signature
 * ecosystem visualization (PART3, Signature Element) renders the same shape.
 */
export interface ArchitectureDiagram {
  readonly caption: string;
  readonly nodes: readonly ArchitectureNode[];
}

/** Generic page of results. Reserved for the future API client (PART13). */
export interface Paginated<T> {
  readonly items: readonly T[];
  readonly page: number;
  readonly limit: number;
  readonly total: number;
}

/** PART2 (Error Handling): "Prepare components for Loading / Empty / Error / Success." */
export type AsyncState = 'idle' | 'loading' | 'success' | 'error';
