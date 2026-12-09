# Real-Estate-Application

## EstateHub Elite

A premium real-estate discovery interface with a Next.js frontend and an Express API. The current workspace includes sample in-memory marketplace endpoints and a Prisma/PostgreSQL schema foundation.

> **Implementation status:** this is a development-stage application, not a production-ready marketplace. The Express routes currently use in-memory arrays and maps; they do not persist data through Prisma. PostgreSQL, payments, image storage, maps, notifications, and CI/CD are not configured. See [Project Overview](documentation/PROJECT_OVERVIEW.md) for verified scope and known limitations.

## Features currently present

- Cinematic responsive homepage and featured project presentation.
- Property search results with basic city, locality, transaction type, category, BHK and price filters.
- Property details and enquiry form.
- Registration, login and token refresh endpoints.
- Owner/agent property submission endpoint.
- Enquiry and visit request endpoints.
- Prisma schema covering users, listings, locations, favourites, enquiries, visits, plans, payments and related records.

The UI includes sample property content. Some visible controls are presentation-only or route to endpoints that are not implemented; do not rely on them as completed business workflows.

## Technology

| Area | Technology |
|---|---|
| Frontend | Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4 |
| Backend | Node.js, Express 5, TypeScript |
| Validation / auth | Zod, bcryptjs, JWT |
| Data layer | Prisma 6 schema, PostgreSQL provider (routes currently use in-memory data) |
| UI dependencies | Lucide React, Framer Motion, React Hook Form, TanStack Query (not all are used in current pages) |
| Payment | Razorpay dependency present; endpoints return not-implemented responses |

## Architecture

```mermaid
flowchart LR
  Browser[Browser] --> Web[Next.js frontend]
  Web -->|HTTP JSON| API[Express REST API]
  API --> RAM[(In-memory development data)]
  Schema[Prisma schema] -. configured for future persistence .-> DB[(PostgreSQL)]
  API -. not currently integrated .-> DB
  API -. not configured .-> Payments[Razorpay]
  API -. not configured .-> Storage[Image storage]
```

See the [architecture diagrams](documentation/architecture/system-architecture.md) and [documentation index](documentation/SYSTEM_ARCHITECTURE.md).

## Repository layout

```text
.
├── backend/
│   ├── prisma/schema.prisma
│   ├── src/server.ts
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/app/                 # App Router pages and global styles
│   ├── public/
│   ├── .env.example
│   └── package.json
├── documentation/
│   └── architecture/           # Mermaid diagrams
├── .env.example
├── .gitignore
└── README.md
```

## Local development

Prerequisites: Node.js compatible with the installed Next.js version, npm, and (only when using Prisma commands) PostgreSQL connection settings.

Install the independently managed applications:

```powershell
cd frontend
npm install
npm run dev
```

In another terminal:

```powershell
cd backend
npm install
npm run dev
```

The frontend defaults to `http://localhost:3000`; the API defaults to `http://localhost:4000`. The API can start without a database URL, but it then uses non-persistent in-memory sample data. Restarting the process loses registrations, properties posted at runtime, enquiries and visits.

## Environment

Copy the example values and replace placeholders locally:

```powershell
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env.local
```

`backend/.env.example` documents the variables currently read by the API. `frontend/.env.example` documents the public API URL. Never put secrets in `NEXT_PUBLIC_*` variables. A `.env.example` file is safe to commit only while it contains placeholders, not actual credentials.

## Database

The Prisma schema is at [`backend/prisma/schema.prisma`](backend/prisma/schema.prisma). To validate or generate the Prisma client, set a placeholder or real connection URL in the shell first:

```powershell
$env:DATABASE_URL = "postgresql://user:password@localhost:5432/estate_marketplace"
npx prisma validate
npx prisma generate
```

The connection URL is required by Prisma schema validation but the commands above do not establish a database connection. No migration or seed file is currently present, and Express API handlers do not call Prisma. Do not treat the schema as active application persistence until these items are implemented and tested.

## Build and checks

```powershell
cd frontend
npm run build
npm run lint

cd ../backend
npm run build
$env:DATABASE_URL = "postgresql://user:password@localhost:5432/estate_marketplace"
npx prisma validate
npx prisma generate
```

There is no configured automated test script in either package. Record test outcomes only after running the corresponding command.

## API summary

The API currently declares health, auth, properties, search suggestions, enquiries, visits, payment placeholder and admin dashboard routes. Exact methods and known limitations are in [API Documentation](documentation/API_DOCUMENTATION.md).

## Deployment

No hosting provider, production database, storage bucket, payment account, domain, or CI/CD workflow is configured in this workspace. Follow the [Deployment Guide](documentation/DEPLOYMENT_GUIDE.md) only after implementing persistent storage, security controls, and provider integrations.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

No license has been specified. All rights are reserved unless a license is added by the project owner.
