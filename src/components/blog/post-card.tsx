import Link from 'next/link';

import { PostMeta } from '@/components/blog/post-meta';
import { Card } from '@/components/ui/card';
import type { BlogPost } from '@/types/blog';
import { cn } from '@/utils/cn';

export type PostCardVariant = 'default' | 'featured';

export interface PostCardProps {
  readonly post: BlogPost;
  readonly variant?: PostCardVariant;
  readonly className?: string;
}

/**
 * PART4 (Blog Components): "Post Card". FIGMA: "Featured post / Grid of remaining."
 * Server Component. Two sites: `/blog` and `RelatedPosts`.
 *
 * ONE COMPONENT, TWO VARIANTS. §12.7 and §12.8's rule, the same one that keeps
 * `ProductCard` from splitting into a home card and a listing card: FIGMA's featured
 * post is this card at a larger step, not a `FeaturedPostCard`. The only differences
 * are the heading step and the description's line clamp — both decided here, in a
 * `Record`, rather than by a caller passing `className="text-h3"` into source-order
 * roulette (ADR-003).
 *
 * THE WHOLE CARD IS ONE LINK TARGET via the heading's stretched pseudo-element, and
 * this is the same call `JobCard` makes for the same reason: two anchors to one
 * destination is two tab stops announcing the same name. The category badge inside
 * `PostMeta` is deliberately NOT a link to a category listing — it would sit inside
 * the stretched area, where a nested interactive element is both a spec violation and
 * unreachable by pointer.
 *
 * No image, and that is not a gap: PART3 bans stock photography, no post has an image
 * field, and a card that reserved space for one would reserve a hole. The type carries
 * no `image` because nothing supplies one.
 */
const VARIANT_STYLES: Record<PostCardVariant, string> = {
  default: '',
  featured: 'md:p-8',
};

const TITLE_STYLES: Record<PostCardVariant, string> = {
  default: 'text-h4',
  featured: 'text-h3',
};

export function PostCard({ post, variant = 'default', className }: PostCardProps) {
  return (
    <Card
      interactive
      as="article"
      variant={variant === 'featured' ? 'elevated' : 'outlined'}
      className={cn('relative flex h-full flex-col gap-3', VARIANT_STYLES[variant], className)}
    >
      <PostMeta
        author={post.author}
        publishedAt={post.publishedAt}
        readingMinutes={post.readingMinutes}
        category={post.category}
      />

      <h3 className={cn(TITLE_STYLES[variant], 'text-ink')}>
        <Link
          href={`/blog/${post.slug}`}
          className="after:absolute after:inset-0 after:content-['']"
        >
          {post.title}
        </Link>
      </h3>

      <p className="text-small text-ink-muted">{post.description}</p>
    </Card>
  );
}
