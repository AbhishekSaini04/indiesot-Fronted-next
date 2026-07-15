import { Specimen, SpecimenRow, SpecimenStack } from '@/app/dev/kitchen-sink/specimen';
import { Breadcrumb } from '@/components/layout/breadcrumb';
import { JsonLd } from '@/components/ui/json-ld';
import { SCHEMA_CONTEXT } from '@/constants/schema';
import type { FAQPageSchema } from '@/types/json-ld';
import type { BreadcrumbItem } from '@/types/navigation';
import { serializeJsonLd } from '@/utils/serialize-json-ld';

/**
 * THE MANDATORY PHASE 1 VERIFICATION (§23.2, §18.3), and it is not a formality.
 *
 * `Cloud & DevOps` is a real service group, verbatim, and it is in the `/services`
 * meta description too. React escapes text children (`&` → `&amp;`) and `<script>`
 * is an HTML raw-text element, so the parser never decodes them back — ship this
 * naively and every crawler reads `Cloud &amp; DevOps`. A `<`-only escape, the
 * obvious defensive move aimed at `</script>` breakout, does not fix it.
 *
 * This block contains a literal `&`, a literal `<`, and a `</script>` breakout
 * attempt. **View source and confirm the emitted bytes are `&` and `<`,
 * and that no raw `</script>` appears inside the block.** A unit test on
 * `serializeJsonLd` alone does not prove the React rendering path is clean — that
 * is the whole reason this specimen exists rather than a test.
 *
 * The schema is emitted for real (it is a `<script>`, invisible) AND its serialized
 * output is shown as text, so the escaping is legible without opening devtools.
 */
const ESCAPING_PROBE: FAQPageSchema = {
  '@context': SCHEMA_CONTEXT,
  '@type': 'FAQPage',
  '@id': '#kitchen-sink-escaping-probe',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Do you work on Cloud & DevOps?',
      acceptedAnswer: {
        '@type': 'Answer',
        // Every character this file exists to test, in one string.
        text: 'Yes — Cloud & DevOps is one of six service groups. Angle brackets <like these> and a breakout attempt </script> must all survive as escapes.',
      },
    },
  ],
};

export function JsonLdSpecimens() {
  return (
    <SpecimenStack>
      <SpecimenRow title="JsonLd — renders a real <script>, invisible by design">
        <Specimen label="the block below is in the DOM; view source to confirm the bytes">
          <JsonLd schema={ESCAPING_PROBE} />
          <p className="text-small text-ink-muted">
            One{' '}
            <code className="text-ink">&lt;script type=&quot;application/ld+json&quot;&gt;</code> is
            mounted here.
          </p>
        </Specimen>
      </SpecimenRow>

      <SpecimenRow title="serializeJsonLd output — what actually reaches the wire">
        <Specimen
          label="Every & < > is now a \u00XX escape — nothing left for React to mangle"
          className="w-full"
        >
          <pre className="w-full overflow-x-auto rounded-md border border-line bg-surface p-3">
            <code className="text-caption text-ink">{serializeJsonLd(ESCAPING_PROBE)}</code>
          </pre>
        </Specimen>
      </SpecimenRow>
    </SpecimenStack>
  );
}

/**
 * The trail and its `BreadcrumbList` JSON-LD are driven from ONE array, so they
 * cannot drift. Schema that disagrees with the visible page is a structured-data
 * violation, not a cosmetic mismatch.
 *
 * The `/legal` case is the one to look at. There is no `/legal` index route, so the
 * natural-looking `Home > Legal > Privacy Policy` would link to a 404. The correct
 * trail has no intermediate node — and that is the caller's array to get right;
 * Breadcrumb faithfully renders whatever it is handed.
 *
 * Note the final item in every trail: a `<span>` with `aria-current="page"`, not a
 * link. A link to the page you are already on is a tab stop that does nothing.
 */
const PRODUCT_TRAIL: readonly BreadcrumbItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'Dairy360' },
];

const LEGAL_TRAIL: readonly BreadcrumbItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Privacy Policy' },
];

export function BreadcrumbSpecimens() {
  return (
    <SpecimenStack>
      <SpecimenRow title="nested route — Home → Products → {name}">
        <Specimen label="final item: aria-current='page', not a link">
          <Breadcrumb items={PRODUCT_TRAIL} />
        </Specimen>
      </SpecimenRow>

      <SpecimenRow title="the /legal trap — no intermediate node, because /legal does not exist">
        <Specimen label="Home → Privacy Policy. A 'Legal' node here would link to a 404.">
          <Breadcrumb items={LEGAL_TRAIL} />
        </Specimen>
      </SpecimenRow>
    </SpecimenStack>
  );
}
