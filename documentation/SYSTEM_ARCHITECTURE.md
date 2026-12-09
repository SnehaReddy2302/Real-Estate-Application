# System Architecture

## Current implementation boundary

The Next.js browser UI calls a separate Express JSON API. The API currently serves static development records and process-local runtime state. Prisma/PostgreSQL is a schema foundation only: request routes do not execute Prisma queries. Payment, storage, maps and notification providers are not configured.

## Diagrams

- [High-level system architecture](architecture/system-architecture.md)
- [Frontend architecture](architecture/frontend-architecture.md)
- [Backend architecture](architecture/backend-architecture.md)
- [Database ER diagram](architecture/database-er-diagram.md)
- [Authentication flow](architecture/authentication-flow.md)
- [Property listing workflow](architecture/property-listing-workflow.md)
- [Deployment architecture](architecture/deployment-architecture.md)

## Request path

1. A user loads a Next.js App Router page.
2. Client-side pages make `fetch` calls to `NEXT_PUBLIC_API_URL`, defaulting to `http://localhost:4000`.
3. Express applies Helmet, CORS, JSON parsing and Morgan logging.
4. Route handlers validate selected request bodies with Zod, check JWT on selected routes, and access in-memory JavaScript values.
5. Prisma schema and optional client initialization are not currently part of that request path.

## Configuration and trust boundaries

Backend environment variables are documented in `backend/.env.example`. The frontend API origin is documented in `frontend/.env.example`. `NEXT_PUBLIC_API_URL` is public configuration, not a secret. Do not expose JWT signing secrets, database credentials, or payment secrets to the frontend.
