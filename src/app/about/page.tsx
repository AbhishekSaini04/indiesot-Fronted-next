import type { Metadata } from 'next';

import { ContactBand } from '@/components/register/contact-band';
import { FounderRow } from '@/components/register/founder-card';
import { RegisterRow } from '@/components/register/register-row';
import { JsonLd } from '@/components/ui/json-ld';
import { ROUTES } from '@/constants/routes';
import { about } from '@/content/about';
import { founder } from '@/content/freelance';
import { buildFounderSchema } from '@/lib/json-ld';
import { buildMetadata } from '@/lib/metadata';
import { SITE } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'About & Founder',
  description:
    'IndieSoft (indiesoft.in) is a software development company founded and owned by Abhishek Saini in Sonipat, Haryana. We build Dairy360, Split360, Print360, GSM360, websites, apps and custom ERPs.',
  path: ROUTES.about,
  keywords: [
    'Abhishek Saini IndieSoft',
    'founder of IndieSoft',
    'owner of IndieSoft',
    'owner of indiesoft.in',
    'founder of indiesoft.in',
    'IndieSoft software company',
  ],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd schema={buildFounderSchema()} />
      <RegisterRow index={<p className="text-h4 text-ink">About</p>}>
        <h1 className="max-w-3xl text-display-l text-ink">
          A software development company that builds what your business needs.
        </h1>
        <div className="mt-8 flex max-w-2xl flex-col gap-4">
          {about.story?.map((paragraph) => (
            <p key={paragraph} className="text-body-lg text-ink-muted">
              {paragraph}
            </p>
          ))}
        </div>
      </RegisterRow>

      <FounderRow
        founder={founder}
        city={SITE.city}
        links={[
          { label: 'LinkedIn', href: SITE.social.linkedin },
          { label: 'GitHub', href: SITE.social.github },
        ]}
      />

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
