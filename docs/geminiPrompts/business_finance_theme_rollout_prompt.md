# Business Finance + Theme Rollout Prompt

Continue the Prose business platform hardening and profile theming rollout with these goals:

1. Keep business analytics deterministic, owner-checked, and cache-backed.
2. Ensure business-linked transactions always reference the correct business entity.
3. Persist internal business credit top-offs in the same finance model used by the rest of the platform.
4. Preserve separate reporting for state, local, service, and green tax components.
5. Keep the business checkout flow simple while supporting an optional green tax contribution.
6. Expand profile and profile-post theming with custom card color, accent color, font color, and pattern controls.
7. Use more horizontal space on profile pages while still leaving visible background around the shell on desktop and mobile.

Implementation guardrails:

- Use the smallest practical edits.
- Reuse shared theme utilities instead of duplicating palette logic.
- Keep finance mutations ownership-checked and typed.
- Prefer existing UI primitives and current layout conventions.
- Validate with targeted tests before broader validation.

Deliverables:

- Code changes.
- Focused validation results.
- A short note on any remaining deployment or follow-up work.