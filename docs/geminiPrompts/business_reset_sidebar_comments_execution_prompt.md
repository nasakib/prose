# Prompt: Business Reset + Sidebar + Comment Viewer + Deployment

Implement and ship the following Prose changes as one production-ready pass.

## 1) Business Data Reset and Structure
- Purge the business database and all directly business-linked records that would otherwise become orphaned.
- Treat the purge scope modularly so future business-linked collections can be added without rewriting the whole script.
- Normalize business documents into a canonical structure:
  - explicit `ownerId`
  - schema version marker
  - grouped feature modules for future business tooling
  - normalized incentives, arrays, and business ids
- Reduce legacy assumptions that a user id is always the business document id.
- Keep multi-business support intact.

## 2) Sidebar Behavior
- Desktop sidebar must be closable from an obvious shared shell control.
- Mobile left-edge swipe should open the sidebar instead of encouraging browser-back behavior.
- Preserve keyboard toggle behavior.
- Keep the shell centered and visually symmetric.

## 3) Comments and Git-Like Viewer
- Remove traversal endpoint buttons from comments.
- Keep the threaded reply visualizer, but make the connector lines thicker and easier to read.
- Preserve the git-like branching feel without clutter.
- Center the comment action row for a more symmetric composition.

## 4) Layout and Symmetry
- Tighten shell centering so major content surfaces feel balanced.
- Keep background visibility around major content areas.
- Avoid breaking wide pulse/profile/message surfaces while improving symmetry.

## 5) Execution Requirements
- Save this prompt in `geminiPrompts`.
- Execute the implementation after saving the prompt.
- Validate with focused tests first, then lint, build, and the broader test suite.
- If local Firebase credentials are unavailable for the purge, execute the purge through GitHub Actions using repo secrets.
- Push to `production`, monitor the App Hosting rollout, and verify both production URLs return HTTP 200.

## Acceptance Criteria
- Business-related UI no longer depends on legacy single-business document assumptions.
- Business reset tooling can remove business-linked data cleanly.
- Sidebar closes on desktop and opens via left-edge swipe on mobile.
- Comment traversal buttons are gone.
- Reply visualizer lines are thicker and clearer.
- Lint, build, tests, purge execution path, deploy, and live endpoint verification all succeed.