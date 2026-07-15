import { Bell, Copy, Search, Trash2 } from 'lucide-react';

import { Specimen, SpecimenRow, SpecimenStack } from '@/app/dev/kitchen-sink/specimen';
import { Button, type ButtonSize } from '@/components/ui/button';
import { IconButton } from '@/components/ui/icon-button';
import { SkipLink } from '@/components/ui/skip-link';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import type { ButtonVariant } from '@/types/common';

const VARIANTS: readonly ButtonVariant[] = ['primary', 'secondary', 'ghost', 'link'];
const SIZES: readonly ButtonSize[] = ['sm', 'md', 'lg'];

export function IconButtonSpecimens() {
  return (
    <SpecimenStack>
      <SpecimenRow title="variant">
        {VARIANTS.map((variant) => (
          <Specimen key={variant} label={variant}>
            <IconButton icon={Bell} label={`Notifications — ${variant}`} variant={variant} />
          </Specimen>
        ))}
      </SpecimenRow>

      <SpecimenRow title="size — sm is 32px and carries hit-area; md is 44px natively">
        {SIZES.map((size) => (
          <Specimen key={size} label={size}>
            <IconButton icon={Search} label={`Search — ${size}`} variant="secondary" size={size} />
          </Specimen>
        ))}
      </SpecimenRow>

      <SpecimenRow title="states">
        <Specimen label="disabled">
          <IconButton icon={Trash2} label="Delete" variant="secondary" disabled />
        </Specimen>
        <Specimen label="every instance has an accessible name">
          <IconButton icon={Copy} label="Copy to clipboard" />
        </Specimen>
      </SpecimenRow>
    </SpecimenStack>
  );
}

/**
 * ThemeToggle is the one primitive the pane frame cannot contain: it flips the
 * PAGE, not the pane. Both copies below are real and both drive the whole document
 * — which is why the panes beside them do not move. The panes force their own theme
 * (`.light` / `.dark`), so they are the fixed reference the toggle is checked
 * against.
 *
 * What to verify: no flash on first paint, no layout shift as the disabled
 * placeholder is replaced by the live control, and the label changing to name the
 * ACTION rather than the current state.
 */
export function ThemeToggleSpecimens() {
  return (
    <SpecimenStack>
      <SpecimenRow title="ThemeToggle — drives the page, not the pane">
        <Specimen label="mounted · flips <html class>">
          <ThemeToggle />
        </Specimen>
      </SpecimenRow>
    </SpecimenStack>
  );
}

/**
 * SkipLink is `sr-only` until focused, so a specimen of it at rest is — correctly —
 * an empty box. The real one lives at the top of this page's document order: press
 * Tab from the address bar and it is the first thing to appear.
 *
 * The copy below is rendered inside a positioned parent so the `focus:fixed` state
 * is visible without scrolling to the top. Focus it with Tab.
 */
export function SkipLinkSpecimens() {
  return (
    <SpecimenStack>
      <SpecimenRow title="SkipLink — Tab to reveal">
        <Specimen label="sr-only at rest · focus:not-sr-only when focused">
          <SkipLink href="#skip-link">Skip to content</SkipLink>
          <Button variant="link" href="#skip-link">
            Tab backwards from here to focus it
          </Button>
        </Specimen>
      </SpecimenRow>
    </SpecimenStack>
  );
}
