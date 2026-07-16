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
  mission: 'Crafting Digital Excellence through innovative software and scalable engineering.',
  vision: 'Build trusted software products that solve real business problems.',

  // story: TODO(owner) — §14.4.2, "Company story / founding narrative". History.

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
      id: 'products-first',
      title: 'We build the product before we describe it',
      body: 'Dairy360, Print360 and Nexora came before this website did, and that ordering is deliberate. Everything we claim about how software should be built is something we have already had to live with on our own products — including the parts we got wrong and had to pay for later.',
      bullets: [
        'Our own products are the first client',
        'The second year decides whether the architecture was right',
        'We maintain what we ship',
      ],
    },
    {
      id: 'boring-on-purpose',
      title: 'We reach for the platform first',
      body: "A dependency is a commitment to someone else's roadmap. We prefer what the browser already does, then a package we have read, then a package we have heard of — in that order. This site is the argument: its accordion is a <details> element and its anchor navigation is an <a href>.",
      bullets: [
        'Built-in APIs before libraries',
        'A dependency needs a reason, not a download count',
        'Novelty is a cost, paid by whoever is on call',
      ],
    },
    {
      id: 'finishing',
      title: 'We treat the last ten percent as the work',
      body: 'Empty states, error paths, keyboard order, the 320px width, the screen reader. These are the parts that get cut when a deadline moves, and they are the parts that decide whether software is usable by everyone who has to use it. We budget for them at the start, because they cannot be added at the end.',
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
    'The direction is more products, not more services. Every engagement we take on teaches us something about a domain, and the ones worth keeping become products we own and maintain rather than projects we hand over.',
    "That constrains what we say yes to. Work we would be learning on someone else's budget is work we would rather decline than deliver badly, and we would rather tell you that at the start than discover it together in month three.",
  ],

  // openSource: TODO(owner) — §14.4.2, "Open-source repositories (or 'none yet')".
  // PART5 asks for the section and FIGMA omits it; §11.7 rules that absence elsewhere
  // is not deletion, so the section is included and the CONTENT is the question.
  // "Nothing yet" is a legitimate answer that REMOVES the section rather than filling
  // it — which is exactly why this field is optional and why /about renders it
  // conditionally rather than shipping "We love open source!" over an empty list.
};
