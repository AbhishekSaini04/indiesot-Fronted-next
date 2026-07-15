import type { Principle, SocialLink } from '@/types/common';

export interface ContactDetails {
  /** [OWNER INPUT REQUIRED] */
  readonly email: string;
  readonly phone?: string;
  readonly address?: string;
}

export interface Company {
  readonly name: string;
  readonly tagline: string;
  readonly mission: string;
  readonly vision: string;
  /** PART5 (Why IndieSoft) — the six. */
  readonly principles: readonly Principle[];
  /**
   * A number, not a formatted string: the footer renders
   * `© {foundedYear}–{buildYear}` from a Server Component, where the second year
   * is a build-time value rather than content.
   *
   * Do NOT `export const revalidate` to keep it fresh — that is a route-segment
   * config, and exporting it from app/layout.tsx applies ISR site-wide.
   *
   * [OWNER INPUT REQUIRED]
   */
  readonly foundedYear: number;
  /** [OWNER INPUT REQUIRED] */
  readonly contact: ContactDetails;
  /** [OWNER INPUT REQUIRED] */
  readonly social: readonly SocialLink[];
}
