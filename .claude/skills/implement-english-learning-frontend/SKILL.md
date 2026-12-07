---
name: implement-english-learning-frontend
description: Implement, extend, refactor, or review the English Learning web frontend built with Next.js App Router, TypeScript, and Mantine, talking to the Spring Boot backend over REST through the shared @englow3/api package (typed client plus TanStack Query). Use for pages, layouts, reusable components, onboarding, exam taking, speaking practice, progress dashboards, forms, API queries and mutations, uploads, loading and skeleton states, Mantine components and theming, authentication-aware UI, Lucide and custom icons, and frontend tests. Trigger it even when the request sounds like a plain task ("add a page for exam results", "why does this flash on load", "where should this component go") and names none of the above, because the placement, loading, and browser-security rules still govern the answer.
---

# English Learning Frontend

Next.js App Router, TypeScript, Mantine, React Hook Form with Zod, and TanStack Query over the typed REST client in `@englow3/api` (`packages/api`, shared with the Expo app). Spring Boot is the only application backend. The browser reaches it through this app's own `/api/backend` route, which adds the session token; the phone calls it directly.

Mantine is the styling system: its components, style props, and CSS Modules. No Tailwind utility classes, and no second component library alongside it. Reach for a Mantine component before writing a CSS rule - a `<div>` carrying `display: flex`, a hand-styled scrollbar, or a hand-built tab strip is a component that was not used.

Build one complete user-facing slice at a time: the route, its components, its API calls, its loading and error states, its tests. Do not scaffold folders that hold nothing.

## Start from repository evidence

1. Read repository instructions - `CLAUDE.md`, `AGENTS.md`, or `README.md`, whichever exists.
2. Inspect `package.json`, the router in use, `tsconfig.json` path aliases, the Mantine theme setup, `packages/api` and its generated types, the auth setup, a neighbouring feature, and its tests.
3. Reuse what is installed. Do not migrate between App Router and Pages Router, do not introduce Tailwind or another component library alongside Mantine, and do not add a state or data-fetching library unless the task requires it.
4. Preserve unrelated user changes.

Read [architecture.md](references/architecture.md) before adding or moving pages, components, hooks, schemas, or loading states. Read [api-integration.md](references/api-integration.md) for every backend call, auth, upload, or third-party integration. Read [exam-flow.md](references/exam-flow.md) when touching exam taking, timers, or answer saving. Read [forms-icons-testing.md](references/forms-icons-testing.md) for forms, icons, accessibility, and tests.

## Classify the work first

- **Route/page** - the route file reads params, loads data, redirects, sets metadata, composes components. Nothing else.
- **Reusable UI** - inside the feature's `components/`: a `views/` file per route that fetches and composes, `blocks/` that render from props and never fetch - every block is its own folder with an `index.tsx`, even a one-file block, and a sub-component is a folder nested inside whatever uses it - and `parts/` only when blocks actually share something. What Mantine does not ship and no feature owns goes to `src/shared`, itself organised as `components/`, `hooks/`, `constants/`.
- **Display constant** - navigation links, tab definitions, labels, editorial copy: a file under the owning feature's `constants/`, or `shared/constants/`, holding the values and the view-shape type declared for them. Never inside a component file.
- **Interactive UI** - add `"use client"` at the smallest boundary that needs state, effects, browser APIs, or handlers.
- **Form** - React Hook Form with a Zod schema and the Zod resolver. Validation independent from rendering.
- **Data** - a query or mutation factory in `packages/api`, typed from `generated/backend.ts` and consumed with `useQuery` / `useMutation`. Never a hand-written type for a response, never a `fetch` to the backend. See "API layer rules" below.
- **Third-party** - browser-safe clients only. Anything needing a secret, costing money, or changing business state goes through Spring.
- **Layout** - a Mantine layout component (`Stack`, `Group`, `Flex`, `Center`, `SimpleGrid`, `Grid`, `Container`), never a `<div>` with flex or grid CSS. Only `Flex` accepts responsive values and a `component` prop.
- **Icon** - `lucide-react`. Only draw an SVG when Lucide has nothing that fits, and then it becomes its own component, placed with what it belongs to - a block, a feature's `parts/`, or `shared/components` if shared across features.

## Loading states

Three rules, applied in this order:

1. **Whole page loading → a `loading.tsx` file** in the route segment. It is the route-level Suspense boundary and renders a page-shaped skeleton.
2. **Part of a page loading → `<Suspense>`** around that part, so the rest of the page renders immediately. Use this when one section is meaningfully slower than the others.
3. **Every loading fallback is a named skeleton component** - `<ExamListSkeleton />`, built from Mantine's `Skeleton`. Never a spinner, never a "Loading..." string, never an empty fragment.

```tsx
// route level - src/app/(learner)/exams/loading.tsx
export default function Loading() {
  return <ExamListSkeleton />;
}

// section level
<Suspense fallback={<ProgressPanelSkeleton />}>
  <ProgressPanel />
</Suspense>;
```

A skeleton mirrors the shape of the content it stands in for, so nothing shifts when the real content arrives. A skeleton that is the wrong size is worse than no skeleton.

Skeletons are for content that is not there yet. A pending button or a saving indicator is not a skeleton case - disable the control and show its own state.

## Design the slice before editing

State briefly:

1. The owning feature and route.
2. Server Component and Client Component boundaries.
3. The endpoints needed - already in `packages/api`, or to be added there - and what the screen shows when a call fails: not found, unavailable, rejected input.
4. Loading, empty, error, unauthorized, and success states - and where the skeleton boundaries sit.
5. Component inputs, callbacks, and what is reusable.
6. Zod validation and server-error mapping when a form is involved.
7. Auth, secret exposure, and idempotency concerns.
8. Whether this slice has a form or a logic-bearing hook - those get unit tests, nothing else does.

## Implement the smallest complete slice

1. Add the endpoint to `packages/api` (regenerate the types if the spec changed, then the factory and its test) before wiring any UI.
2. Build the skeleton alongside the component, not after, named `<Component>Skeleton.tsx`.
3. Implement reusable components, then compose them in the route.
4. Represent loading, empty, error, validation, disabled, and success states explicitly.
5. Keep secrets and permanent provider credentials out of the browser.
6. Add unit tests for forms and for hooks holding time, persistence, retry, or multi-step state; otherwise rely on end-to-end coverage.
7. Run the formatter, linter, type checker, and relevant tests - those of `@englow3/api` too when it changed.

## API layer rules

Three rules keep the backend contract in one place. They are non-negotiable for new code. Each lists the exceptions that exist in the codebase today and the places that still break it; the deviations are follow-ups to fix, not patterns to copy.

### 1. No hand-written wrapper function per endpoint

**Rule.** An endpoint is called through the typed client (`api.GET` / `POST` / `PUT` / `DELETE`) inside the `<module>Queries` and `<module>Mutations` factories in `packages/api/src/<module>.ts`. Apps consume the factories with `useQuery` / `useMutation` (or `queryClient.fetchQuery` outside React). Nothing under `apps/` calls `api.GET(...)` itself, and nothing exports a `getExam(id)`-style function per endpoint.

**Why.** The factory is the one place where an endpoint's path, params, body, error mapping, query key and cache behaviour are written, typed against the spec and tested - once, for web and mobile. A wrapper per endpoint forks that: a second copy with its own key, no cancellation signal, no `ApiError`, no test, free to drift between the two apps.

**Exceptions.** None for app code. A private helper that a factory's own `queryFn` calls (`readWall` in `friendship.ts`) is part of the factory as long as it is not exported.

**Known deviation to fix.** `readTutorDataPage` in `packages/api/src/tutor.ts` is an exported per-endpoint function (called by `TutorDataControls`), because the data export reads page after page until `hasMore` is false. Make it a `tutorQueries` factory read with `queryClient.fetchQuery` and `gcTime: 0`.

### 2. Data types come only from `packages/api/src/generated/backend.ts`

**Rule.** The type of anything the backend sends or accepts is `components["schemas"][...]` or `paths[...]` from the generated file, reached through the types `@englow3/api` exports. Types derived from it are fine, and are built in `packages/api`: an alias, `Omit` / `With<T, {...}>` to narrow a plain `string` to its fixed set or to allow `null` where the spec is loose (with a comment saying why), a `const` object for a fixed set. Apps import those, and aliasing them (`type FriendItem = Friend`) is fine. No hand-declared copy of an API shape, and no `as` onto a hand-written interface.

**Why.** A hand-declared shape is a second source of truth: when Spring changes, the compiler cannot tell you. A type derived from the spec turns a backend change into a compile error in the module that reads it, and the file regenerates (`pnpm --filter @englow3/api generate`).

**Exceptions.** Types that are not API shapes: view models and component props, Zod-inferred form values, the payloads of this app's own routes (`/api/auth/*`), Supabase and other SDK types.

**Known deviations to fix.**

- `packages/contracts/src/index.ts` (`@englow3/contracts`) hand-declares `SectionSitting`, `SectionState`, `SubmittedAnswer`, `RecordingTicket`, `GradingReview` and `PageResult`, and the exam-sitting and grading screens of both apps import them from there, although `@englow3/api` already derives `SectionSitting`, `SectionState`, `RecordingTicket` (`exam.ts`) and `Grading` (`grading.ts`) from the spec. Type the package's logic (draft writer, grading report, stable audio) on the `@englow3/api` types and delete the copies.
- `TutorEvent` in `apps/web/src/features/ai-tutor/hooks/tutorStream.ts` - the tutor's stream frames, hand-declared and cast from `JSON.parse`, because the spec does not describe the stream. Give the frame a type in `packages/api`.
- `TutorDataPage` in `packages/api/src/tutor.ts` - a hand-declared copy of the generated `TutorDataPageResult` (it goes with `readTutorDataPage`). Derive it with `With<>`.
- The authoring editor model - `AuthoringDocument`, `Metadata`, `Entry`, `ExamSection` and the rest in `apps/web/src/features/content/types/authoring.ts` and `apps/mobile/src/features/content/types.ts`: a loosened, hand-declared merge of the three kinds' `SaveAuthoringRequest` shapes. Derive it from `SaveAuthoring` / `Authoring`, loosening only what a draft may lack.

### 3. Components do not call `fetch` directly

**Rule.** A component, view, block, hook or mobile screen does not call `fetch` (or `expo/fetch`, XHR, axios) to reach the backend. It uses a factory from `@englow3/api` with `useQuery` / `useMutation`.

**Why.** A `fetch` in a component bypasses what the client does for every call: the base URL (the proxy on the web, Spring on the phone), the CSRF header, the token, `ApiError` mapping, the pending and outage tracking behind the slow-backend notice and the recovery, deadlines, the query cache and invalidation. It also cannot be tested without mocking global `fetch`.

**Exceptions** - two, both narrow:

- **A presigned storage upload.** The `PUT` of bytes to an `uploadUrl` that a typed endpoint has just handed out is addressed to object storage, not to our API: no cookie, token or CSRF header may be sent there, and the bytes must not pass through a Vercel function. It is a plain `fetch`, in a helper outside any component - the web's `uploadExamMedia` in `features/content/api/examMedia.ts`, the phone's `uploadToSignedUrl` in `lib/upload.ts`. The "start" and "complete" calls around it stay factory mutations.
- **This app's own routes**, which are not backend data: `/api/auth/*` (through `features/auth/api/authClient.ts`), `/api/performance` (`PerformanceReporter`) and `/api/system/status` (`shared/network/serviceAvailability.ts`). They send `CSRF_HEADER`.

The transport itself is outside the rule, because it is not a caller of any endpoint: the `fetch` handed to `createApiClient` (`lib/api/client.ts`, `lib/api/server.ts`), the proxy (`server/forward.ts`), the health probes (`server/serviceStatus.ts`) and the Supabase SDK's own (`lib/supabase/availability.ts`).

**Known deviations to fix** - not allowed patterns; do not copy them.

- `apps/web/src/features/ai-tutor/hooks/tutorStream.ts` reads the tutor's event stream with `fetch` through `/api/backend`, by hand.
- Presigned `PUT`s written inline instead of in a helper: web `features/exam/components/views/SectionSittingView/index.tsx`, `features/support/components/views/SupportTicketsView/index.tsx` and `features/blog/hooks/useBlogImageUpload.ts`; mobile `src/app/(app)/exams/sections/[attemptId].tsx` (the mobile blog `PostEditor` already uses `uploadToSignedUrl`). The web has no shared helper for this yet (`examMedia.ts` is specific to exam media); add one and move these callers to it.
- `readTutorDataPage` (rule 1).

## Preserve boundaries

- No large feature implementation inside `page.tsx`; route files compose, they do not implement.
- No importing another feature's internal files - go through its `index.ts`, or lift the shared piece out.
- No fetching inside a block; the view owns the data boundary.
- No component split you cannot name with a business noun.
- No component file used in one place that holds no state and is not a client boundary worth paying for - write it where it is used.
- No file name that differs from its export, apart from a block folder's `index.tsx`, which takes the folder's name.
- No `fetch` in a component, no per-endpoint wrapper, no hand-declared API types - the three rules in "API layer rules" below, with their exceptions.
- No comparing a backend enum against a bare string or number - use the const object `@englow3/api` exports (`ExamStatus.PUBLISHED`), and `switch` on it exhaustively.
- No magic number or identifier string in a condition or calculation - name it, in the file if it is used once, in `constants/` if it is shared. A rule the backend owns is read from the query, not copied.
- No `NEXT_PUBLIC_*` variable holding a secret.
- No direct call to PostgreSQL, to object storage with permanent credentials, or to an AI provider with a permanent key.
- No hand-drawn SVG where Lucide has the icon, and no SVG markup pasted inline into a page or feature component.
- No Tailwind utility classes and no CSS-in-JS - style with Mantine props for one-off spacing and colocated CSS Modules for anything reused.
- No `<div>` carrying `display: flex` or `display: grid` - that is `Stack`, `Group`, `Flex`, `Center`, `SimpleGrid`, or `Grid`. Nest two of them for uneven rhythm rather than putting margins back on the children.
- No rebuilding what Mantine already ships, in `shared/components` or inline - `Button`, `Skeleton`, `Modal`, `TextInput`, and equally `ScrollArea` for a styled scrollbar, `Tabs`, `Accordion`, `Tooltip`, `Popover`, `Drawer`, `Stepper`, `Pagination`, `Table`, `Divider`, `Paper`. Wrap or theme it instead; a hand-rolled one is the keyboard handling and ARIA you now own.
- No sub-component sitting beside its parent instead of inside it, and no empty `shared/` subfolder waiting for its first file.
- No duplicated Zod rules inside event handlers.
- No global state for local component or form state.
- No `useEffect` for fetching, deriving state, or resetting a form - effects are for synchronizing with something outside React, and each one started must be cleaned up.
- No `utils` or `helpers` dumping grounds.
- No unit test for a component without a form, and none for a hook that only wraps a query or returns a flag.

## Verify before handing off

Formatting, linting, type checking, regenerated `packages/api/src/generated/backend.ts` committed when the spec changed, `@englow3/api` tests, Zod and form behaviour, component roles and accessible names, no remaining CSS that a Mantine component already expresses, API call and `ApiError` handling, server/client boundaries, every loading and error state rendered, production build and affected end-to-end flows.

Report the behaviour implemented, the boundary decisions made, the checks actually run, and any remaining risk. Do not claim validation that was skipped or failed.
