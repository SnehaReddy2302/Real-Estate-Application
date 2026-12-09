# API Documentation

Base URL in local development: `http://localhost:4000`. Responses generally use `{ "success": boolean, "data"?: ..., "error"?: string }`. Data is currently process-local and is lost when the server restarts. These endpoints are not database-backed.

## Health

| Method | Path | Access | Behavior |
|---|---|---|---|
| GET | `/api/health` | Public | Reports API status and whether `DATABASE_URL` is configured; does not test a database connection. |

## Authentication

| Method | Path | Access | Behavior |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Validates name/email/password, hashes password with bcryptjs, stores user in memory and returns access and refresh JWTs. |
| POST | `/api/auth/login` | Public | Validates credentials against in-memory users. |
| POST | `/api/auth/refresh` | Public | Verifies supplied refresh token and issues new tokens for an in-memory user. Old refresh tokens are not revoked. |

There are no logout, password reset, OTP, email verification, or social login routes.

## Properties and search

| Method | Path | Access | Behavior |
|---|---|---|---|
| GET | `/api/properties` | Public | Filters sample published records by `city`, `locality`, `transactionType`, `category`, `bhk`, `minPrice`, `maxPrice`; accepts `page` and `limit` (up to 50). |
| GET | `/api/search/suggestions?q=...` | Public | Returns matching city/locality names from sample in-memory properties. |
| GET | `/api/properties/:id` | Public | Finds by ID or slug and increments in-memory view count. |
| POST | `/api/properties` | OWNER, AGENT, ADMIN JWT | Validates a limited listing payload and inserts into memory with `PENDING_APPROVAL`. |
| PUT | `/api/properties/:id` | Any valid JWT | Updates an in-memory object from request body. It does not check ownership or validate update fields. |
| DELETE | `/api/properties/:id` | Any valid JWT | Removes an in-memory property. It does not check ownership. |

Create payload includes title, category, transaction type, price, address, city, locality, PIN code and description; optional BHK and image URL array. There is no file upload endpoint or admin approval endpoint.

## Enquiries and visits

| Method | Path | Access | Behavior |
|---|---|---|---|
| POST | `/api/enquiries` | Public | Validates property ID, contact name/phone and message, then stores in memory. |
| GET | `/api/enquiries` | Any valid JWT | Returns all process-local enquiries; no user/owner scoping. |
| PATCH | `/api/enquiries/:id/status` | OWNER, AGENT, ADMIN JWT | Updates status without ownership validation or enum validation. |
| POST | `/api/visits` | Public | Validates property/contact/date/time slot, then stores in memory. |
| GET | `/api/visits` | Any valid JWT | Returns all process-local visits; no user/owner scoping. |
| PATCH | `/api/visits/:id` | Any valid JWT | Applies request fields without ownership or status validation. |

The property details UI submits enquiries. The visible schedule-visit control is not wired to the visit endpoint.

## Payments and admin

| Method | Path | Access | Behavior |
|---|---|---|---|
| POST | `/api/payments/create-order` | Valid JWT | Returns 503 when credentials are missing; currently returns 501 even when credentials exist. |
| POST | `/api/payments/verify` | Valid JWT | Returns 501; verification is not implemented. |
| POST | `/api/payments/webhook` | Public | Returns 501; signature verification and webhook processing are not implemented. |
| GET | `/api/admin/dashboard` | ADMIN JWT | Returns process-local record counts. |

No Razorpay transaction can be completed through these endpoints. Never use client-side payment responses as proof of payment.

## Middleware and validation

Express uses Helmet, CORS, `express.json` (2 MB limit), and Morgan. Zod validation is applied only to selected create/auth request bodies. JWT middleware verifies the access token; role middleware gates selected routes. There is no configured rate limiter, persistent refresh-token store, or general error middleware.
