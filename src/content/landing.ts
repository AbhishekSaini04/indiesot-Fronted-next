import type { DynamicRoute } from '@/constants/routes';
import type { LandingPage } from '@/types/landing';

/**
 * SEARCH LANDING PAGES — one per thing a client actually types into Google:
 * a service ("website development"), their industry ("dairy software"), or their
 * city ("software company Sonipat"). Each page is written for that reader, not
 * cloned with the keyword swapped: Google treats near-duplicate city pages as
 * doorway pages and ranks none of them.
 */

const KIND_PREFIX = { service: 'services', industry: 'industries', location: 'locations' } as const;

export function landingPath(page: Pick<LandingPage, 'kind' | 'slug'>): DynamicRoute {
  return `/${KIND_PREFIX[page.kind]}/${page.slug}` as DynamicRoute;
}

export const landingPages: readonly LandingPage[] = [
  // ─── SERVICES ─────────────────────────────────────────────────────────────
  {
    slug: 'ui-ux-design',
    kind: 'service',
    name: 'UI/UX design',
    rateId: 'design',
    metaTitle: 'UI/UX Design & Frontend Development in Sonipat, Haryana | IndieSoft',
    metaDescription:
      'Website and app design: wireframes, screens, clickable prototypes and production frontend code in React and Next.js. See our live designs.',
    h1: 'Website and app design that people understand on the first visit.',
    intro: [
      'Good design is not decoration. It is the difference between a visitor who calls you and one who leaves, and between staff who use your software and staff who go back to the register.',
      'We design the screens and then build them ourselves in React and Next.js, so what you approve is exactly what goes live. See our [live designs](/designs).',
    ],
    sections: [
      {
        heading: 'What you get',
        bullets: [
          'User flows and wireframes',
          'Screen designs for desktop and mobile',
          'Clickable prototypes',
          'A simple style guide: colours, type, buttons',
          'Redesigns of existing websites and apps',
          'Production frontend code in React or Next.js',
        ],
      },
      {
        heading: 'How it works',
        body: [
          'We start by understanding who uses the screen and what they need to get done. You see rough layouts first, then finished designs, and you can click through a prototype before a single line of production code is written.',
        ],
      },
    ],
    faqs: [
      {
        id: 'design-only',
        category: 'Services',
        question: 'Can you only design, and my developer builds it?',
        answer:
          'Yes. You get the design files and a style guide your developer can follow. Or we can build it too.',
      },
      {
        id: 'design-redesign',
        category: 'Services',
        question: 'Can you redesign our existing website?',
        answer:
          'Yes. We review what is working and what is not, then redesign it, keeping your content and your Google rankings in mind.',
      },
    ],
  },
  {
    slug: 'website-development',
    kind: 'service',
    name: 'Web development',
    rateId: 'website',
    metaTitle: 'Web Development Company in Sonipat, Haryana | IndieSoft',
    metaDescription:
      'IndieSoft builds fast, mobile-friendly business websites in Sonipat and Haryana, with enquiry forms, WhatsApp, maps and a search-ready technical setup.',
    h1: 'Web development for businesses that need more enquiries.',
    intro: [
      'Most of your customers will see your website on a phone, often on a slow connection, after searching on Google. We build for exactly that visit: a site that opens quickly, says clearly what you do, and makes it one tap to call or WhatsApp you.',
      'You get a written quote first, and you own the website, the domain and the code once it is paid for.',
    ],
    sections: [
      {
        heading: 'What every website includes',
        bullets: [
          'Mobile-first design',
          'Pages for your services and about you',
          'WhatsApp and call buttons',
          'Google Maps location',
          'Enquiry form to your email',
          'Basic on-page SEO and sitemap',
          'SSL (https) and fast hosting setup',
          'Google Search Console setup',
        ],
      },
      {
        heading: 'Kinds of websites we build',
        body: [
          'A simple business website for a shop, clinic, coaching centre or service business. A catalogue site with product pages and enquiry buttons. An e-commerce store with online payments through Razorpay or a similar gateway. Or a custom web application when the website also has to do work, like bookings, logins or reports.',
        ],
      },
      {
        heading: 'A solid foundation for Google Search',
        body: [
          'We organize pages around your services, write clear page titles and descriptions, make the site usable on phones, and provide a sitemap and Google Search Console setup. These steps help search engines understand and discover your website; they do not guarantee a particular position in search results.',
        ],
      },
      {
        heading: 'What changes the price',
        body: [
          'The starting price covers a small business website. The price goes up with the number of pages, online payments, user logins, custom features, or content we have to write for you. All of it is listed in the quote before you pay anything.',
        ],
      },
    ],
    faqs: [
      {
        id: 'web-time',
        category: 'Services',
        question: 'How long does a business website take?',
        answer:
          'A simple website usually takes one to two weeks once we have your content: text, photos and logo. Larger sites with online payments or custom features take longer, and the quote gives a date.',
      },
      {
        id: 'web-edit',
        category: 'Services',
        question: 'Can I change the text and photos myself later?',
        answer:
          'Yes, if you want that. Tell us on the first call and we will build it with an easy editing panel. Otherwise small changes are covered by a monthly support plan.',
      },
      {
        id: 'web-domain',
        category: 'Services',
        question: 'Is the domain and hosting included?',
        answer:
          'Domain and hosting are yearly costs paid to those providers. We set them up in your name and tell you the exact cost in the quote, so you are never locked to us.',
      },
    ],
  },
  {
    slug: 'custom-software-development',
    kind: 'service',
    name: 'Enterprise applications',
    rateId: 'software',
    metaTitle: 'Custom Software & ERP Development Company | Sonipat | IndieSoft',
    metaDescription:
      'Custom ERP, CRM, billing and inventory software built around how your business works. Direct contact with your developers, and you own the code.',
    h1: 'Custom software and ERP, built around how your business runs.',
    intro: [
      'Ready-made software makes you change how you work to fit it. Custom software fits the way your business already works: your rate charts, your approval steps, your reports, your staff roles.',
      'We built Dairy360, a multi-tenant dairy ERP, and Print360, an offline billing and printing app. The same experience goes into the software we build for you.',
    ],
    sections: [
      {
        heading: 'What we build',
        bullets: [
          'ERP for manufacturing and trading',
          'Billing and GST invoicing',
          'Inventory and stock tracking',
          'CRM and lead tracking',
          'Staff, attendance and payroll',
          'Customer and vendor portals',
          'Reports and dashboards',
          'Integrations with Tally, payment gateways, SMS and WhatsApp',
        ],
      },
      {
        heading: 'When custom software makes sense',
        body: [
          'When your team is keeping the same data in registers, Excel and WhatsApp at the same time. When a ready-made product needs workarounds for half of what you do. When mistakes in calculations, stock or payments are costing you money every month. If ready-made software would do the job, we will say so on the first call.',
        ],
      },
      {
        heading: 'How we keep it affordable',
        body: [
          'We start with the one process that costs you the most, put it live, and add the rest in phases. You pay for what you use, and your staff get used to the system one part at a time.',
        ],
      },
    ],
    productSlug: 'dairy360',
    faqs: [
      {
        id: 'erp-tally',
        category: 'Services',
        question: 'Will it work with Tally?',
        answer:
          'Yes. We can export entries in a format Tally imports, or sync them, so your accountant keeps working the way they already do.',
      },
      {
        id: 'erp-offline',
        category: 'Services',
        question: 'What if the internet goes down?',
        answer:
          'For places with weak connectivity we build offline-first: the software keeps working on the device and syncs when the connection comes back. Print360 works this way.',
      },
      {
        id: 'erp-data',
        category: 'Services',
        question: 'Can you move our old data into the new system?',
        answer:
          'Yes. Data from Excel sheets, old software or Tally can usually be imported. We check a sample on the first call and include the import in the quote.',
      },
    ],
  },
  {
    slug: 'mobile-app-development',
    kind: 'service',
    name: 'Mobile applications',
    rateId: 'mobile',
    metaTitle: 'Mobile App Development Company in Haryana | IndieSoft',
    metaDescription:
      'IndieSoft develops Android and iOS apps for businesses in Haryana, including offline-first apps and Bluetooth printer support. Get a written quote first.',
    h1: 'Android and iOS apps that work where your business works.',
    intro: [
      'A field agent in a village, a counter with a thermal printer, a delivery boy with a cheap phone: the app has to work for them first. We build apps that stay fast on budget Android phones and keep working when the network does not.',
    ],
    sections: [
      {
        heading: 'What we build',
        bullets: [
          'Business apps for staff and field teams',
          'Customer apps for ordering and booking',
          'Offline-first apps that sync later',
          'Bluetooth thermal printer support',
          'QR code scanning and generation',
          'Play Store and App Store publishing',
        ],
      },
      {
        heading: 'One codebase, both platforms',
        body: [
          'We build with React Native, so one codebase runs on Android and iOS. That keeps the cost and the maintenance lower than two separate apps. If you only need Android, we start there.',
        ],
      },
    ],
    productSlug: 'print360',
    faqs: [
      {
        id: 'app-store',
        category: 'Services',
        question: 'Will the app be on the Play Store in my name?',
        answer:
          'Yes. The developer account is yours, and we publish under it. That way the app stays yours even if you stop working with us.',
      },
      {
        id: 'app-time',
        category: 'Services',
        question: 'How long does an app take?',
        answer:
          'It depends on the screens and features. After the first call you get a written quote with a delivery date, and a working demo build every week.',
      },
    ],
  },
  {
    slug: 'ai-video-production',
    kind: 'service',
    name: 'AI videos',
    rateId: 'ai-video',
    metaTitle: 'AI Video Production: Reels, Ads & Explainer Videos | IndieSoft',
    metaDescription:
      'Short AI-made videos for businesses: Instagram reels, ads, product explainers and festival greetings, with script, Hindi or English voiceover and captions.',
    h1: 'AI-made videos for reels, ads and product explainers.',
    intro: [
      'Video gets attention on Instagram, YouTube and WhatsApp, but a shoot with actors and cameras is expensive and slow. AI video tools now make it possible to produce good-looking short videos quickly and at a fraction of that cost.',
      'We write the script, create the visuals and voiceover, edit everything with music and captions, and deliver it in the size each platform needs.',
    ],
    sections: [
      {
        heading: 'What we make',
        bullets: [
          'Instagram reels and YouTube Shorts',
          'Ads for your products and offers',
          'Product and software explainers',
          'Festival greetings for your brand',
          'Animated stories and characters',
          'Training and how-to videos',
        ],
      },
      {
        heading: 'How a video is made',
        body: [
          'You tell us the message and who it is for. We send a script for approval, then produce the video with visuals, a Hindi or English voiceover, background music and on-screen captions. You get one round of changes, and the final files in vertical (9:16) and horizontal (16:9) formats.',
        ],
      },
    ],
    faqs: [
      {
        id: 'ai-video-language',
        category: 'Services',
        question: 'Can the voiceover be in Hindi?',
        answer: 'Yes. Hindi, English, or a mix of both, whatever your audience speaks.',
      },
      {
        id: 'ai-video-bulk',
        category: 'Services',
        question: 'Do you make videos every month?',
        answer:
          'Yes. For regular reels and ads we can agree a monthly package with a fixed number of videos.',
      },
    ],
  },
  {
    slug: 'software-fixes-and-upgrades',
    kind: 'service',
    name: 'Fix or upgrade existing software',
    metaTitle: 'Fix, Speed Up or Upgrade Existing Software & Websites | IndieSoft',
    metaDescription:
      'Website or app broken, slow, or abandoned by the last developer? We fix bugs, add features and move old systems to something you can maintain.',
    h1: 'Software that is broken, slow, or left half-done by someone else.',
    intro: [
      'Many of our first conversations start the same way: the last developer stopped answering, and the business still depends on the software. We look at what you have, tell you honestly what it will take, and fix it.',
    ],
    sections: [
      {
        heading: 'What we take on',
        bullets: [
          'Bug fixes and crash fixes',
          'Slow websites and apps',
          'New features on old code',
          'Hacked or broken WordPress sites',
          'Moving to new hosting',
          'Rewriting old PHP or Excel systems',
        ],
      },
      {
        heading: 'Fix or rebuild?',
        body: [
          'We first read the code and the data. Sometimes a few days of fixing is enough. Sometimes rebuilding the worst part costs less than patching it forever. You get both options with prices, and you decide.',
        ],
      },
    ],
    faqs: [
      {
        id: 'fix-access',
        category: 'Services',
        question: 'What do you need from me to start?',
        answer:
          'Access to the code, the hosting or server, and the domain. If you do not have them, we help you recover them from the old developer or provider.',
      },
    ],
  },
  {
    slug: 'website-and-software-maintenance',
    kind: 'service',
    name: 'Support and maintenance',
    rateId: 'support',
    metaTitle: 'Website & Software Maintenance Plans | IndieSoft',
    metaDescription:
      'Monthly maintenance for websites, apps and business software: updates, backups, small changes and fast help when something breaks.',
    h1: 'Monthly support, so someone picks up when something breaks.',
    intro: [
      'Software needs care after launch: security updates, backups, a new price list, a changed GST rate, a report your accountant wants. A monthly plan covers all of that for a fixed fee.',
    ],
    sections: [
      {
        heading: 'What a plan covers',
        bullets: [
          'Security and software updates',
          'Regular backups',
          'Uptime monitoring',
          'Small text and content changes',
          'Bug fixes',
          'Priority help on WhatsApp',
        ],
      },
      {
        heading: 'For software we did not build',
        body: [
          'We also maintain websites and apps built by other developers. We review the code first, then quote a plan that fits it.',
        ],
      },
    ],
    faqs: [
      {
        id: 'support-cancel',
        category: 'Support',
        question: 'Can I cancel the plan?',
        answer:
          'Yes, with notice before the next billing date. See the refunds and cancellation policy for details.',
      },
    ],
  },

  // ─── INDUSTRIES ───────────────────────────────────────────────────────────
  {
    slug: 'dairy-software',
    kind: 'industry',
    name: 'Dairy software',
    rateId: 'software',
    productSlug: 'dairy360',
    metaTitle: 'Dairy Software & Milk Collection Software with SNF/FAT | Dairy360',
    metaDescription:
      'Milk collection software for dairy societies and collection centres: SNF/FAT rate charts, farmer ledgers, payments, inventory and reports. Built by IndieSoft.',
    h1: 'Dairy and milk collection software, with SNF and FAT built in.',
    intro: [
      'A collection centre handles hundreds of entries every morning and evening. Each one needs the right rate from the SNF and FAT chart, and every farmer expects a correct payment at the end of the cycle. Paper registers and Excel make that slow and easy to get wrong.',
      'We built Dairy360 for exactly this work: a multi-tenant dairy ERP covering milk collection, analytics, accounting, inventory and payments.',
    ],
    sections: [
      {
        heading: 'What dairy software should do',
        bullets: [
          'Morning and evening shift entries',
          'Rates from SNF/FAT charts',
          'Farmer-wise ledgers',
          'Payment cycles and slips',
          'Feed and inventory sales to farmers',
          'Society and centre-level reports',
          'Multiple centres in one account',
          'Accounting entries',
        ],
      },
      {
        heading: 'Who it is for',
        body: [
          'Village dairy societies, milk collection centres, cooperatives with several centres, and private dairies buying milk from farmers. If your process has something special, like your own rate chart or deduction rules, we can adapt Dairy360 or build around it.',
        ],
      },
    ],
    faqs: [
      {
        id: 'dairy-machine',
        category: 'Products',
        question: 'Can it read from our milk analyser or weighing machine?',
        answer:
          'Tell us the make and model on the first call. Many analysers can send readings to a computer, and we check whether yours can before quoting.',
      },
      {
        id: 'dairy-demo',
        category: 'Products',
        question: 'Can I see a demo first?',
        answer:
          'Yes. Book a free call and we will show Dairy360 working with sample data from a collection centre.',
      },
    ],
  },
  {
    slug: 'print-shop-billing-software',
    kind: 'industry',
    name: 'Billing app with thermal printing',
    rateId: 'mobile',
    productSlug: 'print360',
    metaTitle: 'Billing App with Bluetooth Thermal Printer Support | Print360',
    metaDescription:
      'Offline billing and invoice app for Android with Bluetooth thermal printing and QR codes. For shops, counters and field sales. Built by IndieSoft.',
    h1: 'Billing that prints on a Bluetooth thermal printer, even offline.',
    intro: [
      'At a busy counter or in the field, a bill has to come out of the printer in seconds, with or without internet. Print360 is our offline-first Android app for invoices, QR codes and Bluetooth thermal printing.',
    ],
    sections: [
      {
        heading: 'What it handles',
        bullets: [
          'Invoices on Android phones',
          '58mm and 80mm thermal printers',
          'Bluetooth printing',
          'QR codes on bills',
          'Works fully offline',
          'Syncs when online',
        ],
      },
      {
        heading: 'Built for your shop',
        body: [
          'Every business prints something different: a token, a GST invoice, a milk slip, a delivery receipt. We set up the bill layout for your business and can connect the app to your existing software.',
        ],
      },
    ],
    faqs: [
      {
        id: 'print-printer',
        category: 'Products',
        question: 'Will it work with my printer?',
        answer:
          'Most common Bluetooth thermal printers work. Tell us the model, or we can suggest one that we have tested.',
      },
    ],
  },
  {
    slug: 'school-erp-software',
    kind: 'industry',
    name: 'School ERP software',
    rateId: 'software',
    metaTitle: 'School ERP & Management Software for Schools in Haryana | IndieSoft',
    metaDescription:
      'School management software for admissions, fees, attendance, exams and parent communication. Built for Indian K-12 schools by IndieSoft.',
    h1: 'School management software for admissions, fees, attendance and results.',
    intro: [
      'Schools run on a lot of paperwork: admission forms, fee receipts, attendance registers, mark sheets and circulars to parents. School ERP software puts all of it in one place, so the office spends less time on records and parents get answers without calling.',
      'We build school management software around how your school already works, starting with the part that takes the most time.',
    ],
    sections: [
      {
        heading: 'What a school ERP covers',
        bullets: [
          'Admissions and student records',
          'Fee collection and receipts',
          'Student and staff attendance',
          'Exams, marks and report cards',
          'Timetables',
          'Parent notices on SMS or WhatsApp',
          'Transport and hostel',
          'Staff payroll',
        ],
      },
      {
        heading: 'Start small',
        body: [
          'Most schools begin with fees and attendance, because those save the most time every day. Exams, transport and the parent app can follow in later phases.',
        ],
      },
    ],
    faqs: [
      {
        id: 'school-parents',
        category: 'Products',
        question: 'Do parents get an app?',
        answer:
          'Parents can get fee reminders, attendance alerts and results on WhatsApp or SMS, and an app if the school wants one.',
      },
    ],
  },
  {
    slug: 'mobile-shop-software',
    kind: 'industry',
    productSlug: 'gsm360',
    name: 'Mobile shop and repair software',
    rateId: 'software',
    metaTitle: 'Mobile Shop Billing & Repair Centre Software | IndieSoft',
    metaDescription:
      'Software for mobile shops and repair centres: IMEI-wise stock, repair job cards, billing, dealer ledgers and staff. Built by IndieSoft, Sonipat.',
    h1: 'Software for mobile shops, dealers and repair centres.',
    intro: [
      'A mobile shop tracks stock by IMEI, repair jobs by customer, and money across dealers, customers and staff. A general billing app misses most of this.',
      'We are building GSM360, our own ERP for mobile repair shops and dealers. It is in development now, and we can also build around how your shop works.',
    ],
    sections: [
      {
        heading: 'What it handles',
        bullets: [
          'IMEI-wise stock',
          'Sales and GST billing',
          'Repair job cards and status',
          'Customer pickup alerts',
          'Dealer and supplier ledgers',
          'Staff and commissions',
        ],
      },
    ],
    faqs: [
      {
        id: 'mobile-shop-branches',
        category: 'Products',
        question: 'Does it work for more than one shop?',
        answer:
          'Yes. Stock, sales and repairs can be tracked per branch, with combined reports for the owner.',
      },
    ],
  },

  // ─── LOCATIONS ────────────────────────────────────────────────────────────
  {
    slug: 'sonipat',
    kind: 'location',
    name: 'Software company in Sonipat',
    metaTitle: 'Software & Website Development Company in Sonipat, Haryana | IndieSoft',
    metaDescription:
      'IndieSoft is a software company based in Sonipat: websites, custom ERP and mobile apps. Meet in person, get a written quote first.',
    h1: 'A software and website development company based in Sonipat.',
    intro: [
      'IndieSoft is based in Sonipat, Haryana. If your business is here, we can meet at your shop, factory, school or office, see how the work actually happens, and build software around it.',
      'Businesses in Sonipat do not need to hire an agency in Delhi or Gurugram to get good software. You get the same quality, prices that make sense for a local business, and a developer who is a short drive away.',
    ],
    sections: [
      {
        heading: 'What we build for Sonipat businesses',
        bullets: [
          'Websites for shops, clinics and coaching centres',
          'Billing and GST software',
          'Software for dairies and milk centres',
          'School management software',
          'Inventory for factories and traders',
          'Android apps for field staff',
        ],
      },
      {
        heading: 'Why a local developer helps',
        body: [
          'Software works best when the person building it has seen the problem. Being nearby means the first meeting can happen at your counter, training can happen in person, and when something needs fixing, you are not waiting on a call centre.',
        ],
      },
    ],
    faqs: [
      {
        id: 'sonipat-meet',
        category: 'Company',
        question: 'Can we meet in person in Sonipat?',
        answer:
          'Yes. Book a free call or message us on WhatsApp and we will fix a time to meet at your place of business.',
      },
    ],
  },
  {
    slug: 'sirsa',
    kind: 'location',
    name: 'Software company in Sirsa',
    metaTitle: 'Software, Website & App Development in Sirsa, Haryana | IndieSoft',
    metaDescription:
      'Websites, billing and GST software, dairy ERP, school ERP and Android apps for businesses in Sirsa, Haryana. Clear pricing, written quote and full code ownership.',
    h1: 'Software, websites and apps for Sirsa businesses.',
    intro: [
      'Businesses across Sirsa — from grain mandi traders, dairies and clinics to coaching institutes, retail shops and service firms — increasingly need websites and custom software that match how they actually work.',
      'IndieSoft is based in Sonipat, Haryana, and serves clients in Sirsa with weekly video demos, direct WhatsApp support and on-site visits for larger ERP rollouts.',
    ],
    sections: [
      {
        heading: 'What we build for Sirsa businesses',
        bullets: [
          'Business websites for shops, clinics, hospitals and coaching centres',
          'Billing, GST and inventory software for traders and wholesalers',
          'Dairy collection and milk centre ERP (Dairy360)',
          'School management portals and fee tracking',
          'Mobile repair shop and dealer software (GSM360)',
          'Android apps and offline-first tools for field staff',
        ],
      },
      {
        heading: 'How we work with Sirsa clients',
        body: [
          'You deal directly with the engineers building your project — not a sales layer. Every project starts with a written quote, weekly working links you can test on your own phone, and clear pricing without surprise charges.',
        ],
      },
    ],
    faqs: [
      {
        id: 'sirsa-support',
        category: 'Company',
        question: 'Can we work together if IndieSoft is based in Sonipat and we are in Sirsa?',
        answer:
          'Yes. Most projects run smoothly over calls, WhatsApp and weekly live preview links, and we can visit Sirsa in person when a deployment or staff training needs it.',
      },
    ],
  },
  {
    slug: 'panipat',
    kind: 'location',
    name: 'Software development in Panipat',
    metaTitle: 'Software, ERP & Website Development for Panipat Businesses | IndieSoft',
    metaDescription:
      'Custom ERP, inventory and billing software and websites for Panipat textile, handloom and trading businesses. From Sonipat, an hour away.',
    h1: 'Software and websites for Panipat businesses.',
    intro: [
      'Panipat runs on manufacturing and trade: textiles, handloom, home furnishings and the traders and exporters around them. These businesses carry a lot of stock, orders and accounts, and most of it still lives in registers and Excel.',
      'We are based in Sonipat, close enough to visit your unit and see how orders and stock move before we build anything.',
    ],
    sections: [
      {
        heading: 'Software Panipat businesses ask us for',
        bullets: [
          'Order and production tracking',
          'Stock by item, colour and size',
          'Dealer and party ledgers',
          'GST billing and challans',
          'Catalogue websites for buyers',
          'Staff attendance and payroll',
        ],
      },
    ],
    faqs: [
      {
        id: 'panipat-visit',
        category: 'Company',
        question: 'Will you visit our unit in Panipat?',
        answer:
          'Yes, for projects that need it. Most of the work after that runs on calls, WhatsApp and weekly demo links.',
      },
    ],
  },
  {
    slug: 'delhi-ncr',
    kind: 'location',
    name: 'Software development in Delhi NCR',
    metaTitle: 'Affordable Software & App Development for Delhi NCR Businesses | IndieSoft',
    metaDescription:
      'Websites, web apps, ERP and mobile apps for Delhi NCR businesses and startups, at Haryana prices. Written quote, weekly demos, and you own the code.',
    h1: 'Software for Delhi NCR businesses, without Delhi agency prices.',
    intro: [
      'Startups and small businesses in Delhi, Gurugram, Noida and the rest of NCR often get quotes from big agencies that are out of reach, or from freelancers who disappear. We sit in between: a focused team you can reach directly, with a written quote, weekly demos and code that you own.',
    ],
    sections: [
      {
        heading: 'What NCR clients hire us for',
        bullets: [
          'MVPs for startups',
          'Business websites and landing pages',
          'Custom CRM and ERP',
          'Android and iOS apps',
          'Fixing work left by other developers',
          'Monthly maintenance',
        ],
      },
      {
        heading: 'How we work remotely',
        body: [
          'Calls on Meet or phone, quick questions on WhatsApp, and a link to the working software every week. Sonipat is close to North Delhi, so a meeting in person is easy to arrange when it helps.',
        ],
      },
    ],
    faqs: [
      {
        id: 'ncr-remote',
        category: 'Company',
        question: 'Do we need to meet in person?',
        answer:
          'No. Most NCR projects run fully online. We are happy to meet in person when it makes the work easier.',
      },
    ],
  },
];

export function landingPagesOf(kind: LandingPage['kind']): readonly LandingPage[] {
  return landingPages.filter((page) => page.kind === kind);
}

export function findLandingPage(kind: LandingPage['kind'], slug: string): LandingPage | undefined {
  return landingPages.find((page) => page.kind === kind && page.slug === slug);
}
