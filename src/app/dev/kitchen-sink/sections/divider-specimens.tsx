import { Specimen, SpecimenRow, SpecimenStack } from '@/app/dev/kitchen-sink/specimen';
import { Divider } from '@/components/ui/divider';
import { VisuallyHidden } from '@/components/ui/visually-hidden';

export function DividerSpecimens() {
  return (
    <SpecimenStack>
      <SpecimenRow title="horizontal">
        <Specimen label="default" className="w-full">
          <Divider className="w-full" />
        </Specimen>
      </SpecimenRow>

      <SpecimenRow title="horizontal — labelled (announces as a separator, not decoration)">
        <Specimen label='label="Or"' className="w-full">
          <Divider label="Or" className="w-full" />
        </Specimen>
      </SpecimenRow>

      <SpecimenRow title="vertical — self-stretch, for flex rows">
        <Specimen label="between inline items">
          <div className="flex items-center gap-3">
            <span className="text-small text-ink">Products</span>
            <Divider orientation="vertical" />
            <span className="text-small text-ink">Services</span>
            <Divider orientation="vertical" />
            <span className="text-small text-ink">Careers</span>
          </div>
        </Specimen>
      </SpecimenRow>
    </SpecimenStack>
  );
}

/**
 * VisuallyHidden is, correctly, invisible — a specimen of it is an empty box. What
 * IS provable is the thing that matters: that the text reaches the accessibility
 * tree rather than being removed from it. `display: none` would render identically
 * here and be silently broken.
 *
 * Inspect the DOM, or run a screen reader over the paragraph below: the word
 * "hidden" is in the sentence and is announced, but never painted.
 */
export function VisuallyHiddenSpecimens() {
  return (
    <SpecimenStack>
      <SpecimenRow title="VisuallyHidden — in the a11y tree, never on screen">
        <Specimen label="inline: reads “Read more about Dairy360”, shows “Read more”">
          <p className="text-body text-ink">
            Read more
            <VisuallyHidden> about Dairy360</VisuallyHidden>
          </p>
        </Specimen>
      </SpecimenRow>

      <SpecimenRow title="as — a heading that structures the outline without showing one">
        <Specimen label='as="h3" — present to a screen reader, absent to the eye'>
          <div>
            <VisuallyHidden as="h3">Product highlights</VisuallyHidden>
            <p className="text-small text-ink-muted">
              The list below is preceded by an h3 that is not painted. Inspect the DOM to see it.
            </p>
          </div>
        </Specimen>
      </SpecimenRow>
    </SpecimenStack>
  );
}
