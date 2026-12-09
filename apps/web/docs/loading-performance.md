# Loading performance — 1 December 2026

## Implemented behavior

- The public service status route (`/api/system/status`) does not wait for an
  Auth session. The `/api/backend` proxy starts its deadline before obtaining the
  session (`src/server/forward.ts`); a late session cannot forward a write after
  its request has expired. Auth claims and SDK
  network attempts have an eight-second bound. Temporary Auth failure is
  distinguished from an invalid session. Verified server claims are deduplicated
  within one React request, never cached globally by user.
- The dictation catalogue requests twelve summaries per page. The backend owns
  filtering, ordering, total counts, progress and the independent continue card.
  Changing a filter resets the page. Statistics and daily-path data are not
  requested for inactive tabs. Lesson transcripts/audio signing stay on detail
  paths, outside the catalogue query.
- Identical concurrent reads share one request: observers of the same query key
  (built by the `@englow3/api` factories) attach to one in-flight fetch in
  TanStack Query. The cache lives in the browser, one per signed-in user (the
  root layout keys `QueryProvider` by the user id). The server client
  (`src/lib/api/server.ts`) keeps nothing across requests: `cache: "no-store"`,
  the token read once per render. No TTL or cross-request identity cache is added.
- Exam-section and checkout status polling is serialized, pauses while hidden
  or offline, backs off failures, and stops at terminal states. Writes are never
  replayed by the recovery or polling helpers. Existing roadmap visibility
  handling remains in place.
- Dictation charts and the opened user tour load dynamically. TOEIC audio
  preloads only the next recording during the answer gap: five seconds per group
  in Parts 1/3/4 and two seconds in Part 2, independent of the number of options.
- The first-visit cookie notice is in the server HTML rather than appearing
  only after hydration. Its acknowledgement is an essential preference cookie;
  older localStorage acknowledgements migrate without requiring another click.
  The landing background uses an explicit high fetch priority and quality 60;
  other Next images retain quality 75.

## Observability and privacy

`PerformanceReporter` reports sampled initial-document LCP, INP, CLS, FCP and TTFB
to the same-origin `/api/performance` endpoint. The payload has only a fixed
route family, metric name and finite bounded value. Dynamic IDs, URL queries,
tokens, user IDs and learner contents are excluded. Browser credentials are
omitted. The endpoint checks same-origin/CSRF, limits rate, bounds its input to
1 KiB and its body-read wait to two seconds, then emits a `web_vital` JSON log.
Infrastructure access logs still follow the hosting provider's retention rules.

`NEXT_PUBLIC_PERFORMANCE_SAMPLE_RATE` is a **build-time** setting: `0.1` samples
ten percent of metric callbacks; `0` disables reporting. These callbacks describe
the initial document, not the duration of every subsequent client navigation.
They are not grouped per visitor or session. No analytics service was purchased.
Aggregate host logs by metric, route family, deployment and time window; do not
mix CLS values with millisecond timings or describe a handful of samples as p75.

Answers from the web app's `/api/backend` proxy also expose `Server-Timing` for
`auth`, `upstream` and total `proxy` time. Proxy/BE request IDs (`x-request-id`)
and existing backend request logs allow a slow request to be traced without
recording its authorization token.

## Repeatable local checks

From the FE repository root, after installing the pinned pnpm dependencies:

```powershell
pnpm format:check
pnpm lint
pnpm typecheck
pnpm --filter @englow3/api test
pnpm --filter web test
pnpm --filter mobile test
pnpm --filter web build
pnpm performance:inventory
```

The production inventory currently finds 67 page routes. It includes their nearest
loading boundaries and referenced JavaScript chunks. Route manifests include
shared and asynchronous chunks; their sum **is not initial network transfer**.
Budgets in `scripts/performance-budgets.json` are enforced after the web build
by the quality-gate action. Inspect an actual browser trace before raising one.
Running the inventory without flags prints the complete JSON report.

Start a production web server on loopback port 3001 with `BACKEND_URL` pointing
at a local BE and an isolated PostgreSQL database. Never start a JAR containing local
migrations against the shared Supabase database. Then run:

```powershell
node scripts/browser-performance.mjs
$env:PERFORMANCE_DEVICE = 'mobile'
$env:PERFORMANCE_PATH = '/auth/login'
node scripts/browser-performance.mjs
Remove-Item Env:PERFORMANCE_DEVICE, Env:PERFORMANCE_PATH
```

Optional `PERFORMANCE_BASE_URL` must remain localhost/127.0.0.1; `CHROME_BINARY`
can select a local Chrome executable. Each run launches its own hidden headless
Chrome and fresh temporary profile, and closes only that browser. The script
does not delete profiles recursively. Desktop is unthrottled; mobile uses
390×844, 4× CPU slowdown, 150 ms RTT, 1.6 Mbps down and 0.75 Mbps up. Browser
cache is disabled. The backend is already running. The script records LCP,
TTFB, DCL, CLS, script bytes and browser exceptions for public pages. It does
not measure INP, authenticated journeys, shared-host cold starts or production
percentiles. Record CPU contention and repeat samples when comparing changes.

## Local evidence and limits

The figures below were measured on 1 December 2026, while the GraphQL BFF still
stood between the web app and the backend. The BFF has since been removed - web
calls Spring through `/api/backend` and the phone calls it directly - so they
record that build, not the current one.

Java `formatter:validate clean verify` completed against PostgreSQL 17 with
2,012 tests, no failures/errors and three skips. The BFF has 436 passing tests;
the final full web run has 1,046 passing tests, including the
cookie SSR change; mobile has 161 passing tests. Production web/BFF builds and
workspace type/lint checks passed. Final run details are in the accompanying
loading report; these counts are verification of local changes, not deployment.

The measured cookie-notice fix reduced a mobile-simulation login LCP sample
from 5,420 ms to 1,976 ms. The final six-case public-page run measured
1,628 ms for login, 1,688 ms for pricing and 2,508 ms for the landing page on
mobile, with zero CLS or browser/HTTP errors. A separate landing repeat was
2,520 ms and its mobile screenshot was inspected. The earlier landing sample
was 2,772 ms before image priority/quality changes. These are individual lab
samples, not a controlled multi-sample A/B comparison. The landing remains just
above the 2.5 s target. No claim is made about production p75/INP or every page.

A local signed-ES256-JWT HTTP smoke check exercised BFF → BE → PostgreSQL:
Guest public access and 401 for private reads; three distinct current-user
identities; learner daily-path/catalogue; and admin users allowed only to Admin
(Guest 401, Learner/Staff 403). Ephemeral test keys were not written to disk;
the synthetic accounts were deleted afterward. Three warm combined learner
GraphQL reads were 24.57/19.98/18.30 ms on the small local fixture. They do not
represent production load or bypass the need for real role/browser testing.

## Testing deployment and rollback

1. Review and publish the intended release from both repositories. The current
   worktree also contains earlier feature changes and migrations 108/109; do not
   promote only generated contracts while omitting their implementation. Fetch
   the latest testing branch and resolve migration numbering before promotion.
2. Deploy BE first, wait for truthful readiness, and verify the release SHA. Then
   deploy web. The new catalogue has no fallback to the older BE endpoint. The
   older lesson-list contract, which mobile still reads, is retained.
3. Verify Guest/Learner/Staff/Admin in browsers, including fresh/expired sessions,
   two separate accounts, filtering beyond page one, hidden/offline tabs,
   reconnect, drafts, exam countdown/audio and pending/finished checkout. Do not
   create a real payment or invoke paid AI just to benchmark loading.
4. On staging, collect at least 50 warm samples for bootstrap, daily-path,
   catalogue and admin lists on representative data, plus controlled cold samples
   separately. Record both SHAs, device/network, data size, failures and timeout
   rates. Check web timings alongside proxy/BE request IDs and pool/query metrics.
   Local test timings exclude WAN and shared-host resource constraints.
5. Observe sampled vitals after deployment before assessing p75. Goals remain
   LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.1; absence of data is not a pass. The build
   budget is a regression guard, not proof of those browser targets.
6. Roll back web before removing the BE catalogue endpoint.
   Deploy compatible application versions; never delete applied Flyway rows or
   modify an applied migration to force an old binary to start. Set sampling to
   zero and rebuild if telemetry must be disabled.

No Render/Vercel settings or paid plan were changed. The supplied Render logs
show successful Spring starts taking 165–183 seconds and a graceful shutdown
whose platform cause is unknown. Keep readiness health checks; inspect Render
Events and CPU/RAM. Removing free-instance sleep requires an always-on hosting
decision and its budget. Application recovery improves the waiting experience;
it does not remove the platform's cold start.
