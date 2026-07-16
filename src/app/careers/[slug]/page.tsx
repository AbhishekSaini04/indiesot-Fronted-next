import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ApplyForm } from '@/components/forms/apply-form';
import { Breadcrumb } from '@/components/layout/breadcrumb';
import { Hero } from '@/components/marketing/hero';
import { Timeline } from '@/components/marketing/timeline';
import { Container } from '@/components/ui/container';
import { FeatureList } from '@/components/ui/feature-list';
import { Heading } from '@/components/ui/heading';
import { Prose } from '@/components/ui/prose';
import { Section } from '@/components/ui/section';
import { ROUTES } from '@/constants/routes';
import { buildMetadata } from '@/lib/metadata';
import { careerRepository } from '@/lib/repositories';
import type { BreadcrumbItem } from '@/types/navigation';

/** The slug set is closed. `/careers/anything` renders `not-found.tsx`. */
export const dynamicParams = false;

/**
 * ═══ THIS SEGMENT GENERATES ZERO PAGES TODAY, AND THAT IS LEGAL ════════════════
 *
 * `openRoles` is `[]` (OQ-7), so this returns `[]`, Next prerenders nothing, and
 * `/careers/anything` 404s through `dynamicParams = false`. §11.6 anticipates exactly
 * this — "If there are zero roles, `/careers/[slug]` generates zero static paths and
 * JobPosting JSON-LD never renders; **the route still must build**" — which is why
 * this file exists now rather than arriving with the first opening. The day a role
 * lands in `content/careers.ts`, its page, its breadcrumb and its apply form appear
 * with no change here.
 *
 * Enumerated through the repository, never a literal list — the same property that
 * keeps the sitemap honest (§10.4).
 */
export async function generateStaticParams() {
  const roles = await careerRepository.getAll();
  return roles.map((role) => ({ slug: role.slug }));
}

interface PageProps {
  readonly params: Promise<{ readonly slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const role = await careerRepository.getBySlug(slug);

  if (!role)
    return buildMetadata({
      title: 'Role not found',
      description: '',
      path: ROUTES.careers,
      index: false,
    });

  return buildMetadata({
    title: role.title,
    description: role.overview,
    path: `/careers/${role.slug}`,
  });
}

/**
 * `/careers/[slug]` — §11.6, PART5 §Career Detail's seven sections.
 *
 * Overview · Responsibilities · Requirements · Preferred skills · Technology stack ·
 * Application process · Apply form. All seven ship, because unlike the product pages
 * `Career` requires every one of them — a role cannot be added half-described, which
 * is the type doing the work `content/products.ts` needs a TODO ledger to do.
 *
 * ═══ NO JobPosting JSON-LD, AND THIS IS THE ONE TO NOT "FIX" ═══════════════════
 *
 * §10.2 and §11.6 both put `JobPosting` on this route. It is not emitted, and
 * `types/json-ld.ts` already carries the ruling above the type itself:
 *
 *   > "BLOCKED IN FULL — every required property is a real-world fact that appears in
 *   > no document: datePosted, hiringOrganization (needs a legal name), jobLocation
 *   > (needs an address)… **the goal is not emitting this schema at all until
 *   > applications reach a human.**"
 *
 * Three independent reasons, any one of which is sufficient:
 *
 * 1. **`hiringOrganization` needs the legal entity name and `jobLocation` an
 *    address.** Both are OQ-5, unanswered. `Organization` ships without them because
 *    schema.org does not require them THERE; JobPosting does require them here.
 * 2. **The apply form is a mock that persists nothing.** JobPosting advertises a role
 *    into Google Jobs. `directApply` would have to be `false`, and even then the
 *    schema sends real candidates to a form that drops their application — with
 *    Google's endorsement.
 * 3. There is no role to describe.
 *
 * The type stays in `types/json-ld.ts` unused, which is deliberate: it is the record
 * of what emitting this costs. Wire it when applications reach a human AND OQ-5 is
 * answered — not when the first role lands.
 *
 * `Breadcrumb` DOES ship (it emits BreadcrumbList) — a trail is a navigational fact
 * about this site, not a claim about employment.
 */
export default async function CareerPage({ params }: PageProps) {
  const { slug } = await params;
  const role = await careerRepository.getBySlug(slug);

  // Unreachable while `dynamicParams = false` and the slug set is closed. It stays
  // because the repository is a seam: the day it points at an API, a role that closed
  // upstream must 404 rather than throw.
  if (!role) notFound();

  const trail: readonly BreadcrumbItem[] = [
    { label: 'Home', href: ROUTES.home },
    { label: 'Careers', href: ROUTES.careers },
    { label: role.title },
  ];

  return (
    <>
      <Section padding="none">
        <Container className="pt-8">
          <Breadcrumb items={trail} />
        </Container>

        {/* `type` and `location` are the two facts a candidate scans for, so they are
            the eyebrow rather than a badge — PART4 closes Badge's union to product
            status, blog category and technology tags, and an employment type is none
            of the three. */}
        <Hero
          eyebrow={`${role.type} · ${role.location}`}
          title={role.title}
          description={role.overview}
          primaryCta={{ label: 'Apply for this role', href: '#apply' }}
          secondaryCta={{ label: 'All roles', href: ROUTES.careers }}
        />
      </Section>

      <Section background="subtle">
        <Container>
          <Heading level={2} eyebrow="Overview">
            About the role
          </Heading>
          <Prose className="mt-8">
            <p>{role.overview}</p>
          </Prose>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <Heading level={2}>Responsibilities</Heading>
              <FeatureList items={role.responsibilities} variant="checklist" className="mt-6" />
            </div>

            <div>
              <Heading level={2}>Requirements</Heading>
              <FeatureList items={role.requirements} variant="checklist" className="mt-6" />
            </div>
          </div>
        </Container>
      </Section>

      <Section background="subtle">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <Heading level={2} eyebrow="Preferred skills">
                Nice to have, not required
              </Heading>
              <FeatureList items={role.preferredSkills} className="mt-6" />
            </div>

            {/* PART5 §Career Detail: "Technology Stack". This is the role's own stack
                and it is a required field on `Career` — the owner supplies it with the
                role. It is NOT `TechnologyList`, which §12.5 types as categorised
                groups with a required `note` per item; `Career.stack` is a flat string
                list, and inventing a category and a justification per entry to fit the
                richer component would be writing content, not rendering it. */}
            <div>
              <Heading level={2} eyebrow="Technology stack">
                What you would work with
              </Heading>
              <FeatureList items={role.stack} className="mt-6" />
            </div>
          </div>
        </Container>
      </Section>

      {/* PART5 §Career Detail: "Application Process". `Timeline`'s THIRD site — the
          homepage process and `/careers` hiring being the others (§12.8). PART4 lists
          "Hiring Process Timeline" as a Career Component, which is the trap: there is
          one Timeline. */}
      <Section>
        <Container>
          <Heading
            level={2}
            eyebrow="Application process"
            subtitle="What happens after you send the form, and roughly in what order."
          >
            How we will handle your application
          </Heading>

          <Timeline steps={role.process} className="mt-16" />
        </Container>
      </Section>

      <Section id="apply" background="subtle">
        <Container size="narrow">
          <Heading level={2} eyebrow="Apply">
            Apply for this role
          </Heading>

          <div className="mt-8">
            <ApplyForm jobSlug={role.slug} />
          </div>
        </Container>
      </Section>
    </>
  );
}
