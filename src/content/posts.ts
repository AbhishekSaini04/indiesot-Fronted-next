import type { Author, BlogPost } from '@/types/blog';

/**
 * Real articles, written for the questions clients type into Google before they
 * hire anyone. Prices quoted here must match `content/freelance.ts`.
 * Body format: see `BlogPost.body`.
 */

const abhishek: Author = { name: 'Abhishek', role: 'Founder, IndieSoft' };

/** ~200 words a minute, never less than 1. */
function minutes(body: string): number {
  return Math.max(1, Math.round(body.split(/\s+/).length / 200));
}

type Draft = Omit<BlogPost, 'readingMinutes' | 'author' | 'featured'> & {
  readonly featured?: boolean;
};

const drafts: readonly Draft[] = [
  {
    slug: 'website-vs-instagram-for-small-business',
    title: 'I have Instagram and WhatsApp. Does my business still need a website?',
    description:
      'What a website does that a social page cannot: show up on Google, look trustworthy, and keep working when an app changes its rules.',
    category: 'Guides',
    publishedAt: '2026-11-13',
    relatedSlugs: ['website-cost-in-india', 'questions-before-hiring-a-software-developer'],
    body: `
Many small businesses in India run entirely on an Instagram page and a WhatsApp number, and for a while that works. Customers find you, message you, and you reply. So why spend on a website at all?

Because Instagram and WhatsApp are good at talking to people who already know you. A website is how new people find you, and how they decide whether to trust you.

## 1. People search on Google, not on Instagram

When someone needs a service, they type it into Google: "AC repair near me", "coaching centre Sonipat", "dairy software". Google shows websites and Google Business Profiles. It does not show Instagram posts.

Without a website, you are invisible to the customer who has never heard of you, which is the customer you most want.

## 2. A website makes you look like a real business

Before paying an advance, most customers check you out. A proper website with your services, address, photos of real work and a contact number answers their questions before they ask. An Instagram page with a few posts can look like a side project, even when your business is not.

## 3. You own it

Your Instagram reach can drop overnight when the app changes how it shows posts. Accounts get hacked or restricted. WhatsApp Business has its own limits on broadcasts.

A website on your own domain belongs to you. Nobody can change its rules, and everything you put there keeps working for years.

## 4. It answers questions while you sleep

How many times a day do you reply to the same messages: timings, location, price list, "do you deliver?". A website answers all of these once, for everyone, at any hour, and sends only serious enquiries to your phone.

## 5. Instagram and WhatsApp work better with a website

This is not a choice between the two. The best setup uses all three together:

- **Instagram** to show your work and build a following
- **A website** as the home base, linked in your Instagram bio
- **WhatsApp** as the button on every page, so a visitor can message you in one tap

Your posts bring people in, the website convinces them, and WhatsApp closes the conversation.

## What a small business website needs

You do not need anything complicated to start:

- What you do, in plain words, on the first screen
- Photos of your actual work, shop or products
- Your address with a Google Maps pin
- A WhatsApp and call button that are always visible
- A simple enquiry form
- Fast loading on a cheap phone, because that is how most of your customers will open it

## What to do next

If you already have an active Instagram page, you have most of the content a website needs: photos, descriptions and customer reviews. Turning it into a website is the easy part.

If you want help, [book a free consultation](/contact) and we will tell you what your business actually needs. Read [what a website costs in India](/blog/website-cost-in-india) to know what to expect.
`,
  },
  {
    slug: 'college-fest-website-checklist',
    title: 'Building a college fest website? A checklist from the fests we have built',
    description:
      'Registrations, schedules, contest submissions and a site that stays up on the busiest day. What we learned building Rhythm and Technova for DCRUST Murthal.',
    category: 'Engineering',
    publishedAt: '2026-11-13',
    relatedSlugs: [
      'questions-before-hiring-a-software-developer',
      'website-vs-instagram-for-small-business',
    ],
    body: `
A college fest website has an unusual life. For most of the year nobody visits it. Then, for a few weeks, everyone does: students checking events, teams racing to register before the deadline, parents looking for directions, sponsors checking where their logo is.

We have built websites for [Rhythm](/products/rhythm-dcrust), the cultural fest, and [Technova](/products/technova-26), the technical fest, at DCRUST Murthal. Here is the checklist we now start every fest website with.

## Before the fest: what the website must do

### Event pages that students can actually use
Every event needs its own clear section: what it is, the rules, team size, timing, venue and the coordinator to contact. Students open these on their phones between classes, so they must load fast and be easy to read on a small screen.

### Registration that does not break at the deadline
Most registrations arrive in the last two days. Plan for that rush from the start:

- One simple form per event, not a long common form
- A confirmation on screen and by email, so students do not register twice
- A registration ID they can show at the venue
- A clear message when registration closes, instead of a broken form

### Contest submissions
Technical fests need more than registration. Coding contests and hackathons need submissions, and email inboxes full of attachments are where entries get lost. Submissions should go straight to a dashboard the organising team can sort and download.

### A schedule that can change
Fest schedules change constantly: venues move, events get delayed. The schedule on the website must be easy for the organisers to update themselves, so the website never shows old timings.

## During the fest: what matters on the day

- **Speed.** On fest day, the site is opened by everyone at once. Pages that are generated in advance (static pages), like the event list and schedule, stay fast under that load. Rhythm's site was built with Next.js for exactly this reason.
- **Directions.** "Getting here" with a map, gate numbers and parking is one of the most opened pages on the day.
- **Live updates.** A clear banner for announcements: results, delays, venue changes.

## After the fest: do not let it die

- Put up results and winners within a day
- Add a gallery while the excitement is fresh
- Thank the sponsors with their logos and links
- Keep the website live, because next year's team will build on it, and sponsors will look at it

## For the organising committee

Start the website at least a month before registrations open. Decide early who can edit events and schedules, and who gets access to the registration data. Most website problems during a fest are actually planning problems.

If your college fest needs a website, [talk to us](/contact). We know how busy that last week before the fest gets.
`,
  },
  {
    slug: 'website-cost-in-india',
    title: 'How much does a business website cost in India in 2026?',
    description:
      'A plain breakdown of what you pay for: design, pages, domain, hosting and yearly upkeep, and why quotes range from ₹3,000 to ₹3 lakh.',
    category: 'Guides',
    publishedAt: '2026-11-12',
    featured: true,
    relatedSlugs: ['questions-before-hiring-a-software-developer', 'website-banwane-ka-kharcha'],
    body: `
Ask five developers what a website costs and you will hear five numbers, from ₹3,000 to ₹3 lakh. They are usually quoting different things. Here is what actually goes into the price, so you can compare quotes properly.

## The one-time cost: building the site

This is the work of designing and building the pages. It depends on three things more than anything else.

- **Number of pages.** A shop or clinic often needs four or five: home, services, about, gallery, contact. A catalogue with 200 products is a different job.
- **What the site has to do.** Showing information is simple. Taking payments, bookings or logins means real software behind the page.
- **Who writes the content.** If you give the text and photos, the cost stays low. If the developer has to write copy, take photos or design a logo, that is extra work.

As a rough guide in India today, a simple business website starts around ₹3,000 to ₹15,000, a catalogue or larger site from ₹15,000 to ₹50,000, and an online store or a site with custom features from ₹40,000 upwards.

## The yearly cost: domain and hosting

These are paid every year to the companies that provide them, not to your developer.

- **Domain name** (yourbusiness.com or .in): usually a few hundred to around ₹1,200 a year.
- **Hosting** (where the site lives): from about ₹1,500 to ₹6,000 a year for a normal business site.
- **Business email**, if you want one: priced per person per month.

Make sure the domain and hosting are registered in **your name**, with your email. If the developer owns them, you do not really own your website.

## The ongoing cost: keeping it working

Websites need small changes and updates: new prices, new photos, security updates. Some owners do this themselves; many prefer a small monthly support plan.

## Why cheap quotes sometimes cost more

A very low quote can mean a template with your name dropped in, hosting you do not control, or a developer who will not be reachable in six months. Before you choose, ask who owns the domain, the hosting and the code, and what happens when something breaks. Our article on [questions to ask before hiring a developer](/blog/questions-before-hiring-a-software-developer) has the full list.

## What to do next

Write down what the website must do for your business: get calls, show products, take orders. Then ask for a written quote that lists pages, features, yearly costs and delivery date. If you are near Sonipat or anywhere in Haryana, [book a free call](/contact) and we will give you one.
`,
  },
  {
    slug: 'milk-collection-software-guide',
    title: 'Milk collection software: what a dairy society should check before buying',
    description:
      'SNF/FAT rate charts, shift entries, farmer payments and offline use. The checklist we use when building dairy software.',
    category: 'ERP',
    publishedAt: '2026-11-12',
    relatedSlugs: [
      'custom-erp-vs-tally-vs-ready-made',
      'questions-before-hiring-a-software-developer',
    ],
    body: `
A milk collection centre records hundreds of entries a day, twice a day. Every entry needs a quantity, a FAT reading, an SNF reading and the right rate from the chart. At the end of the cycle every farmer expects a correct payment. Software helps only if it gets all of this right, fast, at 5 in the morning.

We built [Dairy360](/products/dairy360) for this work. These are the things we check, and the things you should ask any vendor about.

## 1. Rate charts that match how you pay

Most societies pay on a FAT and SNF based chart, sometimes with different charts for cow and buffalo milk, and with changes during the year. The software should let you load your own chart, keep old charts for old entries, and show the rate on screen before the entry is saved.

## 2. Fast entry during the shift

The collection window is short and the queue is long. Check how many taps or keystrokes one entry takes. Look for farmer search by code, quick correction of a wrong entry, and a printed or SMS slip for the farmer.

## 3. Readings from the analyser and weighing scale

Typing readings by hand is where most mistakes happen. Many milk analysers and electronic scales can send readings directly to a computer. Ask whether the software supports your machine's make and model.

## 4. Working when the internet does not

Village connectivity is unreliable. The software should keep working offline and sync later, without losing entries.

## 5. Payments and deductions

Feed, cattle supplements and advances are often sold to farmers and deducted at payment time. The software should keep a running ledger per farmer and produce payment sheets for each cycle, ready for bank transfer.

## 6. Reports for the society and the union

Daily collection by shift, average FAT and SNF, farmer-wise totals, and the formats your union or plant asks for.

## 7. More than one centre

If you run several centres, you need each centre's data separately and a combined view for the head office. Dairy360 is multi-tenant for exactly this reason.

## Before you decide

Ask for a demo with your own rate chart and a few real entries from last week. If the numbers match your register, you have found software that understands your work. We are happy to [run that demo for you](/contact).
`,
  },
  {
    slug: 'custom-erp-vs-tally-vs-ready-made',
    title: 'Custom ERP vs Tally vs ready-made software: which does a small business need?',
    description:
      'When accounting software is enough, when a ready-made product fits, and when custom software pays for itself.',
    category: 'ERP',
    publishedAt: '2026-11-12',
    relatedSlugs: ['milk-collection-software-guide', 'school-erp-features-checklist'],
    body: `
"Should we get custom software, or is Tally enough?" is one of the most common questions we hear. The honest answer is that many businesses do not need custom software, and some cannot grow without it. Here is how to tell which one you are.

## What Tally and similar accounting software do well

Accounting software is built for your accountant: vouchers, ledgers, GST returns, balance sheets. If your main problem is keeping accounts and filing GST, it does that job well, and you should keep using it.

## Where it stops

Accounting software records money after the work is done. It does not run the work itself: taking orders, tracking production, managing repairs, recording milk collection, or marking attendance. When that work lives in registers, Excel and WhatsApp, you get the familiar problems: the same data typed three times, stock that never matches, and reports that take a day to prepare.

## Ready-made business software

There are good ready-made products for common businesses like retail billing, restaurants and clinics. If one fits at least 80% of how you work, buy it. It will be cheaper and faster than anything built for you.

The trouble starts when you change your process to fit the software, or keep a side register for everything it cannot do.

## When custom software makes sense

- Your process is specific to your trade, like SNF/FAT rates, IMEI-wise stock or job-card based repairs.
- You use three or four tools that do not talk to each other.
- Mistakes in rates, stock or payments are costing you money every month.
- You want your customers, dealers or staff to use the same system.

Custom does not have to mean expensive. Our [custom software](/services/custom-software-development) begins with the one process that hurts most and adding the rest in phases. And it can work alongside Tally: we export entries in a format Tally imports, so your accountant changes nothing.

## A simple test

Count how many hours a week your team spends copying data between registers, Excel and accounting software. If that number is large, the software pays for itself. If it is small, keep what you have. Either way, we will tell you on a [free call](/contact).
`,
  },
  {
    slug: 'school-erp-features-checklist',
    title: 'School ERP features: a checklist for school owners and principals',
    description:
      'The modules a school actually uses every day, what to start with, and what to ask before you sign up for any school management software.',
    category: 'ERP',
    publishedAt: '2026-11-12',
    relatedSlugs: [
      'custom-erp-vs-tally-vs-ready-made',
      'questions-before-hiring-a-software-developer',
    ],
    body: `
School management software promises everything, and most schools end up using a small part of it. Here is a practical checklist, ordered by what saves the most time in a typical Indian school.

## Start with these two

- **Fee management.** Fee structures by class, concessions, late fees, receipts, and reminders to parents. This is usually the biggest daily workload in the school office.
- **Attendance.** Class-wise student attendance marked by teachers on a phone, with an alert to parents when a child is absent.

## Then add these

- **Admissions and student records.** Enquiries, admission forms, documents, and a complete record per student.
- **Exams and report cards.** Marks entry by subject teachers and report cards in your own format.
- **Timetable.** Class and teacher timetables, with substitutions.
- **Communication.** Circulars, homework and notices to parents on WhatsApp or SMS.

## Useful for larger schools

- Transport routes and fees
- Hostel management
- Library
- Staff attendance and payroll

## Questions to ask any vendor

1. Can parents get fee reminders and absence alerts on WhatsApp?
2. Can we print report cards in our own format?
3. Who owns the data, and can we export all of it if we leave?
4. What happens to our data if the internet is down during fee collection?
5. How much will it cost each year, not just in the first year?

## Our approach

We build school management software for Indian K-12 schools, starting with the modules that save the most time. Read more on our [school ERP page](/industries/school-erp-software), or [talk to us](/contact) about what your school needs first.
`,
  },
  {
    slug: 'questions-before-hiring-a-software-developer',
    title: '10 questions to ask before you hire a software developer or agency',
    description:
      'Ownership, payments, timelines and support: the questions that separate a good developer from an expensive mistake.',
    category: 'Guides',
    publishedAt: '2026-11-12',
    relatedSlugs: ['website-cost-in-india', 'custom-erp-vs-tally-vs-ready-made'],
    body: `
Most bad software projects go wrong for reasons that were visible on day one. Ask these ten questions before you pay an advance. A good developer will be glad you asked.

## About ownership

1. **Who will own the code when the project is finished?** The answer should be you, once the final payment is made.
2. **In whose name will the domain, hosting and app store accounts be?** Yours. If they are in the developer's name, you are locked in.

## About money

3. **Is the quote written, and what exactly does it include?** Pages, features, number of revisions, yearly costs, delivery date.
4. **How are payments split?** An advance to start and the rest on delivery is common. Paying 100% upfront is a risk.
5. **What happens if I want to cancel halfway?** You should pay for the work done and receive what has been built so far.

## About the work

6. **Will I see progress before the end?** You should get a link to the working software regularly, not just a final reveal.
7. **Who will I actually talk to?** In many agencies, the salesperson disappears after signing. Ask who builds it and who answers your calls.
8. **Can I see something similar you have built?** Real work, live, not just screenshots.

## About after launch

9. **What happens if something breaks after launch?** There should be a period of free bug fixes written into the agreement.
10. **What will support cost each month?** Know this before you start, not after.

## Our answers

You own the code and every account. Payment is 40% to start and 60% after delivery. You see a working demo every week, you deal directly with the people building it. All of it is in our [terms](/legal/terms) and [FAQ](/#questions). If you have a project in mind, [book a free call](/contact).
`,
  },
  {
    slug: 'website-banwane-ka-kharcha',
    lang: 'hi',
    ogTitle: 'A website for your small business: cost, time and what you need',
    title: 'छोटे बिज़नेस के लिए वेबसाइट: कितना खर्च, कितना समय, क्या-क्या चाहिए',
    description:
      'दुकान, क्लिनिक या कोचिंग सेंटर के लिए वेबसाइट बनवाने से पहले यह जान लें: खर्च, सालाना फ़ीस और ज़रूरी बातें।',
    category: 'Guides',
    publishedAt: '2026-11-12',
    relatedSlugs: ['website-cost-in-india', 'questions-before-hiring-a-software-developer'],
    body: `
आज ज़्यादातर ग्राहक किसी दुकान या सर्विस के बारे में पहले Google पर ढूँढते हैं। अगर आपकी वेबसाइट नहीं है, तो वो ग्राहक किसी और के पास चला जाता है। अच्छी बात यह है कि छोटे बिज़नेस की वेबसाइट अब महँगी नहीं है।

## वेबसाइट में क्या होना चाहिए

- आपकी सेवाएँ या प्रोडक्ट, साफ़ शब्दों में
- दुकान का पता और Google Maps
- WhatsApp और कॉल का बटन
- फ़ोटो और ग्राहकों के रिव्यू
- एक छोटा enquiry फ़ॉर्म

## कितना खर्च आता है

एक साधारण बिज़नेस वेबसाइट लगभग ₹3,000 से शुरू होती है। पेज ज़्यादा हों, ऑनलाइन पेमेंट चाहिए, या कोई ख़ास फ़ीचर हो, तो कीमत बढ़ती है।

इसके अलावा हर साल दो खर्च होते हैं:

- **डोमेन** (जैसे yourshop.in): लगभग कुछ सौ से ₹1,200 तक सालाना
- **होस्टिंग**: आम बिज़नेस साइट के लिए लगभग ₹1,500 से ₹6,000 सालाना

## कितना समय लगता है

अगर आपके पास टेक्स्ट, फ़ोटो और लोगो तैयार हैं, तो साधारण वेबसाइट आमतौर पर एक से दो हफ़्ते में बन जाती है।

## तीन ज़रूरी सावधानियाँ

1. डोमेन और होस्टिंग **आपके नाम** पर होने चाहिए।
2. काम शुरू होने से पहले **लिखित quote** लें, जिसमें पेज, फ़ीचर और तारीख हो।
3. पूरा पैसा पहले न दें। हम 40% शुरू में और 60% काम पूरा होने के बाद लेते हैं।

## आगे क्या करें

अगर आप सोनीपत, पानीपत या हरियाणा में कहीं भी हैं, तो [फ़्री कॉल बुक करें](/contact) या WhatsApp पर मैसेज करें। हम आपकी ज़रूरत समझकर लिखित quote देंगे।
`,
  },
];

export const posts: readonly BlogPost[] = drafts.map((draft) => ({
  ...draft,
  author: abhishek,
  featured: draft.featured ?? false,
  readingMinutes: minutes(draft.body),
}));
