import Image from 'next/image';
import Link from 'next/link';

import { ProjectLinks } from '@/components/register/project-links';
import { ProjectVisual } from '@/components/register/project-visual';
import { Badge } from '@/components/ui/badge';
import type { ProductSummary } from '@/types/product';

/** Our own products, large: words on the left, the software on the right. */
export function WorkList({
  products,
  headingLevel = 3,
}: {
  readonly products: readonly ProductSummary[];
  readonly headingLevel?: 2 | 3;
}) {
  const Heading = `h${headingLevel}` as const;
  return (
    <div className="flex flex-col gap-20">
      {products.map((product, index) => (
        <article
          key={product.slug}
          className="grid gap-8 xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] xl:items-start"
        >
          <div>
            <Badge variant="status" status={product.status}>
              {product.status}
            </Badge>
            <Heading className="mt-3 text-h2 text-ink">
              <Link
                href={`/products/${product.slug}`}
                className="decoration-margin-rule decoration-2 underline-offset-8 hover:underline"
              >
                {product.name}
              </Link>
            </Heading>
            <p className="mt-3 text-body-lg text-ink-muted">{product.summary}</p>
            <p className="mt-4 text-small text-ink-muted">
              <span className="font-semibold text-ink">Built with </span>
              {product.tech.join(', ')}.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Link
                href={`/products/${product.slug}`}
                className="text-body font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
              >
                {`How ${product.name} works`}
              </Link>
              <ProjectLinks product={product} />
            </div>
          </div>
          <ProjectVisual product={product} priority={index === 0} />
        </article>
      ))}
    </div>
  );
}

/** Websites and apps we built: a two-column grid of screenshots. */
export function ProjectGrid({
  projects,
  mobileLimit,
}: {
  readonly projects: readonly ProductSummary[];
  /** Show only this many on phones; the rest appear from the sm breakpoint. */
  readonly mobileLimit?: number;
}) {
  return (
    <ul className="grid gap-x-10 gap-y-14 md:grid-cols-2">
      {projects.map((project, index) => (
        <li
          key={project.slug}
          className={
            mobileLimit !== undefined && index >= mobileLimit
              ? 'hidden sm:flex sm:flex-col'
              : 'flex flex-col'
          }
        >
          {project.screenshots?.desktop ? (
            <Link href={`/products/${project.slug}`} tabIndex={-1} aria-hidden="true">
              <ProjectVisual product={project} showMobile={false} />
            </Link>
          ) : project.screenshots?.mobile ? (
            <Link href={`/products/${project.slug}`} tabIndex={-1} aria-hidden="true">
              <figure className="flex aspect-[16/10] items-center justify-center overflow-hidden rounded-lg border border-line bg-surface p-4 shadow-md">
                <div className="h-full overflow-hidden rounded-xl border-4 border-ink bg-ink shadow-md">
                  <Image
                    src={project.screenshots.mobile}
                    alt={`${project.name} app on a phone`}
                    width={585}
                    height={1266}
                    loading="lazy"
                    sizes="(min-width: 1280px) 180px, (min-width: 768px) 16vw, 40vw"
                    className="h-full w-auto"
                  />
                </div>
              </figure>
            </Link>
          ) : null}
          <div
            className={project.screenshots?.desktop || project.screenshots?.mobile ? 'mt-5' : ''}
          >
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-h3 text-ink">
                <Link
                  href={`/products/${project.slug}`}
                  className="decoration-margin-rule decoration-2 underline-offset-8 hover:underline"
                >
                  {project.name}
                </Link>
              </h3>
              <Badge variant="status" status={project.status}>
                {project.status}
              </Badge>
            </div>
            <p className="mt-2 text-body text-ink-muted">{project.summary}</p>
            <p className="mt-2 text-small text-ink-muted">
              {project.role ? `${project.role}. ` : ''}
              {project.tech.join(', ')}
            </p>
            <div className="mt-3">
              <ProjectLinks product={project} />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
