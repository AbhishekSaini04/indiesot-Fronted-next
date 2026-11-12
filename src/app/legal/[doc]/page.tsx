import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { RegisterRow } from '@/components/register/register-row';
import { legalDocs } from '@/content/legal';
import { buildMetadata } from '@/lib/metadata';
import { SITE } from '@/lib/site';

interface LegalPageProps {
  readonly params: Promise<{ doc: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return legalDocs.map((doc) => ({ doc: doc.slug }));
}

export async function generateMetadata({ params }: LegalPageProps): Promise<Metadata> {
  const { doc: slug } = await params;
  const doc = legalDocs.find((item) => item.slug === slug);
  if (!doc) return {};
  return buildMetadata({
    title: doc.title,
    description: doc.summary,
    path: `/legal/${doc.slug}` as '/legal/privacy',
  });
}

export default async function LegalPage({ params }: LegalPageProps) {
  const { doc: slug } = await params;
  const doc = legalDocs.find((item) => item.slug === slug);
  if (!doc) notFound();

  return (
    <RegisterRow
      index={
        <>
          <p className="text-h4 text-ink">Legal</p>
          <p className="mt-1 text-small text-ink-muted">Updated {doc.updated}</p>
        </>
      }
    >
      <h1 className="text-display-l text-ink">{doc.title}</h1>
      <p className="mt-4 max-w-2xl text-body-lg text-ink-muted">{doc.summary}</p>
      <div className="mt-12 flex max-w-2xl flex-col gap-10">
        {doc.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-h3 text-ink">{section.heading}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph} className="mt-3 text-body text-ink-muted">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
        <p className="border-t border-line pt-6 text-body text-ink-muted">
          Questions about this policy:{' '}
          <a className="text-accent underline underline-offset-4" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
          . {SITE.legalName}, {SITE.address}.
        </p>
      </div>
    </RegisterRow>
  );
}
