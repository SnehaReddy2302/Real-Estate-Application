# Backend Architecture

```mermaid
flowchart TB
  Client[Next.js browser client] -->|HTTP| Server[src/server.ts · Express]
  Server --> Security[Helmet]
  Server --> Cors[CORS]
  Server --> Parser[JSON parser · 2 MB]
  Server --> Logger[Morgan]
  Security --> Routes[Express route handlers]
  Cors --> Routes
  Parser --> Routes
  Logger --> Routes
  Routes --> Zod[Zod schemas on selected requests]
  Routes --> JWT[JWT access/refresh verification]
  Routes --> Bcrypt[bcryptjs password hashing]
  Routes --> Ram[(In-memory sample data and Maps)]
  Schema[prisma/schema.prisma] -. data model only in current API .-> Prisma[Prisma Client]
  Prisma -. configured for PostgreSQL, no routes call it .-> DB[(PostgreSQL)]
  Routes -. placeholder responses .-> Payment[Razorpay]
```

Routes, middleware, auth helpers and sample records currently share `backend/src/server.ts`; separate routers, controllers, services and repository layers are not yet present. Prisma may be constructed if `DATABASE_URL` exists, but no handlers use it.
