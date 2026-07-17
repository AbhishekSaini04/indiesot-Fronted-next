# CERTIFICATE_SYSTEM.md

The official reference for the IndieSoft certificate verification system.

This document is written so a developer who has never opened the implementation can
understand the whole system. Where it states a rule, the rule is enforced in code —
the file that enforces it is named.

**Status:** the registry is **empty**. IndieSoft has issued no certificates. Every
route, helper and statistic is written to be correct at zero, and no sample data
exists anywhere (see [Privacy model](#privacy-model)).

---

## 1. Architecture overview

Four layers, one direction of dependency. Nothing points back up.

```
data/certificates.ts        the registry — the ONE file a human edits
        ↓
lib/repositories/           the seam — swap this for an API, nothing else moves
  certificate.mock.ts       `import 'server-only'`
  index.ts                  one binding line
        ↓
lib/certificate.ts          domain layer — which numbers EXIST (server-only)
utils/certificate-number.ts number grammar — what a number LOOKS like (PURE)
        ↓
components/certificates/    presentation — never imports data
app/certificates/           routes
```

The split between `utils/certificate-number.ts` and `lib/certificate.ts` is the
central decision:

- **`utils/`** knows what a number *looks like*. Pure string logic. Imports only
  constants and types — no `next`, no repository, no content. Usable in a browser, a
  Node script, or the future backend.
- **`lib/`** knows which numbers *exist*. Imports the repository, therefore
  `server-only`.

Only the second question needs a database. Keeping them apart is what lets a future
client-side validator exist without either duplicating the regex or dragging the
certificate registry into the browser bundle.

---

## 2. Folder structure

| Path | Owns | Notes |
|---|---|---|
| `src/data/certificates.ts` | **the registry** | The only file you edit to issue a certificate. Empty today. |
| `src/content/certificates.ts` | copy/prose | No records. F3: types + constants only. |
| `src/constants/certificate.ts` | the grammar's source of truth | Prefix map, statuses, pattern, template. |
| `src/types/certificate.ts` | the model | `Certificate`, `CertificateType`, `TrainingMode`. |
| `src/utils/certificate-number.ts` | **the number API** | Pure. Format/parse/validate/extract. |
| `src/lib/certificate.ts` | domain layer | Async reads, statistics, duration. |
| `src/lib/repositories/certificate.mock.ts` | data access | `server-only`. |
| `src/lib/actions/certificates.ts` | the lookup Server Action | Public endpoint. |
| `src/components/certificates/` | UI | 7 server components, 3 client. |
| `src/app/certificates/` | routes | hub, verify, verify/[certificateNumber]. |
| `public/certificates/` | artwork | `template.png` + one PNG per issued certificate. |

Lint enforces the layering (`eslint.config.mjs`, rules F1–F9 + **F3b** for `src/data`).
Every forbid-list is an allowlist by omission: adding a top-level directory silently
widens what every layer may import, which is why `src/data` needed both its own block
*and* `@/data/*` appended to four existing lists.

---

## 3. Certificate Number format

```
IS-[PREFIX]-[YEAR]-[SERIAL]

IS-INT-2026-0001
IS-IT-2027-0025
IS-LOR-2026-0003
```

| Segment | Rule |
|---|---|
| `IS` | Fixed. |
| `PREFIX` | 2–3 uppercase letters. From `CERTIFICATE_PREFIX` only. |
| `YEAR` | Exactly four digits. |
| `SERIAL` | Exactly four digits (`0001`–`9999`), **or** five-plus with **no leading zero** (`10000`+). |

- Always uppercase. URL-safe. QR-safe.
- **Immutable after issuance.** Globally unique.
- Serials are 1-based. There is no `IS-INT-2026-0000`.

### The serial ceiling — read this before you scale

Four digits is **9,999 certificates per type, per year**. The brief asked for both
"four-digit serial" and "scalable to millions"; those are in tension, and 9,999 is the
number that matters.

The grammar therefore accepts five-plus digits with no leading zero. `0001`–`9999`
stay exactly as specified; the 10,000th is `10000`. **Nothing breaks and no number is
reissued** — the ceiling stops being a cliff.

The leading-zero rule is what makes this safe. Without it `0001` and `00001` are two
strings for one serial, and an identifier with two spellings is two QR codes and two
verification URLs for one certificate.

### The prefix rule that cannot be broken

**A prefix, once issued against, is permanent.**

To retire a programme, stop issuing it and leave its entry in the map forever so its
historical numbers keep resolving. **Never reassign a prefix. Never reuse a retired
one.**

> This is not hypothetical. On 2026-07-17 `TRN` was reassigned from
> *Industrial Training* to *Training*, and Industrial Training became `IT`. It was
> safe **only** because the registry was empty. Had one `IS-TRN-2026-0001` been in a
> graduate's hands, it would afterwards have verified as a different kind of
> credential than the paper said — silently, with nothing to detect it.

---

## 4. Certificate types

| Type | Prefix | Example |
|---|---|---|
| Training | `TRN` | `IS-TRN-2026-0001` |
| Internship | `INT` | `IS-INT-2026-0001` |
| Industrial Training | `IT` | `IS-IT-2026-0001` |
| Project Completion | `PC` | `IS-PC-2026-0001` |
| Letter of Recommendation | `LOR` | `IS-LOR-2026-0001` |
| Appreciation | `APP` | `IS-APP-2026-0001` |
| Achievement | `ACH` | `IS-ACH-2026-0001` |
| Participation | `PAR` | `IS-PAR-2026-0001` |

`CertificateType` (in `types/certificate.ts`) is the source; `CERTIFICATE_PREFIX` maps
it under `satisfies Record<CertificateType, string>`. **Add a type without a prefix and
the build fails.** The regex, the parser and the reverse lookup are all derived from
that one map — adding a ninth type is one line.

No component may hardcode a prefix. Use `getCertificatePrefix(type)`.

---

## 5. Training modes

```ts
type TrainingMode = 'Virtual' | 'Offline' | 'Hybrid' | 'Self-Paced';
```

**Delivery mode is not in the certificate number, by design.** A number is an
*identity*, not a description. Encoding mode would mean a number that can become wrong
— a programme reclassified Virtual → Hybrid would need a new number for a certificate
already in someone's hands, and the number is the one thing that can never change.
Mode is a *fact about* the certificate; it lives in the record, where facts can be
corrected. It also keeps the grammar from becoming 8 types × 4 modes = 32 prefixes.

`trainingMode` is **required on Training** and **unrepresentable elsewhere**, enforced
by a discriminated union:

```ts
type Certificate = TrainingCertificate | NonTrainingCertificate;
```

`{ certificateType: 'Internship', trainingMode: 'Virtual' }` is a compile error. The
brief's flat `trainingMode?` could document that rule but not enforce it.

---

## 6. The number API

`src/utils/certificate-number.ts`. **Nothing else may split, slice, upper-case or
regex a certificate number** — every such place is a second implementation of the
grammar, and the second one is always the one that disagrees.

| Function | Returns |
|---|---|
| `normalizeCertificateNumber(input)` | NFKC + trim + uppercase. Run first, always. |
| `parseCertificateNumber(input)` | `{certificateNumber, certificateType, prefix, year, serial}` or `null`. |
| `isCertificateNumber(input)` | `boolean` |
| `validateCertificateNumber(input)` | `{valid:true, parsed}` or `{valid:false, message}` |
| `formatCertificateNumber(type, year, serial)` | `string`. Throws on invalid parts. |
| `getCertificatePrefix(type)` | `'INT'` … |
| `extractCertificateType(input)` | `CertificateType \| null` |
| `extractYear(input)` | `number \| null` |
| `extractSerial(input)` | `number \| null` |

`parseCertificateNumber` is the single implementation; the extractors read it.

### The frontend never generates serials

There is no `nextSerial()` and there must not be. A serial is an *allocation* against
a registry — it needs a transaction and a uniqueness guarantee a browser (or a static
build) cannot provide. Two tabs would allocate the same number, and the duplicate
would not surface until two people held certificates with one identity.

`formatCertificateNumber` *formats* a serial someone else allocated. Different thing.

### Validation messages

Fixed strings; they never quote the input. `/certificates/verify?q=` is
attacker-controllable, and a message that echoed it would make the page a reflector.
They also never reveal whether a number *exists* — that is a different layer's answer.

There is deliberately **one** generic message rather than a per-segment diagnosis
("bad year", "unknown prefix"): a validator that names which segment is wrong is an
oracle for the grammar.

---

## 7. Verification flow

```
Certificate (paper)
   ↓ prints
Certificate Number  ──encoded in──▶  QR Code
   ↓ typed                              ↓ scanned
/certificates/verify  ──Server Action──▶ /certificates/verify/IS-INT-2026-0001
                                          ↓
                                    Verified Certificate
```

### Status codes — the spine of the route tree

| URL | Code | Why |
|---|---|---|
| `/certificates` | 200 | The hub exists; it may have no records. |
| `/certificates/verify` | 200 | The form exists. |
| `/certificates/verify?q=<unknown>` | 200 | A lookup returning nothing is a **valid result**. |
| `/certificates/verify?q=<known>` | 307 | Redirects to the permanent page. One verification surface. |
| `/certificates/verify/<unknown>` | **404** | That URL *claims a certificate exists*. |
| `/certificates/verify/<malformed>` | **404** | Same. |

A URL that names a certificate claims one exists → 404 if it does not. A URL that
names a *form* claims a form exists → 200, reporting a result. A 200 on an unknown
certificate number is a soft-404: a machine-readable claim that an authenticity
surface exists for a credential that does not.

`dynamicParams = false` makes the number set **closed**: every URL not in the registry
is a 404 from a file that was never generated. The registry is not enumerable.

---

## 8. QR workflow

The QR code printed on a certificate encodes **exactly** its verification URL:

```
https://indiesoft.cloud/certificates/verify/IS-INT-2026-0001
```

- Built by `certificateVerifyPath()` + `absoluteUrl()`. **Never stored** — F8 forbids a
  hardcoded domain in `src/`, and a baked origin is wrong on every preview deploy.
- The URL shape is **frozen**: it is on paper. Changing it does not break a link, it
  invalidates an artifact that has already left the building.
- Future certificates need **only a different Certificate Number**. Nothing else about
  the QR, the route or the page changes.

The verification page renders **no QR code**. By the time a human reads that page they
have already scanned it — the page *is* the QR's destination. A QR there would be a
link to the page you are on.

---

## 9. Certificate lifecycle

```
issue → render artwork → append record → deploy → verifiable
                                            ↓
                                    revoke (status change, NEVER a deletion)
                                            ↓
                        page stays 200 and truthful · noindex · no credential schema
                                    · excluded from sitemap
```

**Revoking is a status, not a deletion.** Deleting a record 404s the URL, which tells a
recruiter the certificate never existed. Revoking tells them the truth. Never delete an
issued certificate to withdraw it.

---

## 10. Adding a new certificate

1. **Render the artwork** with the recipient's data burned into the template. Commit it
   to `public/certificates/IS-INT-2026-0001.png`.
2. **Append one object** to `src/data/certificates.ts`.
3. **Deploy.**

That is the whole procedure. The hub's statistics, the sitemap, `generateStaticParams`,
the verification page and its JSON-LD are all derived. No UI changes. *(Verified: a
record was temporarily injected and the page prerendered with correct title, all four
JSON-LD types and a sitemap entry, with zero code changes.)*

```ts
export const certificates: readonly Certificate[] = [
  {
    id: '01',
    certificateNumber: 'IS-INT-2026-0001',   // must match CERTIFICATE_NUMBER_PATTERN
    studentName: 'Full Name As Printed',
    certificateType: 'Internship',
    program: '…',
    technology: '…',
    startDate: '2026-01-06',                 // ISO 8601; duration is DERIVED
    endDate: '2026-04-03',                   // the LAST DAY, inclusive, as printed
    issueDate: '2026-04-10',
    mentor: '…',
    projectTitle: '…',
    description: '…',
    college: '…',
    university: '…',
    status: 'Verified',                      // 'Verified' | 'Revoked' | 'Expired'
    certificateImage: '/certificates/IS-INT-2026-0001.png',
  },
];
```

### Four things that will bite

1. **`certificateImage` is the RENDERED certificate, never the template.**
   `template.png` is a blank form — it prints *"Recipient Name"* and *"QR CODE HERE"*.
   Pointing a record at it puts a blank form on a page verifying a real person.
2. **The number is immutable once printed.** It is the URL and the QR payload.
3. **`endDate` is inclusive** — the last day, as printed. Duration is derived from it.
4. **No `verificationUrl`, `qrCode`, `duration`, `signature` or `seal` fields.** All
   derived or company-level. See `types/certificate.ts` for why each is absent.

### Derived, never stored

| Value | Derived from |
|---|---|
| Verification URL | `SITE.url` + `certificateVerifyPath(number)` |
| Duration | `startDate` → `endDate` (calendar months, inclusive, UTC) |
| Statistics | the registry, on every call |
| Certificate type | *not* derived from the number — it is a field; the number carries it too and the two must agree |

Two sources of truth for one fact is how the one nobody looks at drifts.

---

## 11. Replacing local data with a backend

The seam is `src/lib/repositories/index.ts`. **One line.**

```ts
import { apiCertificateRepository } from './certificate.api';
export const certificateRepository: CertificateRepository = apiCertificateRepository;
```

Write `certificate.api.ts` against the existing interface:

```ts
export interface CertificateRepository {
  getAll(): Promise<readonly Certificate[]>;
  getByNumber(certificateNumber: string): Promise<Certificate | null>;
}
```

Nothing else changes. Every method is already `Promise`-returning and every call site
already `await`s — that is exactly why the v1 mock is async over a synchronous array.

**Checklist**

- [ ] Implement `CertificateRepository`. Keep `import 'server-only'`.
- [ ] Map the wire shape → `Certificate` **inside** the repository. If the API returns
      a `verificationUrl`, **drop it during mapping** — the seam absorbs wire shapes.
- [ ] Wire envelopes live in `src/lib/api/`, never in `src/types`, never imported by a
      component.
- [ ] The backend owns serial allocation. The frontend still must not generate one.
- [ ] Decide `dynamicParams`. `false` requires the number set be enumerable at build.
      For live verification (revocation effective immediately rather than next deploy)
      flip to `true` — **that is an ADR, not a flag change**: it gives up the
      closed-set guarantee that currently makes the registry non-enumerable.
- [ ] Remove the mock only after API parity (PART13's Integration Checklist).

---

## 12. Security considerations

| Control | Where |
|---|---|
| **No recipient enumeration** | Lookup is by full, exact certificate number only. Name/college/technology search does not exist. |
| **Registry never reaches the browser** | `certificate.mock.ts` is `import 'server-only'`. A client import is a build error. |
| **Server Action re-validates** | It is a public, unauthenticated HTTP endpoint. Client checks are a courtesy, never a control. |
| **No reflection** | `?q=` is echoed only after matching `CERTIFICATE_NUMBER_PATTERN`; everything else gets a fixed message. |
| **No open redirect** | Redirect targets are built by `certificateVerifyPath()` from a validated number — never from user input. |
| **Anchored pattern** | Unanchored would accept `../../etc/IS-INT-2026-0001?x=1` on a segment that reaches a repository. |
| **Structural rejection before I/O** | Malformed input never touches the registry. |

> **Historical note.** An earlier revision gated `?q=` on `/^[A-Z0-9-]{0,32}$/` — which
> admits `ABHISHEK` — while `searchCertificates` still matched names by substring. That
> combination was an unauthenticated PII enumeration oracle over recipient names, on a
> crawlable GET. Both halves are gone. It is recorded here because the *comment* above
> that regex already claimed it only accepted certificate numbers: the prose was right
> and the regex was not, and only the regex ships.

**The portal is a certificate oracle by design** — that is the product; a verification
portal that will not answer strangers is not one. What it must never be is an
*enumeration* oracle.

---

## 13. Privacy model

The registry is **named people**. The system is built so that:

- You must know a complete certificate number to learn anything.
- There is no directory, no listing, no autocomplete, no suggestions.
- Nothing is published about a recipient beyond what they asked to be verifiable.
- The credential JSON-LD carries **no `Person`** — schema.org models this as
  `Person.hasCredential`, which would publish a named individual as
  machine-harvestable structured data.

**No fabricated records, ever.** The brief originally asked for ~50 realistic sample
certificates. That would have published permanent, indexable pages asserting — with a
green badge and `EducationalOccupationalCredential` structured data — that named people
hold credentials they do not hold. `data/certificates.ts` is empty and every helper is
correct at zero.

### Revoked and expired certificates

| | Behaviour |
|---|---|
| Page | **200 and truthful** — a QR on a withdrawn certificate must land somewhere that says so. 404 would imply it never existed. |
| `robots` | `noindex, nofollow` |
| Credential JSON-LD | **suppressed** |
| Sitemap | **excluded** |

All four verified by execution.

---

## 14. Deployment notes

- **`NEXT_PUBLIC_SITE_URL` is required for a production build** and the build throws
  without it. Canonicals, OG URLs, the sitemap, JSON-LD `@id`s and the QR payload all
  derive from it. A guessed domain is worse than a failed build: silently wrong.
- **`public/` must stay lowercase.** Windows is case-insensitive; Linux is not. A
  `Public/` directory works locally and 404s every asset in production.
- **Verification builds use a separate dist dir.** `next build` and `next dev` both own
  `.next` and neither coordinates; running a build while a dev server watches corrupts
  it (`Cannot find module './331.js'`, `'/_app'` of undefined) and every route 500s.
  Use `NEXT_DIST_DIR=.next-verify npx next build`. See `next.config.ts`.
- **Adding a certificate requires a deploy** while `dynamicParams = false`.
- Artwork is a 96 DPI master (~128 DPI at A4) — below the 300 DPI a print house
  expects. A fidelity limit of the source, not something resizing can fix.

---

## 15. Future roadmap

| Item | Notes |
|---|---|
| Backend issuance + serial allocation | Section 11. The seam is one line. |
| Live verification | `dynamicParams = true`. **ADR required** — gives up the closed-set guarantee. |
| Download certificate (PDF) | Button ships disabled with a visible explanation. Needs the backend. |
| `trainingMode` display | The field exists and is enforced; **no UI renders it yet**. |
| Statistics beyond 2 of 8 types | `getStatistics()` counts Internships and Industrial Trainings; the other six are not surfaced. |
| Credential naming for non-certificates | JSON-LD names a credential `"{type} Certificate"`, which reads wrong for *Letter of Recommendation*. Needs a per-type label map. |
| Live suggestions | **Deliberately never.** It requires either the registry in the browser or a name-search endpoint. Both are the enumeration oracle. |
| Dark-mode logo variant | The mark is light-only; dark mode composites it on `--brand-plate`. |

---

## 16. Developer guidelines

1. **Never hardcode a prefix.** `getCertificatePrefix(type)`.
2. **Never regex a certificate number.** Use `utils/certificate-number.ts`.
3. **Never generate a serial.**
4. **Never reassign or reuse a prefix.**
5. **Never store a derived value** (URL, duration, counts).
6. **Never delete an issued certificate** — revoke it.
7. **Never point `certificateImage` at `template.png`.**
8. **Never import `lib/certificate.ts` or the repository from a client component.**
9. **Never echo user input** into a message on the verify page.
10. **Never emit credential JSON-LD for a non-`Verified` record.**

### Gates

```bash
npx tsc --noEmit
npx eslint .
npx prettier --check .
NEXT_DIST_DIR=.next-verify NEXT_PUBLIC_SITE_URL=https://indiesoft.cloud npx next build
```

Watch for the silent ones: the **closed spacing scale** (only `0 1 2 3 4 5 6 8 10 12 16
20 24 28 32` compile — `h-64` emits *no CSS*), and **undeclared hyphenated JSX
attributes** (`data-reveal`, `aria-*`), which type-check, lint, build, and are silently
dropped.
