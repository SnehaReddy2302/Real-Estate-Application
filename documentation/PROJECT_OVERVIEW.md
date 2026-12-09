# Project Overview

## Purpose

EstateHub Elite is the current brand and interface for a property marketplace prototype. It presents property discovery, sample listing cards, a featured project, and account and enquiry entry points.

## Verified repository state

- Separate `frontend/` and `backend/` npm applications.
- Frontend: Next.js App Router, React, TypeScript and Tailwind CSS.
- Backend: Express 5, TypeScript, Zod request validation, bcryptjs and JWT.
- `backend/prisma/schema.prisma` describes a PostgreSQL-backed marketplace model.
- The backend creates a Prisma client when `DATABASE_URL` exists, but declared request handlers do not use that client. The running implementation instead stores users, properties, enquiries and visits in process memory; sample property records are embedded in `backend/src/server.ts`.
- No migrations or Prisma seed file were found. The `prisma:seed` package script therefore points to a missing file.
- Razorpay is a declared dependency, but payment endpoints respond with HTTP 501 or 503. There is no live payment flow.
- No configured maps, email/SMS, WhatsApp, image storage, websocket, CI/CD or production hosting integration was found.
- No test script is configured. Frontend and backend builds have been run in the current workspace; Prisma validation requires `DATABASE_URL` to be set in the environment.
- Validation run on 2026-12-08: frontend production build passed; backend TypeScript build passed; Prisma schema validation and client generation passed with a placeholder `DATABASE_URL`; frontend lint exited successfully with eight warnings (raw `<img>` usage and internal `location.href` navigation); API health and a city/transaction filter smoke test passed against in-memory data.
- `npm audit --omit=dev` reported zero frontend production vulnerabilities and four high-severity backend dependency findings involving Prisma 6 and transitive `@prisma/config`, `deepmerge-ts`, and `effect` advisories. npm reports the available Prisma fix as a major-version upgrade; it was not applied because that requires a compatibility review and migration.
- Frontend route pages currently present: `/`, `/search`, `/property/[slug]`, `/login`, `/register`, `/post-property`, `/dashboard`, `/privacy`, `/terms`.
- Local workspace initially had no `.git` metadata or Git executable available. The supplied public GitHub URL contains a minimal README at inspection time; local push status cannot be asserted.

## Implemented route-level capabilities

The API contains health, registration/login/token refresh, basic filtered property listing, suggestions, property detail, create/update/delete property, create/list/status-update enquiry, create/list/update visit, payment placeholders, and admin dashboard count routes. See [API documentation](API_DOCUMENTATION.md) for constraints.

## Not verified as working end-to-end

Database persistence and migrations; listing image upload; owner-safe property editing/deletion; admin listing approval; wishlist; comparisons; dashboard data; saved searches; messaging; functioning visit UI; map integration; payment processing; notification delivery; email or phone verification; password reset; token revocation/logout. Existing page elements should not be read as proof of implementation.

## Suggested next delivery gates

1. Install/use Git and establish a local checkout of the intended repository without replacing existing remote history.
2. Connect route handlers to Prisma and add migrations, seed data, and database integration tests.
3. Fix ownership authorization for property writes and implement admin approval explicitly.
4. Implement or remove UI affordances for unavailable workflows.
5. Add proper upload/storage, payment webhook verification, notification providers, rate limiting, and deployment configuration.
6. Configure a test suite and verify workflows against a disposable database before production release.
