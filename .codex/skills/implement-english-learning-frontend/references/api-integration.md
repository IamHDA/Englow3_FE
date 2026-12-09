# API integration (`@englow3/api`)

## Contents

1. The pieces
2. Decision rule
3. Adding or changing an endpoint
4. Using it on the web
5. Using it on mobile
6. Server Components
7. Cache invalidation
8. Errors
9. Enums and fixed sets
10. Authentication
11. Uploads and request size
12. Streaming, polling, and async AI work
13. What the `/api/backend` proxy does
14. Third-party calls

The three rules about the API layer (no per-endpoint wrapper, types only from the generated file, no `fetch` in components) are in [SKILL.md](../SKILL.md), with their exceptions. This file is how to do it.

## The pieces

```text
packages/api/                        @englow3/api - no UI imports, shared by web and mobile
├── scripts/generate.mjs             pnpm --filter @englow3/api generate
├── src/generated/backend.ts         Types generated from Spring's OpenAPI - never edited by hand
├── src/client.ts                    createApiClient (openapi-fetch) and unwrap
├── src/error.ts                     ApiError
├── src/queryClient.ts               createQueryClient - the one set of TanStack Query defaults
├── src/multipart.ts                 filePart / jsonFile for multipart/form-data bodies
├── src/sse.ts                       The frames of a text/event-stream body (the tutor's reply stream)
├── src/storage.ts                   uploadToSignedUrl - the PUT of bytes to a presigned storage URL
├── src/<module>.ts                  <module>Keys, <module>Queries, <module>Mutations, and the types
├── src/<module>.test.ts             What each call sends and how it fails
└── src/index.ts                     Everything the apps may import
```

```text
Web, in the browser   api (apps/web/src/lib/api/client.ts)   -> /api/backend/** -> Spring
Web, on the server    api (apps/web/src/lib/api/server.ts)   -> BACKEND_URL     -> Spring
Mobile                api (apps/mobile/src/lib/api/client.ts) -> EXPO_PUBLIC_API_URL -> Spring
```

All three `api` objects are `createApiClient(...)` results, so the same factories run on every one of them. The factories take the client as their first argument for exactly that reason.

Spring is the only application backend. There is no other server of ours between the browser and Spring except the web app's own `/api/backend` route (section 13), which adds the token and a few protections and does not know any endpoint by name.

## Decision rule

Go through Spring when a call requires a secret or permanent credential, changes business state, needs server-side authorization or validation, costs money or needs rate limiting, needs idempotency or auditing, or touches private application data.

Call a third party directly from the browser only when its SDK or endpoint is explicitly browser-safe and uses public configuration, an end-user session token, a pre-signed URL, or a short-lived scoped token.

Cross-Origin Resource Sharing is not a security boundary. A provider accepting browser requests is not a reason to expose a secret.

## Adding or changing an endpoint

Order of work: spec, module, test, then the screen.

### 1. Regenerate the types, when the spec changed

If the endpoint is already in `packages/api/src/generated/backend.ts`, skip this. Otherwise run, with the backend up:

```bash
pnpm --filter @englow3/api generate
```

It reads `<BACKEND_URL>/v3/api-docs` (default `http://localhost:8080`; set `BACKEND_URL` in the shell or in `packages/api/.env`) with `openapi-typescript` and rewrites `src/generated/backend.ts`. Commit the result. Prettier ignores the folder. Nothing in CI checks the file is current, so read the diff: a backend change should surface as a compile error in the module that uses the shape, which is the point of deriving types from it. If you cannot run the backend, say so; do not hand-write the types in its place.

### 2. Add to the module file

Find the module named after the backend module (`friendship.ts`, `tutor.ts`, `support.ts`, ...), or add one and export it from `src/index.ts`. The shape, from `friendship.ts`:

```ts
import { mutationOptions, queryOptions } from "@tanstack/react-query";

import { unwrap, type ApiClient } from "./client";
import type { components } from "./generated/backend";

type Schemas = components["schemas"];

export type Friend =
  Schemas["com.englow3.friendship.dto.response.FriendResponse"];

export const friendshipKeys = {
  all: ["friendship"] as const,
  friends: (params: PageParams = {}) =>
    [...friendshipKeys.all, "friends", pageOf(params)] as const,
};

export const friendshipQueries = {
  friends: (api: ApiClient, params: PageParams = {}) =>
    queryOptions({
      queryKey: friendshipKeys.friends(params),
      queryFn: ({ signal }) =>
        unwrap(
          api.GET("/api/friends", {
            params: { query: pageOf(params) },
            signal,
          }),
        ),
    }),
};

export const friendshipMutations = {
  unfriend: (api: ApiClient) =>
    mutationOptions({
      mutationKey: [...friendshipKeys.all, "unfriend"],
      mutationFn: ({ userId }: { userId: string }) =>
        unwrap(
          api.DELETE("/api/friends/{userId}", { params: { path: { userId } } }),
        ),
    }),
};
```

Conventions the modules already follow:

- **Every call goes through `unwrap(api.GET(...))`** inside a factory. `unwrap` looks at the status and throws an `ApiError` for anything that is not 2xx, so a failed call rejects instead of resolving to `{ error }`. A 204 settles to `undefined`.
- **Pass `signal`** from `queryFn` to the request, so an unmounted screen cancels what it no longer needs.
- **The key is built from the same normalized params as the request** (`pageOf(params)`): defaults filled in, caps applied. Two calls that send the same request share a key.
- **Every key starts with the module's `all`** (`["friendship"]`), so one `invalidateQueries({ queryKey: friendshipKeys.all })` refreshes everything the module shows.
- **Types are aliases of the generated ones** (`Schemas["..."]`, or `paths[...]` for query params). Where the spec is too loose, narrow it in the module and say why in a comment: `Omit<T, "x"> & { x: ... }` or the `With<T, {...}>` helper that `exam.ts` and `tutor.ts` define, for a plain `string` that is really a fixed set, or a field the spec calls required but the backend sends as `null` (`roadmapStageTitle` is `string | null`).
- **Mutation factories do not invalidate anything.** The screen knows what changed and says what to refresh (section 7).
- **Caching exceptions are set in the factory, with a reason**: `gcTime: 0` for what is private and should not linger (the tutor's recording receipt and the pages of its data export, read with `queryClient.fetchQuery`; the account export, which is a mutation for that reason), `staleTime: Infinity` for what does not change in a session (the onboarding purposes, the avatar presets).
- **Export from `src/index.ts`** the keys, queries, mutations, and every type and constant a screen needs.

An endpoint the spec describes badly - no request body listed, a body that is not JSON - still goes through the typed client, with a `bodySerializer` and explicit headers (`tutorMutations.uploadRecording` sends raw `audio/wav`; `filePart` builds a multipart body). The factory stays the only place that knows.

### 3. Test the module

Each module has `<module>.test.ts` that drives the factories through a real `QueryClient` and a `createApiClient({ baseUrl: "http://api.test", fetch: fetchMock })`, and asserts what went on the wire: the path, the query string (defaults and caps), the body, the headers, the key, and that a failure surfaces as an `ApiError` with the right `status`, `kind` and `code`. Copy the `setup`/`run` helpers from a neighbouring test file.

```bash
pnpm --filter @englow3/api test
pnpm --filter @englow3/api exec tsc --noEmit
```

The package has no `lint` or `build` script; CI runs its typecheck and tests.

## Using it on the web

Views fetch; blocks receive props. Every view today is a Client Component:

```tsx
"use client";

import { progressQueries } from "@englow3/api";
import { useQuery } from "@tanstack/react-query";

import { api } from "@/lib/api/client";

export function DailyPathView() {
  const { data, isFetching, error, refetch } = useQuery(
    progressQueries.dailyPath(api),
  );
  // data === undefined: skeleton. error && !data: a retry alert that calls refetch().
}
```

Add options by spreading the factory's result: `useQuery({ ...supportQueries.mine(api, params), enabled: !!session })`. Mutations:

```tsx
const create = useMutation(supportMutations.create(api));
await create.mutateAsync({ title, description });
// create.isPending disables the button
```

- **One cache per signed-in user.** `QueryProvider` (`src/lib/api/QueryProvider.tsx`) is mounted in the root layout and keyed by the user id, so signing in or out drops the previous person's data. It builds its client with `createQueryClient()`, which the phone shares: `staleTime: 0` (a screen shows what is cached and asks again each time it mounts), `gcTime: Infinity`, `retry: false` (a failed request fails once and the screen's Retry button asks again), no refetch on focus or reconnect, and `networkMode: "always"` (an offline screen shows its error state instead of sitting on its skeleton).
- **Every request is tracked.** The browser client counts a request as pending until it answers (a stream, until it starts to answer, not for as long as it stays open), and reports a 5xx or a request that never got an answer as an outage. That drives the slow-backend notice and `ServiceRecovery`, which refetches the on-screen queries that failed because the service was down once Spring reports ready again (`shared/network/refetchAfterRecovery.ts`). A 4xx is an answer and is not refetched; a mutation is never replayed.
- **Polling** is `refetchInterval` as a function that returns `false` at a terminal state (`RoadmapView`, `LevelCheckView`), with `refetchIntervalInBackground: false`.
- **Tests** mock the client, never global `fetch`: `vi.mock("@/lib/api/client", () => ({ api: { GET: mocks.get, POST: mocks.post } }))`, answer with the pair `unwrap` reads (`{ data, response }` or `{ error, response }`), and render inside a `QueryClientProvider` with `createQueryClient()`. What the call sends is already covered in `packages/api`; the component test checks what the component asks of the client and what it shows.

## Using it on mobile

The same factories, with the phone's client:

```tsx
import { onboardingQueries } from "@englow3/api";
import { useQuery } from "@tanstack/react-query";

import { api } from "@/lib/api/client";

const purposes = useQuery(onboardingQueries.learningPurposes(api));
```

- `apps/mobile/src/lib/api/client.ts` calls Spring directly at `EXPO_PUBLIC_API_URL` and attaches the Supabase access token to every request (`getToken`). A 401 signs the learner out, in one place (`notifyUnauthenticated`).
- `apps/mobile/src/lib/api/queryClient.ts` is the one cache, provided in `app/_layout.tsx` and cleared on sign-out.
- `apps/mobile/src/lib/errors.ts` mirrors the web's `loadError.ts` (`loadErrorKind`, `backendCodeOf`, `errorCodeOf`) and adds `errorMessage` for a sentence a learner can act on.
- There is no proxy in between, so none of the web's size allowances apply; Spring's own limits do.
- On an Android emulator the host's backend is `http://10.0.2.2:8080`.

## Server Components

`apps/web/src/lib/api/server.ts` exports an `api` for server code (`import "server-only"`): it calls Spring directly at `BACKEND_URL`, not through `/api/backend`, with the access token read from the Supabase cookie once per render, a 12 second deadline, and `cache: "no-store"` so nothing of a user's leaves their render.

No route uses it yet: every view is a Client Component reading through `useQuery`. When a Server Component should read data, hand that `api` to the same factory and run it with a `QueryClient` made for that request (never a module-level one, which would be shared between users):

```tsx
import { createQueryClient, tutorQueries } from "@englow3/api";
import { api } from "@/lib/api/server";

const usage = await createQueryClient().fetchQuery(tutorQueries.usage(api));
```

The result goes down to Client Components as props; the app has no prefetch or hydration wiring (no `HydrationBoundary`). Do not call `api.GET(...)` in the page itself - that is a per-endpoint wrapper by another name.

## Cache invalidation

Refresh by key, never by string, and from the screen that knows what changed:

```ts
const queryClient = useQueryClient();
await queryClient.invalidateQueries({ queryKey: friendshipKeys.all }); // the whole module
await queryClient.invalidateQueries({ queryKey: userKeys.anyAdminUsers }); // a family of keys
```

- `refetchType: "active"` refreshes what is on screen and leaves the rest to refetch on its next mount.
- When the mutation answers with the new state, write it: `queryClient.setQueryData(examKeys.scoreConversions(), result)`.
- When the thing is gone, `removeQueries` its detail keys and invalidate the lists.
- A key helper that groups a family (`blogKeys`, `userKeys.anyAdminUsers`) belongs in the module's `xKeys`, not in the screen.

## Errors

Anything that is not a 2xx rejects with an `ApiError` (`@englow3/api`):

| Field           | What it is                                                                                                                                                                                    |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `status`        | The HTTP status                                                                                                                                                                               |
| `kind`          | The class of status: `BAD_USER_INPUT` (400, 422), `UNAUTHENTICATED`, `FORBIDDEN`, `NOT_FOUND`, `CONFLICT`, `TOO_MANY_REQUESTS`, `BACKEND_UNAVAILABLE` (502-504), else `INTERNAL_SERVER_ERROR` |
| `code`          | The backend's own business code (`FLASHCARD_SET_NOT_FOUND`), or `UNKNOWN` when the body had none                                                                                              |
| `fieldErrors`   | Field name to message for a rejected form, `{}` otherwise                                                                                                                                     |
| `serverMessage` | The `message` of the body, when it had one; `safeMessage` is a fixed sentence per `kind`                                                                                                      |
| `traceId`       | The id to quote when reporting a failure                                                                                                                                                      |

A request that never got an answer - offline, timed out, aborted - is not an `ApiError`: the underlying `fetch` error (`TypeError`, `TimeoutError`, `AbortError`) is thrown as it came. The same body shape also comes from the proxy itself (`{ code }`: `NOT_FOUND`, `FORBIDDEN`, `TOO_MANY_REQUESTS`, `REQUEST_TOO_LARGE`, `BACKEND_UNAVAILABLE`), so one handler covers both.

On the web, read errors through `src/shared/network/loadError.ts`, not by poking at the object:

- `loadErrorKind(error)` is `"not-found"` (404, or a 400 for an id that is not well formed - reloading will not help, offer a way back) or `"unavailable"` (anything else - reloading may work).
- `backendCodeOf(error)` is the backend's `code`, or `null`; branch on it for a rule the screen knows (`ATTEMPT_IN_PROGRESS`, `EXAM_DRAFT_CHANGED`).
- `errorCodeOf(error)` is the `kind`; `isWellFormedId(id)` answers "not found" before the request for an id from the address bar.

Map codes to outcomes deliberately: `UNAUTHENTICATED` refreshes or redirects; `BAD_USER_INPUT` maps `fieldErrors` onto form fields; `CONFLICT` shows a form-level message; the rest show a retryable or terminal error. Show copy of your own keyed by `code` or `kind`. `safeMessage` is safe to show; `serverMessage` is the backend's wording, for staff tools that mean to show it. Show `traceId` as a small reference the learner can quote, never as the whole message.

Service failures (a 5xx, or no answer) are told apart from rejected requests on purpose: they feed the recovery described above, and a failed mutation is reported to the learner, not retried.

## Enums and fixed sets

A fixed set arrives as a `const` object and a type of the same name, exported by `@englow3/api` (`ExamStatus`, `ExamAttemptStatus`, `TutorMessageStatus`, `ContentStatus`, ...). The module declares it where the spec says plain `string`; compare against it, never against a bare literal:

```tsx
import { ExamAttemptStatus } from "@englow3/api";

if (attempt.status === ExamAttemptStatus.SCORED) { ... }   // yes
if (attempt.status === "SCORED") { ... }                   // no
if (attempt.status === 2) { ... }                          // never
```

A literal compiles today and rots silently: rename the value in the backend and the string still type-checks against a widened type or fails only at runtime, while a number carries no meaning and encodes an ordering the backend never promised.

Branch on a set with an exhaustive `switch`, so a new value becomes a compile error instead of a silently missing case:

```tsx
switch (attempt.status) {
  case ExamAttemptStatus.IN_PROGRESS:
    return <ExamRunner attempt={attempt} />;
  case ExamAttemptStatus.AWAITING_GRADES:
    return <ResultSkeleton />;
  case ExamAttemptStatus.SCORED:
  case ExamAttemptStatus.EXPIRED:
    return <ResultView attempt={attempt} />;
  default: {
    const unreachable: never = attempt.status;
    return unreachable;
  }
}
```

Rules:

- Never re-declare a set in app code. Two definitions drift, and `@englow3/api` already owns the one that matters. A set the spec leaves as `string` and the module has not yet pinned down is a change to the module, not a local union.
- Never map a value to a number to compare it. If order or ranking genuinely matters, that is a lookup table in `constants/` keyed by the type - `Record<ExamAttemptStatus, number>` - so a new value is a type error rather than a wrong comparison.
- Anything a value is _displayed_ as - a label, a colour, an icon - is a `Record` in the owning feature's `constants/`, keyed by the type. Do not build that mapping with a chain of ternaries inside a component.

## Authentication

```text
Browser -> Supabase: sign in (through this app's /api/auth routes; the session is an HttpOnly cookie)
Browser -> /api/backend: the cookie, plus the CSRF header the client adds
/api/backend -> Spring: Authorization: Bearer <token read from the cookie on the server>
Spring: verifies the token and authorizes
```

The page never holds the token and sends none of its own. The phone holds the Supabase session itself and sends the token on every request (`getToken`). Never persist a token in a custom store, log it, or place it in a request variable.

Hiding a button is not authorization. Spring authorizes every protected action by role regardless of what the UI shows; the admin screens are admin-only because Spring guards `/api/admin/**`.

## Uploads and request size

Four shapes, by size and kind:

1. **JSON** - the default. The proxy accepts a body up to 128 KiB (`DEFAULT_LIMIT`).
2. **A file in a form (`multipart/form-data`), up to about 12 MiB** - flashcard and dictation media, an exam's small files. Spread `filePart(file, "media")` from `@englow3/api` into `api.POST`; the body is written by hand so web and React Native send the same bytes. A batch import is a form whose one part is the JSON text (`jsonFile(text)`). The proxy lets any form weigh 13 MiB, Spring's own `max-request-size`.
3. **A raw body** - the tutor's voice question is the WAV file as the whole body with `Content-Type: audio/wav` (`tutorMutations.uploadRecording`, through a `bodySerializer`).
4. **Large files straight to storage** - an exam's audio, a blog image, a support screenshot, an exam recording:

```text
Browser -> Spring (mutation): start - type and size in, a short-lived pre-signed URL and key out
Browser -> object storage: PUT the bytes directly
Browser -> Spring (mutation): complete or seal - Spring checks what reached storage and records it
```

Validate type and size before asking for the URL. Send the bytes with `uploadToSignedUrl` from `@englow3/api` (`src/storage.ts`), not a `fetch` of your own: it is the one place a `fetch` of backend-adjacent data is right (see the exceptions in [SKILL.md](../SKILL.md)), and it sends the content type the URL was signed for and no cookie or token. Give it `signal: AbortSignal.timeout(...)` when the upload needs a deadline; it throws a `StorageUploadError` (not an `ApiError`: the answer is storage's, not Spring's) when storage refuses, and the `fetch` error as it came when storage cannot be reached. The phone's `lib/upload.ts` wraps it with `expo/fetch`, which sends raw bytes. The start and complete steps stay factory mutations. A successful upload alone must never create trusted business state - the complete step does. Upload progress is a determinate progress indicator, not a skeleton.

**A new endpoint whose body can be larger than 128 KiB needs an entry in `ALLOWANCES`** in `apps/web/src/server/requestSize.ts`, or the proxy answers 413 `REQUEST_TOO_LARGE` before Spring sees it. Name the endpoint with an anchored regex for its method and path - never a pattern wide enough to take a neighbour with it - set the bytes, say why in a comment, and extend `requestSize.test.ts`. The entries today cover the learner's flashcard sets and imports (4 MiB), exam drafts and submissions (256 KiB), grading reviews (256 KiB), the tutor recording (2.1 MB), batch imports (8 MiB + 1 KiB) and content authoring (2 MiB). A new form needs nothing.

## Streaming, polling, and async AI work

Speaking analysis, essay grading, and exam generation run as backend jobs. The mutation returns a record with a status, not a result.

```text
Browser -> Spring: submit
Spring: creates the job, answers with a PENDING record
Browser: reads the record until its status is terminal
```

Read it with a query whose `refetchInterval` returns `false` once the status is terminal (`SCORED`, `READY`, `FAILED`, ...) - it must stop on both success and failure. Polling forever because nothing handles the failure state is the common bug here. Use a skeleton for the result area while pending, and show elapsed time or a message once it exceeds the expected duration, so a slow job does not look like a frozen page.

The tutor also streams a reply over server-sent events, read through `tutorStreams.replyEvents(api, { conversationId, messageId, cursor }, { signal })` in `tutor.ts`: an async iterator of `TutorStreamEvent` frames that ends after the `done` or `gone` frame, parsed by `sse.ts` and sent by the same client as every other call (CSRF header, tracking and all), so `useTutorChat` only loops over it. A stream that closes without a `done` is opened again from the last frame's `id`, passed as `cursor`. The proxy passes the stream through and cancels a read when the browser leaves; the route's `maxDuration` is 60 seconds, and the web client's 60-second deadline covers a stream's body as well as its start, so the chat gives a stream up after 50 seconds at most. The chat falls back to polling when the stream is unavailable.

## What the `/api/backend` proxy does

`apps/web/src/app/api/backend/[...path]/route.ts`. It exports GET, POST, PUT and DELETE - the methods the spec uses; an endpoint with another method needs a handler added. In order:

1. **Path check.** Only `api/<segment>/...` with plain segments (`[A-Za-z0-9_-]+`, at least two): nothing outside Spring's `/api`, no `actuator`, no `v3/api-docs`, no dots or encoded slashes. Anything else is 404 `{ code: "NOT_FOUND" }`.
2. **Cross-site check.** The `x-englow-request: 1` header (`CSRF_HEADER` in `@/lib/security/csrf`) which the browser client adds to every call, `Sec-Fetch-Site` same-origin, and a same-host `Origin`; otherwise 403 `{ code: "FORBIDDEN" }`. A `fetch` written by hand against `/api/backend` must add the header itself.
3. **Rate limit** per caller address, in memory per instance: 300 requests per 60 seconds (`RATE_LIMIT_MAX`, `RATE_LIMIT_WINDOW_MS`), and 5 per minute for `api/user/me/erase`. Over it: 429 `TOO_MANY_REQUESTS` with `retry-after: 60`.
4. **Body size** (`requestSize.ts`): the limit for the method and path, refused from `Content-Length` before a byte is read and counted as it streams otherwise; 413 `REQUEST_TOO_LARGE`.
5. **Session to token.** The Supabase session cookie is read on the server and sent to Spring as `Authorization: Bearer` (a guest gets none); an `Authorization` header from the page is never passed. Reading the session also refreshes an expired token.
6. **Forward and answer.** Method, query string, content type and body (streamed, not buffered) go to `BACKEND_URL`; the status and body come back unchanged. Only `content-disposition` and `retry-after` pass from Spring's headers. The answer is `cache-control: no-store`, carries `x-request-id`, and a `Server-Timing: auth;dur=..., upstream;dur=..., proxy;dur=...` header for tracing a slow request. A request that cannot reach Spring, or outlasts 58 seconds, is 502 `{ code: "BACKEND_UNAVAILABLE" }`.
7. **After an erase.** A successful `api/user/me/erase` also signs the cookie out, so the next page load does not treat the browser as a user who no longer exists.

It does not know which endpoints exist, what their input may be, or who may call them. That is Spring's to decide.

Service readiness is separate: `GET /api/system/status` (public, no cookie or CSRF check, 60 per minute per address) probes Spring's `/actuator/health/readiness` from `BACKEND_URL` and the AI service from `AI_HEALTH_URL`, answering `{ backend, ai }` as `ready`, `unavailable` or `unconfigured`.

## Third-party calls

Browser-safe integrations live under `src/lib/<provider>`. Suitable: the auth provider's browser SDK, an analytics SDK with a public key, an object-storage upload using a Spring-issued pre-signed URL, a realtime session using a Spring-issued ephemeral token.

Not suitable from the browser: AI providers with permanent keys, object storage with access and secret keys, email, payment, or administrative APIs.

Keep provider response shapes inside the provider module and map them into application types before the UI sees them.
