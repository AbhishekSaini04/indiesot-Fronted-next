import { Specimen, SpecimenRow, SpecimenStack } from '@/app/dev/kitchen-sink/specimen';
import { Container, type ContainerSize } from '@/components/ui/container';
import { Heading } from '@/components/ui/heading';
import { Section, type SectionBackground, type SectionPadding } from '@/components/ui/section';

const SIZES: readonly ContainerSize[] = ['narrow', 'default', 'wide'];
const BACKGROUNDS: readonly SectionBackground[] = ['default', 'subtle', 'dark'];
const PADDINGS: readonly SectionPadding[] = ['default', 'compact', 'none'];

/**
 * Container and Section are the two primitives a static specimen cannot really
 * prove: their whole job is width and rhythm at real viewport sizes, inside a pane
 * that is neither. What is shown is the RELATIVE relationship — narrow < default <
 * wide, compact < default — plus the `dark` band, which is the one thing here that
 * genuinely renders.
 *
 * Verify the real thing by resizing the window, not by reading this section.
 */
export function LayoutSpecimens() {
  return (
    <SpecimenStack>
      <SpecimenRow title="Container — size (relative widths; the real ones need a real viewport)">
        <div className="flex w-full flex-col gap-3">
          {SIZES.map((size) => (
            <Specimen key={size} label={`size="${size}"`} className="w-full">
              <div className="w-full">
                <Container
                  size={size}
                  className="rounded-md border border-dashed border-line-interactive bg-surface py-2"
                >
                  <p className="text-caption text-ink-muted">max-w-{size}</p>
                </Container>
              </div>
            </Specimen>
          ))}
        </div>
      </SpecimenRow>

      <SpecimenRow title="Section — background">
        <div className="flex w-full flex-col gap-3">
          {BACKGROUNDS.map((background) => (
            <Specimen key={background} label={`background="${background}"`} className="w-full">
              <Section background={background} padding="none" className="w-full rounded-md">
                <div className="p-4">
                  <Heading level={4}>
                    {background === 'dark' ? 'Full-width dark band' : `background="${background}"`}
                  </Heading>
                  <p className="mt-1 text-small text-ink-muted">
                    {background === 'dark'
                      ? 'Theme-invariant: an inversion in light, a raised band in dark. Every token inside is re-pointed by .surface-inverse — no dark: variants anywhere.'
                      : 'Tokens resolve from the page theme.'}
                  </p>
                </div>
              </Section>
            </Specimen>
          ))}
        </div>
      </SpecimenRow>

      <SpecimenRow title="Section — padding (py-20/md:py-28 · py-12/md:py-16 · none)">
        <div className="flex w-full flex-col gap-3">
          {PADDINGS.map((padding) => (
            <Specimen key={padding} label={`padding="${padding}"`} className="w-full">
              <Section
                background="subtle"
                padding={padding}
                className="w-full rounded-md border border-dashed border-line-interactive"
              >
                <p className="text-center text-caption text-ink-muted">
                  padding=&quot;{padding}&quot;
                </p>
              </Section>
            </Specimen>
          ))}
        </div>
      </SpecimenRow>
    </SpecimenStack>
  );
}
