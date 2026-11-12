import { OG_SIZE, ogCard } from '@/lib/og-card';
import { posts } from '@/content/posts';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'IndieSoft blog';

interface Props {
  readonly params: Promise<{ readonly slug: string }>;
}

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function Image({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  return ogCard({
    label: post?.lang === 'hi' ? 'Blog (in Hindi)' : 'Blog',
    // The card font is Latin-only, so Hindi posts carry an English card title.
    title: post?.ogTitle ?? post?.title ?? 'IndieSoft blog',
    subtitle: post?.lang ? undefined : post?.description,
  });
}
