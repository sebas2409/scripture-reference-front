# AGENTS.md

## Project overview

Scripture Reference is a TanStack Start web application for reading bundled scripture chapters and discovering related passages. The current primary flow is:

1. Open the library at `/`.
2. Choose a volume and book.
3. Choose a chapter.
4. Read the chapter.
5. Select a phrase to run semantic search, or use a verse action to request cross-references.

The frontend owns routing, server-rendered page composition, the bundled scripture reader, interaction state, and presentation of search and cross-reference results. An external Python API owns semantic search and cross-reference generation. Treat that service as an external dependency: inspect and change only the frontend client boundary in this repository. Do not inspect its implementation from this project.

Important product constraints:

- Preserve scripture text exactly as supplied in `src/data/scriptures.json` or returned by the API.
- Present scripture and references respectfully and neutrally. Do not add doctrinal interpretation.
- Keep reading quality, accessibility, responsive behavior, and content hierarchy ahead of decorative effects.
- Preserve existing routes and API behavior unless a task explicitly authorizes a behavioral change.
- The current library IDs are not all aligned with the bundled data. Establish a test baseline before changing navigation or mappings.

## Technology stack

Versions below are resolved from the current lockfile/install unless noted otherwise.

- Runtime and package manager: Bun 1.3.13, with `bun.lock`
- Framework: TanStack Start 1.168.11
- Routing: TanStack Router 1.170.8, file-based routes and generated route tree
- Server-state management: TanStack Query 5.100.14 with SSR integration
- React: React and React DOM 19.2.6
- Language: TypeScript 6.0.3 with strict compiler settings
- Styling: Tailwind CSS 4.3.0 through `@tailwindcss/vite`; minimal global CSS
- Build tooling: Vite 8.0.14 and Nitro using the default `node-server` production preset
- Icons: `lucide-react` 0.545.0 is installed, although current screens mostly use inline SVGs
- Unit/component test tooling: Vitest 4.1.7, jsdom 28.1.0, Testing Library React 16.3.2, and Testing Library DOM 10.4.1
- Linting and formatting: ESLint 9 with `@tanstack/eslint-config`; Prettier 3.8.1
- Component library: none
- Runtime validation library: none; server-function input validators are handwritten
- Animation library: none

TanStack Form, Table, DB, and Store are not direct application dependencies. Do not assume they are available. Transitive packages in `bun.lock` are not approved application dependencies.

The application is hybrid/SSR: TanStack Start renders route content on the server, hydrates React on the client, and exposes `createServerFn` calls as typed RPC boundaries. Chapter data is loaded by route loaders through server functions. Search and cross-reference requests are initiated by client interactions and executed by server functions.

## Repository map

- `src/routes/__root.tsx`: root HTML shell, global metadata, stylesheet registration, and development tools.
- `src/routes/index.tsx`: library/home route.
- `src/routes/scriptures/$book/index.tsx`: book route and chapter picker.
- `src/routes/scriptures/$book/$chapter/index.tsx`: chapter loader, chapter error boundary, and study-page entry.
- `src/components/StudyPage.tsx`: reading-page shell and local selection state.
- `src/components/ScriptureReader.tsx`: verse rendering, text-selection popup, and verse cross-reference action.
- `src/components/Sidebar.tsx`: search and cross-reference queries plus result presentation.
- `src/server/data.ts`: server functions that read the bundled scripture JSON for books and chapters.
- `src/server/scriptures.ts`: the only external API client boundary; includes request types and response types.
- `src/integrations/tanstack-query/`: QueryClient creation, SSR integration support, and query devtools.
- `src/types/scripture.ts`: shared scripture target type, labels, and library navigation data.
- `src/data/scriptures.json`: bundled scripture source data. Do not rewrite, normalize, or reformat it incidentally.
- `src/styles.css`: Tailwind import and current global CSS. Put future global tokens and base styles here unless the styling architecture is deliberately split.
- `src/router.tsx`: router creation, preload behavior, scroll restoration, and Query SSR integration.
- `src/routeTree.gen.ts`: generated file. Never edit manually.
- `public/`: starter favicon, icons, manifest, and robots file.
- `vite.config.ts`: Vite, TanStack Start, Nitro, Tailwind, React, and development-tool plugins.
- `package.json`, `bun.lock`: scripts and dependency source of truth.
- `tsconfig.json`: strict TypeScript and path aliases (`#/` and `@/`).
- `eslint.config.js`, `prettier.config.js`: lint and formatting configuration.
- `README.md`: project-level setup and product notes; some version statements are stale, so verify against installed dependencies.

There are currently no `features/`, `hooks/`, `components/ui/`, schema, unit-test, component-test, or end-to-end-test directories. Add them only when the work benefits from the boundary, then follow the conventions below.

## Development commands

Run commands from the repository root.

| Task                          | Command                                 | Status on 2026-07-13                                                                                |
| ----------------------------- | --------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Install exactly from lockfile | `bun install --frozen-lockfile`         | Verified: passes                                                                                    |
| Start development server      | `bun run dev`                           | Verified: serves at `http://localhost:3000`                                                         |
| Lint                          | `bun run lint`                          | Verified: passes                                                                                    |
| Check formatting              | `bun run check`                         | Verified: fails; it scans untracked `.agents` files and also reports tracked formatting issues      |
| Format and autofix            | `bun run format`                        | Present but not verified because it mutates the repository                                          |
| Type-check                    | `bun run tsc --noEmit`                  | Recommended because no package script exists; verified: passes                                      |
| Run unit tests                | `bun run test`                          | Present and verified: fails because no tests exist; Vitest also reports a React/Vite teardown error |
| Run component tests           | `bun run test -- <component-test-file>` | Recommended; no component tests or distinct script exist                                            |
| Run end-to-end tests          | No command exists                       | Recommended to add with an approved browser test tool before major interaction refactors            |
| Production build              | `bun run build`                         | Verified: passes and emits `.output/` using Nitro `node-server`                                     |
| Preview production build      | `bun run preview`                       | Verified: serves the built SSR app (sandbox required local bind approval)                           |

Do not report the repository as fully green while the formatting and test commands fail. If new tests are added, make `bun run test` pass with no-file behavior handled intentionally.

## Environment configuration

- `PYTHON_API_URL` is the only frontend environment variable currently read.
- It is read with `process.env` in `src/server/scriptures.ts`, so it is server-only and must not be exposed through a `VITE_` public variable.
- It must contain the API base including the `/api` segment expected by the current client.
- The current development fallback is `http://127.0.0.1:8000/api`.
- The frontend development server uses port `3000`.
- No `.env.example` currently exists. If environment documentation is added later, use placeholder local values only.
- Never commit credentials, tokens, private hostnames, or real production secrets. Keep `.env` and `*.local` files untracked.
- Do not hard-code a production API URL in source. Prefer an explicitly configured server environment value and fail clearly when production configuration is missing.

## Architecture conventions

### Routes and components

- Add routes under `src/routes/` using TanStack Router file-route conventions. Let the router generator update `src/routeTree.gen.ts`.
- Route files should own URL parsing, route loaders, route-level pending/error behavior, and page composition.
- Keep reusable, application-wide components in `src/components/`. Put general visual primitives in `src/components/ui/` once more than one screen uses them.
- For a feature that grows beyond a route and one component, create `src/features/<feature>/` and colocate its components, hooks, query options, and feature-only types. Do not create empty architecture folders.
- Keep components focused. Split a component when it mixes remote data orchestration, substantial state, and multiple independent presentation regions, or when focused testing becomes difficult. `Sidebar.tsx` is a current candidate for feature-level separation.
- Use `lucide-react` for standard icons already available in the dependency rather than adding inline SVG duplicates.

### Data, API, and types

- Keep bundled scripture lookup server functions in `src/server/data.ts` or a deliberately split module under `src/server/`.
- Keep all external API calls in `src/server/scriptures.ts` or a focused module under `src/server/`; components must not call the external service directly.
- Preserve the external paths, methods, request fields, and response fields unless the API contract change is explicitly authorized.
- Keep shared domain types in `src/types/`. Keep component props local when they are not shared.
- Avoid duplicate request and response types. Export the canonical frontend types from the integration boundary.
- Server-function inputs require runtime validation. Handwritten validators are acceptable for simple shapes; use a schema library only after evaluating dependency cost.
- Type assertions on `response.json()` are not runtime validation. For external responses, add validation next to the client boundary when reliability work is in scope; reject malformed data with a user-safe error.
- Encode dynamic URL path segments and do not infer response fields that the frontend has not confirmed.

### State and utilities

- Prefer route search parameters for shareable state such as a submitted semantic query, selected result, or active reading location when product behavior explicitly adopts URL state.
- Keep ephemeral presentation state local. Create a hook only when it encapsulates reusable stateful behavior or isolates complex effects.
- Put pure shared helpers in a focused `src/lib/` or `src/utils/` module only when reuse exists. Do not accumulate unrelated helpers.
- Remove dead exports and unused code when encountered in the scoped files, but do not perform unrelated cleanup during a narrow change.

### Styling

- Define visual tokens as CSS custom properties in `src/styles.css`; expose them to Tailwind consistently rather than repeating raw colors and dimensions.
- Keep global resets, document typography, focus treatment, reduced-motion rules, and page background in `src/styles.css`.
- Use component variants or reusable primitives when Tailwind class combinations repeat with the same semantic role.
- Avoid arbitrary values unless they represent a deliberate content measure or layout constraint.
- Preserve stable sizes for toolbars, icon buttons, chapter tiles, and feedback regions so loading and hover states do not shift layout.

### Adding features safely

1. Confirm the existing route, server-function, and response behavior.
2. Establish or extend tests around behavior before a substantial refactor.
3. Keep the external API boundary centralized.
4. Implement the smallest coherent vertical slice.
5. Validate loading, empty, no-result, error, success, keyboard, mobile, and wide-screen states.
6. Run lint, type-check, relevant tests, and production build; report exact outcomes.

## TanStack Query conventions

- Use stable array keys ordered from general to specific, for example `['crossReferences', book, chapter, verse]`.
- Define key factories/query options next to a feature once a key is reused. The current cross-reference key is inline in `Sidebar.tsx`; do not duplicate it elsewhere.
- Keep query functions at the external integration or feature-query boundary, not inside presentational result components.
- Cache ownership belongs to the QueryClient. Do not mirror server data into component state without a clear editing requirement.
- The existing cross-reference query has a 10-minute `staleTime`. Preserve it unless measurements or product requirements justify a change.
- The current free-text search uses `useMutation`, so repeated searches are not cached. If search becomes a normal idempotent query, prefer `useQuery` with a normalized query in the key and `enabled` gating; treat that as a behavior change and test it.
- Query retry behavior is currently inherited from the default QueryClient. Set explicit retry rules at query/client level before relying on particular failure behavior; avoid retrying validation errors or known non-retryable 4xx responses.
- Surface errors in a user-safe, accessible message and retain diagnostics for development without exposing sensitive server detail.
- Pass an `AbortSignal` through the query/server-function/fetch path when supported for replaceable searches. Current external fetches do not configure cancellation or timeout.
- Debounce only typed, incremental search. A submitted selection action does not need debounce, but duplicate submissions should be controlled.
- Invalidate queries after a successful operation only when that operation makes cached data stale. The current API calls are read-only, so routine invalidation is unnecessary.
- Use direct cache updates only when the client has an authoritative result matching the cached shape. Do not invent optimistic scripture or reference data.

## UI and design principles

The redesign should feel distinctive, modern, calm but not plain, immersive without distraction, and respectful of scripture. It should support long reading sessions on mobile and desktop.

- Build the visual identity around typography, reading rhythm, content hierarchy, and restrained contextual detail.
- Treat scripture text as the primary content. Use a readable serif selected deliberately for long-form reading and a complementary interface face.
- Use comfortable line height and a bounded reading measure; adapt font size and spacing by breakpoint without scaling type directly with viewport width.
- Create reusable tokens and primitives for color, type, spacing, radius, border, shadow, focus, and motion.
- Make search, reading, references, and feedback visually distinct while keeping them part of one system.
- Design all states: landing, loading, empty, no results, error, success, selected, hover, focus, and disabled.
- Prefer a strong light theme first. Add dark mode only when both reading contrast and every state are intentionally designed and tested.
- Keep motion subtle and purposeful: state continuity, result arrival, and control feedback. Scripture text should remain stable.
- Use visual assets or textures only when they support the chosen concept and remain quiet behind text.
- Keep cards at 8px radius or less unless an approved design system specifies otherwise.

Avoid generic dashboard layouts, nested cards, excessive glassmorphism, excessive gradients, one-note palettes, weak contrast, tiny body text, dense result cards, random decorative colors, heavy shadows, distracting animation, oversized decoration that competes with scripture, repeated hard-coded Tailwind recipes, and one-off styles without tokens.

## Accessibility rules

Target WCAG 2.2 AA.

- Use semantic landmarks: one clear `main`, appropriate `header`/`nav`/`aside`, and ordered headings.
- Use native links and buttons. Every icon-only control needs an accessible name independent of `title` alone.
- All functionality must be keyboard accessible. Selection-based search requires an equivalent keyboard/touch path.
- Provide visible, high-contrast `:focus-visible` styles. Do not hide focus indicators.
- Associate every form control with a visible or programmatic label and provide clear instructions outside placeholder text.
- Announce loading and result changes with appropriate live-region semantics without excessive interruption.
- Errors must be understandable, screen-reader discoverable, and connected to invalid fields when applicable.
- Meet at least 4.5:1 contrast for normal text and 3:1 for large text and meaningful UI boundaries.
- Honor `prefers-reduced-motion` and avoid motion required to understand or operate the interface.
- Make targets at least 24 by 24 CSS pixels; prefer 44 by 44 for primary touch actions.
- Support responsive text, 200% zoom, long references, and narrow screens without clipping or horizontal loss.
- Never use color alone to communicate relevance, error, selected state, or result category.
- Decorative SVGs must be hidden from assistive technology; meaningful graphics need accessible text alternatives.
- Test keyboard order, focus visibility, screen-reader names, contrast, mobile reflow, and reduced motion after UI changes.

## Coding standards

- Keep TypeScript strict. Do not weaken `strict`, unused checks, or side-effect checks to make a change compile.
- Use `PascalCase` for React components and exported types, `camelCase` for functions/variables, and descriptive boolean prefixes such as `is`, `has`, or `can`.
- Prefer named components and small pure rendering helpers. Avoid effects for values derivable during render.
- Include every true effect dependency. Stabilize callbacks or restructure logic rather than suppressing lint rules.
- Validate untrusted input at server-function and external-response boundaries.
- Handle loading, empty, no-result, and failure states explicitly. Do not display raw server internals to users.
- Add focused tests for pure mapping/validation logic, component interaction states, route loaders/errors, and critical reading/search flows.
- Use Prettier and ESLint as configured. Do not run repository-wide autofix when unrelated user files are dirty.
- Add a dependency only when existing React, TanStack, Tailwind, platform, or installed icon capabilities cannot reasonably solve the problem. Explain bundle, maintenance, and accessibility cost.
- Remove imports/components made unused by the scoped change. Do not remove unrelated code speculatively.
- Preserve API compatibility and route compatibility unless explicitly authorized, and call out intentional behavior changes.

## Safety rules

- Preserve existing behavior unless explicitly instructed otherwise.
- Do not inspect or modify the external Python API project.
- Do not modify the external API contract.
- Do not fabricate API response fields.
- Do not change Qdrant, embedding logic, or scripture source data.
- Do not modify scripture text or add doctrinal interpretations to the UI.
- Do not expose environment secrets or make server-only values public.
- Do not hard-code production URLs.
- Do not silently change search semantics, limits, ranking presentation, or caching.
- Do not add a large UI library without evaluating the existing stack and migration cost.
- Do not replace working components solely for aesthetics without preserving behavior and tests.
- Respect uncommitted user changes. Never revert or overwrite work you did not create.
- Establish a test baseline before major refactors.
- Run relevant validation commands after changes and report failures accurately.
- State clearly when an API state, browser behavior, accessibility behavior, or command cannot be validated.
