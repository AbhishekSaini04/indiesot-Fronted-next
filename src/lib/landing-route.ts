import type { Metadata } from 'next';

import { findLandingPage, landingPath, landingPagesOf } from '@/content/landing';
import { buildMetadata } from '@/lib/metadata';
import type { LandingKind } from '@/types/landing';

/** Shared plumbing for the three `[slug]` landing routes. */
export function landingParams(kind: LandingKind) {
  return landingPagesOf(kind).map((page) => ({ slug: page.slug }));
}

export function landingMetadata(kind: LandingKind, slug: string): Metadata {
  const page = findLandingPage(kind, slug);
  if (!page) return {};
  return {
    ...buildMetadata({ description: page.metaDescription, path: landingPath(page) }),
    // `absolute` skips the "· IndieSoft" template: metaTitle is already written for search.
    title: { absolute: page.metaTitle },
  };
}
