import { Specimen, SpecimenRow, SpecimenStack } from '@/app/dev/kitchen-sink/specimen';
import { Eyebrow } from '@/components/ui/eyebrow';
import { Heading, type HeadingLevel } from '@/components/ui/heading';

const LEVELS: readonly HeadingLevel[] = [1, 2, 3, 4, 5, 6];

/**
 * Levels 5 and 6 deliberately render identically to 4 — the type scale has four
 * heading steps and PART3 forbids inventing a fifth. They exist for outline
 * correctness, not for a distinct size, and seeing them repeat is the point.
 */
export function TypographySpecimens() {
  return (
    <SpecimenStack>
      <SpecimenRow title="Eyebrow">
        <Specimen label="standalone">
          <Eyebrow>Design system</Eyebrow>
        </Specimen>
      </SpecimenRow>

      {/* `as` ON LEVEL 1 IS NOT COSMETIC. This row renders every level, in two theme
          panes, so `level={1}` alone emitted TWO real <h1> elements — on a page that
          already owns one ("Kitchen sink"). Three h1s, found by the Phase 10 audit.
          `as="h2"` keeps the h1 TYPE STEP on screen, which is what a scale specimen
          exists to show, while leaving the outline with exactly one h1. It is also
          the pattern the "Decoupled size and tag" specimen below demonstrates by
          name — this row just had to practise it. */}
      <SpecimenRow title="Heading — level">
        <div className="flex w-full flex-col gap-4">
          {LEVELS.map((level) => (
            <Specimen
              key={level}
              label={
                level === 1 ? "level={1} as='h2' — see note" : `level={${level}} → <h${level}>`
              }
            >
              <Heading level={level} as={level === 1 ? 'h2' : undefined}>
                We build products, not slide decks
              </Heading>
            </Specimen>
          ))}
        </div>
      </SpecimenRow>

      <SpecimenRow title="Heading — composed">
        <div className="flex w-full flex-col gap-8">
          <Specimen label="eyebrow + subtitle, align left">
            <Heading
              level={2}
              eyebrow="Products"
              subtitle="Three products in production, built and maintained by the team that designed them."
            >
              Software we own end to end
            </Heading>
          </Specimen>
          <Specimen label="eyebrow + subtitle, align center">
            <Heading
              level={2}
              align="center"
              eyebrow="Services"
              subtitle="Engineering work scoped against outcomes, not hours."
              className="w-full"
            >
              How we work with teams
            </Heading>
          </Specimen>
          <Specimen label="level={1} as='h2' — h1 step, h2 semantics">
            <Heading level={1} as="h2">
              Decoupled size and tag
            </Heading>
          </Specimen>
        </div>
      </SpecimenRow>
    </SpecimenStack>
  );
}
