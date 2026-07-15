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
 */
export const mockContactRepository: ContactRepository = {
  submit: async () => ({
    ok: true,
    message: 'Thanks for reaching out. We will reply within two business days.',
  }),
};
