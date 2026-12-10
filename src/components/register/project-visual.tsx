import Image from 'next/image';

import { DashboardPreview } from '@/components/products/dashboard-preview';
import type { ProductSummary } from '@/types/product';
import { cn } from '@/utils/cn';

/**
 * A project's picture: the real desktop screenshot in a thin browser frame, with the
 * phone screenshot overlapping its corner. Falls back to the code-built preview.
 */
export function ProjectVisual({
  product,
  priority = false,
  showMobile = true,
  className,
}: {
  readonly product: ProductSummary;
  readonly priority?: boolean;
  readonly showMobile?: boolean;
  readonly className?: string;
}) {
  const shots = product.screenshots;
  if (!shots?.desktop) {
    if (shots?.mobile) {
      return (
        <figure className={cn('mx-auto w-56 sm:w-64', className)}>
          <div className="overflow-hidden rounded-[2rem] border-8 border-ink bg-ink shadow-lg">
            <Image
              src={shots.mobile}
              alt={`${product.name} app on a phone`}
              width={585}
              height={1266}
              priority={priority}
              loading={priority ? undefined : 'lazy'}
              sizes="(min-width: 640px) 256px, 224px"
              className="h-auto w-full"
            />
          </div>
        </figure>
      );
    }
    return product.dashboard ? (
      <DashboardPreview spec={product.dashboard} className={className} />
    ) : null;
  }
  const withPhone = showMobile && shots.mobile;
  return (
    <figure className={cn('relative', withPhone && 'pb-8 sm:pr-12', className)}>
      <div className="overflow-hidden rounded-lg border border-line bg-surface shadow-md">
        <div aria-hidden="true" className="flex h-6 items-center gap-1 border-b border-line px-3">
          <span className="size-2 rounded-full bg-line" />
          <span className="size-2 rounded-full bg-line" />
          <span className="size-2 rounded-full bg-line" />
        </div>
        <Image
          src={shots.desktop}
          alt={`${product.name} website on a desktop screen`}
          width={1440}
          height={900}
          priority={priority}
          loading={priority ? undefined : 'lazy'}
          sizes="(min-width: 1280px) 640px, (min-width: 768px) 60vw, 94vw"
          className="h-auto w-full"
        />
      </div>
      {withPhone ? (
        <div className="absolute right-0 bottom-0 hidden w-24 overflow-hidden rounded-xl border-4 border-ink bg-ink shadow-lg sm:block md:w-32">
          <Image
            src={shots.mobile!}
            alt={`${product.name} on a phone`}
            width={585}
            height={1266}
            loading="lazy"
            sizes="(min-width: 768px) 128px, 96px"
            className="h-auto w-full"
          />
        </div>
      ) : null}
    </figure>
  );
}
