# Candidate Decisions & Notes

Please use this file to briefly outline your technical choices and the rationale behind them.

## 1. State Management & Architecture
*Why did you structure your state the way you did? Which patterns did you choose for handling the flaky API requests, loading states, and error handling?*

I used local React state in `App` because the page has a single data domain (product list query + response), and introducing a global store would add unnecessary complexity for this assignment.

- Query state: `searchInput`, debounced `search`, `category`, and `page`.
- Response state: `products`, `total`, `totalPages`.
- Request lifecycle state: `isLoading`, `isRefreshing`, `error`, and `retryCount`.

I kept the UI modular by extracting focused presentational components:
- `ProductFilters` (search + category)
- `ResultsMeta` (result count + refresh indicator)
- `Pagination` (navigation controls)
- `ErrorPanel` / `EmptyResultsPanel` (status UIs)

For flaky API handling:
- Debounced search to avoid excessive requests on every keypress.
- Explicit error UI with retry action.
- Distinct first-load spinner vs. background refresh indicator.
- Stale response protection via incrementing `requestId` so older requests do not overwrite newer state.
- Pagination guard: the API can clamp pages after filtering/search; the UI syncs `page` to `response.page` to avoid displaying invalid "Page X of Y".

For filtering:
- Categories are derived from the dataset (`api.getCategories`) instead of hardcoding options, so the UI can’t drift from the underlying data.

Additional notes:
- A deeper “old vs new API” write-up is captured in `mdx/API_CHANGES.mdx`.

For accessibility:
- Used semantic regions (`header`, `main`, `nav`) and `aria-live` for error/status messaging.
- Avoided `display: none` labels in favor of `sr-only` so assistive tech can still announce the control purpose.
- Added `aria-busy` on the product list while loading.

## 2. Trade-offs and Omissions
*What did you intentionally leave out given the constraints of a take-home assignment? If you had more time, what would you prioritize next?*

Intentional trade-offs:
- Kept data-fetching in `App` for speed; with more time I would extract it into a `useProducts()` hook (with AbortController) and add tests around it.
- Did not add automated test coverage (unit/integration) due to assignment time constraints.
- Implemented manual retry only (no exponential backoff / automatic retry queue).

If I had more time, priority order would be:
1. Add tests for retry flow, stale request guard, pagination boundaries, and filter/search interactions.
2. Add URL query-param sync for shareable state and better browser navigation.
3. Improve perceived performance further with cancellable requests (AbortController), prefetching next page, and an image optimization strategy.

## 3. AI Usage
*How did you utilize AI tools (ChatGPT, Copilot, Cursor, etc.) during this assignment? Provide a brief summary of how they assisted you.*

I used AI assistance as a development copilot for:
- Reviewing implementation against requirement checklist.
- Proposing state-model structure for flaky request handling.
- Drafting and refining styles for the product card to align with the provided design reference.

All generated suggestions were manually reviewed, adapted, and verified through lint/build checks.

## 4. Edge Cases Identified
*Did you notice any edge cases or bugs that you didn't have time to fix? Please list them here.*

- If backend delay is very long, users may trigger rapid control changes; stale-response guard prevents state corruption, but cancellable requests (AbortController) would be better with a real API.
- Search debounce is fixed duration; ideal behavior may vary by device/network and could be adaptive.
- Mock prices are random at module-init; while stable in-session, they change between refreshes because the dataset is generated dynamically.
- Category list is stable per session (derived from mock data). If categories were truly server-driven, I’d fetch/filter options from the backend and handle that request’s loading/error state too.
