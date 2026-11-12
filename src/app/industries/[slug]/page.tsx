import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { LandingPageView } from '@/components/register/landing-page-view';
import { findLandingPage } from '@/content/landing';
import { landingMetadata, landingParams } from '@/lib/landing-route';

interface PageProps {
  readonly params: Promise<{ readonly slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return landingParams('industry');
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return landingMetadata('industry', (await params).slug);
}

export default async function Page({ params }: PageProps) {
  const page = findLandingPage('industry', (await params).slug);
  if (!page) notFound();
  return <LandingPageView page={page} />;
}
