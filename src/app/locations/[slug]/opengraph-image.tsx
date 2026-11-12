import { OG_SIZE, ogCard } from '@/lib/og-card';
import { findLandingPage, landingPagesOf } from '@/content/landing';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'IndieSoft';

interface Props {
  readonly params: Promise<{ readonly slug: string }>;
}

export function generateStaticParams() {
  return landingPagesOf('location').map((page) => ({ slug: page.slug }));
}

export default async function Image({ params }: Props) {
  const page = findLandingPage('location', (await params).slug);
  return ogCard({
    label: 'Location',
    title: page?.h1 ?? 'IndieSoft',
    subtitle: page?.metaDescription,
  });
}
