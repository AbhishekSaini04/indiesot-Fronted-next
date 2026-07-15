'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import type { NavLink } from '@/types/navigation';
import { cn } from '@/utils/cn';

export interface NavLinksProps {
  readonly items: readonly NavLink[];
  readonly orientation?: 'horizontal' | 'vertical';
  /** Fired after a navigation — the drawer uses it to close itself. */
  readonly onNavigate?: () => void;
  readonly className?: string;
}

/**
 * PART4 (Navbar): "Active link". Client slot 4 of 9 (§13.2).
 *
 * THIS IS THE ONLY HYDRATED NODE IN THE NAVBAR, and the scope is the point.
 * `usePathname` is client-only — a layout Server Component cannot know the route,
 * so there is no server way to render an active link. Confining that need to the
 * `<ul>` keeps `Navbar`, `Logo`, `Button` and `Footer` server-rendered around it.
 * Anything that grows this component's responsibilities grows the client bundle on
 * every route on the site.
 *
 * ACTIVE MATCHING is prefix-based for nested routes and exact for `/`. `/products`
 * must read as current while you are on `/products/dairy360` — that is what the
 * link means — but a `startsWith` test on `/` matches every route on the site, so
 * home is special-cased rather than fudged.
 *
 * `aria-current="page"` is the actual deliverable. The colour is the sighted echo
 * of it; PART7's "Never rely on color alone" applies to navigation as much as to
 * status badges, and `aria-current` plus a weight change are the other two channels.
 */
function isActive(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function NavLinks({
  items,
  orientation = 'horizontal',
  onNavigate,
  className,
}: NavLinksProps) {
  const pathname = usePathname();

  return (
    <ul
      className={cn(
        'flex',
        orientation === 'horizontal' ? 'items-center gap-1' : 'flex-col gap-1',
        className,
      )}
    >
      {items.map((item) => {
        const active = isActive(pathname, item.href);

        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? 'page' : undefined}
              onClick={onNavigate}
              className={cn(
                'flex items-center rounded-md px-3 text-small transition-colors',
                // The link is the touch target, so it owns the 44px — not the text.
                // At 320px these stack in the drawer and this is where it breaks.
                'h-(--touch-target-min)',
                active ? 'font-medium text-ink' : 'text-ink-muted hover:text-ink',
                orientation === 'vertical' && 'w-full text-body',
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
