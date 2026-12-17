import type { Author, BlogPost } from '@/types/blog';

/**
 * Real articles, written for the questions clients type into Google before they
 * hire anyone. Prices quoted here must match `content/freelance.ts`.
 * Body format: see `BlogPost.body`.
 */

const abhishek: Author = { name: 'IndieSoft', role: 'Editorial team' };

/** ~200 words a minute, never less than 1. */
function minutes(body: string): number {
  return Math.max(1, Math.round(body.split(/\s+/).length / 200));
}

type Draft = Omit<BlogPost, 'readingMinutes' | 'author' | 'featured'> & {
  readonly featured?: boolean;
};

const drafts: readonly Draft[] = [
  {
    slug: 'offline-thermal-printer-billing-app-india-print360',
    title:
      'Offline thermal billing app for Android: how shops print Bluetooth bills without internet',
    description:
      'Need an offline billing app for Android with Bluetooth thermal printing and QR bills? Learn how Print360 helps shops, dairies and field staff print receipts anywhere.',
    category: 'Mobile',
    publishedAt: '2026-12-17',
    relatedSlugs: [
      'dairy360-dairy-erp-milk-collection-software',
      'custom-erp-vs-tally-vs-ready-made',
      'split360-android-app-google-play-store-launch',
    ],
    body: `
Shops, delivery vans, wholesale counters and dairy collection centres across India share the same everyday problem: the customer is standing at the counter, the network bar drops, and a cloud-only billing app refuses to open or print.

When billing stalls, staff fall back to handwritten paper slips. Carbon copies go missing, daily totals do not match at closing time, and customers walk away without a clean receipt or QR code to pay on.

![Editorial illustration showing an Android phone sending a receipt wirelessly to a Bluetooth thermal printer with a QR code](/blog/print360-thermal/print360-hero.webp)

## Why internet-only billing breaks on the shop floor

Most billing tools look fine in an office on broadband, then struggle in real Indian field conditions:

- **Spotty indoor and rural connectivity:** basements, godowns, busy markets and highway routes lose signal right when a bill needs to go out.
- **Desktop printer bottlenecks:** many small counters do not have space, power backup or need for an A4 laser printer and billing PC.
- **Re-entering handwritten bills:** if field staff write bills in a pocket book and someone types them into Excel at night, mistakes slip in every single week.

## What an offline-first thermal billing app actually needs

If you are choosing or building an **offline billing app for Android** paired with a **58mm or 80mm Bluetooth thermal printer**, check these essentials first:

- **Zero-network bill creation:** add items, calculate totals and save invoices directly to local device storage first—without waiting for a server round-trip.
- **Fast Bluetooth thermal printing:** pair once with a portable ESC/POS thermal printer and print crisp receipts in seconds.
- **Built-in QR code support:** print scannable payment or reference QR codes directly on the thermal slip so collection happens on the spot.
- **Clean daily totals:** let the owner inspect billed amounts and pending sync queues without digging through loose slips.

![Print360 offline thermal billing app screen on Android](/work/print360-mobile.webp)

## How Print360 handles offline billing and Bluetooth printing

**[Print360](/products/print360)** is built by IndieSoft specifically for Android devices, shops and field teams that cannot afford slow, cloud-locked billing.

- **Offline-first storage:** create and save invoices locally even in zero-network zones, then sync queued records cleanly once connectivity returns.
- **Direct Bluetooth printing:** print receipts directly from an Android phone to portable thermal printers with no desktop bridge.
- **Built for Indian retail and field workflows:** designed alongside our [print shop billing workflows](/industries/print-shop-billing-software) and field collection systems like [Dairy360](/products/dairy360) for businesses across [Sonipat](/locations/sonipat), [Sirsa](/locations/sirsa) and Haryana.

Need an offline thermal billing setup or a custom billing app connected to your existing inventory and accounts? [Explore Print360](/products/print360) or [talk to IndieSoft](/contact) for a written quote.
`,
  },
  {
    slug: 'mobile-repair-shop-billing-imei-inventory-software-india',
    title:
      'Mobile repair shop software in India: tracking job cards, IMEI stock and customer repairs cleanly',
    description:
      'Stop losing repair jobs, spare parts and IMEI stock across WhatsApp and registers. See what mobile repair dealers need and how GSM360 organizes daily shop operations.',
    category: 'ERP',
    publishedAt: '2026-12-17',
    relatedSlugs: [
      'custom-erp-vs-tally-vs-ready-made',
      'offline-thermal-printer-billing-app-india-print360',
      'questions-before-hiring-a-software-developer',
    ],
    body: `
Walk into a busy mobile repair shop or phone dealer in India and watch how repairs are tracked: a paper register on the counter, sticky notes on phone backs, part prices discussed on WhatsApp, and IMEI numbers scribbled when buying or selling handsets.

At 10 repairs a week, memory works. At 15 to 40 devices a day—with screens, batteries, third-party technicians, accessories stock and pending balances—mistakes become expensive fast.

![Editorial illustration of a mobile repair desk, IMEI-tagged inventory boxes and a digital service status dashboard](/blog/gsm360-repair/gsm360-hero.webp)

## Where mobile shops lose money on registers and Excel

- **Missing job history:** a customer returns after three days asking whether the display or battery is ready, and nobody remembers who took the device or what estimate was quoted.
- **Untracked spare parts and accessories:** chargers, tempered glass, batteries and screens leave the shelf without updating stock, leading to dead stock or sudden shortages.
- **IMEI confusion:** when buying, repairing or reselling devices, tracking serial and IMEI details in chat threads makes warranty checks and audits painful.
- **Unsettled daily khata:** repair advance paid by UPI, remaining balance collected at pickup, and supplier parts payouts get mixed up at closing time.

## Checklist before picking mobile shop ERP software

Whether you evaluate an off-the-shelf tool or [custom ERP software](/blog/custom-erp-vs-tally-vs-ready-made), make sure it handles these core workflows without slowing down the counter:

- **Structured repair job cards:** capture customer phone number, device model, issue, estimate, advance paid and repair stage in seconds.
- **IMEI-wise and spare-part inventory:** keep accessories, parts and device stock tied directly to repairs and counter sales.
- **Clear pickup status:** know immediately which devices are pending parts, in repair, ready for pickup or delivered.
- **Daily shop accounts:** separate cash, UPI and pending customer balances cleanly every evening.

## How we are building GSM360 for mobile repair shops and dealers

**[GSM360](/products/gsm360)** is IndieSoft’s dedicated ERP for [mobile repair shops and dealers](/industries/mobile-shop-software), currently in active development.

- **End-to-end repair job tracking:** manage incoming devices, repair status updates and customer pickups from one dashboard instead of scattered notebooks.
- **Inventory and daily shop accounts:** track parts, stock movements and daily shop transactions in a fast web ERP backed by Node.js, React, MongoDB, Redis and BullMQ.
- **Built to pair with counter billing:** designed alongside our offline billing work in [Print360](/products/print360) and business ERPs across [Sirsa](/locations/sirsa), [Sonipat](/locations/sonipat) and [Delhi NCR](/locations/delhi-ncr).

Running a mobile repair centre, wholesale counter or service chain and want a tailored ERP you actually own? [See GSM360](/products/gsm360) or [book a free call with IndieSoft](/contact).
`,
  },
  {
    slug: 'gpt-6-3-astra-persistent-mode-pricing-business-guide',
    title:
      'GPT-6.3 Astra explained: Persistent Mode, video tokens, pricing and what teams should know',
    description:
      'OpenAI launched GPT-6.3 Astra on 11 Dec 2026 with Persistent Mode coding, native audio/video tokens, 1.05M context and $8/$40 API pricing. Here is a practical guide.',
    category: 'AI',
    publishedAt: '2026-12-17',
    relatedSlugs: [
      'google-nano-banana-3-gemini-transcribe-live-business-guide',
      'ai-agents-vs-automation-small-business',
      'on-device-ai-business-apps',
    ],
    body: `
On **11 December 2026**, OpenAI launched **GPT-6.3 Astra**, its latest flagship reasoning model across ChatGPT, the OpenAI API, Codex and GitHub Copilot. Rather than chasing flashy chat demos, GPT-6.3 Astra focuses on two things software and operations teams actually care about: **long-running autonomous coding** and **native audio and video understanding**.

Here is what changed, what it costs, and where it genuinely helps a growing business.

![Isometric illustration of autonomous multimodal AI coding with video, audio and persistent execution loops](/blog/gpt-63-astra/astra-hero.webp)

## 1. Persistent Mode: AI that keeps working across hours

Earlier coding assistants handled one prompt at a time: you asked for a function, ran it, copied back the error, and repeated the loop. With **Persistent Mode** inside Codex, GitHub Copilot and the Responses API, **GPT-6.3 Astra** can plan a multi-step engineering change, edit files, run tests, read terminal errors and correct its own mistakes over extended tasks—sometimes running autonomously for hours on complex migrations or bug hunts.

Alongside the release, OpenAI also raised usage quotas **3x** for ChatGPT Plus, Pro and Business subscribers so teams hit rate caps less often during heavy sprints.

## 2. Native audio and video frames as tokens

Instead of converting speech into plain text or relying on isolated screenshots, **GPT-6.3 Astra** processes raw audio streams (including tone and background context) and consecutive video frames natively inside one model.

For businesses building products, that unlocks more natural workflows:

- **QA and bug reproduction:** feed a short screen recording of a broken checkout flow alongside logs so an engineer gets an immediate diagnosis.
- **Voice-led support and field tools:** analyse customer support calls where background noise or tone matters, alongside structured ticket history.
- **Faster multimodal agents:** fewer separate transcription and vision glue services to maintain in production.

![GPT-6.3 Astra launch summary: Persistent Mode, native video and audio, 1.05M context and API pricing](/blog/gpt-63-astra/astra-specs.webp)

## 3. Context window and API pricing breakdown

OpenAI kept standard API pricing steady for **gpt-6.3-astra** while keeping its **1,050,000-token context window** (up to 922,000 input tokens and 128,000 output tokens):

- **Standard input:** $8.00 per million tokens ($0.40 per million with prompt caching)
- **Standard output:** $40.00 per million tokens
- **Long-context requests (over 272,000 input tokens):** $16.00 input ($0.80 cached) and $60.00 output per million tokens

For most business apps, the biggest cost lever is **prompt caching**. Sending the same system instructions, database schema or product catalogue repeatedly at $0.40 instead of $8.00 cuts API bills dramatically—which matters when Indian tech surveys this month show over 70% of leaders closely tracking inference spend.

## Where GPT-6.3 Astra fits (and where it does not)

Persistent coding agents are great at boilerplate, test generation, framework upgrades and first-draft migrations. They are still **not** a substitute for clear product architecture, security reviews or human accountability—especially when shipping software that handles GST billing, customer PII or UPI flows.

Before turning autonomous agents loose on a live codebase, pair them with strict rules, automated checks and [proper business data structure](/blog/prepare-business-data-for-ai). And if you are choosing between global models and Indian-language stacks like [Chariot-1](/blog/chariot-1-indian-language-ai-models-business) or [Google’s December AI tools](/blog/google-nano-banana-3-gemini-transcribe-live-business-guide), design your backend so the model layer stays swappable.

Need AI features, workflow automation or custom software built cleanly for your business? [Talk to IndieSoft](/contact).

Sources: [OpenAI](https://openai.com/) and [GitHub Copilot](https://github.com/features/copilot).
`,
  },
  {
    slug: 'vibe-coding-vs-production-software-security-technical-debt',
    title: 'Vibe coding vs production software: why AI-built apps break and how to fix them safely',
    description:
      'AI app builders and vibe coding ship prototypes in hours, but often leave broken auth, leaked keys and tangled code. Here is how small businesses fix production risk.',
    category: 'Engineering',
    publishedAt: '2026-12-17',
    relatedSlugs: [
      'big-tech-post-quantum-encryption-warning-new-y2k-for-business',
      'questions-before-hiring-a-software-developer',
      'custom-erp-vs-tally-vs-ready-made',
    ],
    body: `
In 2026, almost anyone can build a working software demo in an afternoon. Using conversational AI tools—widely called **vibe coding**—founders, clinic owners and operations managers can describe a dashboard, booking portal or CRM in plain English and watch screens appear in minutes.

For testing an idea, that speed is amazing. The trouble starts when that weekend prototype becomes live business software handling real customer data, payments and daily operations.

Meanwhile, hiring data released in India in mid-December 2026 (including Naukri’s year-end JobSpeak report) shows why the market is splitting: demand for specialised **AI and software engineering** rose **29% year-on-year**, even as routine coding slowed down. Businesses do not struggle to generate first drafts anymore—they struggle to make AI-generated software **secure, reliable and maintainable**.

![Editorial illustration comparing tangled fragile prototypes on the left with clean modular software architecture on the right](/blog/vibe-coding-debt/vibe-vs-architecture-hero.webp)

## Why vibe-coded apps break in production

Traditional technical debt happens when engineers consciously take a shortcut to hit a deadline. Vibe-coding debt is different: **nobody on the team actually read the code**, so the failure modes stay invisible until real users hit them.

Three problems show up again and again when we audit AI-built business apps:

1. **Missing authorisation checks:** AI tools optimise to make the happy path work fast. Pages load, forms save—but API routes often forget to check whether the logged-in user actually owns that invoice, patient record or order (Broken Object-Level Authorisation), or leave database row-level security turned off.
2. **Exposed keys and secrets:** API keys, database URLs, JWT secrets and payment credentials frequently end up pasted directly inside client-side bundles or tracked files instead of locked server environment variables.
3. **Architecture drift:** After twenty back-and-forth prompts, one feature queries the database directly, another uses an inconsistent helper, and a third duplicates validation rules. Fixing one bug breaks two unrelated screens.

![Three risks in unreviewed vibe-coded apps: missing access rules, leaked keys and architecture drift](/blog/vibe-coding-debt/vibe-coding-risks.webp)

## The hidden cost: the “maintenance cliff”

Many small businesses treat an AI-generated portal as “just an internal tool”, put it on a public link, and load real client details into it. Six months later, when GST rules change, a third-party API updates or a customer asks for role-based logins, the original prompts stop working—and untangling an unread codebase costs far more time and money than building cleanly from the start.

That does not mean you should avoid AI tools. In fact, modern teams use AI heavily—just with **engineering discipline** around it.

## Five rules to turn an AI prototype into safe production software

If you already built an MVP with AI—or plan to—follow these five rules before real customers depend on it:

1. **Put authentication and permissions on the server:** never rely on hiding buttons in the UI; verify user roles and record ownership on every API endpoint and database query.
2. **Scan for hardcoded secrets:** audit environment files and frontend builds so no API key, admin token or database password ships to the browser.
3. **Add rate limits, input validation and security headers:** protect login, enquiry and lookup routes from abuse, spam and injection attacks.
4. **Enforce build-time checks:** strict TypeScript, linting and automated smoke tests catch broken contracts before customers see a blank screen.
5. **Own your code and hosting:** make sure your database, domain and source repository sit in accounts your business controls—never locked inside a proprietary toy builder.

## Rescue an existing app or build cleanly from day one

At IndieSoft, we build web apps, mobile apps and custom ERPs that stay fast, documented and easy to maintain—and we regularly help founders turn rough AI prototypes into clean, secure production systems with full source-code ownership.

If your AI-built app is starting to break, slow down or worry you on security, [book a free call](/contact) and we will review it honestly with a written plan. You can also read our [10 questions before hiring a developer](/blog/questions-before-hiring-a-software-developer) or our guide on [Big Tech’s encryption and legacy software warning](/blog/big-tech-post-quantum-encryption-warning-new-y2k-for-business).

Sources: [CERT-In cybersecurity guidance](https://www.cert-in.org.in/) and [OpenAI engineering updates](https://openai.com/).
`,
  },
  {
    slug: 'big-tech-post-quantum-encryption-warning-new-y2k-for-business',
    title:
      'Big Tech’s joint encryption warning and AI’s “new Y2K moment”: what businesses should fix',
    description:
      'Apple, Google, OpenAI, Anthropic and Microsoft urged an urgent move to post-quantum encryption. Why Indian tech leaders call it a new Y2K moment for software.',
    category: 'Guides',
    publishedAt: '2026-12-12',
    relatedSlugs: [
      'cert-in-ai-quantum-encryption-advisory-indian-businesses',
      'whatsapp-web-advisory-payment-fraud-checklist',
      'custom-erp-vs-tally-vs-ready-made',
    ],
    body: `
In early December 2026, a rare coalition of competitors — **Apple, Google, OpenAI, Anthropic, Amazon, Microsoft, Cloudflare and Oracle** — issued a joint statement backing an urgent industry-wide move to **NIST Post-Quantum Cryptography (PQC) standards**. At the same time, Infosys co-founder **Kris Gopalakrishnan** warned that AI’s ability to uncover hidden flaws in old software is creating a **“new Y2K moment”** for cybersecurity and software maintenance.

For business owners, startups and IT teams in India, this is one of the biggest technology stories of December 2026 — and it is easy to misunderstand. Your business software will not stop working overnight, but ignoring old code, weak encryption and unpatched systems is getting much riskier.

![Isometric illustration of post-quantum encryption shields protecting modular software systems](/blog/pqc-y2k/pqc-y2k-hero.webp)

## Why did Apple, Google, OpenAI and Anthropic speak together?

Normally, major AI labs and cloud providers compete aggressively. They stepped out together in December 2026 because internal model testing at labs including **OpenAI** and **Anthropic** showed that frontier AI models can identify mathematical and structural weaknesses in cryptographic implementations far faster than manual security reviews.

In response, government security agencies including the NSA and CISA urged faster adoption of **post-quantum cryptography**, and **Anthropic** introduced strict policy bans forbidding customers from using Claude for code-breaking or encryption-attack research. Security agencies also clarified that existing internet encryption has not suddenly collapsed overnight — but the timeline to modernise has clearly accelerated.

## Why AI makes legacy software a “new Y2K moment”

Back in 1999, companies had to audit old software across every department before the year 2000 roll-over. Speaking on AI and cybersecurity in December 2026, **Kris Gopalakrishnan** drew a direct parallel to that era: as AI models become better at scanning repositories, probing APIs and spotting logic or cryptographic flaws, **old unmaintained software becomes an immediate liability**.

Instead of a single calendar date, the trigger this time is speed:

- **Faster vulnerability discovery:** AI tools can probe thousands of legacy endpoints, weak token generators and outdated libraries in parallel.
- **Old dependencies stay exposed:** Businesses running websites, ERPs or billing portals built years ago often still rely on deprecated TLS versions, old JWT libraries or unmaintained plugins.
- **Compliance pressure is rising:** In India, **CERT-In Advisory CIAD-2026-0063** and MeitY’s discussions around **NPCI and Aadhaar encryption** mean banks, fintechs and enterprise buyers are asking vendors tougher security questions.

![Why Big Tech calls PQC an urgent upgrade: joint PQC push, AI bug discovery and the new Y2K audit](/blog/pqc-y2k/bigtech-y2k-shift.webp)

## What this means for Indian businesses and startups

Most small and mid-sized companies do not write encryption algorithms themselves — you depend on your cloud host, framework, payment gateway and custom software vendor. That makes your action plan straightforward:

1. **Audit your oldest live software first:** list every customer portal, ERP, mobile backend, admin dashboard and WordPress/custom site that has not received a security dependency update in the last 6–12 months.
2. **Enforce modern TLS and certificates:** make sure every domain and API runs on **TLS 1.3** (with TLS 1.0/1.1 disabled) and automated certificate renewal from providers that roll out NIST PQC hybrid support automatically.
3. **Separate security logic from business code:** keep authentication, password hashing, session signing and payment verification in one clean module so upgrading libraries or algorithms is a fast deployment, not a full rewrite.
4. **Watch out for “vibe-coded” shortcuts:** shipping AI-generated apps quickly without reviewing authentication, rate limits, security headers and input validation leaves exactly the kind of weak spots attackers look for.
5. **Pair system updates with Indian guidance:** check our practical breakdown of [CERT-In’s AI and quantum encryption advisory](/blog/cert-in-ai-quantum-encryption-advisory-indian-businesses) and our [WhatsApp Web and payment-fraud checklist](/blog/whatsapp-web-advisory-payment-fraud-checklist).

## Build software that is easy to upgrade

Modern security is less about fear and more about **clean engineering hygiene**: up-to-date frameworks, strict security headers, short-lived tokens, rate limiting and modular architecture. When your business software is built cleanly, post-quantum updates arrive smoothly through standard runtime and cloud upgrades.

Have an older business portal, custom ERP or web app that needs a security audit or modernisation? [Talk to IndieSoft](/contact) for a clear technical review and written upgrade plan.

Sources: [OpenAI on the post-quantum cryptography transition](https://openai.com/), [Anthropic policy updates](https://www.anthropic.com/), and [CERT-In official portal](https://www.cert-in.org.in/).
`,
  },
  {
    slug: 'google-nano-banana-3-gemini-transcribe-live-business-guide',
    title:
      'Google Nano Banana 3 and Gemini Transcribe Live: what Google’s new AI tools do for teams',
    description:
      'Google launched Nano Banana 3 for layered image editing and Gemini Transcribe 1 and Live 1 across 93 languages. What they do and how businesses can use them.',
    category: 'AI',
    publishedAt: '2026-12-12',
    relatedSlugs: [
      'chariot-1-indian-language-ai-models-business',
      'on-device-ai-business-apps',
      'ai-agents-vs-automation-small-business',
    ],
    body: `
In December 2026, Google shipped two major upgrades to its developer and business AI stack that directly change how apps handle **graphics** and **voice**: **Nano Banana 3** for precision layered image generation and editing, and **Gemini Transcribe 1** alongside **Gemini Transcribe Live 1** for speech-to-text across **93 languages**.

Unlike general chatbot demos, both releases solve specific engineering headaches that Indian product teams, marketing agencies and software businesses run into every week.

![Editorial illustration of layered design boards connected to a live voice waveform](/blog/google-ai-dec26/google-ai-hero.webp)

## 1. Nano Banana 3: editable layers and SVGs, not just flat pictures

Earlier AI image generators had one stubborn flaw for product and design teams: they gave you a single flat PNG or JPEG. If one word was spelt wrong or a background needed removing, you had to regenerate the whole image or rebuild it manually in Figma or Photoshop.

**Nano Banana 3** (part of Google’s Gemini 3 model family) targets exactly that gap:

- **Layer decomposition:** splits generated or uploaded visuals into separate **background, graphic and text layers** so designers can tweak one element without regenerating the rest.
- **Native alpha transparency:** creates clean cutouts with true transparent backgrounds for product photos, app icons and UI badges.
- **Editable SVG output:** produces clean vector graphics with live editable text, making it practical inside developer workflows and AI coding tools such as Google AI Studio and Google Antigravity.
- **Multi-turn consistency:** keeps characters, brand layouts and product shapes consistent across multiple edits.

For e-commerce brands, SaaS teams and marketing designers, that shifts AI graphics from rough concept art into production-ready assets.

![Google December 2026 AI stack at a glance: Nano Banana 3, Gemini Transcribe Live 1 and Gemini Transcribe 1](/blog/google-ai-dec26/google-ai-stack.webp)

## 2. Gemini Transcribe 1 and Gemini Transcribe Live 1

On **10 December 2026**, Google also introduced two dedicated audio speech-to-text models under its updated naming system:

- **Gemini Transcribe Live 1:** built for **real-time streaming**, voice agents and low-latency phone lines (including compressed 8 kHz telephony audio). It supports **88 languages** via the Gemini Live API and returns both interim and final transcripts as a user speaks.
- **Gemini Transcribe 1:** built for **long-form pre-recorded audio**—handling files up to **8 hours long across 93 languages**, complete with word-level timestamps and multi-speaker labels (diarisation).

One detail matters especially for Indian businesses: both models support up to **1,000 custom vocabulary terms**. That means a dairy ERP, medical clinic, logistics desk or regional finance app can pass product names, district names, Hindi/Hinglish terms or SKU codes so the transcript does not mangle real business words.

## How Indian businesses can actually use these tools

You do not need to rebuild your entire company around AI to benefit from these releases:

1. **Voice-first customer support and field apps:** real-time telephony support in **Gemini Transcribe Live 1** makes voice-operated order logging, helpdesk routing and Hindi/regional voice entry much more reliable on ordinary phone networks. (We saw the same demand firsthand when adding Hindi and Hinglish voice expense entry to [Split360](/blog/split360-android-app-google-play-store-launch).)
2. **Meeting, clinic and call-audit summaries:** **Gemini Transcribe 1** can turn long support calls, sales reviews or training sessions into searchable speaker-tagged notes with custom domain terms.
3. **Faster product visuals without designer bottlenecks:** **Nano Banana 3**’s transparent cutouts and editable SVG/layer outputs speed up landing pages, festival banners and product catalogues while keeping human editors in control.

## Compare options before locking into one provider

With **India’s Chariot-1** models pushing Indian-language speech efficiency and global tools like **Google Gemini** and **Anthropic Claude** improving agentic workflows side by side, the smartest engineering move is keeping your AI layer **swappable**.

If you want to add voice entry, multilingual call transcription or automated visual workflows into your website, mobile app or ERP without getting locked into one vendor, read our guide on [AI agents vs automation for small businesses](/blog/ai-agents-vs-automation-small-business) or [talk to IndieSoft](/contact).

Sources: [Google AI blog](https://blog.google/) and [Google DeepMind](https://deepmind.google/).
`,
  },
  {
    slug: 'split360-android-app-google-play-store-launch',
    title: 'Split360 is now on Google Play: free expense tracker and bill splitting app for India',
    description:
      'Download Split360 on Google Play: a free, ad-free Android expense tracker and bill splitting app for India with UPI QR settle-up, trip pools, voice entry and Hindi.',
    category: 'Company',
    publishedAt: '2026-12-11',
    featured: true,
    relatedSlugs: [
      'split360-new-features-qr-udhaar-voice-hindi',
      'how-to-split-trip-expenses-with-friends',
      'split360-kharcha-aur-hisaab-app',
    ],
    body: `
**Split360 is officially live on the Google Play Store.** You can now download the Android app directly from [Google Play (Split360 - Expense Splitter)](https://play.google.com/store/apps/details?id=in.indiesoft.split360) and track daily expenses, split group bills with friends, and settle up over UPI without ads or daily limits.

If you have been searching for a **free expense tracker app in India** or a **Splitwise alternative with no ads and no daily expense limit**, Split360 was built for exactly that. Every feature is free for everyone, whether you are splitting a weekend Goa trip, managing flatmate rent and groceries, or logging your own chai, fuel and lunch spending.

![Split360 now live on Google Play: track daily spending, split bills and settle on UPI](/blog/split360-playstore/google-play-live-banner.webp)

## Download Split360 on Android or use it on the web

Your account syncs across Android and the browser automatically, so everyone in your group can join even if some friends are on iPhone or laptop:

- **Android app on Google Play:** [Install Split360 (in.indiesoft.split360)](https://play.google.com/store/apps/details?id=in.indiesoft.split360)
- **Web app (any phone or desktop):** [split360app.indiesoft.in](https://split360app.indiesoft.in)
- **Product website & guide:** [split360.indiesoft.in](https://split360.indiesoft.in)

Sign in with your Google account in seconds, pick your contacts straight from your phone, and start logging expenses right away.

## Why we built Split360 as a free Splitwise alternative for India

Most bill splitting apps and daily kharcha trackers either interrupt every entry with full-screen ads or lock basic usage behind a daily limit—cutting you off right in the middle of a group trip unless you pay for a monthly subscription.

Split360 takes a clean, honest approach:

- **No ads:** nothing pops up when you are adding a quick ₹40 tea or ₹1,800 dinner bill.
- **No daily entry limits:** log 3 expenses a day or 50 on a busy travel day.
- **Built for Indian rupees and UPI:** amounts in ₹, UPI IDs, QR code settle-up and one-tap WhatsApp reminders.
- **Light mode and dark mode:** comfortable to check late at night after dinner or while travelling.

![Split360 Android home screen in dark mode showing balances and daily expenses](/blog/split360-playstore/dark-home.webp)
![Real monthly spending breakdown by category in Split360 dark mode](/blog/split360-playstore/dark-spending.webp)

## Key features in the Split360 Android app

### 1. Daily expense manager with "Real Spending"

Add any personal expense in seconds with the amount, description, category (food, travel, fuel, groceries, bills, stay or your own custom category) and payment mode (UPI, cash or card). Unlike ordinary expense trackers, Split360 calculates your **real monthly spending**: your personal expenses plus only your actual share of group bills—so a ₹6,000 hotel split four ways counts as ₹1,500 in your budget, not ₹6,000.

### 2. Group bill splitter and item-by-item sharing

Create groups for trips, flatmates, office lunches or couples, or track one-on-one expenses with a friend. Split any bill the way it actually happened:

- **Equally** across everyone in the group
- By **exact amounts**, **percentages** or **shares**
- **Item by item**, with tax and tip shared in proportion so nobody pays for someone else's order
- With **multiple payers** on a single bill, and even **ghost members** you can add by name before they install the app

### 3. Shared Trip Pool for Goa, Manali and group travel

On most Indian trips, everyone transfers advance money to one person before leaving, and that person pays for cabs, food and stays along the way. Split360 includes a dedicated **Trip Pool** card inside your group that tracks money collected, total spent and balance left—and settles only the remaining difference at the end.

![Goa Trip group pool in Split360 showing collected, spent and remaining balance](/blog/split360-playstore/goa-trip-pool.webp)

### 4. UPI QR settle-up, udhaar and WhatsApp reminders

When a trip or month ends, Split360 simplifies group debts into the **fewest possible payments**. Add your UPI ID once in Settings and tap **Get paid by QR** to generate a pre-filled UPI QR code you can show on screen or send directly to a friend's WhatsApp chat.

Split360 also tracks **udhaar** separately from your monthly spending—so lending ₹500 to a colleague appears in your balance with them without inflating your own expense chart.

![Groups and friends screen in Split360 with quick voice entry](/blog/split360-playstore/groups-friends.webp)
![Settle up screen in dark mode with one-tap UPI pay and reminders](/blog/split360-playstore/dark-settle.webp)

### 5. Voice expense entry and full Hindi support

Tap the mic button anywhere in the app and speak naturally in English, Hindi or Hinglish:

- **"Expense 20 chai, 30 milk yesterday, 50 petrol"** logs multiple expenses at once.
- **"Is mahine food pe kitna gaya?"** answers your spending question immediately.
- **"Rahul ko 500 udhaar diye"** records udhaar with your friend.
- **"Remind me rent 10 December 9 am"** sets a notification reminder that keeps reminding you until marked done.

Prefer using the app in Hindi? Switch the entire interface to **हिंदी** anytime from Settings.

## Private by design

- Your personal expenses are visible only to you; group members see only shared group entries.
- **Split360 never holds or transfers your money.** All UPI payments happen directly between your own UPI app and your friend's bank account.
- You can delete your account and data anytime from Settings.

## Get Split360 today

Download the app on [Google Play Store](https://play.google.com/store/apps/details?id=in.indiesoft.split360) or open the web version at [split360app.indiesoft.in](https://split360app.indiesoft.in). Want to explore every feature first? Check our [new features guide](/blog/split360-new-features-qr-udhaar-voice-hindi), our [trip expense splitting guide](/blog/how-to-split-trip-expenses-with-friends), or the [Hindi overview of Split360](/blog/split360-kharcha-aur-hisaab-app).

Building a mobile app, SaaS product or UPI-enabled business tool of your own? [Talk to IndieSoft](/contact) or view Split360 on our [products page](/products/split360).
`,
  },
  {
    slug: 'cert-in-ai-quantum-encryption-advisory-indian-businesses',
    title:
      'CERT-In’s AI and quantum encryption warning: what NPCI, Aadhaar and Indian businesses should do',
    description:
      'India alerted NPCI and Aadhaar and CERT-In issued advisory CIAD-2026-0063 on AI and quantum encryption risks. Here is what it means for Indian businesses.',
    category: 'Guides',
    publishedAt: '2026-12-11',
    relatedSlugs: [
      'whatsapp-web-advisory-payment-fraud-checklist',
      'chariot-1-indian-language-ai-models-business',
      'prepare-business-data-for-ai',
    ],
    body: `
In early December 2026, two closely connected cybersecurity developments put encryption back at the top of India's technology agenda. First, the Indian government placed critical digital public infrastructure—including **UIDAI (Aadhaar)** and the **National Payments Corporation of India (NPCI)**, which powers UPI, IMPS and RuPay—on alert to review and strengthen encryption standards. Days later, on **4 December 2026**, **CERT-In** issued Advisory **CIAD-2026-0063**: “Advancing Cryptographic Security in the Era of Artificial Intelligence (AI) and Quantum Computing.”

If you run a software company, fintech product, hospital, e-commerce store or small business in India, you do not need to panic or rewrite your apps tomorrow—but you do need to understand why AI has shortened the timeline and what practical steps matter now.

## Why this alert came out now

Two trends converged at the end of 2026:

1. **AI is accelerating cryptanalysis.** Recent research disclosures from frontier AI labs in late November 2026 showed that advanced AI models can systematically probe cryptographic components and spot mathematical or implementation weaknesses much faster than human auditors working manually.
2. **Harvest Now, Decrypt Later (HNDL).** Threat actors do not have to break today's encryption in real time to cause damage. If they intercept and store encrypted customer KYC files, financial records or health data today, that same archive can be decrypted years later once stronger AI tooling or quantum computers become practical.

![Why AI speeds up the encryption timeline: Harvest Now, Decrypt Later and AI cryptanalysis](/blog/pqc-security/hndl-ai-risk.webp)

For national systems like Aadhaar and NPCI—which process billions of identity checks and real-time payments—protecting long-lived data is a priority. Under coordination from MeitY, the National Cyber Security Secretariat, CERT-In, CCA, STQC and C-DAC, India is actively reviewing timelines alongside the **National Quantum Mission** so core infrastructure transitions smoothly toward **Post-Quantum Cryptography (PQC)**.

## What CERT-In Advisory CIAD-2026-0063 recommends

CERT-In's December 2026 guidance gives organisations a clear, practical roadmap instead of vague warnings:

- **Build a cryptographic asset inventory:** identify where your systems rely on TLS, SSH, IPsec, digital certificates, PKI, API signing keys or stored-data encryption.
- **Upgrade to TLS 1.3 and patch software:** turn off legacy TLS 1.0/1.1 protocols, keep servers and libraries patched, and enable PQC-ready or hybrid key exchange where your cloud provider or web server supports it.
- **Modernise PKI and code signing:** review your Certificate Authorities, trust chains and signing tools so future certificate upgrades do not break apps or integrations.
- **Design for crypto-agility:** keep encryption algorithms configurable rather than hard-coded deep inside business logic, so swapping algorithms later is a clean configuration change rather than an emergency rewrite.

![Four readiness steps from CERT-In Advisory CIAD-2026-0063](/blog/pqc-security/cert-in-pqc-steps.webp)

## Five practical steps for Indian businesses and software teams

Most small and mid-sized businesses do not invent their own cryptography—you rely on cloud hosts, databases, browsers, payment gateways and third-party APIs. Here is how to act sensibly right now:

1. **Check your HTTPS and TLS settings:** confirm your websites, APIs and mobile backends require **TLS 1.2 or TLS 1.3** and use modern, managed certificates with automated renewal.
2. **List your long-lived sensitive data:** identify data that must stay confidential for 5–15 years—such as Aadhaar/PAN KYC documents, medical records, legal contracts and tax archives—and make sure it is encrypted at rest with proper key rotation and strict access control.
3. **Avoid keeping sensitive files in chat or spreadsheets:** encryption updates only protect data inside proper systems; keeping customer IDs or invoices on shared drives and unlogged WhatsApp Web sessions leaves the front door open. See our [WhatsApp Web and payment-fraud security checklist](/blog/whatsapp-web-advisory-payment-fraud-checklist).
4. **Stop hard-coding secrets and signing logic:** centralise authentication, JWT/token signing and API encryption behind a clean service boundary so upgrading libraries or keys takes minutes.
5. **Keep dependencies updated:** run routine security updates for your runtime, framework and TLS libraries—many post-quantum hybrid defaults arrive automatically through OS, OpenSSL, CDN and cloud updates.

## Where good software architecture helps

Whether it is defending against [AI-assisted payment fraud](/blog/whatsapp-web-advisory-payment-fraud-checklist) or preparing for post-quantum encryption standards, the lesson for businesses is the same: clean, well-maintained software is far easier to secure than patched-together scripts and shared spreadsheets.

If you are building or modernising a web platform, customer portal or business ERP and want security headers, clean authentication and upgrade-friendly architecture built in from day one, [talk to our engineering team](/contact).

Source: [CERT-In official portal (Advisory CIAD-2026-0063, 4 December 2026)](https://www.cert-in.org.in/).
`,
  },
  {
    slug: 'split360-new-features-qr-udhaar-voice-hindi',
    title: 'What’s new in Split360: get paid by QR, udhaar, voice questions, Hindi and more',
    description:
      'Split360 now lets you get paid with a UPI QR code, track udhaar, split bills item by item, ask the mic how much you spent, use the app in Hindi, and set reminders that ring.',
    category: 'Company',
    publishedAt: '2026-11-29',
    relatedSlugs: [
      'how-to-split-trip-expenses-with-friends',
      'split360-expense-tracker-bill-splitting-app',
    ],
    body: `
Split360 has grown a lot since launch. The idea is still the same: track what you spend every day, and keep the accounts for your groups without arguments. But most of the new features have one goal: **less typing and faster paying**.

Split360 has two addresses, so here is which one to open:

- **[split360.indiesoft.in](https://split360.indiesoft.in)**: the Split360 website, with every feature, the FAQ and a [step-by-step guide](https://split360.indiesoft.in/guide).
- **[split360app.indiesoft.in](https://split360app.indiesoft.in)**: the app itself. Sign in with Google here, and install it on your phone straight from the browser.

Here is everything that is new.

## Get paid by QR

This is the biggest one. When a friend owes you, you no longer have to share your UPI ID and wait. Split360 makes a **UPI QR code with the amount already filled in**, and the money goes straight to your own UPI ID.

How to use it:

1. Open **Settings** (tap your photo) and add your **UPI ID**, like name@okaxis. You only do this once.
2. Go to **Settle up** and tap **Get paid by QR**, or tap the QR icon next to a friend.
3. Enter the amount and, if you like, a note such as "Goa trip".
4. Show the QR on your screen for them to scan, or tap **Send on WhatsApp** to send it to their chat.
5. When they have paid, tap **Record** so the balance clears.

Split360 never touches the money. The payment happens between their UPI app and your bank account, and Split360 only keeps the record. If you have saved a friend's mobile number, the QR, pay links and reminders open straight in their WhatsApp chat.

![Get paid by QR: amount, note and a UPI QR code to scan or send on WhatsApp](/blog/split360-new/qr.webp)
![Udhaar with a friend: I gave or they gave me, with amount and note](/blog/split360-new/udhaar.webp)

## Udhaar, kept separate from spending

Lent ₹500 to a friend for rent? That is not your spending, but you still want to remember it. Open the friend, tap **Udhaar**, choose **"I gave …"** or **"… gave me"**, and save. Or just say it: **"Rahul ko 500 udhaar diye"**.

Udhaar shows in your balance with that friend, but it is never counted in your monthly spending.

## Split a bill item by item

Not everyone eats the same thing. In a group, tap **Add expense**, choose **Items**, add each item, and tap who had it: pizza for three, drinks for two. If the bill has tax or a tip on top, Split360 shares it in the same proportion, so nobody pays for someone else's drinks.

This sits alongside the earlier options: split equally, by exact amounts, by percentage or by shares, and with more than one person paying.

## Trip summary you can share

Back from a trip? Tap the chart button at the top of the group for a **trip summary**: the total, the number of days, who paid how much, each person's share and the top categories, like stay and food. Share it in the WhatsApp group as an image, so everyone sees the same numbers.

![Item-wise split: pizza for three, drinks for two, with tax shared fairly](/blog/split360-new/items.webp)
![Goa trip summary: total, who paid, each share and top categories](/blog/split360-new/summary.webp)

## Ask the mic, in Hindi or Hinglish

Voice entry now does much more than add one expense. Tap the mic on any page and talk the way you normally do:

- **Several expenses at once**: "Expense 20 chai, 30 milk yesterday, 50 petrol" adds three entries.
- **Ask questions**: "Is mahine chai pe kitna gaya?", "Pichle hafte petrol kitna?" The answer comes right away.
- **Udhaar**: "Rahul ko 500 udhaar diye".
- **Group expenses**: on a group's page, say "1200 dinner" and it is split equally, paid by you.
- **Reminders**: "Remind me rent 10 December 9 am".

On phones that support it, the mic even works offline, and the entry is added when you are back online.

## Reminders that ring

Tap the bell at the top to set reminders, by typing or by voice: "kal subah 9 baje gas", "friday ko movie tickets". When it rings, tap **Work done** or **Remind me in 10 min** right on the notification. A reminder without a time repeats every 15 minutes until it is done, and stays quiet from 10 pm to 8 am.

![Ask the mic: this month on food, answered instantly](/blog/split360-new/voice.webp)
![Reminders with Work done and Remind me in 10 min buttons](/blog/split360-new/reminders.webp)

## The whole app in Hindi

Prefer Hindi? Open Settings and switch the language to **हिंदी**. The whole app changes, and you can switch back any time.

## See the trend

My spending now shows **week by week and month by month**, and each category compared with last month, so you can see where the money is really going.

![Split360 home screen in Hindi](/blog/split360-new/hindi.webp)
![My spending with a week-by-week chart and categories](/blog/split360-new/chart.webp)

## And many small things

- **Mobile numbers and WhatsApp**: save a friend's number and reminders go straight to their chat.
- **Nicknames**: give a member your own label, seen only by you.
- **Rename and archive groups**: finished trips move to an Archived section, just for you.
- **Pick from contacts** in the Android app, several at once.
- **Faster on slow internet**, and updates reach every phone without clearing anything.

Still free, with **no ads and no daily limits**.

## Try it

Read about every feature at [split360.indiesoft.in](https://split360.indiesoft.in), or open the app at [split360app.indiesoft.in](https://split360app.indiesoft.in), sign in with Google, and add your first expense. On Android, tap **Install app** when it pops up; on iPhone, tap Share and then **Add to Home Screen**.

Planning a trip? Our guide on [splitting trip expenses with friends](/blog/how-to-split-trip-expenses-with-friends) shows the whole method, step by step.
`,
  },
  {
    slug: 'whatsapp-web-advisory-payment-fraud-checklist',
    title: 'WhatsApp Web warning and AI-driven payment fraud: what Indian businesses should do now',
    description:
      'In one week, the MHA warned about hijacked WhatsApp Web sessions and CERT-In warned about AI-assisted payment fraud. Here is what both mean for a small business, and a checklist.',
    category: 'Guides',
    publishedAt: '2026-11-28',
    relatedSlugs: [
      'ai-agents-vs-automation-small-business',
      'questions-before-hiring-a-software-developer',
    ],
    body: `
Two government security warnings came out within days of each other in November 2026, and both are aimed at the way ordinary businesses work every day: WhatsApp on the office computer, and paying vendors from a list someone keeps updated.

Neither one is a ban or a new law. Both are practical warnings worth acting on this week.

## Warning 1: logged-in WhatsApp Web sessions can be misused

On 18 November 2026, the National Cybercrime Threat Analytics Unit of the Indian Cyber Crime Coordination Centre (I4C), under the Ministry of Home Affairs, issued an advisory on the safe use of WhatsApp Web.

The risk is simple. If WhatsApp Web stays logged in on a computer that other people can reach, someone else can read your messages, send messages that look like they came from you, and see your contacts and groups. For a business, that means a stranger can message your customers and suppliers as you, ask for payments, or share fake bank details.

The advisory's main points:

- **Do not send confidential, financial or official information** through WhatsApp Web on a computer.
- **Do not leave sessions logged in** when you are not using them, especially on office or shared computers.
- **Log out manually.** Closing the tab or the browser is not the same as logging out.
- **Avoid unknown computers** such as cyber cafés, hotel business centres and borrowed laptops.
- **Take odd activity seriously**: messages you did not send, or contacts replying to things you never said.
- **Keep your system and browser updated**, and avoid cracked software and unknown attachments.

For organisations handling sensitive or official work, the advisory goes further and advises avoiding WhatsApp Web on office systems altogether.

![Four WhatsApp Web habits for shop and office computers](/blog/security/whatsapp-web-rules.webp)

One habit the advisory does not mention, but we recommend: open WhatsApp on your phone, go to **Linked devices**, and log out of any computer you do not recognise. Do it every week, and every time a staff member leaves.

## Warning 2: attackers are changing payment records, not breaking in

On 20 November 2026, CERT-In, India's national cyber security agency, issued a critical advisory on the abuse of business payment workflows and the use of AI-driven attack tools.

What makes it unusual is how the money was taken. According to reporting on the advisory, attackers did not need to break the payment system. They used **valid logins** to change business records and approval arrangements, and then the organisation's own, legitimate payment process sent the money to the wrong place. CERT-In also saw attackers using **AI agents working in parallel** to scan for targets, try stolen passwords and prepare attacks, which makes them faster than a person working alone.

This is no longer only a banking problem. The incidents involved technology service providers and platforms that pay vendors and partners, and the scanning reached businesses, government bodies and colleges. The same month saw reports of an AI-assisted break-in at NBFCs in Delhi-NCR and a cloud server breach at a payments company.

CERT-In's advice for organisations comes down to a few controls:

- **Limit who can change payment records** or approve payments.
- **Independently check every change** to a beneficiary, a bank account or a payment instruction.
- **Reconcile** your records against an independent source, such as your bank statement, instead of trusting one list.
- **Review logins and logs**: who has access, which old accounts still work, and what changed recently.
- **Report quickly.** Applicable incidents go to CERT-In within six hours, and unauthorised transactions to the National Cyber Crime Reporting Portal.

![The bank-detail change rule: call back, second approval, small test payment](/blog/security/payment-change-rule.webp)

## A checklist for a small business

You do not need a security team to act on these warnings. Most of it is habit:

1. Log out of WhatsApp Web on every shop and office computer today, and check **Linked devices** on your phone.
2. Turn on **two-step verification** in WhatsApp, and two-factor login on your bank, email and accounting software.
3. Keep bank details, OTPs and invoices off WhatsApp Web.
4. Write down one rule: **no payment to a changed bank account without a phone call** to a number you already had.
5. Make sure **one person enters a payment and a different person approves it**.
6. When someone leaves, remove their access to every system the same day.
7. Match your payment records with your bank statement every week.
8. If money goes missing, call the cyber fraud helpline **1930** or report at the National Cyber Crime Reporting Portal straight away. The first hours matter.

## Where software helps

Several of these controls are easier when your software enforces them instead of relying on memory. Good business software gives each staff member their own login and only the access their job needs, requires a second person to approve payments, and keeps a log of every change, including who changed a bank account and when. These are standard in the ERP and billing systems we build.

If your payments still run on a shared Excel sheet and one common login, [talk to us](/contact) about moving them to a system with proper roles and approvals.

Sources: [TaxGuru on the MHA I4C advisory](https://taxguru.in/corporate-law/mha-issues-whatsapp-web-safety-advisory-prevent-account-hijacking-cyber-fraud.html), [MediaNama on the CERT-In advisory](https://www.medianama.com/2026/11/223-cert-in-agentic-ai-financial-cyberattacks-bfsi/).
`,
  },
  {
    slug: 'chariot-1-indian-language-ai-models-business',
    title: 'Chariot-1: India’s new Indian-language AI models, and what they mean for businesses',
    description:
      'Chariot-1, an 11-billion-parameter language model and a text-to-speech model for 10 Indian languages, launched under the IndiaAI Mission. What it is and what businesses should do.',
    category: 'AI',
    publishedAt: '2026-11-28',
    relatedSlugs: ['on-device-ai-business-apps', 'prepare-business-data-for-ai'],
    body: `
On 26 November 2026, the Ministry of Electronics and Information Technology launched **Chariot-1** at Bharat Mandapam in New Delhi: a set of AI models built by Chariot Artificial Intelligence, a startup supported under the government's IndiaAI Mission. The models were trained from scratch in India, with a focus on Indian languages and speech.

Here is what was announced, in plain words, and what it means if you run a business or build apps for Indian customers.

## What Chariot-1 is

The suite has two parts.

**A language model (LLM).** It has about 11 billion parameters and uses a **mixture-of-experts** design, where only part of the model, around 4 billion parameters, works on each word. That keeps it faster and cheaper to run than its full size suggests. It comes in three sizes, about 10.7 billion, 1.7 billion and 745 million parameters, so the same family can run on servers, laptops and, at the small end, phones.

![Chariot-1 comes in three sizes, from phones to data centres](/blog/chariot/chariot-model-sizes.webp)

**A text-to-speech (TTS) model** for **10 Indian languages**, including Hindi. Its main idea is reading text the way a person would. Instead of fixed rules, it decides from context how to say numbers, dates, money, units, web addresses and short forms. Chariot reports over 97% accuracy on a pronunciation benchmark, and low character error rates in Hindi and nine other Indian languages.

![Context-aware speech reads ₹1,250 and 12/11 the way a person would](/blog/chariot/tts-numbers.webp)

The company is small: founded this year by Stanford alumni Parth Sarthi and Suvrat Bhooshan, with a core team of about 12, mainly selling to businesses. It is working on a much larger model of around 70 billion parameters next, and on speech recognition, so that one model can both listen and speak.

## The three research ideas behind it

Chariot also described three techniques it says make Indian-language AI cheaper to train and run. These are the company's own figures, not independent tests:

- **IndicShift**, a shared alphabet across 12 Indian scripts. Chariot says Indian text needs up to 2.5 times fewer tokens than with OpenAI's GPT tokeniser. Fewer tokens usually means lower cost and faster replies.
- **Nested Training**, which trains all three sizes in one run instead of three, about 62% faster.
- **Mixture of Vocabularies**, which splits the vocabulary into 11 groups so the model checks far fewer options per word, making training about 38% faster on the same hardware.

## Where it fits among India's AI models

Chariot-1 is not India's only homegrown model. Sarvam AI, also selected under the IndiaAI Mission, launched 30-billion and 105-billion parameter models in February 2026, and the government-backed BharatGen launched Param2, a 17-billion parameter model covering 22 Indian languages. On the same day as Chariot-1, BharatGen also released Patram 1.5, a model for reading documents in sectors like banking, healthcare and government.

So the picture is a growing set of Indian options, each with a different focus. Chariot's focus is speech and efficiency.

## What it means for businesses

**Voice in Hindi and other Indian languages gets better.** Many customers in India would rather speak than type, and many prefer Hindi or their own language. Better Indian-language speech helps payment reminders, bill read-outs, phone support and apps that work by voice. It is the same reason we built voice entry into [Split360](/blog/split360-expense-tracker-bill-splitting-app).

**Indian-language AI may get cheaper.** If the token savings hold up in practice, an app that answers customers in Hindi could cost less to run than one using a model built mainly for English.

**Small models can run on the phone.** The smallest size points towards AI that works on the device itself, without sending data to a server. That helps with privacy, poor networks and running costs. We explain the trade-offs in our guide to [on-device AI in business apps](/blog/on-device-ai-business-apps).

## What to do now

Do not rebuild anything yet. At launch, Chariot did not publish details on how businesses can access the models, what they will cost, or whether they will be open source. Until then:

1. **Note where language is a barrier** for your customers today: calls, bills, reminders or support.
2. **Build so the AI model can be swapped.** Keep the model behind one part of your app, so moving to Chariot, Sarvam or another model later is a small change, not a rewrite.
3. **Test with your own data** when access opens. Benchmarks are a start, but your customers' words, names and products are what matter.
4. **Get your data in order first.** AI works only as well as the information you give it; our checklist on [preparing business data for AI](/blog/prepare-business-data-for-ai) covers this.

If you want an app that speaks your customers' language, [talk to us](/contact). We can design it so you can switch to an Indian model as soon as it is ready.

Sources: [Inc42 on the Chariot-1 launch](https://inc42.com/buzz/indiaai-mission-backed-chariot-ai-unveils-11-bn-parameter-llm-speech-models/), [H2S Media on the MeitY event](https://www.how2shout.com/news/india-chariot-1-ai-foundation-models-indiaai-mission-launch.html).
`,
  },
  {
    slug: 'dairy360-dairy-erp-milk-collection-software',
    title: 'Dairy360: milk collection, payments and accounts for your dairy in one system',
    description:
      'Dairy360 is our dairy ERP for collection centres, societies and plants: FAT and SNF based milk collection, member payments, accounting and a member app for farmers.',
    category: 'ERP',
    publishedAt: '2026-11-23',
    featured: true,
    relatedSlugs: ['milk-collection-software-guide', 'custom-erp-vs-tally-vs-ready-made'],
    body: `
Most dairies in India still run on registers. Every morning and evening, someone writes down each farmer's milk, works out the FAT and SNF, looks up the rate, and adds it all up by hand. At the end of the payment cycle, the same numbers are added again for payouts. One wrong digit means a farmer gets paid the wrong amount, and nobody finds out until there is an argument.

We built **Dairy360** to take that work off paper. It is a dairy ERP for everyone from a small collection centre to a chilling or processing plant: milk collection, payments, accounts and reports, all in one system.

![Dairy360 admin dashboard with today's collection, members and payments](/blog/dairy360/dashboard.webp)

## Milk collection with FAT and SNF built in

Each entry takes a few seconds: the member, the shift, the quantity, and the FAT and SNF readings. Dairy360 calculates the rate from your own rate list and works out the amount on the spot, so nobody has to look up a chart or use a calculator.

You can print a receipt for the farmer on a thermal printer, and every entry is saved with the date and shift. If you already have records in Excel or PDF, they can be imported instead of typed again.

![Milk collection screen with shift, quantity, FAT, SNF and amount for each entry](/blog/dairy360/milk-collection.webp)

## Payments and accounts that match

Because every collection is already recorded, payouts are worked out from the same data. Dairy360 tracks what each member is owed, what has been paid and what is pending, whether you pay in cash, by bank transfer, by cheque or over UPI.

Behind it is proper accounting: ledgers for every member and supplier, bank accounts, and reports you can hand to your accountant. The numbers in the collection register, the payment list and the accounts all come from one place, so they cannot drift apart.

![Payments screen showing amounts paid, pending dues and recent payments](/blog/dairy360/payments.webp)

## Everything else a dairy runs on

- **Milk sales** to buyers, alongside what you collect
- **Members and suppliers**, with their full history
- **Inventory** for feed, products and supplies
- **Routes and vehicles** for collection runs
- **Reports and analytics**: daily and monthly collection, FAT and SNF trends, payouts
- **Staff roles and audit logs**, so each person sees only what they need, and every change is recorded
- **Cloud backup**, so a broken computer does not mean lost records

## A member app for your farmers

Farmers no longer have to wait for a paper slip or call the dairy office to know where they stand. With the **Dairy360 Member** app, each member sees their own milk collections, FAT and SNF, payments, wallet balance and ledger on their phone. They get a notification the moment milk is recorded or a payment is credited, and they can download monthly statements.

![Member app dashboard with wallet balance and this month's milk](/blog/dairy360/member-dashboard.webp)
![Member app milk history with quantity, FAT, SNF and amount](/blog/dairy360/member-milk-history.webp)
![Member app notifications for milk collected and payments](/blog/dairy360/member-notifications.webp)

When farmers can check their own records, there are fewer disputes, and the people who run the dairy spend less time answering the same questions.

## Runs on the devices you already have

The dairy team can use Dairy360 in any web browser, as a desktop application on Windows, or as an Android app at the collection centre. Members use their own Android phones.

## Plans and free trial

Dairy360 has three annual plans, **Silver, Gold and Platinum**, so a small collection centre does not pay for what only a large plant needs. Every plan starts with a **14-day free trial** using your own data, and our team helps you set it up.

## Try Dairy360

See the features and plans at [dairy360.online](https://dairy360.online), or open the app at [app.dairy360.online](https://app.dairy360.online). To start your free trial or see a demo with your own rate list, [talk to the Dairy360 team](https://dairy360.online/book-demo).

Comparing options before you decide? Read our guide on [what a dairy society should check before buying milk collection software](/blog/milk-collection-software-guide), or see Dairy360 on our [product page](/products/dairy360).
`,
  },
  {
    slug: 'how-to-split-trip-expenses-with-friends',
    title: 'How to split trip expenses with friends without the end-of-trip fight',
    description:
      'A simple method for sharing trip costs with friends: collect a pool, record every bill, split it the way it was shared, and settle with the fewest payments. With Split360.',
    category: 'Guides',
    publishedAt: '2026-11-23',
    relatedSlugs: [
      'split360-expense-tracker-bill-splitting-app',
      'split360-kharcha-aur-hisaab-app',
    ],
    body: `
The trip was great. Then someone says “bhai, hisaab kar lete hain” and the group chat goes quiet.

Splitting money with friends goes wrong for three reasons: bills are not written down when they happen, people split things differently in their heads, and at the end there are far too many small payments to make. Here is a simple method that fixes all three. We will use [Split360](https://split360.indiesoft.in), the free app we built for exactly this, but the ideas work on paper too.

## Step 1: Agree on one rule before you leave

Decide in the group chat how you will split. The most common rule is: shared things (stay, fuel, cabs) are split equally, and personal things (your own shopping, your own drinks) are paid by you. Writing this down once prevents most arguments later.

## Step 2: Collect a pool up front

For most Indian trips, the easiest way is a **pool**: everyone gives some money to one person before the trip, and that person pays for the shared costs.

In Split360, create a group for the trip and turn on the pool. Each person's contribution is recorded, so nobody has to remember who gave ₹3,000 and who gave ₹2,500. If the pool runs low during the trip, anyone can add more.

![A trip group with a pool showing money collected, spent and paid extra](/work/split360/02-pool.webp)
![Group expenses and pool contributions with who paid and who lent](/work/split360/05-group-list.webp)

## Step 3: Record every bill when it happens

The single most important habit: **add the bill the moment it is paid**, not at the end of the trip. It takes ten seconds in the app: the amount, what it was for, and who paid. In Split360 you can even say it out loud: “Expense 1,200 for dinner, paid by UPI”.

If someone pays outside the pool, record that too. Split360 keeps track of who paid from the pool and who paid from their own pocket.

## Step 4: Split each bill the way it was actually shared

Not every bill is shared by everyone. Split it the way it really happened:

- **Equally**, for the hotel or fuel
- **By exact amounts**, when you know what each person ordered
- **By shares**, when one person had two drinks and another had none
- **Only between the people who used it**, for the scooty three of you rented

## Step 5: Settle with the fewest payments

At the end, do not settle bill by bill. Split360 adds everything up, subtracts what each person already put in the pool, and works out the **fewest payments** that settle the whole group. Instead of everyone sending money to everyone, a few transfers clear it.

![Balances showing who pays whom, with reminder and record buttons](/work/split360/03-balances.webp)

Each person can pay straight from their own UPI app, or you can record a cash payment. If someone forgets, send a WhatsApp reminder with one tap.

## A quick checklist

1. Agree on the splitting rule before leaving.
2. Collect a pool with one person.
3. Add every bill as soon as it is paid.
4. Split each bill the way it was really shared.
5. Settle once, at the end, with the fewest payments.

## Try it on your next trip

Split360 is free, with no ads and no daily limits. Learn more at [split360.indiesoft.in](https://split360.indiesoft.in), or open the app at [split360app.indiesoft.in](https://split360app.indiesoft.in) and create a group for your next trip. It works just as well for flatmates, office lunches and couples.

New to Split360? Read [what Split360 does](/blog/split360-expense-tracker-bill-splitting-app), or see it on our [product page](/products/split360).
`,
  },
  {
    slug: 'split360-kharcha-aur-hisaab-app',
    lang: 'hi',
    ogTitle: 'Split360: a free app to track spending and split bills, no ads, no daily limit',
    title: 'Split360: रोज़ का खर्चा और दोस्तों का हिसाब, एक ही ऐप में, बिल्कुल फ्री',
    description:
      'ट्रिप, फ्लैट या ऑफिस लंच का हिसाब अब आसान। Split360 में अपना खर्चा लिखें, दोस्तों के साथ बिल बाँटें और UPI से सेटल करें। न कोई ऐड, न कोई डेली लिमिट।',
    category: 'Company',
    publishedAt: '2026-11-23',
    relatedSlugs: ['split360-expense-tracker-bill-splitting-app', 'website-banwane-ka-kharcha'],
    body: `
दोस्तों के साथ हर ट्रिप का अंत एक जैसा होता है। होटल किसी ने दिया, पेट्रोल किसी और ने, डिनर हर रात अलग-अलग लोगों ने। एक हफ्ते बाद किसी को याद नहीं रहता कि किसे कितना देना है। फिर WhatsApp पर लंबी चैट, कैलकुलेटर और "बाद में दे दूँगा"।

इसी झंझट को खत्म करने के लिए हमने **Split360** बनाया है। यह एक फ्री ऐप है जो दो काम करता है: आपका रोज़ का खर्चा लिखता है, और आपके ग्रुप का पूरा हिसाब रखता है।

![Split360 की होम स्क्रीन, जिसमें कुल बैलेंस और इस महीने का खर्च दिखता है](/work/split360/01-home.webp)
![ट्रिप ग्रुप, जिसमें सबका जमा किया हुआ पूल दिखता है](/work/split360/02-pool.webp)

## न कोई ऐड, न कोई लिमिट

हिसाब रखने वाली कई ऐप्स के फ्री प्लान में हर एंट्री से पहले ऐड आता है, इंतज़ार करना पड़ता है, और दिन में कुछ ही खर्चे जोड़ने की लिमिट होती है। ट्रिप पर नाश्ता, पेट्रोल और होटल जोड़ते ही दिन की लिमिट खत्म हो जाती है, और आगे के लिए पैसे माँगे जाते हैं।

Split360 में ऐसा कुछ नहीं है:

- **कोई ऐड नहीं**, न एंट्री से पहले, न बीच में
- **कोई डेली लिमिट नहीं**, दिन में 5 खर्चे जोड़ें या 50
- **कोई "Pro" प्लान नहीं**, सारे फीचर सबके लिए फ्री

## अपना रोज़ का खर्चा लिखें

खर्चा जोड़ने में कुछ सेकंड लगते हैं: रकम, किस चीज़ पर खर्च हुआ, और पेमेंट कैसे किया, UPI, कैश या कार्ड। खाना, ट्रैवल, बिल, शॉपिंग जैसी कैटेगरी पहले से हैं, और आप अपनी कैटेगरी भी बना सकते हैं।

महीने के हिसाब में आपको अपना **असली खर्च** दिखता है: आपके अपने खर्चे और ग्रुप के बिलों में आपका हिस्सा। ₹6,000 का होटल चार लोगों में बँटा, तो आपकी जेब से ₹1,500 गए। यही नंबर Split360 जोड़ता है।

बोलकर भी खर्चा जोड़ सकते हैं। बस बोलिए "Expense 200 for lunch, paid by UPI" और एंट्री हो गई।

## दोस्तों के साथ बिल बाँटें

ट्रिप, फ्लैट, ऑफिस या कपल के लिए ग्रुप बनाइए, या किसी एक दोस्त के साथ सीधा हिसाब रखिए। हर बिल को वैसे ही बाँटिए जैसे असल में बँटा था:

- सबमें **बराबर**
- हर किसी की **तय रकम**
- **प्रतिशत** के हिसाब से
- **शेयर** के हिसाब से, जैसे किसी ने दो प्लेट खाईं और किसी ने एक

एक बिल कई लोगों ने मिलकर भरा हो, तो वो भी लिख सकते हैं। दोस्त के ऐप इंस्टॉल करने से पहले ही उसका नाम जोड़ दीजिए। जब वो इनवाइट लिंक से जुड़ेगा, तो अपना नाम चुनकर पहले से जोड़ा गया सारा हिसाब देख लेगा।

## ट्रिप से पहले पूल में पैसे जमा करें

ज़्यादातर ट्रिप में ऐसा होता है: निकलने से पहले सब एक इंसान को पैसे दे देते हैं, और वही रास्ते में सब खर्च करता है। Split360 में इसके लिए **पूल** है।

हर कोई जितना देता है वो पूल में दर्ज होता है, ट्रिप के बीच में और पैसे भी डाल सकते हैं। ऐप दिखाता है कि कितना जमा हुआ, कितना खर्च हुआ और कितना बचा। आखिर में हर बिल का अलग हिसाब नहीं करना पड़ता, सिर्फ **बचा हुआ फर्क** सेटल होता है।

![ग्रुप बैलेंस, जिसमें दिखता है कि किसे किसको कितना देना है](/work/split360/03-balances.webp)
![कैटेगरी के हिसाब से महीने का खर्च](/work/split360/04-spending.webp)

## कम से कम पेमेंट में हिसाब बराबर

ग्रुप में बिल ज़्यादा हों तो पैसे इधर-उधर भेजना उलझ जाता है। Split360 हिसाब लगाकर बताता है कि **सबसे कम पेमेंट** में पूरा ग्रुप कैसे सेटल होगा।

पेमेंट आप अपनी UPI ऐप से सीधे कर सकते हैं, या कैश में दिया हो तो दर्ज कर सकते हैं। कोई दोस्त भूल रहा हो, तो एक टैप में WhatsApp पर याद दिला दीजिए।

## आपका डेटा, आपका

- आपके पर्सनल खर्चे सिर्फ आपको दिखते हैं, ग्रुप वालों को सिर्फ ग्रुप के बिल दिखते हैं
- Split360 आपके पैसे कभी नहीं रखता, न भेजता है। पेमेंट आपकी अपनी UPI ऐप से, सीधे बैंक से बैंक होता है
- अकाउंट कभी भी Settings से डिलीट कर सकते हैं

## अभी शुरू करें

Split360 के बारे में और जानें [split360.indiesoft.in](https://split360.indiesoft.in) पर, या सीधा ऐप खोलें [split360app.indiesoft.in](https://split360app.indiesoft.in) पर। Google अकाउंट से साइन इन करें, पहला खर्चा जोड़ें या अगली ट्रिप के लिए ग्रुप बनाएँ। ऐप फोन पर इंस्टॉल भी हो जाता है, और Android ऐप जल्द Google Play पर आ रहा है।

अपने बिज़नेस के लिए ऐसा ही ऐप चाहिए, आपके ब्रांड और आपके काम के तरीके के हिसाब से? [हमसे बात करें](/contact)। Split360 को हमारे बाकी काम के साथ [प्रोडक्ट पेज](/products/split360) पर भी देख सकते हैं।
`,
  },
  {
    slug: 'split360-expense-tracker-bill-splitting-app',
    title: 'Introducing Split360: track your spending and split bills with friends',
    description:
      'Split360 is our new free app for India: log daily expenses, split trip and flat bills with friends, pool money up front and settle up over UPI.',
    category: 'Company',
    publishedAt: '2026-11-22',
    relatedSlugs: ['on-device-ai-business-apps', 'website-vs-instagram-for-small-business'],
    body: `
Every trip with friends ends the same way. Someone paid for the hotel, someone else for fuel, three people paid for dinner on different nights, and a week later nobody remembers who owes whom. The hisaab ends up in a WhatsApp chat or a notebook, and settling it takes an evening with a calculator.

We built **Split360** to fix that. It is a free app that does two jobs: it tracks what you spend every day, and it keeps the accounts for your groups.

![Split360 home screen showing total balance and this month’s spending](/work/split360/01-home.webp)
![A trip group with a shared pool](/work/split360/02-pool.webp)

## Track your daily spending

Adding an expense takes a few seconds: the amount, what it was for, and how you paid, whether UPI, cash or card. Split360 picks a category for you, such as food, travel, fuel, bills, groceries or stay.

The monthly view shows your **real spending**: your own expenses plus your share of group bills. That is the number most expense apps miss, because a ₹6,000 hotel split four ways is ₹1,500 of your money, not ₹6,000 and not zero.

You can also add an expense by voice. Say “Expense 200 for lunch, paid by UPI” and it is saved.

## Split bills any way you like

Create a group for a trip, your flat, your office or a couple, or split one-on-one with a friend. Then split each bill the way it was actually shared:

- **Equally** between everyone
- By **exact amounts**
- By **percentage**
- By **shares**, for example when one person had two drinks and another had none

If several people paid for one bill, you can record all of them. You can also add a friend by name before they install the app. When they join through your invite link, they claim their spot and see everything that was already added.

## Collect money up front with a pool

Many Indian trips work like this: before leaving, everyone gives money to one person, who pays for everything on the way. Split360 has a **pool** for exactly this.

Each member adds what they gave, anyone can add more during the trip, and the app shows what was collected, what was spent and what is left. At the end, only the difference is settled, not every single bill.

![Group balances showing who pays whom](/work/split360/03-balances.webp)
![Monthly spending broken down by category](/work/split360/04-spending.webp)

## Settle up with the fewest payments

When a group has many bills, the number of payments can get messy. Split360 works out the **fewest payments** needed to settle everyone. Instead of everyone sending money back and forth, a few transfers clear the whole group.

You can pay through your own UPI app straight from Split360, or record a cash payment. Need to nudge a friend? Send a WhatsApp reminder with one tap.

## Private and free

- No ads and no daily limits
- Your personal expenses are visible only to you; group members see only the group’s shared bills
- Split360 only records who owes whom. It never holds or moves your money; UPI payments happen in your own UPI app
- You can delete your account at any time from Settings

## How we built it

Split360 is a website that installs on your phone like an app (a PWA), with light and dark mode. The Android app is built from the same code using Capacitor, so the website and the app stay in step. Behind it is a Node.js and Express API with PostgreSQL and Redis, push notifications, and a separate admin panel for our team.

## Try it

Learn more at [split360.indiesoft.in](https://split360.indiesoft.in) or open the app at [split360app.indiesoft.in](https://split360app.indiesoft.in). Sign in with your Google account, add your first expense, or create a group for your next trip. The Android app is on its way to Google Play.

Want an app like this for your own business, with your branding and your workflow? [Talk to us](/contact). You can also see Split360 alongside our other work on the [Split360 product page](/products/split360).
`,
  },
  {
    slug: 'gta-6-budget-sales-price-in-india',
    title:
      'GTA 6 by the numbers: what it cost to make, what it earned and what it costs to play in India',
    description:
      'GTA 6 launched on 19 November 2026. Here is what is confirmed and what is only estimated about its budget, its record launch, and the real cost of playing it in India.',
    category: 'Guides',
    publishedAt: '2026-11-22',
    relatedSlugs: ['gta-6-technology-rage-engine-ray-tracing-ai', 'on-device-ai-business-apps'],
    body: `
Grand Theft Auto VI finally launched on Thursday, 19 November 2026, on PlayStation 5 and Xbox Series X|S. It arrived after two public delays: Rockstar first aimed for autumn 2025, then moved to 26 May 2026, and in November 2025 settled on the November date.

The numbers around it are huge, and many of them are guesses. This article separates what Rockstar and Take-Two have confirmed from what analysts have only estimated.

## How much did GTA 6 cost to make?

**Nobody outside Rockstar knows the exact figure.** Neither Rockstar nor its parent company, Take-Two Interactive, has published a budget. Take-Two's CEO has only said that the game was expensive.

What exists are estimates, and they vary a lot:

- Several analysts put development at roughly **$1 billion to $1.5 billion**, which would make it the most expensive game ever made.
- Estimates built from the public accounts of Rockstar's UK studios go further. By adding up staff costs since 2019, some put the total, including marketing, at **$2 billion to $3 billion**.
- Sceptics point out that early years of development were far cheaper than the final ones, so the highest figures may be inflated.

For comparison, the commonly cited estimates for other big games are much smaller: GTA V at around **$265 million** in total production cost, Red Dead Redemption 2 at roughly **$370–540 million**, and Cyberpunk 2077 at around **$436 million**.

Why so expensive? Development began after Red Dead Redemption 2 shipped in 2018, so this is roughly seven years of work by thousands of people across several studios. Rockstar's worlds are also built by hand, street by street, which takes far more people and time than generating content automatically.

## What did it earn at launch?

This part is confirmed. On 20 November, Take-Two said GTA VI generated **$3.79 billion in day-one retail sales**, counting pre-orders, by its own estimate through the end of launch day. Rockstar called it the biggest entertainment launch in history, across games, films and music.

Take-Two also said the game had sold **32.5 million units before release**. Market intelligence firm Sensor Tower separately estimated about $2.36 billion in pre-release revenue.

So even if the highest budget estimates are right, the game earned back more than its reported cost on its first day. GTA V shows how long the money keeps coming: Take-Two said in early 2024 that it had sold more than 195 million copies since 2013, helped by GTA Online.

## What does it cost to play in India?

On the PlayStation Store in India, the game is priced at:

- **Standard Edition: ₹5,999**
- **Ultimate Edition: ₹7,499** (adds a classic car collection, Vice City outfits and personalised weapons)

In the US the same editions cost $79.99 and $99.99, so Indian regional pricing is noticeably lower. It is still a lot more than GTA V's ₹2,499 PC launch price in 2015.

For many Indian players the console is the real cost. There is **no PC version at launch**, and no PS4 or Xbox One version. In late October, Amazon India listed the PS5 Slim Digital Edition at ₹64,990, so a new player buying the digital console and the Standard Edition spends roughly **₹71,000** before buying a controller or a subscription.

Plan your storage and data too. Launch reports put the download above **200 GB**, which is a big share of a PS5's built-in storage and of a monthly broadband limit.

## What the numbers mean

GTA 6 is an extreme example of a simple idea: spend years getting the product right, and the launch can pay for all of it. Most businesses cannot spend seven years on one release, but the principle scales down. Know what your customers actually want, build it properly, and tell them clearly what it costs.

That last part is where many businesses fall short. If your pricing or availability is hard to find online, customers will assume the worst. A clear website with real prices, like a clear game launch page, saves everyone a lot of questions. If you want one built, [talk to us](/contact).

Sources: [CNN on the launch figures](https://www.cnn.com/2026/11/20/media/gta-vi-launch-sales-numbers), [Tom's Hardware on the November delay](https://www.tomshardware.com/video-games/gta-6-delayed-again-this-time-to-november-2026-rockstar-says-extra-time-needed-to-deliver-quality-that-players-have-come-to-expect-and-deserve), and [YourStory's guide for Indian players](https://yourstory.com/2026/11/gta-6-is-here-everything-indian-players-need-to-know).
`,
  },
  {
    slug: 'gta-6-technology-rage-engine-ray-tracing-ai',
    title: 'The technology behind GTA 6: RAGE engine, ray tracing, console GPUs and AI',
    description:
      'What actually runs GTA 6: Rockstar’s RAGE engine, ray-traced lighting, why it targets 30 fps, what the PS5 Pro adds, when PC might arrive, and where AI does and does not fit.',
    category: 'Engineering',
    publishedAt: '2026-11-22',
    relatedSlugs: ['gta-6-budget-sales-price-in-india', 'on-device-ai-business-apps'],
    body: `
GTA 6 is the first Grand Theft Auto built only for the current console generation. Here is what is known about the technology behind it, explained without the hype.

## The engine: RAGE

Rockstar does not use Unreal or Unity. Its games run on its own in-house engine, the **Rockstar Advanced Game Engine (RAGE)**, which has powered its open worlds since the late 2000s, including GTA IV, GTA V and Red Dead Redemption 2.

GTA 6 runs on the newest version of RAGE. You will often see it called “RAGE 9” online, but Rockstar has not used that name, so treat it as a fan label.

Owning the engine is a big advantage for a studio this size. Rockstar can build exactly the systems its game needs, such as crowds, traffic, weather and water, without waiting for a third-party engine to support them.

## The lighting: ray tracing

The biggest visual change is lighting. Analysis of Rockstar's footage, including Digital Foundry's, shows heavy use of **ray-traced global illumination (RTGI)**. Instead of faking how light bounces, the engine traces rays of light to calculate how the sun, neon signs and headlights light up the world, and how one surface colours another.

This is not an optional extra. Digital Foundry argued that RTGI is built into how the game looks, so it cannot simply be switched off. Rockstar's footage also shows ray-traced reflections on glass, water and wet roads.

## The hardware: what the consoles bring

GTA 6 launched on three consoles, all using AMD hardware:

- **PS5**: an AMD RDNA 2 GPU rated at about 10.3 teraflops, with an 8-core Zen 2 CPU
- **Xbox Series X**: an RDNA 2 GPU at about 12 teraflops, with a similar 8-core CPU
- **Xbox Series S**: a smaller GPU at about 4 teraflops, aimed at lower resolutions

Rockstar says the game targets **30 frames per second** on all of them. Many players hoped for 60 fps. The reason it does not get there is mostly the **CPU, not the graphics card**.

A city full of people, cars, police and animals that all react to you is a simulation problem. Every pedestrian needs decisions, animation and physics on every frame. That work runs on the processor, and the console CPUs are not fast enough to double the frame rate for a world this dense.

## What the PS5 Pro adds

The PS5 Pro has a much stronger GPU but a CPU only about **7% faster** than the base PS5. So Rockstar spent the extra power on image quality, not frame rate.

On PS5 Pro, GTA 6 adds:

- **PSSR (PlayStation Spectral Super Resolution)**, Sony's machine-learning upscaler, which renders a lower-resolution image and uses AI to reconstruct a sharper one
- **Ray-traced shadows**, which Rockstar has not confirmed for the other consoles

The frame-rate target stays at 30 fps.

## What about PC and graphics cards?

There is **no PC version at launch**, and Rockstar has not announced a date. That follows its pattern. GTA V reached PC about a year and a half after console, and Red Dead Redemption 2 about a year after.

GamesBeat has reported, citing unnamed industry sources, that Rockstar is targeting the first quarter of 2027 for PC. That is not confirmed.

Rockstar has not published PC system requirements either, so any list of “recommended graphics cards” you see online is a guess. A reasonable expectation is that you will need a modern GPU with hardware ray tracing and an upscaler such as DLSS or FSR, plus a strong CPU, for the same reason the consoles stop at 30 fps.

## Where does AI fit in?

This is one of the most asked questions, and the answer is clear. Take-Two's CEO Strauss Zelnick has said that “generative AI has zero part” in what Rockstar is building for GTA 6. He described Rockstar's worlds as handcrafted, building by building, and said they are not procedurally generated.

That does not mean no AI at all:

- **Game AI**, meaning the rules that drive pedestrians, drivers and police, is classic hand-written behaviour, not a chatbot.
- **Machine learning in hardware**: the PS5 Pro's PSSR upscaler is an AI model, running on the console to sharpen the image.
- **AI in the company**: Take-Two says it is running many AI pilots for testing and productivity, but not for creative work on GTA 6.

## The lesson for software teams

GTA 6's technology choices are a good reminder that the fastest option is not always the right one. Rockstar picked a stable 30 fps and a dense, believable world over a higher frame rate, because the world is the product.

Business software works the same way. Decide what actually matters to your users, put your budget there, and be honest about the trade-offs. If you are planning an app and want help making those calls, [talk to us](/contact).

Sources: [TweakTown on the 30 fps target and PS5 Pro features](https://www.tweaktown.com/news/114598/rockstar-confirms-gta-6-targets-30-fps-on-ps5-pro-with-pssr-and-ray-traced-shadows/index.html), [Digital Trends on the reported PC window](https://digitaltrends.com/gaming/gta-6-could-be-coming-to-pc-in-early-2027/), and [GamesRadar on Take-Two and generative AI](https://www.gamesradar.com/games/grand-theft-auto/their-worlds-are-handcrafted-gta-6-owner-says-generative-ai-has-zero-part-in-what-rockstar-games-is-building-despite-take-two-boss-being-enthusiastic-about-ai-in-game-development).
`,
  },
  {
    slug: 'ai-agents-vs-automation-small-business',
    title: 'AI agents vs automation: what should a small business use first?',
    description:
      'AI agents are everywhere in 2026. Here is the practical difference between an agent and automation, and where a small business should begin.',
    category: 'AI',
    publishedAt: '2026-11-20',
    featured: true,
    relatedSlugs: [
      'custom-erp-vs-tally-vs-ready-made',
      'questions-before-hiring-a-software-developer',
    ],
    body: `
AI agents are one of the biggest technology conversations of 2026. But for a business owner, the useful question is not “Should we get an AI agent?” It is: “Which repetitive job should stop depending on someone remembering it?”

The answer is often simpler than the marketing makes it sound.

## Automation follows rules. An agent handles variation.

An **automation** follows a known path. When a website enquiry arrives, it can add the lead to a spreadsheet, send a confirmation and notify the sales person. It does the same steps every time, quickly and reliably.

An **AI agent** is useful when the work needs judgement across messy information. It can read an enquiry, identify whether the person needs a website, billing software or support, draft a useful reply, and flag the conversation for a person when it is unsure.

Neither is automatically better. A clean, repeatable process usually needs automation first. An agent becomes useful when your team is spending time reading, sorting, summarising or drafting.

## Start with a process that already happens every week

Good first projects are small enough to check and useful enough to notice:

- Turn website and WhatsApp enquiries into a single lead list
- Summarise daily sales or collection data into a report for the owner
- Sort support requests by urgency and route them to the right person
- Prepare a first draft of product descriptions, quotations or follow-up messages
- Search approved company documents for an answer, then send it to a staff member for review

Do not begin by giving an agent access to every business system. Begin with one workflow, decide what a good result looks like, and keep a person responsible for the final decision.

## The three checks before you build one

### 1. Is the source data usable?

An agent cannot fix a process that has no consistent records. If customer details are split between registers, WhatsApp and three Excel files, first decide where the current record lives. That is often an ERP or a simple central dashboard, not an AI project.

### 2. What is it allowed to do?

Reading a support request and suggesting a reply is low risk. Changing a price, issuing a refund or sending a message without approval is not. Define the actions it may take, the actions requiring approval, and the point where it must hand off to a person.

### 3. How will you catch mistakes?

Test with real examples before using it with customers. Keep a simple review log: what the agent suggested, what the person changed, and why. This turns a demo into a business tool that can improve safely.

## A sensible rollout

1. Map the current process in plain language.
2. Automate the predictable steps.
3. Add AI only where understanding language or making a classification genuinely saves time.
4. Start with a review queue, not autonomous customer actions.
5. Measure time saved, errors avoided and follow-up speed after a month.

The current direction of business AI is toward agents that work with approved tools, permissions and human oversight, rather than a chatbot that is allowed to do everything. [OpenAI’s guide to working with agents](https://cdn.openai.com/business-guides-and-resources/a-business-leaders-guide-to-working-with-agents.pdf) makes the same distinction between predictable automation and work that benefits from agent judgement.

## The practical decision

If the task has clear rules, use automation. If it needs someone to read, compare, summarise or draft, consider an AI-assisted workflow with review. If the process itself is still manual and scattered, fix that foundation first.

We build the websites, dashboards and business software that make those foundations usable. If you have one workflow in mind, [book a free call](/contact) and we can help you decide whether it needs automation, AI, custom software, or none of the above.
`,
  },
  {
    slug: 'prepare-business-data-for-ai',
    title: 'Before you add AI to your business: get these five things in order',
    description:
      'The useful AI projects start with reliable data, clear permissions and a process people can actually follow. A practical readiness checklist for small businesses.',
    category: 'AI',
    publishedAt: '2026-11-20',
    relatedSlugs: ['ai-agents-vs-automation-small-business', 'custom-erp-vs-tally-vs-ready-made'],
    body: `
AI can turn a daily sales sheet into a summary, draft a reply to an enquiry, or help staff find the right policy in seconds. But AI is not a replacement for organised business information. If the inputs are unclear, the output will be unclear too.

Before you pay for an AI tool or ask a developer to add AI to an app, work through this checklist.

## 1. Give each important fact one home

Where is the current price list? Where do you find a customer’s payment status? Which file has the latest stock number?

If the answer is “ask someone” or “check a few WhatsApp chats,” AI will repeat that confusion. Pick one source for each important business fact. It can be a spreadsheet at first, but everyone should know which one is current.

For businesses with frequent transactions, a shared system is safer than a master Excel file passed around on phones. This is the point where an ERP, billing app or simple portal starts paying for itself.

## 2. Clean the information you want to use

You do not need perfect data to start. You do need data that means the same thing every time.

- Use one customer name and phone-number format
- Remove duplicate records
- Mark old prices and policies clearly
- Keep dates in a consistent format
- Separate confirmed facts from notes or guesses

This work sounds unexciting, but it determines whether a summary is useful or misleading.

## 3. Decide who can see what

Not every staff member needs access to every document. Salary information, payment records, customer contact details and supplier prices should have clear access rules before they are connected to an AI tool.

Write down three levels: information anyone on the team can use, information limited to specific roles, and information that should not be added to an AI workflow at all. Use a tool only if it supports those boundaries.

## 4. Keep a person accountable for customer-facing work

AI can create a good first draft, but the business still owns the answer. For quotations, policy replies, payment messages and customer complaints, decide who reviews the output and when it can be sent without a second check.

This is especially important when a response could promise a price, a delivery date or a refund. Start with assistance and approval; expand only after you have seen enough correct results.

## 5. Choose one measurable first use case

“Use AI in the business” is too broad to evaluate. Instead, choose a job such as:

- Turn five daily reports into a one-page owner summary
- Draft first replies to website enquiries
- Categorise incoming support messages
- Search a staff knowledge base for the right procedure

Set a simple measure before you begin: time saved, faster response time, or fewer missed enquiries. If it does not improve one of these, change or stop the experiment.

## AI works best with connected business tools

The latest small-business AI products are increasingly designed to work with the tools owners already use, such as business profiles, ads, office suites, ecommerce and accounting tools. [Google’s October 2026 update for small businesses](https://blog.google/intl/en-in/products/new-gemini-tools-for-small-business-owners/) is a useful example of this shift. The opportunity is not just a clever chatbot; it is reducing the gap between your business data and the decisions you make every day.

## What to do next

Pick one workflow, list the information it needs, and identify the person who will check the output. If the process currently lives in registers, Excel and WhatsApp, begin by bringing it into one reliable system. [Talk to IndieSoft](/contact) if you want to map that first step into software your staff will actually use.
`,
  },
  {
    slug: 'how-to-make-your-business-easy-to-find-in-ai-search',
    title: 'How to make your business easy to find in AI search',
    description:
      'Customers are starting to ask AI tools for recommendations. The same fundamentals that help Google understand your business now matter in AI-driven discovery too.',
    category: 'Guides',
    publishedAt: '2026-11-20',
    relatedSlugs: ['website-vs-instagram-for-small-business', 'website-cost-in-india'],
    body: `
People have always asked friends, Google and WhatsApp for recommendations. Now they also ask AI tools questions such as “Who can build dairy software near me?” or “What should a small shop use for billing?”

There is no secret switch that puts a business at the top of an AI answer. The practical work is the same work that makes a business clear and trustworthy everywhere else on the web.

## Make the basics consistent

Your business name, phone number, email, address and website should agree everywhere they appear. Check your website, Google Business Profile, social profiles and directories. A different phone number or old address creates doubt for customers and for search systems.

On your own website, make it easy to find:

- What you do
- Who you serve
- Where you work
- How a customer can contact you
- Evidence that you have done this work before

Do not hide the useful details inside images or only on social media. Put them in clear page text that a visitor can read and a search engine can understand.

## Write pages for real customer questions

The best content is not a page that repeats “best software company” twenty times. It is a page that genuinely answers a specific question.

For example, a dairy software page can explain milk collection, FAT/SNF rates, payments, offline use and the questions a society should ask. A billing-software page can explain Bluetooth printing, stock and how the app works without internet. These details help a buyer decide whether you understand their work.

This is why we maintain dedicated pages for [dairy software](/industries/dairy-software), [billing software for print shops](/industries/print-shop-billing-software) and [school ERP](/industries/school-erp-software), rather than one generic services page.

## Show proof that can be checked

AI-generated answers, Google results and human customers all respond better to evidence than claims. Include:

- Real projects, with a clear description of what was built
- Live links where they can be shared
- Screenshots that show the product in use
- Named testimonials only when the client has given permission
- A transparent process, contact details and legal pages

Avoid invented ratings, copied testimonials or exaggerated claims. They may look useful for a day, but they damage trust when a buyer asks a follow-up question.

## Keep your technical SEO healthy

Technical SEO is still the foundation: one clear page title, a useful meta description, one main heading, a canonical URL, fast mobile pages and a sitemap that includes your important pages. Structured data can also help machines understand the business, but it must describe facts that are actually visible on the site.

IndieSoft already uses this approach: its business, service and article information is published as structured data from the same content that visitors see. That avoids a common mistake: adding attractive but untrue schema just to chase a rich result.

## Keep information current

AI discovery is moving quickly. OpenAI recently introduced a beta that lets eligible businesses manage how their business information appears in ChatGPT; the feature begins with selected US businesses, but it is a useful signal of where discovery is heading. [Read OpenAI’s announcement](https://openai.com/index/introducing-businesses-chatgpt/). Whether or not a new platform is available in your market yet, current contact details, helpful service pages and credible proof remain the work worth doing.

## A simple monthly check

Once a month, check your contact information, add one useful project or FAQ, and remove anything outdated. A small, accurate website beats a large site that has not been touched for two years.

If you need a website that explains your business clearly, ranks for the work you actually want, and turns visitors into enquiries, [book a free call](/contact).
`,
  },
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
  {
    slug: 'on-device-ai-business-apps',
    title: 'On-device AI in business apps: when should a company use it?',
    description:
      'On-device AI can make selected app features work faster and with less network dependence. Learn where it fits, its limits, and what to ask before building.',
    category: 'AI',
    publishedAt: '2026-11-20',
    relatedSlugs: [
      'ai-agents-vs-automation-small-business',
      'prepare-business-data-for-ai',
      'questions-before-hiring-a-software-developer',
    ],
    body: `
AI in a business app does not always have to send every request to a cloud service. A newer option is **on-device AI**: the phone runs a supported AI model locally for a specific task.

That can be useful for field staff, delivery teams, shop counters and other work that happens on the move. But local AI is not automatically the right choice. The task, phone and data all matter.

## What on-device AI can help with

When the phone and model support it, local AI can assist with short, bounded tasks such as:

- Turning a voice note into a structured draft
- Summarising a short note for a staff handover
- Classifying a photo or a simple text request
- Helping a user find a feature or fill a form

Because the request is processed on the phone, some features can respond without a network round trip. That can reduce waiting and may keep the prompt on the device. The exact privacy guarantees depend on the platform and implementation, so check the documentation for the model and APIs you choose. [Android’s Gemini Nano documentation](https://developer.android.com/ai/gemini-nano/) describes supported on-device use cases and the role of AICore.

## Where it is a poor fit

A small phone model is not a replacement for a full business system or a powerful cloud model. It may have limited context, capability and speed, and availability can differ across devices. It should not be trusted to calculate a final invoice, approve a refund or update a customer’s account without ordinary application rules and verification.

On-device AI also does not mean an app works completely offline. The AI feature may run locally while login, syncing, payments, maps or shared records still need internet access. Design and explain each offline behaviour separately.

## A practical split: device, cloud and business rules

Use normal code for predictable calculations and permissions. Consider on-device AI for small tasks where low latency, intermittent connectivity or data minimisation matter. Use a cloud model when a task needs a larger context or more capable reasoning, and only send the information required for that task.

For example, a field app could let a worker dictate a visit note offline, create a draft locally, and sync it when the connection returns. A manager could then review it before it becomes part of the official customer record. The AI helps enter information; the system remains responsible for access, validation and saving.

## Questions to ask before adding it

1. What exact step will become easier for the person using the app?
2. Which phone models and operating-system versions must support it?
3. What happens when the model is unavailable or returns a poor answer?
4. Does the feature send any data to a server, and what is retained?
5. Can the user review and correct the result before it changes a business record?
6. How will you measure usefulness: fewer repeated entries, faster completion or fewer support calls?

Prototype on the actual range of phones your team uses. Keep a non-AI path for unsupported devices, and test with messy real-world inputs before rollout.

## Start with one useful task

On-device AI makes sense when a small, well-defined task benefits from quick local processing and the limitations are acceptable. If the task needs current shared records, complex reasoning or guaranteed calculations, use a different approach or a carefully designed hybrid.

If you are planning an [Android or iOS business app](/services/mobile-app-development), begin by mapping the workflow and devices first. Add AI only where it solves a specific user problem.
`,
  },
  {
    slug: 'chhote-business-ke-liye-ai-chatbot',
    lang: 'hi',
    ogTitle: 'How small businesses can choose an AI chatbot',
    title: 'छोटे कारोबार के लिए AI चैटबॉट: चुनने से पहले ये बातें देखें',
    description:
      'AI chatbot ग्राहक सवालों के जवाब और enquiry संभाल सकता है, लेकिन हर काम के लिए सही नहीं। भाषा, जानकारी, इंसानी मदद और खर्च जाँचने की आसान गाइड।',
    category: 'AI',
    publishedAt: '2026-11-20',
    relatedSlugs: [
      'ai-agents-vs-automation-small-business',
      'prepare-business-data-for-ai',
      'website-vs-instagram-for-small-business',
    ],
    body: `
AI chatbot अब सिर्फ बड़ी कंपनियों के लिए नहीं हैं। छोटी दुकान, क्लिनिक, कोचिंग सेंटर या सर्विस बिज़नेस भी इनका इस्तेमाल आम सवालों के जवाब देने और enquiry दर्ज करने के लिए कर सकते हैं। पर chatbot लगाने से पहले यह तय करें कि वह कौन-सा काम करेगा और गलती होने पर क्या होगा।

## पहले सवालों की सूची बनाइए

पिछले कुछ हफ्तों के WhatsApp और फोन पर आए सवाल देखें। जैसे:

- दुकान का समय और पता क्या है?
- कौन-सी सेवाएँ या प्रोडक्ट उपलब्ध हैं?
- बुकिंग या enquiry कैसे करें?
- ऑर्डर या सेवा की स्थिति कहाँ देखें?

अगर सवाल बार-बार आते हैं और जवाब आपकी वेबसाइट, प्राइस-लिस्ट या नीति में साफ़ मौजूद हैं, तो chatbot उपयोगी हो सकता है। अगर हर ग्राहक की स्थिति अलग है, तो chatbot को जानकारी इकट्ठा करके इंसान तक पहुँचाना चाहिए।

## हिंदी और स्थानीय भाषा में खुद जाँचें

डेमो में सिर्फ अंग्रेज़ी के साफ़ सवाल न पूछें। हिंदी, Hinglish, टाइपिंग की गलतियाँ, आवाज़ से लिखे संदेश और छोटे अस्पष्ट सवाल आज़माएँ। देखें कि जवाब सही है या chatbot आत्मविश्वास से गलत बात कह रहा है।

अपने काम के कम-से-कम 20 असली सवालों की सूची बनाकर हर विकल्प को उसी से जाँचें। पूछें कि जवाब किस जानकारी पर आधारित है और जानकारी बदलने पर उसे कौन अपडेट करेगा।

## chatbot को सीमित जानकारी दें

शुरुआत में उसे केवल स्वीकृत और सार्वजनिक जानकारी दें: काम के घंटे, पता, सेवाएँ और सामान्य प्रक्रिया। ग्राहक की निजी जानकारी, भुगतान रिकॉर्ड या कर्मचारी विवरण जोड़ने से पहले पहुँच और डेटा-सुरक्षा की शर्तें पढ़ें। Google की [छोटे व्यवसायों में AI के उपयोग की गाइड](https://cloud.google.com/blog/topics/startups/how-to-grow-your-small-business-using-google-gemini) भी AI को रोज़मर्रा के काम में सोच-समझकर जोड़ने के व्यावहारिक उदाहरण देती है।

## इंसान तक पहुँचने का रास्ता ज़रूर रखें

हर जवाब के बाद ग्राहक को विकल्प मिलना चाहिए: फोन करें, WhatsApp पर टीम से बात करें, या callback माँगें। शिकायत, refund, कीमत में बदलाव और किसी खास ग्राहक के ऑर्डर जैसे मामलों में chatbot को निर्णय लेने के बजाय कर्मचारी तक बात पहुँचानी चाहिए।

यह भी तय करें कि कोई संदेश कब कर्मचारी को दिखेगा, कितनी देर में जवाब दिया जाएगा, और chatbot किन बातों पर साफ़ कहेगा कि उसे जानकारी नहीं है।

## खर्च को पूरे साल के हिसाब से देखें

केवल शुरुआती सेटअप की कीमत न पूछें। संदेशों या बातचीत की सीमा, हर महीने का शुल्क, अतिरिक्त उपयोग का खर्च, भाषा-सहायता, वेबसाइट या WhatsApp से जोड़ने का खर्च और जानकारी अपडेट करने का काम भी जोड़ें। ग्राहक को गलत जवाब मिलने से होने वाली परेशानी भी निर्णय में शामिल करें।

पहले एक छोटा परीक्षण चलाएँ। उदाहरण के लिए, दो हफ्ते तक केवल समय, पता और बुकिंग से जुड़े सवाल chatbot से संभालें। देखें कि कितने सवाल सही हल हुए, कितने कर्मचारी तक पहुँचे और कहाँ गलतफहमी हुई।

## सही शुरुआत क्या है?

अगर आपके पास बार-बार पूछे जाने वाले सवालों के सही जवाब लिखे हुए हैं, तो सीमित chatbot का परीक्षण करें। अगर जानकारी अलग-अलग WhatsApp संदेशों और पुरानी फाइलों में बिखरी है, तो पहले उसे व्यवस्थित करें। AI की गुणवत्ता उतनी ही अच्छी होगी जितनी साफ़ जानकारी और प्रक्रिया उसे मिलेगी।

अपने बिज़नेस के लिए chatbot या पूरा ग्राहक-पोर्टल चाहिए, तो पहले प्रक्रिया तय करें और फिर [सॉफ्टवेयर समाधान पर बात करें](/contact)।
`,
  },
];

export const posts: readonly BlogPost[] = drafts.map((draft) => ({
  ...draft,
  author: abhishek,
  featured: draft.featured ?? false,
  readingMinutes: minutes(draft.body),
}));
