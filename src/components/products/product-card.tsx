import { ArrowRight } from 'lucide-react';
import type { ElementType } from 'react';

import { DashboardPreview } from '@/components/products/dashboard-preview';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { FeatureList } from '@/components/ui/feature-list';
import type { ProductSummary } from '@/types/product';
import { cn } from '@/utils/cn';

export type ProductCardVariant = 'featured' | 'compact';

export interface ProductCardProps {
  readonly product: ProductSummary;
  readonly variant?: ProductCardVariant;
  readonly showPreview?: boolean;
  readonly showHighlights?: boolean;
  /**
   * The product name's SEMANTIC level. Visually always the h3 step — this moves the
   * tag, not the size, the same decoupling `AlternatingSections` uses and `Heading`'s
   * `as` prop exists for.
   *
   * Defaults to 3, which is what the homepage needs: its cards sit under the
   * "Software we own end to end" `<h2>`. **`/products` passes 2**, because there the
   * cards are the page's top-level content directly under the hero's `<h1>` — and 3
   * skipped a level. Found in the Phase 10 audit by parsing the emitted outline;
   * shipped since Phase 4 (PART4: "Maintain heading hierarchy").
   */
  readonly headingLevel?: 2 | 3;
  readonly className?: string;
}

/**
 * PART3 (Product Cards): Name · Status Badge · Description · Technologies · Feature
 * Highlights · Dashboard Preview · CTA. PART4: "Fields: Name, Status, Description,
 * Stack, Preview, CTA." Server Component.
 *
 * **THIS IS "THE NAMED RISK" (§12.8).** FIGMA gives the home card a dashboard
 * preview; PART5's `/products` card fields have none. The naive build is
 * `HomeProductCard` + `ProductsListCard`. It is ONE component with a `variant` and a
 * `showPreview` — most-specific resolves the field-set difference cleanly, because
 * PART5 governs `/products` and FIGMA governs the home card. A variant, not two
 * components.
 *
 * Takes `ProductSummary`, not `Product`. A card is a listing surface: it needs
 * name/status/summary/highlights/dashboard/cta and none of the eleven page sections.
 * That split is what lets the homepage ship while Phase 4 stays blocked on OQ-6 —
 * see `types/product.ts`.
 *
 * PART7 — "Never rely on color alone": `Badge variant="status"` renders the status
 * TEXT plus a distinct icon per status. The card's border never encodes status.
 *
 * `interactive` is deliberately absent. PART10: "Hover only when interactive", and
 * the card is not a link — the CTA inside it is. A hover state on a non-clickable
 * card promises a click target that is not there, and wrapping the whole card in a
 * link would swallow the CTA into it.
 */
export function ProductCard({
  product,
  variant = 'featured',
  showPreview = variant === 'featured',
  showHighlights = true,
  headingLevel = 3,
  className,
}: ProductCardProps) {
  // `h2` | `h3`. Capitalized because JSX reads a lowercase tag as a literal element.
  const HeadingTag: ElementType = `h${headingLevel}`;

  return (
    <Card variant="outlined" as="article" className={cn('flex h-full flex-col', className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <product.icon aria-hidden="true" className="size-5 text-accent" />
          <HeadingTag className="text-h3 text-ink">{product.name}</HeadingTag>
        </div>
        <Badge variant="status" status={product.status}>
          {product.status}
        </Badge>
      </div>

      <p className="mt-3 text-small text-ink-muted">{product.summary}</p>

      {showPreview ? (
        // PART3: "Dashboard previews are handcrafted using HTML/CSS. No screenshots."
        // Every figure inside is illustrative sample data and the preview's own
        // figcaption says so — see content/products.ts.
        <div className="mt-6">
          {product.dashboard ? <DashboardPreview spec={product.dashboard} /> : null}
        </div>
      ) : null}

      {showHighlights ? (
        <FeatureList items={product.highlights} variant="checklist" className="mt-6" />
      ) : null}

      {/* `mt-auto` pins the CTA to the bottom regardless of how many highlights each
          product has — Dairy360 has six and Nexora four, so without this the three
          cards in a grid would have their buttons at three different heights. */}
      <div className="mt-auto pt-6">
        <Button href={product.cta.href} variant="link" iconRight={ArrowRight}>
          {product.cta.label}
        </Button>
      </div>
    </Card>
  );
}
