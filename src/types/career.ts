import type { Icon, Principle, ProcessStep } from '@/types/common';

/**
 * [ENGINEERING DECISION] — closed, but unlike `ProductStatus` no document blesses
 * it. The four members are the standard Schema.org `employmentType` values, and
 * the union is closed because JobPosting JSON-LD needs a bounded mapping. Widen
 * it if the owner names a fifth arrangement.
 *
 * 'Internship' is present because PART5 (Careers) mandates an Internships section.
 */
export type EmploymentType = 'Full-time' | 'Part-time' | 'Internship' | 'Contract';

/**
 * The seven content fields are PART5 (Career Detail) verbatim.
 *
 * Every value that would populate the open-roles list is [OWNER INPUT REQUIRED].
 * An empty array is a valid, shippable v1 state and must render the empty state,
 * not crash.
 */
export interface Career {
  readonly slug: string;
  readonly title: string;
  readonly type: EmploymentType;
  readonly location: string;
  readonly overview: string;
  readonly responsibilities: readonly string[];
  readonly requirements: readonly string[];
  readonly preferredSkills: readonly string[];
  readonly stack: readonly string[];
  readonly process: readonly ProcessStep[];
  /** ISO 8601 — required by the JobPosting schema's `datePosted`. */
  readonly postedAt: string;
}

export interface CareersPage {
  readonly headline: string;
  readonly description: string;
  readonly culture: readonly Principle[];
  /** The `#internships` anchor section. */
  readonly internships: string;
}

export interface Benefit {
  readonly title: string;
  readonly description: string;
  readonly icon: Icon;
}
