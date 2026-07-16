import type { Metadata } from 'next';

import {
  KitchenSinkSection,
  type SpecimensProps,
} from '@/app/dev/kitchen-sink/kitchen-sink-section';
import { BadgeSpecimens } from '@/app/dev/kitchen-sink/sections/badge-specimens';
import { ButtonSpecimens } from '@/app/dev/kitchen-sink/sections/button-specimens';
import { CardSpecimens } from '@/app/dev/kitchen-sink/sections/card-specimens';
import {
  DividerSpecimens,
  VisuallyHiddenSpecimens,
} from '@/app/dev/kitchen-sink/sections/divider-specimens';
import {
  CheckboxSpecimens,
  FormFieldSpecimens,
} from '@/app/dev/kitchen-sink/sections/form-field-specimens';
import { FeatureListSpecimens } from '@/app/dev/kitchen-sink/sections/feature-list-specimens';
import { FormSpecimens } from '@/app/dev/kitchen-sink/sections/form-specimens';
import {
  BreadcrumbSpecimens,
  JsonLdSpecimens,
} from '@/app/dev/kitchen-sink/sections/json-ld-specimens';
import { LayoutSpecimens } from '@/app/dev/kitchen-sink/sections/layout-specimens';
import {
  DashboardPreviewSpecimens,
  ScrollProgressSpecimens,
} from '@/app/dev/kitchen-sink/sections/preview-specimens';
import { ErrorStateSpecimens } from '@/app/dev/kitchen-sink/sections/error-state-specimens';
import { ProseSpecimens } from '@/app/dev/kitchen-sink/sections/prose-specimens';
import { EmptyStateSpecimens } from '@/app/dev/kitchen-sink/sections/state-specimens';
import { TypographySpecimens } from '@/app/dev/kitchen-sink/sections/typography-specimens';
import {
  IconButtonSpecimens,
  SkipLinkSpecimens,
  ThemeToggleSpecimens,
} from '@/app/dev/kitchen-sink/sections/utility-specimens';
import { Container } from '@/components/ui/container';
import { ScrollProgress } from '@/components/ui/scroll-progress';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import type { ComponentType } from 'react';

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

interface SectionEntry {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly Specimens: ComponentType<SpecimensProps>;
}

/**
 * Every primitive in the design system. PART4: "Render every primitive in: Light
 * mode, Dark mode, All variants, All states."
 *
 * If you add a primitive and it is not in this list, Phase 1's exit criteria are not
 * met — the kitchen sink is the only visual regression mechanism the project has.
 */
const SECTIONS: readonly SectionEntry[] = [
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
    id: 'divider',
    title: 'Divider',
    description:
      'role="separator", not <hr> — a vertical <hr> is meaningless and UA margins fight the spacing scale.',
    Specimens: DividerSpecimens,
  },
  {
    id: 'visually-hidden',
    title: 'VisuallyHidden',
    description:
      'Correctly invisible. The point is that the text stays in the accessibility tree — display:none would look identical and be broken.',
    Specimens: VisuallyHiddenSpecimens,
  },
  {
    id: 'feature-list',
    title: 'FeatureList',
    description:
      'A real <ul>, so it announces as a list. Every item carries its own icon because list-style:none strips the list role in Safari + VoiceOver.',
    Specimens: FeatureListSpecimens,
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
    id: 'form-field',
    title: 'FormField',
    description:
      'The five slots. aria-describedby is cloned onto the CONTROL — on a wrapper it is inert and announces nothing.',
    Specimens: FormFieldSpecimens,
  },
  {
    id: 'checkbox',
    title: 'Checkbox',
    description:
      'The native input, styled — not a hidden input behind a decorative span. Tab to it and press Space.',
    Specimens: CheckboxSpecimens,
  },
  {
    id: 'empty-state',
    title: 'EmptyState',
    description:
      'Phase 2. `level` defaults to 2 — A-3 bans an <h1> inside components/, so only not-found.tsx opts into 1.',
    Specimens: EmptyStateSpecimens,
  },
  {
    id: 'error-state',
    title: 'ErrorState',
    description:
      "PART11's register: never “Something went wrong”. onRetry is a function and the component is still Server-safe.",
    Specimens: ErrorStateSpecimens,
  },
  {
    id: 'breadcrumb',
    title: 'Breadcrumb',
    description:
      'Trail and BreadcrumbList JSON-LD from one array, so they cannot drift. Note the /legal trail has no intermediate node.',
    Specimens: BreadcrumbSpecimens,
  },
  {
    id: 'json-ld',
    title: 'JsonLd',
    description:
      'The mandatory Phase 1 escaping check. View source: a literal & must reach the wire as \\u0026, never &amp;.',
    Specimens: JsonLdSpecimens,
  },
  {
    id: 'dashboard-preview',
    title: 'DashboardPreview',
    description:
      'Three specs, six primitives, zero bespoke components. Every figure is invented sample data.',
    Specimens: DashboardPreviewSpecimens,
  },
  {
    id: 'scroll-progress',
    title: 'ScrollProgress',
    description: 'Fixed to the viewport, so it cannot live in a pane. Scroll to drive it.',
    Specimens: ScrollProgressSpecimens,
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
];

/**
 * PART4: "Maintain /dev/kitchen-sink. Render every primitive in: Light mode, Dark
 * mode, All variants, All states. This page is mandatory and acts as the visual
 * regression reference for the project."
 *
 * Composition only — every specimen lives in `sections/*.tsx`. One file would be
 * ~1200 lines and breach PART2's ~300-line rule several times over, which §12.11
 * flags as the project's most certain breach.
 *
 * Each section renders its specimens twice, in forced-light and forced-dark panes,
 * so both themes are on screen at once rather than one toggle apart. See
 * `kitchen-sink-section.tsx`.
 *
 * ═══ NO `<SkipLink>` AND NO `<main>` HERE — THE LAYOUT OWNS BOTH ═══════════════
 *
 * This file shipped in Phase 1, before the Phase 2 shell existed, and carried its
 * own. From Phase 2 until the Phase 10 audit parsed this page, it therefore emitted
 * **two skip links and two `<main id="main">` elements** — invalid HTML, two `main`
 * landmarks (1.3.1), and two elements sharing the id the skip link targets, which
 * makes the one control that exists for keyboard users land somewhere undefined.
 *
 * **It is the exact bug PROGRESS.md records Phase 3 fixing on `/`**, in the file
 * nobody thought to parse because it is "just the reference page". The reference
 * page is the one place every primitive is asserted to be correct.
 *
 * `SkipLinkSpecimens` still demonstrates the component below; a specimen is not a
 * second live instance.
 */
export default function KitchenSinkPage() {
  return (
    <>
      {/* Exactly one live instance — two fixed bars would stack on the same four
          pixels. Its own specimen section explains what to look for. */}
      <ScrollProgress />
      <div>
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
          <KitchenSinkSection
            key={id}
            id={id}
            title={title}
            description={description}
            Specimens={Specimens}
          />
        ))}
      </div>
    </>
  );
}
