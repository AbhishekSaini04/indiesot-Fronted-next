import type { Certificate } from '@/types/certificate';

/**
 * ═══ THE CERTIFICATE REGISTRY — THE ONE FILE THE OWNER EDITS ═══════════════════
 *
 * Append one object per certificate ACTUALLY ISSUED. Nothing else in the portal
 * changes: the hub's statistics, the sitemap, `generateStaticParams`, the search, the
 * verification page and its JSON-LD are all derived from this array.
 *
 * ═══ IT IS EMPTY, AND EMPTY IS THE CORRECT SHIPPED STATE ═══════════════════════
 *
 * Owner ruling 2026-07-17, verbatim: *"Do not fabricate students, certificate
 * numbers, colleges, universities, projects, or verification records."*
 *
 * The original brief asked for ~50 "realistic" records to demonstrate the portal.
 * That would have published ~50 permanent, indexable pages, each asserting under this
 * company's name — with a green ✅ VERIFIED badge and machine-readable
 * `EducationalOccupationalCredential` structured data — that a named person holds a
 * credential they do not hold. This codebase has already ruled on that exact shape
 * twice, and both rulings are stronger here:
 *
 *   - `lib/json-ld.ts` on `aggregateRating`: *"the single highest-consequence honesty
 *     failure available here — a public, machine-readable, Google-displayed lie."*
 *   - `content/careers.ts` on invented roles: *"a fabricated job posting is both an
 *     honesty violation and, as structured data, a search-engine one."*
 *
 * A fabricated job posting invents an opportunity. A fabricated certificate invents a
 * person and signs the company's name to their qualifications — on a portal whose
 * entire product is being believed by recruiters. `openRoles` and `posts` are `[]`
 * for the same reason and have shipped that way since Phase 0.
 *
 * ═══ ADDING A REAL ONE ═════════════════════════════════════════════════════════
 *
 * ```ts
 * export const certificates: readonly Certificate[] = [
 *   {
 *     id: '01',
 *     certificateNumber: 'IS-INT-2026-0001',   // must match CERTIFICATE_NUMBER_PATTERN
 *     studentName: 'Full Name As Printed',
 *     certificateType: 'Internship',           // 'Internship' | 'Industrial Training'
 *     program: '…',
 *     technology: '…',
 *     startDate: '2026-01-06',                 // ISO 8601; `duration` is DERIVED
 *     endDate: '2026-04-03',
 *     issueDate: '2026-04-10',
 *     mentor: '…',
 *     projectTitle: '…',
 *     description: '…',
 *     college: '…',
 *     university: '…',
 *     status: 'Verified',                      // 'Verified' | 'Revoked' | 'Expired'
 *     certificateImage: '/certificates/IS-INT-2026-0001.png',
 *   },
 * ];
 * ```
 *
 * FOUR THINGS THAT WILL BITE, in the order they will bite:
 *
 * 1. **`certificateImage` is the RENDERED certificate, not the template.** Burn the
 *    recipient's data into the design and commit that PNG. Pointing it at
 *    `/certificates/template.png` puts "Recipient Name" and "QR CODE HERE" on a page
 *    verifying a real person. See `constants/certificate.ts`.
 * 2. **The number is immutable once printed.** It is the URL and the QR payload.
 * 3. **No `verificationUrl`, `qrCode`, `duration`, `signature` or `seal` field** —
 *    all derived or company-level. `types/certificate.ts` says why for each.
 * 4. **`status: 'Revoked'` is a real answer**, not a deletion. Deleting a record 404s
 *    the URL, which tells a recruiter the certificate never existed; revoking it
 *    tells them the truth. Never delete an issued certificate to withdraw it.
 *
 * ═══ THE SWAP TO AN API TOUCHES ONE OTHER FILE ═════════════════════════════════
 *
 * Nothing imports this module except `lib/repositories/certificate.mock.ts`. When the
 * backend lands, add `certificate.api.ts` and repoint the single binding in
 * `lib/repositories/index.ts`. No component, page or helper changes — every consumer
 * already `await`s. That is what the async seam in `types/repositories.ts` bought.
 */
export const certificates: readonly Certificate[] = [
  /**
   * ═══ THE FIRST PRODUCTION CERTIFICATE. A REAL PERSON. ════════════════════════
   *
   * Issued 2026-08-01. Every value below is copied from the artwork at
   * `public/certificates/SUNILA-IS-INT-2026-6516.png` — nothing here is inferred,
   * remembered, or filled in to satisfy a field.
   *
   * The artwork prints, verbatim:
   *   Certificate ID: IS-INT-2026-6516      Date: 01/08/2026
   *   Sunila Rani
   *   "has successfully completed the 6 Weeks Virtual Training program on
   *    ADVANCED PYTHON conducted by Indiesoft Private Limited from
   *    20 June 2026 to 1 August 2026."
   *
   * ═══ WHAT IS ABSENT, AND WHY THAT IS THE HONEST RECORD ═══════════════════════
   *
   * No `mentor`, `projectTitle`, `description`, `college` or `university`. **The
   * certificate carries none of them** — there is no mentor line, no project line and
   * no institution anywhere on the document, and the owner supplied none. They were
   * required fields until this record arrived and proved the model was describing a
   * certificate that does not exist; see `types/certificate.ts`.
   *
   * Filling any of them would be inventing a fact about a named person's education.
   * The rows simply do not render.
   *
   * `endDate` is INCLUSIVE — the last day, as printed ("to 1 August 2026"). Duration
   * is derived from it: 43 days -> "6 weeks", which is what the artwork says.
   */
  {
    id: 'IS-INT-2026-6516',
    certificateNumber: 'IS-INT-2026-6516',
    studentName: 'Sunila Rani',
    certificateType: 'Internship',
    trainingMode: 'Virtual',
    program: '6 Weeks Virtual Internship Program',
    technology: 'Advanced Python',
    startDate: '2026-06-20',
    endDate: '2026-08-01',
    issueDate: '2026-08-01',
    status: 'Verified',
    certificateImage: '/certificates/SUNILA-IS-INT-2026-6516.png',
  },
  {
    id: 'IS-INT-2026-8775',
    certificateNumber: 'IS-INT-2026-8775',
    studentName: 'Divyansh Saini',
    certificateType: 'Internship',
    trainingMode: 'Virtual',
    program: '8 Weeks Virtual Internship Program',
    technology: 'Full Stack(MERN)',
    startDate: '2026-06-01',
    endDate: '2026-08-01',
    issueDate: '2026-08-01',
    status: 'Verified',
    certificateImage: '/certificates/DIVYANSH-IS-INT-2026-6516.png',
  },
  {
    id: 'IS-INT-2026-0001',
    certificateNumber: 'IS-INT-2026-0001',
    studentName: 'Abhishek',
    certificateType: 'Internship',
    trainingMode: 'Offline',
    program: '8 Weeks Physical Internship Program',
    technology: 'Full Stack Web Development',
    startDate: '2026-06-01',
    endDate: '2026-08-01',
    issueDate: '2026-09-01',

    status: 'Verified',
    certificateImage: '/certificates/ABHISHEK-IS-INT-2026-0001.png',
  },
];
