import type { ContactContent } from '@/types/company';
import type { ContactBudget, ContactSubject } from '@/types/forms';

/**
 * PART5 §Contact: "Select: Sales / Support / Careers / General." Four, in that order.
 *
 * Exported separately because `ContactForm` takes `subjects` as a prop (§11.7) and
 * the type is already closed — `ContactSubject` in `types/forms.ts`. The `satisfies`
 * is what makes a fifth subject a build error rather than a dropdown entry the
 * submission type cannot carry.
 */
export const contactSubjects = [
  'Business software product',
  'Business website',
  'Web app or custom software',
  'Mobile app',
  'Fix or improve existing software',
  'Monthly support',
  'Something else',
] as const satisfies readonly ContactSubject[];

export const contactBudgets = [
  'Under ₹25,000',
  '₹25,000 – ₹75,000',
  '₹75,000 – ₹2,00,000',
  'Above ₹2,00,000',
  'Not sure yet',
] as const satisfies readonly ContactBudget[];

/**
 * `/contact` — PART5 §Contact.
 *
 * `headline` and `description` are CONTENT_DATABASE VERBATIM (§14.3.11).
 *
 * ═══ EMAIL AND PHONE NOW LIVE — IN `SITE`, NOT HERE (OQ-5, 2026-07-16) ══════════
 *
 * §11.7 draws contact info beside the form, and for seven phases it stayed empty
 * because no email, phone or address existed in any document. The owner has now
 * supplied an **email and phone**. They are **not** in this file: `content/*` cannot
 * import `lib/` (lint rule F3), and the values belong to the single source of truth,
 * `SITE`. The contact page reads `SITE.email` / `SITE.phone` for its `mailto:` /
 * `tel:` block, the footer reads the same, and `Organization.contactPoint` too — so
 * the fact lives once and cannot drift.
 *
 * `ContactContent.details` therefore carries no email/phone here. It remains typed
 * for the two values STILL open under OQ-5 — a street `address` and a `responseTime`
 * — which are owner-blocked (a guessed address bounces; a reply time is a commitment,
 * not copy). Neither is invented.
 */
export const contact: ContactContent = {
  headline: 'Tell us what you need built.',
  description:
    'A few lines are enough. We reply with questions or a time for a free call, and you get a written quote before any work starts.',
  subjects: contactSubjects,

  // details: email/phone come from SITE (see header). `address` and `responseTime`
  // remain TODO(owner) — the open half of OQ-5. Do not populate from inference.
};
