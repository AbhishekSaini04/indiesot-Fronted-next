import 'server-only';

import { posts } from '@/content/posts';
import type { BlogPost } from '@/types/blog';
import type { BlogRepository } from '@/types/repositories';

const byNewestFirst = (a: BlogPost, b: BlogPost): number =>
  b.publishedAt.localeCompare(a.publishedAt);

/**
 * Sorting lives here rather than in a free-floating `sortByDate` util: ordering is
 * the repository's job, and a shared sorter invites callers to re-sort and
 * duplicate the rule.
 */
export const mockBlogRepository: BlogRepository = {
  getAll: async () => [...posts].sort(byNewestFirst),

  getBySlug: async (slug) => posts.find((post) => post.slug === slug) ?? null,

  /**
   * Resolves the post's AUTHORED `relatedSlugs` rather than computing similarity.
   * No document specifies an algorithm, and inventing a heuristic for three
   * articles is exactly the speculative abstraction the standards reject.
   * Self is excluded defensively in case a post lists its own slug.
   */
  getRelated: async (slug, limit) => {
    const post = posts.find((candidate) => candidate.slug === slug);
    if (!post) return [];

    return post.relatedSlugs
      .filter((relatedSlug) => relatedSlug !== slug)
      .map((relatedSlug) => posts.find((candidate) => candidate.slug === relatedSlug))
      .filter((candidate): candidate is BlogPost => candidate !== undefined)
      .slice(0, limit);
  },
};
