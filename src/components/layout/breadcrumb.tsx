import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

import { JsonLd } from '@/components/ui/json-ld';
import { SCHEMA_CONTEXT } from '@/constants/schema';
import { absoluteUrl } from '@/lib/url';
import type { BreadcrumbListSchema } from '@/types/json-ld';
import type { BreadcrumbItem } from '@/types/navigation';
import { cn } from '@/utils/cn';

export interface BreadcrumbProps {
  readonly items: readonly BreadcrumbItem[];
  readonly className?: string;
}

/**
 * Builds `BreadcrumbList` from the SAME array the trail renders.
 *
 * This is the point of the component. Schema that disagrees with the visible page
 * is a structured-data violation, not a cosmetic mismatch — and the way that
 * happens in practice is two hand-maintained lists drifting apart. One array, two
 * renderers, no drift.
 *
 * `item` is emitted for every entry that has an `href` and omitted otherwise, which
 * matches Google exactly: required on intermediate entries, optional on the last.
 * The type already encodes this — `href` is optional on the current-page item only.
 */
function toBreadcrumbSchema(items: readonly BreadcrumbItem[], id: string): BreadcrumbListSchema {
  return {
    '@context': SCHEMA_CONTEXT,
    '@type': 'BreadcrumbList',
    '@id': id,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      ...(item.href !== undefined ? { item: absoluteUrl(item.href) } : {}),
    })),
  };
}

/**
 * PART4 (Breadcrumb): "Only on nested routes. Use schema-friendly markup."
 * Server Component. Lives in `layout/` because it is site chrome a route slots in,
 * not a content primitive.
 *
 * "Only on nested routes" is enforced by PLACEMENT, not by a prop. There is no
 * `hidden` prop; if a page should not have a breadcrumb, do not render one.
 *
 * THE `/legal` TRAP, which this component exists partly to avoid: there is no
 * `/legal` index route, so a natural-looking `Home > Legal > Privacy Policy` trail
 * links to a 404 — a Google violation and a broken-links-audit hit. The trail for a
 * legal page is `Home → Privacy Policy`, with no intermediate node. That is the
 * caller's array to get right; this component will faithfully render whatever it is
 * given, including a link to nothing.
 *
 * Markup notes:
 * - `<nav aria-label="Breadcrumb">` + `<ol>` — the canonical pattern. The ordered
 *   list is the semantics; the chevrons are `aria-hidden` decoration.
 * - **`aria-current="page"` on the final item.** This is what tells a screen reader
 *   which entry is where you are. Without it the trail is just a list of words.
 * - The final item is a `<span>`, not a link. A link to the page you are already on
 *   is a tab stop that does nothing.
 */
export function Breadcrumb({ items, className }: BreadcrumbProps) {
  if (items.length === 0) return null;

  const lastIndex = items.length - 1;
  // The trail identifies the page it sits on; the final item's position is that page.
  const currentPath = items[lastIndex]?.href;
  const schemaId = `${absoluteUrl(currentPath ?? '/')}#breadcrumb`;

  return (
    <>
      <JsonLd schema={toBreadcrumbSchema(items, schemaId)} />
      <nav aria-label="Breadcrumb" className={className}>
        <ol className="flex flex-wrap items-center gap-2">
          {items.map((item, index) => {
            const isLast = index === lastIndex;

            return (
              <li key={item.label} className="flex items-center gap-2">
                {item.href !== undefined && !isLast ? (
                  <Link
                    href={item.href}
                    className="text-small text-ink-muted underline underline-offset-4 hover:text-ink"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    aria-current={isLast ? 'page' : undefined}
                    className={cn('text-small', isLast ? 'text-ink' : 'text-ink-muted')}
                  >
                    {item.label}
                  </span>
                )}

                {!isLast ? (
                  <ChevronRight aria-hidden="true" className="size-4 text-ink-subtle" />
                ) : null}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
