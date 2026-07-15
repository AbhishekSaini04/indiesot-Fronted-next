import type { PreviewNavItem } from '@/types/preview';
import { cn } from '@/utils/cn';

export interface PreviewSidebarProps {
  readonly items: readonly PreviewNavItem[];
  readonly activeIndex?: number;
}

/**
 * Mock navigation rail. Server Component, CSS only. Dairy360 and Nexora.
 *
 * Deliberately NOT `<nav>`, NOT `<ul>`, NOT `<a>`. This is a picture of a sidebar,
 * not a sidebar — exposing it as navigation would put a screen reader into a menu
 * of links that go nowhere. The whole preview is `aria-hidden` upstream; this uses
 * plain `<div>`s so the semantics never existed to be suppressed.
 *
 * Hidden below `sm`: a 5-item rail beside a stat row at 320px leaves neither with
 * room to be legible. PART3: "Never simply shrink desktop layouts." The blocks are
 * the content; the rail is context, and context is what a small screen drops.
 */
export function PreviewSidebar({ items, activeIndex = 0 }: PreviewSidebarProps) {
  return (
    <div className="hidden w-32 shrink-0 border-r border-line bg-bg-subtle p-3 sm:block">
      <div className="flex flex-col gap-1">
        {items.map((item, index) => (
          <div
            key={item.label}
            className={cn(
              'truncate rounded-sm px-2 py-1 text-caption',
              index === activeIndex ? 'bg-surface font-medium text-ink' : 'text-ink-muted',
            )}
          >
            {item.label}
          </div>
        ))}
      </div>
    </div>
  );
}
