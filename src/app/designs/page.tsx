import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { ContactBand } from '@/components/register/contact-band';
import { ProjectLinks } from '@/components/register/project-links';
import { RegisterRow } from '@/components/register/register-row';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/constants/routes';
import { products } from '@/content/products';
import { buildMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildMetadata({
  title: 'Frontend designs: websites and app screens',
  description:
    'Website and app interfaces designed and built by IndieSoft, shown on desktop and mobile: ERP dashboards, festival websites, counselling platforms and more.',
  path: ROUTES.designs,
});

/** Every project with real screenshots, shown as design work: desktop beside mobile. */
export default function DesignsPage() {
  const designs = products.filter(
    (product) => product.screenshots?.desktop && product.screenshots.mobile,
  );
  return (
    <>
      <RegisterRow
        index={
          <>
            <p className="text-h4 text-ink">Designs</p>
            <p className="mt-1 text-small text-ink-muted">{designs.length} interfaces</p>
          </>
        }
      >
        <h1 className="max-w-3xl text-display-l text-ink">Interfaces we designed and built.</h1>
        <p className="mt-5 max-w-2xl text-body-lg text-ink-muted">
          Every screen here is live, on desktop and on a phone. From dark festival sites to business
          dashboards, each one was designed for the people who use it.
        </p>
        <div className="mt-8">
          <Button href={`${ROUTES.services}/ui-ux-design`} variant="link">
            UI/UX design service
          </Button>
        </div>
      </RegisterRow>

      {designs.map((design, index) => (
        <RegisterRow key={design.slug} id={design.slug} label={design.name} meta={design.summary}>
          <div className="grid items-start gap-6 md:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]">
            <div className="overflow-hidden rounded-lg border border-line shadow-md">
              <Image
                src={design.screenshots!.desktop!}
                alt={`${design.name}, desktop design`}
                width={1440}
                height={900}
                priority={index === 0}
                loading={index === 0 ? undefined : 'lazy'}
                sizes="(min-width: 1280px) 760px, (min-width: 768px) 70vw, 94vw"
                className="h-auto w-full"
              />
            </div>
            <div className="mx-auto w-1/2 overflow-hidden rounded-2xl border-4 border-ink bg-ink shadow-md md:w-full">
              <Image
                src={design.screenshots!.mobile!}
                alt={`${design.name}, mobile design`}
                width={585}
                height={1266}
                loading={index === 0 ? undefined : 'lazy'}
                sizes="(min-width: 1280px) 240px, (min-width: 768px) 22vw, 46vw"
                className="h-auto w-full"
              />
            </div>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-2">
            <Link
              href={`/products/${design.slug}`}
              className="text-body font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
            >
              About this project
            </Link>
            <ProjectLinks product={design} />
          </div>
        </RegisterRow>
      ))}

      <ContactBand />
    </>
  );
}
