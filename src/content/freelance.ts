import type { FAQ } from '@/types/faq';
import type { Founder, ProcessStep, ServiceRate, Testimonial } from '@/types/freelance';

/**
 * EVERYTHING A FREELANCE CLIENT CHECKS BEFORE THEY MESSAGE YOU.
 * Owner fills the nulls. A null never renders as a made-up value.
 */

export const homeHero = {
  title: 'We design and build websites, apps and software for your business.',
  description:
    'IndieSoft is a software development company in Sonipat, Haryana. Websites, mobile apps, ERP software, UI/UX design and AI videos for businesses across India.',
  promises: [
    'Free first call and a written quote',
    '40% advance, 60% after delivery',
    'You own the code and every account',
  ],
} as const;

/**
 * The six services, matching the site's service pages. Prices: web development and
 * enterprise apps set by the owner (12 Nov 2026); the rest are suggested and need the
 * owner's confirmation. `time` is still TODO(owner).
 */
export const serviceRates: readonly ServiceRate[] = [
  {
    id: 'design',
    work: 'UI/UX design',
    includes:
      'Screens and clickable prototypes for your website or app, designed around your users, then built as production frontend code if you want.',
    from: '₹5,000',
    time: null,
  },
  {
    id: 'website',
    work: 'Web development',
    includes:
      'Business websites and web apps that load fast on phones, show up on Google and bring enquiries.',
    from: '₹3,000',
    time: null,
  },
  {
    id: 'software',
    work: 'Enterprise applications',
    includes:
      'ERP, CRM, billing, inventory and portals, built around how your business runs, with logins and roles for your staff.',
    from: '₹25,000',
    time: null,
  },
  {
    id: 'mobile',
    work: 'Mobile applications',
    includes:
      'Android and iOS apps, including apps that keep working offline and print to Bluetooth printers.',
    from: '₹20,000',
    time: null,
  },
  {
    id: 'ai-video',
    work: 'AI videos',
    includes:
      'Short AI-made videos for ads, product explainers and Instagram reels, with script, voiceover and captions.',
    from: '₹2,000 / video',
    time: null,
  },
  {
    id: 'support',
    work: 'Support and maintenance',
    includes:
      'Updates, backups, bug fixes and small changes, for software we built or someone else did.',
    from: '₹1,000 / month',
    time: null,
  },
];

export const paymentTerms: string | null = 'Payment: 40% advance to start, 60% after delivery.';

export const processSteps: readonly ProcessStep[] = [
  {
    title: 'Free call',
    body: 'On phone, WhatsApp or Meet. You explain the problem; we ask how your business runs today.',
  },
  {
    title: 'Written proposal',
    body: 'What will be built, what will not, the price, the payment schedule and the dates. Work starts only when you agree to it.',
  },
  {
    title: 'Build, with a demo every week',
    body: 'You get a link to the working software and see progress as it happens, not at the end.',
  },
  {
    title: 'Launch and handover',
    body: 'It goes live on your domain, your staff get trained, and you receive the code and every login.',
  },
  {
    title: 'Support',
    body: 'Bugs in what we built get fixed, and a monthly plan covers changes if you want one.',
  },
];

/** TODO(owner): `photo` and a 2–3 line `intro` in your own words. */
export const founder: Founder = {
  name: 'Abhishek',
  role: 'Founder, IndieSoft',
  photo: null,
  intro: [
    'I started IndieSoft to build software for businesses that deserve better than paper registers and patchwork tools: dairies, shops, schools, startups and growing companies.',
    'We have delivered ERP systems, festival websites with thousands of visitors, and web and mobile apps. When you hire IndieSoft, you work directly with the people who design and build your software, from the first call to launch.',
  ],
};

/** Real clients only, with their permission. Empty = the section does not render. */
export const testimonials: readonly Testimonial[] = [];

/** TODO(owner): read every answer. Each one is a promise you will be held to. */
export const freelanceFaqs: readonly FAQ[] = [
  {
    id: 'cost',
    category: 'Services',
    question: 'How much will my project cost?',
    answer:
      'It depends on what the software has to do. After a free call you get a written quote with a fixed price for the scope you agree to, so you know the cost before any work starts.',
  },
  {
    id: 'payments',
    category: 'Services',
    question: 'How do payments work?',
    answer:
      '40% of the quoted price as an advance to start, and the remaining 60% after delivery, once you have seen the finished work.',
  },
  {
    id: 'ownership',
    category: 'Services',
    question: 'Who owns the code?',
    answer:
      'You do. Once the final payment is made you get the full source code, and the domain, hosting and app store accounts are in your name.',
  },
  {
    id: 'timeline',
    category: 'Services',
    question: 'How long will it take?',
    answer:
      'The proposal gives a delivery date based on the scope you agreed. You see a working demo every week, so you never have to guess where things stand.',
  },
  {
    id: 'existing',
    category: 'Services',
    question: 'Can you work on software someone else built?',
    answer:
      'Yes. We look at it first and tell you honestly whether fixing it or rebuilding it will cost you less.',
  },
  {
    id: 'after-launch',
    category: 'Support',
    question: 'What happens after launch?',
    answer:
      'Bugs in what we built are fixed free for the period written in the proposal. After that, a monthly support plan covers changes, updates and backups.',
  },
  {
    id: 'location',
    category: 'Services',
    question: 'Do you work with clients outside your city?',
    answer:
      'Yes. Calls, WhatsApp and shared demo links make location irrelevant. Clients nearby can also meet in person.',
  },
  {
    id: 'nda',
    category: 'Services',
    question: 'Will you sign an NDA?',
    answer: 'Yes, before you share anything sensitive about your business.',
  },
];
