import type { FAQ } from '@/types/faq';

/**
 * Authored pre-grouped by category, which is what removes any need for a generic
 * `groupBy` utility. Consumed by the `/contact` accordion (FAQPage schema) and by
 * `Product.faqs`.
 *
 * ═══ THE TRAP ON THIS FILE ═════════════════════════════════════════════════════
 *
 * §14.4.1 lists FAQ answers as WRITE FRESH. §14.2's inventory says PART5 supplies
 * "**categories only, not one question or answer**". Both are true, and together they
 * make this the easiest file in the codebase to fabricate in:
 *
 * > **An answer that states a price, an SLA, a turnaround, a team size or a location
 * > is an owner fact wearing a question mark.**
 *
 * A question is an invitation to state one. "How much does a project cost?" has no
 * honest answer here, so it is not asked. The test is §14.4's, unchanged: does the
 * answer assert a fact about IndieSoft, its clients, its people or its results that
 * only the owner knows? Then the QUESTION does not ship either — a question with a
 * hedged non-answer is worse than no question, because it looks like evasion rather
 * than absence.
 *
 * WHAT IS DELIBERATELY NOT ASKED, and each is a real question a visitor has:
 *
 *   - "How much does a project cost?"        pricing — owner
 *   - "How long does a project take?"        turnaround — owner
 *   - "How quickly will you reply?"          response time — OQ-5
 *   - "Where are you based?"                 address — OQ-5
 *   - "How big is the team?"                 headcount — owner
 *   - "What is your stack?"                  §14.3.10: the stack is unconfirmed
 *   - "Do you offer support contracts?"      an SLA — owner
 *
 * Seven absent questions across five categories is why this list is short. It is the
 * honest length. **Do not pad it.**
 *
 * FIVE CATEGORIES, and Support has one entry because it is the category most made of
 * owner facts — every "how do I reach you about X" needs a channel that OQ-5 blocks.
 * The one answerable Support question points at the form on the same page, which is
 * the only channel that exists.
 *
 * PDG §FAQ: "Avoid duplicate answers across products" — a CONTENT constraint on this
 * file, not a reason for a second component. `Product.faqs` shares this type.
 */
export const faqs: readonly FAQ[] = [
  // ─── Company ──────────────────────────────────────────────────────────────────
  {
    id: 'what-indiesoft-does',
    question: 'What does IndieSoft do?',
    answer:
      'We build our own software products — Dairy360, Print360 and Nexora — and we take on engineering work in the same areas we built them in. The products came first, which is why we are willing to describe how we work rather than just what we charge for.',
    category: 'Company',
  },
  {
    id: 'products-or-services',
    question: 'Are you a product company or an agency?',
    answer:
      'Both, and the order matters. The products are ours to maintain, so every decision we make on them we live with. That is what the services are built on — we are not describing an approach we read about.',
    category: 'Company',
  },

  // ─── Products ─────────────────────────────────────────────────────────────────
  {
    id: 'which-products',
    question: 'Which products have you built?',
    answer:
      'Three. Dairy360 is a multi-tenant dairy ERP covering milk collection, SNF/FAT analytics, accounting, inventory and payments. Print360 is an offline-first React Native application for Bluetooth thermal printing, QR and invoices. Nexora covers admissions, attendance, examination and communication.',
    category: 'Products',
  },
  {
    id: 'product-availability',
    question: 'Can I use these products in my business?',
    answer:
      'Dairy360 and Print360 are available; Nexora is in development. Whether one of them fits your setup is a conversation rather than a checkbox, so tell us what you are running today and we will tell you honestly whether it is a fit.',
    category: 'Products',
  },

  // ─── Services ─────────────────────────────────────────────────────────────────
  {
    id: 'what-work',
    question: 'What kind of engineering work do you take on?',
    answer:
      'Six areas: product engineering, web, mobile, desktop, cloud and DevOps, and AI. Each one is something we do on our own products first — the services page describes what that means in each area.',
    category: 'Services',
  },
  {
    id: 'right-team',
    question: 'How do I know if you are the right team for my project?',
    answer:
      'Tell us what you are building and what it has to do, and we will tell you honestly whether we are. Work we would be learning on your budget is work we would rather decline than deliver badly.',
    category: 'Services',
  },
  {
    id: 'existing-codebase',
    question: 'Will you work on an existing codebase?',
    answer:
      'Yes, and it is worth saying what we will do first: read it. An inherited system has reasons for being the way it is, and the ones that are not obvious are usually the ones that matter. We would rather spend the first week understanding it than the third undoing a rewrite.',
    category: 'Services',
  },

  // ─── Careers ──────────────────────────────────────────────────────────────────
  {
    id: 'are-you-hiring',
    question: 'Are you hiring?',
    answer:
      'Every role we are advertising is listed on the careers page. If nothing is listed there, we are not advertising one right now — but the page explains how to be considered when that changes.',
    category: 'Careers',
  },
  {
    id: 'internships',
    question: 'Do you take interns?',
    answer:
      'Internships are listed on the careers page alongside open roles, in their own section. If none are listed, none are open at the moment.',
    category: 'Careers',
  },

  // ─── Support ──────────────────────────────────────────────────────────────────
  {
    id: 'product-support',
    question: 'How do I report a problem with one of your products?',
    answer:
      'Use the form on this page and choose Support as the subject. Tell us which product, what you did, and what happened instead — the third part is the one people leave out and the one we need.',
    category: 'Support',
  },
];
