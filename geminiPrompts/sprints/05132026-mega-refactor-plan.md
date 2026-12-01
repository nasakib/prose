# Mega Refactor & Stabilization Plan

**Created:** 2026-05-13
**Author / Agent:** GitHub Copilot via VS Code agent mode
**Workspace:** `C:\Users\natsa\Documents\studio` (Prose — Next.js + Firebase + Genkit)
**Source request:** "Refactor, comment, and optimize entire codebase for seamless human and AI development. Create docs relevant to each developer type. Eliminate race conditions where possible and wise/conventional. Update all docs, create any relevant new docs, implement the PRs from dependabot. Rewrite tests and all relevant files with the new updates. Test, build, then deploy the app once everything passes."

---

## Guiding Principles

The original ask is intentionally broad. To execute it safely (without nuking a live production app), this plan breaks the work into **discrete, reviewable phases** with explicit gates. Each phase:

1. Has a narrow scope and a clear "done" criterion.
2. Ends with a verification step (`tsc`, `lint`, `test`, or `build`) before the next phase starts.
3. Is committed (or at minimum staged) separately so changes are reversible.
4. Defers production deploy to an explicit human go/no-go.

**Operational guardrails (will not be bypassed):**
- No `git push --force`, no `git reset --hard` against shared branches.
- No `firebase deploy --force`, no skipping of pre-deploy checks.
- No mass deletion of "unknown" files — anything ambiguous is left in place and flagged.
- Dependabot major-version bumps are evaluated individually, not auto-merged.
- Production deploy requires explicit user approval after staging/preview validation.

---

## Phase 0 — Context Acquisition (read-only)

**Goal:** Build a current-state snapshot without writing code.

Tasks:
- Inventory `docs/` (architecture, blueprint, dev/deployment, AI context, shared layers, styling, prose plan).
- Inventory `geminiPrompts/sprints/` for in-flight work (Sprint 6 = `05132026.md` is the active sprint).
- Read repo memory files: `actor-auth.md`, `messaging-ai.md`, `next-build-notes.md`, `social-barrels.md`, `studio-tooling.md`.
- Inventory top-level configs: `next.config.js`, `firebase.json`, `firestore.rules`, `firestore.indexes.json`, `tsconfig.json`, `vitest.config.ts`, `package.json`, `functions/package.json`.
- Inventory `src/` layout: `app/`, `features/`, `components/`, `lib/`, `services/`, `shared/`, `ai/`.
- List open Dependabot PRs via `gh pr list` (if `gh` is available) or via API.

**Output:** `geminiPrompts/sprints/05132026-context-snapshot.md` with: stack summary, active sprint status, doc index, dependency-update queue, and known risks.

**Gate:** snapshot produced; no code modified.

---

## Phase 1 — Health Check (no refactor)

**Goal:** Establish a green baseline before changing anything.

Tasks:
- `npm install` (root) — record any peer-dep warnings.
- `cd functions && npm install`.
- `npx tsc --noEmit` (root + functions).
- `npm run lint` — capture failures, do NOT auto-fix yet.
- `npm test` (vitest) — capture failures.
- `npm run build` — capture failures.

**Output:** `geminiPrompts/sprints/05132026-baseline.md` with raw exit codes + summarized failures.

**Gate:** Baseline recorded. If anything is red, Phase 2 starts with fixing it (not with new work).

---

## Phase 2 — Baseline Fixes (only what's broken today)

**Goal:** Get to green on the existing code, no scope expansion.

Tasks:
- Fix any TS errors surfaced in Phase 1.
- Fix any lint errors that block CI (warnings deferred).
- Fix any failing tests caused by stale snapshots / drift, not by intentional behavior changes.
- Fix the build if broken.

**Gate:** `tsc`, `lint`, `test`, `build` all pass locally. Commit: `chore: restore green baseline`.

---

## Phase 3 — Dependabot Triage

**Goal:** Apply safe dependency updates; document the rest.

Procedure for each open Dependabot PR (or each entry in `npm outdated`):
1. **Patch / minor, no API surface change** → apply, run `tsc + test + build`, commit per PR (or grouped by ecosystem).
2. **Minor with deprecations** → apply, fix call sites, run full suite.
3. **Major** → DO NOT apply automatically. Add an entry to `docs/DEPENDENCY-UPGRADES.md` with: current version, target version, breaking changes summary (from changelog), estimated migration effort, recommendation.

Scope split:
- Root `package.json` (Next.js app).
- `functions/package.json` (Cloud Functions).

**Gate:** All "safe" updates merged with green checks; majors documented but unmerged.

---

## Phase 4 — Documentation Pass

**Goal:** Make the repo navigable for both human and AI developers without changing code.

Files to create / update:
- **`docs/ARCHITECTURE.md`** *(new or rewrite)* — high-level diagram (text), module boundaries (`app` / `features` / `services` / `lib` / `shared` / `ai` / `functions`), data flow (client ↔ server actions ↔ Firestore ↔ Functions ↔ Genkit).
- **`docs/CONTRIBUTING.md`** *(human devs)* — local setup, env vars, scripts cheat-sheet, branch strategy, commit conventions, how to run emulators.
- **`docs/AI_CONTRIBUTING.md`** *(AI devs / agents)* — file boundaries, what NOT to touch, how to find a feature (barrels, naming), how server actions are organized, how to add a Genkit flow, how race conditions are handled (transactions / idempotency keys), test conventions.
- **`docs/RACE-CONDITIONS.md`** *(new)* — catalog of known concurrency hotspots (status updates, presence, ledger, follow/unfollow, notifications fan-out) and the chosen mitigation per spot.
- **`README.md`** — trim to: what it is, quickstart, link to the docs above.
- **`AGENTS.md`** *(repo root, optional)* — pointer for AI tooling that prefers this convention; redirects to `docs/AI_CONTRIBUTING.md`.
- Refresh `docs/AI_CONTEXT.md`, `docs/DEVELOPMENT.md`, `docs/DEPLOYMENT.md`, `docs/blueprint.md` only where they are factually wrong; do not rewrite for style.

**Rule:** Docs describe the code that exists *after* Phase 3, not aspirational state.

**Gate:** Docs reviewed; commit `docs: reorganize for human + AI contributors`.

---

## Phase 5 — Targeted Race-Condition Hardening

**Goal:** Fix concrete races, not "all of them everywhere."

Audit targets (in priority order):
1. **Status / presence writes** (`cleanup-expired-statuses` function + client writers) — confirm idempotency + TTL handling.
2. **Follow / unfollow + mutual-follower computation** (relevant to active Sprint 6 calendar-buddies work).
3. **Notification fan-out** (bell + dropdown unification per Sprint 6) — ensure dedup keys, no double-write.
4. **Ledger / economy writes** — must be transactional (`runTransaction`) with monotonic balance invariants.
5. **Plan / event RSVP & buddy invites** — single transaction per state change.

For each: read the code, decide between `runTransaction`, idempotency token on doc id, or "accept eventual consistency + dedup on read." Document the choice in `docs/RACE-CONDITIONS.md`.

**Out of scope:** Rewriting code that is already correct. No speculative locking.

**Gate:** Each fix has a test (unit or emulator-based) demonstrating the prior race or the new invariant. `npm test` green. Commit per hotspot.

---

## Phase 6 — Targeted Refactor & Comments

**Goal:** Improve readability where it pays off, NOT a global rewrite.

Scope rules:
- Touch a file only if (a) Phase 5 changed it, (b) Sprint 6 changes it, or (c) it is in the top ~20 files by `git log` churn (highest-risk readability targets).
- Allowed edits: rename for clarity, extract obvious helper, add JSDoc on exported APIs, add `// WHY:` comments on non-obvious branches.
- Forbidden: changing public function signatures used outside the file without updating call sites + tests in the same commit; reformatting whole files; adding type annotations to untouched code.

**Gate:** `tsc + test + build` green. Commit `refactor: clarify hotspots without behavior change`.

---

## Phase 7 — Test Updates

**Goal:** Tests reflect the new behavior, not "rewrite all tests."

Tasks:
- Update tests broken by Phases 2–6.
- Add tests for: each race-condition fix in Phase 5; the Sprint 6 mutual-follower buddies logic; the unified notification bell.
- Do NOT delete passing tests. Do NOT rewrite test style globally.

**Gate:** `npm test` green; coverage on touched files not lower than before.

---

## Phase 8 — Sprint 6 Implementation

**Goal:** Land the in-flight sprint described in `geminiPrompts/sprints/05132026.md` (verification button, sidebar consolidation, calendar buddies mutual-follower fix, Local Pulse page, unified notification bell).

This phase follows the sprint doc exactly; it is listed here so the mega-plan accounts for it rather than colliding with it.

**Gate:** Sprint 6 acceptance criteria met; `tsc + test + build` green.

---

## Phase 9 — Build & Preview Deploy

Tasks:
- `npm run build` (root) — must succeed clean.
- `cd functions && npm run build` — must succeed clean.
- Deploy to a **preview / staging channel** (`firebase hosting:channel:deploy preview-mega-refactor` or App Hosting preview) — never directly to live.
- Smoke-test: auth, profile load, feed, post create, notification, calendar buddies.

**Gate:** Preview URL handed to user for sign-off.

---

## Phase 10 — Production Deploy (HUMAN GATE)

**Will not run without explicit user approval in the conversation.**

On approval:
- Tag release: `git tag refactor-2026-05-13`.
- Deploy via the project's normal pipeline (App Hosting / `firebase deploy`).
- Watch logs for 10 minutes via `fetch-logs.js` / `scripts/get-logs.cjs`.
- Roll back if error rate spikes.

---

## Out of Scope (explicitly)

- Schema migrations in Firestore / Data Connect beyond what Sprint 6 already implies.
- New features not already in `geminiPrompts/sprints/`.
- Visual redesigns beyond Sprint 6's "Local Pulse" page.
- Switching frameworks, ORMs, or auth providers.
- "Optimize the entire codebase" interpreted as a global rewrite — see Phase 6 scope rules.

---

## Tooling / Model Notes

- **Model / agent in use:** GitHub Copilot in VS Code agent mode.
- **Surface:** GitHub Copilot agent mode in VS Code on Windows / PowerShell 5.1.
- **Custom skills available:** `agent-customization`, `get-search-view-results`, `project-setup-info-local`.
- **Repo memory available:** `actor-auth.md`, `messaging-ai.md`, `next-build-notes.md`, `social-barrels.md`, `studio-tooling.md`.
- **Build commands (assumed; verified in Phase 0):** `npm run lint`, `npm test`, `npm run build`, `firebase emulators:start`.
- **Per-phase commits** keep the diff reviewable and reversible. The agent will NOT squash or force-push.

---

## Execution Tracker

| Phase | Status | Commit / Notes |
|-------|--------|----------------|
| 0 — Context snapshot | pending | |
| 1 — Health check | pending | |
| 2 — Baseline fixes | pending | |
| 3 — Dependabot triage | pending | |
| 4 — Documentation | pending | |
| 5 — Race-condition fixes | pending | |
| 6 — Targeted refactor | pending | |
| 7 — Test updates | pending | |
| 8 — Sprint 6 | pending | |
| 9 — Preview deploy | pending | |
| 10 — Prod deploy | **blocked on user approval** | |
