# IndieSoft Master Specification (Part 6)

# SEO, PWA & Technical Foundation

## SEO Philosophy

Every page must be discoverable, descriptive and useful.

Never create pages solely for search engines.

Content should be written for humans first.

---

# Metadata Architecture

Create a shared helper:

buildMetadata()

Responsibilities:

- Title template
- Description
- Canonical URL
- Open Graph
- Twitter Card
- Keywords (minimal)
- Robots directives

Title format:

`%s · IndieSoft`

Fallback:

`IndieSoft · Crafting Digital Excellence`

---

# Route Metadata

Every route exports metadata.

Include:

- title
- description
- alternates.canonical
- openGraph
- twitter

Do not duplicate metadata manually.

---

# Open Graph

One branded image (1200 × 630).

Built with Next.js ImageResponse.

Use:

- IndieSoft logo
- Product name (when applicable)
- Accent color
- Clean background

No screenshots.

---

# Structured Data

Create reusable JsonLd component.

Schemas:

Root
- Organization

Products
- SoftwareApplication

Blog
- BlogPosting

Careers
- JobPosting

FAQ
- FAQPage

Nested Pages
- BreadcrumbList

Use typed objects.

---

# Robots

Allow indexing.

Disallow only internal/dev routes.

Example exclusions:

/dev/*
/api/* (future)

---

# Sitemap

Generate automatically.

Include:

- Static routes
- Product pages
- Blog posts
- Careers

Priorities:

Home 1.0

Products 0.9

Services 0.8

Blog 0.7

Legal 0.2

---

# Canonical URLs

Generated from SITE.url only.

Never hardcode domains.

---

# Semantic HTML

Use:

header

nav

main

section

article

aside (where meaningful)

footer

Exactly one H1.

Logical heading order.

---

# Image Strategy

Use next/image everywhere.

Every image:

- width
- height
- alt

Prefer SVG.

Lazy load below-the-fold images.

---

# Performance Budgets

Mobile Lighthouse:

Performance ≥90

SEO ≥95

Accessibility ≥95

Best Practices ≥95

CLS <0.05

LCP <2.5s

INP <200ms

---

# Bundle Strategy

Prefer Server Components.

Dynamic import only when beneficial.

Avoid unnecessary JavaScript.

No heavy libraries.

Audit bundle size after each phase.

---

# Font Optimization

Use next/font.

Only:

Space Grotesk

Inter

display: swap

Preload automatically.

---

# Caching Strategy

Static pages where possible.

ISR-ready architecture.

Future APIs should be cache-aware.

---

# Manifest

Provide:

name

short_name

description

theme_color

background_color

display

icons

maskable icons

apple-touch icon

No service worker in v1.

---

# PWA

Installable only.

Offline support intentionally deferred.

Document future next-pwa integration.

---

# Accessibility

Keyboard navigation.

Skip link.

Visible focus.

Reduced motion.

Proper labels.

Contrast AA.

Meaningful landmarks.

---

# Contact Form

Frontend only.

Client validation.

Mock async action.

Typed response:

{
  ok: boolean,
  message: string
}

Document future endpoint:

POST /api/contact

Payload:

name

email

company

subject

message

---

# Career Form

Future endpoint:

POST /api/careers/apply

Payload:

jobId

name

email

resume

coverLetter

portfolio

---

# Future Express Integration

Document in INTEGRATION.md:

Method

Endpoint

Request body

Validation

Response

Possible errors

Authentication (future)

---

# Security Notes

Escape user content.

Sanitize future markdown.

No dangerouslySetInnerHTML unless audited.

Prepare CSP-friendly architecture.

---

# Analytics

Not included in v1.

Reserve integration points for:

Google Analytics

Plausible

PostHog

Document only.

---

# Deployment Targets

Support:

Vercel

Netlify

Self-hosted Node

Docker

Nginx reverse proxy

---

# Final Technical Checklist

✓ Metadata complete

✓ Sitemap

✓ Robots

✓ Manifest

✓ JSON-LD

✓ Canonicals

✓ Responsive

✓ Dark mode

✓ Zero hydration warnings

✓ Build passes

✓ Lint passes

✓ TypeScript passes

✓ Performance budgets respected
