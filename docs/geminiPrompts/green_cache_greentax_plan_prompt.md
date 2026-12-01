# Green Cache + Green Tax Plan

## Plan

1. Prefer recent cached business reads over recomputing or requerying when the data is operationally safe to reuse.
2. Scope cache keys by owner, business, and read surface so cached responses never leak across businesses.
3. Use short TTLs for volatile finance views and longer TTLs for stable reference data.
4. Invalidate or naturally expire caches after writes that materially change analytics, balances, or tax reporting.
5. Treat optional green tax as a first-class finance field, not a loose metadata string.
6. Carry green tax through checkout, transaction persistence, tax breakdowns, analytics, and reporting.
7. Keep green tax separate from state, local, and service tax in all summaries.
8. Present green tax to the user as an explicit opt-in contribution with concrete sustainability outcomes.
9. Validate with focused service tests first, then lint, build, full tests, and deployment verification.

## Prompt

You are working in the Prose Next.js + Firebase codebase.

Implement a greener business-finance flow with these constraints:

- Prefer recent cached reads instead of recomputing or refetching unless the underlying data is too stale for the surface.
- Scope cache keys by owner and business so cached analytics and reporting never cross tenants.
- Keep cache TTLs short for finance-adjacent dashboards, and favor simple in-memory caching already present in the repo.
- Add an optional green tax contribution that is explicit, opt-in, and traceable end-to-end.
- Store green tax in the typed finance schema, persist it in transactions, include it in reporting, and surface it in business analytics.
- Keep green tax reported separately from state, local, and service tax.
- Avoid overengineering. Reuse existing business, finance, and Stripe flows.
- Preserve ownership checks and harden any finance reads or writes that currently rely on implied trust.

Execution requirements:

- Update the relevant TypeScript and Zod schemas.
- Carry green tax through checkout metadata and transaction persistence.
- Use the existing cache utility for business analytics or similar read-heavy business surfaces.
- Add or update focused tests for the new tax behavior and any deterministic analytics logic.
- Run lint, build, and tests after the implementation.

Return a concise summary of what changed, what was validated, and any remaining gaps.