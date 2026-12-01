# Race Conditions, Business Dashboard Visibility, Theme Editor Contrast + Toggle

## Goal
Fix a class of component rendering errors caused by race conditions and surface
the user's business on the business dashboard reliably. Also make the on-profile
theme editor (Theme Studio) always readable and add a single button that toggles
its visibility.

## Hard Requirements
1. **No silent races on user/business hydration.** Components that depend on
   `user`, `firestore`, `activeActor`, or `availableActors` must wait for a
   resolved state before fetching/subscribing. No effects keyed on objects that
   change identity on every render.
2. **Business dashboard must show my business.** When a user owns a business
   (any of: `managedBusinessIds`, `where ownerId == user.uid`, or legacy doc
   `businesses/{user.uid}`), the dashboard must list and select it on first
   render. New business creation must reflect immediately without a manual
   refresh.
3. **Theme editor (Theme Studio) is always readable.** Editor labels, helper
   text, dropdown controls, and color swatches must use the global
   `text-foreground` / `text-muted-foreground` system colors (not the
   user-chosen `themePalette.mutedText` / `strongText`) so that any combination
   of cards/accent/font colors stays legible. Inputs sit on a solid background
   panel inside the gradient surface.
4. **Toggle the Theme Studio with a single button.** Replace the always-on
   panel with a single "Customize Theme" button. Clicking expands the editor;
   clicking again collapses it. Closed state shows nothing but the button so
   the profile shell stays clean.

## Concrete Changes

### `src/app/business/dashboard/page.tsx`
- Replace the one-shot `getBusinessProfilesForOwner` fetch with a real-time
  Firestore listener (`onSnapshot` on `businesses where ownerId == user.uid`)
  so that creating a business reflects immediately.
- Keep an initial `getBusinessProfilesForOwner` call so the legacy
  `businesses/{user.uid}` document is also picked up.
- Guard `selectedBusinessId` so it never reverts after creation: if a profile
  with current `selectedBusinessId` still exists in the new list, keep it.
- Compute `isDraftingNewBusiness` from a derived value, not state, to avoid a
  late-arriving query overwriting the user's draft.
- Centralize "is this still loading" so we don't show empty state during a
  hydration race.

### `src/app/users/[id]/user-profile-client.tsx`
- Wrap the entire Theme Studio panel in conditional rendering driven by a
  new `isThemeEditorOpen` state.
- Render a single button (`<Button variant="outline">` with `Palette` icon)
  that toggles the panel. Label: `Customize Theme` / `Hide Theme Editor`.
- Inside the editor, replace `style={{ color: themePalette.mutedText }}` and
  `style={{ color: themePalette.strongText }}` on labels, helper paragraphs,
  contrast/post-surface/avatar/pattern selects, and color value text with
  Tailwind tokens (`text-foreground`, `text-muted-foreground`,
  `bg-background`). Keep the colored panel/preset chips as-is so the personality
  remains, but ensure form controls remain legible.
- Keep the live preview block — that's intentionally themed.

### `src/shared/providers/actor-context.tsx`
- Defensive: if `firestore` becomes available later, ensure the user
  subscription doesn't flip `isLoading=false` until both user and business
  listeners have at least resolved once. (The existing `hasResolvedUser` /
  `hasResolvedBusiness` already handles this; verify no path skips both.)

## Acceptance Checks
- After signing in with a user that already owns a business, the dashboard
  selects that business on first paint with no flicker through the empty
  "Create Business" form.
- Creating a new business via the form shows it in the dropdown / shell
  immediately, without manual reload.
- The Theme Studio panel is collapsed by default and toggled with a single
  button. Inside the editor, every label and value is readable regardless of
  the chosen theme colors.
- `npm run lint`, `npm run build`, `npm test -- --run` all pass.

## Validation + Deploy
1. `npm run lint`
2. `npm run build`
3. `npm test -- --run`
4. Commit on `production` and push.
5. Wait for the App Hosting deploy to complete.
6. Verify both:
   - https://spotlight-local.info
   - https://studio--spotlight-local-4whxz.us-central1.hosted.app
