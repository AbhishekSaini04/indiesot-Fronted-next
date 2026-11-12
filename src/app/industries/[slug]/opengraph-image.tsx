import { OG_SIZE, ogCard } from '@/lib/og-card';
import { findLandingPage, landingPagesOf } from '@/content/landing';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'IndieSoft';

interface Props {
  readonly params: Promise<{ readonly slug: string }>;
}

export function generateStaticParams() {
  return landingPagesOf('industry').map((page) => ({ slug: page.slug }));
}

export default async function Image({ params }: Props) {
  const page = findLandingPage('industry', (await params).slug);
  return ogCard({
    label: 'Industry',
    title: page?.h1 ?? 'IndieSoft',
    subtitle: page?.metaDescription,
  });
}
