import { PostCard } from '@/components/blog/post-card';
import { Heading } from '@/components/ui/heading';
import type { BlogPost } from '@/types/blog';
import { cn } from '@/utils/cn';

export interface RelatedPostsProps {
  readonly posts: readonly BlogPost[];
  readonly className?: string;
}

/**
 * PART4 (Blog Components): "Related Posts". Server Component. `/blog/[slug]` only.
 *
 * **RETURNS `null` FOR AN EMPTY LIST, and takes no `emptyState`.** That is the
 * opposite of `JobList`, deliberately, and the difference is worth stating because
 * the two look like the same problem:
 *
 * - Zero open roles is INFORMATION. A candidate came to find out whether we are
 *   hiring, and "no" is the answer they came for — so `JobList` requires an
 *   `emptyState` and says it.
 * - Zero related posts is NOT information. Nobody arrives at an article wanting to
 *   know what else resembles it, and "No related posts" answers a question they never
 *   asked while implying the archive is thin. The section simply does not exist.
 *
 * Fed by `BlogRepository.getRelated(slug, limit)`, which resolves each post's
 * **authored** `relatedSlugs` rather than computing similarity — no document
 * specifies an algorithm, and inventing a heuristic for three articles is the
 * speculative abstraction the standards reject (`blog.mock.ts`). `limit` is required
 * at the call site; there is no implicit default (§12.7).
 *
 * `<h2>` is correct here: the post's `<h1>` is its title, and this is a sibling
 * section of the article, not a subsection of it.
 */
export function RelatedPosts({ posts, className }: RelatedPostsProps) {
  if (posts.length === 0) return null;

  return (
    <div className={className}>
      <Heading level={2}>Related reading</Heading>

      <ul className={cn('mt-8 grid gap-6', posts.length > 1 && 'md:grid-cols-2 lg:grid-cols-3')}>
        {posts.map((post) => (
          <li key={post.slug}>
            <PostCard post={post} />
          </li>
        ))}
      </ul>
    </div>
  );
}
