# High-Level System Architecture

Current-state diagram. Dashed connections are schema/intended integrations only and are not active request paths.

```mermaid
flowchart LR
  Visitor[Buyer / Owner / Agent / Admin] --> Browser[Browser]
  Browser --> Next[Next.js App Router]
  Next -->|HTTP JSON fetch| Express[Express API :4000]
  Express --> Middleware[Helmet · CORS · JSON parser · Morgan]
  Middleware --> Routes[Auth · Properties · Search · Enquiries · Visits · Admin]
  Routes --> Memory[(In-process Maps / Arrays)]
  PrismaSchema[Prisma schema] -. client can be initialized with DATABASE_URL .-> PrismaClient[Prisma Client]
  Routes -. currently not called .-> PrismaClient
  PrismaClient -. PostgreSQL provider .-> PostgreSQL[(PostgreSQL)]
  Routes -. not configured .-> Razorpay[Razorpay]
  Routes -. no upload integration .-> Storage[Object storage]
  Routes -. no map provider .-> Maps[Maps API]
  Routes -. no delivery provider .-> Notify[Email / SMS / WhatsApp]
```

The payment, storage, maps and notification integrations are not active. The API’s current process-local memory is not durable and is not suitable for production.
