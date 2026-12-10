import { Button } from '@/components/ui/button';
import type { ProductSummary } from '@/types/product';

/** "Visit live site", "Get it on Google Play" and "Code on GitHub", only for the links a project has. */
export function ProjectLinks({ product }: { readonly product: ProductSummary }) {
  if (!product.liveUrl && !product.playStoreUrl && !product.githubUrl) return null;
  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        {product.liveUrl ? (
          <Button href={product.liveUrl} variant="link">
            {product.status === 'In Development' ? 'Open the app' : 'Visit live site'}
          </Button>
        ) : null}
        {product.playStoreUrl ? (
          <Button href={product.playStoreUrl} variant="link">
            Get it on Google Play
          </Button>
        ) : null}
        {product.githubUrl ? (
          <Button href={product.githubUrl} variant="link">
            Code on GitHub
          </Button>
        ) : null}
      </div>
      {product.liveNote ? (
        <p className="mt-1 text-small text-ink-muted">{product.liveNote}</p>
      ) : null}
    </div>
  );
}
