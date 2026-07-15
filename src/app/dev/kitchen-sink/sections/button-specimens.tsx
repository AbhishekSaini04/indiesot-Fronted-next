import { ArrowRight, Download } from 'lucide-react';

import { Specimen, SpecimenRow, SpecimenStack } from '@/app/dev/kitchen-sink/specimen';
import { Button, type ButtonSize } from '@/components/ui/button';
import type { ButtonVariant } from '@/types/common';

const VARIANTS: readonly ButtonVariant[] = ['primary', 'secondary', 'ghost', 'link'];
const SIZES: readonly ButtonSize[] = ['sm', 'md', 'lg'];

/**
 * PART4 (Button) states: default, hover, active, focus-visible, disabled, loading.
 *
 * Hover, active and focus-visible are NOT rendered as separate specimens — they
 * cannot be. They are live pseudo-classes; a `:hover` sample forced on with a class
 * would prove that the class exists, not that the pseudo-class fires. Point at a
 * button and Tab to it. The two states that ARE representable — disabled and
 * loading — get their own row.
 */
export function ButtonSpecimens() {
  return (
    <SpecimenStack>
      {VARIANTS.map((variant) => (
        <SpecimenRow key={variant} title={variant}>
          {SIZES.map((size) => (
            <Specimen key={size} label={size}>
              <Button variant={variant} size={size}>
                Explore products
              </Button>
            </Specimen>
          ))}
        </SpecimenRow>
      ))}

      <SpecimenRow title="states">
        <Specimen label="disabled">
          <Button disabled>Start a project</Button>
        </Specimen>
        <Specimen label="loading · aria-busy">
          <Button loading>Start a project</Button>
        </Specimen>
        <Specimen label="disabled · secondary">
          <Button variant="secondary" disabled>
            Start a project
          </Button>
        </Specimen>
        <Specimen label="loading · secondary">
          <Button variant="secondary" loading>
            Start a project
          </Button>
        </Specimen>
      </SpecimenRow>

      <SpecimenRow title="icons">
        <Specimen label="iconRight">
          <Button iconRight={ArrowRight}>Read case study</Button>
        </Specimen>
        <Specimen label="iconLeft">
          <Button variant="secondary" iconLeft={Download}>
            Download spec
          </Button>
        </Specimen>
        <Specimen label="link + iconRight">
          <Button variant="link" iconRight={ArrowRight}>
            View all products
          </Button>
        </Specimen>
      </SpecimenRow>

      <SpecimenRow title="as anchor">
        <Specimen label="href — internal, next/link">
          <Button href="/products">Explore products</Button>
        </Specimen>
        <Specimen label="href — in-page anchor">
          <Button variant="secondary" href="#card">
            Jump to Card
          </Button>
        </Specimen>
        <Specimen label="href + disabled — leaves tab order">
          <Button href="/products" disabled>
            Explore products
          </Button>
        </Specimen>
      </SpecimenRow>
    </SpecimenStack>
  );
}
