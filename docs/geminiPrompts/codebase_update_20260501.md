# Prose — Codebase Status & Development Plan
**Generated: 2026-05-01**

---

## 1. Technical Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router, Server Actions) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS + `cn()` from clsx/tailwind-merge |
| Database | Firebase Firestore (Admin SDK for server, client SDK for listeners) |
| Auth | Firebase Authentication (ID token verification via `verifyIdToken`, `assertUser`, and `assertActorAccess`) |
| Storage | Firebase Cloud Storage |
| Maps | `@react-google-maps/api` with dark-mode themes |
| AI | Firebase Genkit (gemini-1.5-pro, gemini-1.5-flash) |
| Deployment | Firebase App Hosting via GitHub Actions (`production` branch) |
| Encryption | AES-GCM via Web Crypto API (E2E for messages + plan titles) |

---

## 2. Architecture Overview

### Directory Structure
```
src/
├── app/                    # Next.js App Router pages & server actions
│   ├── pulse/actions/       # Post, comment, vote, search server actions
│   ├── actions/            # Commerce, event, notification server actions
│   ├── users/[id]/         # Profile page (simplified: status + plan card)
│   ├── planner/            # Daily Planner
│   ├── group-planner/      # Group Planner
│   ├── tribes/        # Tribe hubs
│   ├── messages/           # E2E encrypted messaging
│   ├── ai-concierge/       # AI discovery assistant
│   ├── business/           # Business dashboard (ads, inventory, analytics)
│   └── ...                 # 30+ route groups total
├── features/               # Feature-sliced UI modules
│   ├── pulse/               # Pulse page, CreatePost, PostCard, AdCampaignCard
│   ├── planner/            # Plan creation and RSVP flows
│   ├── tribes/        # Anonymous groups, AI control boards
│   ├── messaging/          # Real-time chat with encryption
│   ├── search/             # Local search with clean UI
│   ├── events/             # Event discovery
│   ├── calendar/           # Calendar integration
│   ├── saved-spots/        # Bookmarked places
│   └── business/           # Business management UI
├── services/server/        # Data access layer
│   ├── social/             # posts-queries.ts, posts-mutations.ts, users.ts
│   ├── commerce/           # ads.ts (geo-targeted), orders.ts
│   ├── firestore/          # public-plans, microtransactions, reservations, etc.
│   └── geohash.ts          # Geohash utilities for spatial queries
├── lib/                    # Core utilities
│   ├── types.ts            # All TypeScript interfaces (~1500 lines)
│   ├── collections.ts      # Firestore collection constants
│   ├── encryption.ts       # AES-GCM encrypt/decrypt
│   ├── actor-auth.ts       # assertActorOwnership for USER/BUSINESS actors
│   └── server-auth.ts      # verifyIdToken, assertUser, assertActorAccess
├── components/             # Shared UI (sidebar, sheets, buttons, etc.)
└── shared/                 # Providers, hooks, utilities
```

### Actor Auth
- USER actor IDs match Firebase Auth UIDs.
- BUSINESS actor IDs are business document IDs and must be authorized through `businesses/{id}.ownerId`, not raw UID equality.
- Messaging actions verify both actor ownership and thread access on the server before returning thread info/messages or mutating a thread.

### Firestore Collections
| Collection | Purpose |
|---|---|
| `users` | User profiles (with statusMessage, statusUpdatedAt) |
| `social_posts` | Pulse posts (with geohash, showOnMap, city/state) |
| `connections` | Follow relationships |
| `chat_threads` | E2E encrypted message threads |
| `tribes` | Tribe groups with AI governance |
| `publicPlans` | Shared daily plans |
| `businesses` | Business profiles |
| `ad_campaigns` | **Geo-targeted ads** with tier/location/dynamic pricing |
| `transactions` | Financial transactions |
| `orders` | Commerce orders |
| `events` | Local events |
| `demand_signals` | User demand data |
| `reservations` | Business reservations |
| `offerings` | Business offerings/deals |

### Sidebar Navigation (Strategic Order)
```
Core Loop:     Pulse → Daily Planner → Group Planner
Discover:      Search → Events → Tribes → AI Concierge → Directory
Me:            Messages → Find People → Saved Spots → Saved Plans → Calendar
Other:         Conditional Planner → Deals → Verification
```

---

## 3. Recently Shipped Features (Last 48h)

### A. Profile Page Simplification
- **Removed**: 5-tab content structure (posts, plans, replies, media, tribes)
- **Added**: Status bubble (editable, 24h auto-expiry), Today's Plan card, Quick Links row
- **New server actions**: `updateUserStatusAction`, `getUserTodayPlanSummaryAction`
- **Schema**: `statusMessage` and `statusUpdatedAt` on `UserProfileData`

### B. Progressive Post Rate Limiting
Cooldown scales with daily post volume to encourage offline activity:
| Posts today | Cooldown |
|---|---|
| 0 | 1 minute |
| 1 | 5 minutes |
| 2 | 30 minutes |
| 3 | 2 hours |
| 4+ | 24 hours |

### C. Geo-Targeted Ads with Dynamic Pricing
- Ads filtered by tier radius: `local`=2mi, `town`=10mi, `city`=30mi, `state`=200mi, `nation`/`world`=∞
- **Density-based ad count**: 0 nearby campaigns → 0 ads; 1-2 → 1; 3-5 → 2; 6+ → 3 max
- **Dynamic pricing**: base 5 credits, multiplier 1x-5x based on local competitor count
- Dashboard shows live "Market Rate" with competitor count

### D. Mobile Rounding Fix
- All page shells now use `rounded-2xl sm:rounded-3xl` (previously `sm:` only)
- Border and margin visible on mobile

---

## 4. UI/UX Conventions

### Design System Rules
- **Corners**: `rounded-2xl` on cards/panels, `rounded-3xl` on page shells
- **Borders**: `border-border/20` (subtle), never harsh solid borders
- **Backgrounds**: Gradient-based via `themePalette` (panelGradient, cardGradient, shellGradient)
- **Typography**: 10px uppercase tracking-widest for labels, 13-15px for body
- **Animations**: Hover transitions, `transition-colors`, `transition-all`
- **Dark mode**: Full dark mode support via CSS variables
- **Mobile-first**: All styles apply at base breakpoint, enhanced at `sm:`

### Page Shell Pattern
```tsx
<div className="w-full max-w-5xl mx-auto min-h-screen my-2 sm:my-4 border border-border/20 rounded-2xl sm:rounded-3xl bg-background overflow-hidden shadow-sm">
  <header className="sticky top-0 z-20 bg-background border-b border-border/40 rounded-t-2xl sm:rounded-t-3xl">
    {/* Header content */}
  </header>
  {/* Page content */}
</div>
```

---

## 5. Known Issues & Technical Debt

### Build/Test
- Pre-existing Vitest type errors in test files (do not block production builds)
- `functions/node_modules/` tracked in git (adds noise to diffs)

### Pulse System
- **No pagination**: Each fetch replaces the entire pulse (no cursor/infinite scroll)
- **15-second polling**: Client polls every 15s with no caching layer
- **Cost concern**: Firestore reads scale linearly with active users × poll frequency

### Profile
- `CreatePost` import still exists in the file but is no longer rendered (dead import)
- Several unused imports from old tab system (PostCard, PublicPlanCard, etc.) need cleanup

### Encryption
- If `NEXT_PUBLIC_MESSAGE_CONTENT_ENCRYPTION_KEY` fails to load, UI shows `[enc]` with no critical banner
- Shared symmetric key (not per-user key exchange) — acceptable for MVP

### Search
- Full-text search uses naive Firestore `>=`/`<=` prefix matching, not a proper search index

---

## 6. Development Roadmap

### TODAY (Priority)

| # | Task | Scope | Files |
|---|---|---|---|
| 1 | **Dead import cleanup** in profile | Small | `user-profile-client.tsx` — remove CreatePost, PostCard, PublicPlanCard, tab-related imports |
| 2 | **Pulse pagination** — add cursor-based "Load More" | Medium | `posts-queries.ts`, `pulse-page.tsx` — pass `startAfter` cursor, add "Load More" button |
| 3 | **Fix the cold-start presentation** | Small | `Prose.md` — update rate limit from "60 seconds" to "progressive" system |
| 4 | **Ad campaign card polish** | Small | `ad-campaign-card.tsx` — show tier badge and location info on rendered ads |

### THIS WEEK

| # | Task | Scope | Impact |
|---|---|---|---|
| 5 | **Pulse caching layer** — reduce poll frequency | Medium | Add `stale-while-revalidate` pattern; only poll when tab is focused |
| 6 | **Infinite scroll** — replace "Load More" with IntersectionObserver | Medium | Better UX for pulse and plan lists |
| 7 | **Business location on ad creation** — pull from business profile | Small | Currently only uses browser geolocation |
| 8 | **Per-user pulse filtering** — Profile "Posts" quick link should show that user's posts | Medium | `getActorPostsAction` already exists, just needs a filtered pulse view |
| 9 | **Status expiry backend** — move 24h expiry from display logic to a Firestore TTL or Cloud Function | Medium | Currently only filtered on the client; stale statuses persist in DB |
| 10 | **Push notifications** — wire up FCM for new followers, plan invites, and nearby deals | Large | Infrastructure exists in `proximity.ts` but no client token registration |
| 11 | **Search upgrade** — integrate Algolia or Pinecone for full-text search | Large | Current prefix matching is unreliable for multi-word queries |
| 12 | **Micro-interactions** — add Framer Motion for vote, follow, and plan RSVP animations | Medium | Stage 2 plan item, not yet implemented |
| 13 | **Tribe moderation dashboard** — build admin UI for reviewing reported messages | Medium | `reportMessage` action exists but no admin review flow |
| 14 | **Offline-first plan sharing** — PWA install prompt + service worker for plan viewing | Large | `install-app` page exists but no service worker |

### BACKLOG / FUTURE

- Battery-efficient background location via OS geofence transitions (not GPS polling)
- Per-conversation encryption keys (currently uses a single shared key)
- Firestore composite indexes audit (several queries may be missing indexes)
- Rate limiting per IP for unauthenticated endpoints
- Business analytics dashboard completion (graphs, conversion tracking)
- Integration tests for server actions

---

## 7. Coding Conventions

### Server Actions Pattern
```typescript
'use server';
export async function doThingAction(idToken: string, userId: string, ...args) {
  try {
    const { assertUser } = await import('@/lib/server-auth');
    await assertUser(idToken, userId);
    const result = await doThing(...args);
    return { success: true, result };
  } catch (e: unknown) {
    return { error: friendlyError(e, 'Friendly fallback message.') };
  }
}
```

### Firestore Query Pattern
```typescript
const db = await getAdminFirestore();
const snap = await db.collection(COLLECTIONS.SOCIAL_POSTS)
  .where('field', '==', value)
  .orderBy('createdAt', 'desc')
  .limit(20)
  .get();
const rawDocs = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
return enrichPostsWithAuthors(db, rawDocs);
```

### Component Pattern
```tsx
'use client';
export function MyComponent({ prop }: { prop: Type }) {
  const { user } = useUser();
  const { toast } = useToast();
  // ... state, effects, handlers
  return (
    <div className="rounded-2xl border border-border/20 p-4">
      {/* content */}
    </div>
  );
}
```

---

## 8. Deployment

```bash
# Development
npm run dev

# Type check
npx tsc --noEmit

# Deploy to production
git checkout production
git merge master --no-edit
git push origin production   # Triggers Firebase App Hosting via GitHub Actions
git checkout master
```

Secrets are managed via GCP Secret Manager and referenced in `apphosting.yaml`.
