import { FileText, GitPullRequest, ListChecks, Network } from 'lucide-react';

import { ROUTES } from '@/constants/routes';
import type { Career, CareersPage } from '@/types/career';
import type { EmptyStateContent } from '@/types/marketing';

/**
 * [OWNER INPUT REQUIRED] — no document names a single open role.
 *
 * An empty array is a valid, shippable v1 state: `/careers` renders the empty
 * state, and JobPosting JSON-LD is emitted only if real roles exist. Do not invent
 * openings — a fabricated job posting is both an honesty violation and, as
 * structured data, a search-engine one.
 *
 * §14.4.2 is precise about what one role costs: title, location, employment type,
 * `datePosted`, responsibilities, requirements. Six facts, none of them writeable.
 *
 * See PROGRESS.md (OQ-7).
 */
export const openRoles: readonly Career[] = [];

/**
 * THE `/careers` LANDING COPY.
 *
 * `headline` and `description` are CONTENT_DATABASE VERBATIM (§14.3.11) — the only
 * careers copy any document supplies, and note the one-word drift §14.3.11 flags:
 * this page says "software that **lasts**" while the homepage band says "software
 * that **matters**". Two surfaces, two headlines, both sourced, deliberately not
 * reconciled here. If the owner wants one line, the homepage band defers to this.
 *
 * `life` and `culture` are WRITTEN FRESH under §14.4.1, which marks them
 * **conditional**: "culture prose is honest only if it describes a team that exists
 * at the stated size". The constraint is honoured literally — nothing below states a
 * headcount, a benefit, a policy, an office, a salary band or a working arrangement.
 * The one size claim is "small", and it is not new: `content/cta.ts` shipped "We are
 * a small engineering team that ships products and maintains them" in Phase 3.
 *
 * §14.4's test, applied line by line: does it assert a fact about IndieSoft's people
 * or results that only the owner knows? Then it is out. Does it explain how the
 * engineering is done, in IndieSoft's voice, asserting nothing checkable? Then it
 * stays. Every sentence below is the second kind.
 */
export const careersPage: CareersPage = {
  headline: 'Join us in building software that lasts.',
  description:
    'Grow with a product-first engineering team focused on quality and continuous learning.',

  life: [
    'We are a small engineering team that builds products and then lives with them. Dairy360, Print360 and Nexora are not work we delivered and walked away from — they are software we maintain, which means the decisions we made two years ago are decisions we are still paying for, or still glad about.',
    'That shapes the work more than any process does. You will read more code than you write. You will be asked why, and "it is what the framework does" is not a complete answer. And you will meet the consequences of your own design choices, which is the fastest way anyone gets better at making them.',
    'The team is small, so the surface each person touches is wide. That is the trade on offer: less specialisation, more ownership, and fewer places for a problem to hide between two people.',
  ],

  culture: [
    {
      title: 'Review is where the work improves',
      description:
        'Code review is not a gate at the end. It is where a design gets argued about while changing it is still cheap. Expect to explain your reasoning, and expect the explanation to make the change better.',
      icon: GitPullRequest,
    },
    {
      title: 'Decisions get written down',
      description:
        'A short record of why costs an hour now and settles the argument in two years, when nobody remembers the alternatives. If a choice cannot be explained in writing, it is usually not finished.',
      icon: FileText,
    },
    {
      title: 'Wide surface, few handoffs',
      description:
        'You will follow a feature from the data model to the focus ring rather than owning one layer of it. Context is the thing that makes good judgement possible, and handoffs are where it goes missing.',
      icon: Network,
    },
    {
      title: 'The last ten percent is the job',
      description:
        'Empty states, error paths, keyboard order, the 320px width. Finishing is the part that gets skipped under pressure, and it is the part we read for in review.',
      icon: ListChecks,
    },
  ],

  // internships: TODO(owner) — §14.4.2 "Internship programme terms". The section and
  // its anchor ship without it; see `internshipsEmptyState`.
};

/**
 * PART10 (Empty States); PART11: "Explain why. Suggest the next action."
 *
 * BOTH OF THESE ARE THE PAGE'S REAL v1 STATE, not a hypothetical — `openRoles` is
 * `[]`. They are the reason `EmptyState` is a Phase 1 primitive and `JobList`'s
 * `emptyState` prop is required rather than optional.
 *
 * THE HARD PART HERE IS WHAT THEY DO NOT SAY. An empty state that explains *why*
 * there are no openings would be describing a hiring policy, and §14.4.2 assigns
 * "Internship programme terms" and the hiring process to the owner. So these state
 * the fact ("none right now"), offer the next action, and stop. "We run internships
 * when someone has time to mentor properly" would be a better empty state and a
 * fabricated one.
 */
export const rolesEmptyState: EmptyStateContent = {
  title: 'No open positions right now',
  description:
    'We are not advertising a role at the moment. If you want to be considered when that changes, tell us what you have built and what you want to work on next.',
  action: { label: 'Get in touch', href: ROUTES.contact },
};

export const internshipsEmptyState: EmptyStateContent = {
  title: 'No internship openings right now',
  description:
    'There are no internship positions open at the moment. If you would like to be considered when one opens, tell us what you are working on and what you want to learn.',
  action: { label: 'Get in touch', href: ROUTES.contact },
};
