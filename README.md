# IndieSoft — Website.
The IndieSoft marketing website: a product-first site presenting IndieSoft's own software
products (Dairy360, Print360, Nexora) alongside its engineering services.

Frontend only. No Express, no database, no CMS. Data reaches the UI through repository
interfaces that read typed content modules today and can be pointed at a REST API later
without touching a single component — see [INTEGRATION.md](INTEGRATION.md).

## Toolchain

Every version is pinned exactly. `.npmrc` sets `save-exact=true`, so `npm install <pkg>`
records an exact version rather than a caret range.

| Tool | Version |
| --- | --- |
| Node | 22.x (developed on 22.22.3) |
| npm | 10.9.8 |
| Next.js | 15.5.20 (App Router) |
| React | 19.2.7 |
| TypeScript | 5.9.3 (`strict: true`) |
| Tailwind CSS | 4.3.2 (CSS-first — there is no `tailwind.config.ts`) |
| ESLint | 9.39.5 (flat config) |
| next-themes | 0.4.6 |
| lucide-react | 1.24.0 |

## Getting started

```bash
npm ci
cp .env.example .env.local   # then set NEXT_PUBLIC_SITE_URL
npm run dev
```

| Script | Does |
| --- | --- |
| `npm run dev` | Development server on http://localhost:3000 |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint, including the architecture rules below |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run format` | Prettier |

`npm run build`, `npm run lint` and `npm run typecheck` must all exit 0 before any phase is
considered complete.

### `NEXT_PUBLIC_SITE_URL` is required

It is the only environment variable, and `src/lib/site.ts` is the only module allowed to
read `process.env`. Every canonical URL, the sitemap, Open Graph tags, the manifest and all
JSON-LD are derived from it.

**The production build fails fast if it is unset.** That is deliberate. A silent fallback
would ship `http://localhost:3000` canonicals to search engines — an SEO incident that no
test catches, because every page still renders and Lighthouse stays green. A failed build is
loud, immediate and one line to fix. Locally, `http://localhost:3000` is an accepted value;
outside local development the URL must be `https://`.

## Repository map

```
src/
├── app/          Routes. Server Components by default; flat, no (marketing) route group.
├── components/   ui · layout · marketing · forms · products · careers · blog
├── content/      All user-facing copy. Typed. The only place strings live.
├── constants/    Values that change behaviour (routes, statuses).
├── hooks/        Client-only React hooks.
├── lib/          Project- and framework-aware: site config, metadata, repositories.
├── styles/       globals.css — the design tokens, and the whole Tailwind theme.
├── types/        Interfaces. The leaf contract; imports nothing.
└── utils/        Pure functions. Domain-agnostic.
```

### `lib/` vs `utils/` — the purity rule

The boundary is a test, not a preference:

> Does the module import from `src/content`, `src/lib/site`, or `next`?
> **If yes, it is not a util.**

`utils/` is pure and domain-agnostic — it could be copied into any project unchanged.
`lib/` knows about IndieSoft or about Next.js. `formatDate` takes a string and returns a
string, so it is a util. `absoluteUrl` imports `SITE`, so it is lib.

This is enforced by ESLint, not by review.

### The architecture is enforced by lint

`eslint.config.mjs` encodes the layering as `no-restricted-imports` / `no-restricted-syntax`
rules. Violations fail `npm run lint`:

| Rule | Forbids |
| --- | --- |
| F1 | `types/` importing anything |
| F2 | `utils/` importing `content`, `lib`, `components`, or `next` |
| F3 | `content/` importing components, lib or hooks |
| F4 | `components/ui/` importing content or repositories |
| F5 | `repositories/` importing the view layer |
| F7 | `lib/site.ts` importing anything but types |
| F8 | any hardcoded domain outside `lib/site.ts` |
| F9 | any raw hex colour outside `globals.css` |

Cross-directory imports **must** use the `@/*` alias — `no-restricted-imports` does not
match relative paths, so `../../content/products` would slip through the layer rules.

Two rules are enforced by stronger mechanisms than lint. `server-only` throws at build time
if a client component imports a read repository (which would serialize the entire content
layer into the browser bundle). And `--spacing: initial` in `globals.css` closes Tailwind
v4's dynamic spacing scale, so `p-7` does not compile — only the 15 permitted steps do
(verified against 4.3.2).

## Design system

`src/styles/globals.css` is the single source of truth for every design token. Components
consume semantic tokens only (`bg-surface`, `text-ink-muted`, `border-line`) — never a raw
hex, and never a Tailwind palette name.

[DESIGN.md](DESIGN.md) carries the derivation: the contrast audit, the fluid type algebra,
every invented value, and the ADR log.

## Documentation

| File | Holds |
| --- | --- |
| [DESIGN.md](DESIGN.md) | Design tokens, contrast proofs, ADR log |
| [PROGRESS.md](PROGRESS.md) | Phase status, and the open questions blocking each phase |
| [INTEGRATION.md](INTEGRATION.md) | The future Express API contract and the swap procedure |

The specification set (`INDIESOFT_MASTER_SPEC_PART1–14`, `PRODUCT_DESIGN_GUIDELINES`,
`TAILWIND_THEME_BLUEPRINT`, and the rest) currently sits at the repository root.

- [IMPLEMENTATION_ORDER.md](IMPLEMENTATION_ORDER.md) — the phase sequence and the quality gate.
- [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md) — the reconciled engineering plan.

**Document precedence is ADR-000** in [DESIGN.md](DESIGN.md): PART1–PART8 are authoritative;
everything else is most-specific-by-subject and never overrides them. Read it before resolving
an apparent conflict between two documents.

## Conventions

- **Commits:** Conventional Commits (`feat:`, `fix:`, `docs:`, `build:`, `perf:`, `refactor:`).
- **Files:** kebab-case. **Components:** PascalCase. **Hooks:** `useThing`.
- **Server Components by default.** Client Components only where interaction requires them.
- **No `any`.** Prefer `unknown` and narrow. No `ts-ignore`, no `eslint-disable`.
- **No hardcoded strings in components.** Copy lives in `src/content`.

## Contact

IndieSoft — <work.indiesoft@gmail.com> · +91 9350069551.
Contact details are configured once in [`src/lib/site.ts`](src/lib/site.ts) (`SITE.email` /
`SITE.phone`) and consumed by the contact page, the footer and the Organization JSON-LD.
