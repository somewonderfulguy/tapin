# Tapin — Order Dashboard Assessment

## Overview

This project is a small React + TypeScript Order Dashboard for venue operators.
It displays a paginated list of orders, supports optimistic status updates, and uses a mocked API layer so the app can be run locally without a backend.

I intentionally focused on component structure, type safety, and data flow rather than heavy UI polish, since the prompt emphasized pragmatic implementation over pixel-perfect styling.

## Tech Stack

- React
- TypeScript
- Vite
- TanStack Query
- MSW
- nuqs

## Running the Project

```bash
pnpm install
pnpm dev:msw
```

This starts the app with MSW enabled so the mocked /api/orders endpoints are available in the browser.

## Approach

I split the solution into a few simple layers:

- `src/api` — API contracts, request helpers, React Query hooks, and MSW handlers
- `src/features/orders` — feature-specific UI for the order dashboard
- `src/components` — shared UI primitives
- `src/hooks` — shared hooks
- `src/utils` — shared utilities such as currency and relative time formatting

The main goal was to keep server-state concerns close to the API layer and keep UI components mostly focused on rendering.

## State Management

I used TanStack Query for server state:

- fetching paginated orders
- caching responses by query key
- handling optimistic status updates
- rolling back to the previous cache state if the PATCH request fails

I used nuqs for the `page` query parameter so pagination state is reflected in the URL instead of duplicated in local component state.

## API / Mocking

The assessment did not require a real backend, so I used MSW to mock the API contract:

- `GET /api/orders?page={n}`
- `PATCH /api/orders/:id`

The PATCH handler updates the in-memory order list and returns the updated order. This keeps the mocked behavior close to the contract while still allowing the UI to exercise optimistic updates.

## Tradeoffs

Because this was intentionally time-boxed, I optimized for the most important parts of the prompt:

- clean component split
- typed API layer
- custom hook for query + mutation logic
- optimistic update + rollback flow
- loading / empty / error states
- simple, readable UI

I kept styling intentionally light and avoided introducing extra abstractions or a UI library.

## What I’d Do With More Time

- add the missing status filter bar and support the `status` query param in the mocked GET handler
- cover the optimistic update flow with a few focused tests
- improve status badge styling and overall visual polish
- refine pagination UX for larger result sets
- add one of the optional Part 3 extensions more fully; the most natural next step here would be Performance, keeping pagination and considering virtualization for very large order lists
