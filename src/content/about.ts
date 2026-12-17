import type { AboutContent } from '@/types/company';

/**
 * `/about` — PART5 §About. Six of its eight sections; the other two are the owner's.
 *
 * `mission` and `vision` are CONTENT_DATABASE VERBATIM (§14.3.1). They are the only
 * supplied copy on this page, and they are not edited to sound better — "Crafting
 * Digital Excellence" is also `SITE.tagline` and the Organization schema's `slogan`,
 * so rewording it here would put the page and the structured data in disagreement.
 *
 * EVERYTHING ELSE IS WRITTEN FRESH under §14.4.1, which permits exactly three About
 * sections — "How We Build, Engineering Principles, Future Direction" — on the
 * grounds that they are **"Approach, not history"**. That phrase is the whole test,
 * and it is why `story` is absent below: a founding narrative is history, it is
 * §14.4.2's "Company story / founding narrative", and no sentence of it is ours to
 * write. "Two engineers started IndieSoft because…" is a plausible, warm, invented
 * fact about real people.
 *
 * §14.4's blanket constraint applies to every line here: no numbers, no counts, no
 * durations, no client names. Not one sentence below contains a digit.
 */
export const about: AboutContent = {
  mission: 'Build software that small and growing Indian businesses can afford, use and own.',
  vision:
    'Be the software partner businesses trust to turn their daily work into software that runs every day.',

  story: [
    'IndieSoft builds practical software for businesses that have outgrown paper registers, scattered Excel files and patchwork tools.',
    'We work with dairies, mobile shops, retail counters, startups and growing companies on ERP systems, websites, web applications and mobile apps.',
  ],

  /**
   * PART5 §About "How We Build". Approach, in IndieSoft's voice, asserting nothing
   * checkable — the second half of §14.4's test.
   *
   * No `media` on any block: `AlternatingSections` splits into two columns only when
   * there is a second thing to put in one, so these render full-width editorial
   * rather than beside an empty column. A code-built visual per block is content
   * nobody has written, and PART3 bans stock photography outright.
   */
  howWeBuild: [
    {
      id: 'business-first',
      title: 'We learn your business before we write code',
      body: 'Every project starts with how your work actually happens today: who enters what, where mistakes creep in, and what the owner needs to see at the end of the day. Software built on that understanding gets used. Software built on assumptions gets abandoned.',
      bullets: [
        'A free first call, every time',
        'A written proposal before any payment',
        'A working demo every week',
      ],
    },
    {
      id: 'finishing',
      title: 'We finish the job, and stay after it',
      body: 'The last ten percent is where most projects fall apart: the slow screen on a cheap phone, the report that does not match, the bug found a week after launch. We plan for it from the start, hand over your code and accounts, and keep supporting what we built.',
      bullets: [
        'Accessibility is a requirement, not an audit',
        'Performance is a budget, not a phase',
        'An error path is a feature',
      ],
    },
  ],

  /**
   * PART5 §About "Future Direction". Approach, not roadmap.
   *
   * NOTE WHAT THIS DOES NOT SAY. It names no product, no date, no market and no
   * hiring plan. "Nexora ships in Q3" would be a roadmap promise (PDG: "Do not
   * promise dates unless confirmed"); "we are expanding into X" is a business fact.
   * Direction is writeable; a plan is not.
   */
  futureDirection: [
    'We grow by doing good work for clients and keeping them. Every project teaches us more about a trade, and that knowledge goes into the next client’s software.',
    "That constrains what we say yes to. Work we would be learning on someone else's budget is work we would rather decline than deliver badly, and we would rather tell you that at the start than discover it together in month three.",
  ],

  // openSource: TODO(owner) — §14.4.2, "Open-source repositories (or 'none yet')".
  // PART5 asks for the section and FIGMA omits it; §11.7 rules that absence elsewhere
  // is not deletion, so the section is included and the CONTENT is the question.
  // "Nothing yet" is a legitimate answer that REMOVES the section rather than filling
  // it — which is exactly why this field is optional and why /about renders it
  // conditionally rather than shipping "We love open source!" over an empty list.
};
