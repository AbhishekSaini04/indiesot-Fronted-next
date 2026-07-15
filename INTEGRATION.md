# INTEGRATION.md

How the IndieSoft frontend reaches data today, and exactly what changes when the Express API
lands.

**v1 ships no backend.** No Express, no database, no API routes. Forms resolve through mock
async actions. This document is the contract that makes the future swap a four-line change
rather than a redesign.

---

## 1. The seam

```
Frontend  →  Repository Interface  →  API Client  →  Express REST API  →  Service Layer  →  Prisma  →  PostgreSQL
             └── the only thing the UI knows ──┘     └────────── none of this exists in v1 ──────────┘
```

The rule, from PART13: **"Replace repository implementations — not UI components."**
The UI imports interfaces, never implementations.

`src/types/repositories.ts` is the seam. **That file does not change when Express lands.**

```ts
export interface ProductRepository {
  getAll(): Promise<readonly Product[]>;
  getBySlug(slug: string): Promise<Product | null>;
}

export interface CareerRepository {
  getAll(): Promise<readonly Career[]>;
  getBySlug(slug: string): Promise<Career | null>;
  apply(submission: ApplicationSubmission): Promise<SubmissionResult>;
}

export interface BlogRepository {
  getAll(): Promise<readonly BlogPost[]>;
  getBySlug(slug: string): Promise<BlogPost | null>;
  getRelated(slug: string, limit: number): Promise<readonly BlogPost[]>;
}

export interface ContactRepository {
  submit(submission: ContactSubmission): Promise<SubmissionResult>;
}
```

**Every method is already `async` in v1**, reading from a synchronous content module. That is
deliberate and it is the whole point: call sites already `await`, so replacing the
implementation changes no consumer. A synchronous v1 interface would force every call site to
change in v2 — the exact redesign this seam exists to prevent.

`getBySlug` returns `| null`, not `| undefined`: it feeds `notFound()` directly and reads as
"looked, found nothing".

---

## 2. What swaps

One file per repository. `src/lib/repositories/index.ts` is the composition root and the only
module that names an implementation.

| Interface | v1 | v2 |
| --- | --- | --- |
| `ProductRepository` | `product.mock.ts` (reads `src/content/products.ts`) | `product.api.ts` → `GET /api/v1/products`, `/:slug` |
| `CareerRepository` | `career.mock.ts` | `career.api.ts` → `GET /api/v1/careers`, `/:slug`, `POST /:slug/apply` |
| `BlogRepository` | `blog.mock.ts` | `blog.api.ts` → `GET /api/v1/posts`, `/:slug` |
| `ContactRepository` | `contact.mock.ts` | `contact.api.ts` → `POST /api/v1/contact` |

### The swap procedure

1. Write `product.api.ts` implementing `ProductRepository` against the contract in §4.
2. Change one line in `src/lib/repositories/index.ts`:
   ```ts
   -import { mockProductRepository } from './product.mock';
   +import { apiProductRepository } from './product.api';
   -export const productRepository: ProductRepository = mockProductRepository;
   +export const productRepository: ProductRepository = apiProductRepository;
   ```
3. Verify UI unchanged. No component edits should be required. If one is, the seam leaked —
   fix the seam, not the component.
4. **Remove the mock only after API parity** (PART13's Integration Checklist, item 2 — the
   one people skip).

There is no `src/lib/repositories/api/` directory in v1. The API layer is v2, and a directory
for it today would be a speculative abstraction. This document is the plan; documentation is
not a directory.

---

## 3. `server-only`, and the one exception

The read repositories import `src/content`. If a client component imported one, the entire
content layer — every product description, every FAQ, every service group — would be
serialized into the client bundle.

`import 'server-only'` at the top of `product.mock.ts`, `career.mock.ts` and `blog.mock.ts`
turns that mistake into a **build error** rather than a 200 kB regression nobody notices. This
is stronger than a lint rule; do not attempt to duplicate it in ESLint.

**`contact.mock.ts` is the deliberate exception.** It imports no content, so the contact form
(a client component) calls it directly. Do not add a content import to that file — if it ever
needs one, it needs a Server Action instead.

**`career.mock.ts` is server-only including `apply()`.** The plan scopes the guard to "the
reads", implying `apply` stays client-callable, but that cannot hold in one module:
`server-only` is a module-level guard and the module must import content for its reads.
Phase 6's client apply form therefore reaches `apply()` through a **Server Action**. This
keeps the content layer off the client, keeps one repository per domain, and leaves the v2
swap untouched — only `career.mock.ts` is replaced.

---

## 4. The endpoint contract

**PART13 is authoritative.** PART6's `/api/contact` and PART8's `GET /api/blog` are
**superseded**: PART13 explicitly mandates versioned paths (`/api/v1`), and it is the
dedicated contract document. Note `/posts`, not `/blog`.

There is **no v1 runtime impact** — no endpoint is built. This section exists so that the day
the API lands, it is implemented against one contract rather than three.

| Method | Path | Request | Response `data` |
| --- | --- | --- | --- |
| `POST` | `/api/v1/contact` | `name`, `email`, `company?`, `subject`, `message` | — |
| `GET` | `/api/v1/products` | — | `Product[]` |
| `GET` | `/api/v1/products/:slug` | — | `Product` (404 when absent) |
| `GET` | `/api/v1/careers` | `page`, `limit`, `sort`, `search`, `category`, `status` | `Career[]` |
| `GET` | `/api/v1/careers/:slug` | — | `Career` (404 when absent) |
| `POST` | `/api/v1/careers/:slug/apply` | `name`, `email`, `phone`, `portfolio?`, `resume`, `coverLetter` | — |
| `GET` | `/api/v1/posts` | `page`, `limit`, `sort`, `search`, `category` | `BlogPost[]` |
| `GET` | `/api/v1/posts/:slug` | — | `BlogPost` |

### Per-endpoint detail — `POST /api/v1/contact`

- **Method:** `POST`
- **Endpoint:** `/api/v1/contact`
- **Request body:** `{ name, email, company?, subject, message }` where `subject` is one of
  `Sales | Support | Careers | General` (PART5's contact-form select).
- **Validation:** mirrored on the frontend in `src/lib/validation.ts`. Required: `name`,
  `email` (format), `subject` (must be in the union), `message`.
- **Response:** `{ success: true, message: string }`
- **Possible errors:** 400 validation · 422 unprocessable (field errors) · 500 internal
- **Authentication (future):** none for v1; rate limiting expected server-side.

### Per-endpoint detail — `POST /api/v1/careers/:slug/apply`

- **Method:** `POST`, **multipart** (it carries a résumé upload).
- **The job is identified by `:slug` in the path. There is no `jobId` field.**
- **Request body:** `name`, `email`, `phone`, `portfolio?`, `resume`, `coverLetter`
- **Response:** `{ success: boolean, message: string }`
- **Possible errors:** 400 · 404 (role closed) · 413 (file too large) · 422 · 500

> **An architectural note worth recording.** PART13's apply payload adds `phone` and drops
> `jobId`, so the *rendered apply form gains a phone field* — a visible UI change driven by a
> backend document rather than any content or UI spec. This is settled, not escalated:
> PART13 wins on payloads. The point worth keeping is that a backend document reached through
> the repository seam and changed a UI surface. **That is the one direction the seam does not
> insulate**, and it is why the payload contract is agreed before the form is built, not after.

### Error codes

`400` Validation · `401` Unauthorized · `403` Forbidden · `404` Not Found · `409` Conflict ·
`422` Unprocessable Entity · `500` Internal Server Error

---

## 5. Wire shape vs domain shape — not a conflict

This looks like a contradiction between two documents and has already been mistaken for one.
It is not:

- **PART6 types the DOMAIN value the UI consumes**, verbatim: `{ ok: boolean, message: string }`.
- **PART13 defines the WIRE envelope**: `{ success, message, data }` / `{ success, message, errors[] }`.
- **PART13's own architecture already places an `API Client` between the repository and
  Express.** That is where the mapping lives. It is not a layer invented here; it is the layer
  PART13 drew.

```ts
// src/types/forms.ts — the domain contract. Components import this.
export interface FieldError { readonly field: string; readonly message: string }

export interface SubmissionResult {
  readonly ok: boolean;
  readonly message: string;
  readonly errors?: readonly FieldError[];
}

// src/lib/api/wire.ts — v2 only. NEVER imported outside src/lib/api.
interface WireEnvelope<T> {
  readonly success: boolean;
  readonly message: string;
  readonly data?: T;
  readonly errors?: readonly FieldError[];
}

export function toSubmissionResult(wire: WireEnvelope<unknown>): SubmissionResult {
  return {
    ok: wire.success,
    message: wire.message,
    ...(wire.errors?.length ? { errors: wire.errors } : {}),
  };
}
```

The parse boundary takes `unknown` and narrows. Never `any`.

`errors?` is the one addition to PART6's literal two fields and it earns its place: client-side
validation must produce field errors **today**, for PART4's Form Field error slot and PART7's
"Announce errors". Adopting PART13's `{ field, message }` element shape verbatim *is* PART13's
"Mirror validation on frontend".

### The residual seam

Recorded here so it is not rediscovered during the Phase 10 audit:

A future API returning **422 with per-field errors maps cleanly** (`ok: false` + `errors`).
A **500 with no body has only `message`** to say it with. Fidelity is lost there, and that is
the correct place to lose it — the alternative is leaking HTTP status codes into components.

---

## 6. Deliberately not built in v1

| Not built | Why |
| --- | --- |
| `src/app/api/*` | No Express, no database. PART6 reserves `/api/*` in robots for a future v1 does not build. |
| `ContentRepository`, `MediaRepository` | PART13's "Future CMS". Speculative until a CMS exists. |
| `src/lib/repositories/api/` | v2. See §2. |
| Service worker / `next-pwa` | PART6: "No service worker in v1. Document future next-pwa integration." |
| Analytics SDK | PART6: "Not included in v1. Document only." |

---

## 7. Environment

One variable. `src/lib/site.ts` is the only module permitted to read `process.env` — that is
the enforceable meaning of "Keep environment variables centralized".

| Variable | Required | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | **Yes in production** | Canonical origin. The production build throws if unset rather than shipping localhost canonicals. `https://` required outside local development. |

When the API lands, expect `NEXT_PUBLIC_API_URL` (or a server-side `API_URL`, if the API
client runs only in Server Components — preferable, since it keeps the origin out of the client
bundle). Add it to `.env.example` in the same commit that adds the first `*.api.ts`.
