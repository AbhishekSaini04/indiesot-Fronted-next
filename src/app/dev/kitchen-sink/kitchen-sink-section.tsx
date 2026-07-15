import type { ComponentType, ReactNode } from 'react';

import { Container } from '@/components/ui/container';
import { cn } from '@/utils/cn';

/**
 * Props every specimen component receives. Most ignore both.
 *
 * `idPrefix` is not optional decoration — it is what keeps the two panes from
 * colliding. Each section is rendered TWICE, so any specimen containing a real
 * `id` (every FormField, every Checkbox) would emit that id twice on one page.
 * Duplicate ids are not a cosmetic problem here: `htmlFor` resolves to the FIRST
 * match in the document, so the dark pane's labels would focus the light pane's
 * inputs — breaking the precise behaviour those specimens exist to demonstrate.
 */
export interface SpecimensProps {
  readonly idPrefix: string;
}

/**
 * The light/dark pane frame. THIS is the mechanism that makes the page a visual
 * regression reference rather than a demo.
 *
 * Each section renders its specimens TWICE, side by side, in forced-light and
 * forced-dark regions. Both themes are therefore on screen simultaneously and a
 * reviewer diffs them with their eyes instead of toggling and remembering. With all
 * automated testing deferred, this page is the project's only visual regression
 * mechanism and the Phase 10/11 audits depend on it.
 *
 * The panes force their theme with the `.light` / `.dark` scoped regions from
 * globals.css §1–2 rather than inheriting the page's, so the comparison holds
 * whichever theme the page itself is in — including when the ThemeToggle has
 * flipped it to dark.
 */
function ThemePane({
  theme,
  children,
}: {
  readonly theme: 'light' | 'dark';
  readonly children: ReactNode;
}) {
  return (
    <div className={cn('overflow-hidden rounded-lg border border-line', theme)}>
      <div className="border-b border-line bg-bg-subtle px-4 py-2">
        <p className="text-caption uppercase tracking-wide text-ink-muted">{theme}</p>
      </div>
      <div className="bg-bg p-6 text-ink">{children}</div>
    </div>
  );
}

export interface KitchenSinkSectionProps {
  readonly id: string;
  readonly title: string;
  readonly description?: string;
  /**
   * The specimen COMPONENT, not rendered children. The frame instantiates it once
   * per pane so it can hand each copy a distinct `idPrefix` — which a pre-rendered
   * `children` element could not receive.
   */
  readonly Specimens: ComponentType<SpecimensProps>;
}

export function KitchenSinkSection({ id, title, description, Specimens }: KitchenSinkSectionProps) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-line py-12">
      <Container size="wide">
        <header className="mb-6">
          <h2 className="text-h3 text-ink">{title}</h2>
          {description ? (
            <p className="mt-2 max-w-narrow text-small text-ink-muted">{description}</p>
          ) : null}
        </header>
        <div className="grid gap-4 lg:grid-cols-2">
          <ThemePane theme="light">
            <Specimens idPrefix={`${id}-light`} />
          </ThemePane>
          <ThemePane theme="dark">
            <Specimens idPrefix={`${id}-dark`} />
          </ThemePane>
        </div>
      </Container>
    </section>
  );
}
