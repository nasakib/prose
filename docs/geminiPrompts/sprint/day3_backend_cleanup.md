# Day 3: Business Logic & Backend Cleanup
**Date**: 2026-05-03 | **Token Budget**: Medium | **Mode**: Thinking Mode for Cloud Function, Fast Mode for rest

---

## Context
Read `geminiPrompts/codebase_update_20260501.md` for full codebase context.

Today focuses on backend correctness: status expiry shouldn't depend on client rendering, ads should pull business location from profiles, and the profile quick links should actually work.

### Key Files
- `src/services/server/social/users.ts` — `UserProfileData` interface, `batchGetUsers()`
- `src/app/users/[id]/actions.ts` — `updateUserStatusAction()`
- `src/services/server/commerce/ads.ts` — `createAdCampaign()`
- `src/app/business/dashboard/ads/ads-dashboard-client.tsx` — ad creation UI
- `functions/` — Firebase Cloud Functions directory

---

## Task 1: Status Expiry Backend (Cloud Function)

### Problem
User status messages have a 24h expiry, but this is only enforced on the client side (`isStatusExpired` memo in `user-profile-client.tsx`). Stale statuses persist in Firestore forever.

### Implementation

**Option A: Firestore TTL Policy** (preferred — zero code)
- Set a TTL policy on the `users` collection's `statusUpdatedAt` field with a 24h expiration
- Firestore will automatically null out the field after 24h
- Limitation: TTL deletes the entire document, not individual fields. So this doesn't work directly.

**Option B: Scheduled Cloud Function** (recommended)
Create a new Cloud Function in `functions/src/`:

```typescript
// functions/src/cleanup-expired-statuses.ts
import { onSchedule } from 'firebase-functions/v2/scheduler';
import { getFirestore } from 'firebase-admin/firestore';

export const cleanupExpiredStatuses = onSchedule('every 1 hours', async () => {
  const db = getFirestore();
  const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000);

  const staleUsers = await db.collection('users')
    .where('statusUpdatedAt', '<', cutoff)
    .where('statusMessage', '!=', null)
    .limit(500)
    .get();

  const batch = db.batch();
  staleUsers.docs.forEach(doc => {
    batch.update(doc.ref, { statusMessage: null, statusUpdatedAt: null });
  });

  await batch.commit();
  console.log(`[cleanup] Cleared ${staleUsers.size} expired statuses`);
});
```

**Register** in `functions/src/index.ts`:
```typescript
export { cleanupExpiredStatuses } from './cleanup-expired-statuses';
```

**Deploy**: `firebase deploy --only functions:cleanupExpiredStatuses`

---

## Task 2: Business Location on Ad Creation

### Problem
The ad dashboard uses browser geolocation to capture the ad's location. But the business profile likely already has a stored address/coordinates.

### Implementation

**In `ads-dashboard-client.tsx`**:
1. Accept an optional `businessLocation?: { lat: number, lng: number, city?: string, state?: string }` prop
2. If provided, pre-fill `adLat`, `adLng`, `adCity`, `adState` from the business profile
3. Keep browser geolocation as fallback if business has no stored location
4. Show the source: "📍 Using business location" vs "📍 Detected from browser"

**In the parent page** (`src/app/business/dashboard/ads/page.tsx`):
1. Fetch the business profile's location data
2. Pass it down as the `businessLocation` prop

---

## Task 3: Per-User Pulse Filtering

### Problem
The profile page's "Posts" quick link navigates to `/pulse`, which shows everyone's posts. It should show only that user's posts.

### Implementation

**Option A: Query parameter** (simplest)
1. Change the quick link to `/pulse?user={userId}`
2. In `pulse-page.tsx`, read `searchParams.user`
3. If present, call `getActorPostsAction(userId, 'USER')` instead of `getPulseAction()`
4. Show a banner: "Viewing posts by {userName}" with a clear filter button

**Option B: Dedicated route** `/users/[id]/posts`
1. Create a new page at `src/app/users/[id]/posts/page.tsx`
2. Server-side fetch via `getActorPosts(userId, 'USER')`
3. Render with the standard page shell pattern (rounded-2xl, etc.)

**Recommendation**: Option A is faster and reuses the existing pulse infrastructure.

---

## Verification Checklist
- [ ] Cloud Function deploys successfully
- [ ] After 24h, status messages auto-clear from Firestore
- [ ] Ad creation uses business profile location when available
- [ ] Profile "Posts" link filters the pulse to that user
- [ ] `npx tsc --noEmit` passes

## Deployment
```bash
# App changes
git add -A
git commit -m "feat: day 3 sprint - status TTL function, business location ads, per-user pulse"
git push origin master

# Cloud Function
cd functions && firebase deploy --only functions:cleanupExpiredStatuses

# Production
git checkout production && git merge master --no-edit && git push origin production && git checkout master
```
