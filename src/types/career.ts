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

/**
 * The `/careers` landing copy. PART5 §Careers names five sections; this type carries
 * the three that are writeable.
 *
 * `hiringProcess` and `benefits` are ABSENT rather than optional, and the difference
 * is deliberate. §14.4.2 assigns both to the owner outright ("Hiring process steps",
 * "Employee benefits") — they are not prose we could write badly, they are facts we
 * do not have. An optional field would invite a future author to fill it from
 * imagination; no field at all makes them add the slot deliberately, with this
 * comment in front of them. `internships` is optional rather than absent because the
 * SECTION ships today (its anchor is load-bearing — see `content/cta.ts`) and only
 * its prose is missing.
 */
export interface CareersPage {
  readonly headline: string;
  readonly description: string;
  /**
   * PART5 §Careers "Life at IndieSoft" — editorial prose, one entry per paragraph.
   *
   * §14.4.1 marks this WRITE FRESH but **conditionally**: "culture prose is honest
   * only if it describes a team that exists at the stated size". So it states no
   * size beyond "small", which `content/cta.ts` already shipped in Phase 3, and no
   * benefit, policy or headcount.
   */
  readonly life: readonly string[];
  readonly culture: readonly Principle[];
  /**
   * The `#internships` anchor section's prose.
   *
   * [OWNER INPUT REQUIRED] — §14.4.2: "Internship programme terms". Whether a
   * programme runs, when, and on what terms are facts about the company. The section
   * renders its heading and its empty state without this; it renders prose only when
   * the owner supplies some.
   */
  readonly internships?: string;
}

export interface Benefit {
  readonly title: string;
  readonly description: string;
  readonly icon: Icon;
}
