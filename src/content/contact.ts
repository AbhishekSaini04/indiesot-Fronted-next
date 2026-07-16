import type { ContactContent } from '@/types/company';
import type { ContactSubject } from '@/types/forms';

/**
 * PART5 §Contact: "Select: Sales / Support / Careers / General." Four, in that order.
 *
 * Exported separately because `ContactForm` takes `subjects` as a prop (§11.7) and
 * the type is already closed — `ContactSubject` in `types/forms.ts`. The `satisfies`
 * is what makes a fifth subject a build error rather than a dropdown entry the
 * submission type cannot carry.
 */
export const contactSubjects = [
  'Sales',
  'Support',
  'Careers',
  'General',
] as const satisfies readonly ContactSubject[];

/**
 * `/contact` — PART5 §Contact.
 *
 * `headline` and `description` are CONTENT_DATABASE VERBATIM (§14.3.11).
 *
 * ═══ `details` IS ABSENT, AND IT IS THE MOST IMPORTANT THING ON THIS PAGE ═══════
 *
 * §11.7, verbatim: "`/contact` is the only route where a contact address is
 * unavoidable, and **no document contains one**."
 *
 * Email, phone, address and response time are all OQ-5 and all unanswered. So the
 * two-column split §11.7 draws — contact info beside the form — renders as one
 * column. There is no honest alternative:
 *
 * - A plausible `hello@`-style address on a guessed domain is still a guess at a
 *   real, checkable, publishable fact. A visitor who mails it gets a bounce, and
 *   the bounce is our fault.
 * - A country or city inferred from the products' domain is inference, not a
 *   stated fact.
 * - A reply-time promise is a COMMITMENT. One shipped once, by accident, in
 *   `contact.mock.ts`'s success message — written in Phase 0 and invisible until
 *   Phase 7 built a form to render it. Corrected there.
 *
 * NONE OF THE THREE IS SPELLED OUT ABOVE, deliberately. Phase 5 learned that naming
 * a forbidden thing in a comment has consequences — prose there compiled a Tailwind
 * utility into production CSS. The milder version applies here: a literal address in
 * a comment hardcodes a domain (F8) and puts a false positive in the
 * invented-contact-info grep, which is the one audit protecting this route.
 *
 * **A form is not a contact method.** It is the only channel this route currently
 * offers, and `contactRepository.submit()` is a mock that persists nothing (PART6
 * mandates a mock for v1; IMPLEMENTATION_ORDER Phase 7 asks for a "Mock submission
 * flow"). So today this page cannot actually put anyone in touch with anyone.
 *
 * **That is a launch decision, not an engineering one — see PROGRESS.md.** The route
 * is correct and it works; what it lacks is a destination. Answer OQ-5 and populate
 * `details`; the info column appears with no code change.
 */
export const contact: ContactContent = {
  headline: "Let's build something meaningful.",
  description: "Tell us about your goals and we'll review your requirements.",
  subjects: contactSubjects,

  // details: TODO(owner) — OQ-5. email · phone · address · responseTime.
  // Do not populate any of these from inference. See the header.
};
