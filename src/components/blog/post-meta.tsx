import { Badge } from '@/components/ui/badge';
import type { Author } from '@/types/blog';
import { cn } from '@/utils/cn';

export interface PostMetaProps {
  readonly author: Author;
  /** ISO 8601. */
  readonly publishedAt: string;
  readonly readingMinutes: number;
  readonly category: string;
  /** The category badge is the card's own; the detail hero renders it separately. */
  readonly showCategory?: boolean;
  readonly className?: string;
}

/**
 * PART4 (Blog Components): "Author metadata / Reading time / Category badge." Server
 * Component. Two sites: `/blog/[slug]`'s hero and `PostCard`.
 *
 * **`<time dateTime>` IS THE POINT OF THIS COMPONENT.** A date rendered as text is a
 * string; wrapped in `<time dateTime="2026-07-16">` it is a machine-readable date
 * that assistive tech announces correctly and that agrees with `BlogPosting`'s
 * `datePublished`. Those two must never disagree — same fact, two renderings — which
 * is why both read `post.publishedAt` and neither reformats it.
 *
 * `Intl.DateTimeFormat` with an EXPLICIT locale and time zone, not the runtime's.
 * `toLocaleDateString()` with no arguments formats against the SERVER's locale at
 * build time and the BROWSER's on the client — the same post renders "16 July 2026"
 * in one and "7/16/2026" in the other, which is a hydration mismatch that only
 * appears on machines configured differently from CI. `SITE.locale` is 'en'; UTC is
 * named because a date-only string parses as midnight UTC and a negative-offset time
 * zone would render the previous day.
 *
 * `readingMinutes` is COMPUTED FROM THE BODY by the content layer, never asserted —
 * `types/blog.ts` says so. This component only renders it.
 *
 * The category badge is `Badge variant="category"` — one of PART4's three sanctioned
 * uses, and this is its first real one.
 */
const DATE_FORMAT = new Intl.DateTimeFormat('en', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export function PostMeta({
  author,
  publishedAt,
  readingMinutes,
  category,
  showCategory = true,
  className,
}: PostMetaProps) {
  return (
    <div className={cn('flex flex-wrap items-center gap-x-3 gap-y-2 text-caption', className)}>
      {showCategory ? <Badge variant="category">{category}</Badge> : null}

      <span className="text-ink">{author.name}</span>
      <span aria-hidden="true" className="text-ink-subtle">
        ·
      </span>
      <span className="text-ink-muted">{author.role}</span>

      <span aria-hidden="true" className="text-ink-subtle">
        ·
      </span>
      <time dateTime={publishedAt} className="text-ink-muted">
        {DATE_FORMAT.format(new Date(publishedAt))}
      </time>

      <span aria-hidden="true" className="text-ink-subtle">
        ·
      </span>
      {/* "min read" spelled out rather than abbreviated: a screen reader says "min"
          as a word, and the unit is not worth the ambiguity to save four characters. */}
      <span className="text-ink-muted">{readingMinutes} min read</span>
    </div>
  );
}
