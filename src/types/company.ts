import type { Principle, SocialLink } from '@/types/common';
import type { AlternatingItem } from '@/types/marketing';
import type { ContactSubject } from '@/types/forms';

export interface ContactDetails {
  /**
   * The canonical `email`/`phone` are `SITE.email` / `SITE.phone` (OQ-5, supplied
   * 2026-07-16) — the single source of truth that the contact page, footer and
   * Organization JSON-LD read, because `content/*` may not import `lib/` (F3). These
   * fields exist on the type for completeness / a future `company` record; live
   * rendering does not read email/phone from here.
   */
  readonly email: string;
  readonly phone?: string;
  /** [OWNER INPUT REQUIRED] — the open half of OQ-5. A guessed address bounces. */
  readonly address?: string;
  /**
   * "We reply within N days." [OWNER INPUT REQUIRED] — OQ-5, still open.
   *
   * A response time is a COMMITMENT, not copy. It shipped once by accident:
   * `contact.mock.ts`'s success message promised "within two business days" from
   * Phase 0, invisible until Phase 7 put a form on screen to render it. Corrected
   * there. None has been supplied, so none is shown.
   */
  readonly responseTime?: string;
}

/**
 * PART5 §Contact. `/contact`'s copy and its form's subject list.
 *
 * `details` IS OPTIONAL AND ABSENT, and that is the defining fact about this route.
 * §11.7: "`/contact` is the only route where a contact address is unavoidable, and
 * **no document contains one**." Email, phone, address and response time are all
 * OQ-5. The two-column split §11.7 draws — contact info beside the form — renders as
 * one column until the owner answers, because the alternative is inventing the one
 * thing a contact page exists to publish.
 */
export interface ContactContent {
  readonly headline: string;
  readonly description: string;
  /** PART5: "Select: Sales / Support / Careers / General." */
  readonly subjects: readonly ContactSubject[];
  /** [OWNER INPUT REQUIRED] — OQ-5. See above. */
  readonly details?: ContactDetails;
}

/**
 * PART5 §About names eight sections. This type carries six of them.
 *
 * `story` and `openSource` are OPTIONAL because §14.4.2 assigns both to the owner by
 * name — "Company story / founding narrative" and "Open-source repositories (or
 * 'none yet')". They are optional rather than absent (the shape `CareersPage` uses
 * for benefits) because both are genuinely PENDING rather than unknowable: the owner
 * has the answer, and for Open Source "nothing yet" is itself a legitimate answer
 * that removes the section (§11.7).
 *
 * `principles` is NOT here. PART5 §About's "Engineering Principles" and PART5 §Why
 * IndieSoft's six are the same six — `content/company.ts` already exports them and
 * `/about` reuses that array. A second copy is how the homepage and `/about` start
 * disagreeing about what we believe.
 *
 * `mission` and `vision` are CONTENT_DATABASE verbatim (§14.3.1) and required — the
 * only two facts on this page that were supplied rather than written.
 */
export interface AboutContent {
  readonly mission: string;
  readonly vision: string;
  /** [OWNER INPUT REQUIRED] — §14.4.2. History, not approach. One entry per paragraph. */
  readonly story?: readonly string[];
  /** PART5 §About "How We Build". §14.4.1: write fresh — "Approach, not history". */
  readonly howWeBuild: readonly AlternatingItem[];
  /** PART5 §About "Future Direction". Write fresh; no dates, no roadmap promises. */
  readonly futureDirection: readonly string[];
  /** [OWNER INPUT REQUIRED] — §14.4.2. "Nothing yet" removes the section. */
  readonly openSource?: readonly string[];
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
