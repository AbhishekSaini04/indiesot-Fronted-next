/**
 * Plain-language policies for a software services business in India.
 * TODO(owner): have a CA or lawyer read these once before you rely on them.
 */
export interface LegalDoc {
  readonly slug: 'privacy' | 'terms' | 'refunds';
  readonly title: string;
  readonly summary: string;
  readonly updated: string;
  readonly sections: readonly { readonly heading: string; readonly body: readonly string[] }[];
}

const UPDATED = '12 November 2026';

export const legalDocs: readonly LegalDoc[] = [
  {
    slug: 'privacy',
    title: 'Privacy policy',
    summary: 'What we collect when you contact us or use this site, and what we do with it.',
    updated: UPDATED,
    sections: [
      {
        heading: 'What we collect',
        body: [
          'When you use the contact form, email or WhatsApp us, we receive what you send: your name, email address, phone number if you share it, and your message.',
          'This site does not use advertising cookies. We may use Google Analytics to count visits and see which pages are useful; it records pages viewed, device type and approximate location, not your name or contact details. Your theme preference (light or dark) is stored in your own browser.',
        ],
      },
      {
        heading: 'How we use it',
        body: [
          'Only to reply to you, prepare a quote, and run the project if you hire us. We do not sell, rent or share your details with anyone for marketing.',
          'Form messages are delivered to our inbox through Web3Forms, a form delivery service, which processes them only to deliver them.',
        ],
      },
      {
        heading: 'Client data inside projects',
        body: [
          'When we build or maintain software for you, we may handle data stored in it. We use that data only to do the work you hired us for, keep it confidential, and hand it back or delete it when the engagement ends, as you instruct.',
        ],
      },
      {
        heading: 'How long we keep it',
        body: [
          'Enquiries that do not become projects are deleted within 12 months. Project records are kept as long as accounting and tax law requires.',
        ],
      },
      {
        heading: 'Your rights',
        body: [
          'You can ask us to show, correct or delete the personal data we hold about you, in line with the Digital Personal Data Protection Act, 2023. Write to the email address below and we will respond within 30 days.',
        ],
      },
    ],
  },
  {
    slug: 'terms',
    title: 'Terms of service',
    summary: 'How engagements with IndieSoft work, in plain language.',
    updated: UPDATED,
    sections: [
      {
        heading: 'The proposal is the contract',
        body: [
          'Every project is defined by a written proposal: scope, price, payment schedule and dates. Work starts once you accept it and the advance is paid. If these terms and a signed proposal disagree, the proposal wins.',
        ],
      },
      {
        heading: 'Changes to scope',
        body: [
          'Work outside the agreed scope is quoted separately before it starts. Nothing extra is added to your bill without your written approval.',
        ],
      },
      {
        heading: 'Payments',
        body: [
          'Projects are billed 40% as an advance before work starts and 60% after delivery, unless the proposal says otherwise. Invoices are due within 7 days. Until the final payment is made, we may hold back the handover of code and accounts.',
        ],
      },
      {
        heading: 'Ownership',
        body: [
          'When the final payment is made, you own the code and designs created for your project. Open-source libraries stay under their own licences. Until then, the work remains ours.',
          'We may mention you as a client and show the project in our portfolio unless you ask us not to.',
        ],
      },
      {
        heading: 'Your responsibilities',
        body: [
          'You provide the content, access and feedback the project needs, on time. Delays on your side move the delivery dates by the same amount.',
        ],
      },
      {
        heading: 'Warranty and liability',
        body: [
          'Bugs in the work we delivered are fixed free during the support period stated in the proposal. We are not liable for losses caused by third-party services (hosting, payment gateways, app stores) or by changes made by anyone else. Our total liability is limited to the amount you paid for the project.',
        ],
      },
      {
        heading: 'Confidentiality and disputes',
        body: [
          'We keep your business information confidential and will sign an NDA on request. These terms are governed by the laws of India, and disputes go to the courts at Sonipat, Haryana.',
        ],
      },
    ],
  },
  {
    slug: 'refunds',
    title: 'Refunds and cancellation',
    summary: 'What happens to your money if a project stops.',
    updated: UPDATED,
    sections: [
      {
        heading: 'Before work starts',
        body: [
          'If you cancel after paying the advance but before any work has begun, we refund the advance in full within 7 working days.',
        ],
      },
      {
        heading: 'During the project',
        body: [
          'You can cancel at any time by writing to us. You pay for the work completed up to that day, and we hand over everything built so far. If your payments exceed the value of completed work, the difference is refunded within 7 working days.',
        ],
      },
      {
        heading: 'After delivery',
        body: [
          'Delivered and accepted work is not refundable. Bugs in delivered work are fixed free during the support period instead.',
        ],
      },
      {
        heading: 'Monthly support plans',
        body: [
          'Support plans can be cancelled with notice before the next billing date. The current month is not refunded.',
        ],
      },
      {
        heading: 'Third-party costs',
        body: [
          'Domains, hosting, app store fees and other services bought on your behalf are paid to those providers and cannot be refunded by us.',
        ],
      },
    ],
  },
];
