The Englow3 web app: a [Next.js](https://nextjs.org) App Router project (React 19, Mantine, TanStack Query) inside the pnpm monorepo. The root [README](../../README.md) covers the architecture, deployment and the rules for the API layer; this file is what you need to run the web app.

## How it talks to the backend

Spring Boot is the only application backend. The browser never calls it directly:

- Client Components call this app's own `/api/backend/**` route (`src/app/api/backend/[...path]/route.ts`). It checks the CSRF header, rate-limits, caps the body size per endpoint (`src/server/requestSize.ts`), turns the session cookie into `Authorization: Bearer` and passes the request on to `BACKEND_URL`. The answer carries `Server-Timing` (`auth`, `upstream`, `proxy`).
- Server Components use `src/lib/api/server.ts`, which calls Spring directly with the same token.
- The typed client, the generated types and the TanStack Query factories (`xKeys`, `xQueries`, `xMutations`) come from the workspace package `@englow3/api` (`packages/api`). A screen consumes them with `useQuery(xQueries.foo(api))` and `useMutation(xMutations.bar(api))`, where `api` is `@/lib/api/client`.
- Large files do not pass through the proxy: the backend hands out a pre-signed storage URL and the browser `PUT`s the bytes straight to storage.
- Whether Spring and the AI service are up is answered by `GET /api/system/status` (`src/server/serviceStatus.ts`); `ServiceRecovery` uses it to reload screens that failed while the backend was down. See [docs/testing-service-recovery.md](docs/testing-service-recovery.md).

## Getting Started

1. Start the Spring backend (it listens on `http://localhost:8080` by default).
2. Copy the environment template and fill in your Supabase project values:

   ```bash
   cp .env.local.example .env.local
   ```

   `BACKEND_URL` only needs changing when the backend is not on `localhost:8080`. `AI_HEALTH_URL` is optional; without it the AI service is reported as not configured.

3. Run the development server, from the monorepo root or from this folder:

   ```bash
   pnpm dev:web
   # or, inside apps/web
   pnpm dev
   ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result. The home page is `src/app/(marketing)/page.tsx`, and the page auto-updates as you edit it.

For local acceptance testing, run the prebuilt app from the monorepo root:

```powershell
pnpm --filter web preview:local
```

Start the backend (8080) separately. `NEXT_PUBLIC_*` values are inlined at build time, so set them before building; `BACKEND_URL` is read when the server starts. This mode avoids compiling routes when opening them; use `dev` when actively editing code. Stop the other frontend process before starting either mode on port 3000.

## Scripts

From the monorepo root: `pnpm lint:web`, `pnpm typecheck:web`, and `pnpm --filter web test` (Vitest). Inside `apps/web`: `pnpm dev`, `pnpm build`, `pnpm start`, `pnpm lint`, `pnpm test`.

## Environment variables

`.env.local.example` is the reference. The web server reads:

| Variable                                                                         | Purpose                                                                                                  |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`               | Supabase Auth; required (the app refuses to start without them)                                          |
| `BACKEND_URL`                                                                    | Where the Spring backend is, as the web server sees it (default `http://localhost:8080`); server-only    |
| `AI_HEALTH_URL`                                                                  | Optional readiness URL of the AI service, for `/api/system/status`                                       |
| `SERVICE_WARMUP_ENABLED`                                                         | `true` probes the backend and AI service in the background on a document navigation                      |
| `RATE_LIMIT_MAX`, `RATE_LIMIT_WINDOW_MS`                                         | Optional ceiling of `/api/backend` per caller address (default 300 requests per 60 seconds)              |
| `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_OPERATOR_NAME`, `NEXT_PUBLIC_CONTACT_EMAIL` | Public site details, inlined at build time                                                               |
| `NEXT_PUBLIC_PERFORMANCE_SAMPLE_RATE`                                            | Share of Core Web Vitals reported to `/api/performance`, inlined at build time (see the performance doc) |

`BFF_GRAPHQL_URL`, `NEXT_PUBLIC_BFF_GRAPHQL_URL` and `BFF_PROXY_SECRET` belonged to the removed GraphQL BFF and are no longer read.

## Docs

- [docs/design-system.md](docs/design-system.md) - the design system: colour, type and component conventions.
- [docs/landing-visual-direction.md](docs/landing-visual-direction.md) - the welcome page's visual direction and image assets.
- [docs/exam-import.md](docs/exam-import.md) - importing an exam from a folder of tables and media.
- [docs/loading-performance.md](docs/loading-performance.md) - loading behaviour, observability and how to check it.
- [docs/testing-service-recovery.md](docs/testing-service-recovery.md) - service readiness and automatic recovery.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

## Deploy

GitHub Actions deploys this app: `main` and `dev` go to Vercel (project Root Directory `apps/web`), `testing` goes to a Docker container on the VPS. The Vercel project needs `BACKEND_URL` (and optionally `AI_HEALTH_URL`) set to the matching Spring and AI URLs; see the CI/CD section of the root [README](../../README.md) and [deploy/vps/README.md](../../deploy/vps/README.md).
