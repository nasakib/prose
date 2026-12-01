---
marp: true
theme: default
paginate: true
---

# Prose: Tribe Over Clicks

**Building digital infrastructure that prioritizes genuine tribe connection.**

---

<!-- _class: lead -->
## The Problem: Algorithmic Drowning

* **Loss of Local Connection:** Mainstream social networks drown out local engagement with global viral content.
* **Toxic Engagement:** Content pulses are heavily weighted toward "outrage-bait" to drive ad revenue.
* **Disconnected Neighbors:** Residents struggle to find authentic, timely information about local events or grassroots initiatives.
* **Small Business Friction:** Local mom-and-pop shops and tribe organizers lack a frictionless, affordable way to reach people living just a few blocks away.

<!--
Speaker Notes:
Welcome everyone. Today we're looking at a fundamental problem with modern social media: Algorithmic Drowning. 
Our digital spaces are optimized for outrage and global virality, which means the most important updates—what's happening right outside our front door—get completely lost in the noise. Neighbors are disconnected, and local businesses are priced out of reaching their own tribes.
-->

---

## Our Solution: The Hyper-Local Neighborhood Pulse

Prose cuts through the noise with an algorithm-free architecture designed strictly for proximity.

* **Chronological, Street-Level Pulse:** Replaces engagement-driven algorithms with a strictly geographic, time-based pulse.
* **Proximity Matching:** A real-time engine matching users' live GPS coordinates with relevant local offerings.
* **Authentic Discovery:** See what is happening on your own street, free from algorithmic manipulation.

<!--
Speaker Notes:
The solution is Prose. We are throwing out the engagement-driven algorithms. Instead, we provide a chronological, street-level pulse based purely on geography and time. By leveraging real-time proximity matching, we guarantee that users see exactly what is happening in their neighborhood, fostering authentic, algorithm-free discovery.
-->

---

## Key Features & UX

Built for frictionless local engagement.

* **Local Events:** Block parties, town halls, and farmers markets.
* **Business Updates:** Changing hours, local sales, and new openings with a dead-simple posting flow for organizers.
* **Tribe Initiatives:** Mutual aid, volunteer drives, and neighborhood cleanups.
* **Frictionless Onboarding:** Based on user research, we've implemented seamless, anonymous joining via encrypted pseudonyms for tribes, reducing the barrier to entry while maintaining trust.

<!--
Speaker Notes:
Our platform focuses on three core pillars: Local Events, Business Updates, and Tribe Initiatives. 
Our user research showed a massive drop-off when local tools require complicated setups. To solve this, we've designed a dead-simple UI/UX flow. For example, joining a tribe allows for encrypted pseudonyms, offering a frictionless yet secure onboarding experience that respects user privacy.
-->

---

## Technical Architecture

Powered by a robust **React & Firebase** stack.

* **Frontend (React):** Component-driven UI optimized for mobile-first browsing. State management is dynamically mapped to local geographic zones.
* **Backend (Firebase):** NoSQL document structure optimized for geospatial queries.
* **Impressive Details:**
  * **Proximity Supply & Demand Engine (`proximity-engine.tsx`):** Real-time matching using Geohashes to connect users with local offerings and trigger push notifications.
  * **AES-GCM Message Encryption:** Enterprise-grade secure messaging and group chats unified across tribe threads.

<!--
Speaker Notes:
Under the hood, we use React for a highly responsive, mobile-first frontend, and Firebase for a highly scalable backend.
One of our key engineering highlights is the Proximity Supply & Demand Engine, encapsulated in our `proximity-engine.tsx` component. It uses Geohashes for rapid geospatial querying. We also ensure user privacy and security by implementing AES-GCM encryption for all direct and group messages.
-->

---

## Under the Hood: Geospatial Logic

A look at our core geospatial utilities (`src/services/server/geohash.ts`).

```typescript
import geohash from 'ngeohash';

/**
 * Calculates a geohash for a given latitude and longitude.
 * @param precision Geohash length (e.g., 7 for ~153m accuracy)
 */
export function calculateGeohash(lat: number, lng: number, precision: number = 7): string {
  return geohash.encode(lat, lng, precision);
}

/**
 * Calculates distance between two coordinates in meters via Haversine formula.
 */
export function getDistanceInMeters(lat1: number, lon1: number, lat2: number, lon2: number): number {
  // ... Haversine implementation ...
  return R * c;
}
```

<!--
Speaker Notes:
Here is a direct snippet from our codebase demonstrating how we handle location. We use geohashing to encode precise geographic coordinates into queryable strings, and the Haversine formula to compute exact distances in meters. This allows our backend to perform lightning-fast radius searches, ensuring users only see content relevant to their immediate physical location.
-->

---

## Roadmap & Next Steps

Scaling neighborhoods and building features.

* **Phase 1: Beta Rollout:** Launch in targeted pilot neighborhoods to refine the Proximity Engine.
* **Phase 2: Scaling Neighborhoods:** Expand to adjacent zip codes and activate the B2B "Ad Credits" self-serve portal for local businesses.
* **Phase 3: Future Features:**
  * **AI Concierge Enhancements:** Genkit + Gemini powered personalized interest recommendations.
  * **Conditional Group Planner:** "If-this-then-that" style AI plan generators for collaborative local outings.

<!--
Speaker Notes:
Looking ahead, our roadmap starts with a hyper-focused beta rollout in select neighborhoods to test our proximity logic in the real world. From there, we will scale to adjacent areas and fully launch our B2B monetization portal. 
In the future, we're deeply integrating AI through our Concierge and Conditional Planners, turning Prose into a proactive assistant that doesn't just show you what's nearby, but actively helps you organize your life around it.
-->
