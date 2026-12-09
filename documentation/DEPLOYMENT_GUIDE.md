# Deployment Guide

## Deployment readiness

This repository is not currently configured for production hosting. No frontend/backend provider, PostgreSQL instance, image bucket, domain, CI/CD workflow, or external provider credentials were found. The Express API uses in-memory data, so multiple instances or restarts lose runtime records. Do not deploy as a live marketplace until the release blockers below are addressed.

## Local build verification

```powershell
cd frontend
npm ci
npm run build

cd ../backend
npm ci
npm run build
$env:DATABASE_URL = "postgresql://user:password@localhost:5432/estate_marketplace"
npx prisma validate
npx prisma generate
```

`DATABASE_URL` is required for Prisma commands. `prisma validate` and `prisma generate` do not verify a database is reachable. The packages do not currently define an automated test script.

## Required production work

1. Integrate Express services with Prisma, create and review committed migrations, and seed only non-sensitive development records.
2. Use strong independently generated JWT secrets; remove hard-coded fallback signing secrets for production and design revocable sessions/logout.
3. Add authorization ownership checks for edits, deletes, enquiries and visits; add rate limiting and centralized request/error handling.
4. Implement and test payment order creation, signature checks and raw-body webhook verification before enabling any paid workflow.
5. Configure a supported object-storage provider and secure upload validation; do not store private uploads in the repository.
6. Implement notifications and any map integrations with server-appropriate credential handling.
7. Configure production CORS, HTTPS, secure logging, monitoring, backups and data retention.
8. Add automated unit/API/e2e checks and verify against a disposable PostgreSQL instance.

## Environment values

Use the placeholders in root and app-level `.env.example` files as a checklist, not as deployable secrets. Configure `DATABASE_URL`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `FRONTEND_URL`, and `NEXT_PUBLIC_API_URL` in the appropriate hosting environment. Razorpay variables are currently unused by a working payment implementation and should not be configured as a signal that payments are operational.

## Hosting and CI/CD

No CI/CD workflow or hosting config exists currently. Choose hosting providers and database separately; ensure the frontend can reach the API over HTTPS and ensure database migrations are an explicit, reviewed deployment step. Do not claim a production deployment until health, persistence, authentication, payment-disabled behavior and critical workflows are verified in the target environment.

## Dependency audit snapshot

On 2026-12-08, `npm audit --omit=dev` reported zero frontend production findings and four high-severity backend findings related to Prisma and transitive packages (`@prisma/config`, `deepmerge-ts`, and `effect`). npm offered a Prisma major-version upgrade as the fix. This upgrade was not applied because Prisma major versions require compatibility review; resolve and re-audit this before a production release.
