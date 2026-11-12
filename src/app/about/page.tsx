import type { Metadata } from 'next';

import { ContactBand } from '@/components/register/contact-band';
import { RegisterRow } from '@/components/register/register-row';
import { ROUTES } from '@/constants/routes';
import { about } from '@/content/about';
import { founder } from '@/content/freelance';
import { buildMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildMetadata({
  title: 'About',
  description:
    'IndieSoft is a software development company in Sonipat, Haryana. Who we are, what we are for, and how we work with clients.',
  path: ROUTES.about,
});

export default function AboutPage() {
  return (
    <>
      <RegisterRow index={<p className="text-h4 text-ink">About</p>}>
        <h1 className="max-w-3xl text-display-l text-ink">
          A software development company that builds what your business needs.
        </h1>
        <div className="mt-8 flex max-w-2xl flex-col gap-4">
          {founder.intro.map((paragraph) => (
            <p key={paragraph} className="text-body-lg text-ink-muted">
              {paragraph}
            </p>
          ))}
          {about.story?.map((paragraph) => (
            <p key={paragraph} className="text-body-lg text-ink-muted">
              {paragraph}
            </p>
          ))}
        </div>
      </RegisterRow>

      <RegisterRow id="purpose" label="What we are for">
        <div className="flex max-w-2xl flex-col gap-4">
          <p className="text-h3 font-medium text-ink">{about.mission}</p>
          <p className="text-body-lg text-ink-muted">{about.vision}</p>
        </div>
      </RegisterRow>

      <RegisterRow id="how" label="How we build">
        <div className="flex max-w-2xl flex-col gap-12">
          {about.howWeBuild.map((item) => (
            <section key={item.id} aria-labelledby={`${item.id}-title`}>
              <h3 id={`${item.id}-title`} className="text-h3 text-ink">
                {item.title}
              </h3>
              <p className="mt-3 text-body text-ink-muted">{item.body}</p>
            </section>
          ))}
        </div>
      </RegisterRow>

      <ContactBand />
    </>
  );
}
