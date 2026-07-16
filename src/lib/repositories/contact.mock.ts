import { SITE } from '@/lib/site';
import type { ContactRepository } from '@/types/repositories';

/**
 * The deliberate exception to the `server-only` rule: this module imports NO
 * **content**, so the contact form (a client component) can call it directly without
 * dragging the content layer into the browser bundle. `SITE` (config, not content —
 * `lib/site.ts` imports only `@/types`) is safe to import for exactly this reason.
 *
 * Do not add a **content** import here. If this file ever needs one, it needs a
 * Server Action instead.
 *
 * PART6 mandates a mock async action for v1 — no endpoint is built. Phase 7 wires
 * the form to this method; validation lives in `lib/validation.ts` and runs before
 * the call.
 *
 * ═══ THE MESSAGE NOW POINTS AT A REAL CHANNEL (OQ-5 answered 2026-07-16) ═══════
 *
 * **This method persists nothing** — no endpoint, no inbox, no recipient — so the
 * form is a convenience, not the destination. Now that an official email exists, the
 * success message names it as the channel that actually reaches someone. It still
 * does NOT promise a response time: that is a commitment, not microcopy, and none was
 * supplied. `SITE.email` is the single source, so this cannot drift from the contact
 * page and footer.
 *
 * (It once read "We will reply within two business days" — an invented SLA that
 * shipped in Phase 0 and was invisible for six phases because no form rendered it.
 * The reminder stands: content can ship before its surface, and the gates cannot see
 * copy.)
 */
export const mockContactRepository: ContactRepository = {
  submit: async () => ({
    ok: true,
    message: `Thanks — we have your message. You can also reach us directly at ${SITE.email}.`,
  }),
};
