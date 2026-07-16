'use client';

import { useId, useState, useTransition } from 'react';

import { FormField } from '@/components/forms/form-field';
import { Input } from '@/components/forms/input';
import { Textarea } from '@/components/forms/textarea';
import { Button } from '@/components/ui/button';
import { submitApplication } from '@/lib/actions/careers';
import { errorFor, validateApplication } from '@/lib/validation';
import type { ApplicationSubmission, SubmissionResult } from '@/types/forms';

export interface ApplyFormProps {
  /** PART13's contract: apply by `:slug`. There is no `jobId` — see `types/forms.ts`. */
  readonly jobSlug: string;
}

/**
 * PART5 §Career Detail: "Apply Form". IMPLEMENTATION_ORDER Phase 6: "Mock
 * application form". §12.9. **CLIENT COMPONENT** — the first route-specific one since
 * Phase 2, and it comes out of the 9-slot budget (§13.5).
 *
 * IT IS A CLIENT COMPONENT BECAUSE IT HOLDS SUBMISSION STATE, not because it has
 * inputs. `Input`, `Textarea` and `FormField` are all Server-SAFE: they carry no
 * "use client" and become client code only by being rendered from inside one. The
 * boundary is here, at the one component that owns `useState`, and it is a leaf — the
 * route around it stays server-rendered.
 *
 * NO `<form action={…}>`, AND THAT IS THE DELIBERATE PART. Wiring the Server Action
 * straight to the form's `action` is fewer lines and would be right if this posted
 * somewhere. It does not: `careerRepository.apply()` is a MOCK that persists nothing
 * (PART6 mandates a mock async action for v1). A progressively-enhanced `<form>`
 * works with JavaScript disabled — which here would mean a full page navigation whose
 * only outcome is a cheerful message that no application was recorded. Requiring JS
 * to reach a mock is the honest failure mode; silently "succeeding" without it is not.
 * **When applications reach a human, this is the first thing to revisit.**
 *
 * `useTransition` rather than a `loading` boolean: it is the state React already
 * derives for an in-flight action, and a second boolean beside it is a second source
 * of truth for one fact — the same reason `TimelineStep` carries no `step` number.
 *
 * ═══ THE ACCESSIBILITY CONTRACT ════════════════════════════════════════════════
 *
 * - **Errors arrive from validation, never from the browser.** No `required`
 *   attribute: native validation bubbles are unstyleable, vanish on blur, are not
 *   announced reliably, and stop at the first field. `FormField`'s error slot is
 *   `role="alert"` (PART7: "Announce errors"), so every error announces at once.
 * - **`noValidate`** is what makes that true — without it the browser intercepts
 *   submit and none of the above runs.
 * - **`aria-describedby` is `FormField`'s job**, cloned onto the control. Not
 *   restated here; see form-field.tsx for why a wrapper would be inert.
 * - **The result banner is `role="status"`** for success and `role="alert"` for
 *   failure. Both announce; only one is assertive, because "we could not submit this"
 *   is worth interrupting for and "thank you" is not.
 * - **`useId`** namespaces the field ids. Two ApplyForms on one page would otherwise
 *   collide, and a duplicate id silently breaks `htmlFor` — the failure that looks
 *   fine in review.
 *
 * VALIDATION RUNS HERE **AND** IN THE ACTION, with the same function. A Server Action
 * is a public endpoint; the check here only saves a round trip. See
 * `lib/actions/careers.ts`.
 */
export function ApplyForm({ jobSlug }: ApplyFormProps) {
  const fieldId = useId();
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<SubmissionResult | null>(null);

  const errors = result?.errors ?? [];

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const submission: ApplicationSubmission = {
      slug: jobSlug,
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      phone: String(data.get('phone') ?? ''),
      message: String(data.get('message') ?? ''),
    };

    // The instant pass, so a typo does not cost a round trip. The action re-runs it.
    const clientErrors = validateApplication(submission);
    if (clientErrors.length > 0) {
      setResult({
        ok: false,
        message: 'Check the fields marked below and try again.',
        errors: clientErrors,
      });
      return;
    }

    startTransition(async () => {
      setResult(await submitApplication(submission));
    });
  }

  // PART2: "Prepare components for Loading / Empty / Error / Success." A submitted
  // application has nothing left to edit, so the form is replaced rather than
  // disabled — leaving a filled form beside "thank you" invites a second submission.
  if (result?.ok) {
    return (
      <p
        role="status"
        className="rounded-md border border-success bg-success-subtle p-4 text-body text-success"
      >
        {result.message}
      </p>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
      {result && !result.ok ? (
        <p
          role="alert"
          className="rounded-md border border-danger bg-danger-subtle p-4 text-small text-danger"
        >
          {result.message}
        </p>
      ) : null}

      <FormField id={`${fieldId}-name`} label="Name" error={errorFor(errors, 'name')} required>
        <Input
          id={`${fieldId}-name`}
          name="name"
          autoComplete="name"
          state={errorFor(errors, 'name') ? 'error' : 'default'}
        />
      </FormField>

      <FormField id={`${fieldId}-email`} label="Email" error={errorFor(errors, 'email')} required>
        <Input
          id={`${fieldId}-email`}
          name="email"
          type="email"
          autoComplete="email"
          state={errorFor(errors, 'email') ? 'error' : 'default'}
        />
      </FormField>

      {/* PART13's payload carries `phone`, not `jobId`. Recorded in INTEGRATION.md as
          the one direction the repository seam does not insulate: a backend document
          reached through it and added a visible field to a UI form. */}
      <FormField id={`${fieldId}-phone`} label="Phone" error={errorFor(errors, 'phone')} required>
        <Input
          id={`${fieldId}-phone`}
          name="phone"
          type="tel"
          autoComplete="tel"
          state={errorFor(errors, 'phone') ? 'error' : 'default'}
        />
      </FormField>

      <FormField
        id={`${fieldId}-message`}
        label="Anything you want us to read first"
        hint="Optional. A link to something you built says more than a cover letter."
      >
        <Textarea id={`${fieldId}-message`} name="message" />
      </FormField>

      <div>
        <Button type="submit" loading={isPending}>
          {isPending ? 'Sending…' : 'Send application'}
        </Button>
      </div>
    </form>
  );
}
