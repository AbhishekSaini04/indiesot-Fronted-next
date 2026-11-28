'use client';

import { useId, useState, useTransition } from 'react';

import { FormField } from '@/components/forms/form-field';
import { Input } from '@/components/forms/input';
import { Select } from '@/components/forms/select';
import { Textarea } from '@/components/forms/textarea';
import { Button } from '@/components/ui/button';
import { submitContact } from '@/lib/contact-submit';
import { CONTACT_LIMITS, errorFor, validateContact } from '@/lib/validation';
import type {
  ContactBudget,
  ContactSubject,
  ContactSubmission,
  SubmissionResult,
} from '@/types/forms';

export interface ContactFormProps {
  /** PART5: "Select: Sales / Support / Careers / General." */
  readonly subjects: readonly ContactSubject[];
  readonly budgets: readonly ContactBudget[];
  /** Verified business software product selected on a product page. */
  readonly productName?: string;
}

/**
 * PART5 §Contact: one form, five fields, "Client-side validation."
 * IMPLEMENTATION_ORDER Phase 7: "Mock submission flow." §11.7. **CLIENT COMPONENT** —
 * the seventh of nine budget slots (§13.5), and the second form on the site.
 *
 * ═══ IT CALLS THE REPOSITORY DIRECTLY, AND ApplyForm COULD NOT ═════════════════
 *
 * This imports `contact.mock.ts` straight into a client component, which looks like
 * exactly the mistake `career.mock.ts`'s `server-only` guard exists to prevent. It is
 * the **deliberate exception**, and the reason is mechanical rather than a matter of
 * taste: `server-only` is a MODULE-level guard, and `contact.mock.ts` imports no
 * content — so there is no content layer for it to drag into the bundle. Nothing to
 * guard, nothing to leak, no Server Action needed.
 *
 * `career.mock.ts` imports `content/careers.ts` for its reads, so all of it —
 * including `apply()` — is server-only, and `ApplyForm` needs `lib/actions/careers.ts`
 * to reach it. **The difference is the content import, not the domain**
 * (INTEGRATION.md §3).
 *
 * The rule that keeps this true: **do not add a content import to `contact.mock.ts`.**
 * The day it needs one, this form needs a Server Action too, and that is the moment
 * to write it — not before, on the theory that symmetry is tidier.
 *
 * It imports the CONCRETE mock, not the `repositories/index.ts` binding, and that is
 * forced: the barrel also binds `productRepository` and `careerRepository`, both of
 * which are `server-only`, so importing it from here would fail the build for reasons
 * that have nothing to do with contact. The v2 cost is one import line in this file.
 *
 * ═══ THE REST ══════════════════════════════════════════════════════════════════
 *
 * Every accessibility decision here is `ApplyForm`'s, for the same reasons — see
 * apply-form.tsx rather than trusting a restatement. In short: `noValidate` so our
 * announced errors run instead of the browser's silent ones; `role="alert"` on
 * failure and `role="status"` on success; `useId` namespacing; `aria-describedby`
 * cloned onto the control by `FormField`; and no `<form action>`, because the
 * submission is a mock and a progressively-enhanced form would "succeed" without
 * JavaScript while recording nothing.
 *
 * `Select` is native and ships zero JS of its own — PART4: "Native first unless
 * custom behavior required." Nothing here requires custom behaviour, so the platform
 * gets the keyboard handling, the type-ahead and the mobile picker for free.
 */
export function ContactForm({ subjects, budgets, productName }: ContactFormProps) {
  const fieldId = useId();
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<SubmissionResult | null>(null);

  const errors = result?.errors ?? [];

  const options = subjects.map((subject) => ({ value: subject, label: subject }));

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const submission: ContactSubmission = {
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      // PART5: "Company (optional)". Absent rather than empty-string — the type says
      // optional, so an untouched field should not travel as `company: ''`.
      phone: String(data.get('phone') ?? '').trim() || undefined,
      company: String(data.get('company') ?? '').trim() || undefined,
      subject: String(data.get('subject') ?? '') as ContactSubject,
      budget: (String(data.get('budget') ?? '') as ContactBudget) || undefined,
      message: String(data.get('message') ?? ''),
    };

    // Honeypot: real people never see or fill this field.
    if (String(data.get('website') ?? '') !== '') return;
    const clientErrors = validateContact(submission);
    if (clientErrors.length > 0) {
      setResult({
        ok: false,
        message: 'Check the fields marked below and try again.',
        errors: clientErrors,
      });
      return;
    }

    startTransition(async () => {
      setResult(await submitContact(submission));
    });
  }

  // PART2: "Prepare components for Loading / Empty / Error / Success." The form is
  // replaced rather than disabled — a filled form beside "thank you" invites a second
  // send of the same message.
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
          maxLength={CONTACT_LIMITS.name}
          state={errorFor(errors, 'name') ? 'error' : 'default'}
        />
      </FormField>

      <FormField id={`${fieldId}-email`} label="Email" error={errorFor(errors, 'email')} required>
        <Input
          id={`${fieldId}-email`}
          name="email"
          type="email"
          autoComplete="email"
          maxLength={CONTACT_LIMITS.email}
          state={errorFor(errors, 'email') ? 'error' : 'default'}
        />
      </FormField>

      {/* PART5: "Company (optional)". The hint says so in words — an unmarked field
          beside three required ones reads as required, and `FormField`'s asterisk
          only ever means "required", never "not". */}
      <FormField
        id={`${fieldId}-phone`}
        label="Phone or WhatsApp"
        hint="Optional. Add it if you prefer a call."
      >
        <Input
          id={`${fieldId}-phone`}
          name="phone"
          type="tel"
          autoComplete="tel"
          maxLength={CONTACT_LIMITS.phone}
        />
      </FormField>
      <FormField id={`${fieldId}-company`} label="Business name" hint="Optional.">
        <Input
          id={`${fieldId}-company`}
          name="company"
          autoComplete="organization"
          maxLength={CONTACT_LIMITS.company}
        />
      </FormField>

      <FormField
        id={`${fieldId}-subject`}
        label="What do you need?"
        error={errorFor(errors, 'subject')}
        required
      >
        <Select
          id={`${fieldId}-subject`}
          name="subject"
          options={options}
          placeholder="Choose one"
          defaultValue={productName ? 'Business software product' : undefined}
          state={errorFor(errors, 'subject') ? 'error' : 'default'}
        />
      </FormField>

      <FormField
        id={`${fieldId}-budget`}
        label="Budget"
        hint="Optional. A rough range helps us suggest the right approach."
      >
        <Select
          id={`${fieldId}-budget`}
          name="budget"
          options={budgets.map((budget) => ({ value: budget, label: budget }))}
          placeholder="Choose a range"
        />
      </FormField>
      <FormField
        id={`${fieldId}-message`}
        label="About the project"
        hint={
          productName
            ? `Your enquiry is about ${productName}. Add your questions or what you would like to know.`
            : 'What does your business do, and what should the software do for it?'
        }
        error={errorFor(errors, 'message')}
        required
      >
        <Textarea
          id={`${fieldId}-message`}
          name="message"
          rows={6}
          maxLength={CONTACT_LIMITS.message}
          defaultValue={
            productName
              ? `I’m interested in ${productName}. Please share more information.`
              : undefined
          }
          state={errorFor(errors, 'message') ? 'error' : 'default'}
        />
      </FormField>

      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="visually-hidden"
      />
      <div>
        <Button type="submit" size="lg" loading={isPending}>
          {isPending ? 'Sending…' : 'Send message'}
        </Button>
      </div>
    </form>
  );
}
