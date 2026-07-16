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
   * A number, not a formatted string: the footer composes the notice from a Server
   * Component, where the closing year is a build-time value rather than content.
   * `0` means not yet configured and is never rendered — see `types/site.ts`.
   *
   * Do NOT `export const revalidate` to keep it fresh — that is a route-segment
   * config, and exporting it from app/layout.tsx applies ISR site-wide.
   *
   * TODO(owner) — OQ-5.
   */
  readonly foundedYear: number;
  /** [OWNER INPUT REQUIRED] */
  readonly contact: ContactDetails;
  /** [OWNER INPUT REQUIRED] */
  readonly social: readonly SocialLink[];
}
