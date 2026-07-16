import { ProductCard, type ProductCardVariant } from '@/components/products/product-card';
import type { ProductSummary } from '@/types/product';
import { cn } from '@/utils/cn';

export interface ProductGridProps {
  readonly products: readonly ProductSummary[];
  readonly variant?: ProductCardVariant;
  /** Forwarded to each card's name. See `ProductCard` — `/products` passes 2. */
  readonly headingLevel?: 2 | 3;
  readonly className?: string;
}

/**
 * FIGMA (Listing): "Responsive card grid." Server Component. Two sites — `/` and
 * `/products`.
 *
 * `featured` cards carry a dashboard preview and need room to breathe, so they stop
 * at two columns even at 1280px; three previews across would render each one at
 * ~350px, where the sample table becomes unreadable and the preview stops doing its
 * job. `compact` cards are text and go to three.
 *
 * `items-stretch` is what makes `ProductCard`'s `mt-auto` CTA line up: without equal
 * row heights each card is only as tall as its own content and the buttons land at
 * three different heights. Grid gives it for free — this is the reason not to reach
 * for flex here.
 */
const VARIANT_STYLES = {
  featured: 'sm:grid-cols-2',
  compact: 'sm:grid-cols-2 lg:grid-cols-3',
} as const satisfies Record<ProductCardVariant, string>;

export function ProductGrid({
  products,
  variant = 'featured',
  headingLevel,
  className,
}: ProductGridProps) {
  if (products.length === 0) return null;

  return (
    <div className={cn('grid items-stretch gap-6', VARIANT_STYLES[variant], className)}>
      {products.map((product) => (
        <ProductCard
          key={product.slug}
          product={product}
          variant={variant}
          headingLevel={headingLevel}
        />
      ))}
    </div>
  );
}
