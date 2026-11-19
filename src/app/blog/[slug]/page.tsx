import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { PostBody } from '@/components/blog/post-body';
import { Breadcrumb } from '@/components/layout/breadcrumb';
import { ContactBand } from '@/components/register/contact-band';
import { RegisterRow } from '@/components/register/register-row';
import { JsonLd } from '@/components/ui/json-ld';
import { Prose } from '@/components/ui/prose';
import { ScrollProgress } from '@/components/ui/scroll-progress';
import { ROUTES } from '@/constants/routes';
import { buildBlogPostingSchema } from '@/lib/json-ld';
import { buildMetadata } from '@/lib/metadata';
import { blogRepository } from '@/lib/repositories';
import type { BreadcrumbItem } from '@/types/navigation';

/** The slug set is closed. `/blog/anything` renders `not-found.tsx`. */
export const dynamicParams = false;

/** PART4 (Related Posts). `limit` is required — no implicit default (§12.7). */
const RELATED_LIMIT = 3;
const dateFormat = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeZone: 'UTC' });

/**
 * `posts` is `[]`, so this returns `[]` and the segment prerenders NOTHING — the same
 * shape as `/careers/[slug]`, and legal for the same reason. The day the articles
 * land, their pages appear with no change here.
 */
export async function generateStaticParams() {
  const posts = await blogRepository.getAll();
  return posts.map((post) => ({ slug: post.slug }));
}

interface PageProps {
  readonly params: Promise<{ readonly slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await blogRepository.getBySlug(slug);

  if (!post)
    return buildMetadata({
      title: 'Post not found',
      description: '',
      path: ROUTES.blog,
      index: false,
    });

  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: 'article',
    article: {
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author.name],
      section: post.category,
    },
  });
}

/**
 * `/blog/[slug]` — §11.8. Server Component except `ScrollProgress`.
 *
 * **`ScrollProgress` is client slot 8 of 9** (§13.5) and is rendered here ONLY — it
 * is not layout chrome. It was built in Phase 1 and has had no call site until now.
 *
 * ═══ THIS SEGMENT GENERATES ZERO PAGES ═════════════════════════════════════════
 *
 * `content/posts.ts` is `[]` and carries the ledger. Every part of this route is
 * therefore unexercised by the shipped build, which is why it was verified under a
 * **temporary fixture post** — built, parsed, removed before commit. A route that
 * renders zero pages cannot be verified by building it.
 *
 * ═══ THE BODY IS A `string`, AND THE PLAN CONTRADICTS ITSELF ON THAT ═══════════
 *
 * §11.8's tree says the body is "`readonly PostBlock[]`, not a string" and §12.7
 * repeats it. **`PostBlock` is defined nowhere** — not in §15, not in the type
 * inventory, not in the codebase. §15's own `BlogPost` says `readonly body: string`,
 * and that is what Phase 0 shipped.
 *
 * The conflict is left standing rather than resolved, and deliberately: **the right
 * representation cannot be chosen without a real article.** A 400–600 word technical
 * piece may want headings, code blocks and figures — or it may want four paragraphs.
 * Inventing a block union to serve content that does not exist would be a type, a
 * renderer and a discriminated switch with zero call sites, which is the speculative
 * abstraction PART9 forbids and Phases 4, 5 and 6 each declined.
 *
 * So the body renders through `Prose` as authored text. **Whoever writes the first
 * article resolves this**, with the article in front of them. `Prose`'s selectors are
 * already descendant (`[&_p]`, not `[&>p]`) precisely so a future block renderer that
 * wraps content in `<figure>`/`<section>` keeps working — §12.7 anticipated it.
 *
 * The TOC is not built (§12.12): "a placeholder is a placeholder", and the headings
 * are not structured data until the body is.
 */
export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await blogRepository.getBySlug(slug);

  // Unreachable while `dynamicParams = false` and the slug set is closed. It stays
  // because the repository is a seam: the day it points at an API, an unpublished
  // post must 404 rather than throw.
  if (!post) notFound();

  const related = await blogRepository.getRelated(post.slug, RELATED_LIMIT);

  const trail: readonly BreadcrumbItem[] = [
    { label: 'Home', href: ROUTES.home },
    { label: 'Blog', href: ROUTES.blog },
    { label: post.title },
  ];

  return (
    <>
      <JsonLd schema={buildBlogPostingSchema(post)} />
      <ScrollProgress />
      <RegisterRow
        index={
          <div className="flex flex-col gap-3">
            <Breadcrumb items={trail} />
            <p className="text-small text-ink-muted">
              <span className="font-semibold text-ink">{post.author.name}</span>, {post.author.role}
              . {dateFormat.format(new Date(post.publishedAt))}, {post.readingMinutes} min read
            </p>
          </div>
        }
      >
        <article id="post" lang={post.lang} className="max-w-2xl">
          <h1 className="text-display-l text-ink">{post.title}</h1>
          <p className="mt-6 text-body-lg text-ink-muted">{post.description}</p>
          <Prose size="lg" className="mt-12">
            <PostBody body={post.body} />
          </Prose>
        </article>
      </RegisterRow>
      {related.length > 0 ? (
        <RegisterRow id="related" label="Read next">
          <ul className="flex flex-col gap-6">
            {related.map((item) => (
              <li key={item.slug} lang={item.lang}>
                <Link
                  href={`/blog/${item.slug}`}
                  className="text-h3 text-ink decoration-margin-rule decoration-2 underline-offset-8 hover:underline"
                >
                  {item.title}
                </Link>
                <p className="mt-1 max-w-2xl text-body text-ink-muted">{item.description}</p>
              </li>
            ))}
          </ul>
        </RegisterRow>
      ) : null}
      <ContactBand />
    </>
  );
}
