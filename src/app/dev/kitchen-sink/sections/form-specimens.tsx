import { Specimen, SpecimenRow, SpecimenStack } from '@/app/dev/kitchen-sink/specimen';
import type { FieldState } from '@/components/forms/field-styles';
import { Input } from '@/components/forms/input';
import { Select, type SelectOption } from '@/components/forms/select';
import { Textarea } from '@/components/forms/textarea';

const STATES: readonly FieldState[] = ['default', 'error', 'success'];

const SUBJECTS: readonly SelectOption[] = [
  { value: 'sales', label: 'Sales' },
  { value: 'support', label: 'Support' },
  { value: 'careers', label: 'Careers' },
  { value: 'general', label: 'General' },
];

/**
 * Every control here is unlabelled, which would be a bug on a real route — PART7:
 * "Never rely on placeholder text as labels." The label/description/error slots
 * belong to `FormField`, which is a Phase 1 gap (see PROGRESS.md); these specimens
 * exercise the CONTROLS, not the field.
 *
 * The borders are the thing to check. They are `--line-interactive` (slate-500),
 * not the decorative `--line` (slate-200, 1.48:1) — an input's border is its
 * boundary and WCAG 1.4.11 wants 3:1. If a control below looks like it has no edge,
 * that rule has regressed.
 */
export function FormSpecimens() {
  return (
    <SpecimenStack>
      <SpecimenRow title="Input — type">
        <div className="grid w-full gap-4 sm:grid-cols-2">
          <Specimen label='type="text"'>
            <Input type="text" placeholder="Ada Lovelace" className="w-full" />
          </Specimen>
          <Specimen label='type="email"'>
            <Input type="email" placeholder="ada@example.com" className="w-full" />
          </Specimen>
          <Specimen label='type="tel"'>
            <Input type="tel" placeholder="+91 00000 00000" className="w-full" />
          </Specimen>
          <Specimen label='type="url"'>
            <Input type="url" placeholder="example.com/work" className="w-full" />
          </Specimen>
        </div>
      </SpecimenRow>

      <SpecimenRow title="Input — state">
        <div className="grid w-full gap-4 sm:grid-cols-2">
          {STATES.map((state) => (
            <Specimen key={state} label={`state="${state}"`}>
              <Input state={state} defaultValue="ada@example.com" className="w-full" />
            </Specimen>
          ))}
          <Specimen label="disabled">
            <Input disabled defaultValue="ada@example.com" className="w-full" />
          </Specimen>
        </div>
      </SpecimenRow>

      <SpecimenRow title="Select — native, zero JS">
        <div className="grid w-full gap-4 sm:grid-cols-2">
          <Specimen label="placeholder">
            <Select options={SUBJECTS} placeholder="Choose a subject" className="w-full" />
          </Specimen>
          <Specimen label="preselected">
            <Select options={SUBJECTS} defaultValue="support" className="w-full" />
          </Specimen>
          <Specimen label='state="error"'>
            <Select
              options={SUBJECTS}
              state="error"
              placeholder="Choose a subject"
              className="w-full"
            />
          </Specimen>
          <Specimen label="disabled">
            <Select options={SUBJECTS} disabled placeholder="Choose a subject" className="w-full" />
          </Specimen>
        </div>
      </SpecimenRow>

      <SpecimenRow title="Textarea — dumb by design: no auto-resize, no counter">
        <div className="grid w-full gap-4 sm:grid-cols-2">
          <Specimen label="default · rows={4}">
            <Textarea placeholder="Tell us about the problem you're solving." className="w-full" />
          </Specimen>
          <Specimen label='state="error"'>
            <Textarea state="error" defaultValue="Too short." className="w-full" />
          </Specimen>
          <Specimen label='state="success"'>
            <Textarea state="success" defaultValue="Looks good." className="w-full" />
          </Specimen>
          <Specimen label="disabled">
            <Textarea disabled defaultValue="Submitted." className="w-full" />
          </Specimen>
        </div>
      </SpecimenRow>
    </SpecimenStack>
  );
}
