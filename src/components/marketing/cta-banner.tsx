import { Button } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { isLiveTarget } from '@/content/cta';
import type { CtaBannerContent } from '@/types/marketing';
import { cn } from '@/utils/cn';

export interface CtaBannerProps {
  readonly content: CtaBannerContent;
  readonly className?: string;
}

/**
 * PART4 (CTA Banner): "Large, reusable. **No page-specific copy**." Server
 * Component. Reused across 7+ sites.
 *
 * The copy arrives as `content` and lives in `src/content/cta.ts`. That rule is the
 * whole component: `CareersCta` / `ContactCta` / `ProductCta` with the copy inline
 * is one of the duplications §12.8's reuse map exists to name.
 *
 * NOTE WHAT THIS COMPONENT DOES NOT DO: it has no `background` prop and no `dark`
 * variant. The homepage Careers CTA's full-width dark band is the **`Section`'s**
 * job (`background="dark"` → `.surface-inverse`), which re-points every token in the
 * subtree so the buttons, links and focus rings inside become band-correct with zero
 * changes here. A `variant="dark"` on this component would be a second, worse
 * implementation of a thing the token layer already does.
 *
 * THE LIVE-TARGET FILTER is the one piece of logic here, and it earns its place:
 * this banner's actions are the site's most cross-phase links. The homepage ships in
 * Phase 3 with an "Internships" button whose only legal target is
 * `/careers#internships` — an anchor that does not exist until Phase 6. Rendered
 * naively it is a button that **silently does not scroll**, which is invisible in
 * review and reads to a user as simply broken. Filtering here means the button
 * appears the moment the anchor does and nobody has to remember. See `content/cta.ts`
 * for what counts as live and why a scheduled 404 does not.
 *
 * If every action filters out, the banner still renders. A CTA band is a statement
 * with an invitation attached; the statement is not wrong just because the
 * invitation is not built yet. Dropping the whole section would delete copy PART5
 * mandates.
 */
export function CtaBanner({ content, className }: CtaBannerProps) {
  const actions = content.actions.filter((action) => isLiveTarget(action.href));

  return (
    <div className={cn('mx-auto max-w-narrow text-center', className)}>
      <Heading level={2} align="center" subtitle={content.description}>
        {content.title}
      </Heading>

      {actions.length > 0 ? (
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {actions.map((action) => (
            <Button
              key={action.href}
              href={action.href}
              variant={action.variant ?? 'primary'}
              size="lg"
            >
              {action.label}
            </Button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
