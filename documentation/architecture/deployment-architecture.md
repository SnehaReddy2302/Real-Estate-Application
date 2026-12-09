# Deployment Architecture

Current configuration state: local development services only. The supplied GitHub repository is public, but the inspected local workspace is not a Git checkout and no CI/CD workflow or hosting configuration was present.

```mermaid
flowchart LR
  Developer[Developer workstation]
  GitHub[GitHub repository<br/>main contains minimal README at inspection]
  Developer -. Git executable absent locally<br/>push not verified .-> GitHub
  Developer --> LocalWeb[Next.js dev server<br/>localhost:3000]
  Developer --> LocalAPI[Express dev server<br/>localhost:4000]
  LocalWeb --> LocalAPI
  LocalAPI --> RAM[(Process memory)]
  PrismaSchema[Prisma schema] -. PostgreSQL datasource defined<br/>routes not wired .-> DB[(PostgreSQL)]
  CI[CI/CD] -. not configured .-> GitHub
  Hosting[Frontend / API hosting] -. not configured .-> Deploy[Production environment]
  LocalAPI -. inactive integration .-> External[Payment · object storage · maps · notifications]
```

Do not treat the dashed lines as configured deployments or functioning integrations. There is no verified commit/push from the local project.
