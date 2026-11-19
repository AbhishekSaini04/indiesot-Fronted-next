import type { Metadata } from 'next';
import Link from 'next/link';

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

const dateFormat = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeZone: 'UTC' });

export default async function BlogPage() {
  const posts = await blogRepository.getAll();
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
        <h1 className="max-w-3xl text-display-l text-ink">
          Practical guides on AI, websites and business software.
        </h1>
        <p className="mt-5 max-w-2xl text-body-lg text-ink-muted">
          What to automate, what to build, what things cost, and the questions worth asking before
          you invest.
        </p>
        <ul className="mt-12 flex flex-col">
          {posts.map((post) => (
            <li
              key={post.slug}
              lang={post.lang}
              className="border-t border-line py-8 last:border-b"
            >
              <p className="text-small text-ink-muted">
                {post.category}, {dateFormat.format(new Date(post.publishedAt))},{' '}
                {post.readingMinutes} min read
              </p>
              <h2 className="mt-2 text-h2 text-ink">
                <Link
                  href={`/blog/${post.slug}`}
                  className="decoration-margin-rule decoration-2 underline-offset-8 hover:underline"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="mt-2 max-w-2xl text-body-lg text-ink-muted">{post.description}</p>
            </li>
          ))}
        </ul>
      </RegisterRow>
      <ContactBand />
    </>
  );
}
