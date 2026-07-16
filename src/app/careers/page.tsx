import type { Metadata } from 'next';

import { JobList } from '@/components/careers/job-list';
import { CtaBanner } from '@/components/marketing/cta-banner';
import { EditorialTwoColumn } from '@/components/marketing/editorial-two-column';
import { FeatureGrid } from '@/components/marketing/feature-grid';
import { Hero } from '@/components/marketing/hero';
import { Container } from '@/components/ui/container';
import { Heading } from '@/components/ui/heading';
import { Prose } from '@/components/ui/prose';
import { Section } from '@/components/ui/section';
import { ROUTES } from '@/constants/routes';
import { careersPage, internshipsEmptyState, rolesEmptyState } from '@/content/careers';
import { contactCta } from '@/content/cta';
import { buildMetadata } from '@/lib/metadata';
import { careerRepository } from '@/lib/repositories';

export const metadata: Metadata = buildMetadata({
  title: 'Careers',
  description:
    'What it is like to work at IndieSoft: a small engineering team that builds its own products and then maintains them, and how to reach us about joining.',
  path: ROUTES.careers,
});

/**
 * `/careers` — §11.6. Server Component, zero route-specific client JS.
 *
 * Reads roles through `careerRepository`, never `content/careers` directly — the same
 * seam `/products` uses, and the reason every method is already `async`. The landing
 * COPY comes from the content module directly, because it is marketing prose rather
 * than an entity collection; that split is the same one `/services` documents.
 *
 * NO BREADCRUMB — PART4: "Only on nested routes." `/careers` is top-level.
 *
 * ═══ THE INTERNSHIPS ANCHOR IS LOAD-BEARING ════════════════════════════════════
 *
 * `<section id="internships">` is the target of the homepage's Careers CTA
 * ("Internships"), which has rendered as NOTHING since Phase 3 because
 * `content/cta.ts`'s live-target set deliberately withheld it until this id existed.
 * **Phase 6 uncomments `/careers#internships` in `LIVE_TARGETS`, and that button now
 * appears.** §14.2.1: a missing anchor is the failure that set exists to catch —
 * it lands on a real page and silently does not scroll, which is invisible in review
 * and reads to a user as a broken button.
 *
 * Its id must not be renamed. It is referenced from `content/cta.ts`, not derived.
 *
 * ═══ TWO OF §11.6's SIX SECTIONS ARE ABSENT ════════════════════════════════════
 *
 * §11.6 renders "Hiring process" → `Timeline` and "Benefits" → `FeatureGrid`. Neither
 * ships, and both are [OWNER INPUT REQUIRED] BY NAME in §14.4.2 — "Hiring process
 * steps" and "Employee benefits", listed as Phase 6 blockers alongside the open roles
 * themselves.
 *
 * Neither is prose we could write carefully. **An employee benefit is a contractual
 * fact** — inventing "flexible hours" or "a learning budget" is not a copy liberty,
 * it is a claim a candidate could accept a job on. The hiring process is the same
 * shape: "Screen → Take-home → Pair → Offer" describes a process that either exists
 * or does not, and a candidate would prepare for it. Unlike the seven DEVELOPMENT
 * process steps, which PART5 names verbatim (§14.3.7), no document names a single
 * hiring stage.
 *
 * `Timeline` is already built and used twice; the gap is the content, not the
 * component. Both sections appear the moment `CareersPage` grows the fields — which
 * `types/career.ts` deliberately does NOT declare yet, so that adding them is a
 * decision rather than an autocomplete.
 *
 * ═══ WHAT DOES SHIP ════════════════════════════════════════════════════════════
 *
 * Hero (CONTENT_DATABASE verbatim, §14.3.11) · Life at IndieSoft · Engineering
 * culture · Internships · Open positions · CTA. The last two render `EmptyState`,
 * because `openRoles` is `[]` and that is the honest v1 answer (OQ-7) rather than a
 * placeholder. PART3's "No repeated layouts" holds down the page: a hero, a sticky
 * editorial rail, a feature grid, two empty states, a band.
 */
export default async function CareersPage() {
  const roles = await careerRepository.getAll();

  // The two lists §11.6 renders. `EmploymentType` is the discriminator rather than a
  // second array in the content layer — one source of truth for "what roles exist",
  // partitioned at the point of use. `openRoles` is `[]`, so both are empty today and
  // both branches below resolve to their empty state.
  const internships = roles.filter((role) => role.type === 'Internship');
  const jobs = roles.filter((role) => role.type !== 'Internship');

  return (
    <>
      <Section padding="none">
        <Hero
          eyebrow="Careers"
          title={careersPage.headline}
          description={careersPage.description}
          // Section names, not promises. "See our open positions" would be a mild
          // lie on a page whose honest answer today is that there are none — the
          // label has to survive `openRoles` being empty, because it is.
          primaryCta={{ label: 'Open positions', href: '#open-positions' }}
          secondaryCta={{ label: 'Internships', href: '#internships' }}
        />
      </Section>

      {/* PART5 §Careers "Life at IndieSoft". The sticky rail is the layout that makes
          three paragraphs read as one argument rather than a wall. */}
      <Section background="subtle">
        <Container>
          <EditorialTwoColumn
            heading={
              <Heading level={2} eyebrow="Life at IndieSoft">
                What the work is actually like
              </Heading>
            }
          >
            <Prose>
              {careersPage.life.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Prose>
          </EditorialTwoColumn>
        </Container>
      </Section>

      {/* PART5 §Careers "Engineering culture". Distinct from the homepage's six
          principles by construction: those are what we hold clients to, these are
          what a day here looks like. If a future edit makes one restate the other,
          delete the newer one. */}
      <Section>
        <Container>
          <Heading
            level={2}
            eyebrow="Engineering culture"
            subtitle="Four things that are true of the work here, and that we would rather you knew before you applied than after."
          >
            How we work together
          </Heading>

          <FeatureGrid items={careersPage.culture} columns={2} className="mt-12" />
        </Container>
      </Section>

      {/* Hiring process → DEFERRED (§14.4.2, "Hiring process steps"). See header. */}
      {/* Benefits        → DEFERRED (§14.4.2, "Employee benefits"). See header. */}

      {/* THE ANCHOR THE HOMEPAGE CTA POINTS AT. Do not rename this id. */}
      <Section id="internships" background="subtle">
        <Container>
          <Heading level={2} eyebrow="Internships">
            Internships
          </Heading>

          {/* `careersPage.internships` is TODO(owner) — §14.4.2, "Internship programme
              terms". The section, its heading and its anchor ship without it; the
              prose renders only when the owner supplies some. A description of a
              programme we cannot describe is the one thing that must not go here. */}
          {careersPage.internships ? (
            <Prose className="mt-8">
              <p>{careersPage.internships}</p>
            </Prose>
          ) : null}

          <JobList roles={internships} emptyState={internshipsEmptyState} className="mt-12" />
        </Container>
      </Section>

      <Section id="open-positions">
        <Container>
          <Heading level={2} eyebrow="Open positions">
            Roles we are hiring for
          </Heading>

          <JobList roles={jobs} emptyState={rolesEmptyState} className="mt-12" />
        </Container>
      </Section>

      <Section background="subtle">
        <Container>
          <CtaBanner content={contactCta} />
        </Container>
      </Section>
    </>
  );
}
