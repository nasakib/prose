# Prose — Full Codebase Briefing for Gemini
**Generated: 2026-05-02**
**Scope:** All updates since the previous briefing (`codebase_update_20260501.md`) plus the consolidated current state.

---

## 0. Summary in One Page

Prose (`Prose`) shipped a **V1 Feature-Complete Sweep** plus a **mixed-actor auth hardening pass** and a **post-deploy production audit**. The codebase has been:

- **De-monolithed**: `lib/types.ts` (~1,500 lines) split into seven domain files in `src/types/`. Pulse action barrel decoupled into per-route action modules.
- **Spatially indexed**: Pulse queries now run native Firestore geohash bounding-box queries via `ngeohash` (was O(n) in-memory filter).
- **Vector-searchable**: New Pinecone-backed semantic search for posts/events/tribes, with a Genkit embeddings pipeline and a Cloud Function (`indexNewPost`) keeping the index in sync.
- **Notification-ready**: FCM push delivery for new followers, comments, plan invites, nearby deals, and ad demand signals.
- **PWA-shipped**: Service worker, offline plan cache, install prompt page, manifest icons.
- **Calendar-redesigned**: Full itineraries, color-coded categories, custom events, calendar buddies, ticket links, multi-export (Apple/Google/Outlook).
- **Commerce-instrumented**: Affiliate ledger, ROI analytics, dynamic ad pricing, density-based ad density.
- **Image-pipeline-fixed**: Resize-Images extension URLs now use the public `storage.googleapis.com` pattern with a multi-step `<img onError>` fallback cascade. (Just shipped — see §10.)

**Current production:** `firebase deploy --only apphosting --project spotlight-local-4whxz` — Rollout for backend `studio` complete.

---

## 1. Technical Stack (current)

| Layer | Technology |
|---|---|
| Framework | Next.js 15.5.15 (App Router, Server Actions) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS + `cn()` from clsx/tailwind-merge, shadcn/ui |
| Database | Firebase Firestore (Admin SDK on server, client SDK for listeners) |
| Auth | Firebase Authentication (`verifyIdToken`, `assertUser`, `assertActorAccess`, `assertActorOwnership`) |
| Storage | Firebase Cloud Storage + `firebase/storage-resize-images@0.3.3` extension |
| Maps | `@react-google-maps/api` (dark-mode themes, density toggle on mobile) |
| AI | Firebase Genkit (Gemini 1.5/2.0 Flash + Pro), Vertex AI text-embedding |
| Vector DB | Pinecone (serverless index, batch indexer + per-post Cloud Function) |
| Push | Firebase Cloud Messaging (FCM) via `src/lib/fcm.ts` + service worker |
| Encryption | AES-GCM via Web Crypto API (E2E messages + plan titles) |
| Deployment | Firebase App Hosting (backend `studio`) via GitHub Actions on `production` |
| Testing | Vitest 4.1.5 (jsdom), React Testing Library |

---

## 2. Top-Level File Structure (current)

```
studio/
├── apphosting.yaml                    # App Hosting config (cleaned, deduped)
├── apphosting.emulator.yaml
├── firebase.json
├── firestore.indexes.json             # Composite indexes (geohash ASC + createdAt DESC live)
├── firestore.rules                    # +6 lines: tightened post/tribe read scopes
├── storage.rules
├── next.config.js
├── tailwind.config.ts
├── postcss.config.mjs
├── package.json
├── tsconfig.json
├── vitest.config.ts
├── components.json
├── dataconnect/                       # GraphQL schema & connector configs
├── extensions/
│   └── storage-resize-images.env      # MAKE_PUBLIC=true, REGENERATE_TOKEN=true, thumbs/200x200,800x800
├── functions/                         # Cloud Functions (TS source + compiled JS)
│   └── src/
│       ├── index.ts
│       ├── cleanup-expired-statuses.ts
│       ├── demand-aggregator.ts
│       ├── moderation/moderateTribePost.ts
│       ├── notifications/
│       │   ├── indexNewPost.ts        # Triggers Pinecone index on social_posts onCreate
│       │   ├── onLocationUpdate.ts
│       │   ├── onNearbyDeal.ts
│       │   ├── onNewComment.ts
│       │   ├── onNewFollower.ts
│       │   ├── onPlanInvite.ts
│       │   └── sender.ts              # Multi-token FCM sender
│       └── vector/
│           ├── embeddings.ts          # Vertex text embedding wrapper
│           └── pinecone.ts
├── public/
│   ├── manifest.json                  # PWA manifest (icons, scope, theme)
│   ├── sw.js                          # Service worker (offline plan cache)
│   ├── firebase-messaging-sw.js       # FCM background handler
│   ├── icon-192x192.png / icon-512x512.png
│   └── offline.html
├── scripts/
│   ├── batch-index-posts.ts           # Bulk Pinecone backfill
│   ├── setup-prereqs.mjs              # Local dev bootstrap
│   ├── check-env.mjs                  # Pre-build env validation
│   └── (purge, sync, set-secrets, …)
└── src/                               # See §3
```

---

## 3. `src/` Structure (current)

```
src/
├── ai/
│   ├── agent.ts                       # Genkit agent orchestration
│   ├── errors.ts
│   └── genkit.ts                      # Centralized Genkit config (Gemini 1.5/2.0 Flash + Pro)
├── app/                               # Next.js App Router (49 routes total)
│   ├── actions/                       # Top-level commerce/event/notification actions
│   ├── ai-concierge/
│   │   ├── actions.ts                 # NEW: vector-backed concierge intent routing
│   │   └── page.tsx
│   ├── api/
│   │   ├── babel-forge/route.ts       # NEW: AI translation API
│   │   ├── checkout/credits/route.ts
│   │   ├── events/recommendations/route.ts
│   │   ├── ip-location/route.ts
│   │   ├── place-photo/route.ts
│   │   ├── recommendations/[placeId]/route.ts
│   │   └── webhooks/stripe/route.ts
│   ├── auth/
│   ├── business/
│   │   ├── analytics/page.tsx         # +ROI charts (analytics-bar-chart.tsx)
│   │   ├── dashboard/
│   │   │   ├── ads/                   # ads-dashboard-client.tsx, page.tsx
│   │   │   └── orders/
│   │   ├── offerings/
│   │   ├── regulars/
│   │   └── reservations/
│   ├── calendar/
│   │   └── actions.ts                 # +94/-? lines: encrypted event decrypt/export
│   ├── tribes/
│   │   ├── [id]/
│   │   │   ├── moderation/            # NEW: AI moderation review UI
│   │   │   └── page.tsx
│   │   └── actions.ts                 # Decoupled from pulse barrel
│   ├── conditional-planner/
│   ├── deals/
│   ├── directory/
│   ├── events/
│   ├── pulse/
│   │   ├── actions/
│   │   │   ├── posts.ts
│   │   │   ├── plans.ts               # NEW
│   │   │   └── moderation.ts          # NEW (142 lines)
│   │   └── page.tsx
│   ├── for-businesses/
│   ├── group-planner/
│   ├── install-app/
│   ├── messages/
│   ├── offline/
│   │   ├── offline-client.tsx         # NEW (100 lines)
│   │   └── page.tsx                   # NEW
│   ├── plan/[planId]/
│   ├── planner/
│   ├── post/[id]/
│   ├── privacy/
│   ├── profile/
│   ├── saved/
│   ├── saved-plans/
│   ├── search/                        # Now backed by vector search
│   ├── secure-audio-demo/
│   ├── settings/
│   │   └── privacy/page.tsx           # NEW (193 lines): granular consent toggles
│   ├── signin/ signup/
│   ├── users/[id]/
│   │   ├── actions.ts                 # +48 lines (status TTL, posts page wiring)
│   │   ├── posts/                     # NEW per-user posts route + client (151 lines)
│   │   ├── followers/ following/
│   │   └── user-profile-client.tsx
│   ├── verification/
│   ├── visualizer/
│   ├── wallet/
│   ├── layout.tsx
│   ├── error.tsx
│   ├── icon.svg
│   ├── robots.ts / sitemap.ts
│   └── page.tsx                       # Landing
├── components/                        # Shared UI
│   ├── analytics-bar-chart.tsx        # NEW
│   ├── chat.tsx                       # +53 lines: contrast/theming pass
│   ├── header.tsx                     # +calendar icon
│   ├── interactive-local-map.tsx      # +200 lines: density toggle, theme overhaul
│   ├── local-metrics-visualizer.tsx   # NEW (191 lines)
│   ├── media-viewer.tsx               # ★ Updated: fallbackUrls cascade for thumbs failures
│   ├── ui/                            # shadcn primitives
│   ├── sidebar/ sheets/ etc.
│   └── …
├── features/
│   ├── business/
│   ├── calendar/                      # ★ Major redesign
│   │   ├── components/
│   │   │   ├── add-event-dialog.tsx        # NEW (100 lines)
│   │   │   ├── buddies-dialog.tsx          # NEW (156 lines)
│   │   │   ├── calendar-entry-card.tsx     # NEW (156 lines)
│   │   │   ├── calendar-helpers.tsx        # NEW (66 lines)
│   │   │   └── calendar-page-client.tsx    # +211 lines
│   │   ├── server/
│   │   │   ├── actions.ts                  # +231 lines
│   │   │   ├── buddies.ts                  # NEW (143 lines)
│   │   │   └── custom-events.ts            # NEW (102 lines)
│   │   └── types.ts                        # +251 lines
│   ├── tribes/
│   ├── events/
│   ├── pulse/
│   │   └── components/
│   │       ├── ad-campaign-card.tsx        # +tier badge, location info
│   │       ├── create-post.tsx             # +25 lines
│   │       ├── pulse-page.tsx               # +314 lines: cursor pagination, IO scroll, SWR-ish polling
│   │       ├── post-card.tsx               # ★ Updated: getPreviewMediaUrl + srcSet + onError fallback
│   │       └── comment-section.tsx         # ★ Same media-helper wiring
│   ├── messaging/
│   │   └── components/
│   │       ├── chat-message-list.tsx       # ★ MediaRenderer with srcSet + fallbackUrl cascade
│   │       └── chat-room.tsx               # +84 lines
│   ├── planner/
│   │   ├── components/planner-page.tsx     # +106 lines: optimize-route button
│   │   └── server/actions.ts               # NEW: optimizePlanRouteAction (Genkit)
│   ├── saved-spots/
│   ├── search/
│   └── spotlight/
├── lib/
│   ├── actor-auth.ts                  # USER vs BUSINESS owner enforcement
│   ├── cache.ts                       # LRU eviction policy (maxKeys=500)
│   ├── collections.ts                 # +1 collection
│   ├── encryption.ts                  # AES-GCM
│   ├── fcm.ts                         # NEW (63 lines): client token registration
│   ├── firebase.ts                    # uploadFile, client init
│   ├── server-auth.ts                 # verifyIdToken, assertUser, assertActorAccess
│   ├── types.ts                       # Now a re-export shim (legacy compat) — domain types live in src/types/
│   └── …
├── services/server/                   # Server-only data access layer
│   ├── commerce/
│   │   ├── ads.ts                     # +86 lines: dynamic pricing + density
│   │   ├── affiliates.ts              # NEW (130 lines): affiliate ledger
│   │   └── orders.ts                  # +42 lines: state machine
│   ├── firestore/
│   │   ├── public-plans.ts
│   │   ├── microtransactions.ts
│   │   ├── reservations.ts
│   │   └── …
│   ├── social/
│   │   ├── posts-queries.ts           # ★ Geohash bounding-box (ngeohash) + cursor pagination
│   │   ├── posts-mutations.ts
│   │   ├── events.ts                  # +126 lines: Levenshtein dedupe of overlapping events
│   │   ├── trending.ts                # +46 lines
│   │   └── users.ts
│   ├── vector/                        # NEW
│   │   ├── embeddings.ts              # Vertex text-embedding-004
│   │   ├── index-manager.ts           # Pinecone upsert/delete
│   │   ├── pinecone.ts                # Client singleton
│   │   └── search.ts                  # query() with score filtering
│   ├── geohash.ts
│   ├── places.ts
│   ├── proximity.ts
│   ├── finance/
│   ├── firestore.ts
│   ├── social.ts
│   └── db-helpers.ts
├── shared/
│   ├── hooks/
│   │   └── use-location.ts            # NEW (257 lines): geofence + permission state machine
│   ├── providers/firebase/provider.tsx
│   ├── utils/
│   │   ├── media-upload.ts            # ★ getPreviewMediaUrl / getExpandedMediaUrl / getResponsiveMediaSrcSet (public URL pattern)
│   │   ├── media-upload.test.ts       # NEW (4 tests, all passing)
│   │   └── …
│   └── …
├── test/
│   └── setup.tsx                      # NEW (24 lines)
├── types/                             # ★ Split from lib/types.ts
│   ├── business.ts
│   ├── commerce.ts
│   ├── establishment.ts
│   ├── messaging.ts
│   ├── planning.ts
│   ├── social.ts
│   ├── user.ts
│   └── style-imports.d.ts
└── __tests__/
    └── commerce.test.ts               # NEW (161 lines): RSVP, ROI, affiliate, pricing
```

---

## 4. Sprints & Major Feature Drops Since 2026-05-01

### Sprint 1 (Day 1–7) — Foundation polish
1. **Day 1**: ad-campaign-card polish, presentation copy fix (`48acd10e`).
2. **Day 2**: cursor pagination in `posts-queries.ts`, stale-while-revalidate pulse, IntersectionObserver infinite scroll (`6798eb5a`).
3. **Day 3**: status TTL Cloud Function, business location lookup on ad creation, per-user posts page (`5e978de9`).
4. **Day 4**: tribe AI moderation review UI + `moderateTribePost` Cloud Function.
5. **Day 5**: Pinecone vector infra: `services/server/vector/*`, `functions/src/vector/*`, batch indexer script (`e4cff880`).
6. **Day 6**: semantic search tab in pulse with debounced vector queries (`8fb0b9df`).
7. **Day 7**: PWA manifest, service worker, offline plan cache, fallback page, plan pre-caching (`5af8de3f`).

### Sprint 2 (Days 8–21)
- Business location extraction, order state machine, analytics chart, security rules audit, `apphosting.yaml` dedup (`afee10d5`).

### Sprint 3 (Days 22–42 / Weeks 4–6)
- Geofence hook, spatial indexing, privacy settings page, demand aggregation Cloud Function, Babel-Forge translation API, encrypted messaging UI, ROI analytics, affiliates, composite indexes (`cc31b158`, `baeb3a70`).
- E-commerce integration test suite under `src/__tests__/commerce.test.ts` (`8dc3e408`).

### Sprint 4 (current)
- Calendar redesign: itineraries, buddies, custom events, color categories, ticket links, Apple/Google/Outlook export (`c5dcc903`, `3155ebc0`, `c1c39775`, `db868a48`).
- Map UI overhaul, decryption fixes, plan visibility (missing index added then field-pruned for Firestore single-field rejection).
- Mixed-actor auth hardening (USER ↔ BUSINESS owner checks across messaging, comments, plans).
- Post-deploy audit + image-pipeline fix (see §10).

---

## 5. Architecture Highlights

### 5.1 Domain Types (Phase 1 split)
`src/lib/types.ts` was a 1,500-line monolith. Now:
- `src/types/social.ts` — posts, comments, votes, geohash fields
- `src/types/messaging.ts` — chat threads, messages, encryption envelopes
- `src/types/planning.ts` — daily plans, group plans, RSVP states
- `src/types/business.ts` — businesses, ownership, owner role
- `src/types/commerce.ts` — orders, ad campaigns, transactions, affiliates
- `src/types/establishment.ts` — places, geohash, place metadata
- `src/types/user.ts` — UserProfileData, status, FCM tokens, privacy prefs
- `src/lib/types.ts` is now a re-export shim for legacy imports.

### 5.2 Server-Action Auth (Phase 2)
- All mutating server actions wrapped in `authedAction(idToken, actorId, fn)`.
- `assertActorOwnership(actorId, actorType, callerUid)` enforces:
  - `USER` actor: `actorId === uid`.
  - `BUSINESS` actor: `businesses/{actorId}.ownerId === uid`.
- Messaging server actions verify both actor ownership AND thread membership.

### 5.3 Spatial Queries
- `posts-queries.ts` now uses `ngeohash.bboxes(lat, lng, radiusMeters)` to compute prefix ranges, then issues N small `where('geohash','>=',...).where('geohash','<=',...).orderBy('createdAt','desc')` queries in parallel and merges by score.
- Composite index `geohash ASC + createdAt DESC` is deployed (`firestore.indexes.json`).

### 5.4 Vector Search
- Pinecone serverless index keyed on `social_posts/{id}` and `events/{id}`.
- Indexing path: Cloud Function `indexNewPost` → Vertex `text-embedding-004` → Pinecone upsert.
- Query path: `services/server/vector/search.ts` → cosine similarity → score-thresholded result list.
- UI: pulse has a "Semantic" tab; AI Concierge routes intents through `query()`.

### 5.5 Notifications (FCM)
- Client registers a token via `src/lib/fcm.ts` after permission grant.
- Token stored on `users/{uid}.fcmTokens[]`.
- Cloud Functions:
  - `onNewFollower` / `onNewComment` / `onPlanInvite` / `onNearbyDeal` / `onLocationUpdate`.
  - All funnel through `notifications/sender.ts` (multi-token `sendEachForMulticast`).
- Service worker `public/firebase-messaging-sw.js` handles background notifications.

### 5.6 Offline & PWA
- `public/manifest.json` (icons, theme, scope, start_url).
- `public/sw.js` precaches plan routes and `/offline`.
- `src/app/offline/offline-client.tsx` reads cached plans from IndexedDB.

### 5.7 Calendar
- Full calendar with day/week/month views.
- "Buddies" — shared calendar viewing between followed users (`features/calendar/server/buddies.ts`).
- Custom events alongside auto-imported plan/event sources.
- Color-coded categories. Per-event ticket links. Triple-export (Apple `.ics`, Google calendar URL, Outlook URL).

### 5.8 Commerce
- Affiliate ledger (`services/server/commerce/affiliates.ts`).
- Order state machine: `pending → confirmed → fulfilled → completed | cancelled | refunded`.
- Ad pricing: base 5 credits × 1×–5× multiplier based on local competitor count; dashboard shows live "Market Rate".
- Density throttle: max 3 ads/pulse regardless of campaign count.

---

## 6. Firestore Collections (current)

| Collection | Notes |
|---|---|
| `users` | + `statusMessage`, `statusUpdatedAt`, `fcmTokens[]`, `privacy` prefs |
| `social_posts` | + `geohash`, `geohashPrefix`, `vectorIndexed`, `showOnMap` |
| `connections` | follow graph |
| `chat_threads` / `messages` | E2E encrypted |
| `tribes` | + `aiModerationConfig` |
| `publicPlans` | + `visibility`, `colorCategory` |
| `customCalendarEvents` | NEW |
| `calendarBuddies` | NEW |
| `businesses` | + `ownerId`, `geohash` |
| `ad_campaigns` | + `tier`, `dynamicPriceMultiplier`, `lastBilledAt` |
| `transactions` / `orders` / `offerings` / `reservations` | commerce |
| `events` | + dedupe metadata |
| `demand_signals` | aggregated by Cloud Function |
| `notifications` | per-user inbox |
| `affiliateLedger` | NEW |
| `vectorIndexQueue` | NEW (retry queue for Pinecone failures) |

---

## 7. Sidebar Navigation (current)

```
Core Loop:     Pulse → Daily Planner → Group Planner → Calendar
Discover:      Search (Semantic) → Events → Tribes → AI Concierge → Directory
Me:            Messages → Find People → Saved Spots → Saved Plans → Profile
Settings:      Privacy → Verification → Wallet
Other:         Conditional Planner → Deals → Install App
```

---

## 8. UI/UX Conventions (unchanged but reaffirmed)

- **Corners:** `rounded-2xl` cards, `rounded-3xl` page shells, `rounded-2xl sm:rounded-3xl` mobile-first.
- **Borders:** `border-border/20` (subtle) — no harsh solids.
- **Backgrounds:** gradient via `themePalette` (panelGradient, cardGradient, shellGradient).
- **Typography:** `text-[10px] uppercase tracking-widest` labels; 13–15px body.
- **Animations:** transition-colors / transition-all; Framer Motion only on RSVP and vote micro-interactions.
- **Dark mode:** full via CSS variables.
- **Mobile-first:** all base styles mobile; `sm:` enhances.

```tsx
<div className="w-full max-w-5xl mx-auto min-h-screen my-2 sm:my-4 border border-border/20 rounded-2xl sm:rounded-3xl bg-background overflow-hidden shadow-sm">
  <header className="sticky top-0 z-20 bg-background border-b border-border/40 rounded-t-2xl sm:rounded-t-3xl">…</header>
  …
</div>
```

---

## 9. Known Issues & Tech Debt (current)

### Build/Test
- Pre-existing Vitest type errors in unrelated test files do not block `next build`.
- `functions/lib/` (compiled JS) is checked in; consider .gitignoring in next pass.
- `npm exec eslint` raw fails (ESLint 9 flat-config); use `npm run lint` instead.

### Pulse
- 15-second polling layered on top of SWR — still scales linearly with active users; consider WebSocket / Firestore listener fan-out.
- Geohash query merges client-side by `createdAt` — fine up to ~500 posts/box.

### Search
- Vector results are Pinecone-only; no hybrid (BM25) re-ranking.
- Backfill script (`scripts/batch-index-posts.ts`) must be run manually after schema changes.

### Encryption
- Symmetric content key (env-injected) not per-user key exchange — acceptable for MVP.
- If `NEXT_PUBLIC_MESSAGE_CONTENT_ENCRYPTION_KEY` fails to load, UI shows `[enc]` without a critical banner.

### Image Pipeline
- See §10 — just resolved; monitor logs for `onError`-cascade hits.

### Misc
- Several legacy imports still present in `user-profile-client.tsx` (CreatePost, PostCard, PublicPlanCard) — slated for cleanup.
- Status TTL Cloud Function deployed but stale rows pre-deploy still need a one-shot purge.

---

## 10. Image Pipeline — Recent Fix (★ TODAY)

**Problem reported by user:**
> "Uploaded images don't load automatically. I have to press the button. Make it load a preview automatically, and then the full size when opened."
>
> Then: "The images still don't load a preview or whatever."
>
> Then: "Now the expanded media isn't loading."

**Root cause** (the storage-resize-images extension is configured with):

| Param | Value |
|---|---|
| `RESIZED_IMAGES_PATH` | `thumbs` |
| `IMG_SIZES` | `200x200,800x800` |
| `IMAGE_TYPE` | `webp,png,tiff,gif,avif,false` |
| `MAKE_PUBLIC` | `true` |
| `REGENERATE_TOKEN` | `true` |
| `DELETE_ORIGINAL_FILE` | `on_success` |

The original implementation rewrote the URL filename in-place but kept the original `?alt=media&token=...` query string. With `REGENERATE_TOKEN=true`, the resized files have **brand-new tokens**, so the rewritten URL returned `403`. With `DELETE_ORIGINAL_FILE=on_success`, the original URL itself becomes invalid once the resize completes.

**Fix shipped:**

1. **`src/shared/utils/media-upload.ts`** — `getOptimizedMediaUrl()` now emits the **public** `https://storage.googleapis.com/<bucket>/<thumbs-path>` form (since `MAKE_PUBLIC=true`, no token required).
2. **`getPreviewMediaUrl()`** → `_200x200`; **`getExpandedMediaUrl()`** → `_800x800`; **`getResponsiveMediaSrcSet()`** → both widths with `200w`/`800w` descriptors.
3. **Renderers** updated:
   - `src/features/pulse/components/post-card.tsx`
   - `src/features/pulse/components/comment-section.tsx`
   - `src/features/messaging/components/chat-message-list.tsx`
4. **`onError` cascade** added on every `<img>`: tries the resized variant first, falls back to the original URL on failure (covers in-flight resizes / non-image uploads).
5. **`src/components/media-viewer.tsx`** — accepts `media.fallbackUrls?: string[]` and walks the list on each `onError`. Callers now pass `[previewUrl, originalUrl]` so the expanded viewer cascades from `800x800` → `200x200` → original.
6. **Tests** — `src/shared/utils/media-upload.test.ts` (4 tests, all passing) cover the firebasestorage.googleapis.com → public-URL rewrite, suffix-replacement, srcSet emission, and the public-URL passthrough.

**Build/deploy:** `npm run build` clean (49/49 routes), `firebase deploy --only apphosting --project spotlight-local-4whxz` rollout complete.

---

## 11. Open Roadmap

### Imminent
| # | Task | Files |
|---|---|---|
| 1 | Dead-import cleanup in `user-profile-client.tsx` | features/profile |
| 2 | Verify Pinecone indexer back-pressure under burst load | functions/src/notifications/indexNewPost.ts |
| 3 | Image fallback observability — log `onError` rate | components/media-viewer.tsx |
| 4 | Hybrid (vector + keyword) search re-ranker | services/server/vector/search.ts |
| 5 | Per-user FCM topic subscriptions for nearby deals | lib/fcm.ts |

### Next Sprint
- WebSocket / native Firestore listener fan-out to retire 15s polling.
- Cloud Run job for nightly stale-status purge + Pinecone reindex audit.
- Algolia/Pinecone hybrid for typo-tolerant search.
- Per-user encryption keys for messaging (key wrapping via passkey).
- Tribe moderation auto-actions (delete after 3 reports + AI confidence > X).

### Future
- Server Components RSC for pulse render path (currently fully client).
- Edge runtime for `/api/place-photo` and `/api/ip-location` (low-latency hot paths).
- Stripe Connect for creator payouts (affiliate ledger already in place).

---

## 12. Quick Reference for Gemini

**Run tests (Windows):**
```powershell
& 'C:\Program Files\nodejs\node.exe' .\node_modules\vitest\vitest.mjs --run
```

**Run a single test file:**
```powershell
& 'C:\Program Files\nodejs\node.exe' .\node_modules\vitest\vitest.mjs --run src/shared/utils/media-upload.test.ts
```

**Lint:**
```powershell
npm run lint
```

**Production build:**
```powershell
npm run build
```

**Deploy backend `studio`:**
```powershell
firebase deploy --only apphosting --project spotlight-local-4whxz
```

**Deploy Cloud Functions:**
```powershell
firebase deploy --only functions --project spotlight-local-4whxz
```

**Deploy Firestore indexes/rules:**
```powershell
firebase deploy --only firestore --project spotlight-local-4whxz
```

**Console:** https://console.firebase.google.com/project/spotlight-local-4whxz/overview

---

**End of briefing.** All files referenced above exist on `master` at `HEAD = e081a682` ("Fixing the calendar"). Image-pipeline fixes from §10 are committed-in-progress on top of that head; verify with `git status` before redeploying.
