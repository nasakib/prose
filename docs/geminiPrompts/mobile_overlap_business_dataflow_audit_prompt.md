# Mobile Layout Overlap + Business Data Flow Audit & Fix

## Context

Recent UI overhaul + theme editor work shipped. Two regressions remain:

1. **Mobile environment** still has visible overlap and tap dead-zones,
   especially on the left edge of every page and at the very first paint
   (before hydration resolves the viewport size).
2. **Business workspace** does not consistently load: brand-new businesses
   sometimes do not appear in the dashboard switcher or in the sidebar's
   `BUSINESS` actor list, and a refresh is required.

This prompt describes the audit findings and the exact fixes to implement,
test, and ship. All edits must keep the existing styling conventions
(`content-shell`, `theme-*`, `--sidebar-width`, Tailwind tokens) and the
existing data layer (`getBusinessProfilesForOwner`,
`normalizeManagedBusinessIds`, Firebase Web SDK + Admin SDK split).

## Hard Requirements

- No visual regressions on desktop. Sidebar still fully closes off-canvas.
- No silent failures: client `onSnapshot` errors must fall back to imperative
  fetches and must not leave the dashboard stuck in `isLoading`.
- All existing tests must continue to pass; firestore rules tests (if any)
  must reflect the new list policy.
- No new dependencies. Minimal patch. No re-styling beyond what's listed.

## Findings

### A. Backend / Data Flow

**A1. Firestore rules block client list of businesses by owner.**
`firestore.rules` has:
```
match /businesses/{userId} {
  allow get: if isSignedIn();
  allow list: if false;
  ...
}
```
The dashboard's owned-business `onSnapshot` listener uses
`query(collection('businesses'), where('ownerId', '==', uid))` which is a
**list** query and is rejected. The error callback returns silently, and the
dashboard relies entirely on the imperative server-side
`getBusinessProfilesForOwner`. After creating a new business, the client never
sees the new doc until a hard refresh.

**A2. `actor-context` only subscribes to legacy doc-id == userId fallback.**
When `users/{uid}.managedBusinessIds` is missing or empty (race against a
freshly-written business), `subscribeToBusinesses([user.uid])` only listens to
`businesses/{user.uid}`. New businesses with random doc IDs are invisible to
the actor context, so the sidebar's `BUSINESS` actor list is empty and the
"Switch Workspace" UX breaks even though the dashboard may load correctly.

### B. Mobile Layout

**B1. Pre-hydration `ml-64` flash on mobile.** `useIsMobile()` returns
`false` until `useEffect` fires post-mount. The first render of `<AppLayout>`
on a mobile device evaluates `!isMobile && (open ? "ml-64" : "ml-0")` and
applies `ml-64` to the main column. Combined with `<AppSidebar>` being
`hidden md:flex`, the page content shifts 256px right with no sidebar
visible — a visible overlap/horizontal-scroll flash until hydration.

**B2. Edge-swipe shield blocks the leftmost ~20px on every mobile page.**
`<div className="fixed inset-y-0 left-0 z-[60] w-5 md:hidden" style={{
touchAction: 'none' }} ...>` swallows taps near the left edge — clickable
elements like back arrows, leftmost grid items, and content padding read as
non-interactive.

**B3. Double padding on `content-shell` pages.** `<main>` adds
`px-3 py-4 sm:px-6 sm:py-6 md:px-8` while `.content-shell` itself applies
`padding: clamp(0.875rem, 2.6vw, 2rem)`. Mobile gutters become cramped and
asymmetric; the visible "frame" looks misaligned vs. the header.

**B4. Header / main width mismatch.** Header is `max-w-[1200px]` while
`.content-shell` is `min(1120px, 100%)` and wide surfaces are
`max-w-[96rem]`. On 1100–1200px viewports the header bar is wider than the
content shell, drawing the eye to a mismatch.

## Required Edits

### 1. `firestore.rules` — allow list by owner.

Update the `/businesses/{userId}` rule to allow `list` for signed-in users.
Get is already allowed for any signed-in user. List is required for
`where('ownerId', '==', uid)` on the client.

```
match /businesses/{userId} {
  allow get: if isSignedIn();
  allow list: if isSignedIn();
  allow create: if false;
  allow update: if false;
  allow delete: if false;
}
```

### 2. `src/shared/providers/actor-context.tsx` — fallback ownerId listener.

Inside the user-snapshot subscribe handler, after computing
`managedBusinessIds`, if the array is empty also start a one-shot
`onSnapshot(query(collection(firestore, 'businesses'), where('ownerId', '==',
user.uid)))` listener. Merge resulting business IDs with `managedBusinessIds`
before calling `subscribeToBusinesses(...)`. Track a single
`unsubscribeOwnedQuery` and call it from the cleanup. On error, fall back to
existing `[user.uid]` behavior (do not throw).

This eliminates the race where `managedBusinessIds` has not yet been written
to the user document.

### 3. `src/components/app-layout.tsx` — hydration-safe shell.

- Track `isHydrated` (already have `hasMounted`) and only apply the
  `ml-64`/`ml-0` margin classes once `hasMounted === true`. Before mount,
  always render `ml-0` so mobile never flashes a 256px offset.
- When the content-shell branch is used, drop the per-side padding from
  `<main>` (`px-3 py-4 sm:px-6 sm:py-6 md:px-8`). Use only `py-4 sm:py-6` on
  `<main>` for vertical rhythm; `.content-shell` handles horizontal padding.
  Wide surfaces keep their existing padding.
- Cap `<main>` content branches at consistent widths: `content-shell` stays
  `min(1120px, 100%)` (CSS-driven). Wide-surface stays `max-w-[96rem]`.

### 4. `src/components/header.tsx` — align header width with content.

Change the inner container `max-w-[1200px]` to `max-w-[1120px]` so the header
visually aligns with `.content-shell` width. Keep horizontal padding so it
still breathes on viewports < 1120px.

### 5. `src/components/ui/sidebar.tsx` — make edge-swipe non-blocking.

Replace the always-on `fixed inset-y-0 left-0 z-[60] w-5` div with a
`pointer-events: none` listener that only intercepts when an actual horizontal
swipe begins. Concretely:

- Reduce width to `w-2` (8px).
- Add `pointer-events-none` so taps pass through.
- Re-enable `pointer-events` only on `touchstart` if the touch starts within
  the leftmost 20px of the screen and is followed by a horizontal-only delta
  > 24px. Otherwise leave the page interactive.

Practical implementation: keep the touchstart/move handlers on the div, set
`className` to `fixed inset-y-0 left-0 z-[60] w-2 md:hidden pointer-events-none`,
and attach `onTouchStart`/`onTouchMove`/`onTouchEnd` to a sibling
`window`-level effect inside the provider rather than relying on the div to
capture touches. If keeping the div, switch `touchAction` from `'none'` to
`'pan-y'` so vertical scrolling and taps pass through.

### 6. `src/test/setup.tsx` — mock parity.

Already has `where`. Add `getDocs` placeholder if newly used by
actor-context (only if needed):

```
getDocs: vi.fn().mockResolvedValue({ forEach: () => {}, docs: [] }),
```

Only add if actor-context introduces it (it should not — keep using
`onSnapshot`).

## Acceptance Checks

- Desktop sidebar still fully closes off-canvas (no icon rail).
- Mobile: no `ml-64` flash on first paint. Open-sidebar still works via the
  trigger button. Swipe-to-open still works from the very left edge but the
  leftmost ~20px of the page remains tap-able for normal interactions.
- Creating a new business updates the dashboard switcher AND the sidebar
  workspace switcher in real time, without refresh.
- The dashboard never gets stuck in the spinner if Firestore returns an
  error (the imperative loader's `finally` already covers this — verify it
  still runs even when `onSnapshot` errors).
- Theme editor remains toggleable and readable.

## Validation Steps

1. `& 'C:\Program Files\nodejs\npm.cmd' run lint`
2. `& 'C:\Program Files\nodejs\npm.cmd' run build`
3. `& 'C:\Program Files\nodejs\node.exe' .\node_modules\vitest\vitest.mjs --run`

All three must succeed. Tests must remain at 24 files / 121 tests passing
(or higher).

## Deploy Steps

1. `git add -A`
2. `git commit -m "Mobile overlap + business dataflow: list rules, fallback owner listener, hydration-safe shell, narrower edge swipe"`
3. `git push origin production`
4. Watch the new `Deploy to Firebase App Hosting` workflow run via the GH API
   until `status=completed conclusion=success`.
5. Verify both production URLs respond 200:
   - `https://spotlight-local.info`
   - `https://studio--spotlight-local-4whxz.us-central1.hosted.app`
