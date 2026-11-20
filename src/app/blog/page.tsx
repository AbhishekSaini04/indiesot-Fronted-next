import type { Metadata } from 'next';

import { PostCard } from '@/components/blog/post-card';
import { ContactBand } from '@/components/register/contact-band';
import { RegisterRow } from '@/components/register/register-row';
import { ROUTES } from '@/constants/routes';
import { buildMetadata } from '@/lib/metadata';
import { blogRepository } from '@/lib/repositories';

export const metadata: Metadata = buildMetadata({
  title: 'Blog: practical guides on AI, websites and business software',
  description:
    'Practical guides for Indian business owners on AI, websites and business software: what to buy, what to build and how to choose well.',
  path: ROUTES.blog,
});

export default async function BlogPage() {
  const posts = await blogRepository.getAll();
  const featured = posts.find((post) => post.featured) ?? posts[0];
  const remaining = posts.filter((post) => post.slug !== featured?.slug);

  return (
    <>
      <RegisterRow
        index={
          <>
            <p className="text-h4 text-ink">Blog</p>
            <p className="mt-1 text-small text-ink-muted">{posts.length} articles</p>
          </>
        }
      >
        <header className="max-w-3xl">
          <p className="text-small font-semibold tracking-[0.14em] text-accent uppercase">
            IndieSoft journal
          </p>
          <h1 className="mt-4 text-display-l text-ink">
            Practical guides for running a better business.
          </h1>
          <p className="mt-5 max-w-2xl text-body-lg text-ink-muted">
            Clear advice on AI, websites and business software, written for the decisions owners
            actually have to make.
          </p>
        </header>

        {featured ? (
          <section className="mt-12" aria-labelledby="featured-article">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-6 bg-margin-rule" aria-hidden="true" />
              <h2 id="featured-article" className="text-small font-semibold text-ink-muted">
                Featured article
              </h2>
            </div>
            <PostCard post={featured} variant="featured" />
          </section>
        ) : null}

        {remaining.length > 0 ? (
          <section className="mt-14" aria-labelledby="all-articles">
            <div className="mb-6 flex items-end justify-between gap-4">
              <h2 id="all-articles" className="text-h2 text-ink">
                More to explore
              </h2>
              <p className="text-small text-ink-muted">{remaining.length} more articles</p>
            </div>
            <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {remaining.map((post) => (
                <li key={post.slug} lang={post.lang}>
                  <PostCard post={post} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </RegisterRow>
      <ContactBand />
    </>
  );
}
