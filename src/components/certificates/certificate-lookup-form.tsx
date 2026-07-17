import { Search } from 'lucide-react';

import { FormField } from '@/components/forms/form-field';
import { Input } from '@/components/forms/input';
import { Button } from '@/components/ui/button';
import { lookupCertificate } from '@/lib/actions/certificates';
import { cn } from '@/utils/cn';

export interface CertificateLookupFormProps {
  /**
   * Echoed back into the field after a failed lookup, so the number stays on screen
   * next to the message saying it was not found. Already normalised and re-validated
   * by the page; see the note there about it being attacker-supplied.
   */
  readonly defaultValue?: string;
  /** Present → the field renders in its error state and announces this. */
  readonly error?: string;
  readonly className?: string;
}

const FIELD_ID = 'certificate-number';

/**
 * ═══ A SERVER COMPONENT. NO CLIENT SLOT. NO JAVASCRIPT. ═══════════════════════
 *
 * The obvious build is a client component with `useState` and live suggestions. This
 * is a native `<form>` bound to a Server Action, and the reasons compound:
 *
 * 1. **It cannot read the registry, by design.** `certificate.mock.ts` is
 *    `import 'server-only'`, so nothing in the browser can reach certificates —
 *    deliberately. See that file: the natural client-side search implementation ships
 *    every recipient's name and college into the page source.
 * 2. **The precedent is explicit.** `AnchorNav` was made a Server Component
 *    specifically to "remove one entry from the client budget"; `FaqAccordion` uses
 *    native `<details>`; `Select` is a native `<select>`. PART4: "Native first unless
 *    custom behavior required." A text field and a submit button require nothing.
 * 3. **The budget is an allowlist, not just a count.** §13.5: "9 client components.
 *    Hard cap. Any addition requires an ADR." Two slots are free; needing neither
 *    avoids the argument.
 * 4. **It works before JavaScript does, and without it.** A `<form action>` posts on
 *    its own. A recruiter on a throttled connection can verify a certificate while
 *    the bundle is still downloading — on the page whose entire job is answering one
 *    question.
 *
 * ═══ WHAT THIS DELIBERATELY DOES NOT DO: LIVE SUGGESTIONS ═════════════════════
 *
 * The brief asks for suggestions while typing. Not shipped, and it is the one
 * requested feature that is absent. Three independent reasons, any one sufficient:
 *
 * - **It needs data in the browser** (see 1) or an endpoint that does not exist yet.
 * - **There is nothing to suggest.** The registry is empty by owner ruling. Building
 *   it would mean fabricating records to demonstrate it — the exact thing that ruling
 *   forbids — and PART9 forbids "building a component with no content to render".
 * - **No combobox primitive exists**, and §13.3 rejected a custom listbox once
 *   already. An accessible combobox is not a text field with a dropdown.
 *
 * When the API lands, suggestions are an endpoint plus an ADR'd client leaf. Recorded
 * in PROGRESS.md rather than half-built here.
 */
export function CertificateLookupForm({
  defaultValue,
  error,
  className,
}: CertificateLookupFormProps) {
  return (
    <form action={lookupCertificate} className={cn('flex flex-col gap-4', className)}>
      <FormField
        id={FIELD_ID}
        label="Certificate number"
        hint="Format: IS-INT-2026-0001"
        error={error}
        required
      >
        {/*
          `type="text"`, not `type="search"`. `InputType` is a deliberately closed
          union of text/email/tel/url and widening a shared primitive's public API to
          gain a rounded corner and a browser-drawn clear button is not the trade.

          `autoComplete="off"` — a certificate number is not the reader's own datum.
          The browser has nothing useful to offer and would suggest values from
          unrelated fields.

          `spellCheck={false}` + `autoCapitalize="characters"`: it is an identifier,
          not prose. Mobile keyboards otherwise autocapitalise the first letter only
          and red-underline the whole thing. `normalizeCertificateNumber` upper-cases
          server-side regardless — this is so the field LOOKS like what it accepts
          while being typed.
        */}
        <Input
          id={FIELD_ID}
          name="certificateNumber"
          type="text"
          defaultValue={defaultValue}
          placeholder="IS-INT-2026-0001"
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          state={error ? 'error' : 'default'}
          className="w-full font-mono"
        />
      </FormField>

      <Button type="submit" iconLeft={Search} className="sm:self-start">
        Verify certificate
      </Button>
    </form>
  );
}
