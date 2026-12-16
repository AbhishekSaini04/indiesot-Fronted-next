import Link from 'next/link';

import type { FooterColumn as FooterColumnData } from '@/types/navigation';

export interface FooterColumnProps {
  readonly column: FooterColumnData;
}

/**
 * One footer column. Server Component. ×4.
 *
 * RENDERS NOTHING WHEN IT HAS NO LINKS, and that is the mechanism the whole
 * data-driven footer rests on. PART3 mandates a Legal column, but `/legal/privacy`
 * and `/legal/terms` do not exist until Phase 7 — rendering them now would ship two
 * 404s to every page on the site. An empty column disappears instead, Phase 7 adds
 * the entries to `content/navigation.ts`, and the column appears with no component
 * change and no dead link ever rendered.
 *
 * Each column is its own `<nav>` with an accessible name. A footer with four
 * unlabelled link lists gives a screen-reader user four identical "navigation"
 * landmarks; `aria-labelledby` pointing at the visible heading is what makes them
 * tellable apart in a landmark list.
 *
 * The 44px row height is not padding for looks — at 320px these stack into a single
 * column of touch targets, and A-4 names the footer as exactly where target size
 * breaks.
 */
export function FooterColumn({ column }: FooterColumnProps) {
  if (column.links.length === 0) return null;

  const headingId = `footer-${column.title.toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <nav aria-labelledby={headingId}>
      <h2 id={headingId} className="text-caption text-ink-subtle">
        {column.title}
      </h2>
      <ul className="mt-3 flex flex-col">
        {column.links.map((link) => (
          <li key={link.href}>
            {link.href.endsWith('.xml') ? (
              <a
                href={link.href}
                className="flex h-(--touch-target-min) items-center text-small text-ink-muted transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ) : (
              <Link
                href={link.href}
                className="flex h-(--touch-target-min) items-center text-small text-ink-muted transition-colors hover:text-ink"
              >
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
