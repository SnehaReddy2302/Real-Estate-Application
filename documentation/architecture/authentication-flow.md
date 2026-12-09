# Authentication Flow

```mermaid
flowchart TD
  User[User] --> Choice{Register or login?}
  Choice -->|Register| Register[POST /api/auth/register]
  Register --> Validate[Zod input validation]
  Validate --> Hash[bcryptjs hash password]
  Hash --> RAM[(In-memory user Map)]
  Choice -->|Login| Login[POST /api/auth/login]
  Login --> Lookup[Find user in memory]
  Lookup --> Compare[bcryptjs password compare]
  RAM --> Token[Sign access JWT and refresh JWT]
  Compare -->|valid| Token
  Token --> Client[Frontend stores access token and user in localStorage]
  Client --> Protected[Protected API request with Bearer access token]
  Protected --> Verify[JWT verification middleware]
  Verify --> Role{Role middleware required?}
  Role -->|yes| RoleCheck[Check allowed role]
  RoleCheck --> Handler[Route handler]
  Role -->|no| Handler
  Client --> Refresh[POST /api/auth/refresh]
  Refresh --> VerifyRefresh[Verify refresh JWT]
  VerifyRefresh --> Token
  User -. no logout endpoint / no token revocation .-> End[Session ends by token expiry or client storage clearing]
```

Current limitations: users and refresh state are not persisted; the refresh token is not rotated/revoked on use; logout, email/mobile verification, password reset and rate limiting are absent. The API includes development fallback JWT secrets if environment variables are missing. Do not use this authentication setup for production without addressing these issues.
