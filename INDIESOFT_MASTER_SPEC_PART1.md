# IndieSoft Master Specification (Part 1)

> **Project:** IndieSoft Official Website  
> **Tagline:** Crafting Digital Excellence

## Vision

Build the official website of **IndieSoft**, a modern software product company that builds SaaS products and provides engineering services.

The website must present IndieSoft as a **product-first technology company**, not a freelance portfolio or traditional IT agency.

## Tech Stack

- Next.js 15 (App Router)
- React 19
- TypeScript (strict)
- Tailwind CSS
- next/font
- next/image
- next-themes
- Framer Motion (limited)
- Lucide Icons

## Core Principles

- Frontend only
- SSR first
- SEO first
- Accessible
- Responsive
- PWA-ready (without service worker in v1)
- Maintainable architecture

## Branding

**Company:** IndieSoft

**Tagline:** Crafting Digital Excellence

### Products

- Dairy360 — Available
- Print360 — Available
- Nexora — In Development

### Services

- Product Engineering
- SaaS Development
- ERP Development
- Custom Websites
- Web Applications
- Mobile Apps
- Desktop Apps
- Cloud & DevOps
- AI Solutions

## Route Map

- /
- /products
- /products/[slug]
- /services
- /careers
- /careers/[slug]
- /about
- /contact
- /blog
- /blog/[slug]
- /legal/privacy
- /legal/terms

## Homepage

1. Hero
2. Products
3. Services
4. Why IndieSoft
5. Development Process
6. Case Studies
7. Careers CTA
8. Contact CTA
9. Footer

## Design Language

- Light-first
- Space Grotesk + Inter
- Semantic color tokens
- Large whitespace
- Premium SaaS aesthetic
- No glassmorphism
- No stock images
- Code-built product visuals

## Engineering Rules

- No `any`
- No duplicated logic
- Server Components by default
- Typed content in `src/content`
- Reusable UI primitives
- Design tokens only

## SEO

- Metadata helper
- JSON-LD
- Sitemap
- Robots
- OpenGraph
- Twitter Cards
- Canonical URLs

## Accessibility

- WCAG AA
- Keyboard navigation
- Skip links
- Focus visible
- Reduced motion

## Performance

- Lighthouse 90+
- CLS < 0.05
- Lazy loading
- Code splitting

## Deliverables

- Production-ready frontend
- Clean architecture
- README
- DESIGN.md
- PROGRESS.md
- INTEGRATION.md

---

## IMPORTANT

This document is Part 1 of the master specification.

The complete engineering specification is intentionally split into multiple documents because a full 30–40 page specification exceeds the response-size limits of ChatGPT.

Subsequent parts should include:

- Architecture
- Folder Structure
- Component Library
- Design System
- Motion Rules
- Content
- Blog Specification
- Careers
- SEO
- PWA
- Performance
- Coding Standards
- Acceptance Criteria
