# Prose Business Expansion Execution Prompt

## Mission
Implement and harden the full business-platform expansion scope for production readiness.

## Primary Goals
1. Resolve all global style diagnostics without breaking Tailwind behavior.
2. Improve mobile reply-thread readability and spacing.
3. Support multiple businesses per owner account.
4. Allow owner-to-business credit top-off transfers from personal balance.
5. Add direct menu access to business dashboard/analytics when a user owns businesses.
6. Enable incentive creation/toggling inside analytics.
7. Add a stronger local-first AI advisor for business decision support.
8. Implement UPC-driven inventory add/update + CSV inventory import.
9. Add tax backend foundations for state, local, and service tax calculation/reporting.
10. Validate lint/build/tests, then deploy to production.

## Required Implementation Checklist
- Data model:
  - Extend business schema with incentives and local advisor context.
  - Add inventory item schema with UPC, quantity, and price.
  - Extend transaction schema with tax state/mode/breakdown.
- Backend services:
  - Multi-business profile ownership APIs.
  - Credit transfer API from user balance to business credits.
  - Inventory APIs (UPC lookup + CSV bulk import + list).
  - Tax calculation module with state and service tax support.
  - Tax collection summary reporting by business/state.
- UI/UX:
  - Business dashboard: business switcher, new business creation flow, top-off controls, inventory controls.
  - Analytics: business switcher, incentive builder, tax summary card, AI advisor panel.
  - Sidebar: show business shortcuts for users who own businesses.
  - Replies: reduce mobile nesting pressure and improve readability.
- Payments/webhooks:
  - Preserve credit purchases while allowing credits to target a specific business.
- Reliability:
  - Keep backward compatibility for legacy single-business accounts.
  - Ensure all write operations enforce business ownership checks.

## Production Validation
Run and pass:
1. `npm run lint`
2. `npm run build`
3. `"C:\Program Files\nodejs\node.exe" ./node_modules/vitest/vitest.mjs run`

## Deployment Steps
1. Commit with a message describing business expansion, inventory, advisor, and tax backend.
2. Push to `production`.
3. Monitor GitHub Actions until all jobs complete successfully.
4. Verify deployed business dashboard + analytics flows in production.

## Extra Gaps To Review Before Final Sign-off
- Add automated tests for:
  - multi-business ownership selection,
  - top-off transfer debit/credit integrity,
  - incentive creation and toggling,
  - tax breakdown persistence,
  - UPC/CSV inventory imports.
- Add explicit compliance notes for tax assumptions and state-specific service-tax edge cases.
- Add migration/backfill plan for `managedBusinessIds` on existing user records.
