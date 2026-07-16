import type { ContactRepository } from '@/types/repositories';

/**
 * The deliberate exception to the `server-only` rule: this module imports NO
 * content, so the contact form (a client component) can call it directly without
 * dragging the content layer into the browser bundle.
 *
 * Do not add a content import here. If this file ever needs one, it needs a Server
 * Action instead.
 *
 * PART6 mandates a mock async action for v1 — no endpoint is built. Phase 7 wires
 * the form to this method; validation lives in `lib/validation.ts` and runs before
 * the call.
 *
 * ═══ THE MESSAGE PROMISED A REPLY TIME UNTIL PHASE 7, AND SHOULD NOT HAVE ══════
 *
 * It read "We will reply within two business days." That is a **commitment**, not
 * microcopy: a response time is contact information, it is OQ-5, and no document
 * states one. It was written in Phase 0 and was invisible for six phases because no
 * form existed to render it — the moment `/contact` shipped, an invented SLA would
 * have gone on screen. A reminder that content can ship before its surface does, and
 * that the gates cannot see copy at all.
 *
 * What it says now is true of a mock: the message was received by the page. It does
 * NOT say "sent", "delivered" or when anyone will reply, because
 * **this method persists nothing** — there is no endpoint, no inbox, no recipient.
 *
 * That honesty has a floor, and it is a launch decision rather than an engineering
 * one: a form that drops messages should not be the only contact channel on a
 * contact page. Answer OQ-5, then this returns a real promise. See PROGRESS.md.
 */
export const mockContactRepository: ContactRepository = {
  submit: async () => ({
    ok: true,
    message: 'Thanks — we have your message and we will get back to you.',
  }),
};
