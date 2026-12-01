# Day 2: Pulse Optimization
**Date**: 2026-05-02 | **Token Budget**: Medium | **Mode**: Manager Surface / Thinking Mode

---

## Context
Read `geminiPrompts/codebase_update_20260501.md` for full codebase context.

The pulse currently has no pagination, no caching, and polls Firestore every 15 seconds. This is the most expensive system in the app. Today we fix all three.

### Key Files
- `src/services/server/social/posts-queries.ts` — `getPulse()`, `getFollowingPulse()`, `getLocalPulse()`
- `src/app/pulse/actions/posts.ts` — `getPulseAction()`, `getLocalPulseAction()`
- `src/features/pulse/components/pulse-page.tsx` — `PulsePageContent` (client component, polling loop)

---

## Task 1: Cursor-Based Pulse Pagination

### Problem
`getPulse()` does `orderBy('createdAt', 'desc').limit(20)` — always returns the same 20 posts. No way to load older content.

### Implementation

**In `posts-queries.ts`**:
1. Add an optional `cursor?: string` parameter to `getPulse()`, `getFollowingPulse()`, `getLocalPulse()`
2. If `cursor` is provided, add `.startAfter(new Date(cursor))` before `.limit()`
3. Return both `posts` and `nextCursor` (the `createdAt` of the last post, or `null` if fewer than `limit` results)

**In `posts.ts` (server actions)**:
1. Add `cursor?: string` to `getPulseAction()`, `getLocalPulseAction()`
2. Pass through to query functions
3. Return `{ posts, nextCursor }` instead of just `{ posts }`

**In `pulse-page.tsx`**:
1. Track `nextCursor` in state
2. Add a "Load More" button at the bottom of the pulse that calls `fetchPulse(nextCursor)`
3. Append new posts to existing `pulseItems` instead of replacing them

### Firestore Pattern
```typescript
let query = db.collection(COLLECTIONS.SOCIAL_POSTS)
  .orderBy('createdAt', 'desc');

if (cursor) {
  query = query.startAfter(new Date(cursor));
}

const snap = await query.limit(limit).get();
const nextCursor = snap.docs.length === limit
  ? serializeTimestamp(snap.docs[snap.docs.length - 1].data().createdAt)
  : null;
```

---

## Task 2: Stale-While-Revalidate Caching

### Problem
The pulse polls every 15 seconds regardless of activity. This creates unnecessary Firestore reads.

### Implementation

**In `pulse-page.tsx`**:
1. Change poll interval from 15s to 60s
2. Only poll when the browser tab is focused (use `document.visibilityState`)
3. On tab re-focus after being hidden for >30s, do an immediate refresh
4. Add a "New posts available" toast/banner instead of silently swapping content

```typescript
useEffect(() => {
  const handleVisibility = () => {
    if (document.visibilityState === 'visible') {
      // Tab became visible — refresh
      pollPulse();
    }
  };
  document.addEventListener('visibilitychange', handleVisibility);
  return () => document.removeEventListener('visibilitychange', handleVisibility);
}, [pollPulse]);
```

---

## Task 3: Infinite Scroll (IntersectionObserver)

### Problem
A "Load More" button works but requires explicit user action. Infinite scroll is the standard UX.

### Implementation

**In `pulse-page.tsx`**:
1. Add a sentinel `<div ref={sentinelRef} />` at the bottom of the pulse list
2. Use `IntersectionObserver` to detect when the sentinel enters the viewport
3. When triggered, call `fetchMore(nextCursor)` and append results
4. Show a loading spinner while fetching
5. Stop observing when `nextCursor` is `null` (end of pulse)

```typescript
const sentinelRef = useRef<HTMLDivElement>(null);

useEffect(() => {
  if (!sentinelRef.current || !nextCursor) return;
  const observer = new IntersectionObserver(
    ([entry]) => { if (entry.isIntersecting) loadMore(); },
    { threshold: 0.1 }
  );
  observer.observe(sentinelRef.current);
  return () => observer.disconnect();
}, [nextCursor, loadMore]);
```

---

## Verification Checklist
- [ ] Pulse loads initial 20 posts
- [ ] Scrolling to bottom triggers automatic fetch of next page
- [ ] Polling stops when tab is backgrounded
- [ ] Polling resumes immediately on tab focus
- [ ] `nextCursor` is `null` when all posts are loaded (no infinite loading)
- [ ] `npx tsc --noEmit` passes

## Deployment
```bash
git add -A
git commit -m "feat: day 2 sprint - cursor pagination, stale-while-revalidate, infinite scroll"
git push origin master
git checkout production && git merge master --no-edit && git push origin production && git checkout master
```
