# Business Dashboard + Runtime/UI Stabilization Prompt

You are working in a production Next.js App Router app. Execute all items below in one cohesive pass, with no regressions.

## Primary Goals

1. Fix PWA manifest icon warning:
   - Warning: Error while trying to use manifest icon from /icons/icon-192x192.png.
   - Ensure icon assets are valid PNG, correct dimensions, and served with image/png.
   - Ensure manifest icon entries are explicit and browser-friendly for both any and maskable purposes.
   - Eliminate stale service-worker icon cache risk by version-busting and using a safer fetch strategy for manifest/icon assets.

2. Fix runtime payload crash:
   - Error shape: Cannot read properties of undefined (reading 'payload') in bundled core.js.
   - Find all UI code paths that dereference item.payload or similar nested payload fields.
   - Add defensive guards and null-safe access before reading nested payload fields.
   - Preserve behavior for normal valid payloads while preventing crashes on partial/undefined chart/tooltip entries.

3. Improve mobile dashboard width usage:
   - Business dashboard currently leaves too much unused space on the left.
   - Center and widen content on mobile.
   - Reduce double-padding effects from shell + page containers.
   - Keep desktop readability while making mobile use horizontal space effectively.

4. Widen profile page on desktop only:
   - Profile page should expand to nearly match the width rhythm used by other app sections on desktop.
   - Keep mobile visual behavior as-is except improved centering/symmetry.

5. Re-establish git-lens-like reply visualizer:
   - Restore thin, curved, neon connector lines in threaded replies.
   - Use multiple accent colors that harmonize around purple.
   - Keep visual hierarchy readable and avoid heavy clutter on mobile.

## Required Implementation Details

1. PWA + manifest:
   - Validate /public/manifest.json icon entries.
   - Ensure explicit icon entries for purpose any and purpose maskable.
   - Keep icon src stable and existing public paths.
   - Update service worker cache version and icon/manifest fetch handling to avoid stale/bad icon reuse.

2. Runtime payload hardening:
   - In chart/tooltip/legend render paths, normalize payload arrays before map/access.
   - Filter out null/undefined payload entries.
   - Guard nested payload reads (item.payload.fill, formatter args, etc.).
   - Ensure zero values still render correctly where applicable.

3. Layout/spacing:
   - Adjust shared shell and page wrappers so mobile width is better utilized.
   - Keep content centered and symmetric.
   - On dashboard, ensure business-related links preserve selected business context where expected.
   - On profile, increase desktop max-width while preserving mobile comfort.

4. Visualizer styling:
   - Add thin vertical neon trunk lines.
   - Add subtle glow layer and curved branch connectors.
   - Keep endpoint controls lightweight and readable.
   - Keep all effects performance-safe (simple gradients, minimal blur).

## Additional Coverage (Do Not Skip)

1. Accessibility:
   - Preserve focus visibility and keyboard navigation.
   - Ensure contrast remains acceptable for neon accents.

2. Stability:
   - Avoid introducing hydration mismatches.
   - Keep existing business logic and APIs unchanged.

3. Validation:
   - Run lint.
   - Run build.
   - Run tests.
   - Verify no new TypeScript or runtime errors in modified files.

4. Production checks:
   - Verify manifest and icon URLs return 200 and valid PNG signature.
   - Verify service worker upgrade path clears old cache names.
   - Verify business dashboard renders correctly on mobile and desktop.
   - Verify profile width on desktop and unchanged mobile behavior.
   - Verify threaded visualizer appears with neon curved connectors.

## Deliverables

1. Code changes across relevant files.
2. Short changelog grouped by: icons/PWA, runtime crash, mobile/desktop layout, visualizer.
3. Validation output summary (lint/build/tests).
4. Any residual risk notes and a rollback pointer.
