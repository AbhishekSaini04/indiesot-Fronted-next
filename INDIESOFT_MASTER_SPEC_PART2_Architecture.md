# IndieSoft Master Specification (Part 2)

# Architecture & Project Structure

## Philosophy

The codebase should be easy to understand five years from now.

Priorities:

1. Readability
2. Maintainability
3. Performance
4. Accessibility
5. Scalability

Never optimize for writing fewer files.

---

# Recommended Folder Structure

```text
src/
│
├── app/
│   ├── (marketing)/
│   ├── about/
│   ├── blog/
│   ├── careers/
│   ├── contact/
│   ├── products/
│   ├── services/
│   ├── legal/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── sitemap.ts
│   ├── robots.ts
│   ├── manifest.ts
│   └── not-found.tsx
│
├── components/
│   ├── ui/
│   ├── layout/
│   ├── marketing/
│   ├── forms/
│   ├── blog/
│   ├── careers/
│   └── products/
│
├── content/
│   ├── products.ts
│   ├── services.ts
│   ├── careers.ts
│   ├── faq.ts
│   ├── company.ts
│   └── posts.ts
│
├── hooks/
├── lib/
├── styles/
├── types/
├── utils/
└── constants/
```

---

# Content Layer

All user-facing copy lives in `src/content`.

Never hardcode strings inside components.

Components only receive typed data.

---

# Type Layer

Create interfaces for:

- Product
- ServiceGroup
- Career
- FAQ
- BlogPost
- Company
- Navigation
- Footer
- Metadata

Use strict typing.

No `any`.

---

# Repository Pattern

Although the project is frontend-only, create a future-ready repository abstraction.

Example:

```text
ProductRepository

MockProductRepository

FutureApiProductRepository
```

UI should never know where data comes from.

---

# Component Rules

Every component should have one responsibility.

Split components exceeding ~300 lines.

Reusable primitives:

- Container
- Section
- Button
- Card
- Badge
- Input
- Textarea
- Select
- ThemeToggle
- Heading
- Prose

Never place business logic inside UI primitives.

---

# Server Components

Use Server Components everywhere by default.

Client Components only for:

- Theme toggle
- Mobile navigation
- Contact form
- Apply form
- Motion wrappers

Avoid client page wrappers.

---

# State Management

No Redux.

No Zustand.

No global state unless truly required.

Local UI state only.

---

# Styling Rules

Tailwind only.

No inline styles unless dynamic.

No arbitrary spacing values without justification.

Prefer semantic utility composition.

---

# Icons

Lucide only.

Consistent stroke width.

Do not mix icon packs.

---

# Images

No stock photography.

No AI generated illustrations.

Product previews should be handcrafted using CSS, SVG and reusable dashboard mockups.

---

# Responsive Strategy

Breakpoints:

- Mobile
- Tablet
- Laptop
- Desktop
- Ultrawide

Every page must be designed mobile-first.

---

# Forms

Shared validation.

Shared form components.

Shared success and error UI.

Future backend integration documented in INTEGRATION.md.

---

# Error Handling

Prepare components for:

- Loading
- Empty
- Error
- Success

Use typed responses.

---

# Code Standards

- No ts-ignore
- No eslint-disable
- No duplicated logic
- Prefer composition
- Prefer pure functions
- Utilities in utils/
- Constants in constants/
- Site config only in lib/site.ts

---

# Git

Use Conventional Commits.

Examples:

feat:
fix:
refactor:
docs:
perf:
style:
test:
build:

---

# Deliverables

Every phase must leave the project in a buildable state.

Run:

- npm run build
- npm run lint
- npx tsc --noEmit

before proceeding to the next phase.

Record progress in PROGRESS.md.
