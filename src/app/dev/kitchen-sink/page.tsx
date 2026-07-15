import type { Metadata } from 'next';

import { KitchenSinkSection } from '@/app/dev/kitchen-sink/kitchen-sink-section';
import { BadgeSpecimens } from '@/app/dev/kitchen-sink/sections/badge-specimens';
import { ButtonSpecimens } from '@/app/dev/kitchen-sink/sections/button-specimens';
import { CardSpecimens } from '@/app/dev/kitchen-sink/sections/card-specimens';
import { FormSpecimens } from '@/app/dev/kitchen-sink/sections/form-specimens';
import { LayoutSpecimens } from '@/app/dev/kitchen-sink/sections/layout-specimens';
import { ProseSpecimens } from '@/app/dev/kitchen-sink/sections/prose-specimens';
import { TypographySpecimens } from '@/app/dev/kitchen-sink/sections/typography-specimens';
import {
  IconButtonSpecimens,
  SkipLinkSpecimens,
  ThemeToggleSpecimens,
} from '@/app/dev/kitchen-sink/sections/utility-specimens';
import { SkipLink } from '@/components/ui/skip-link';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { Container } from '@/components/ui/container';
import { buildMetadata } from '@/lib/metadata';

/**
 * `index: false`. PART6 excludes /dev/* from the sitemap, and this page has no
 * business in an index — it is a reference for the team, not a route for a reader.
 */
export const metadata: Metadata = buildMetadata({
  title: 'Kitchen sink',
  description:
    'Design system reference. Every primitive, variant and state, rendered in light and dark simultaneously.',
  path: '/dev/kitchen-sink',
  index: false,
});

const SECTIONS = [
  {
    id: 'layout',
    title: 'Container · Section',
    description:
      'Page width and vertical rhythm. Both need a real viewport to judge — resize the window.',
    Specimens: LayoutSpecimens,
  },
  {
    id: 'typography',
    title: 'Eyebrow · Heading',
    description:
      'The type scale is the only sanctioned way to set a font size. Levels 5 and 6 reuse the h4 step by design.',
    Specimens: TypographySpecimens,
  },
  {
    id: 'button',
    title: 'Button',
    description:
      '4 variants × 3 sizes × 6 states. Hover and focus are live — point at them and Tab through them.',
    Specimens: ButtonSpecimens,
  },
  {
    id: 'icon-button',
    title: 'IconButton',
    description: 'Icon-only, so `label` is required and becomes the accessible name.',
    Specimens: IconButtonSpecimens,
  },
  {
    id: 'badge',
    title: 'Badge',
    description: 'Three uses, and only three: product status, blog category, technology tag.',
    Specimens: BadgeSpecimens,
  },
  {
    id: 'card',
    title: 'Card',
    description:
      'The elevation mapping (ADR-008) lives here and nowhere else. Compare `elevated` across the panes.',
    Specimens: CardSpecimens,
  },
  {
    id: 'prose',
    title: 'Prose',
    description: 'Long-form typography, controlled centrally. Hand-rolled — no typography plugin.',
    Specimens: ProseSpecimens,
  },
  {
    id: 'forms',
    title: 'Input · Select · Textarea',
    description:
      'Borders are --line-interactive, not --line: an input border is a boundary and WCAG 1.4.11 wants 3:1.',
    Specimens: FormSpecimens,
  },
  {
    id: 'theme-toggle',
    title: 'ThemeToggle',
    description: 'Drives the page. The panes hold still because they force their own theme.',
    Specimens: ThemeToggleSpecimens,
  },
  {
    id: 'skip-link',
    title: 'SkipLink',
    description: 'Correctly invisible at rest. Tab to reveal.',
    Specimens: SkipLinkSpecimens,
  },
] as const;

/**
 * PART4: "Maintain /dev/kitchen-sink. Render every primitive in: Light mode, Dark
 * mode, All variants, All states. This page is mandatory and acts as the visual
 * regression reference for the project."
 *
 * Composition only — every specimen lives in `sections/*.tsx`. One file would be
 * ~800 lines and breach PART2's ~300-line rule on day one, which §12.11 flags as
 * the project's most certain breach.
 *
 * Each section renders its specimens twice, in forced-light and forced-dark panes,
 * so both themes are on screen at once rather than one toggle apart. See
 * `kitchen-sink-section.tsx`.
 */
export default function KitchenSinkPage() {
  return (
    <>
      <SkipLink />
      <main id="main">
        <header className="border-b border-line py-12">
          <Container size="wide">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-caption uppercase tracking-wide text-accent">
                  Internal reference
                </p>
                <h1 className="mt-3 text-h1 text-ink">Kitchen sink</h1>
                <p className="mt-4 max-w-narrow text-body-lg text-ink-muted">
                  Every design-system primitive, in every variant and state, rendered in light and
                  dark at the same time. With automated testing deferred, this page is the
                  project&apos;s visual regression reference.
                </p>
              </div>
              <ThemeToggle />
            </div>

            <nav aria-label="Primitives" className="mt-8">
              <ul className="flex flex-wrap gap-x-4 gap-y-2">
                {SECTIONS.map(({ id, title }) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      className="text-small text-accent underline underline-offset-4 hover:text-accent-hover"
                    >
                      {title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </Container>
        </header>

        {SECTIONS.map(({ id, title, description, Specimens }) => (
          <KitchenSinkSection key={id} id={id} title={title} description={description}>
            <Specimens />
          </KitchenSinkSection>
        ))}
      </main>
    </>
  );
}
