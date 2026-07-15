import type { PreviewBadge } from '@/types/preview';
import { cn } from '@/utils/cn';

export interface PreviewTopbarProps {
  readonly title: string;
  readonly badge?: PreviewBadge;
}

/**
 * Mock in-app header. Server Component. Print360's offline indicator lives here.
 *
 * The badge is a local `<span>`, NOT `ui/badge.tsx`. PART4 restricts Badge to
 * exactly three uses — product status, blog category, technology tag — and an app's
 * connectivity indicator is a fourth. Reaching for the real Badge here would be a
 * spec violation dressed up as reuse; the correct read is that this is mock UI
 * furniture that happens to look badge-shaped, and it is `aria-hidden` upstream
 * anyway.
 */
const TONE_STYLES = {
  neutral: 'border-line bg-surface text-ink-muted',
  success: 'border-success bg-success-subtle text-success',
  warning: 'border-warning bg-warning-subtle text-warning',
} as const satisfies Record<NonNullable<PreviewBadge['tone']>, string>;

export function PreviewTopbar({ title, badge }: PreviewTopbarProps) {
  return (
    <div className="flex items-center justify-between gap-2 border-b border-line px-4 py-3">
      <span className="truncate text-caption font-medium text-ink">{title}</span>
      {badge ? (
        <span
          className={cn(
            'shrink-0 rounded-sm border px-2 py-1 text-caption',
            TONE_STYLES[badge.tone ?? 'neutral'],
          )}
        >
          {badge.label}
        </span>
      ) : null}
    </div>
  );
}
