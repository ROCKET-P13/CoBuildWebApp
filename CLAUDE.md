# CoBuild — Web App

The React frontend for CoBuild. **Product vision, roadmap, and working agreements live in `../CLAUDE.md`**; API conventions (error shape, status codes, pagination) live in `../CoBuild/CLAUDE.md`. Most features are a vertical slice across both repos — build the backend and frontend together.

## Stack

React 19 + TypeScript + Vite · TanStack Router (code-based routes) · TanStack Query · Zustand · Tailwind v4 · Auth0 (`@auth0/auth0-react`) · axios · dayjs · lodash · lucide-react.

## Structure

```
src/
  AppRouter.tsx            all routes (code-based, createRoute)
  Common/routes.ts         Routes constants — FULL paths used for navigation
  API/                     <Resource>API classes wrapping APIClient (one per backend resource)
  hooks/queries/           useGet<X>Query — React Query reads
  hooks/mutations/         use<Verb><X>Mutation — React Query writes
  hooks/use<X>API.ts       memoized API instance + query keys for a resource (see useProjectsAPI.ts)
  types/                   API request/response types (mirror backend responses exactly)
  stores/                  Zustand stores (UI state, multi-step forms)
  Components/<Feature>/    feature pages and components
  Components/ui/           in-house design system (Button, Card, Dialog, Input, Select, Switch, Tabs, Avatar, ...)
  Auth/RequireAuth.tsx     gate for protected routes; ensures /api/users/me has provisioned the user
```

## Conventions

**Data fetching**
- All HTTP goes through `APIClient` (adds the Auth0 bearer token, base `/api`, normalizes errors to `{ status, code?, message }`). Add a method on the resource's `<X>API` class; never call axios directly from components.
- Hooks get the token via `getAccessTokenSilently` and gate queries with `enabled: isAuthenticated && !isAuthLoading`.
- Query keys are hierarchical and defined in one place (e.g. `ProjectQueryKeys.all/list/mine/detail`). Mutations `invalidateQueries` on the resource root and `setQueryData` the detail when the response has it.
- Treat 404 on "get mine" endpoints as `null` (no profile yet), not an error. Don't retry 401/403/404.
- Branch on the API error `code` (e.g. `username_already_taken`, `developer_profile_required`) for user-facing messages, with `message` as fallback.

**Routing** (important gotcha)
- Child routes under the `/dashboard` layout use **relative** paths in `createRoute` (`path: 'projects'`), while `Routes` constants hold the **full** path (`'/dashboard/projects'`) for `navigate`/`<Link>`. A child with `path: '/profile'` resolves to `/dashboard/profile`, so navigating to `'/profile'` breaks.
- Params use `$name` (`'/dashboard/projects/$projectId'`); read with `useParams({ strict: false })`.
- New pages: add a `Routes` constant, a route in `AppRouter.tsx`, and (if top-level) an entry in `DrawerItems` in `DashboardDrawer.tsx`.

**Components & UI**
- Use `Components/ui` primitives before writing new markup; extend them rather than duplicating styles. Compose classes with `mergeTailwindClasses` (clsx + tailwind-merge).
- Use theme tokens (`bg-card`, `text-muted-foreground`, `border-border`, `bg-primary/10`, `text-destructive`) so light/dark both work; add `dark:` variants for any raw palette colors.
- Every data view handles **loading (skeleton/text), error (message + retry), empty (explanation + CTA)** and success.
- `Input` shows a red border for `error` but not the text — render the error message below it (`text-xs text-destructive`).
- `Select.Trigger` displays the raw selected `value`, so use human-readable labels as values and map back (see `Components/Projects/projectStatus.ts`).
- Dialogs: `<Dialog open onClose onExited><DialogContent>…`; reset form state in `onExited`.
- Forms validate client-side with the **same limits as the backend validator**, then still handle server errors.
- Non-component helpers/constants go in `.ts` files (react-refresh lint rule forbids mixing them into component files).

**Types**
- Backend enums arrive as strings; model them as `as const` objects + union types (see `types/Project.ts`). Dates are ISO strings — format with dayjs.

## Code style (enforced by ESLint)

Tabs, single quotes, semicolons, `space-before-function-paren: always` (`method () {}`), operator-linebreak before, max line length 180, no nested ternaries, trailing commas in multiline arrays/objects (not imports/functions), import order: external → `@ui/**` → `@/**` → relative, alphabetized, blank line between groups. Use `@/` and `@ui/` path aliases. Named exports for components.

## Commands

```bash
npm run dev            # Vite dev server; proxies /api → http://localhost:5000 (backend)
npx tsc --noEmit -p .  # type-check
npm run lint           # ESLint (src/Components/ui/AutoComplete.tsx has one pre-existing error)
npm run build          # production build
```

Env (`.env`): `VITE_AUTH0_DOMAIN`, `VITE_AUTH0_CLIENT_ID`, `VITE_AUTH0_AUDIENCE`. Never print or commit their values.

There is no test setup yet; if adding one, use Vitest + React Testing Library.

## Verification

After changes, run `npx tsc --noEmit -p .` and `npm run lint` and report results, distinguishing new errors from pre-existing ones. See `../CLAUDE.md` for the shared working agreements.
