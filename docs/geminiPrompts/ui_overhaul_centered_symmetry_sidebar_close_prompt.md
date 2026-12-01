# UI Overhaul — Centered Symmetry, Sidebar Full-Close, Polished Prose Personality

## Goal
Eliminate overlapping UI surfaces in the application shell, finish the desktop
sidebar close behavior, and refine layout/symmetry across the app while keeping
the existing styling conventions (Tailwind tokens, `content-shell`, theme-of-day
backdrop, rounded-xl card system, Prose personality accents).

## Hard Requirements
1. **No overlapping surfaces.** Main content, header, and sidebar must never
   visually overlap at any breakpoint or sidebar state.
2. **Desktop sidebar must fully close.** When toggled closed on desktop the
   sidebar must collapse to zero width (off-canvas), not stay as an icon rail.
   The trigger in the header remains the way to reopen it.
3. **Centered and symmetrical.** Page content is centered horizontally with
   matching left/right gutters. The header is centered to the same content
   axis. Wide surfaces (pulse, users, messages) keep their max-width but stay
   visually balanced.
4. **Fluid + polished + Prose personality.** Smooth width/margin transitions, no
   layout snap, retain the existing playful accents (Locality Live pill,
   gradient install card, primary glows). No new design system.
5. **Keep existing conventions.** Use the existing tokens, `cn()` helper,
   `content-shell` CSS class, `theme-*` classes, `--sidebar-width`/`--sidebar-width-icon`
   variables, and shadcn primitives. Do not introduce new global CSS variables
   unless strictly required.

## Concrete Changes
### `src/components/ui/sidebar.tsx`
- The desktop `Sidebar` container must respect the open/closed state and not
  be overridden by consumer `className`. Closed state on desktop becomes
  `w-0 border-r-0 overflow-hidden` so it is fully off-canvas.
- Move the conditional width to the *end* of the `cn()` argument list so it
  always wins, OR drop any width class from the consumer.
- Keep mobile behavior (Sheet) unchanged. Keep edge-swipe-to-open intact.

### `src/components/sidebar.tsx` (`AppSidebar`)
- Stop passing a hardcoded `w-[280px]` width. Let the provider control width
  via the open/closed state.
- Keep all menu items, business tools section, and Install Prose card.

### `src/components/app-layout.tsx`
- Desktop main column margin: `ml-64` when `open`, `ml-0` when closed.
  Mobile: no margin, sidebar is a Sheet overlay.
- `--sidebar-offset` updated to: `24` mobile, `16` closed desktop, `296` open
  desktop. Keep the rest of the layout logic.
- Keep `flex flex-1 justify-center` on `<main>` so content stays centered
  regardless of sidebar state.
- Use `max-w-[96rem]` for wide surfaces and `content-shell` for the rest.
  Add symmetric horizontal padding via existing `p-2 sm:p-5 md:p-6` on
  non-wide surfaces.

### `src/components/header.tsx`
- Keep the centered max-w-[1200px] inner container and the three-column
  flex pattern (`flex-1 / hidden md:flex / flex-1 justify-end`).
- Ensure the trigger button is always rendered (mobile + desktop) so the
  user can always open or close the sidebar from the header.
- Tighten visual weight: subtle border, soft shadow, consistent 9x9 control
  sizing.

### `src/app/globals.css`
- Keep `overscroll-behavior-x: contain;` for swipe-back protection.
- Confirm `.content-shell` keeps `min(1120px, 100%)` width and
  `margin: 0 auto;` for symmetric centering. No new rules needed unless
  required for the overhaul.

## Acceptance Checks
- On desktop, toggling the sidebar closes it to zero width and the main
  content fills the viewport, centered, with no leftover icon rail.
- On desktop, opening the sidebar pushes content right by exactly the
  sidebar width — no overlap, no double-margin.
- On mobile, the sidebar is a sheet overlay; left-edge swipe opens it; the
  back gesture is suppressed by horizontal overscroll containment.
- Header trigger is always visible and functional on both mobile and
  desktop.
- `content-shell` pages are visually centered with matching gutters.
- `npm run lint`, `npm run build`, and `npm test -- --run` all pass.

## Validation + Deploy
1. `npm run lint`
2. `npm run build`
3. `npm test -- --run`
4. Commit on `production` branch with a focused message.
5. Push to GitHub. Wait for the App Hosting deploy run to complete.
6. Verify both:
   - https://spotlight-local.info
   - https://studio--spotlight-local-4whxz.us-central1.hosted.app
