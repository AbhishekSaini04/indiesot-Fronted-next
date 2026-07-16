import type { Metadata } from 'next';

import { PostCard } from '@/components/blog/post-card';
import { Hero } from '@/components/marketing/hero';
import { Container } from '@/components/ui/container';
import { EmptyState } from '@/components/ui/empty-state';
import { Heading } from '@/components/ui/heading';
import { Section } from '@/components/ui/section';
import { ROUTES } from '@/constants/routes';
import { buildMetadata } from '@/lib/metadata';
import { blogRepository } from '@/lib/repositories';

export const metadata: Metadata = buildMetadata({
  title: 'Blog',
  description:
    'How IndieSoft thinks and builds — engineering notes from the people who maintain Dairy360, Print360 and Nexora.',
  path: ROUTES.blog,
});

/**
 * `/blog` — §11.8. PART5: "Landing page / Categories / Latest / Featured / All
 * Posts." Server Component, zero route-specific client JS.
 *
 * NO BREADCRUMB — PART4: "Only on nested routes." `/blog` is top-level.
 *
 * ═══ `posts` IS `[]`, SO THIS RENDERS THE EMPTY STATE ══════════════════════════
 *
 * That is the honest v1 answer, not a placeholder, and it is blocked three ways —
 * any one of which is sufficient:
 *
 * 1. **Author identity and publish dates are [OWNER INPUT REQUIRED]** (§14.4.2).
 *    `BlogPost` requires `author` (name + role) and `publishedAt`; a post cannot be
 *    constructed without them. An invented byline is a claim about a real human and
 *    an invented date is machine-readable.
 * 2. **Articles 1 and 2 need owner technical detail** (§14.4.1: "Needs owner
 *    technical detail as input, but the writing is ours") — the same OQ-6 that blocks
 *    the product pages. PART5 demands "400–600 words. Honest. Technical. **No AI
 *    filler.**" A 500-word technical article about a system we cannot read IS AI
 *    filler; that is the definition.
 * 3. **Article 3's premise may be false** — see `content/posts.ts`.
 *
 * PART11 supplies the empty-state copy for the category case verbatim; this is the
 * whole-archive case, so it says what is true instead.
 *
 * ═══ THE CATEGORY FILTER IS ABSENT, AND ITS ROUTE SHAPE IS UNRESOLVED ══════════
 *
 * §11.8 draws "category filter → plain `<a>` links to `/blog?category=…` **or**
 * `/blog/category/[slug]` (route shape per §4)" — and §4 does not resolve it. Neither
 * does the route table, which lists only `/blog` and `/blog/[slug]`.
 *
 * It cannot be resolved by picking one, and that is worth writing down:
 * `/blog/category/foo` matches `DynamicRoute`'s `/blog/${string}` and would **collide
 * with `/blog/[slug]`** — a category named like a post slug is a routing bug, not a
 * design question. `?category=` reads `searchParams`, which opts the route out of
 * static rendering for a filter over a list that is currently empty.
 *
 * With zero posts there are zero categories, so the filter would render nothing under
 * either shape. **It lands with the posts**, when the real category set is known and
 * the collision can be judged against actual slugs rather than hypothetical ones.
 */
export default async function BlogPage() {
  const posts = await blogRepository.getAll();

  // PART5 names "Featured" and "All Posts" as separate sections; FIGMA draws one
  // featured post above a grid of the remainder. The featured post is not repeated in
  // the grid below it — the same post twice on one page is a duplicate link, not a
  // second section.
  const featured = posts.find((post) => post.featured);
  const rest = posts.filter((post) => post !== featured);

  return (
    <>
      <Section padding="none">
        <Hero
          eyebrow="Blog"
          title="How we think and build"
          description="Engineering notes from the people who maintain the products. Written when we have something specific to say, not on a schedule."
          primaryCta={{ label: 'Explore products', href: ROUTES.products }}
          secondaryCta={{ label: 'Start a project', href: ROUTES.contact }}
        />
      </Section>

      <Section background="subtle">
        <Container>
          {posts.length === 0 ? (
            <EmptyState
              title="No posts yet"
              description="We would rather publish nothing than publish filler. The first articles are about systems we have actually built, and they are being written by the people who built them."
              action={{ label: 'Explore products', href: ROUTES.products }}
              secondaryAction={{ label: 'Start a project', href: ROUTES.contact }}
            />
          ) : (
            <>
              {featured ? (
                <div className="mb-16">
                  <Heading level={2} eyebrow="Featured" className="mb-8">
                    Start here
                  </Heading>
                  <PostCard post={featured} variant="featured" />
                </div>
              ) : null}

              {rest.length > 0 ? (
                <>
                  <Heading level={2} eyebrow="All posts" className="mb-8">
                    Everything we have written
                  </Heading>
                  <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {rest.map((post) => (
                      <li key={post.slug}>
                        <PostCard post={post} />
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}
            </>
          )}
        </Container>
      </Section>
    </>
  );
}
