# Prose — Codebase Update for Gemini
**Generated:** 2026-05-02
**Filename target:** `codebase_update_20260503.md`

---

## 1. What Changed In This Pass

This pass focused on four architectural shifts:

1. **Guest mode is now first-class.**
2. **Pulse refresh moved from timer-based polling to Firestore snapshot invalidation.**
3. **Tribe connection features were added on top of the existing location/calendar stack.**
4. **Firestore rules now distinguish anonymous guests from full member accounts.**

The goal was to preserve the low-friction browse experience while preventing anonymous sessions from silently inheriting member-only powers.

### Addendum — Later Production Hardening

The architecture has moved again since the sections below were first drafted. Use this addendum as the current source of truth for the affected systems:

1. **Local Pulse toast is retired.**
  - `src/components/proximity-engine.tsx` is no longer mounted from `src/app/layout.tsx`.
  - The replacement UX lives in `src/components/interactive-local-map.tsx` as an opt-in **Pulse Radar** overlay with radar-style animations and a nearby signal summary.

2. **Pulse search is now hybrid.**
  - `src/services/server/social/trending.ts` no longer trusts Pinecone ordering alone for post search.
  - Search candidates are over-fetched semantically, hydrated from Firestore, then reranked through `src/services/server/vector/rerank.ts` using lexical overlap, recency, local-distance hints, and mild trust boosts.

3. **Tribe moderation is now decision-based and reversible.**
  - The live AI moderation trigger watches `social_posts/{postId}` and only evaluates posts with a `tribeId`.
  - AI output is stored on the post as `aiModeration`, then combined with report signals through the moderation evaluator.
  - Per-tribe policy config is normalized onto `tribes/{id}.moderationPolicy`.
  - Append-only audit records now live in `tribes/{id}/moderation_decisions`.
  - Automatic actions are reversible by design: hide, lock, quarantine, restore, unlock, and false-positive override.
  - The tribe moderation dashboard now reads both reports and moderation decision records instead of assuming encrypted-message-only review.

---

## 2. Auth & Guest Mode

### Provider-Level Guest Bootstrap

New file:
- `src/shared/providers/firebase/guest-session-bootstrap.tsx`

Mounted from:
- `src/shared/providers/firebase/provider.tsx`

Behavior:
- On non-landing, non-auth routes, if Firebase Auth resolves to `null`, the client silently calls `signInAnonymously(auth)`.
- This establishes a guest session for read-only browsing.
- `/`, `/signin`, `/signup`, and `/get-started` are excluded from automatic guest bootstrap.

Why this matters:
- The app no longer depends on the landing page alone to start guest sessions.
- Deep-linking directly into `/pulse`, `/events`, `/search`, or `/messages` now has deterministic guest behavior.

### Guest Interceptors

New files:
- `src/components/guest-action-dialog.tsx`
- `src/shared/hooks/use-guest-action-guard.tsx`

Behavior:
- Guests can browse public content.
- When they attempt a mutation, the app opens a lightweight modal instead of failing or silently redirecting.
- Modal CTA routes preserve the current path through `?redirect=`.

Wired surfaces:
- `src/features/pulse/components/create-post.tsx`
- `src/features/pulse/components/pulse-page.tsx`
- `src/app/plan/[planId]/page.tsx`
- `src/features/events/components/event-recommendations-client.tsx`

Current guest-gated actions:
- Create post
- Reply / media upload in post composer
- Vote on a post
- Repost a post
- Follow a user/business
- Join a public plan
- Add an event to the personal calendar

### Streamlined Onboarding

New route:
- `src/app/get-started/page.tsx`

Auth flow changes:
- `src/app/signup/page.tsx`
  - Default post-signup redirect changed from `/install-app?openSidebar=1` to `/get-started`.
  - Email signup now forwards verified users into `/signin?...&redirect=/get-started`.
- `src/app/signin/page.tsx`
  - If a guest session is being upgraded and no explicit redirect is present, signin now defaults to `/get-started`.

Intent:
- Authentication is now just account creation/sign-in.
- Profile polish, privacy, and calendar setup are deferred to a dedicated post-auth surface.

### Anonymous Session Hardening

Updated:
- `src/shared/providers/firebase/provider.tsx`
- `src/shared/providers/actor-context.tsx`

Changes:
- Anonymous users no longer register FCM tokens.
- Anonymous users no longer receive an `activeActor`.
- This prevents guest sessions from accidentally participating in actor-based mutations or business-switcher logic.

---

## 3. Pulse Architecture Shift

Primary file:
- `src/features/pulse/components/pulse-page.tsx`

### Old Model
- Initial fetch through server actions.
- 15-second timer/poll-style refresh behavior layered on top.
- Visibility refocus refresh.
- Cursor pagination already existed.

### New Model
- The visible head of the pulse is refreshed by **native Firestore `onSnapshot()` listeners** instead of timer polling.
- Rendering still uses the enriched server-action fetch path because public client reads do not expose user profile data needed for author hydration.
- Snapshot listeners are therefore used as **event-driven invalidation**, not raw rendering.

Implementation details:
- Listener on `social_posts` ordered by `createdAt desc`, limited to the head of the pulse.
- Additional `connections` listener when `activeTab === 'following'` and the user is a real member.
- Snapshot events debounce into `refreshPulseHead()`.
- Existing cursor pagination remains intact.
- Duplicate IntersectionObserver logic was removed.

Why this design was chosen:
- Public post documents are readable client-side.
- Public user profile docs are **not** broadly readable client-side, so a pure client-rendered realtime pulse would lose author-name/avatar enrichment.
- This hybrid keeps the rich server rendering while removing timer-based linear polling pressure.

---

## 4. Local Pulse Toast

Updated:
- `src/components/proximity-engine.tsx`

### Previous Behavior
- Manual geolocation polling every 5 minutes.
- Server-side proximity trigger only.
- No client-visible passive local pulse UI.

### New Behavior
- `ProximityEngine` now uses `useLocation()` with geofence-style updates.
- On a location transition, it:
  1. Calls `handleGeofenceTransition(...)` to preserve existing server-side nearby-deal handling.
  2. Fetches nearby public events through `getPublicEventsAction(lat, lng)`.
  3. Fetches nearby targeted ads/deals through `getActiveAdCampaignsAction(lat, lng)`.
  4. Emits a passive in-app toast summarizing the strongest nearby pulse.

Current prioritization:
- Featured nearby event + nearby deal
- Else top nearby event
- Else top nearby deal

Guardrails:
- Only runs for non-anonymous signed-in members.
- Deduplicates by geohash + surfaced IDs to avoid spamming repeat toasts.

---

## 5. One-Click Calendar Add

Updated:
- `src/features/events/components/event-recommendations-client.tsx`

Reused action:
- `src/app/calendar/actions.ts` → `addCustomEventAction`

Behavior:
- Event cards now include **Add to My Calendar**.
- Saves to `users/{uid}/custom_events` via the existing `custom_events` path.
- Stored fields:
  - `title`
  - `description`
  - `date`
  - `endDate`
  - `location`
  - `venue`
  - `ticketUrl`
  - `visibility: 'private'`

Date handling:
- Added a resilient parser in the event client to convert either ISO-ish strings or Ticketmaster-style formatted labels into a usable calendar timestamp.
- Fallback: same-day 7 PM if parsing fails.

Guest behavior:
- Guests see the calendar-save CTA, but the mutation is intercepted by the guest-action modal.

---

## 6. Firestore Rules Update

Updated file:
- `firestore.rules`

### Core Change

New helper:
```rules
function isMember() {
  return isSignedIn() && request.auth.token.firebase.sign_in_provider != 'anonymous';
}
```

Why this is necessary:
- Firebase anonymous users are still `request.auth != null`.
- Without a second helper, guest sessions would incorrectly pass any rule guarded only by `isSignedIn()`.

### Resulting Rule Shape

Anonymous guests are still allowed to read public data such as:
- `social_posts`
- `locations`
- `recommendations` (read-only)
- `businesses` (read/list opened to support read-only exploration)
- public tribe docs (where not hidden)

Anonymous guests are now blocked from member-only collections/actions such as:
- creating/updating/deleting reviews
- creating/updating/deleting recommendations
- reading/listing connections
- reading/listing chat threads/messages
- reading member lists for tribes
- reading regulars, reservations, and demand signals

This aligns Firestore with the product rule:
**guests can read core discovery surfaces, but interactions require a full account.**

---

## 7. Files Touched In This Pass

### New
- `src/shared/providers/firebase/guest-session-bootstrap.tsx`
- `src/components/guest-action-dialog.tsx`
- `src/shared/hooks/use-guest-action-guard.tsx`
- `src/app/get-started/page.tsx`

### Updated
- `src/shared/providers/firebase/provider.tsx`
- `src/shared/providers/actor-context.tsx`
- `src/app/signin/page.tsx`
- `src/app/signup/page.tsx`
- `src/features/pulse/components/create-post.tsx`
- `src/features/pulse/components/pulse-page.tsx`
- `src/app/plan/[planId]/page.tsx`
- `src/components/proximity-engine.tsx`
- `src/features/events/components/event-recommendations-client.tsx`
- `src/app/users/[id]/user-profile-client.tsx`
- `firestore.rules`

---

## 8. Validation Targets For Gemini

When continuing from this state, validate in this order:

1. `src/features/pulse/components/pulse-page.tsx`
   - No timer polling remains.
   - Snapshot invalidation refreshes the head of the active pulse.
   - Pagination still works.

2. Guest flow
   - Direct load into `/pulse` or `/events` establishes a guest session.
   - Mutation click opens the guest modal instead of failing.
   - Signing in from that modal preserves redirect.

3. Calendar add
   - Event save writes into `users/{uid}/custom_events`.
   - Saved event appears on `/calendar`.

4. Rules
   - Anonymous guest can browse pulse/events.
   - Anonymous guest cannot read connections or chat.
   - Anonymous guest cannot create reviews/recommendations.

---

## 9. Remaining Work After This Pass

- Add richer RSVP UI directly onto event cards (current RSVP engine exists server-side, but the client event cards still focus on feature/promo + save-to-calendar).
- Add a hybrid vector + keyword search re-ranker.
- Add automated moderation actions driven by AI confidence and report volume.
- Consider a dedicated member-only `Complete Profile` persistence flag if repeated `Get Started` visits need to be suppressed permanently.

---

This file is the handoff point for the **guest-mode + realtime-pulse + locality** architecture shift.