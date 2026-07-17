import type { CERTIFICATE_STATUSES } from '@/constants/certificate';

/**
 * Widened from the spec's single-member `'Verified'` by owner ruling (2026-07-17).
 * The reasoning is on `CERTIFICATE_STATUSES` and it is the load-bearing decision in
 * this file: a portal that cannot express 'Revoked' cannot verify anything.
 */
export type CertificateStatus = (typeof CERTIFICATE_STATUSES)[number];

/**
 * THE EIGHT CREDENTIAL KINDS IndieSoft issues. Closed.
 *
 * ═══ THIS IS THE SOURCE, AND `CERTIFICATE_PREFIX` IS DERIVED FROM IT ══════════
 *
 * The direction matters. This union is hand-written here; `constants/certificate.ts`
 * maps each member to a prefix under `satisfies Record<CertificateType, string>`. So
 * adding a member here and stopping FAILS THE BUILD until the prefix exists — the
 * compiler, not a reviewer, is what makes the map exhaustive.
 *
 * The inverse arrangement (union derived from the map's keys) would have been
 * circular: `constants` already imports this type. The one-way dependency is
 * types -> constants, and it is what lets `utils/certificate-number.ts` stay pure.
 *
 * ═══ RETIRING A TYPE IS NOT DELETING IT ══════════════════════════════════════
 *
 * A member here is permanent once a certificate has been issued against its prefix.
 * Deleting `Participation` would not tidy the union — it would make every
 * `IS-PAR-*` ever printed fail validation, and the holder would be told their real
 * certificate is not one of ours. To retire a programme, stop issuing it. The type
 * stays.
 */
export type CertificateType =
  | 'Training'
  | 'Internship'
  | 'Industrial Training'
  | 'Project Completion'
  | 'Letter of Recommendation'
  | 'Appreciation'
  | 'Achievement'
  | 'Participation';

/**
 * How a Training programme was delivered.
 *
 * ═══ DELIVERY MODE IS NOT IN THE CERTIFICATE NUMBER, BY DESIGN ════════════════
 *
 * The brief is explicit, and the reasoning is worth keeping: a certificate number is
 * an IDENTITY, not a description. Encoding delivery mode into it (`IS-TRN-V-2026-…`)
 * would mean a number that could become wrong — a programme reclassified from Virtual
 * to Hybrid would need a new number for a certificate already in someone's hands, and
 * the number is the one thing that can never change. Mode is a FACT ABOUT the
 * certificate; it lives in the record, where facts can be corrected.
 *
 * It also keeps the grammar from multiplying: eight types × four modes is
 * thirty-two prefixes to maintain and validate, for a distinction nobody searches by.
 */
export type TrainingMode = 'Virtual' | 'Offline' | 'Hybrid' | 'Self-Paced';

/**
 * ONE ISSUED CREDENTIAL. Hand-authored into `src/data/certificates.ts`, one object
 * per certificate the owner has actually issued.
 *
 * **THE ARRAY IS EMPTY AND THAT IS THE SHIPPED STATE.** Owner ruling 2026-07-17:
 * *"Do not fabricate students, certificate numbers, colleges, universities, projects,
 * or verification records."* An empty registry is valid and every route, helper and
 * statistic below is written to be correct at zero — the `openRoles` / `posts`
 * precedent, and `content/careers.ts` already states the rule: *"a fabricated job
 * posting is both an honesty violation and, as structured data, a search-engine
 * one."* A fabricated CERTIFICATE is strictly worse: a job posting invents an
 * opportunity, a certificate invents a person's credential and signs the company's
 * name to it.
 *
 * ═══ FIVE SPEC FIELDS ARE ABSENT. EACH IS DELIBERATE. ══════════════════════════
 *
 * They are ABSENT, not optional — the `Career.hiringProcess` rule: *"An optional
 * field would invite a future author to fill it from imagination; no field at all
 * makes them add the slot deliberately, with this comment in front of them."* Every
 * one of these also makes hand-authoring a record shorter and harder to get wrong,
 * which is the owner's stated workflow.
 *
 * 1. **`verificationUrl` — DERIVED, and storing it is a LINT ERROR.** F8 bans
 *    `Literal[/^https?:\/\//]` across all of `src/**`, and `src/data/` is not exempt
 *    (only `site.ts` is). Beyond lint: the origin is resolved from the environment at
 *    build (`SITE.url`), so a URL baked into data freezes it — wrong on every preview
 *    deploy, and PART6 is explicit that canonicals come from `SITE.url` only. It is
 *    `absoluteUrl(certificateVerifyPath(n))` at the point of use. Two sources of
 *    truth for one fact is the `SITEMAP_PRIORITY` regression, and the stored copy is
 *    always the one nobody looks at.
 *
 * 2. **`qrCode` — nothing renders one.** The QR is printed ON the certificate and it
 *    encodes the verification URL. By the time a human is reading this page they have
 *    ALREADY scanned it — the page is the QR's destination. Rendering a QR here is a
 *    link to the page you are on. The spec's own "Verification Information" section
 *    asks only that the page EXPLAIN the QR exists, which is prose. A QR dependency
 *    would also face the gate that rejected framer-motion.
 *
 * 3. **`duration` — DERIVED from `startDate`/`endDate`.** It is still displayed; it
 *    is simply not authored twice. A stored "6 months" beside dates two months apart
 *    is a discrepancy a recruiter reads as forgery, on the one page that cannot
 *    afford to look sloppy. Derived cannot disagree with its own inputs.
 *
 * 4/5. **`signature` / `seal` — not per-certificate facts.** They are identical on
 *    every certificate the company issues, so a per-record path is a company constant
 *    smeared across N records, waiting to drift. They are also already visible IN
 *    `certificateImage`, printed on the artwork — rendering them again beside it is
 *    the same mark twice. If the "Issued By" card ever needs them standalone they are
 *    brand assets and belong with `BRAND` in `constants/brand.ts`.
 */
interface CertificateBase {
  /**
   * The internal key. NOT the URL and NOT the printed identifier —
   * `certificateNumber` is both of those.
   *
   * It exists as a separate field on purpose: when the API lands, its primary key
   * (a UUID, a row id) will not be the human-readable number, and a record needs
   * somewhere to put it that is not the public identifier. Today the mock may set it
   * to anything stable; it is a React key and nothing more.
   */
  readonly id: string;

  /**
   * The printed, public identifier — `IS-INT-2026-0001`. Matches
   * `CERTIFICATE_NUMBER_PATTERN`.
   *
   * THIS IS THE URL AND THE QR PAYLOAD. `/certificates/verify/{certificateNumber}`
   * is printed on physical certificates, so this value is immutable once a
   * certificate is handed to someone: changing it invalidates paper.
   */
  readonly certificateNumber: string;

  /**
   * The recipient's full name, as printed.
   *
   * PII, and the reason `searchCertificates` is a server-side lookup rather than a
   * client-side index: shipping the registry to the browser to power autocomplete
   * would publish every recipient's name and college to anyone who opens the page.
   * See `lib/certificate.ts`.
   */
  readonly studentName: string;

  /** The programme as printed, e.g. the track or curriculum name. */
  readonly program: string;
  /** The primary technology/domain, as printed. */
  readonly technology: string;

  /** ISO 8601 (`YYYY-MM-DD`). `duration` is computed from this and `endDate`. */
  readonly startDate: string;
  /** ISO 8601 (`YYYY-MM-DD`). Must not precede `startDate`. */
  readonly endDate: string;
  /** ISO 8601 (`YYYY-MM-DD`) — the date the credential was issued. */
  readonly issueDate: string;

  /**
   * ═══ FIVE FIELDS BECAME OPTIONAL WHEN THE FIRST REAL CERTIFICATE ARRIVED ═════
   *
   * `mentor`, `projectTitle`, `description`, `college` and `university` were all
   * REQUIRED. They were required because the original brief listed them — and the
   * brief was describing a certificate that does not exist.
   *
   * The first production record (IS-INT-2026-6516, 2026-08-01) proved it. **The
   * official artwork carries none of them.** It prints the recipient, the programme,
   * the technology, the dates, the certificate ID and a fixed sentence of prose —
   * that is the whole document. There is no mentor line, no project line, no college
   * and no university anywhere on it.
   *
   * So the model demanded five facts the certificate does not record, and the owner
   * supplied none of them. The only ways to satisfy a required field with no data are
   * to invent it or to leave it blank, and both are the failure this codebase exists
   * to prevent: *"a fabricated job posting is both an honesty violation and, as
   * structured data, a search-engine one."* A fabricated mentor's NAME is worse — it
   * attributes a real person's supervision to someone who may not have given it.
   *
   * Optional here is therefore NOT the `Career.hiringProcess` anti-pattern ("an
   * optional field invites a future author to fill it from imagination"). That rule
   * governs facts the document HAS and we lack. These are facts the document does not
   * have at all — the honest model of a field that is genuinely absent is a field that
   * can be absent. `certificate-info.tsx` omits the row entirely rather than rendering
   * an empty one.
   *
   * If a future certificate design prints a mentor, fill it in; the row appears. Do
   * not fill any of these from memory, a spreadsheet, or an assumption about which
   * college someone attended.
   */
  readonly mentor?: string;
  readonly projectTitle?: string;
  /**
   * Authored prose about the work, if the record has any. NOT the artwork's fixed
   * sentence ("During this period, the intern demonstrated dedication…") — that is
   * printed on every certificate and says nothing about this one, so copying it into
   * the data would add a field that only repeats the image below it.
   */
  readonly description?: string;
  readonly college?: string;
  readonly university?: string;

  /**
   * `'Verified'` for a live credential. See `CERTIFICATE_STATUSES`.
   *
   * Anything other than 'Verified' SUPPRESSES the credential JSON-LD entirely — a
   * revoked certificate must not carry machine-readable structured data asserting
   * the credential still stands. See `lib/json-ld.ts`.
   */
  readonly status: CertificateStatus;

  /**
   * Route-relative path to THIS certificate's rendered artwork, e.g.
   * `/certificates/IS-INT-2026-0001.png`.
   *
   * **NOT `CERTIFICATE_TEMPLATE.src`.** The template is a blank form — it prints
   * "Recipient Name" and "QR CODE HERE". This must be the per-recipient render, with
   * the real name, number, dates and QR burned in. Pointing this at the template
   * would put a blank form on a page asserting a named person's credential. The
   * constant's doc-comment has the full reasoning.
   *
   * Required, not optional: a verification page whose centrepiece is missing is not a
   * degraded page, it is an unconvincing one. If there is no render, there is no
   * record to publish yet.
   */
  readonly certificateImage: string;
}

/**
 * ═══ THE TYPES THAT ARE *DELIVERED* OVER A PERIOD, AND THEREFORE HAVE A MODE ══
 *
 * The numbering brief said "TrainingMode only applies to Training certificates", and
 * this union originally enforced exactly that: `trainingMode` was `never` on anything
 * but `Training`.
 *
 * **The first production certificate falsified it on day one.** IS-INT-2026-6516 is an
 * INTERNSHIP, and its delivery mode is Virtual — it is printed on the artwork, in the
 * programme's own name: *"6 Weeks Virtual Training program"*. The record would not
 * compile against the rule the brief asked for, and the rule was wrong rather than the
 * record: an internship obviously has a delivery mode, because an internship is
 * delivered.
 *
 * The rule the brief was reaching for survives, narrowed to what is actually true: a
 * mode belongs to a PROGRAMME THAT WAS DELIVERED. Training, Internship and Industrial
 * Training are programmes; a Letter of Recommendation, an Appreciation, an Achievement
 * and a Participation certificate are not — they mark a fact, not a course, and
 * `{ certificateType: 'Letter of Recommendation', trainingMode: 'Hybrid' }` is still
 * nonsense and still unrepresentable.
 *
 * `Project Completion` is deliberately NOT here. A project is delivered, but nothing
 * has issued one yet and its shape is unknown — adding it on a guess is how this list
 * stops meaning anything. Move it when a real Project Completion certificate exists
 * and says otherwise. The compiler will ask.
 */
export type ProgrammeCertificateType = 'Training' | 'Internship' | 'Industrial Training';

/**
 * A delivered programme. `trainingMode` is REQUIRED here and unrepresentable elsewhere.
 *
 * Required rather than optional, and the first real record is the argument: the mode is
 * printed on the certificate, so the author is copying it off the paper in front of
 * them — there is no case where the honest value is unknown. `Career.hiringProcess`'s
 * rule applies: "no field at all makes them add the slot deliberately". Here it is the
 * inverse and the same principle — a required field makes them copy it deliberately.
 *
 * This is the one field on this model that is required *because* the artwork carries
 * it, while `mentor`/`college`/`university` are optional *because* it does not. The
 * document is the arbiter, not the brief.
 */
export interface ProgrammeCertificate extends CertificateBase {
  readonly certificateType: ProgrammeCertificateType;
  readonly trainingMode: TrainingMode;
}

/**
 * Everything that is not a delivered programme. `trainingMode` is not merely unused
 * here — it is unrepresentable.
 *
 * `?: never` is the whole point of the union. A plain optional field could document
 * that a mode does not apply; only this makes it a compile error at the one place it
 * can go wrong — the owner hand-authoring `data/certificates.ts`.
 */
export interface NonProgrammeCertificate extends CertificateBase {
  readonly certificateType: Exclude<CertificateType, ProgrammeCertificateType>;
  readonly trainingMode?: never;
}

/**
 * ONE ISSUED CREDENTIAL — a discriminated union on `certificateType`.
 *
 * ═══ WHY A UNION AND NOT A FLAT INTERFACE WITH AN OPTIONAL FIELD ══════════════
 *
 * The brief models this flat: `certificateType`, `trainingMode?`. That works and it
 * cannot express the rule it states in the next sentence — that a mode does not apply
 * to every kind of certificate. This union makes the illegal state unrepresentable
 * instead of documented, the same trade `Badge`'s closed status union makes ("adding
 * a member without handling it fails the build BY DESIGN").
 *
 * The union survived contact with real data; only its BOUNDARY moved. It first split
 * Training from everything else, because the brief said so. The first production
 * record — a Virtual *Internship* — put the line in the right place: programmes that
 * were delivered, versus certificates that mark a fact. See `ProgrammeCertificateType`.
 *
 * The cost is real and small: code that READS `trainingMode` must narrow on
 * `certificateType` first. Nothing that reads only the common fields changes at all —
 * the viewer, the JSON-LD builders and the repository are untouched by this, because
 * every field they use is on `CertificateBase`.
 */
export type Certificate = ProgrammeCertificate | NonProgrammeCertificate;

/**
 * The hub's aggregate counts, from `getStatistics()`.
 *
 * EVERY FIELD IS ZERO TODAY and the hub renders the empty state instead of a grid of
 * noughts — PART5's "No fake metrics" and the standing rule that *"a section renders
 * only when its content exists."* Counts are DERIVED from the registry on every call;
 * none is stored, so none can drift. The moment a record is appended they are true
 * without anyone updating a number.
 */
export interface CertificateStatistics {
  /** Records with `status === 'Verified'`. NOT the registry length. */
  readonly verified: number;
  /** Distinct `studentName`. A recipient with two certificates counts once. */
  readonly students: number;
  readonly internships: number;
  readonly industrialTrainings: number;
  /** Distinct `technology`. */
  readonly technologies: number;
  /** Distinct `college`. */
  readonly colleges: number;
}
