import type { Metadata } from 'next';
import Link from 'next/link';

import { ContactBand } from '@/components/register/contact-band';
import { RegisterRow } from '@/components/register/register-row';
import { ROUTES } from '@/constants/routes';
import { landingPagesOf, landingPath } from '@/content/landing';
import { buildMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildMetadata({
  title: 'Industries',
  description:
    'Software for dairies, mobile shops, print and retail counters, and other Indian businesses, built by IndieSoft.',
  path: ROUTES.industries,
});

export default function IndustriesPage() {
  const industries = landingPagesOf('industry');
  return (
    <>
      <RegisterRow index={<p className="text-h4 text-ink">Industries</p>}>
        <h1 className="max-w-3xl text-display-l text-ink">
          Software for the businesses we know best.
        </h1>
        <p className="mt-5 max-w-2xl text-body-lg text-ink-muted">
          We have built software for these industries, so we already know how their work runs before
          the first call.
        </p>
        <ul className="mt-12 flex flex-col">
          {industries.map((page) => (
            <li key={page.slug} className="border-t border-line py-8 last:border-b">
              <h2 className="text-h2 text-ink">
                <Link
                  href={landingPath(page)}
                  className="decoration-margin-rule decoration-2 underline-offset-8 hover:underline"
                >
                  {page.name}
                </Link>
              </h2>
              <p className="mt-2 max-w-2xl text-body-lg text-ink-muted">{page.metaDescription}</p>
            </li>
          ))}
        </ul>
      </RegisterRow>
      <ContactBand />
    </>
  );
}
