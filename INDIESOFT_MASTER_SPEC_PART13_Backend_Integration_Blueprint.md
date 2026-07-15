# IndieSoft Master Specification (Part 13)

# Backend Integration Blueprint (Node.js + Express + PostgreSQL)

## Purpose

This document defines the contracts between the frontend and the future backend.

The frontend must never depend on Express implementation details.

Replace repository implementations—not UI components.

---

# Architecture

Frontend
↓
Repository Interface
↓
API Client
↓
Express REST API
↓
Service Layer
↓
Prisma ORM
↓
PostgreSQL

---

# API Principles

- RESTful
- JSON only
- Versioned (`/api/v1`)
- Predictable errors
- Typed contracts
- Validation on every request

---

# Repository Interfaces

Create interfaces for:

- ProductRepository
- CareerRepository
- BlogRepository
- ContactRepository

Provide:

- Mock implementation (v1)
- API implementation (future)

UI imports interfaces only.

---

# Standard Response

Success

```json
{
  "success": true,
  "message": "Operation completed.",
  "data": {}
}
```

Error

```json
{
  "success": false,
  "message": "Validation failed.",
  "errors": [
    {
      "field": "email",
      "message": "Please enter a valid email."
    }
  ]
}
```

---

# Endpoints

## Contact

POST /api/v1/contact

Request

- name
- email
- company
- subject
- message

Response

- success
- message

---

## Careers

GET /api/v1/careers

GET /api/v1/careers/:slug

POST /api/v1/careers/:slug/apply

Payload

- name
- email
- phone
- portfolio
- resume
- coverLetter

Multipart upload.

---

## Products

GET /api/v1/products

GET /api/v1/products/:slug

Future

GET /api/v1/products/:slug/changelog

---

## Blog

GET /api/v1/posts

GET /api/v1/posts/:slug

Filtering

Category

Search

Pagination

---

# Validation

Validate on backend.

Mirror validation on frontend.

Never trust client input.

---

# Pagination

```json
{
  "page":1,
  "limit":10,
  "total":120,
  "pages":12
}
```

---

# Filtering

Support

page

limit

sort

search

category

status

---

# Authentication

Not required in v1.

Reserve middleware layer for future admin dashboard.

---

# File Uploads

Resume uploads

Future:

Object storage

Signed URLs

Virus scanning

File size validation

---

# Environment Variables

Frontend

NEXT_PUBLIC_SITE_URL

Backend

DATABASE_URL

PORT

JWT_SECRET (future)

SMTP_* (future)

---

# Error Codes

400 Validation

401 Unauthorized

403 Forbidden

404 Not Found

409 Conflict

422 Unprocessable Entity

500 Internal Server Error

---

# Logging

Use structured logs.

Never expose stack traces to users.

---

# Security

Helmet

Rate limiting

CORS

Input validation

Output encoding

CSRF where applicable

---

# Future CMS

Possible repositories

ContentRepository

MediaRepository

Replace src/content without changing UI.

---

# Deployment

Frontend

Vercel / Netlify

Backend

Node.js

Express

PM2

Nginx

Docker optional

---

# Integration Checklist

✓ Repository interfaces exist

✓ Mock implementations removed only after API parity

✓ UI unchanged

✓ Contracts documented

✓ Validation mirrored

✓ Error handling consistent

---

# Final Principle

The backend should be replaceable without redesigning the frontend.

A clean contract is more valuable than a clever implementation.
