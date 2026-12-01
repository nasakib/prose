# Prose Production Readiness Execution Prompt

You are refactoring Prose for production readiness, reliability, and maintainability. Execute all steps in order and produce verifiable outcomes.

## Goals
1. Eliminate correctness bugs in credit accounting and social connection transactions.
2. Improve realtime reliability for unstable local network environments.
3. Ensure UI components refresh with minimal latency after key economic/social actions.
4. Keep code modular, testable, and safe to extend.
5. Validate with diagnostics, tests, and deployment checks.

## Implementation Tasks
1. Audit for high-risk paths:
- Follow/unfollow and connection economics.
- Credit purchase and credit consumption flows.
- Realtime listeners and reconnect handling.
- Components that display balances/counters.

2. Refactor transaction integrity:
- Make follow + economics updates atomic in one Firestore transaction.
- Ensure no debit can commit without corresponding connection/ledger writes.
- Preserve idempotency and race safety.

3. Improve realtime resilience:
- Distinguish permission errors from transient transport failures.
- Add bounded retry/backoff for transient listener failures.
- Preserve previously loaded data during reconnect attempts.
- Add optional long-poll client mode controls for unstable local/WSL networks.

4. Improve UX refresh behavior:
- Add component-level refresh after follow/unfollow and profile updates where needed.
- Add live Firestore subscription for business credit display.
- Ensure actor balances update in realtime from snapshot listeners.

5. Maintainability and testability:
- Extract pure helpers for retry policy and transaction routing.
- Add unit tests for helper behavior and routing outcomes.
- Keep API signatures backward compatible unless change is required.

## Validation Checklist
- TypeScript diagnostics: zero new errors.
- Focused tests for new helpers pass.
- No regressions in follow/unfollow flows.
- Credits update accurately in realtime UI.
- Reply thread visualizer supports endpoint traversal (upstream/downstream/prev/next).

## Deployment Steps
1. Run:
- npm ci
- npm run lint
- npm run build
- npx vitest run

2. Deploy:
- firebase deploy --only apphosting --project spotlight-local-4whxz

3. Post-deploy verification:
- Validate sign-in, follow/unfollow, business credit top-up display, and reply traversal UI.
- Capture any runtime logs and remediate immediately.

## Output Requirements
- Summarize exactly what changed and why.
- List file paths modified.
- Report test/build/deploy outcomes with explicit pass/fail.
- If blocked by environment/tooling, provide exact missing tool and exact command needed once available.
