# Day 7: The Offline Mandate — PWA & Service Worker
**Date**: 2026-05-07 | **Token Budget**: Medium | **Mode**: Manager Surface

---

## Context
Read `geminiPrompts/codebase_update_20260501.md` for full codebase context.

This is the capstone. The app should work offline for its most critical function: **viewing your daily plan**. A user who makes a plan in the morning should be able to disconnect their phone and still access their itinerary all day. This is the feature that makes Prose genuine cultural infrastructure — not just another app that dies without Wi-Fi.

### Key Files
- `src/app/install-app/` — existing PWA install prompt page (scaffold only)
- `src/app/layout.tsx` — root layout (manifest link)
- `src/features/planner/` — Daily Planner UI
- `public/` — static assets, manifest, service worker

---

## Task 1: Web App Manifest

### Create/Update `public/manifest.json`
```json
{
  "name": "Prose",
  "short_name": "Spotlight",
  "description": "Hyper-local social platform for discovering and planning real-world experiences",
  "start_url": "/pulse",
  "display": "standalone",
  "background_color": "#0a0a0f",
  "theme_color": "#7c3aed",
  "orientation": "portrait-primary",
  "icons": [
    { "src": "/icons/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icons/icon-512.png", "sizes": "512x512", "type": "image/png" },
    { "src": "/icons/icon-512-maskable.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
```

### In `src/app/layout.tsx`
Add manifest link and PWA meta tags:
```html
<link rel="manifest" href="/manifest.json" />
<meta name="theme-color" content="#7c3aed" />
<meta name="apple-mobile-web-app-capable" content="yes" />
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
<link rel="apple-touch-icon" href="/icons/icon-192.png" />
```

### Generate Icons
Use the `generate_image` tool to create app icons at 192px and 512px with the Prose branding (purple gradient, "Prose" mark).

---

## Task 2: Service Worker — Offline Plan Cache

### Strategy
Use a **cache-first** strategy for the Daily Planner and a **network-first** strategy for the pulse.

```javascript
// public/sw.js
const CACHE_NAME = 'spotlight-v1';
const PLAN_CACHE = 'spotlight-plans-v1';

// Static assets to precache
const PRECACHE_URLS = [
  '/',
  '/planner',
  '/offline',
  '/manifest.json',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(PRECACHE_URLS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME && k !== PLAN_CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Plan data: cache-first (offline priority)
  if (url.pathname.includes('/planner') || url.pathname.includes('/api/plans')) {
    event.respondWith(
      caches.open(PLAN_CACHE).then(async cache => {
        const cached = await cache.match(event.request);
        const networkPromise = fetch(event.request).then(response => {
          if (response.ok) cache.put(event.request, response.clone());
          return response;
        }).catch(() => cached);

        return cached || networkPromise;
      })
    );
    return;
  }

  // Everything else: network-first with offline fallback
  event.respondWith(
    fetch(event.request)
      .then(response => {
        if (response.ok) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request).then(r => r || caches.match('/offline')))
  );
});
```

---

## Task 3: Service Worker Registration

### In `src/app/layout.tsx` or a client provider
```typescript
'use client';
useEffect(() => {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').then(reg => {
      console.log('[SW] Registered:', reg.scope);
    }).catch(err => {
      console.warn('[SW] Registration failed:', err);
    });
  }
}, []);
```

---

## Task 4: Offline Fallback Page

### Create `src/app/offline/page.tsx`
A beautiful offline page that:
1. Shows the Prose branding
2. Displays cached plan data if available
3. Shows "You're offline — your plans are still here" message
4. Provides a "Try reconnecting" button
5. Follows the rounded-2xl, dark gradient aesthetic

---

## Task 5: Install App Prompt

### Update `src/app/install-app/`
1. Detect if the app is installable via `beforeinstallprompt` event
2. Show a compelling install banner with benefits:
   - "Access your plans offline"
   - "Get push notifications for nearby deals"
   - "Full-screen experience"
3. Trigger the native install prompt on button click
4. Track install conversion

---

## Task 6: Plan Data Pre-Caching

### In the Daily Planner component
When the user views their plan, proactively cache the plan data for offline access:

```typescript
// After fetching plan data successfully
if ('caches' in window) {
  const cache = await caches.open('spotlight-plans-v1');
  await cache.put(
    new Request('/api/my-plan-today'),
    new Response(JSON.stringify(planData), {
      headers: { 'Content-Type': 'application/json' }
    })
  );
}
```

---

## Verification
- [ ] `manifest.json` validates (use Chrome DevTools > Application > Manifest)
- [ ] Service worker registers and activates
- [ ] Install prompt appears on mobile Chrome
- [ ] After viewing planner online, disabling network still shows the plan
- [ ] Offline fallback page renders when navigating to uncached pages
- [ ] Pulse gracefully degrades offline (shows cached posts or "You're offline")
- [ ] `npx tsc --noEmit` passes
- [ ] **Generate a Browser Recording** of the offline flow

## Deployment
```bash
git add -A
git commit -m "feat: day 7 sprint - PWA manifest, service worker, offline plan cache, install prompt"
git push origin master
git checkout production && git merge master --no-edit && git push origin production && git checkout master
```

---

## 🏁 Sprint Complete

After Day 7, Prose will have:
- ✅ Clean, debt-free profile page
- ✅ Efficient, paginated pulse with infinite scroll
- ✅ Backend-enforced status expiry
- ✅ Push notifications for key social events
- ✅ Tribe moderation tools
- ✅ Semantic vector search (replacing naive prefix matching)
- ✅ Offline-first daily planner via PWA
- ✅ Geo-targeted, dynamically-priced ads

**Prose is no longer just an app — it's infrastructure.**
