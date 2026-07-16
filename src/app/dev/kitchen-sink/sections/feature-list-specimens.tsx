import { Sparkles } from 'lucide-react';

import { Specimen, SpecimenRow, SpecimenStack } from '@/app/dev/kitchen-sink/specimen';
import { FeatureList } from '@/components/ui/feature-list';

/**
 * The `ui/` primitive Phase 3 added. The `marketing/` components it composes with —
 * Hero, EcosystemVisualization, FeatureGrid, AlternatingSections, Timeline,
 * CtaBanner — are page compositions rather than primitives, and `/` is a better
 * reference for them than a pane could be: they need a real viewport and real
 * content to mean anything.
 *
 * What to check here: the markup is a real `<ul>`, so a screen reader announces
 * "list, N items" and offers to skip it. `list-style: none` on a `<ul>` strips the
 * list role in Safari + VoiceOver, which is why every item carries its own icon
 * rather than relying on the marker — and why the icons are `aria-hidden`.
 */
export function FeatureListSpecimens() {
  return (
    <SpecimenStack>
      <SpecimenRow title='variant="feature" — bullet dots, for flat scannable strings'>
        <Specimen label="Dairy360's highlights, PART5 verbatim">
          <FeatureList
            items={[
              'Multi-tenant Dairy ERP',
              'Milk Collection',
              'SNF/FAT Analytics',
              'Accounting',
              'Inventory',
              'Payments',
            ]}
          />
        </Specimen>
      </SpecimenRow>

      <SpecimenRow title='variant="checklist" — what the product cards use'>
        <Specimen label="check marks in --accent">
          <FeatureList
            variant="checklist"
            items={['Offline-first', 'React Native', 'Bluetooth Printing', 'QR', 'Invoices']}
          />
        </Specimen>
      </SpecimenRow>

      <SpecimenRow title="custom icon">
        <Specimen label="icon overrides the variant's default marker">
          <FeatureList
            icon={Sparkles}
            items={['Admissions', 'Attendance', 'Examination', 'Communication']}
          />
        </Specimen>
      </SpecimenRow>
    </SpecimenStack>
  );
}
