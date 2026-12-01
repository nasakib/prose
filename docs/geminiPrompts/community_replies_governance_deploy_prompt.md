# Prompt: Tribe UX + Governance + Deployment

Implement and ship the following Prose upgrades as a production-ready release.

## 1) Reply UX on Mobile
- Increase usable content width in reply threads.
- Remove node-centric clutter text (for example, labels focused on node numbering or pipeline jargon).
- Keep directional traversal controls (up/down/prev/next), but style and position them tastefully for mobile.
- Preserve desktop usability and existing threaded behavior.

## 2) Scrollbar Styling Conventions
- Define reusable Prose scrollbar conventions in global styles.
- Apply conventions to the desktop sidebar menu:
  - Either hide desktop scrollbar chrome, or
  - Render a branded scrollbar consistent with Prose visual language.
- Ensure existing legacy scrollbar classes remain compatible.

## 3) Tribe as a Full Destination
- Tribe detail should feel like its own page with dedicated surfaces:
  - Pulse
  - Media
  - Live chat
  - Creator control board
- Keep creator attribution visible.
- Keep the ability to sponsor tribe posts.

## 4) Creator Governance System
Add a governance system that supports:
- Co-creator management by the tribe creator.
- Directive proposals (at minimum: visibility and AI enablement).
- Majority co-creator vote requirement to apply directives.
- Creator veto for pending directives.
- Transparent tracking:
  - Who voted/toggled
  - Vote status
  - Remaining votes required
  - Applied or vetoed outcomes
- Grey out or lock proposal interaction for co-creators who already voted on that pending directive.

## 5) Delivery and Verification
- Add or update server actions and backend service methods as needed.
- Validate with lint, build, and tests.
- Commit and push to production branch.
- Trigger and monitor GitHub Actions deployment to completion.

## Acceptance Criteria
- Mobile reply experience is cleaner and uses more width.
- Sidebar menu scrollbar follows documented Prose convention.
- Tribe page has distinct pulse/media/chat/control board experiences.
- Governance state is persisted and reflected in UI with correct vote math.
- Creator veto blocks pending directive application.
- Voting UI clearly indicates voter identities and remaining quorum.
- Production CI passes and deploy completes.
