import { Specimen, SpecimenRow, SpecimenStack } from '@/app/dev/kitchen-sink/specimen';
import { Checkbox } from '@/components/forms/checkbox';
import { FormField } from '@/components/forms/form-field';
import { Input } from '@/components/forms/input';
import { Select } from '@/components/forms/select';
import { Textarea } from '@/components/forms/textarea';

/**
 * FormField is the component the other form specimens deliberately lack — every
 * control in the Input/Select/Textarea section is unlabelled, which would be a bug
 * on a real route. This is what a field actually looks like.
 *
 * What to verify, and none of it is visible:
 * - Click a LABEL. Focus must move to its control. That proves `htmlFor`/`id`.
 * - Focus a control with a description or hint. It must be announced. That proves
 *   `aria-describedby` was cloned ONTO THE CONTROL — on a wrapper it is inert, looks
 *   right in the markup, and announces nothing.
 * - The error field announces on appearance via `role="alert"`, without focus moving.
 *
 * The ids are unique per pane by construction — the light and dark panes render this
 * file twice, so a duplicate `id` would break `htmlFor` in the second copy. See the
 * `idPrefix` prop.
 */
export function FormFieldSpecimens({ idPrefix = 'ks' }: { readonly idPrefix?: string }) {
  return (
    <SpecimenStack>
      <SpecimenRow title="the five slots — label · description · control · hint · error">
        <div className="grid w-full gap-6 sm:grid-cols-2">
          <Specimen label="label + control">
            <FormField id={`${idPrefix}-name`} label="Full name" className="w-full">
              <Input id={`${idPrefix}-name`} placeholder="Ada Lovelace" className="w-full" />
            </FormField>
          </Specimen>

          <Specimen label="required — marker is aria-hidden, 'required' is announced">
            <FormField id={`${idPrefix}-email`} label="Work email" required className="w-full">
              <Input
                id={`${idPrefix}-email`}
                type="email"
                required
                placeholder="ada@example.com"
                className="w-full"
              />
            </FormField>
          </Specimen>

          <Specimen label="description — announced on focus">
            <FormField
              id={`${idPrefix}-company`}
              label="Company"
              description="Optional. It helps us route your enquiry."
              className="w-full"
            >
              <Input id={`${idPrefix}-company`} placeholder="IndieSoft" className="w-full" />
            </FormField>
          </Specimen>

          <Specimen label="hint — format guidance below the control">
            <FormField
              id={`${idPrefix}-phone`}
              label="Phone"
              hint="Include the country code."
              className="w-full"
            >
              <Input id={`${idPrefix}-phone`} type="tel" placeholder="+91…" className="w-full" />
            </FormField>
          </Specimen>

          <Specimen label="error — role=alert, and the control carries state=error">
            <FormField
              id={`${idPrefix}-subject`}
              label="Subject"
              error="Choose a subject so we can route this."
              required
              className="w-full"
            >
              <Select
                id={`${idPrefix}-subject`}
                state="error"
                placeholder="Choose a subject"
                options={[
                  { value: 'sales', label: 'Sales' },
                  { value: 'support', label: 'Support' },
                ]}
                className="w-full"
              />
            </FormField>
          </Specimen>

          <Specimen label="all five slots at once">
            <FormField
              id={`${idPrefix}-message`}
              label="Message"
              description="What problem are you trying to solve?"
              hint="0 / 500 — the client form owns this count, not the Textarea."
              error="Tell us a little more."
              required
              className="w-full"
            >
              <Textarea
                id={`${idPrefix}-message`}
                state="error"
                defaultValue="Hi"
                className="w-full"
              />
            </FormField>
          </Specimen>
        </div>
      </SpecimenRow>
    </SpecimenStack>
  );
}

/**
 * The native input is still there — `appearance-none` and styled directly, not
 * hidden behind a decorative span. Tab to it and press Space: it toggles, keeps its
 * focus ring, and announces its own state, because none of that was reconstructed.
 *
 * The touch target is the LABEL, not the 16px box. Click the words.
 */
export function CheckboxSpecimens({ idPrefix = 'ks' }: { readonly idPrefix?: string }) {
  return (
    <SpecimenStack>
      <SpecimenRow title="states">
        <div className="grid w-full gap-4 sm:grid-cols-2">
          <Specimen label="unchecked">
            <Checkbox id={`${idPrefix}-cb-default`} label="Subscribe to the changelog" />
          </Specimen>
          <Specimen label="checked">
            <Checkbox
              id={`${idPrefix}-cb-checked`}
              label="Subscribe to the changelog"
              defaultChecked
            />
          </Specimen>
          <Specimen label="disabled">
            <Checkbox id={`${idPrefix}-cb-disabled`} label="Subscribe to the changelog" disabled />
          </Specimen>
          <Specimen label="disabled + checked">
            <Checkbox
              id={`${idPrefix}-cb-disabled-checked`}
              label="Subscribe to the changelog"
              defaultChecked
              disabled
            />
          </Specimen>
        </div>
      </SpecimenRow>

      <SpecimenRow title="with description">
        <Specimen label="description is wired via aria-describedby" className="w-full max-w-narrow">
          <Checkbox
            id={`${idPrefix}-cb-described`}
            label="Send me the occasional engineering note"
            description="Roughly monthly. No marketing, and we do not share the address."
          />
        </Specimen>
      </SpecimenRow>
    </SpecimenStack>
  );
}
