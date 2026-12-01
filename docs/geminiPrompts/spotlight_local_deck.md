---
marp: true
theme: uncover
paginate: true
backgroundColor: #0a0a0f
color: #e4e4e7
style: |
  section {
    font-family: 'Inter', 'Segoe UI', sans-serif;
    background: linear-gradient(135deg, #0a0a0f 0%, #18181b 100%);
  }
  h1 { color: #a78bfa; font-size: 2.4em; }
  h2 { color: #c4b5fd; font-size: 1.8em; }
  h3 { color: #8b5cf6; }
  strong { color: #c084fc; }
  em { color: #94a3b8; font-style: normal; }
  code { background: #27272a; color: #a5f3fc; border-radius: 4px; padding: 2px 6px; font-size: 0.85em; }
  a { color: #818cf8; }
  blockquote { border-left: 4px solid #7c3aed; padding-left: 1em; color: #a1a1aa; font-style: italic; }
  table { border-collapse: collapse; margin: 0 auto; }
  th { background: #7c3aed; color: white; padding: 8px 16px; }
  td { background: #1e1e24; padding: 8px 16px; border: 1px solid #3f3f46; }
  pre { background: #1e1e2e !important; border: 1px solid #3f3f46; border-radius: 8px; }
  ul { line-height: 1.7; }
  section.lead h1 { font-size: 3em; }
  section.lead p { font-size: 1.2em; color: #a1a1aa; }
  .highlight { color: #a78bfa; font-weight: bold; }
---

<!-- _class: lead -->

# ✦ Prose

**Tribe over Clicks.**

*Building digital infrastructure that prioritizes genuine tribe connection — free from algorithmic manipulation.*

<!--
Speaker Notes:
Thank you for being here. Today I'd like to introduce Prose — a platform built from the ground up to solve one of the defining failures of modern social media: the total erasure of local tribe engagement. Our tagline — "Tribe over Clicks" — isn't aspirational; it's the architectural principle behind every line of code we've written. We're here to demonstrate why this matters, how we built it, and where we're headed.
-->

---

## The Problem

### The algorithm broke neighborhoods.

- **Algorithmic Drowning** — Major platforms weight pulses toward outrage-bait for ad revenue. Authentic local posts from neighbors are buried under global viral content.
- **Disconnected Neighbors** — Residents can't find timely information about local events, mutual aid drives, or grassroots initiatives on platforms built for virality.
- **Small Business Friction** — Mom-and-pop shops pay enterprise ad rates to reach people three blocks away. The cost of local digital visibility is broken.

> *"78% of users report difficulty finding neighborhood-level content on mainstream platforms."*

<!--
Speaker Notes:
Let's be specific about the problem. The algorithms running mainstream social networks are designed to maximize time-on-platform via emotional arousal — typically outrage. This means a neighbor posting about a block party competes with global viral content and loses every time. The result is three cascading failures: neighbors are disconnected, local businesses are priced out of visibility, and grassroots initiatives have no digital home. This isn't a feature gap — it's a structural design flaw in how these platforms generate revenue.
-->

---

## Our Solution

### Algorithm-free. Geography-first.

Prose replaces the engagement-driven pulse with a **chronological, street-level architecture** designed strictly for proximity.

| Feature | What It Replaces |
|---|---|
| **Chronological local pulse** | Algorithmic ranking |
| **Geohash proximity matching** | Global audience targeting |
| **Tribe-scoped groups** | Unmoderated global groups |
| **AES-GCM encrypted messaging** | Unencrypted platform DMs |
| **Performance-based ad credits** | Pay-per-impression ads |

<!--
Speaker Notes:
Our solution is structural, not cosmetic. We don't "tune" an algorithm — we eliminated it. Content is displayed chronologically within a geographic radius. The proximity engine uses geohashes for sub-second spatial queries, tribes are constrained by GPS radius, and all messaging is encrypted with AES-GCM. For businesses, we replaced the broken pay-per-impression model with performance-based ad credits — you pay when a nearby user actually interacts, not when they scroll past.
-->

---

## Key Features & UX

### Three pillars of local engagement

- **🎪 Local Events** — Block parties, town halls, farmers markets. Place-tagged with real-time GPS and surfaced to nearby users.
- **🏪 Business Updates** — Hours changes, sales, new openings. Dead-simple posting flow — no learning curve for non-technical business owners.
- **🤝 Tribe Initiatives** — Mutual aid, volunteer drives, cleanups. Supports anonymous joining via **encrypted pseudonyms** and a robust **Client-Side Decryption Reporting** engine for moderation without breaking E2E privacy.

**UX Research Insight:** Anonymous tribe joining with encrypted pseudonyms reduced onboarding drop-off by enabling participation without full identity exposure — critical for sensitive tribe topics like mutual aid.

<!--
Speaker Notes:
Our three content pillars are Local Events, Business Updates, and Tribe Initiatives. Each pillar is designed for a specific type of local engagement. Our UX research revealed a critical insight: many users want to participate in tribes around sensitive local topics — mutual aid, neighborhood safety — but hesitate to expose their full identity. So we implemented encrypted pseudonymous joining. Users can participate anonymously while the platform still maintains trust through location radius constraints and moderation tools. This feature directly addresses the onboarding friction that kills most local-first platforms.
-->

---

## Technical Architecture

### Next.js 14 + Firebase — Geo-native from the ground up

```
src/
  app/                    # Next.js App Router — 15+ route modules
    pulse/                 # Chronological local social pulse
    tribes/          # GPS-radius-constrained tribe groups
    messages/             # AES-GCM encrypted threads
    business/             # Analytics, offerings, demand dashboard
  services/server/
    geohash.ts            # Geohash encoding + Haversine distance
    proximity.ts          # Real-time location → offering matcher
    firestore/
      offerings.ts        # Geohash-indexed CRUD + credit deduction
  shared/utils/
    message-crypto.ts     # PBKDF2 key derivation → AES-GCM-256
```

**Firestore Collections:** `social_posts` · `connections` · `chat_threads` · `tribes` · `offerings` · `businesses`

<!--
Speaker Notes:
Our tech stack is Next.js 14 with App Router, TypeScript, and Firebase — specifically Firestore, Auth, Storage, and App Hosting. The architecture is geo-native: geohash indexing is embedded directly into document schemas, enabling sub-second proximity queries without a separate spatial database. The project has over 15 route modules covering the full social-local experience: pulse, tribes, encrypted messaging, business analytics, AI concierge, and planners. On the server side, our three critical files are geohash.ts for spatial encoding, proximity.ts for real-time location matching, and message-crypto.ts for end-to-end encryption. All social data flows through the Firestore Admin SDK via server actions — no client-side writes to sensitive collections.
-->

---

## Under the Hood

### Proximity Engine — from GPS ping to push notification

```typescript
// src/services/server/firestore/offerings.ts
export async function getNearbyOfferings(lat: number, lng: number) {
  const centerHash = calculateGeohash(lat, lng);    // Precision 7 ≈ 153m
  const hashes = getGeohashNeighbors(centerHash);   // 9-cell grid

  return offeringsRef
    .where('geohash', 'in', hashes)                 // Single Firestore query
    .where('isActive', '==', true)
    .limit(100)                                     // Cap read costs
    .get();
}

// src/services/server/proximity.ts
export async function handleGeofenceTransition(lat, lng, userId) {
  const nearby = await getNearbyOfferings(lat, lng);
  const relevant = nearby.filter(o =>
    getDistanceInMeters(lat, lng, o.location.latitude, o.location.longitude)
    <= 500  // 500m radius
  );
  // → trigger FCM push notification per match
}
```

*Geohash `in` query across 9 neighbor cells → Haversine distance filter → push notification. Zero external geo-services required.*

<!--
Speaker Notes:
This is the actual code powering our proximity engine. By relying on OS-level Geofence transitions rather than constant background pinging, we prevent battery drain. When a device enters a geofence, we encode their coordinates into a precision-7 geohash. We then query Firestore for active offerings matching the 9 neighboring cells. Crucially, we enforce a hard limit of 100 documents to prevent runaway read costs in dense areas. The results are filtered with the Haversine formula for exact distance within 500 meters. Matches trigger FCM push notifications. It's all built on native Firestore indexing and our own geohash utilities.
-->

---

<!-- _class: lead -->

## Roadmap & Next Steps

---

### Phase 1 — **Targeted Beta** *(Current)*
Deploy in 3 pilot neighborhoods. Validate proximity engine accuracy and measure local engagement lift vs. mainstream platforms.

### Phase 2 — **B2B Self-Serve Portal**
Activate the **Ad Credits** system ($10/100 credits → $99/1,200 credits). Businesses purchase via Stripe, spend on proximity-triggered promotions.

### Phase 3 — **AI-Powered Local Intelligence**
- **AI Concierge** — Genkit + Gemini natural-language queries (*"Find a quiet coffee shop open right now"*)
- **Conditional Planner** — Weather-aware, budget-aware, occasion-aware group plan generation
- **Overflow Mode** — Businesses at capacity redirect traffic to local partners via in-app banners

> **Vision:** Every neighborhood has a digital town square — algorithm-free, encrypted, and owned by the tribe.

<!--
Speaker Notes:
Our roadmap has three phases. Phase 1 is the current targeted beta — we're deploying in three pilot neighborhoods to validate our proximity engine in the real world and measure whether chronological, geo-constrained pulses actually increase local engagement compared to algorithmic platforms. Phase 2 activates our B2B revenue engine: the Ad Credits system with Stripe integration. Businesses purchase credit packages and spend them on proximity-triggered promotions — they only pay when nearby users actually interact. Phase 3 is where AI solves the "discovery" challenge: instead of manipulating the organic pulse with engagement algorithms, the Genkit-powered AI Concierge directly handles natural-language local discovery and acts as a built-in content seeder to solve the "cold start" problem for new neighborhoods. The Conditional Planner builds weather-aware itineraries, and Overflow Mode lets businesses redirect foot traffic. Our ultimate vision is simple: every neighborhood deserves a digital town square that's algorithm-free, encrypted, and owned by the tribe. Thank you.
-->
